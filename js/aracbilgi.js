/* Araç bilgisi sorgulama (direksiyon sınavı "mavi" sorular) — birinci şahıs (POV) 3D alıştırma.
   Kaynak: MEB Özel MTSK Yönetmeliği EK-3 (M, A1, A2, A, B1) ve EK-4 (B, BE, C1, C, CE, D1, D, DE, F)
   "Araç Bilgisi Sorgulama" bölümleri. Komisyon soruyu sorar, kullanıcı doğru parçaya dokunur.
   Kullanım: ARACBILGI.ac(kapsayiciEl, { grup: 'B' | 'A' | 'C', mod: 'egitim' | 'sinav', kapat: fn }) */
(function () {
  const SORULAR = {
    B: [
      { id: 'lastik', s: 'Lastiklerin havasının yeterli olup olmadığını kontrol ediniz.', h: ['lastik'], v: 'lastik', mavi: 1, a: 'Lastiğin yere basan kısmı ezik (basık) görünmemeli. Gözle ya da ayakla bastırarak kontrol edilir.' },
      { id: 'aku', s: 'Kaputu açıp akünün yerini gösteriniz.', h: ['aku'], v: 'kaput', mavi: 1, sinif: 'B', a: 'Akü, üzerinde artı (+) ve eksi (−) kutup başları olan siyah kutudur.' },
      { id: 'yag', s: 'Motor yağının konulma yerini gösteriniz.', h: ['yagKapak'], v: 'kaput', mavi: 1, sinif: 'B', a: 'Motor yağı, motorun üstündeki yağdanlık simgeli kapaktan konur. Seviye çubuğu (yağ çubuğu) ile kontrol edilir.' },
      { id: 'su', s: 'Motor suyunun (soğutma sıvısı) konulma yerini gösteriniz.', h: ['suDepo'], v: 'kaput', mavi: 1, sinif: 'B', a: 'Soğutma sıvısı, MIN–MAX çizgili yarı saydam genleşme deposuna konur. Motor sıcakken kapak açılmaz!' },
      { id: 'silecek', s: 'Cam silecek suyunun konulma yerini gösteriniz.', h: ['silecekDepo'], v: 'kaput', mavi: 1, sinif: 'B', a: 'Silecek suyu deposunun kapağında cam ve su fıskiyesi simgesi vardır (genellikle mavi kapak).' },
      { id: 'bagaj', s: 'Bagajı açıp stepne, kriko, bijon anahtarı, reflektör ve ilk yardım çantasını gösteriniz.', h: ['stepne', 'kriko', 'bijon', 'reflektor', 'ilkyardim'], coklu: 1, v: 'bagaj', mavi: 1, sinif: 'B', a: 'Beşini de göstermelisin. Reflektör (üçgen) arızada aracın 30–150 m gerisine konur.' },
      { id: 'yagHararet', s: 'Yağ ve hararet göstergelerini gösteriniz.', h: ['yagIsik', 'hararet'], coklu: 1, v: 'pano', mavi: 1, a: 'Yağ lambası yanarsa veya hararet ibresi kırmızı bölgeye çıkarsa araç güvenli yerde durdurulup motor kapatılır.' },
      { id: 'yakit', s: 'Yakıt göstergesinin yerini gösteriniz.', h: ['yakit'], v: 'pano', mavi: 1, a: 'Yakıt göstergesinde pompa simgesi vardır. Kırmızı bölgeye inince yakıt az demektir.' },
      { id: 'tavan', s: 'Araç içi aydınlatma lambasını açınız.', h: ['tavanLamba'], v: 'tavan', mavi: 1, a: 'Tavan lambası genellikle iç dikiz aynasının yakınındadır.' },
      { id: 'far', s: 'Uzun / kısa far kumandasını gösteriniz.', h: ['solKol'], v: 'direksiyon', mavi: 1, a: 'Far kumandası direksiyonun solundaki koldadır; kolu ileri itince uzun far yanar.' },
      { id: 'korna', s: 'Kornayı gösteriniz.', h: ['korna'], v: 'direksiyon', mavi: 1, a: 'Korna, direksiyonun ortasındaki göbektedir.' },
      { id: 'silecekKol', s: 'Cam silecek kolunu gösteriniz.', h: ['sagKol'], v: 'direksiyon', mavi: 1, a: 'Silecek kolu direksiyonun sağındadır.' },
      { id: 'sinyal', s: 'Sinyal kolunu gösteriniz.', h: ['solKol'], v: 'direksiyon', mavi: 1, a: 'Sinyal kolu direksiyonun solundadır: yukarı sağ, aşağı sol sinyal.' },
      { id: 'ayna', s: 'Dış ve iç aynaların ayar yerlerini gösteriniz.', h: ['aynaDugme', 'icAyna'], coklu: 1, v: 'kapi', a: 'Dış aynalar kapıdaki ayar düğmesiyle, iç dikiz aynası elle ayarlanır.' },
      { id: 'dortlu', s: 'Dörtlü flaşörü (acil uyarı ışığı) gösteriniz.', h: ['dortlu'], v: 'orta', a: 'Kırmızı üçgen simgeli düğme; arızada ve tehlikede kullanılır.' },
      { id: 'elfreni', s: 'El frenini gösteriniz.', h: ['elFreni'], v: 'orta', a: 'El freni, aracı park halinde sabit tutar. Kalkıştan önce indirilir.' },
    ],
    A: [
      { id: 'lastik', s: 'Lastiklerin havasının yeterli olup olmadığını kontrol ediniz.', h: ['mLastik'], v: 'mYan', mavi: 1, a: 'Lastik basık görünmemeli; gözle veya elle bastırarak kontrol edilir.' },
      { id: 'aku', s: 'Akünün yerini gösteriniz.', h: ['mAku'], v: 'mYan', mavi: 1, a: 'Motosiklette akü çoğunlukla selenin altındadır.' },
      { id: 'yag', s: 'Yağ göstergesini gösteriniz. Hangi durumda tehlikelidir?', h: ['mYag'], v: 'mPano', mavi: 1, a: 'Yağ lambası sürüşte yanarsa motor hemen durdurulmalıdır.' },
      { id: 'hararet', s: 'Hararet göstergesini gösteriniz.', h: ['mHararet'], v: 'mPano', mavi: 1, a: 'İbre kırmızı bölgeye (H) çıkarsa motor aşırı ısınmıştır.' },
      { id: 'yakit', s: 'Yakıt göstergesinin yerini gösteriniz.', h: ['mYakit'], v: 'mPano', mavi: 1, a: 'Pompa simgeli gösterge; E harfine yaklaşınca yakıt azdır.' },
      { id: 'far', s: 'Uzun / kısa far veya korna kumandasını gösteriniz.', h: ['mSolButon'], v: 'mGidon', mavi: 1, a: 'Sol gidondaki düğme grubunda far, korna ve sinyal kumandaları bulunur.' },
      { id: 'sinyal', s: 'Sinyal kumandasını gösteriniz.', h: ['mSolButon'], v: 'mGidon', mavi: 1, a: 'Sinyal düğmesi sol gidondadır; sağa-sola itilir, basınca söner.' },
      { id: 'onFren', s: 'Ön freni gösteriniz.', h: ['mSagManet'], v: 'mGidon', mavi: 1, a: 'Ön fren sağ gidondaki manettir.' },
      { id: 'arkaFren', s: 'Arka freni gösteriniz.', h: ['mArkaFren'], v: 'mSag', mavi: 1, a: 'Arka fren sağ ayak pedalıdır.' },
      { id: 'debriyaj', s: 'Debriyaj manetini gösteriniz.', h: ['mSolManet'], v: 'mGidon', mavi: 1, a: 'Debriyaj sol gidondaki manettir.' },
      { id: 'gaz', s: 'Gaz manetini (gaz kolu) gösteriniz.', h: ['mGaz'], v: 'mGidon', mavi: 1, a: 'Gaz, sağ elcik çevrilerek verilir.' },
      { id: 'vites', s: 'Vites pedalını gösteriniz.', h: ['mVites'], v: 'mYan', mavi: 1, a: 'Vites sol ayak pedalıdır: 1 aşağı, diğerleri yukarı (1-N-2-3-4-5).' },
      { id: 'calistir', s: 'Motoru çalıştırma (marş) düğmesini gösteriniz.', h: ['mMars'], v: 'mGidon', mavi: 1, a: 'Marş düğmesi sağ gidondadır; kontak açık ve vites boşta olmalıdır.' },
      { id: 'yanAyak', s: 'Aracı yan ayak üzerinde sabitleyiniz.', h: ['mYanAyak'], v: 'mYan', mavi: 1, a: 'Yan ayak sol alttadır; inerken motosiklet hafifçe sola yatırılır.' },
    ],
  };
  SORULAR.C = SORULAR.B.filter(q => !q.sinif);

  const ETIKET = {
    lastik: 'Lastik', aku: 'Akü', yagKapak: 'Motor yağı kapağı', yagCubuk: 'Yağ çubuğu', suDepo: 'Soğutma suyu deposu', silecekDepo: 'Silecek suyu deposu', frenDepo: 'Fren hidroliği',
    hava: 'Hava filtresi', stepne: 'Stepne', kriko: 'Kriko', bijon: 'Bijon anahtarı', reflektor: 'Reflektör', ilkyardim: 'İlk yardım çantası',
    yagIsik: 'Yağ uyarı lambası', hararet: 'Hararet göstergesi', yakit: 'Yakıt göstergesi', hiz: 'Hız göstergesi', devir: 'Devir göstergesi',
    tavanLamba: 'Tavan lambası', icAyna: 'İç dikiz aynası', solKol: 'Sinyal / far kolu', sagKol: 'Silecek kolu', korna: 'Korna', aynaDugme: 'Ayna ayar düğmesi',
    dortlu: 'Dörtlü flaşör', elFreni: 'El freni', vitesKol: 'Vites kolu', ekran: 'Multimedya ekranı', camDugme: 'Cam düğmeleri',
    mLastik: 'Lastik', mAku: 'Akü (sele altı)', mYag: 'Yağ lambası', mHararet: 'Hararet göstergesi', mYakit: 'Yakıt göstergesi', mHiz: 'Hız göstergesi',
    mSolButon: 'Far / korna / sinyal düğmeleri', mSagManet: 'Ön fren manetı', mSolManet: 'Debriyaj manetı', mGaz: 'Gaz kolu', mMars: 'Marş / stop düğmesi',
    mArkaFren: 'Arka fren pedalı', mVites: 'Vites pedalı', mYanAyak: 'Yan ayak', mDepo: 'Yakıt deposu', mSele: 'Sele',
  };

  function ac(kap, ayar = {}) {
    const T = window.THREE;
    const grup = ayar.grup || 'B';
    let mod = ayar.mod || 'egitim';
    kap.innerHTML = '';
    kap.classList.add('ab-kap');
    const tuval = document.createElement('canvas'); tuval.className = 'ab-tuval'; kap.appendChild(tuval);
    const ui = document.createElement('div'); ui.className = 'ab-ui'; kap.appendChild(ui);

    const R = new T.WebGLRenderer({ canvas: tuval, antialias: true });
    R.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.0;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    const S = new T.Scene(); S.background = new T.Color(0xCDD3DA);
    if ((typeof MODEL !== 'undefined') && MODEL.ortam) S.environment = MODEL.ortam(R);
    S.add(new T.HemisphereLight(0xffffff, 0x7d848c, 0.7));
    const gun = new T.DirectionalLight(0xffffff, 1.0); gun.position.set(6, 10, 6); gun.castShadow = true; gun.shadow.mapSize.set(2048, 2048);
    Object.assign(gun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14 }); S.add(gun);
    const kam = new T.PerspectiveCamera(62, 1, 0.02, 200);

    const mat = (c, r = 0.7, m = 0, e) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...(e || {}) });
    const doku = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; };
    const kutu = (g, w, h, d, m, x, y, z) => { const k = new T.Mesh(new T.BoxGeometry(w, h, d), m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; g.add(k); return k; };
    const silindir = (g, r1, r2, h, m, x, y, z, seg = 24) => { const k = new T.Mesh(new T.CylinderGeometry(r1, r2, h, seg), m); k.position.set(x, y, z); k.castShadow = k.receiveShadow = true; g.add(k); return k; };
    const parcalar = {};            // id -> [mesh...]
    const isaretle = (id, ...ms) => { ms.forEach(m => { m.userData.parca = id; m.traverse && m.traverse(c => c.userData.parca = id); }); (parcalar[id] = parcalar[id] || []).push(...ms); };

    // Garaj zemini
    const zeminD = doku(256, 256, (x, w, h) => { x.fillStyle = '#9AA1A9'; x.fillRect(0, 0, w, h); for (let i = 0; i < 2000; i++) { x.fillStyle = `rgba(${120 + Math.random() * 40 | 0},${125 + Math.random() * 40 | 0},${130 + Math.random() * 40 | 0},.5)`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    zeminD.wrapS = zeminD.wrapT = T.RepeatWrapping; zeminD.repeat.set(30, 30);
    const zemin = new T.Mesh(new T.PlaneGeometry(120, 120).rotateX(-Math.PI / 2), new T.MeshStandardMaterial({ map: zeminD, roughness: 0.6 }));
    zemin.receiveShadow = true; S.add(zemin);

    const BOYA = mat(0xC8203A, 0.35, 0.2, { envMapIntensity: 1.0 });
    const SIYAH = mat(0x15171A, 0.6); const KOYU = mat(0x22262B, 0.75); const GRI = mat(0x5A6169, 0.5, 0.3); const KROM = mat(0xC9CED4, 0.2, 0.9);

    /* =================== OTOMOBİL / AĞIR VASITA KOKPİTİ (sürücü x=0) =================== */
    const agir = grup === 'C';
    const kok = new T.Group(); S.add(kok);
    if (grup !== 'A') {
      const yuk = agir ? 1.15 : 0;      // ağır vasıtada kabin yüksek
      kok.position.y = yuk;
      // Kabin kabuğu
      const tavanY = agir ? 1.75 : 1.42;
      kutu(kok, 2.2, 0.04, 2.0, mat(0xBFC3C8, 0.9), 0.35, tavanY, -0.2);                                    // tavan döşemesi
      kutu(kok, 0.05, 1.2, 2.0, mat(0x2E3237, 0.8), -0.72, 0.85, -0.2);                                      // sol kapı paneli
      kutu(kok, 2.2, 0.6, 0.05, mat(0x2E3237, 0.8), 0.35, 0.3, -1.25);                                       // ön alt
      // A direkleri + cam çerçevesi
      for (const x of [-0.7, 1.35]) { const d = kutu(kok, 0.08, 0.7, 0.08, KOYU, x, 1.15, -0.95); d.rotation.x = 0.55; }
      // Torpido / gösterge paneli
      const pano = kutu(kok, 2.1, 0.22, 0.55, mat(0x2B2F35, 0.85), 0.33, 0.83, -0.8);
      kutu(kok, 2.1, 0.06, 0.62, mat(0x2A2E33, 0.6), 0.33, 0.96, -0.78);
      // Gösterge kümesi (kalkan + kadranlar)
      const kalkan = kutu(kok, 0.64, 0.04, 0.12, mat(0x16181B, 0.7), 0, 1.245, -0.74); kutu(kok, 0.62, 0.25, 0.04, mat(0x0E1013, 0.8), 0, 1.1, -0.79);
      const kadranD = doku(2048, 768, (x0) => {
        // Arkadan aydınlatmalı, net okunur gösterge kümesi (1024×384 mantıksal alan, 2× çözünürlük)
        const x = x0; x.scale(2, 2); const w = 1024, h = 384;
        const zg = x.createLinearGradient(0, 0, 0, h); zg.addColorStop(0, '#0B1118'); zg.addColorStop(1, '#05070A'); x.fillStyle = zg; x.fillRect(0, 0, w, h);
        const kadran = (cx, cy, r, oran, max, adim, etiket, kirmiziBas) => {
          const hl = x.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.05); hl.addColorStop(0, 'rgba(60,140,255,0.10)'); hl.addColorStop(1, 'rgba(60,140,255,0.0)');
          x.fillStyle = hl; x.beginPath(); x.arc(cx, cy, r * 1.05, 0, Math.PI * 2); x.fill();
          x.strokeStyle = '#3A86FF'; x.lineWidth = 5; x.beginPath(); x.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 2.25); x.stroke();
          const n = max / adim;
          for (let i = 0; i <= n * 2; i++) {
            const a = Math.PI * 0.75 + i / (n * 2) * Math.PI * 1.5, uzun = i % 2 === 0, kirmizi = kirmiziBas != null && i / 2 >= kirmiziBas / adim;
            x.strokeStyle = kirmizi ? '#FF3B30' : '#FFFFFF'; x.lineWidth = uzun ? 6 : 3;
            x.beginPath(); x.moveTo(cx + Math.cos(a) * r * (uzun ? .80 : .87), cy + Math.sin(a) * r * (uzun ? .80 : .87)); x.lineTo(cx + Math.cos(a) * r * .97, cy + Math.sin(a) * r * .97); x.stroke();
            if (uzun) { x.fillStyle = kirmizi ? '#FF5A4F' : '#FFFFFF'; x.font = '800 26px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i / 2 * adim), cx + Math.cos(a) * r * .63, cy + Math.sin(a) * r * .63); }
          }
          x.fillStyle = '#9FC4FF'; x.font = '700 22px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(etiket, cx, cy + r * .42);
          const a = Math.PI * 0.75 + oran * Math.PI * 1.5; x.strokeStyle = '#FF6A1A'; x.lineWidth = 8; x.lineCap = 'round';
          x.beginPath(); x.moveTo(cx - Math.cos(a) * 14, cy - Math.sin(a) * 14); x.lineTo(cx + Math.cos(a) * r * .9, cy + Math.sin(a) * r * .9); x.stroke();
          x.fillStyle = '#1C2430'; x.beginPath(); x.arc(cx, cy, 16, 0, 7); x.fill(); x.strokeStyle = '#FF6A1A'; x.lineWidth = 3; x.stroke();
        };
        kadran(200, 192, 172, 0.1, 8, 1, '×1000 rpm', 6); kadran(824, 192, 172, 0.0, 240, 40, 'km/h', null);
        // küçük göstergeler: hararet (sol) ve yakıt (sağ), büyük simge + belirgin kırmızı bölge
        const kucuk = (cx, cy, oran, sol, sag, ikon) => {
          const R = 70; x.lineCap = 'butt';
          x.strokeStyle = '#FFFFFF'; x.lineWidth = 7; x.beginPath(); x.arc(cx, cy, R, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
          x.strokeStyle = '#FF3B30'; x.lineWidth = 9; x.beginPath(); x.arc(cx, cy, R, ikon === 'yakit' ? Math.PI * 1.15 : Math.PI * 1.70, ikon === 'yakit' ? Math.PI * 1.30 : Math.PI * 1.85); x.stroke();
          const a = Math.PI * (1.15 + oran * 0.7); x.strokeStyle = '#FF6A1A'; x.lineWidth = 7; x.lineCap = 'round'; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * (R - 6), cy + Math.sin(a) * (R - 6)); x.stroke();
          x.fillStyle = '#1C2430'; x.beginPath(); x.arc(cx, cy, 9, 0, 7); x.fill();
          x.fillStyle = '#FFFFFF'; x.font = '800 26px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(sol, cx - R + 6, cy + 22); x.fillText(sag, cx + R - 6, cy + 22);
          x.fillStyle = '#FFFFFF'; x.strokeStyle = '#FFFFFF';
          if (ikon === 'yakit') { // pompa
            x.fillRect(cx - 14, cy - 44, 22, 32); x.fillStyle = '#0B1118'; x.fillRect(cx - 10, cy - 40, 14, 9); x.fillStyle = '#FFFFFF';
            x.lineWidth = 4; x.beginPath(); x.moveTo(cx + 8, cy - 36); x.lineTo(cx + 16, cy - 30); x.lineTo(cx + 16, cy - 16); x.stroke(); x.fillRect(cx - 18, cy - 12, 30, 5);
          } else { // termometre + dalgalar
            x.lineWidth = 6; x.beginPath(); x.moveTo(cx, cy - 50); x.lineTo(cx, cy - 20); x.stroke(); x.beginPath(); x.arc(cx, cy - 14, 9, 0, 7); x.fill();
            x.lineWidth = 4; for (const k of [-38, -30]) { x.beginPath(); x.moveTo(cx + 6, cy + k); x.lineTo(cx + 16, cy + k); x.stroke(); }
            x.lineWidth = 3; for (const s of [-1, 1]) { x.beginPath(); for (let i = 0; i <= 12; i++) { const px = cx - 24 + i * 4, py = cy - 2 + s * 0 + Math.sin(i * 1.2) * 3 + (s > 0 ? 6 : 0); i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
          }
        };
        kucuk(425, 290, 0.45, 'C', 'H', 'isi'); kucuk(600, 290, 0.62, 'E', 'F', 'yakit');
        // uyarı lambaları (yanık): yağ (kırmızı), akü (kırmızı), motor arıza (sarı) — parlak ve büyük
        const parla = (cx, cy, c) => { const g = x.createRadialGradient(cx, cy, 4, cx, cy, 48); g.addColorStop(0, c + '55'); g.addColorStop(1, c + '00'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, 48, 0, 7); x.fill(); x.fillStyle = c; x.strokeStyle = c; };
        parla(462, 92, '#FF3B30'); // yağ kabı (yağdanlık)
        x.beginPath(); x.ellipse(462, 96, 34, 14, 0, 0, 7); x.fill(); x.fillRect(452, 72, 14, 12); x.fillRect(490, 86, 26, 7);
        x.beginPath(); x.moveTo(428, 92); x.lineTo(410, 78); x.lineTo(412, 96); x.fill(); x.beginPath(); x.arc(522, 104, 5, 0, 7); x.fill();
        parla(568, 92, '#FF3B30'); x.fillRect(542, 78, 52, 30); x.fillRect(548, 70, 10, 8); x.fillRect(578, 70, 10, 8);
        x.fillStyle = '#0B1118'; x.font = '900 22px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('−   +', 568, 94);
        parla(640, 92, '#FFB300'); x.fillRect(620, 80, 40, 26); x.fillRect(610, 86, 10, 12); x.fillRect(660, 84, 8, 16); x.fillRect(632, 72, 16, 8);
      });
      const kadran = new T.Mesh(new T.PlaneGeometry(0.56, 0.21), new T.MeshBasicMaterial({ map: kadranD, toneMapped: false }));
      kadran.position.set(0, 1.1, -0.728); kadran.rotation.x = -0.12; kok.add(kadran);
      isaretle('devir', kadran);
      // hedeflenebilir görünmez bölgeler (kadran üzerindeki küçük göstergeler)
      const bolge = (id, u, v, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ visible: false })); m.position.set(-0.28 + u * 0.56, 1.1 + (0.5 - v) * 0.21 * Math.cos(0.12), -0.726 + (0.5 - v) * 0.21 * Math.sin(0.12)); m.rotation.x = -0.12; kok.add(m); isaretle(id, m); return m; };
      bolge('hararet', 425 / 1024, 262 / 384, 0.085, 0.07); bolge('yakit', 600 / 1024, 262 / 384, 0.085, 0.07); bolge('yagIsik', 462 / 1024, 92 / 384, 0.06, 0.04);
      bolge('hiz', 804 / 1024, 0.5, 0.17, 0.19);
      // Direksiyon
      const dr = new T.Group(); dr.position.set(0, agir ? 0.86 : 0.8, agir ? -0.34 : -0.4); dr.rotation.x = agir ? -1.05 : -0.42; kok.add(dr);
      const ray = agir ? 0.24 : 0.19;
      const simit = new T.Mesh(new T.TorusGeometry(ray, 0.022, 14, 48), mat(0x1B1D20, 0.55)); simit.castShadow = true; dr.add(simit);
      for (const a of [Math.PI * 0.0, Math.PI, Math.PI * 1.5]) { const k = kutu(dr, ray * 0.95, 0.03, 0.018, KOYU, Math.cos(a) * ray * 0.5, Math.sin(a) * ray * 0.5, 0); k.rotation.z = a; }
      const gobek = new T.Mesh(new T.CylinderGeometry(0.075, 0.08, 0.05, 28).rotateX(Math.PI / 2), mat(0x24282D, 0.5)); gobek.position.z = 0.02; dr.add(gobek);
      const kornaIk = new T.Mesh(new T.CircleGeometry(0.026, 20), new T.MeshBasicMaterial({ map: doku(64, 64, (x) => { x.fillStyle = '#24282D'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#9AA3AD'; x.beginPath(); x.moveTo(14, 26); x.lineTo(26, 26); x.lineTo(44, 12); x.lineTo(44, 52); x.lineTo(26, 38); x.lineTo(14, 38); x.fill(); }) }));
      kornaIk.position.z = 0.047; dr.add(kornaIk);
      isaretle('korna', gobek, kornaIk);
      // Direksiyon kolonu ve kollar
      const kolon = silindir(kok, 0.05, 0.06, 0.32, KOYU, 0, 0.76, -0.56); kolon.rotation.x = Math.PI / 2 - 0.42;
      const kol = (x, id) => { const g = new T.Group(); g.position.set(0, 0.78, -0.49); kok.add(g); const c = silindir(g, 0.011, 0.013, 0.2, mat(0x2A2E33, 0.5), 0, 0, 0, 12); c.rotation.z = Math.PI / 2; c.position.x = x * 0.13; const uc = silindir(g, 0.016, 0.016, 0.05, mat(0x3A3F45, 0.45), x * 0.22, 0, 0, 14); uc.rotation.z = Math.PI / 2; g.rotation.z = x * 0.08; isaretle(id, c, uc); return g; };
      kol(-1, 'solKol'); kol(1, 'sagKol');
      // Orta konsol: ekran, dörtlü, vites, el freni
      kutu(kok, 0.36, 0.5, 0.5, mat(0x1E2125, 0.8), 0.45, 0.55, -0.62);
      const ekran = kutu(kok, 0.3, 0.18, 0.02, mat(0x0B0D10, 0.2, 0.1, { emissive: 0x16365A, emissiveIntensity: 0.6 }), 0.45, 0.98, -0.52); ekran.rotation.x = -0.2; isaretle('ekran', ekran);
      const dortlu = new T.Mesh(new T.CylinderGeometry(0.022, 0.022, 0.012, 3).rotateX(Math.PI / 2), mat(0xE53935, 0.4, 0, { emissive: 0x4a0000 })); dortlu.position.set(0.45, 0.86, -0.535); dortlu.rotation.z = Math.PI / 2; kok.add(dortlu);
      const dortluCer = kutu(kok, 0.06, 0.05, 0.01, mat(0x2A2E33, 0.6), 0.45, 0.86, -0.545); isaretle('dortlu', dortlu, dortluCer);
      kutu(kok, 0.26, 0.12, 0.7, mat(0x1E2125, 0.8), 0.45, 0.36, -0.05);
      const vites = new T.Group(); vites.position.set(0.45, 0.42, -0.25); kok.add(vites);
      silindir(vites, 0.012, 0.012, 0.2, KROM, 0, 0.1, 0, 12);
      const topuz = new T.Mesh(new T.SphereGeometry(0.035, 20, 14), new T.MeshStandardMaterial({ map: doku(128, 64, (x) => { x.fillStyle = '#1A1C1F'; x.fillRect(0, 0, 128, 64); x.fillStyle = '#cfd5db'; x.font = '700 14px Arial'; x.fillText('1 3 5', 40, 22); x.fillText('2 4 R', 40, 50); }), roughness: 0.4 }));
      topuz.position.y = 0.22; vites.add(topuz); isaretle('vitesKol', vites);
      if (agir) vites.visible = false;
      const elf = new T.Group(); elf.position.set(0.45, 0.43, 0.08); elf.rotation.x = 0.35; kok.add(elf);
      kutu(elf, 0.045, 0.04, 0.3, mat(0x2A2E33, 0.5), 0, 0, 0); kutu(elf, 0.05, 0.05, 0.1, mat(0x16181B, 0.8), 0, 0.005, 0.13); isaretle('elFreni', elf);
      // Kapı: ayna ayar düğmesi + cam düğmeleri
      kutu(kok, 0.1, 0.06, 0.5, mat(0x3A3F45, 0.7), -0.66, 0.72, -0.15);
      const aynaD = new T.Mesh(new T.CylinderGeometry(0.018, 0.018, 0.012, 20), mat(0x9CA4AD, 0.35, 0.6)); aynaD.position.set(-0.64, 0.762, -0.3); kok.add(aynaD);
      const aynaT = kutu(kok, 0.05, 0.005, 0.05, mat(0x15171A, 0.5), -0.64, 0.755, -0.3); isaretle('aynaDugme', aynaD, aynaT);
      for (const z of [-0.18, -0.1]) { const c = kutu(kok, 0.03, 0.012, 0.05, mat(0x15171A, 0.5), -0.64, 0.758, z); isaretle('camDugme', c); }
      // Dış ayna
      const disAyna = kutu(kok, 0.06, 0.13, 0.2, BOYA, -0.92, 1.02, -0.75);
      const disCam = new T.Mesh(new T.PlaneGeometry(0.18, 0.11), mat(0xAFC4D8, 0.05, 1)); disCam.position.set(-0.889, 1.02, -0.75); disCam.rotation.y = Math.PI / 2 - 0.35; kok.add(disCam);
      // İç dikiz aynası + tavan lambası
      const icAyna = new T.Group(); icAyna.position.set(0.32, tavanY - 0.12, -0.62); kok.add(icAyna);
      kutu(icAyna, 0.26, 0.07, 0.03, mat(0x15171A, 0.6), 0, 0, 0); const icCam = new T.Mesh(new T.PlaneGeometry(0.24, 0.055), mat(0xB9CCDD, 0.05, 1)); icCam.position.z = 0.016; icAyna.add(icCam);
      silindir(icAyna, 0.008, 0.008, 0.1, KOYU, 0, 0.06, -0.02, 8); isaretle('icAyna', icAyna);
      const lambaM = mat(0xF1F2F0, 0.4, 0, { emissive: 0x000000 });
      const lamba = kutu(kok, 0.22, 0.03, 0.12, lambaM, 0.32, tavanY - 0.03, -0.4); isaretle('tavanLamba', lamba);
      const lambaIsik = new T.PointLight(0xFFF1D6, 0, 2.2); lambaIsik.position.set(0.32, tavanY - 0.1, -0.35); kok.add(lambaIsik);
      parcalar.tavanLamba.ac = () => { lambaM.emissive.setHex(0xFFF1D0); lambaM.emissiveIntensity = 1.4; lambaIsik.intensity = 1.6; };
      // Pedallar
      for (const [x, w, id] of [[-0.17, 0.07, 'debriyaj'], [0, 0.09, 'fren'], [0.15, 0.05, 'gazPedal']]) { if (agir && id === 'debriyaj') continue; const p = kutu(kok, w, 0.13, 0.02, mat(0x2A2E33, 0.5, 0.3), x, 0.28, -0.85); p.rotation.x = -0.5; }
      // Ön cam dışı: kaput ve garaj duvarı
      const kaputD = kutu(kok, 1.9, 0.05, 1.4, BOYA, 0.33, agir ? 0.7 : 0.82, -1.9); kaputD.rotation.x = 0.06;
    }

    /* =================== KAPUT (motor bölmesi) — x = 10 =================== */
    const kap1 = new T.Group(); kap1.position.set(10, 0, 0); S.add(kap1);
    if (grup === 'B') {
      // gövde parçaları: çamurluklar, tampon, açık kaput
      for (const s of [-1, 1]) { kutu(kap1, 0.25, 0.55, 1.4, BOYA, s * 0.88, 0.62, 0); const tek = silindir(kap1, 0.33, 0.33, 0.22, SIYAH, s * 0.86, 0.33, 0.15, 28); tek.rotation.z = Math.PI / 2; }
      kutu(kap1, 2.0, 0.35, 0.25, BOYA, 0, 0.5, 0.78);
      kutu(kap1, 1.55, 0.06, 1.3, mat(0x111316, 0.9), 0, 0.42, 0);                          // bölme tabanı
      kutu(kap1, 1.55, 0.5, 0.05, mat(0x1A1D21, 0.9), 0, 0.68, -0.66);                       // torpido sacı
      const kp = new T.Group(); kp.position.set(0, 0.92, -0.68); kp.rotation.x = -1.15; kap1.add(kp);
      kutu(kp, 1.85, 0.04, 1.45, BOYA, 0, 0, 0.72); const icSac = kutu(kp, 1.7, 0.02, 1.35, mat(0x2C2F33, 0.8), 0, -0.03, 0.72);
      const cubuk = silindir(kap1, 0.008, 0.008, 0.95, KROM, 0.65, 1.2, -0.25, 8); cubuk.rotation.x = 0.55;
      kutu(kap1, 1.6, 0.3, 0.06, mat(0x2B2F35, 0.6), 0, 0.62, 0.6);                          // radyatör
      // motor bloğu
      const motor = new T.Group(); motor.position.set(-0.05, 0.58, -0.05); kap1.add(motor);
      kutu(motor, 0.72, 0.34, 0.5, mat(0x6E757D, 0.45, 0.6), 0, 0, 0);
      const kapak = kutu(motor, 0.74, 0.08, 0.52, mat(0x2B2F35, 0.5, 0.2), 0, 0.21, 0);
      for (let i = 0; i < 4; i++) kutu(motor, 0.05, 0.04, 0.3, mat(0x3A3F45, 0.4), -0.22 + i * 0.15, 0.27, 0.02);
      // motor yağı kapağı (sarı, yağdanlık simgesi)
      const yk = silindir(kap1, 0.045, 0.045, 0.03, mat(0xF2C21B, 0.4), 0.17, 0.86, -0.16, 24);
      const ykIkon = new T.Mesh(new T.CircleGeometry(0.04, 24).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: doku(64, 64, (x) => { x.fillStyle = '#F2C21B'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#111'; x.beginPath(); x.ellipse(30, 36, 14, 7, 0, 0, 7); x.fill(); x.fillRect(40, 26, 12, 5); x.beginPath(); x.moveTo(16, 33); x.lineTo(8, 26); x.lineTo(9, 34); x.fill(); x.beginPath(); x.arc(52, 44, 2.5, 0, 7); x.fill(); }) }));
      ykIkon.position.set(0.17, 0.877, -0.16); kap1.add(ykIkon); isaretle('yagKapak', yk, ykIkon);
      // yağ çubuğu (sarı halka)
      const yc = new T.Mesh(new T.TorusGeometry(0.022, 0.007, 8, 18), mat(0xF2C21B, 0.4)); yc.position.set(-0.32, 0.86, 0.12); yc.rotation.x = -0.3; kap1.add(yc); isaretle('yagCubuk', yc);
      // soğutma suyu deposu (yarı saydam, pembe sıvı)
      const sd = new T.Group(); sd.position.set(0.52, 0.66, -0.35); kap1.add(sd);
      const sdK = kutu(sd, 0.2, 0.2, 0.16, mat(0xF2F2EE, 0.25, 0, { transparent: true, opacity: 0.55 }), 0, 0, 0);
      kutu(sd, 0.18, 0.11, 0.14, mat(0xE85A9A, 0.3, 0, { emissive: 0x3a0c22 }), 0, -0.04, 0);
      silindir(sd, 0.035, 0.035, 0.04, mat(0x1A1C1F, 0.5), 0, 0.12, 0, 20);
      const sdEt = new T.Mesh(new T.PlaneGeometry(0.16, 0.1), new T.MeshBasicMaterial({ map: doku(128, 80, (x) => { x.clearRect(0, 0, 128, 80); x.strokeStyle = '#333'; x.lineWidth = 3; x.beginPath(); x.moveTo(10, 22); x.lineTo(118, 22); x.moveTo(10, 60); x.lineTo(118, 60); x.stroke(); x.fillStyle = '#333'; x.font = '700 14px Arial'; x.fillText('MAX', 46, 18); x.fillText('MIN', 48, 76); }), transparent: true }));
      sdEt.position.set(0, 0.0, 0.081); sd.add(sdEt); isaretle('suDepo', sd);
      // silecek suyu deposu (mavi kapak)
      const sw = new T.Group(); sw.position.set(-0.58, 0.64, 0.32); kap1.add(sw);
      kutu(sw, 0.16, 0.18, 0.2, mat(0xF0F0EC, 0.35, 0, { transparent: true, opacity: 0.8 }), 0, 0, 0);
      const swK = silindir(sw, 0.035, 0.035, 0.035, mat(0x1E6FD0, 0.4), 0, 0.11, 0, 20);
      const swIk = new T.Mesh(new T.CircleGeometry(0.033, 22).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: doku(64, 64, (x) => { x.fillStyle = '#1E6FD0'; x.fillRect(0, 0, 64, 64); x.strokeStyle = '#fff'; x.lineWidth = 4; x.beginPath(); x.arc(32, 46, 22, Math.PI * 1.15, Math.PI * 1.85); x.stroke(); x.beginPath(); x.moveTo(32, 46); x.lineTo(20, 28); x.stroke(); x.fillStyle = '#fff'; for (const [a, b] of [[22, 18], [32, 14], [42, 18]]) { x.beginPath(); x.arc(a, b, 2.5, 0, 7); x.fill(); } }) }));
      swIk.position.set(0, 0.129, 0); sw.add(swIk); isaretle('silecekDepo', sw);
      // fren hidroliği (küçük, sarı-siyah kapak) — çeldirici
      const fh = new T.Group(); fh.position.set(-0.5, 0.78, -0.48); kap1.add(fh);
      kutu(fh, 0.1, 0.1, 0.08, mat(0xEDE6C8, 0.3, 0, { transparent: true, opacity: 0.8 }), 0, 0, 0); silindir(fh, 0.025, 0.025, 0.03, mat(0x1A1C1F, 0.5), 0, 0.065, 0, 16); isaretle('frenDepo', fh);
      // akü (siyah kutu, + kırmızı)
      const ak = new T.Group(); ak.position.set(0.5, 0.6, 0.18); kap1.add(ak);
      kutu(ak, 0.26, 0.2, 0.17, mat(0x1A1C1F, 0.6), 0, 0, 0);
      const akU = new T.Mesh(new T.PlaneGeometry(0.24, 0.15).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: doku(128, 80, (x) => { x.fillStyle = '#26292E'; x.fillRect(0, 0, 128, 80); x.fillStyle = '#E53935'; x.font = '800 30px Arial'; x.fillText('+', 10, 34); x.fillStyle = '#ddd'; x.fillText('−', 100, 34); x.font = '700 14px Arial'; x.fillText('12V', 50, 60); }) }));
      akU.position.y = 0.101; ak.add(akU);
      silindir(ak, 0.016, 0.016, 0.03, mat(0xD02B2B, 0.4), -0.09, 0.115, -0.04, 12); silindir(ak, 0.016, 0.016, 0.03, mat(0x666, 0.4, 0.5), 0.09, 0.115, -0.04, 12);
      isaretle('aku', ak);
      // hava filtresi kutusu
      const hf = kutu(kap1, 0.28, 0.14, 0.24, mat(0x24272B, 0.7), -0.52, 0.66, -0.1); isaretle('hava', hf);
    }

    /* =================== BAGAJ — x = -10 =================== */
    const bag = new T.Group(); bag.position.set(-10, 0, 0); S.add(bag);
    if (grup === 'B') {
      for (const s of [-1, 1]) { kutu(bag, 0.22, 0.55, 1.2, BOYA, s * 0.86, 0.72, 0); const tk = silindir(bag, 0.33, 0.33, 0.22, SIYAH, s * 0.85, 0.33, -0.2, 28); tk.rotation.z = Math.PI / 2; }
      kutu(bag, 1.95, 0.32, 0.2, BOYA, 0, 0.5, 0.62);                          // arka tampon
      for (const s of [-1, 1]) { const st = kutu(bag, 0.3, 0.12, 0.05, mat(0xB01426, 0.3, 0, { emissive: 0x2a0005 }), s * 0.72, 0.98, 0.6); }
      const halı = mat(0x3A3D42, 0.95);
      kutu(bag, 1.5, 0.04, 1.05, halı, 0, 0.56, 0);                            // bagaj tabanı
      kutu(bag, 1.5, 0.5, 0.04, halı, 0, 0.82, -0.52);                         // arka koltuk sırtı
      // açık bagaj kapağı
      const bk = new T.Group(); bk.position.set(0, 1.25, -0.45); bk.rotation.x = 1.2; bag.add(bk);
      kutu(bk, 1.7, 0.04, 1.0, BOYA, 0, 0, 0.5); const arkaCam = new T.Mesh(new T.PlaneGeometry(1.4, 0.5), mat(0x2A3845, 0.1, 0.6)); arkaCam.rotation.x = -Math.PI / 2; arkaCam.position.set(0, -0.025, 0.3); bk.add(arkaCam);
      // stepne yuvası (taban kapağı kaldırılmış)
      const kpk = kutu(bag, 0.9, 0.02, 0.62, mat(0x2D3034, 0.9), -0.25, 0.85, -0.38); kpk.rotation.x = 1.3;
      const stepne = new T.Group(); stepne.position.set(-0.25, 0.5, 0.0); bag.add(stepne);
      const lst = new T.Mesh(new T.TorusGeometry(0.25, 0.085, 16, 40), SIYAH); lst.rotation.x = Math.PI / 2; lst.castShadow = true; stepne.add(lst);
      const jnt = silindir(stepne, 0.18, 0.18, 0.12, mat(0xB8BEC5, 0.3, 0.8), 0, 0, 0, 28); isaretle('stepne', stepne);
      // kriko (makas)
      const kr = new T.Group(); kr.position.set(0.42, 0.6, -0.15); kr.rotation.y = 0.4; bag.add(kr);
      for (const s of [-1, 1]) { const k = kutu(kr, 0.28, 0.025, 0.04, mat(0x6B7178, 0.4, 0.7), 0, 0.06, s * 0.0); k.rotation.z = s * 0.35; }
      kutu(kr, 0.12, 0.02, 0.08, mat(0x6B7178, 0.4, 0.7), 0, 0.0, 0); kutu(kr, 0.08, 0.02, 0.06, mat(0x6B7178, 0.4, 0.7), 0, 0.13, 0);
      silindir(kr, 0.006, 0.006, 0.34, KROM, 0, 0.07, 0.03, 8).rotation.z = Math.PI / 2; isaretle('kriko', kr);
      // bijon anahtarı (L)
      const bj = new T.Group(); bj.position.set(0.15, 0.6, 0.3); bj.rotation.y = -0.3; bag.add(bj);
      const bj1 = silindir(bj, 0.012, 0.012, 0.36, KROM, 0, 0, 0, 10); bj1.rotation.z = Math.PI / 2;
      const bj2 = silindir(bj, 0.012, 0.012, 0.12, KROM, 0.18, 0, 0.06, 10); bj2.rotation.x = Math.PI / 2;
      silindir(bj, 0.022, 0.022, 0.05, mat(0x4A4F55, 0.4, 0.8), -0.19, 0, 0, 12).rotation.z = Math.PI / 2; isaretle('bijon', bj);
      // reflektör (kırmızı üçgen kutuda)
      const rf = new T.Group(); rf.position.set(0.48, 0.66, 0.28); bag.add(rf);
      kutu(rf, 0.32, 0.18, 0.05, mat(0x22252A, 0.6), 0, 0, 0);
      const ucg = new T.Mesh(new T.CircleGeometry(0.075, 3), mat(0xE53935, 0.3, 0, { emissive: 0x3a0000 })); ucg.position.set(0, 0.0, 0.027); ucg.rotation.z = Math.PI / 2; rf.add(ucg);
      rf.rotation.x = -0.9; isaretle('reflektor', rf);
      // ilk yardım çantası
      const iy = new T.Group(); iy.position.set(-0.55, 0.66, 0.3); bag.add(iy);
      kutu(iy, 0.26, 0.16, 0.16, mat(0xF4F5F2, 0.6), 0, 0, 0);
      const art = new T.Mesh(new T.PlaneGeometry(0.1, 0.1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: doku(64, 64, (x) => { x.fillStyle = '#F4F5F2'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#2E7D32'; x.fillRect(24, 8, 16, 48); x.fillRect(8, 24, 48, 16); }) }));
      art.position.y = 0.081; iy.add(art); isaretle('ilkyardim', iy);
    }

    /* =================== LASTİK — z = 10 (gerçek otomobil modeli) =================== */
    const lst0 = new T.Group(); lst0.position.set(0, 0, 10); S.add(lst0);
    if (grup !== 'A' && (typeof MODEL !== 'undefined')) {
      const A = agir ? MODEL.kamyon() : MODEL.kupe({ renk: 0xC8203A });
      A.grup.rotation.y = Math.PI / 2; lst0.add(A.grup);
      A.grup.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
      lst0.updateMatrixWorld(true); const wp = new T.Vector3(); let enIyi = null;
      (A.tekerler || []).concat(A.onTeker || []).forEach(t => { const p = new T.Vector3(); t.getWorldPosition(p); if (!enIyi || p.z < enIyi.z - 0.2 || (Math.abs(p.z - enIyi.z) < 0.2 && p.x < enIyi.x)) enIyi = p; });
      if (enIyi) wp.copy(enIyi); else wp.set(-0.8, 0.33, 8.7);
      const r = agir ? 0.5 : 0.34;
      const pick = new T.Mesh(new T.CylinderGeometry(r + 0.03, r + 0.03, 0.32, 24), new T.MeshBasicMaterial({ visible: false })); pick.rotation.z = Math.PI / 2;
      pick.position.copy(wp); S.add(pick); isaretle('lastik', pick);
      lst0.userData.teker = wp.clone();
    }

    /* =================== MOTOSİKLET (gidon POV + yan) — x = 0 =================== */
    const mot = new T.Group(); S.add(mot);
    if (grup === 'A') {
      // Gidon ve gösterge (sürücü gözünden), sürücü z=+0.6, bakış -z
      const gid = new T.Group(); gid.position.set(0, 1.0, 0); mot.add(gid);
      const boru = silindir(gid, 0.014, 0.014, 0.8, mat(0x2A2E33, 0.4, 0.6), 0, 0, 0, 14); boru.rotation.z = Math.PI / 2;
      for (const s of [-1, 1]) {
        const el = silindir(gid, 0.022, 0.022, 0.13, mat(0x15171A, 0.85), s * 0.36, 0, 0, 16); el.rotation.z = Math.PI / 2;
        const manet = new T.Group(); manet.position.set(s * 0.25, 0.01, -0.04); gid.add(manet);
        const mk = kutu(manet, 0.16, 0.012, 0.022, mat(0x9AA2AB, 0.3, 0.8), s * 0.08, 0, -0.03); mk.rotation.y = -s * 0.25;
        kutu(manet, 0.04, 0.035, 0.035, mat(0x2A2E33, 0.5), 0, 0, 0);
        if (s < 0) isaretle('mSolManet', manet); else isaretle('mSagManet', manet);
        if (s > 0) isaretle('mGaz', el);
      }
      const solB = new T.Group(); solB.position.set(-0.24, 0.0, 0.02); gid.add(solB);
      kutu(solB, 0.06, 0.05, 0.05, mat(0x1E2125, 0.6), 0, 0, 0);
      [['#FFB300', 0.014], ['#9AA3AD', -0.004], ['#9AA3AD', -0.02]].forEach(([c, y]) => kutu(solB, 0.025, 0.012, 0.01, mat(new T.Color(c).getHex(), 0.4), 0, y, 0.028));
      isaretle('mSolButon', solB);
      const sagB = new T.Group(); sagB.position.set(0.24, 0.0, 0.02); gid.add(sagB);
      kutu(sagB, 0.06, 0.05, 0.05, mat(0x1E2125, 0.6), 0, 0, 0); kutu(sagB, 0.022, 0.016, 0.012, mat(0xD32F2F, 0.4), 0, 0.012, 0.028); kutu(sagB, 0.022, 0.016, 0.012, mat(0x9AA3AD, 0.4), 0, -0.012, 0.028);
      isaretle('mMars', sagB);
      // gösterge paneli
      const gp = new T.Group(); gp.position.set(0, 1.12, -0.12); gp.rotation.x = 0.55; mot.add(gp);
      kutu(gp, 0.3, 0.16, 0.05, mat(0x15171A, 0.6), 0, 0, 0);
      const gpD = doku(512, 272, (x, w, h) => {
        x.fillStyle = '#07090C'; x.fillRect(0, 0, w, h);
        x.strokeStyle = '#DDE3EA'; x.lineWidth = 6; x.beginPath(); x.arc(256, 150, 100, Math.PI * 0.8, Math.PI * 2.2); x.stroke();
        x.fillStyle = '#DDE3EA'; x.font = '800 52px Arial'; x.textAlign = 'center'; x.fillText('0', 256, 165); x.font = '600 18px Arial'; x.fillText('km/h', 256, 192);
        x.fillStyle = '#22D36F'; x.font = '800 30px Arial'; x.fillText('N', 256, 238);
        // yakıt (sağ), hararet (sol), yağ (üst sol)
        x.fillStyle = '#DDE3EA'; for (let i = 0; i < 5; i++) x.fillRect(420, 200 - i * 26, i < 3 ? 46 : 46, 18); x.fillStyle = '#E53935'; x.fillRect(420, 200, 46, 18);
        x.fillStyle = '#DDE3EA'; x.font = '700 18px Arial'; x.fillText('E', 444, 240); x.fillText('F', 444, 80);
        x.fillRect(436, 40, 16, 20);
        for (let i = 0; i < 5; i++) { x.fillStyle = i > 3 ? '#E53935' : '#DDE3EA'; x.fillRect(46, 200 - i * 26, 46, 18); }
        x.fillStyle = '#DDE3EA'; x.fillText('C', 70, 240); x.fillText('H', 70, 80); x.fillRect(66, 36, 8, 24);
        x.fillStyle = '#FF3B30'; x.beginPath(); x.ellipse(160, 40, 22, 9, 0, 0, 7); x.fill(); x.fillRect(176, 28, 16, 6);
      });
      const gpM = new T.Mesh(new T.PlaneGeometry(0.28, 0.149), new T.MeshBasicMaterial({ map: gpD, toneMapped: false })); gpM.position.z = 0.026; gp.add(gpM);
      const bolgeM = (id, u, v, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ visible: false })); m.position.set(-0.14 + u * 0.28, (0.5 - v) * 0.149, 0.028); gp.add(m); isaretle(id, m); };
      bolgeM('mYakit', 443 / 512, 0.55, 0.04, 0.1); bolgeM('mHararet', 69 / 512, 0.55, 0.04, 0.1); bolgeM('mYag', 165 / 512, 40 / 272, 0.04, 0.03); bolgeM('mHiz', 0.5, 0.55, 0.09, 0.09);
      // depo (gidon altında, sürücü gözünden)
      const dep = new T.Mesh(new T.SphereGeometry(0.22, 28, 18), BOYA); dep.scale.set(0.9, 0.55, 1.4); dep.position.set(0, 0.86, 0.28); dep.castShadow = true; mot.add(dep); isaretle('mDepo', dep);
      // Yan görünüm: gerçek motosiklet modeli (x = 8), görünmez seçim hacimleri
      if ((typeof MODEL !== 'undefined')) {
        const yan = new T.Group(); yan.position.set(8, 0, 0); S.add(yan);
        const A = MODEL.motosiklet('a', { surucu: false }); yan.add(A.grup);
        A.grup.traverse(m => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
        yan.updateMatrixWorld(true);
        const tp = (A.tekerler || []).map(t => { const p = new T.Vector3(); t.getWorldPosition(p); return p; });
        const arka = tp[0] || new T.Vector3(7.3, 0.32, 0), on = tp[1] || new T.Vector3(8.7, 0.32, 0), R0 = A.tekerR || 0.32, WB = on.x - arka.x;
        const hacim = (id, x, y, z, w, h, d) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ visible: false })); m.position.set(x, y, z); S.add(m); isaretle(id, m); return m; };
        for (const p of tp) { const m = new T.Mesh(new T.CylinderGeometry(R0 + 0.03, R0 + 0.03, 0.2, 24).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ visible: false })); m.position.copy(p); S.add(m); isaretle('mLastik', m); }
        // vites pedalı (sol ayak önü), arka fren (sağ ayak önü), yan ayak (sol alt), akü (sele altı)
        const g = arka.x + WB * 0.47;
        const vp = new T.Group(); vp.position.set(g + 0.1, 0.33, -0.17); S.add(vp); kutu(vp, 0.2, 0.02, 0.025, KROM, 0, 0, 0).rotation.z = -0.15; kutu(vp, 0.025, 0.025, 0.07, KROM, 0.1, 0.02, -0.03); isaretle('mVites', vp);
        const fp = new T.Group(); fp.position.set(g + 0.1, 0.3, 0.17); S.add(fp); kutu(fp, 0.2, 0.02, 0.025, KROM, 0, 0, 0).rotation.z = 0.12; kutu(fp, 0.05, 0.03, 0.05, KROM, 0.1, 0.0, 0.02); isaretle('mArkaFren', fp);
        const ya = new T.Group(); ya.position.set(g - 0.05, 0.3, -0.16); ya.rotation.x = -0.9; ya.rotation.z = 0.35; S.add(ya); kutu(ya, 0.025, 0.3, 0.025, mat(0x2A2E33, 0.4, 0.6), 0, -0.15, 0); kutu(ya, 0.06, 0.015, 0.05, mat(0x2A2E33, 0.4, 0.6), 0, -0.3, 0); isaretle('mYanAyak', ya);
        const ak = new T.Group(); ak.position.set(arka.x + WB * 0.33, 0.62, -0.13); S.add(ak); kutu(ak, 0.16, 0.12, 0.07, mat(0x1A1C1F, 0.6), 0, 0, 0); kutu(ak, 0.03, 0.02, 0.012, mat(0xD02B2B, 0.4), -0.05, 0.03, -0.04); isaretle('mAku', ak);
        hacim('mSele', arka.x + WB * 0.3, 0.82, 0, 0.5, 0.1, 0.28);
        mot.userData.yan = { arka, on, g, WB };
      }
      mot.position.set(0, 0, 0);
    }

    if ((typeof MODEL !== 'undefined') && MODEL.dogrusal) [kok, kap1, bag, mot].forEach(g => MODEL.dogrusal(g));

    /* =================== Bakış noktaları =================== */
    const ky = grup === 'C' ? 1.15 : 0;
    const V = (x, y, z) => new T.Vector3(x, y, z);
    const BAKIS = {
      pano: { k: V(0, 1.24 + ky, 0.12), h: V(0, 1.02 + ky, -0.73), f: 46, gosterge: { mer: V(0, 1.095 + ky, -0.728), yon: V(0, 0.22, 1), gen: [0.62, 0.38] } },
      direksiyon: { k: V(0, 1.22 + ky, 0.2), h: V(0.0, 0.8 + ky, -0.45), f: 60 },
      tavan: { k: V(0.05, 1.12 + ky, 0.25), h: V(0.32, 1.35 + ky, -0.5), f: 62 },
      kapi: { k: V(0.05, 1.15 + ky, 0.25), h: V(-0.45, 0.95 + ky, -0.45), f: 70 },
      orta: { k: V(0.0, 1.18 + ky, 0.25), h: V(0.45, 0.7 + ky, -0.35), f: 66 },
      kaput: { k: V(10, 1.75, 1.7), h: V(10, 0.6, -0.05), f: 55 },
      bagaj: { k: V(-10, 1.75, 1.55), h: V(-10, 0.55, 0.0), f: 55 },
      lastik: { k: null, h: null, f: 55 },
      mGidon: { k: V(0, 1.42, 0.62), h: V(0, 0.98, -0.2), f: 62 },
      mPano: { k: V(0, 1.36, 0.22), h: V(0, 1.12, -0.12), f: 40, gosterge: { mer: V(0, 1.12, -0.12), yon: V(0, 0.52, 0.85), gen: [0.34, 0.24] } },
      mYan: { k: V(8.1, 0.95, -2.3), h: V(8.0, 0.5, 0), f: 50 },
      mSag: { k: V(8.3, 0.85, 1.6), h: V(8.15, 0.35, 0.1), f: 50 },
      genel: { k: V(0, 1.2 + ky, 0.22), h: V(0, 0.95 + ky, -0.8), f: 64 },
    };
    if (mot.userData.yan) { const y = mot.userData.yan; BAKIS.mYan.k = V(y.g + 0.2, 0.95, -2.2); BAKIS.mYan.h = V(y.g, 0.48, 0); BAKIS.mSag.k = V(y.g + 0.6, 0.8, 1.4); BAKIS.mSag.h = V(y.g + 0.1, 0.32, 0.12); }
    if (lst0.userData.teker) { const w = lst0.userData.teker; BAKIS.lastik.k = agir ? V(w.x - 2.6, 1.5, w.z - 2.4) : V(w.x - 1.5, 0.85, w.z - 1.2); BAKIS.lastik.h = V(w.x, w.y, w.z); }

    /* =================== Etkileşim =================== */
    const ray = new T.Raycaster(), fare = new T.Vector2();
    const sorular = (SORULAR[grup] || SORULAR.B).slice();
    if (mod === 'sinav') sorular.sort(() => Math.random() - 0.5);
    let si = 0, hata = 0, dogru = 0, bulunan = new Set(), bitti = false, hedefBak = null, anim = null;
    const vurgula = new Map();
    const parlat = (id, renk) => {
      (parcalar[id] || []).forEach(m => m.traverse(c => {
        if (!c.isMesh || !c.material || c.material.visible === false) return;
        if (!vurgula.has(c)) vurgula.set(c, { mat: c.material });
        const yeni = c.material.clone(); if (yeni.emissive) { yeni.emissive.setHex(renk); yeni.emissiveIntensity = 0.55; } c.material = yeni;
      }));
    };
    const temizle = () => { vurgula.forEach((v, c) => c.material = v.mat); vurgula.clear(); };

    function git(ad, ani = true) {
      const b0 = BAKIS[ad] || BAKIS.genel; if (!b0.k) return;
      const dis = ['lastik', 'mYan', 'mSag', 'kaput', 'bagaj', 'mGidon'].includes(ad), dar = kam.aspect < 0.8;
      let b = { h: b0.h, k: b0.h.clone().add(b0.k.clone().sub(b0.h).multiplyScalar(dar && dis ? 2.1 : dis ? 1.35 : 1.0)), f: Math.min(90, (dar && !dis ? b0.f + 18 : b0.f) + (dis ? 0 : 8)) };
      if (b0.gosterge) {
        // Gösterge yüzünü ekrana sığdır (yatay ekranda tam genişlik, dikey ekranda orta bölüm); kamera yüzün tam önünden bakar
        const G = b0.gosterge, f = 40, yatay = Math.atan(Math.tan(f * Math.PI / 360) * kam.aspect), gen = kam.aspect < 1 ? G.gen[1] : G.gen[0];
        const d = Math.min(1.0, Math.max(0.3, gen / 2 / Math.tan(yatay)));
        b = { h: G.mer.clone(), k: G.mer.clone().add(G.yon.clone().normalize().multiplyScalar(d)), f };
      }
      const k0 = kam.position.clone(), h0 = hedefBak ? hedefBak.clone() : b.h.clone(), f0 = kam.fov;
      if (!ani) { kam.position.copy(b.k); hedefBak = b.h.clone(); kam.fov = b.f; kam.lookAt(hedefBak); kam.updateProjectionMatrix(); return; }
      const t0 = performance.now(), sure = 900;
      anim = (t) => { const u = Math.min(1, (t - t0) / sure), e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
        kam.position.lerpVectors(k0, b.k, e); hedefBak = h0.clone().lerp(b.h, e); kam.fov = f0 + (b.f - f0) * e; kam.updateProjectionMatrix(); kam.lookAt(hedefBak); if (u >= 1) anim = null; };
    }

    function arayuz() {
      const q = sorular[si];
      const baslik = mod === 'sinav' ? 'Direksiyon sınavı · Araç bilgisi sorgulama' : 'Simülasyon eğitimi · Araç bilgisi';
      if (bitti) {
        const gecti = hata < 5;
        ui.innerHTML = `<div class="ab-ust"><button class="ab-x" aria-label="Kapat">✕</button><span class="ab-bas">${baslik}</span></div>
          <div class="ab-sonuc ${gecti ? 'ok' : 'no'}"><b>${gecti ? 'Araç bilgisi bölümünü geçtin!' : 'Sınav bitti: 5 mavi hata'}</b>
          <p>${dogru} doğru · ${hata} hatalı. Gerçek sınavda mavi renkli sorulardan 5'ini hatalı cevaplayan aday başarısız sayılır.</p>
          <button class="ab-btn" data-yeniden>Yeniden başla</button></div>`;
        ui.querySelector('[data-yeniden]').onclick = () => { si = 0; hata = 0; dogru = 0; bitti = false; if (mod === 'sinav') sorular.sort(() => Math.random() - 0.5); temizle(); git(sorular[0].v); arayuz(); };
        ui.querySelector('.ab-x').onclick = kapat; return;
      }
      const coklu = q.coklu ? ` <span class="ab-say">${bulunan.size}/${q.h.length}</span>` : '';
      ui.innerHTML = `<div class="ab-ust"><button class="ab-x" aria-label="Kapat">✕</button><span class="ab-bas">${baslik}</span>
          <div class="ab-mod"><button data-m="egitim" class="${mod === 'egitim' ? 'on' : ''}">Eğitim</button><button data-m="sinav" class="${mod === 'sinav' ? 'on' : ''}">Sınav</button></div></div>
        <div class="ab-soru"><div class="ab-ilerle">Soru ${si + 1}/${sorular.length}${q.mavi ? ' · <span class="ab-mavi">MAVİ</span>' : ''} · Hata ${hata}/5</div>
          <div class="ab-komisyon"><span class="ab-av" aria-hidden="true">👮</span><p>${q.s}${coklu}</p></div></div>
        <div class="ab-alt"><div class="ab-geri" aria-live="polite"></div>
          ${mod === 'egitim' ? '<button class="ab-btn ab-ipucu">İpucu göster</button>' : ''}<button class="ab-btn ab-gec">Geç</button></div>`;
      ui.querySelector('.ab-x').onclick = kapat;
      ui.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { mod = b.dataset.m; si = 0; hata = 0; dogru = 0; bulunan.clear(); temizle(); arayuz(); git(sorular[0].v); });
      const ip = ui.querySelector('.ab-ipucu'); if (ip) ip.onclick = () => { q.h.forEach(id => parlat(id, 0xF2C21B)); };
      ui.querySelector('.ab-gec').onclick = () => cevapla(null);
    }
    function geribildirim(html, tur) { const g = ui.querySelector('.ab-geri'); if (g) { g.className = 'ab-geri ' + tur; g.innerHTML = html; } }
    function sonraki() { si++; bulunan.clear(); temizle(); if (si >= sorular.length || hata >= 5) { bitti = true; arayuz(); git('genel'); return; } arayuz(); git(sorular[si].v); }
    let kilit = false;
    function cevapla(id) {
      if (kilit || bitti) return; const q = sorular[si];
      if (id && q.h.includes(id)) {
        parlat(id, 0x22D36F); bulunan.add(id);
        if (id === 'tavanLamba' && parcalar.tavanLamba.ac) parcalar.tavanLamba.ac();
        if (q.coklu && bulunan.size < q.h.length) { geribildirim(`✓ ${ETIKET[id]} — doğru. ${q.h.length - bulunan.size} parça daha.`, 'ok'); const s = ui.querySelector('.ab-say'); if (s) s.textContent = `${bulunan.size}/${q.h.length}`; return; }
        dogru++; geribildirim(`✓ Doğru: ${q.h.map(h => ETIKET[h]).join(', ')}. ${q.a}`, 'ok');
      } else {
        hata += q.mavi ? 1 : 0;
        if (id) parlat(id, 0xE53935);
        q.h.forEach(h => parlat(h, 0xF2C21B));
        geribildirim(`${id ? `✗ Bu ${ETIKET[id] || 'parça'}.` : '✗ Geçildi.'} Doğrusu: ${q.h.map(h => ETIKET[h]).join(', ')}. ${q.a}`, 'no');
      }
      kilit = true; setTimeout(() => { kilit = false; sonraki(); }, mod === 'sinav' ? 1800 : 3600);
    }
    function sec(e) {
      const r = tuval.getBoundingClientRect(); const p = e.changedTouches ? e.changedTouches[0] : e;
      fare.set(((p.clientX - r.left) / r.width) * 2 - 1, -((p.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(fare, kam);
      const hits = ray.intersectObjects(S.children, true);
      const h = hits.find(x => x.object.userData.parca);
      if (h) cevapla(h.object.userData.parca);
    }
    // ---- Serbest bakış: sürükle = başını çevir, ok düğmeleri / WASD = yürü, tekerlek / iki parmak = yakınlaştır ----
    const bakis = { yaw: 0, pitch: 0, sur: null, oynadi: false, yuru: { i: 0, y: 0 }, pin: null };
    const yonAl = () => { const d = (hedefBak || V(0, 1, 0)).clone().sub(kam.position).normalize(); bakis.yaw = Math.atan2(d.z, d.x); bakis.pitch = Math.asin(Math.max(-1, Math.min(1, d.y))); };
    const yonUygula = () => { const c = Math.cos(bakis.pitch); hedefBak = kam.position.clone().add(V(Math.cos(bakis.yaw) * c, Math.sin(bakis.pitch), Math.sin(bakis.yaw) * c)); kam.lookAt(hedefBak); };
    tuval.style.touchAction = 'none';
    tuval.addEventListener('pointerdown', e => { if (anim) return; bakis.sur = { x: e.clientX, y: e.clientY, id: e.pointerId }; bakis.oynadi = false; yonAl(); });
    tuval.addEventListener('pointermove', e => { const s0 = bakis.sur; if (!s0 || s0.id !== e.pointerId || bakis.pin) return; const dx = e.clientX - s0.x, dy = e.clientY - s0.y;
      if (!bakis.oynadi && Math.hypot(dx, dy) < 6) return; bakis.oynadi = true; s0.x = e.clientX; s0.y = e.clientY;
      const hiz = (kam.fov / 60) * 0.0034; bakis.yaw -= dx * hiz; bakis.pitch = Math.max(-1.25, Math.min(1.25, bakis.pitch + dy * hiz)); yonUygula(); });
    const birak = () => { bakis.sur = null; }; tuval.addEventListener('pointerup', birak); tuval.addEventListener('pointercancel', birak);
    const zoom = k => { kam.fov = Math.max(28, Math.min(95, kam.fov * k)); kam.updateProjectionMatrix(); };
    tuval.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.08 : 0.92); }, { passive: false });
    tuval.addEventListener('touchstart', e => { if (e.touches.length === 2) bakis.pin = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); }, { passive: true });
    tuval.addEventListener('touchmove', e => { if (e.touches.length === 2 && bakis.pin) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); zoom(bakis.pin / d); bakis.pin = d; } }, { passive: true });
    tuval.addEventListener('touchend', e => { if (e.touches.length < 2) bakis.pin = null; }, { passive: true });
    // Yürüme: göz yüksekliği 1,65 m, aracın çevresinde 9 m'lik alan
    const yuruKutu = document.createElement('div'); yuruKutu.className = 'ab-yuru';
    yuruKutu.innerHTML = '<button data-y="i" aria-label="İleri yürü">▲</button><button data-y="s" aria-label="Sola yürü">◀</button><button data-y="g" aria-label="Geri yürü">▼</button><button data-y="d" aria-label="Sağa yürü">▶</button><button data-y="goz" class="ab-goz" aria-label="İnsan gözü yüksekliğine geç">👁</button>';
    kap.appendChild(yuruKutu);
    const tus = (k, v) => { if (k === 'i') bakis.yuru.i = v; if (k === 'g') bakis.yuru.i = -v; if (k === 's') bakis.yuru.y = -v; if (k === 'd') bakis.yuru.y = v; };
    yuruKutu.querySelectorAll('[data-y]').forEach(b => { const k = b.dataset.y;
      if (k === 'goz') { b.onclick = () => { anim = null; yonAl(); kam.position.y = 1.65; bakis.pitch = Math.max(-0.5, Math.min(0.3, bakis.pitch)); kam.fov = 62; kam.updateProjectionMatrix(); yonUygula(); }; return; }
      b.addEventListener('pointerdown', e => { e.preventDefault(); anim = null; yonAl(); tus(k, 1); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => tus(k, 0))); });
    const klavye = e => { const m = { w: 'i', ArrowUp: 'i', s: 'g', ArrowDown: 'g', a: 's', ArrowLeft: 's', d: 'd', ArrowRight: 'd' }[e.key]; if (!m || !calis) return; if (e.type === 'keydown' && !e.repeat) { anim = null; yonAl(); } tus(m, e.type === 'keydown' ? 1 : 0); };
    document.addEventListener('keydown', klavye); document.addEventListener('keyup', klavye);
    let sonT = 0;
    const yuruAdim = t => { const dt = Math.min(0.05, (t - (sonT || t)) / 1000); sonT = t; const { i, y } = bakis.yuru; if (!i && !y) return;
      const fx = Math.cos(bakis.yaw), fz = Math.sin(bakis.yaw), v = 1.6 * dt; const p = kam.position;
      p.x += (fx * i - fz * y) * v; p.z += (fz * i + fx * y) * v; if (p.y > 2.2 || p.y < 1.2) p.y += (1.65 - p.y) * Math.min(1, dt * 4);
      const r = Math.hypot(p.x, p.z); if (r > 9) { p.x *= 9 / r; p.z *= 9 / r; } yonUygula(); };
    tuval.addEventListener('click', e => { if (bakis.oynadi) { bakis.oynadi = false; return; } sec(e); });
    // Eğitim modunda üzerine gelince ad etiketi
    const etk = document.createElement('div'); etk.className = 'ab-etiket'; kap.appendChild(etk);
    tuval.addEventListener('pointermove', e => {
      if (mod !== 'egitim') { etk.style.opacity = 0; return; }
      const r = tuval.getBoundingClientRect(); fare.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(fare, kam); const h = ray.intersectObjects(S.children, true).find(x => x.object.userData.parca);
      if (h && ETIKET[h.object.userData.parca]) { etk.textContent = ETIKET[h.object.userData.parca]; etk.style.opacity = 1; etk.style.transform = `translate(${e.clientX - r.left + 14}px, ${e.clientY - r.top + 10}px)`; tuval.style.cursor = 'pointer'; }
      else { etk.style.opacity = 0; tuval.style.cursor = ''; }
    });

    function boyut() { const w = kap.clientWidth, h = kap.clientHeight; R.setSize(w, h, false); kam.aspect = w / h; kam.updateProjectionMatrix(); if (sorular && sorular[si] && !anim) git(bitti ? 'genel' : sorular[si].v, false); }
    const ro = new ResizeObserver(boyut); ro.observe(kap); boyut();
    let calis = true;
    function dongu(t) { if (!calis) return; if (anim) anim(t); else yuruAdim(t); R.render(S, kam); requestAnimationFrame(dongu); }
    function kapat() { calis = false; document.removeEventListener('keydown', klavye); document.removeEventListener('keyup', klavye); ro.disconnect(); R.dispose(); kap.innerHTML = ''; kap.classList.remove('ab-kap'); ayar.kapat && ayar.kapat(); }
    git(sorular[0].v, false); arayuz(); requestAnimationFrame(dongu);
    const atla = i => { si = i; bulunan.clear(); temizle(); arayuz(); git(sorular[si].v, false); };
    return { kapat, git, atla, cevapla: id => cevapla(id), sorular, _sahne: S, _kam: kam };
  }

  window.ARACBILGI = { ac, SORULAR };
})();
