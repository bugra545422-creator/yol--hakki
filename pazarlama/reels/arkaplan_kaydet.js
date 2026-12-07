// Ehliyet Bende uygulamasının kendi 3D pist anlatımından Reel arka planı kaydeder.
// Sanal saatle (Playwright clock) kare kare ilerler; yavaş makinede de akıcı çıkar.
//
// Kullanım:
//   node arkaplan_kaydet.js "<sekme metni>" <saniye> <cikti.mp4> [kamera] [tur] [baslangic_sn] [fps]
//   kamera: Serbest | Dış | Üstten | Sürücü   (varsayılan Serbest)
//   tur:    oto | moto | kamyon | otobus | tir (varsayılan oto)
// Örnek:
//   node arkaplan_kaydet.js "Rampada" 10 arkaplan/rampa.mp4 Serbest
//
// Not: Uygulama /home/claude/yol--hakki/uygulama/index.html'den file:// ile açılır.
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { execFileSync } = require('child_process');

(async () => {
  const [sekme, sn, cikti] = [process.argv[2], +(process.argv[3] || 10), process.argv[4]];
  const kamera = process.argv[5] || 'Serbest', tur = process.argv[6] || 'oto';
  const bas = +(process.argv[7] || 0), FPS = +(process.argv[8] || 15);
  if (!sekme || !cikti) { console.log('Kullanım: node arkaplan_kaydet.js "<sekme>" <sn> <cikti.mp4> [kamera] [tur] [bas_sn] [fps]'); process.exit(1); }
  const uyg = 'file://' + path.resolve(__dirname, '../../uygulama/index.html');
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 480, height: 1000 }, deviceScaleFactor: 3.5, locale: 'tr-TR' });
  const p = await ctx.newPage();
  p.on('pageerror', e => console.log('ERR', e.message.slice(0, 150)));
  // WebGL tamponu korunsun; yoksa ekran görüntüleri arada gri/boş çıkıyor
  await p.addInitScript(() => {
    const asil = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (tip, ayar) {
      if (/webgl/.test(tip)) ayar = Object.assign({}, ayar, { preserveDrawingBuffer: true });
      return asil.call(this, tip, ayar);
    };
  });
  await p.clock.install();
  await p.goto(uyg, { waitUntil: 'load' });
  await p.clock.runFor(10000);                      // açılış yönlendirmesi bitsin
  await p.evaluate(() => git('pist'));
  await p.clock.runFor(800);
  await p.evaluate((tur) => { pistSayfa(tur); pistD.mod = 'anlatim'; animDurdur(); pistSayfa(); }, tur);
  await p.clock.runFor(500);
  const sec = await p.evaluate((sekme) => {
    const s = [...document.querySelectorAll('button,[role=tab]')].find(e => e.innerText.trim().toLocaleLowerCase('tr').includes(sekme.toLocaleLowerCase('tr')));
    if (s) s.click(); return s ? s.innerText.trim() : null;
  }, sekme);
  if (!sec) { console.log('Sekme bulunamadı:', sekme); await b.close(); process.exit(2); }
  await p.clock.runFor(500);
  await p.evaluate((k) => { const e = [...document.querySelectorAll('button')].find(x => x.innerText.trim() === k); if (e) e.click(); }, kamera);
  await p.clock.runFor(300);
  await p.evaluate(() => { const e = [...document.querySelectorAll('button')].find(x => /Baştan/i.test(x.innerText)); if (e) e.click(); });
  await p.addStyleTag({ content: '.tuval-kutu > :not(canvas){display:none !important} .tuval-kutu,canvas{border-radius:0 !important}' });
  if (bas > 0) await p.clock.runFor(bas * 1000);
  const r = await p.evaluate(() => {
    const c = [...document.querySelectorAll('canvas')].find(c => c.getBoundingClientRect().height > 0);
    c.scrollIntoView({ block: 'center' }); const k = c.getBoundingClientRect();
    return { x: k.x + 2, y: k.y + 2, width: k.width - 4, height: k.height - 4 };
  });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'arkaplan-'));
  const N = Math.round(sn * FPS);
  console.log(`${sec} · ${kamera} · ${N} kare`);
  let ort = 0, bos = 0;
  for (let i = 0; i < N; i++) {
    await p.clock.runFor(Math.round(1000 / FPS));
    const f = `${dir}/k${String(i).padStart(5, '0')}.jpg`;
    for (let d = 0; d < 6; d++) {   // boş (tek renk) kare çok küçük JPEG olur → tekrar dene
      await p.screenshot({ clip: r, animations: 'allow', caret: 'initial', type: 'jpeg', quality: 93, path: f });
      const sz = fs.statSync(f).size;
      if (sz > 45000 && (!ort || sz > ort * 0.4)) { ort = ort ? ort * 0.9 + sz * 0.1 : sz; break; }
      await p.clock.runFor(1);
      if (d === 5) { bos++; if (i > 0) fs.copyFileSync(`${dir}/k${String(i - 1).padStart(5, '0')}.jpg`, f); }
    }
  }
  if (bos) console.log('düzeltilen boş kare:', bos);
  await b.close();
  fs.mkdirSync(path.dirname(path.resolve(cikti)), { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', `${dir}/k%05d.jpg`,
    '-vf', 'fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-an', cikti]);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('yazıldı:', cikti);
})();
