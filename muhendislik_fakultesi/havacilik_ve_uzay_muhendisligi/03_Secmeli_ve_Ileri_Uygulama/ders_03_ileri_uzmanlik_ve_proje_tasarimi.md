[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Havacılık ve Uzay Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Havacılık ve Uzay Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Uçmak, yerçekimini inkâr etmek değil; fiziğin yasalarını kusursuz bir hassasiyetle yönetmektir.” — **Orville Wright***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Havacılık ve Uzay Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Aerodinamik & CFD** | Yüksek kaldırma, ses üstü akış ve düşük gürültülü pervane tasarımı | Doğrulanmış 3B CFD gövde raporu |
| **Otonomi, GNC & Aviyonik** | Kılavuzluk, navigasyon, kontrol ve sürü İHA algoritmaları | HIL onaylı otopilot yazılımı |
| **Yapısal & Kompozit** | Karbon fiber kabuklar, aeroelastik kuyruk ve hasar toleransı | Hafifletilmiş yapı testi |
| **Uzay Görev & İtki** | Küçük uydu (CubeSat), elektrikli itki ve yörünge planlama | Tam sistem bütçeli görev dosyası |

<!-- uaos:gorsel -->
![Uluslararası Uzay İstasyonu](../../../assets/lessons/international_space_station.webp)

> **🔎 Kavram Odağı · Uluslararası Uzay İstasyonu** — Uluslararası Uzay İstasyonu (İngilizce: International Space Station ya da kısaca ISS, Rusça: Междунаро́дная косми́ческая ста́нция (МКС), Mejdunarodnaya kosmiçeskaya stantsiya (MKS)), insanlığın bugüne kadarki en büyük ve en uzun ömürlü uzay istasyonudur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Uluslararas%C4%B1_Uzay_%C4%B0stasyonu)
>
> *Görsel: NASA · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Havacılık ve Uzay Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

- **Aerodinamik & Görev:** `OpenVSP`, `XFLR5`, `SU2`, `OpenFOAM`, `GMAT`
- **Simülasyon & Otopilot:** `PX4`, `ArduPilot`, `MAVSDK`, `JSBSim`, `MATLAB/Simulink`
- **Yapı & CAD:** `FreeCAD`, `CalculiX`, `ParaView`, `Python (poliastro, scipy)`
