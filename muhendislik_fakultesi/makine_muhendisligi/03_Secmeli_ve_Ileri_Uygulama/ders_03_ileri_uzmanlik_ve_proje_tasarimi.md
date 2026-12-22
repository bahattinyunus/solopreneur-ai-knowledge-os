[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Makine Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Makine Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Bilim var olanı inceler; mühendislik ise hiç var olmamış olanı inşa eder.” — **Theodore von Kármán***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Makine Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Yapısal Tasarım & Titreşim** | Yorulma, kırılma mekaniği, hafifletme ve topoloji optimizasyonu | FEA onaylı yük taşıyıcı mekanizma |
| **Isıl Sistemler & Enerji** | Türbomakine, HVAC, batarya termal yönetimi ve ısı eşanjörleri | CFD destekli soğutma/ısıtma tasarımı |
| **İmalat & Endüstri 4.0** | CNC, eklemeli imalat, kalite kontrol ve dijital ikiz | Üretim hücresi simülasyonu |
| **Mobilite & Güç Aktarma** | Elektrikli aktarma organları, süspansiyon ve raylı/kara araçları | Alt sistem dinamiği modeli |

<!-- uaos:gorsel -->
![İçten yanmalı motor](../../../assets/lessons/internal_combustion_engine.webp)

> **🔎 Kavram Odağı · İçten yanmalı motor** — İçten yanmalı motorlar, yakıtın motor içinde yanma odası adı verilen sınırlı bir alan içinde yakılması ile oluşan basıncın, piston denen parçayı hareket ettirmesi ile oluşan makinelerdir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C4%B0%C3%A7ten_yanmal%C4%B1_motor)
>
> *Görsel: User:Wapcaplet · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Four_stroke_engine_diagram.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Makine Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

## 5. Mini Tasarım Projesi: Redüktörlü Tahrik Seçimi

Bir dişli çiftinde $z_1=20$, $z_2=60$, giriş hızı $n_1=1500$ dev/dk ve giriş torku $T_1=4$ N·m olsun. Toplam verim $\eta=0{,}96$ kabul edilirse:

$$n_2=n_1\frac{z_1}{z_2}=500\ \text{dev/dk},\qquad T_2=T_1\frac{z_2}{z_1}\eta=11{,}52\ \text{N·m}$$

```python
import math
z1, z2, n1, torque1, efficiency = 20, 60, 1500.0, 4.0, 0.96
n2 = n1 * z1 / z2
torque2 = torque1 * z2 / z1 * efficiency
input_power = torque1 * 2 * math.pi * n1 / 60
output_power = torque2 * 2 * math.pi * n2 / 60
print(f"Çıkış: {n2:.0f} dev/dk | Tork: {torque2:.2f} Nm | Güç: {output_power:.1f} W")
```

**Beklenen çıktı:** `Çıkış: 500 dev/dk | Tork: 11.52 Nm | Güç: 603.2 W`.

Giriş gücü yaklaşık 628,3 W olduğundan 25,1 W kayıp oluşur. Yalnızca tork büyütme başarı ölçütü değildir: dişli temas gerilmesi, mil eğilme–burulma birleşik yükü, rulman ömrü, yağlama, gövde sıcaklığı ve koruyucu kapak birlikte doğrulanmalıdır.

**Teslim paketi:** Yük spektrumu ve görev çevrimi; iki alternatif dişli oranı; mil ve rulman ön hesabı; basit FMEA; verim ve sıcaklık deneyi; montaj toleransları; sonuçları değiştiren üç duyarlılık grafiği.

**Kabul ölçütü:** Ölçülen çıkış torku modelden sapıyorsa fark, sürtünme ve ölçüm belirsizliğiyle açıklanmalı; model gerçeğe uydurmak için keyfî verim seçilmemelidir.

**Kaynak:** Budynas ve Nisbett, *Shigley's Mechanical Engineering Design*, dişliler, miller ve rulmanlar.
