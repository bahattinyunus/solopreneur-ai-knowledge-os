[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Makine Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Makine Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Bilim var olanı inceler; mühendislik ise hiç var olmamış olanı inşa eder.” — **Theodore von Kármán***

Bu modül, **Makine Mühendisliği** (Makine, Mekanik, Termodinamik ve İmalat Sistemleri) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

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
![Makine mühendisliği](../../../assets/lessons/mechanical_engineering.webp)

> **🔎 Kavram Odağı · Makine mühendisliği** — Makine mühendisliği, mekanik sistemlerin tasarım, analiz, imalat ve bakımı için mühendislik fiziği ve mühendislik matematiği ilkelerini malzeme bilimi ile birleştiren bir mühendislik dalıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Makine_m%C3%BChendisli%C4%9Fi)
>
> *Görsel: Simiprof · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mechanical_components.png)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **SI Birim Disiplini:** Kuvvet (N), basınç (Pa/MPa), enerji (J), güç (W), tork (N·m) hesaplarda tutarlı SI ile yürütülür.
- **Teknik Resim:** İzdüşüm ve toleranslandırma ISO 128, ISO 1101 ve ASME Y14.5 standartlarına dayanır.
- **Güvenlik Katsayısı:** Statik, dinamik ve yorulma yüklerinde güvenlik katsayısı $n$ ve belirsizlik marjı açıkça belirtilir.
- **Bölümleme ve Sınır Koşulları:** Her FEA/CFD raporunda ağ (mesh) yakınsama testi ve sınır koşulları belgelenir.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Makine Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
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

## 6. Çözümlü Atölye: Tolerans ve Ölçüm Belirsizliği

Bir milin boyutu $50{,}00 \pm 0{,}05$ mm, deliğin boyutu $50{,}10 \pm 0{,}05$ mm olsun. En küçük boşluk, en büyük mil ile en küçük delik birleşiminde oluşur:

$$c_{\min}=50{,}05-50{,}05=0{,}00\ \text{mm}$$

En büyük boşluk $c_{\max}=50{,}15-49{,}95=0{,}20$ mm'dir. Bu sonuç yalnızca nominal değerlerin farkını söylemekten daha kullanışlıdır: montajın garanti edilip edilmediğini gösterir. Buradaki sıfır boşluk, her parçanın zorlanmadan geçeceği anlamına gelmez; yüzey pürüzlülüğü, form hatası ve sıcaklık da değerlendirilmelidir.

Üç ara parça $20{,}00 \pm 0{,}02$ mm ise en kötü durum toplamı $60{,}00 \pm 0{,}06$ mm olur. Bağımsız ve rastgele toleranslar için kareler toplamı yaklaşımı $\pm\sqrt{3}\,0{,}02=\pm0{,}035$ mm verir; ancak güvenlik açısından garanti gerekiyorsa en kötü durum kullanılır.

**Yaygın hatalar:** Nominal ölçüyü gerçek ölçüm sanmak, `Ø` simgesini atlamak, kumpas çözünürlüğünü belirsizlikle karıştırmak ve tek ölçümle üretim kararı vermek.

**Uygulama görevi:** Aynı mil için beş tekrarlı ölçüm alın; ortalama, standart sapma ve genişletilmiş belirsizliği raporlayın. Ardından mil–delik çiftini en kötü durum ve istatistiksel yaklaşımla karşılaştırın.

**Kaynak:** ASME Y14.5, boyutlandırma ve toleranslandırma; JCGM 100 (*GUM*), ölçüm belirsizliğinin ifade edilmesi.
