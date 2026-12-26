[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Endüstri Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Endüstri Mühendisliği · Kademe 06 Ders ve Uygulama Modülü*

> *“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming***

Bu modül, **Endüstri Mühendisliği** akademik birikimini üretim, lojistik, savunma, otomotiv ve hizmet sektörlerinde küresel geçerliliği olan kalite yönetim sistemleri, Yalın/Altı Sigma, tedarik zinciri, ergonomi ve proje yönetimi sertifikasyonlarına dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Kalite Yönetimi** | **ISO 9001:2015 · IATF 16949 · AS9100D** | ISO / IATF / IAQG | Genel, otomotiv (APQP/PPAP/SPC/MSA) ve havacılık kalite sistemleri |
| **Yalın / Altı Sigma** | **ASQ CSSGB / CSSBB · IASSC** | ASQ / IASSC | DMAIC proje yönetimi, istatistiksel varyasyon azaltma ve kök neden analizi |
| **Tedarik Zinciri** | **APICS CPIM / CSCP / CLTD** | ASCM | MRP/ERP, satış ve operasyon planlama (S&OP), ağ tasarımı ve lojistik |
| **Süreç Referans Modeli** | **SCOR Digital Standard · BPMN 2.0** | ASCM / OMG | Uçtan uca tedarik zinciri KPI kıyaslaması ve standart iş süreci modelleme |
| **Proje Yönetimi** | **PMP · PRINCE2 · PMI-ACP** | PMI / Axelos | Kapsam, takvim, bütçe, risk ve çevik/hibrit proje teslim yönetimi |
| **Ergonomi & İSG** | **ISO 45001 · ISO 11228 · NIOSH/REBA** | ISO / NIOSH | İş sağlığı güvenliği, elle taşıma yük limitleri ve duruş riski analizi |
| **Enerji & Sürdürülebilirlik** | **ISO 50001 · ISO 14064** | ISO | Endüstriyel enerji verimliliği ve kurumsal karbon envanteri doğrulaması |

---

## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı (CSSBB & CPIM Odaklı)

1. **Yöneylem ve Optimizasyon (%30):** LP/MILP modelleme, duyarlılık/gölge fiyat yorumlama, sezgisel/metasezgisel algoritmalar.
2. **İstatistiksel Kalite ve Altı Sigma (%25):** Ölçüm sistemi analizi (Gage R&R), hipotez testleri, kontrol grafikleri ($\bar{X}-R, p, c$), $C_p/C_{pk}$, DoE.
3. **Üretim Planlama ve Tedarik Zinciri (%25):** Talep tahmini (MAPE/RMSE), EOQ/güvenlik stoğu, MRP/CRP, çizelgeleme ve envanter devir hızı.
4. **Simülasyon, Yalın Sistemler ve Ergonomi (%20):** Kuyruk teorisi ($M/M/c$), kesikli olay simülasyonu (DES), VSM, SMED, OEE ve iş tasarımı.

---

## 3. Çözümlü Mühendislik Uygulaması (Altı Sigma Süreç Yeterlilik Analizi)

**Senaryo:** Otomotiv yan sanayinde üretilen bir şaft burcunun kritik dış çapı için teknik şartname toleransı **$50.00 \pm 0.60\text{ mm}$** ($LSL = 49.40\text{ mm}$, $USL = 50.60\text{ mm}$) olarak verilmiştir. **IATF 16949** kapsamında alınan kararlı süreç örnekleminde ortalama $\mu = 50.10\text{ mm}$ ve süreç standart sapması $\sigma = 0.15\text{ mm}$ hesaplanmıştır.

a) $C_p$, $C_{pk}$ indekslerini ve beklenen **DPMO** (milyon fırsatta hata) değerini hesaplayınız.  
b) Süreç yalnızca merkezlenirse ($\mu = 50.00\text{ mm}$) elde edilecek DPMO kazanımını bulunuz.

**Çözüm:**

**a) Mevcut Süreç Yeterliliği ve DPMO:**
$$C_p = \frac{USL - LSL}{6\sigma} = \frac{50.60 - 49.40}{6 \times 0.15} = \frac{1.20}{0.90} = \mathbf{1.333}$$
$$C_{pu} = \frac{USL - \mu}{3\sigma} = \frac{50.60 - 50.10}{0.45} = 1.111, \qquad C_{pl} = \frac{\mu - LSL}{3\sigma} = \frac{50.10 - 49.40}{0.45} = 1.556$$
$$C_{pk} = \min(C_{pu},\; C_{pl}) = \mathbf{1.111}$$
*(Süreç potansiyel olarak $C_p = 1.333$ yeterlilik sınırında olmasına rağmen $0.10\text{ mm}$'lik merkez kayması nedeniyle $C_{pk} = 1.111$ seviyesine düşmüş ve otomotiv seri üretim eşiği olan $1.33$'ün altında kalmıştır.)*

Hata olasılıkları (standart normal dağılım):
- Üst sınır aşımı: $Z_U = \frac{50.60 - 50.10}{0.15} = 3.333 \implies P(X > USL) \approx 0.000429 = 429\text{ DPMO}$
- Alt sınır aşımı: $Z_L = \frac{50.10 - 49.40}{0.15} = 4.667 \implies P(X < LSL) \approx 0.0000015 \approx 2\text{ DPMO}$
- **Toplam mevcut hata oranı:** $\approx \mathbf{431\text{ DPMO}}$.

**b) Merkezleme Sonrası Kazanım ($\mu = 50.00\text{ mm}$):**
$$C_{pk} = C_p = 1.333, \qquad Z_U = Z_L = \frac{0.60}{0.15} = 4.00$$
Her iki kuyruktaki toplam hata olasılığı: $2 \times [1 - \Phi(4.00)] = 2 \times 0.0000317 \approx \mathbf{63\text{ DPMO}}$.  
Yalnızca takım ofset ayarını merkezleyerek hiçbir ek yatırım olmadan hata oranı **431 → 63 DPMO** düzeyine indirilmiş (**%85.3 iyileşme**) olur.

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Çözülmüş Optimizasyon Modeli:** Python (PuLP / OR-Tools / Gurobi) ile LP/MILP formülasyonu ve duyarlılık raporu.
- [ ] **Değer Akış Haritası (VSM):** Mevcut ve gelecek durum, takt zamanı, WIP ve darboğaz iyileştirme hesabı.
- [ ] **Simülasyon Stres Testi:** Arena / SimPy / AnyLogic ile kapasite, kuyruk bekleme ve vardiya senaryoları.
- [ ] **DMAIC / Kaizen Raporu:** Gage R&R, hipotez testi, önce/sonra $C_{pk}$–OEE–maliyet kazanım özeti.

---

## 5. Endüstri Mühendisliği Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Süreç / Üretim Planlama / Kalite Mühendisi | KPI ve OEE takibi, zaman etüdü, SPC kontrolü ve MRP operasyonları |
| **Kıdemli (L5)** | Senior Operations / Supply Chain / CI Engineer | Ağ optimizasyonu, kapasite yatırımı, Black Belt proje liderliği |
| **Kurmay (L6)** | Operations Manager / Supply Chain Lead | Bölgesel S&OP, ERP dönüşümü, tedarikçi kalitesi ve bütçe sahipliği |
| **Üst Düzey (L7+)** | VP of Operations / COO / OpEx Director | Kurum çapında yalın dönüşüm ve stratejik değer zinciri mükemmeliyeti |

---

## 6. Kaynakça

- Montgomery, D. C., *Introduction to Statistical Quality Control*, 8. Baskı, Wiley.
- Hopp, W. J. ve Spearman, M. L., *Factory Physics*, Waveland Press.
- Rother, M. ve Shook, J., *Learning to See (Görmeyi Öğrenmek)*, Lean Enterprise Institute.
- IATF 16949:2016, *Automotive Quality Management System Standard* ve AIAG-VDA FMEA El Kitabı.
- ASCM (APICS), *CPIM & CSCP Body of Knowledge*.

---

## 7. Öz-Değerlendirme Soruları

1. Bir süreçte $C_p$ ile $C_{pk}$ değerleri arasındaki farkın yüksek olması hangi operatif iyileştirmenin öncelikli olduğunu gösterir?
2. İstatistiksel kontrol altında (*in statistical control*) olan bir süreç neden yine de müşteri spesifikasyonlarına göre yetersiz (*not capable*) olabilir?
3. Ölçüm sisteminde Gage R&R yüzdesinin %30'un üzerinde çıkması durumunda SPC grafiklerine neden güvenilemez?
4. OEE (Toplam Ekipman Etkinliği) göstergesinin Kullanılabilirlik × Performans × Kalite bileşenlerinden hangisi küçük duruşlar ve hız kayıplarını yansıtır?
