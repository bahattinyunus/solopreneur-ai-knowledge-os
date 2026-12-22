[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📊 Endüstriyel Tasarım Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Endüstriyel Tasarım Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming***

Bu modül, **Endüstriyel Tasarım Mühendisliği** (Endüstri, Yöneylem, Sistem ve Operasyon Mühendisliği) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Doğrusal Programlama** | Linear Programming | Doğrusal kısıtlar altında amaç fonksiyonunu maksimize/minimize etme yöntemi. |
| **Darboğaz** | Bottleneck | Bir sistemin toplam çıktı hızını sınırlayan en düşük kapasiteli süreç adımı. |
| **Kuyruk Teorisi** | Queueing Theory | Bekleme hatları, varış ve hizmet hızlarının matematiksel analizi. |
| **Kesikli Olay Simülasyonu** | DES | Üretim ve hizmet sistemlerinin zaman içindeki dinamik stokastik modellemesi. |
| **OEE** | Overall Equipment Effectiveness | Kullanılabilirlik × Performans × Kalite çarpımıyla ekipman verimliliği. |
| **Güvenlik Stoku** | Safety Stock | Talep ve tedarik süresi oynaklığına karşı tutulan tampon envanter. |
| **Six Sigma (DMAIC)** | Process Improvement | Tanımla-Ölç-Analiz Et-İyileştir-Kontrol Et tabanlı kalite azaltım döngüsü. |
| **İstatistiksel Süreç Kontrolü** | SPC | Kontrol grafikleriyle (X-bar, R, p) süreç varyasyonunu gerçek zamanlı izleme. |
| **Ergonomi** | Human Factors | İnsan-makine-çevre uyumunu güvenlik ve verimlilik için optimize etme. |
| **Karar Ağacı** | Decision Analysis | Olasılıklı sonuçlar ve beklenen parasal değer üzerinden karar modelleme. |
| **MRP / ERP** | Enterprise Planning | Malzeme ihtiyaç ve kurumsal kaynak planlama yazılım omurgası. |
| **Tamsayılı Optimizasyon** | MILP | Atama, çizelgeleme ve ağ tasarımında karar değişkenlerinin tam sayı kısıtı. |

<!-- uaos:gorsel -->
![Endüstriyel tasarım](../../../assets/lessons/industrial_design.webp)

> **🔎 Kavram Odağı · Endüstriyel tasarım** — Endüstri ürünleri tasarımı veya endüstriyel tasarım seri üretim için tüketici ihtiyaç ve sorunlarına yönelik, estetik, yaratıcılık, teknik avantaj, işlevsellik, ergonomi, malzeme bilgisi, pazarlanabilirlik, üretim yöntemleri ve olanakları gibi çeşitli kriterleri gözeterek, yenilikçi ve güncel ürünler tasarlamaktır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/End%C3%BCstriyel_tasar%C4%B1m)
>
> *Görsel: Lurelle Guild · No restrictions · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lurelle_Guild._Vacuum_Cleaner,_ca._1937..jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Model Formülasyonu:** Her optimizasyon probleminde kümeler, parametreler, karar değişkenleri, amaç ve kısıtlar ayrı yazılır.
- **İstatistiksel Anlamlılık:** Hipotez testlerinde $\alpha$ anlamlılık düzeyi, $p$-değeri ve güven aralığı raporlanır.
- **Süreç Diyagramları:** İş akışları BPMN 2.0 veya Değer Akış Haritalama (VSM) sembolleriyle belgelenir.
- **Tekrarlanabilirlik:** Simülasyon deneylerinde rastgele sayı tohumu (seed) ve tekrar sayısı belirtilir.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Endüstriyel Tasarım Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Lineer Cebir ve Kalkülüs:** Matris işlemleri, türevli optimizasyon ve kısıt kavramı.
- [ ] **Temel Olasılık/İstatistik:** Ortalama, varyans, olasılık dağılımları ve hipotez testleri.
- [ ] **Veri İşleme:** Elektronik tablo (Excel) ve temel Python/SQL kullanımı.
- [ ] **İletişim & Sunum:** Nicel bulguları yönetici özetine dönüştürebilme.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Optimizasyon:** `Google OR-Tools`, `PuLP`, `Pyomo`, `HiGHS`, `SCIP`
- **Simülasyon & Analiz:** `SimPy`, `Python (pandas/statsmodels)`, `R`, `Arena`
- **Süreç & BI:** `BPMN/Camunda`, `Power BI/Metabase`, `SQL`, `Excel Solver`
