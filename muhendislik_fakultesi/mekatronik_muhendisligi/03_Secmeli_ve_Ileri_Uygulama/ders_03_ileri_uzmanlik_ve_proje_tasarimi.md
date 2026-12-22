[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Mekatronik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Mekatronik Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Mekanik, elektronik ve yazılımın uyumu otonom sistemin ruhudur.” — **El-Cezerî***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Mekatronik Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Yapısal Tasarım & Titreşim** | Yorulma, kırılma mekaniği, hafifletme ve topoloji optimizasyonu | FEA onaylı yük taşıyıcı mekanizma |
| **Isıl Sistemler & Enerji** | Türbomakine, HVAC, batarya termal yönetimi ve ısı eşanjörleri | CFD destekli soğutma/ısıtma tasarımı |
| **İmalat & Endüstri 4.0** | CNC, eklemeli imalat, kalite kontrol ve dijital ikiz | Üretim hücresi simülasyonu |
| **Mobilite & Güç Aktarma** | Elektrikli aktarma organları, süspansiyon ve raylı/kara araçları | Alt sistem dinamiği modeli |

<!-- uaos:gorsel -->
![Arduino](../../../assets/lessons/arduino.webp)

> **🔎 Kavram Odağı · Arduino** — Arduino bir G/Ç (I/O) kartı ve Processing/Wiring dilinin bir uygulamasını içeren geliştirme ortamından oluşan bir fiziksel programlama platformudur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Arduino)
>
> *Görsel: Harvie · GPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Arduino_IDE_-_v0011_Alpha.png)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Mekatronik Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

- **CAD & Teknik Resim:** `FreeCAD`, `SolidWorks`, `Siemens NX`, `Fusion 360`
- **FEA & CFD:** `OpenFOAM`, `CalculiX`, `Code_Aster`, `ANSYS`, `ParaView`
- **Hesap & Test:** `Python (NumPy/SciPy)`, `MATLAB`, `Arduino/DAQ`, `Gmsh`

---

## 6. İki Eklemli Robot ve Kalman Süzgeci

Düzlemsel iki eklemli kolun ileri kinematiği:

$$x=l_1\cos q_1+l_2\cos(q_1+q_2),\quad y=l_1\sin q_1+l_2\sin(q_1+q_2)$$

l1=0,30 m, l2=0,20 m, q1=30°, q2=60° için uç nokta x≈0,260 m, y=0,350 m'dir. Jakobiyen determinantı l1·l2·sin(q2)≈0,052; q2=0 veya π'de kol tekildir.

**Algılayıcı birleştirme:** tek boyutlu Kalman düzeltmesinde öngörü kovaryansı P⁻=4, ölçüm gürültüsü R=1 ise K=4/(4+1)=0,8. Öngörü 10, ölçüm 12 olduğunda yeni kestirim 10+0,8(12−10)=11,6; yeni kovaryans (1−0,8)4=0,8.

```mermaid
flowchart LR
 A["Öngörü: model"] --> B["Düzeltme: ölçüm"]
 B --> C["Yeni durum ve kovaryans"]
 C --> A
```

**Proje:** diferansiyel sürüşlü robotta kodlayıcı ve IMU'yu birleştirerek 2×2 m kareyi izleyin. Yalnız kodlayıcı ile birleştirilmiş kestirimi aynı yörüngede karşılaştırın; başlangıca dönüş hatası, zaman grafikleri ve tekrarlar teslim edilir.

**Kaynak:** Lynch & Park, *Modern Robotics*; Thrun, Burgard & Fox, *Probabilistic Robotics*.

---

## 7. Çözümlü Proje Adımı: Ardışık Kalman Düzeltmeleri

Sabit konum kestiriminde başlangıç $x=0$, $P=1$; model gürültüsü $Q=0{,}01$, ölçüm gürültüsü $R=0{,}04$ olsun. Ardışık ölçümler 0,9 ve 1,1 birimdir. Her adımda:

$$P^-=P+Q,\qquad K=\frac{P^-}{P^-+R},\qquad x\leftarrow x+K(z-x),\qquad P\leftarrow(1-K)P^-$$

```python
x, P, Q, R = 0.0, 1.0, 0.01, 0.04
for measurement in [0.9, 1.1]:
    predicted_covariance = P + Q
    gain = predicted_covariance / (predicted_covariance + R)
    x += gain * (measurement - x)
    P = (1 - gain) * predicted_covariance
print(f"Kestirim: {x:.3f} | Kovaryans: {P:.4f}")
```

**Beklenen çıktı:** `Kestirim: 0.994 | Kovaryans: 0.0219`.

İkinci ölçümde kazanç düşer; süzgeç önceki kestirime daha fazla güvenir. Ancak küçük kovaryans doğruluğun garantisi değildir: yanlış model, zaman damgası hatası veya aykırı ölçüm süzgeci aşırı özgüvenli yapabilir. Yenilik $z-x$ ve normalize edilmiş yenilik istatistiği izlenmelidir.

**Proje doğrulaması:** Diferansiyel robotta kodlayıcı–IMU birleştirmesini kapalı yörüngede en az on tekrar çalıştırın. Başlangıca dönüş hatası, kovaryans tutarlılığı ve IMU sapmasını raporlayın. Tek bir başarılı tur yerine medyan ve en kötü sonucu verin; manyetik bozulma ve tekerlek kayması senaryolarını ayrıca sınayın.

**Kaynak:** Thrun, Burgard ve Fox, *Probabilistic Robotics*, Kalman süzgeci ve robot konum kestirimi.
