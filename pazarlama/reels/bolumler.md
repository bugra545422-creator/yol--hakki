# Instagram (@ehliyetbendeapp) Reel bölümleri — tekrar etme!
Karakterler: HOCA (gözlüklü, bıyıklı, sinirli ama sevimli) ve ZEYNEP (öğrenci). İstenirse yeni öğrenci adı (ogrenci_ad) kullanılabilir.

| # | Tarih | Başlık / konu | Dosya |
|---|-------|---------------|-------|
| 1 | 2026-12-06 | Sınavda hocayı delirtmek — dörtlüyü sinyal sanmak | bolum01.json |
| 2 | 2026-12-07 | Yokuşta kalkış kâbusu — el freni inince araba geri kayıyor, kamyoncu korkuyor | bolum02.json (paylaşılan sürüm surus1 arka planlı; JSON artık arkaplan/rampa.mp4) |

Fikir havuzu (kullanınca listeye taşı): paralel park 14 manevra, kavşakta yol hakkı, ayna ayarı 10 dk, e-sınav "hangisi trafik işareti", hız sınırı 50'de 20 ile gitmek, kemeri takmayı unutmak, motor stop, yaya geçidinde herkese yol vermek, hocanın gizli fren pedalı, korna yerine silecek, gece sürüşü uzun far, kar yağışı zincir, sınav sonucu bekleme anı, annenin "geçtin mi" telefonu, otoparkta 3 araba kaplamak, dönel kavşakta tur atmak, şerit değiştirirken sinyali 2 km önce açmak.

## Arka plan — KONUYLA UYUMLU OLMALI (kullanıcı isteği)
Her bölümün JSON'una `"video": "arkaplan/<dosya>.mp4"` ekle. Arka plan, diyalogdaki konuyu göstermeli (yokuş konusu → rampa, park konusu → park sahnesi...).
Klipler uygulamanın kendi 3D pist anlatımından kaydedildi (`arkaplan_kaydet.js`).

| Dosya | Sahne | Uygun konular |
|-------|-------|---------------|
| arkaplan/rampa.mp4 | 3. Rampada kalkış (Serbest kamera) | yokuşta kalkış, geri kayma, el freni, motor stop yokuşta |
| arkaplan/paralel_park.mp4 | 4. Paralel park | paralel park, 14 manevra, kaldırıma çarpma, ayna |
| arkaplan/cep_park.mp4 | 5. Cep (geri) park | geri park, otoparkta 3 araba kaplamak, park yeri |
| arkaplan/u_donusu.mp4 | 6. U dönüşü (3 hamle) | U dönüşü, üç hamle, direksiyon çevirme |
| arkaplan/geri_gitme.mp4 | 7. 25 m geri gitme | geri vites, geri gitme, ayna/omuz kontrolü |
| arkaplan/kavsak_dur.mp4 | 8. Dur ve sağa dön | DUR levhası, kavşakta yol hakkı, sinyal, sağa dönüş |
| arkaplan/kalkis.mp4 | 2. Kalkış (Dış kamera) | ilk kalkış, motor stop, kemer, vites, ilk gün |
| surus1.mp4 (varsayılan) | Şehir içi trafik | trafik, yaya geçidi, hız sınırı, şerit, korna, genel trafik |

Uygun klip yoksa yenisini kaydet (yaklaşık 5 dk sürer), tabloya ekle ve commit et:
`node arkaplan_kaydet.js "<pist sekmesi metni>" 10 arkaplan/<ad>.mp4 <Serbest|Dış|Üstten|Sürücü> <oto|moto|kamyon|otobus|tir> 0.5`
Pist sekmeleri (oto): Araç kontrolü, Kalkış, Rampada kalkış, Paralel park, Cep park, U dönüşü, 25 m geri gitme, Dur ve sağa dön. Motosiklet sekmesinde slalom/sekiz/düz çizgi vb. de var.
Hiçbir sahne uymuyorsa (ör. e-sınav, sonuç bekleme) en yakın olanı seç ya da surus1.mp4 kullan, ama konuyla çelişen bir sahne seçme.
