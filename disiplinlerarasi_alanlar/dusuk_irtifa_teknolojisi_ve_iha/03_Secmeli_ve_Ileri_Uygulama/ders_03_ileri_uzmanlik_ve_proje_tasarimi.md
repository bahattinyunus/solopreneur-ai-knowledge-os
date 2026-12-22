[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Düşük İrtifa Teknolojisi ve İHA: İleri Uzmanlık ve Proje Tasarımı
### *Düşük İrtifa Teknolojisi ve İHA · Kademe 03 Ders ve Uygulama Modülü*

> *“Uçmak, yerçekimini inkâr etmek değil; fiziğin yasalarını kusursuz bir hassasiyetle yönetmektir.” — **Orville Wright***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Düşük İrtifa Teknolojisi ve İHA** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Aerodinamik & CFD** | Yüksek kaldırma, ses üstü akış ve düşük gürültülü pervane tasarımı | Doğrulanmış 3B CFD gövde raporu |
| **Otonomi, GNC & Aviyonik** | Kılavuzluk, navigasyon, kontrol ve sürü İHA algoritmaları | HIL onaylı otopilot yazılımı |
| **Yapısal & Kompozit** | Karbon fiber kabuklar, aeroelastik kuyruk ve hasar toleransı | Hafifletilmiş yapı testi |
| **Uzay Görev & İtki** | Küçük uydu (CubeSat), elektrikli itki ve yörünge planlama | Tam sistem bütçeli görev dosyası |

<!-- uaos:gorsel -->
![EVTOL](../../../assets/lessons/evtol.webp)

> **🔎 Kavram Odağı · EVTOL** — eVTOL, çeşitli VTOL (dikey kalkış ve iniş) uçaklarıdır. İlk eVTOL uçağı konsepti, 2009 yılında NASA Puffin konseptinin videosunun yayınlanmasıyla ortaya çıktı. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/EVTOL)
>
> *Görsel: Harlan Huntington · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Emerging_Technologies_Integrated_Test_Force_Takes_Delivery_of_First_eVTOL_Aircraft_(2003314784).jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Düşük İrtifa Teknolojisi ve İHA** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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
