# Instagram (@ehliyetbendeapp) Reel bölümleri — tekrar etme!
Karakterler: HOCA (gözlüklü, bıyıklı, sinirli ama sevimli) ve ZEYNEP (öğrenci). İstenirse yeni öğrenci adı (ogrenci_ad) kullanılabilir.

| # | Tarih | Başlık / konu | Dosya |
|---|-------|---------------|-------|
| 1 | 2026-12-06 | Sınavda hocayı delirtmek — dörtlüyü sinyal sanmak | bolum01.json |
| 2 | 2026-12-07 | Yokuşta kalkış kâbusu — el freni inince araba geri kayıyor, kamyoncu korkuyor | bolum02.json (paylaşılan sürüm surus1 arka planlı; JSON artık arkaplan/rampa.mp4) |
| 3 | 2026-12-09 | Paralel park felaketi — 14. manevra, arkadaki araca TAK, otobüs yolcuları yürüyerek gitti (yeni standart: "Ehliyet Bende'yi indir" kapanışı) | bolum03.json · arkaplan/paralel_park_v2.mp4 (özel sahne) |
| 4 | 2026-12-10 | Yaya geçidi kilitlenmesi — yayalara, nineye, güvercine yol veriyor; geçit boşken hâlâ bekliyor, kuyruk korna çalıyor | bolum04.json · arkaplan/yaya_gecidi.mp4 (özel sahne) |
| 5 | 2026-12-10 (2. paylaşım) | 50'lik yolda 20 ile gitmek — kaldırımdaki bastonlu teyze yürüyerek sollıyor, arkada araba ve otobüs korna çalıyor | bolum05.json · arkaplan/hiz_siniri.mp4 (özel sahne) |
| 6 | 2026-12-11 | Sinyali 2 km önce açmak — sol sinyal yanarken sağa park ediyor, arkadaki araç ve otobüs bekleyip korna çalarak geçiyor | bolum06.json · arkaplan/sinyal.mp4 (özel sahne) |
| 7 | 2026-12-11 (2. paylaşım) | Hocanın gizli fren pedalı — kırmızı ışıkta öndeki araca yarım metre kala duruyor, freni hoca basmış | bolum07.json · arkaplan/gizli_fren.mp4 (özel sahne) |
| 8 | 2026-12-11 (3. paylaşım; kullanıcı arşivlenmesini istedi, web arayüzünde arşivleme yok) | Korna yerine silecek — öndeki araç geri geri geliyor, Zeynep güneşli havada silecek + cam suyu çalıştırıyor, hoca kornayı gösteriyor | bolum08.json · sahne silecek_ic (YENİ FORMAT, araç içi; arkaplan/silecek_ic.mp4) |
| 9 | 2026-12-13 | Ayna ayarı on dakika — Zeynep dikiz aynasını kendine çevirip ruj kontrolü yapıyor, yeşilde arkadaki kuyruk korna çalıyor | bolum09.json · sahne ayna_ic (YENİ FORMAT, araç içi; arkaplan/ayna_ic.mp4) |
| 10 | 2026-12-14 12:30 (Instagram'da planlandı) | Kemer nerede? — "her şeyi kontrol ettim" diyen Zeynep kemeri takmamış, trafik polisi düdükle durduruyor, ceza | bolum10.json · sahne kemer_ic (arkaplan/kemer_ic.mp4) |
| 11 | 2026-12-15 12:30 (Instagram'da planlandı) | El freni çekili — araba sürünüyor, tekerlerden duman, koşucu solluyor, arkadaki korna çalıyor | bolum11.json · sahne el_freni_ic (arkaplan/el_freni_ic.mp4) |
| 12 | 2026-12-16 12:30 (planlandı; yayında olduğu 16 Aralık akşamı doğrulandı — o günün otomatik görevi ikinci Reel atmadı) | Üç arabalık park — otoparkta çapraz girip 3 park yerini kaplıyor, drone çekimi | bolum12.json · sahne otopark_ic (arkaplan/otopark_ic.mp4) |

Fikir havuzu (kullanınca listeye taşı): kavşakta yol hakkı, e-sınav "hangisi trafik işareti", motor stop, gece sürüşü uzun far, kar yağışı zincir, sınav sonucu bekleme anı, annenin "geçtin mi" telefonu, otoparkta 3 araba kaplamak (KULLANILDI, bölüm 12), dönel kavşakta tur atmak.

## Arka plan — KONUYLA UYUMLU OLMALI (kullanıcı isteği)
Her bölümün JSON'una `"video": "arkaplan/<dosya>.mp4"` ekle. Arka plan, diyalogdaki konuyu göstermeli (yokuş konusu → rampa, park konusu → park sahnesi...).
Klipler uygulamanın kendi 3D pist anlatımından kaydedildi (`arkaplan_kaydet.js`).

| Dosya | Sahne | Uygun konular |
|-------|-------|---------------|
| arkaplan/rampa.mp4 | 3. Rampada kalkış (Serbest kamera) | yokuşta kalkış, geri kayma, el freni, motor stop yokuşta |
| arkaplan/paralel_park.mp4 | 4. Paralel park | paralel park, 14 manevra, kaldırıma çarpma, ayna |
| arkaplan/cep_park.mp4 | 5. Cep (geri) park | geri park, otoparkta 3 araba kaplamak (KULLANILDI, bölüm 12), park yeri |
| arkaplan/u_donusu.mp4 | 6. U dönüşü (3 hamle) | U dönüşü, üç hamle, direksiyon çevirme |
| arkaplan/geri_gitme.mp4 | 7. 25 m geri gitme | geri vites, geri gitme, ayna/omuz kontrolü |
| arkaplan/kavsak_dur.mp4 | 8. Dur ve sağa dön | DUR levhası, kavşakta yol hakkı, sinyal, sağa dönüş |
| arkaplan/kalkis.mp4 | 2. Kalkış (Dış kamera) | ilk kalkış, motor stop, kemer, vites, ilk gün |
| surus1.mp4 (varsayılan) | Şehir içi trafik | trafik, yaya geçidi, hız sınırı, şerit, korna, genel trafik |

Uygun klip yoksa yenisini kaydet (yaklaşık 5 dk sürer), tabloya ekle ve commit et:
`node arkaplan_kaydet.js "<pist sekmesi metni>" 10 arkaplan/<ad>.mp4 <Serbest|Dış|Üstten|Sürücü> <oto|moto|kamyon|otobus|tir> 0.5`
Pist sekmeleri (oto): Araç kontrolü, Kalkış, Rampada kalkış, Paralel park, Cep park, U dönüşü, 25 m geri gitme, Dur ve sağa dön. Motosiklet sekmesinde slalom/sekiz/düz çizgi vb. de var.
Hiçbir sahne uymuyorsa (ör. e-sınav, sonuç bekleme) en yakın olanı seç ya da surus1.mp4 kullan, ama konuyla çelişen bir sahne seçme.

## ⭐⭐ YENİ FORMAT (2026-12-11, kullanıcı isteği: "aşağıda gözükmesin Zeynep ve Hoca, daha gerçekçi bakış açısı, araç içi kamerası") — BUNU İZLE
Örnek: `bolum07_ic.json` + sahne `SAHNELER.gizli_fren_ic` (sahne.html). Alttaki çizgi karakter paneli YOK; tüm ekran (1080x1920) 3D sahne.
- JSON: `"video"` yerine `"sahne": "<ad>_ic"` yaz → reel.py önce TTS yapar, konuşma zamanlarını sahneye verir ve sahneyi DİKEY render eder (~12 dk; `nohup` ile arka planda çalıştır, bitmesini bekle). Aynı metinle tekrar birleştirmek için `SAHNE_ATLA=1`.
- Soğuk açılış zorunlu: `"acilis": {"video_t": {"satir": 0, "uc": "t1", "ofset": -0.65}, "sure": 1.8, "yazi": ["İKİ KELİME", "MERAK SORUSU?"]}` → ilk 1.8 sn en komik an + dev soru + "SONA KADAR İZLE!".
- Sahne: öğrenci aracına `kabinEkle(ogr)` (Zeynep sürücü, Hoca yanında; gösterge paneli, telefonda Ehliyet Bende, çift pedal; ağız konuşmayla oynar). Kamera `aracKam` ile araç içinden: `pov` (sürücü gözü), `zeynep`, `hoca` (yakın), `ikisi`, gerekiyorsa detay (`pedal`) ve sonda kısa `dis` çekimi. Kesmeleri ve olayları `KONUSMA` (K[i].t0/t1) zamanlarına bağla: konuşan kişi kadrajda olsun, olay (fren, çarpma vb.) ilgili cümleyle eş zamanlı olsun. `KB.oy(ad !== 'dis')` iç çekimlerde gövdeyi oyar.
- Araç hareket ve çarpışma kuralları aynen geçerli (surusPlani, engeller, içinden geçme yok). Kontrol: `DIKEY=1 node sahne_kaydet.js <ad> --kare ... /tmp/ic` ile karelere bak.
- Diyalog kapanışı ve CTA kuralları aşağıdaki standarttaki gibi.

## ⭐ GÜNCEL STANDART (diyalog kuralları geçerli; görsel format için yukarıdaki YENİ FORMAT'ı kullan) (kullanıcı onayladı: "aynen bu şekilde devam, bozma") — bunu izle
Örnek bölüm: `sablon_ornek.json` + arka plan `arkaplan/paralel_park_v2.mp4` (kullanıcının beğendiği sürüm).

1) DİYALOG KAPANIŞI (zorunlu): Öğrenci uygulamada yapıp gerçekte yapamıyormuş gibi GÖSTERİLMEZ.
   - Sondan bir önceki satır, öğrenci: "Ama hocam, geçen derste bunu çok iyi yapmıştım!" (benzeri; "duygu":{"h":"kizgin"})
   - Son satır, HOCA: "Yapamıyorsan Ehliyet Bende'yi indir, her gün <konuya uygun: pistte / e-sınavda / derste> çalış!" ("fx":"ding")
   - Kalıp: kanca → saçmalık → "..." şok → hocanın sert cevabı (cok_kizgin) → öğrenci bahanesi → hoca: Ehliyet Bende'yi indir.

2) ARKA PLAN: Özel 3D sahne (sahneler/sahne.html), oyundan kayıt değil. Daha detaylı ve ilgi çekici:
   binalar/dükkanlar, park etmiş gerçekçi araçlar (MODEL.kupe/midibus), yayalar, çizgi roman balonları (balon/balonGoster), hareketli kamera.
   - ARAÇ GERÇEK ARAÇ GİBİ HAREKET ETMELİ: `surusPlani` (bisiklet modeli) kullan — sadece ileri/geri + direksiyon; anahtar karelerle kaydırma YOK.
   - ASLA BAŞKA ARACIN/NESNENİN İÇİNDEN GEÇMEMELİ: tüm araçlar, bordür, otobüs `engeller` listesinde; temas olursa araç durur ("TAK!").
   - Sahne olayları diyalogla eş zamanlı (şok anı ≈ 10-11 sn, sert cevap ≈ 11-15, bahane ≈ 15-19, kapanış ≈ 19-25; son kart ≈ 25+).
   - Özne kadrajın üst %65'inde dursun (alt kısım altyazı).
   - Doğrulama: `UST=1 node sahneler/sahne_kaydet.js <sahne> --kare 2,5,8,10.5,13,16,19,22 <klasor>` (kuşbakışı) → içinden geçme yok mu bak;
     normal kamerayla da birkaç kare al. Sonra: `node sahneler/sahne_kaydet.js <sahne> arkaplan/<sahne>.mp4 30 24` (~7 dk; uzun sürerse nohup ile arka planda çalıştır, bitmesini bekle).
   - Hazır özel sahneler: kemer_ic (trafik polisi + polis aracı, hoca kemerli/Zeynep kemersiz, 'kemer' çekimi; ortak yardımcılar icAracKur/icKamera/polis/duman), el_freni_ic (el freni kolu + 'elfreni' çekimi, gösterge lambası, tekerlek dumanı, koşucu, takip eden araç), otopark_ic (otopark zemini + dik park çizgileri, çapraz park, 'drone' kuşbakışı çekimi), gizli_fren_ic (YENİ FORMAT, araç içi), ayna_ic (YENİ FORMAT, araç içi; dikiz aynasında GERÇEK YANSIMA — render target, ayna pivotu KB.g.userData.ayna; 'ayna' yakın çekimi, 'arka' arka cam çekimi, kırmızı→yeşil ışık, arkada korna çalan kuyruk 2 araba + midibüs), silecek_ic (YENİ FORMAT, araç içi; ön camda çalışan silecekler + cam suyu damlaları, geri gelen araç, 'korna' detay çekimi direksiyon göbeği; diğerleri eski yatay format — yeni bölümde `_ic` sürümünü yaz), paralel_park (arkaplan/paralel_park_v2.mp4), yaya_gecidi (arkaplan/yaya_gecidi.mp4; düz şeritte gerçekçi yavaşlama/kalkış örneği), hiz_siniri (arkaplan/hiz_siniri.mp4; takip eden araçlar sabit mesafede, kaldırımda sollayan nine, 50 levhası), sinyal (arkaplan/sinyal.mp4; akıcı surusPlani parçaları {bas:false,son:false} ile şerit değiştirip kaldırıma park, yanıp sönen sol sinyal göstergesi; kuşbakışı için USTX=<x> ile kamera kaydırılabilir), gizli_fren (arkaplan/gizli_fren.mp4; trafik ışığı + yaya geçidi, iki yön de kırmızıda bekliyor, sert fren + burun dalışı, öndeki araç engel). Yeni konu → sahne.html'e SAHNELER.<ad> ekle (paralel_park'ı örnek al).
   - Eski oyun kayıtları (arkaplan/rampa.mp4 vb.) sadece yedek; özel sahne yazılamazsa kullan.
