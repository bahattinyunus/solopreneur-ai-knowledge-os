# Yapı İşletmesi

Bu ders modülü, İnşaat Mühendisliği projelerinin tasarım, ihale, sözleşme, planlama, maliyet kontrolü, kaynak optimizasyonu, iş sağlığı ve güvenliği (İSG) ile yapım aşamalarının sistematik yönetimini kapsar. Teknik mühendislik bilgisini ekonomi, hukuk, zaman çizelgeleme ve risk yönetimiyle bütünleştirir.

---

## 1. Dersin Kapsamı ve Öğrenme Çıktıları

Bu modülü başarıyla tamamlayan öğrenci:

- Bir inşaat projesi için İş Kırılım Yapısı (WBS), metraj, birim fiyat analizi ve yaklaşık maliyet keşfi hazırlar.
- **CPM (Kritik Yol Yöntemi)**, **PERT**, **PDM (Öncüllük Diyagramı)** ve **Line of Balance (Tekrarlayan İşler)** teknikleriyle iş programı oluşturur.
- **Kazanılmış Değer Yönetimi (EVM)** göstergeleriyle maliyet ve süre sapmalarını erken aşamada teşhis eder ve tamamlanma maliyetini tahmin eder.
- Süre-maliyet takası (time-cost trade-off / crashing) ve kaynak dengeleme optimizasyonunu yürütür.
- Yapım sözleşmeleri (birim fiyat, götürü bedel, maliyet+kâr, FIDIC kırmızı/sarı/gümüş kitaplar) ve hak ediş/eskalasyon süreçlerini değerlendirir.
- 6331 sayılı İSG Kanunu kapsamında şantiye risk değerlendirmesi ve yalın yapım (Last Planner) ilkelerini uygular.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Anahtar Kavramlar ve Araçlar |
| :---: | :--- | :--- |
| **1** | Yapım Sektörü ve Proje Yaşam Döngüsü | Fizibilite, tasarım, ihale, yapım, işletme, paydaş yönetimi |
| **2** | Yapı Organizasyonları ve Sözleşme Türleri | KİK 4734/4735, FIDIC kitapları, EPC / anahtar teslim, yap-işlet-devret |
| **3** | Metraj ve Keşif Esasları | Poz numarası, Çevre-Şehircilik birim fiyat analizleri, rayiç/nakliye/kâr/genel gider |
| **4** | Mühendislik Ekonomisi Temelleri | Paranın zaman değeri, NPV, IRR, B/C oranı, amortisman |
| **5** | İş Kırılım Yapısı (WBS) ve Ağ Diyagramları | Aktivite bağımlılıkları (FS, SS, FF, SF), gecikme (lag/lead) |
| **6** | Kritik Yol Yöntemi (CPM) | İleri/geri geçiş, toplam bolluk (TF), serbest bolluk (FF), kritik yol |
| **7** | PERT ve Olasılıksal Süre Analizi | Beta dağılımı ($t_o, t_m, t_p$), varyans, tamamlanma olasılığı ($Z$ skoru) |
| **8** | **Ara Sınav Haftası** | Metraj, maliyet tahmini, CPM ve PERT uygulamaları |
| **9** | Kaynak Planlama ve Dengeleme | Kaynak yükleme, histogram düzleştirme, kısıtlı kaynak çizelgeleme |
| **10** | Süre–Maliyet Optimizasyonu (Crashing) | Normal/hızlandırılmış süre-maliyet eğimi, dolaylı maliyet tasarrufu |
| **11** | Kazanılmış Değer Yönetimi (EVM) | PV, EV, AC, CPI, SPI, EAC, ETC, TCPI, S-eğrisi analizi |
| **12** | Şantiye Organizasyonu ve Makine Parkı | Yerleşim planı, kule vinç, ekskavatör/kamyon verimliliği, beton santrali |
| **13** | İş Sağlığı, Güvenliği ve Kalite | ISO 45001, yüksekte çalışma, kazı güvenliği, kalite güvence/kontrol (QA/QC) |
| **14** | Yalın Yapım, BIM (4D/5D) ve Risk Yönetimi | Last Planner, PPC, 4D zaman ve 5D maliyet entegrasyonu, hak talebi (claim) |

---

## 3. Çekirdek Denklemler ve Standart Çerçeve

### 3.1 CPM ve PERT Bağıntıları

- Toplam bolluk: $TF = LS - ES = LF - EF$
- Serbest bolluk: $FF_i = \min_j(ES_j) - EF_i$
- PERT beklenen süre ve varyans:
  $$t_e = \frac{t_o + 4t_m + t_p}{6}, \qquad \sigma^2 = \left(\frac{t_p - t_o}{6}\right)^2$$

### 3.2 Kazanılmış Değer (EVM) Metrikleri

| Gösterge | Formül | Yorum |
| :--- | :--- | :--- |
| **CV (Maliyet Sapması)** | $CV = EV - AC$ | $CV < 0$: bütçe aşımı |
| **SV (Süre Sapması)** | $SV = EV - PV$ | $SV < 0$: program gerisinde |
| **CPI (Maliyet Performansı)** | $CPI = EV / AC$ | $CPI < 1$: verimsiz harcama |
| **SPI (Program Performansı)** | $SPI = EV / PV$ | $SPI < 1$: yavaş ilerleme |
| **EAC (Tahmini Toplam Maliyet)** | $EAC = BAC / CPI$ | Mevcut maliyet eğilimi sürerse |
| **TCPI (Gerekli Performans)** | $TCPI = \frac{BAC - EV}{BAC - AC}$ | Bütçede kalmak için gereken CPI |

### 3.3 İlgili Mevzuat ve Standartlar

- **4734 Sayılı Kamu İhale Kanunu** ve **4735 Sayılı Kamu İhale Sözleşmeleri Kanunu**.
- **6331 Sayılı İş Sağlığı ve Güvenliği Kanunu** ve Yapı İşlerinde İSG Yönetmeliği.
- **PMI PMBOK Guide** (proje yönetimi bilgi alanları) ve **ISO 21502**.
- **FIDIC Conditions of Contract** (Kırmızı Kitap: inşaat işleri; Sarı Kitap: tasarım-yapım).

---

## 4. Çözümlü Mühendislik Problemi (Kazanılmış Değer Analizi — EVM)

**Soru:** Toplam bütçesi $BAC = 1.200.000\text{ TL}$ ve planlanan süresi 6 ay olan bir kaba yapı projesinde 3. ay sonunda ölçülen veriler şöyledir: Planlanan değer $PV = 600.000\text{ TL}$, kazanılmış değer $EV = 540.000\text{ TL}$ ve gerçekleşen maliyet $AC = 620.000\text{ TL}$. Projenin mevcut durumunu analiz ediniz; mevcut maliyet verimliliğinin devam edeceği varsayımıyla $EAC$, $ETC$, $VAC$ ve bütçe içinde kalmak için gereken $TCPI$ değerlerini hesaplayınız.

**Çözüm:**

1. **Sapma Analizi:**
   - $CV = EV - AC = 540.000 - 620.000 = -80.000\text{ TL}$ (Bütçe **80.000 TL aşılmıştır**.)
   - $SV = EV - PV = 540.000 - 600.000 = -60.000\text{ TL}$ (Proje **programın gerisindedir**.)

2. **Performans Endeksleri:**
   - $CPI = \frac{EV}{AC} = \frac{540.000}{620.000} = 0.871$ (Harcanan her 1 TL karşılığında 0.871 TL değer üretilmiştir.)
   - $SPI = \frac{EV}{PV} = \frac{540.000}{600.000} = 0.900$ (Planlanan iş hızının %90'ı yakalanabilmiştir.)

3. **Tamamlanma Tahminleri (tipik CPI devamı):**
   - $EAC = \frac{BAC}{CPI} = \frac{1.200.000}{540.000 / 620.000} = 1.377.778\text{ TL}$
   - $ETC = EAC - AC = 1.377.778 - 620.000 = 757.778\text{ TL}$
   - $VAC = BAC - EAC = 1.200.000 - 1.377.778 = -177.778\text{ TL}$ (Proje sonunda öngörülen bütçe açığı.)

4. **Hedeflenen Tamamlama Performans Endeksi:**
   - $TCPI_{BAC} = \frac{BAC - EV}{BAC - AC} = \frac{1.200.000 - 540.000}{1.200.000 - 620.000} = \frac{660.000}{580.000} = 1.138$

**Mühendislik Yorumu:** Projenin kalan işlerini başlangıç bütçesinde bitirmek için kalan her 1 TL harcamada 1.138 TL kazanılmış değer üretilmesi gerekir; mevcut $CPI = 0.871$ düzeyiyle bu sıçrama gerçekçi değildir. Acil olarak verimlilik kayıpları, taşeron hakedişleri ve kritik yoldaki gecikme nedenleri incelenmeli, gerekirse revize bütçe onayı talep edilmelidir.

---

## 5. Saha ve Uygulama Atölyesi

- **Şantiye Planlama Uygulaması:** Gerçek bir betonarme konut veya okul projesinin uygulama çizimleri üzerinden MS Project veya Primavera P6'da WBS oluşturulması, kritik yolun belirlenmesi, beton ve demir kaynak histogramlarının dengelenmesi ve 1. dönem hak ediş raporunun hazırlanması.
- **Saha Gözlemi ve İSG Denetimi:** Şantiye mobilizasyon planı, düşmeye karşı toplu koruma önlemleri (korkuluk/güvenlik ağı), derin kazı iksa güvenliği ve vinç kaldırma planlarının 6331 mevzuatı çerçevesinde kontrol listesiyle denetlenmesi.

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Hinze, J., *Construction Planning and Scheduling*, Pearson.
- Sears, S. K., Sears, G. A. ve Clough, R. H., *Construction Project Management*, Wiley.
- Peurifoy, R. L., Schexnayder, C. J., Shapira, A. ve Schmitt, R., *Construction Planning, Equipment, and Methods*, McGraw-Hill.
- Birgönül, M. T. ve Dikmen, İ., *Yapı İşletmesi ve İnşaat Proje Yönetimi* (yayın ve ders notları).
- Project Management Institute (PMI), *A Guide to the Project Management Body of Knowledge (PMBOK Guide)*.
- FIDIC, *Conditions of Contract for Construction (Red Book)*.

---

## 7. Öz-Değerlendirme Soruları

1. Kritik yolda olmayan bir aktivitede serbest bolluk ($FF$) ile toplam bolluk ($TF$) arasındaki farkı bir ağ diyagramı üzerinden açıklayınız.
2. Bir projede $SPI = 1.05$ iken $CPI = 0.80$ değerinin gözlemlenmesi şantiye yönetimi açısından ne anlama gelir?
3. Birim fiyatlı sözleşme ile götürü bedel sözleşme arasındaki risk paylaşımı farklarını işveren ve yüklenici açısından karşılaştırınız.
4. Süre-maliyet optimizasyonunda neden her zaman yalnızca en düşük maliyet eğimine sahip kritik aktivite hızlandırılır?
5. Last Planner System (LPS) uygulamasında Yüzde Planlanan Tamamlama (PPC) metriği neden klasik CPM takibinden farklı bir öngörü sunar?
