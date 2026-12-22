[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Modelleme ve Simülasyon: İleri Uzmanlık ve Proje Tasarımı
### *Modelleme ve Simülasyon · Kademe 03 Ders ve Uygulama Modülü*

> *“Basitlik ve güvenilirlik, mühendislik zarafetinin ayrılmaz iki yüzüdür.” — **Edsger W. Dijkstra***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Modelleme ve Simülasyon** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Çekirdek & Sistem Mimarisi** | Düşük gecikmeli I/O, bellek güvenliği ve işletim sistemi katmanı | Kıyaslanmış sistem prototipi |
| **Bulut Yerel & Dağıtık Altyapı** | Çok bölgeli yüksek erişilebilirlik, orkestrasyon ve SRE | IaC ile kurulu dayanıklı küme |
| **Veri & Uygulamalı Zeka** | Büyük ölçekli veri akışları, model eğitimi ve değerlendirme | Üretime hazır ML/veri hattı |
| **Güvenlik & Adli Analiz** | Tehdit tespiti, güvenli kodlama ve olay müdahale otomasyonu | Tehdit modeli & sertleştirme raporu |

<!-- uaos:gorsel -->
![Ajan tabanlı modelleme](../../../assets/lessons/agent_based_model.webp)

> **🔎 Kavram Odağı · Ajan tabanlı modelleme** — Bir ajan tabanlı modelleme (Agent-based model, ABM), sistem üzerindeki etkilerini bir bütün olarak değerlendirmek amacıyla özerk temsilcilerin (kuruluşlar veya gruplar gibi bireysel veya toplu varlıklar) eylemlerini ve etkileşimlerini taklit etmek için bir hesaplama modelleri sınıfından biridir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Ajan_tabanl%C4%B1_modelleme)
>
> *Görsel: Vassia Atanassova - Spiritia · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Model-based-reflex-intelligent-agent-bg.png)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Modelleme ve Simülasyon** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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
