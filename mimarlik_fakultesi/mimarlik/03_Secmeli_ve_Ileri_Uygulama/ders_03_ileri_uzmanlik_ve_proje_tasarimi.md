[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🌿 Hesaplamalı Morfogenez, Topolojik Optimizasyon ve Net-Sıfır Tasarım Projesi

### *Mimarlık · Kademe 03 Ders ve Uygulama Modülü*

> *“Geleceğin mimarisi doğayı yalnızca dış görünüş olarak taklit eden değil; doğanın minimum malzemeyle maksimum dayanım üreten büyüme algoritmalarını kullanan mimaridir.”* — **Neri Oxman (uyarlama)**

---

## 1. İleri Uzmanlaşma Odakları

| Uzmanlaşma Alanı | Problem Uzayı | Araç Seti | Beklenen Çıktı |
| :--- | :--- | :--- | :--- |
| **SIMP Topolojik Optimizasyon** | Karmaşık kabuk ve köprü düğümlerinde ağırlık minimizasyonu | `Karamba3D`, `CalculiX`, `TopOpt` | Ağırlığı %40 azaltılmış optimum strüktür |
| **İklim-Pozitif Pasif Mimari** | Sıfıra yakın mekanik soğutma/ısıtma ile termal konfor | `EnergyPlus`, `Ladybug/Honeybee`, `OpenFOAM` | Yıllık enerji ve gömülü karbon raporu |
| **Robotik & Eklemeli Üretim** | Ahşap CNC birleşim ve 3B beton baskı takım yolu üretimi | `HAL Robotics`, `Blender`, `G-Code` | 1:5 ölçekli kenetlenen prototip düğüm |
| **HBIM & Miras Restorasyonu** | LiDAR nokta bulutundan tarihi yapıların rölöve ve güçlendirme modeli | `CloudCompare`, `BlenderBIM`, `QGIS` | IFC4 uyumlu koruma ve güçlendirme dosyası |

---

## 2. Açık Kaynak Araç Yığını

- **BIM & 3B Modelleme:** `Blender (Bonsai / BlenderBIM)`, `FreeCAD`, `Rhino / Grasshopper`
- **Simülasyon & Analiz:** `EnergyPlus`, `OpenFOAM`, `Radiance`, `CalculiX (FEA)`, `Ladybug Tools`
- **Yaşam Döngüsü Karbonu (LCA):** `One Click LCA / EC3`, `OpenLCA`

---

## 3. Bitirme Projesi: Performans Odaklı Net-Sıfır Kamusal Pavyon / Karma Kullanım Yapısı

Öğrenci; belirli bir iklim bölgesinde (ör. Akdeniz veya Karasal iklim) hem taşıyıcı topolojisi hem enerji/gün ışığı performansı simülasyonlarla doğrulanmış bir yapı tasarlar:

```mermaid
flowchart TB
    BIO["İklim & Yerel Malzeme\n(CLT Ahşap / Geri Dönüşüm Çelik)"] --> FORM["Parametrik Strüktür &\nPasif Cephe"]
    FORM --> FEA["Sonlu Elemanlar (FEA)\nDeplasman & Gerilme Kontrolü"]
    FORM --> ENG["EnergyPlus + Radiance\nEUI & sDA Gün Işığı Analizi"]
    FEA & ENG --> LCA["Beşikten Kapıya Karbon (A1–A3)\n+ 1/20 Detay Paftaları"]
```

### Değerlendirme Rubriği
1. **Enerji Yoğunluğu (EUI):** Yerel referans binaya göre en az %50 net enerji azaltımı ve yerinde PV üretimiyle nZEB dengesi.
2. **Yapısal Dürüstlük:** Kesit, taşıyıcı aks ve detay çizimleri arasında tam tektonik tutarlılık.
3. **Gün Işığı Kalitesi:** Kullanım alanlarının en az %75'inde yıllık yararlı gün ışığı (*sDA*) sağlarken kamaşmayı (*ASE*) %10 altında tutma.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Net-Sıfır Enerji Dengesi: Çatı PV ile Yıllık Tüketim

**Olay:** 120 m² kullanım alanlı bir pavyonun yıllık toplam enerji ihtiyacı 90 kWh/m² olarak hedeflenmiştir. Çatıya 60 m² fotovoltaik panel yerleştirilecektir; panel verimi %20, panel düzlemine gelen yıllık ışınım 1.600 kWh/m² ve sistem performans oranı 0,80'dir. Yıllık üretim = alan × ışınım × verim × performans oranı. Yapı yıllık bazda net-sıfır hedefini tutuyor mu?

```python
# UAOS-ornek: net-sifir
alan, ihtiyac = 120, 90
pv_alan, verim, isinim, performans = 60, 0.20, 1600, 0.80
tuketim = alan * ihtiyac
uretim = pv_alan * isinim * verim * performans
print(f"Tüketim: {tuketim} kWh | Üretim: {uretim:.0f} kWh | Denge: {uretim - tuketim:+.0f} kWh | Karşılama: %{uretim / tuketim * 100:.0f}")
```

**Beklenen çıktı:** `Tüketim: 10800 kWh | Üretim: 15360 kWh | Denge: +4560 kWh | Karşılama: %142`

### Sık yapılan hatalar

- Yıllık dengeyi anlık denge sanmak: üretim yazın ve öğlen yoğunlaşır; depolama ya da şebeke olmadan kış akşamı ihtiyacı karşılanmaz.
- Önce üretimi büyütmek: sıra pasif tasarım, kabuk performansı ve verimli sistemlerle ihtiyacı düşürmek, sonra kalan ihtiyacı yenilenebilir kaynakla karşılamaktır.
- Işınımı yatay düzlem değeriyle almak: eğim, yön ve gölgelenme panel düzlemine gelen ışınımı belirgin biçimde değiştirir.

### Uygulama görevi

Proje arsanız için PVGIS'ten panel düzlemi ışınımını ve aylık üretim dağılımını alın. Aylık tüketim tahmininizle karşılaştırıp şebekeden çekilen ve şebekeye verilen enerjiyi ay ay tabloya dökün. Kabuk U-değerlerinizi TS 825'in Ekim 2024 sürümündeki altı iklim bölgesine göre denetleyin.

### Bu bölümün kaynakları

- TS 825 (Ekim 2024), *Binalarda Isı Yalıtım Kuralları*; MHGM-2025/1 sayılı Tebliğ, 20 Şubat 2025 tarihli ve 32819 sayılı Resmî Gazete.
- Avrupa Komisyonu Ortak Araştırma Merkezi, PVGIS fotovoltaik coğrafi bilgi sistemi.
- Lechner, N., *Heating, Cooling, Lighting: Sustainable Design Methods for Architects*.
