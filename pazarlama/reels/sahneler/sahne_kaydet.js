// sahne.html'deki özel 3D sahneyi kare kare render edip mp4 yapar.
// Kullanım: node sahne_kaydet.js <sahne_adi> <cikti.mp4> [saniye] [fps]
//           node sahne_kaydet.js <sahne_adi> --kare t1,t2,... <klasor>   (önizleme kareleri)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const { execFileSync } = require('child_process');
(async () => {
  const ad = process.argv[2];
  const onizleme = process.argv[3] === '--kare';
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: process.env.DIKEY ? 1920 : 800 } });
  p.on('pageerror', e => console.log('ERR', e.message.slice(0, 200)));
  p.on('console', m => { if (m.type() === 'error' || /temas/.test(m.text())) console.log('CON', m.text().slice(0, 200)); });
  await p.goto('file://' + path.resolve(__dirname, 'sahne.html') + '?sahne=' + encodeURIComponent(ad) + (process.env.UST ? '&ust=1' : '') + (process.env.USTX ? '&ustx=' + process.env.USTX : '') + (process.env.DIKEY ? '&dikey=1' : '') + (process.env.KONUSMA ? '&konusma=' + encodeURIComponent(fs.readFileSync(process.env.KONUSMA, 'utf8')) : ''));
  await p.waitForFunction(() => window.HAZIR === true, null, { timeout: 60000 });
  await p.waitForTimeout(800);   // dokular (ikon vb.) yüklensin
  const yaz = async (t, f) => { const d = await p.evaluate(t => window.kare(t), t); fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); };
  if (onizleme) {
    const zamanlar = process.argv[4].split(',').map(Number), dir = process.argv[5]; fs.mkdirSync(dir, { recursive: true });
    for (const t of zamanlar) await yaz(t, path.join(dir, `t${String(t).replace('.', '_')}.jpg`));
    await b.close(); return;
  }
  const cikti = process.argv[3], sn = +(process.argv[4] || await p.evaluate(() => window.SURE)), FPS = +(process.argv[5] || 30);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sahne-'));
  const N = Math.round(sn * FPS), t0 = Date.now();
  for (let i = 0; i < N; i++) {
    await yaz(i / FPS, `${dir}/k${String(i).padStart(5, '0')}.jpg`);
    if (i % 60 === 0) console.log(`kare ${i}/${N} (${((Date.now() - t0) / 1000).toFixed(0)} sn)`);
  }
  await b.close();
  fs.mkdirSync(path.dirname(path.resolve(cikti)), { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(FPS), '-i', `${dir}/k%05d.jpg`, '-vf', 'format=yuv420p', '-c:v', 'libx264', '-crf', '20', '-preset', 'slow', '-an', cikti]);
  fs.rmSync(dir, { recursive: true, force: true });
  console.log('yazıldı:', cikti);
})();
