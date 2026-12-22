[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🤖 Mekatronik Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Mekatronik Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Mekanik, elektronik ve yazılımın uyumu otonom sistemin ruhudur.” — **El-Cezerî***

Bu modül, **Mekatronik Mühendisliği** (Mekatronik, Robotik, Sensör Füzyonu ve Gömülü Kontrol) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Gerilme ve Şekil Değiştirme** | Stress & Strain | Birim alana etkiyen iç kuvvet ($\sigma$) ile göreceli boyutsal uzama ($\varepsilon$) ilişkisi. |
| **Yorulma Ömrü** | Fatigue Life | Tekrarlı yükleme altında malzemenin çatlak başlatıp kırılana dek dayandığı çevrim sayısı. |
| **Sonlu Elemanlar Analizi** | FEA | Karmaşık geometrilerde gerilme, titreşim ve ısı transferini sayısal çözme yöntemi. |
| **Hesaplamalı Akışkanlar Dinamiği** | CFD | Navier–Stokes denklemlerini ayrıklaştırarak akış ve ısı alanlarını modelleme. |
| **GD&T** | Geometric Dimensioning & Tolerancing | Parçaların işlevsel montajını güvenceleyen uluslararası tolerans dili. |
| **Entropi** | Entropy | Termodinamik süreçlerde tersinmezlik ve enerji kalitesi kaybının durum fonksiyonu. |
| **Reynolds Sayısı** | Reynolds Number | Atalet kuvvetlerinin viskoz kuvvetlere oranı; laminer/türbülanslı akış ölçütü. |
| **Doğal Frekans** | Natural Frequency | Mekanik sistemin sönümsüz serbest titreşim frekansı; rezonans sınır değeri. |
| **Eklemeli İmalat** | Additive Manufacturing | Katman katman malzeme biriktirerek karmaşık geometrili parça üretimi. |
| **Triboloji** | Tribology | Temas halindeki yüzeylerin sürtünme, aşınma ve yağlama bilimi. |
| **Termik Verim** | Thermal Efficiency | Isıl makinede elde edilen net işin harcanan ısı girdisine oranı. |
| **DFMA** | Design for Mfg & Assembly | Parça sayısını ve montaj maliyetini azaltmaya yönelik tasarım metodolojisi. |

<!-- uaos:gorsel -->
![Mekatronik](../../../assets/lessons/mechatronics.webp)

> **🔎 Kavram Odağı · Mekatronik** — Mekatronik, mekanik ve elektronik kelimelerinin uygun bir şekilde birleştirilmesinden oluşmuştur ve ilk kez 1969 yılında Japon Yasukawa Elektrik Şirketi'nden bir mühendis makine ve elektronik mühendisliği alanlarının birleşmesi anlamında "mekatronik" kelimesini kullanmıştır.Mekatronik kelimesi aynı zamanda Avrupa Kıtası'nda da… [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Mekatronik)
>
> *Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Robot_worker.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **SI Birim Disiplini:** Kuvvet (N), basınç (Pa/MPa), enerji (J), güç (W), tork (N·m) hesaplarda tutarlı SI ile yürütülür.
- **Teknik Resim:** İzdüşüm ve toleranslandırma ISO 128, ISO 1101 ve ASME Y14.5 standartlarına dayanır.
- **Güvenlik Katsayısı:** Statik, dinamik ve yorulma yüklerinde güvenlik katsayısı $n$ ve belirsizlik marjı açıkça belirtilir.
- **Bölümleme ve Sınır Koşulları:** Her FEA/CFD raporunda ağ (mesh) yakınsama testi ve sınır koşulları belgelenir.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Mekatronik Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Vektör Cebiri ve Kalkülüs:** Çok değişkenli türev, integral ve diferansiyel denklemler.
- [ ] **Fizik (Mekanik ve Isı):** Newton yasaları, iş-enerji ilkesi ve temel termodinamik.
- [ ] **Teknik Resim Okuma:** Üç görünüş, kesit alma ve boyutlandırma kuralları.
- [ ] **Sayısal Hesaplama:** Python/MATLAB ile denklem çözümü ve veri görselleştirme.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **CAD & Teknik Resim:** `FreeCAD`, `SolidWorks`, `Siemens NX`, `Fusion 360`
- **FEA & CFD:** `OpenFOAM`, `CalculiX`, `Code_Aster`, `ANSYS`, `ParaView`
- **Hesap & Test:** `Python (NumPy/SciPy)`, `MATLAB`, `Arduino/DAQ`, `Gmsh`

---

## 6. Tezgâh Hazırlığı ve Ölçüm Çözünürlüğü

Mekatronik sistemlerde rad/s ve dev/dk, 3,3 V ve 5 V, bit ve volt aynı anda kullanılır. Bu dönüşümleri ilk deneyden önce netleştirin.

$$\omega=n\,2\pi/60,\qquad P_{mekanik}=\tau\omega$$

3000 dev/dk ve 0,5 Nm üreten motor yaklaşık 157 W mekanik güç verir. 12 bit ADC, 3,3 V aralığında 3,3/4096=0,806 mV'lik basamaklar üretir. 1024 darbe/devir kodlayıcı dört kat sayımla 4096 sayım/devir, yaklaşık 0,088° çözünürlük sağlar.

| Donanım | İlk uygulama |
| :--- | :--- |
| STM32 Nucleo / Arduino / ESP32 | Sabit periyotlu ölçüm |
| Kodlayıcılı DC motor + H köprüsü | Hız ve yön kontrolü |
| Multimetre ve lojik analizör | Gerilim, zamanlama ve haberleşme |
| Akım sınırlamalı kaynak | Güvenli ilk devreye alma |

**Güvenlik:** motor sabitlenir, mil boşta denenir; sürücü akım sınırı kalkış ve sıkışma akımını dikkate alır. Mikrodenetleyici pinine motor doğrudan bağlanmaz. Datasheet'teki mutlak azami değer, normal çalışma değeri değildir.

**Görev:** veri sayfasından nominal gerilim, boşta hız, stall akımı ve encoder çözünürlüğünü çıkarın; motor–sürücü–besleme seçim tablosu oluşturun.

**Kaynak:** W. Bolton, *Mechatronics*; Alciatore & Histand, *Introduction to Mechatronics and Measurement Systems*.

---

## 7. Ölçüm Atölyesi: ADC Kalibrasyonu ve Zaman Tabanı

12 bitlik ADC'nin referansı 3,3 V iken ideal sayım basamağı $3{,}3/4096=0{,}806$ mV'tur. Ancak gerçek sistemde referans hatası, ofset ve kazanç hatası bulunur. Üç referans noktasında aşağıdaki ölçümler alınsın:

| Gerçek giriş | ADC sayımı |
| :---: | :---: |
| 1,000 V | 805 |
| 2,000 V | 1610 |
| 3,000 V | 2415 |

Eğim $805$ sayım/V ve kesişim sıfır olduğundan kalibrasyon $V=code/805$ biçimindedir. Örneğin `code=2000` için düzeltilmiş değer 2,484 V olur. Nominal $code\times3{,}3/4095$ formülü ise 1,612 V verir; bu örnekteki büyük fark, kalibrasyonsuz dönüşümün sistematik hatayı taşıdığını gösterir. Kalibrasyon noktalarının kendisinin belirsizliği de raporlanmalıdır.

**Zaman tabanı:** 1 ms örnekleme hedeflenirken seri port yazdırması 4 ms sürüyorsa gerçek örnekleme 1 ms değildir. Zaman damgaları mikrodenetleyici kesmesinde alınmalı, kayıt işlemi ölçüm çevrimini bloklamamalıdır. Nyquist koşulu yalnızca örnekleme hızı değil, algılayıcı bant genişliği ve ön süzgeçle birlikte değerlendirilir.

**Yaygın hatalar:** 4095 yerine 4096 ayrımını düşünmeden formül ezberlemek, ortak toprak eksikliğini yazılım hatası sanmak ve ekranda sabit görünen değeri doğru kabul etmek.

**Uygulama görevi:** Beş noktalı doğrusal kalibrasyon yapın; artıkları çizin. 10 Hz sinyali 100 Hz ve 1 kHz örnekleyerek zaman tabanı ve nicemleme etkisini karşılaştırın.

**Kaynak:** Alciatore ve Histand, *Introduction to Mechatronics and Measurement Systems*, veri toplama ve sensör kalibrasyonu.
