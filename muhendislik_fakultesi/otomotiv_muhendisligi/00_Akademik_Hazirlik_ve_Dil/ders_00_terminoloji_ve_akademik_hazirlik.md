[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Otomotiv Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Otomotiv Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Bilim var olanı inceler; mühendislik ise hiç var olmamış olanı inşa eder.” — **Theodore von Kármán***

Bu modül, **Otomotiv Mühendisliği** (Makine, Mekanik, Termodinamik ve İmalat Sistemleri) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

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
![Otomotiv mühendisliği](../../../assets/lessons/automotive_engineering.webp)

> **🔎 Kavram Odağı · Otomotiv mühendisliği** — Otomotiv mühendisliği, taşıt mühendisliğinin bir koludur, makine mühendisliği, elektrik mühendisliği, elektronik mühendisliği, yazılım mühendisliği ve güvenlik mühendisliği dallarının tasarımda ve üretimde ortak olarak çalışmasıyla yapılır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Otomotiv_m%C3%BChendisli%C4%9Fi)
>
> *Görsel: Brady Holt · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IIHS_Hyundai_Tucson_crash_test.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **SI Birim Disiplini:** Kuvvet (N), basınç (Pa/MPa), enerji (J), güç (W), tork (N·m) hesaplarda tutarlı SI ile yürütülür.
- **Teknik Resim:** İzdüşüm ve toleranslandırma ISO 128, ISO 1101 ve ASME Y14.5 standartlarına dayanır.
- **Güvenlik Katsayısı:** Statik, dinamik ve yorulma yüklerinde güvenlik katsayısı $n$ ve belirsizlik marjı açıkça belirtilir.
- **Bölümleme ve Sınır Koşulları:** Her FEA/CFD raporunda ağ (mesh) yakınsama testi ve sınır koşulları belgelenir.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Otomotiv Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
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
