[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Kimya Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Kimya Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Kimya Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **İleri Malzemeler & Kompozitler** | Biyomalzeme, seramik, polimer ve yüksek performanslı alaşımlar | Karakterize edilmiş numune ve rapor |
| **Proses Tasarımı & Ölçek Büyütme** | PFD/P&ID, simülasyon ve enerji entegrasyonu (Pinch) | Aspen/DWSIM proses simülasyonu |
| **Biyoproses & Sürdürülebilir Üretim** | Fermantasyon, karbon yakalama ve döngüsel ekonomi | Yeşil proses yaşam döngüsü dosyası |
| **Proses Güvenliği & Kalite** | HAZOP, LOPA, istatistiksel proses kontrolü (SPC) | Risk ve güvenlik denetim paketi |

<!-- uaos:gorsel -->
![Kimyasal reaktör](../../../assets/lessons/chemical_reactor.webp)

> **🔎 Kavram Odağı · Kimyasal reaktör** — Kimyasal reaktörler bir kimyasal reaksiyonun gerçekleştirildiği proses ekipmanlarıdır. Kimya mühendisliğinde proses tasarımı ve analizinde sık kullanılan klasik bir ünite prosesidir. Bir kimyasal reaktörün tasarımı, kimya mühendisliğinin birden fazla unsurunun kullanılmasını gerektirir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Kimyasal_reakt%C3%B6r)
>
> *Görsel: Agriculturalengineer96 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jpg250210929-1120373.png)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Kimya Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

- **Proses Simülasyonu:** `DWSIM`, `Cantera`, `Python (thermo, CoolProp)`
- **Karakterizasyon & Görüntü:** `ImageJ/Fiji`, `VESTA`, `GSAS-II`, `Origin/SciPy`
- **Moleküler & Veri:** `RDKit`, `ASE`, `Jupyter`, `LibreOffice Calc`

---

## 6. Enerji Bütünleştirme ve Ekonomi Atölyesi

Sıcak akımlar H1:150→60 °C, CP=2 kW/K; H2:90→60, CP=8. Soğuk akımlar C1:20→125, CP=2,5; C2:25→100, CP=3. ΔTmin=10 K için sıcak akımlar −5, soğuk akımlar +5 K kaydırılır.

| Kaydırılmış aralık | Net CP | Aralık ısısı | Kümülatif kW |
| :--- | ---: | ---: | ---: |
| 145→130 | 2 | 30 | 30 |
| 130→105 | −0,5 | −12,5 | 17,5 |
| 105→85 | −3,5 | −70 | −52,5 |
| 85→55 | 4,5 | 135 | 82,5 |
| 55→30 | −5,5 | −137,5 | −55 |
| 30→25 | −2,5 | −12,5 | −67,5 |

En düşük kaskad −67,5 kW: minimum sıcak yardımcı 67,5 kW, soğuk yardımcı 0. Sağlama: soğuk ihtiyaç 487,5, sıcak kaynak 420; fark 67,5 kW. Bu eşik problemidir; minimum sıcaklık farkı ve eşleştirme kısıtlarıyla ağ ayrıca tasarlanmalıdır.

**Ekonomi:** C2=C1(Q2/Q1)^0,6 yaklaşık ölçekleme kuralıyla kapasiteyi iki katına çıkarmak maliyeti 1,52 kat artırır. Bu ampirik yaklaşım, ayrıntılı teklifin yerine değil ön fizibilitede kullanılır.

**Proje:** bir ürün için PFD, kapanan denklikler, ana ekipman boyutları, enerji hedefleri ve ekonomik duyarlılık raporu hazırlayın.

**Kaynak:** Ian C. Kemp, *Pinch Analysis and Process Integration*; Turton ve ark., *Analysis, Synthesis, and Design of Chemical Processes*.
