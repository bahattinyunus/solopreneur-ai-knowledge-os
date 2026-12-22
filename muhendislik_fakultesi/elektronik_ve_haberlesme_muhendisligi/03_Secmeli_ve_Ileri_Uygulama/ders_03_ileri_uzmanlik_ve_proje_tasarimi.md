[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Elektronik ve Haberleşme Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Elektronik ve Haberleşme Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Doğanın enerjisini anlamak ve onu insanlığın hizmetine dönüştürmek mühendisliğin en saf sanatlarındandır.” — **Nikola Tesla***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Elektronik ve Haberleşme Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Analog / RF / Tümleşik Devre** | CMOS IC, MMIC, yüksek hızlı veri yolları ve anten dizileri | Bant genişliği doğrulanmış RF/IC tasarımı |
| **Güç Sistemleri ve Akıllı Şebekeler** | HVDC, yenilenebilir entegrasyon, batarya yönetim (BMS) | Yük akışı ve koruma koordinasyonu raporu |
| **Haberleşme ve Sinyal İşleme** | 5G/6G, MIMO, radar sinyal işleme ve gömülü DSP | SDR tabanlı alıcı-verici prototipi |
| **Kontrol ve Gömülü Otomasyon** | Gerçek zamanlı denetleyiciler, servo sürücüler ve endüstriyel IoT | Kapalı çevrim motor/sistem kontrolü |

<!-- uaos:gorsel -->
![Haberleşme uydusu](../../../assets/lessons/communications_satellite.webp)

> **🔎 Kavram Odağı · Haberleşme uydusu** — Haberleşme uyduları iletişim amacıyla uzayda konuşlu olan suni uydulardır. Günümüzde haberleşme uyduları Yersabit Yörünge, Molniya Yörünge ve Alçak Kutupsal Yörüngelerde konumludurlar. Haberleşme uyduları, sabit iletişim hizmetleri için denizaltı fiberoptik iletişim ağlarını tamamlayıcı bir teknolojiyi sağlar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Haberle%C5%9Fme_uydusu)
>
> *Görsel: Flickr user ideonexus · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Iridium_satellite.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Elektronik ve Haberleşme Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

- **Devre & PCB EDA:** `KiCad`, `LTspice`, `ngspice`, `Altium Designer`, `EasyEDA`
- **Simülasyon & Kontrol:** `MATLAB/Simulink`, `GNU Octave`, `Python (scipy.signal, control)`
- **Gömülü & RF:** `STM32Cube`, `Yosys/Verilator`, `GNU Radio`, `OpenEMS`, `Sigrok`
