[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Adli Bilişim Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Adli Bilişim Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Basitlik ve güvenilirlik, mühendislik zarafetinin ayrılmaz iki yüzüdür.” — **Edsger W. Dijkstra***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Adli Bilişim Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Çekirdek & Sistem Mimarisi** | Düşük gecikmeli I/O, bellek güvenliği ve işletim sistemi katmanı | Kıyaslanmış sistem prototipi |
| **Bulut Yerel & Dağıtık Altyapı** | Çok bölgeli yüksek erişilebilirlik, orkestrasyon ve SRE | IaC ile kurulu dayanıklı küme |
| **Veri & Uygulamalı Zeka** | Büyük ölçekli veri akışları, model eğitimi ve değerlendirme | Üretime hazır ML/veri hattı |
| **Güvenlik & Adli Analiz** | Tehdit tespiti, güvenli kodlama ve olay müdahale otomasyonu | Tehdit modeli & sertleştirme raporu |

<!-- uaos:gorsel -->
![Hex editörü](../../../assets/lessons/hex_editor.webp)

> **🔎 Kavram Odağı · Hex editörü** — Bir hex düzenleyici hex editör (veya ikili dosya düzenleyici veya bayt düzenleyici), bir bilgisayar dosyası oluşturan temel ikili verilerinin değiştirilmesine izin veren bir bilgisayar programıdır. 'Hex' adı, ikili verileri temsil etmek için standart bir sayısal format olan 'hexadecimal'dan gelir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Hex_edit%C3%B6r%C3%BC)
>
> *Görsel: Authors of the Bless Hex Editor Screenshot by Watchduck · GPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PNG-Gradient_hex.png)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Adli Bilişim Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

- **Geliştirme & Otomasyon:** `Git`, `Linux/POSIX`, `Docker`, `Python`, `Go/Rust`, `GitHub Actions`
- **Veri & Gözlemlenebilirlik:** `PostgreSQL`, `Redis`, `Prometheus`, `Grafana`, `OpenTelemetry`
- **Güvenlik & Doğrulama:** `Wireshark`, `pytest`, `k6`, `OWASP ZAP`, `Trivy`, `Terraform`
