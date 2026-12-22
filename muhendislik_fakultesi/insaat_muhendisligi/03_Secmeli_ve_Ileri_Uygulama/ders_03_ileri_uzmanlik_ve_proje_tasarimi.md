[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 İnşaat Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *İnşaat Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **İnşaat Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Yapı ve Deprem Mühendisliği** | Sismik yalıtım, performans esaslı tasarım ve güçlendirme | Doğrusal olmayan itme analizi raporu |
| **Geoteknik ve Altyapı** | Derin kazılar, tüneller, barajlar ve zemin iyileştirme | Sonlu elemanlar iksa tasarımı |
| **Geomatik, CBS ve Uzaktan Algılama** | LiDAR, uydu fotogrametrisi ve afet risk haritalama | Otomatik CBS risk portalı |
| **Su ve Çevre Teknolojileri** | Döngüsel su ekonomisi, katı atık, hava kalitesi ve arıtma | Entegre havza/arıtma modeli |

<!-- uaos:gorsel -->
![Baraj](../../../assets/lessons/dam.webp)

> **🔎 Kavram Odağı · Baraj** — Baraj, eski zamanlardan beri insanlığın su ihtiyacını karşılamak ve tarımsal alanların sulanması amacıyla inşa edilen su yapılarıdır. Günümüzün modern barajları stratejik öneme sahiplerdir. Çünkü; Enerji üretiminde gelişmekte olan ülkelerde büyük pay sahibidirler. Ülkenin tarımsal hayatı için büyük önem taşırlar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Baraj)
>
> *Görsel: Wiki Commons users Qurren at… · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Takato_Dam.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **İnşaat Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

- **CBS & Uzaktan Algılama:** `QGIS`, `GDAL`, `PostGIS`, `GRASS GIS`, `SNAP (ESA)`
- **Yapı & Hidrolik:** `OpenSees`, `HEC-RAS`, `EPANET`, `SWMM`, `SAP2000/ETABS`
- **BIM & CAD:** `BlenderBIM/IfcOpenShell`, `FreeCAD`, `Revit`, `Civil 3D`

---

## 6. Çözümlü Örnek: Eşdeğer Deprem Yükü

Süneklik düzeyi yüksek betonarme çerçeve için R=8, önem katsayısı I=1, SDS=1, SD1=0,35, hâkim periyot T=0,60 s, sismik ağırlık W=20 000 kN alınsın. TBDY 2018 spektrumunda:

$$T_A=0{,}2S_{D1}/S_{DS}=0{,}07\ \text{s},\quad T_B=S_{D1}/S_{DS}=0{,}35\ \text{s}$$

T>TB olduğundan Sae=SD1/T=0,583. Ra=R/I=8 ve taban kesme kuvveti:

$$V_t=W\,S_{ae}/R_a\approx1458\ \text{kN}$$

Alt sınır 0,04 W I SDS=800 kN olduğundan hesap belirleyicidir. Elastik kuvvetin R ile azaltılması, sünek detaylandırma yapılacağı varsayımına dayanır; bir hesap seçeneği değil **tasarım taahhüdüdür**.

```mermaid
flowchart LR
 A["Tehlike ve zemin"] --> B["Spektrum"]
 B --> C["R ve I ile azaltma"]
 C --> D["Kat kuvvetleri ve ötelemeler"]
 D --> E["Kapasite tasarımı ve detay"]
```

**Proje:** aynı 5 katlı çerçeveyi eşdeğer deprem yükü ve mod birleştirme ile çözün. Taban kesme, kat ötelemesi ve düzensizlikleri karşılaştırın. Teslim: kabuller, elle sağlama, model, yönetmelik kontrolleri, bir düğümün detayı.

**Kaynak:** Anil K. Chopra, *Dynamics of Structures*; TBDY 2018; Paulay & Priestley, *Seismic Design of Reinforced Concrete and Masonry Buildings*.

---

## 7. Çözümlü Analiz: Modal Katkıları Birleştirme

Bir doğrultudaki üç mod için taban kesme kuvveti katkıları $1200$, $350$ ve $180$ kN olarak bulunsun. Mod maksimumları aynı anda gerçekleşmediğinden cebirsel toplam $1730$ kN doğrudan tasarım değeri yapılmaz. Modlar iyi ayrılmışsa basit SRSS yaklaşımı:

$$V_{\max}\approx\sqrt{1200^2+350^2+180^2}=1262{,}9\ \text{kN}$$

```python
import math
modal_forces = [1200.0, 350.0, 180.0]
srss = math.sqrt(sum(value**2 for value in modal_forces))
algebraic_sum = sum(modal_forces)
print(f"SRSS: {srss:.1f} kN | Cebirsel toplam: {algebraic_sum:.1f} kN")
```

**Beklenen çıktı:** `SRSS: 1262.9 kN | Cebirsel toplam: 1730.0 kN`.

SRSS, birbirine yakın periyotlu modlarda korelasyonu hesaba katmaz; bu durumda CQC gibi bir birleştirme gerekir. Yeterli modal kütle katılımı, burulma etkileri, iki doğrultulu birleştirme, kat ötelemeleri ve yönetmelikteki taban kesme alt/üst sınırları ayrıca denetlenir.

**Proje görevi:** Aynı modelde mod sayısını 3, 6 ve 12 alarak taban kesme ve kat ötelemesi yakınsamasını raporlayın. Birinci modu silmenin değil, modal kütle ve hakim modları belgelemenin gerekli olduğunu gösterin. Sonuçları eşdeğer deprem yükü hesabıyla karşılaştırıp farkı taşıyıcı sistem ve periyot kabulleriyle açıklayın.

**Kaynak:** Chopra, *Dynamics of Structures*, modal analiz ve tepki birleştirme; TBDY 2018, mod birleştirme yöntemi.
