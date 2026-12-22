[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Endüstri Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Endüstri Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Endüstri Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Optimizasyon & Karar Analitiği** | MILP, meta-sezgiseller, araç rotalama ve fiyatlandırma | Çözücü tabanlı rotalama/atama aracı |
| **Tedarik Zinciri & Lojistik** | Dayanıklı tedarik ağları, envanter politikaları ve S&OP | Çok kademeli stok simülasyonu |
| **Kalite & Yalın Dönüşüm** | Six Sigma, OEE artırma, TPM ve fabrika tasarımı | Doğrulanmış DMAIC projesi |
| **Veri Bilimi & İş Zekası** | Talep tahmini, süreç madenciliği ve karar destek panoları | Otomatik KPI/tahmin hattı |

<!-- uaos:gorsel -->
![Gantt çizelgesi](../../../assets/lessons/gantt_chart.webp)

> **🔎 Kavram Odağı · Gantt çizelgesi** — Gantt çizelgesi, Henry Gantt tarafından tasarlanan, iş yönetiminde planlılığı sağlamaya yönelik grafik tasarımıdır. Gantt çizelgeleri, yükleme ve planlamada yararlı olan görsel yardımcılardır. Grafikler, iş merkezleri ve işgücü gibi kaynakların kullanımını göstermektedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Gantt_%C3%A7izelgesi)
>
> *Görsel: GanttChartAnatomy.png: Original uploader was Garrybooker at… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GanttChartAnatomy.svg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Endüstri Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

| Boyut | Temel Soru | Doğrulama Yöntemi |
| :--- | :--- | :--- |
| **Performans / Etki** | Hedeflenen ölçüt ölçülebilir düzeyde karşılanıyor mu? | Kıyaslama, test verisi veya pilot uygulama |
| **Güvenilirlik / Risk** | Kenar durumlar ve olası arıza modları yönetiliyor mu? | Stres testi, FMEA veya duyarlılık analizi |
| **Maliyet / Kaynak** | Zaman, bütçe, enerji veya iş gücü sınırı korunuyor mu? | Bütçe/maliyet tablosu ve alternatif analizi |
| **Etik / Sürdürülebilirlik** | Yasal, çevresel ve toplumsal etki kabul edilebilir mi? | Mevzuat, gizlilik ve yaşam döngüsü kontrolü |

---

## 3. Uygulamalı Proje Geliştirme Aşamaları

1. **Kapsam ve Kısıt Belgesi (Hafta 1–2):** Problem tanımı, ölçülebilir başarı kriterleri ve kapsam dışı maddeler netleştirilir.
2. **Alternatif Tasarım İncelemesi (Hafta 3–5):** En az iki yaklaşım avantaj/dezavantaj matrisiyle karşılaştırılır ve gerekçeli seçim yapılır.
3. **Prototip ve Doğrulama (Hafta 6–11):** Çalışan model, analiz, vaka dosyası veya tasarım iterasyonlarla test edilerek revize edilir.
4. **Final Teslim ve Savunma (Hafta 12–14):** Rapor, yeniden üretilebilir dosyalar ve yönetici özeti akran/jüri değerlendirmesine sunulur.

---

## 4. Önerilen İleri Araç Yığını

- **Optimizasyon:** `Google OR-Tools`, `PuLP`, `Pyomo`, `HiGHS`, `SCIP`
- **Simülasyon & Analiz:** `SimPy`, `Python (pandas/statsmodels)`, `R`, `Arena`
- **Süreç & BI:** `BPMN/Camunda`, `Power BI/Metabase`, `SQL`, `Excel Solver`

---

## 5. Atölye: İki Ürünlü Üretim Kararı

**Senaryo:** A ürününün katkı payı 30, B'nin 50 birim. Haftalık işçilik kısıtı x + 2y ≤ 40, makine kısıtı 2x + y ≤ 50; x,y ≥ 0 ve ürünler tam sayıda üretiliyor. Amaç 30x + 50y değerini artırmak.

**Çözümlü analiz:** İki kaynak kısıtının kesişimi x = 20, y = 10 verir; katkı **1.100**'dür. Bu örnekte köşe noktası tam sayılı olduğu için sürekli LP çözümüyle tam sayılı çözüm çakışır. Bu durum genellenemez: kesirli LP çözümlerini yuvarlamak kısıt ihlaline veya değer kaybına yol açabilir.

```python
feasible = [(30*x + 50*y, x, y) for x in range(51) for y in range(41)
            if x + 2*y <= 40 and 2*x + y <= 50]
value, x, y = max(feasible)
print(f"A: {x} | B: {y} | Katkı: {value}")
```

**Beklenen çıktı:** `A: 20 | B: 10 | Katkı: 1100`.

**Teslim:** A'nın katkı payını 20 yaparak optimumun değişip değişmediğini incele. Talep üst sınırı, kurulum maliyeti veya minimum parti koşulu eklemeden modelin saha kararı olmadığını belirt. Çözümle birlikte girdi tablosu, fizibilite kontrolü ve kapsam dışı kısıtlar sun.

**Kaynak:** Winston, *Operations Research: Applications and Algorithms*, doğrusal ve tamsayılı programlama.
