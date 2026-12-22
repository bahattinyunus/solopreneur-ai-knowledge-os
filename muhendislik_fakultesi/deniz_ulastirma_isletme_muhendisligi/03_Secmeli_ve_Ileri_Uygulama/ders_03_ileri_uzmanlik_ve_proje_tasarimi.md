[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Deniz Ulaştırma İşletme Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Deniz Ulaştırma İşletme Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Deniz Ulaştırma İşletme Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Optimizasyon & Karar Analitiği** | MILP, meta-sezgiseller, araç rotalama ve fiyatlandırma | Çözücü tabanlı rotalama/atama aracı |
| **Tedarik Zinciri & Lojistik** | Dayanıklı tedarik ağları, envanter politikaları ve S&OP | Çok kademeli stok simülasyonu |
| **Kalite & Yalın Dönüşüm** | Six Sigma, OEE artırma, TPM ve fabrika tasarımı | Doğrulanmış DMAIC projesi |
| **Veri Bilimi & İş Zekası** | Talep tahmini, süreç madenciliği ve karar destek panoları | Otomatik KPI/tahmin hattı |

<!-- uaos:gorsel -->
![Liman](../../../assets/lessons/port.webp)

> **🔎 Kavram Odağı · Liman** — Liman; gemi, tekne gibi deniz araçlarının park yeri, gemilerin konteyner ve kargolarını boşaltıp yüklediği ticaret merkezi, vinç barındıran ve genellikle gümrük de bulunduran mekanlardır. Özellikle Demiryolu ve kara yolu çıkış yerleriyle kesişir. Ekonomik olarak gelişmiş yerlerde kuruludur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Liman)
>
> *Görsel: Maureen from Buffalo, USA · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Manhattan.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Deniz Ulaştırma İşletme Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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
