[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Kağıt Bilimi ve Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Kağıt Bilimi ve Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Kağıt Bilimi ve Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **İleri Malzemeler & Kompozitler** | Biyomalzeme, seramik, polimer ve yüksek performanslı alaşımlar | Karakterize edilmiş numune ve rapor |
| **Proses Tasarımı & Ölçek Büyütme** | PFD/P&ID, simülasyon ve enerji entegrasyonu (Pinch) | Aspen/DWSIM proses simülasyonu |
| **Biyoproses & Sürdürülebilir Üretim** | Fermantasyon, karbon yakalama ve döngüsel ekonomi | Yeşil proses yaşam döngüsü dosyası |
| **Proses Güvenliği & Kalite** | HAZOP, LOPA, istatistiksel proses kontrolü (SPC) | Risk ve güvenlik denetim paketi |

<!-- uaos:gorsel -->
![Kâğıt fabrikası](../../../assets/lessons/paper_mill.webp)

> **🔎 Kavram Odağı · Kâğıt fabrikası** — Kâğıt fabrikası veya kâğıthane, odun hamuru, eski paçavralar ve diğer bileşenler gibi bitkisel liflerden kağıt yapmaya adanmış bir fabrikadır. Ahşap ve diğer ham maddeler küçük talaşlara kesilir ve büyük kaplarda kimyasallarla pişirilir. Kimyasallar, selüloz adı verilen bir maddeyi ahşap liflerinden ayırır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t_fabrikas%C4%B1)
>
> *Görsel: Quintin Soloviev · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Thunder_Bay_Pulp_and_Paper.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Kağıt Bilimi ve Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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
