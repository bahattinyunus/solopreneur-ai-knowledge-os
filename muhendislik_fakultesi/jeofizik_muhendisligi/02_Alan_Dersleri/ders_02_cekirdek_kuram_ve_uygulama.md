[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Jeofizik Mühendisliği: Çekirdek Kuram ve Uygulama
### *Jeofizik Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Yapısal dayanım, zemin davranışı, su/çevre mühendisliği, jeodezik doğruluk ve BIM tabanlı altyapı yönetimini birleştirir. Bu modül, **Jeofizik Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Statik, Yapı Malzemeleri ve Ölçme | Beton/çelik davranışı, jeodezik ölçüm, CAD ve topoğrafya | Saha ölçüm ve malzeme raporu |
| 3–4 | Yapı Statiği ve Zemin Mekaniği | İzostatik/hiperstatik sistemler, efektif gerilme, konsolidasyon | Zemin etüdü ve temel analizi |
| 5–6 | Betonarme ve Çelik Tasarım | Kesme, eğilme, kolon-kiriş birleşimleri ve stabilite | Taşıyıcı sistem ön tasarımı |
| 7–8 | Deprem Mühendisliği ve Geoteknik | Tepki spektrumu, modal analiz, şev stabilitesi, iksa | TBDY 2018 uyumlu deprem analizi |
| 9–10 | Hidrolik, Su ve Çevre Sistemleri | Açık kanal, şebeke hidroliği, içme suyu ve atıksu arıtma | Arıtma veya drenaj boyutlandırma |
| 11–12 | Ulaştırma, CBS ve Uzaktan Algılama | Geometrik yol tasarımı, trafik akışı, uydu görüntü işleme | QGIS mekansal analiz haritası |
| 13–14 | BIM, Proje Yönetimi ve Sürdürülebilirlik | Maliyet/süre optimizasyonu, LCA, yeşil altyapı ve mevzuat | Bütünleşik altyapı projesi |

<!-- uaos:gorsel -->
![Dünya'nın manyetik alanı](../../../assets/lessons/earth_s_magnetic_field.webp)

> **🔎 Kavram Odağı · Dünya'nın manyetik alanı** — Dünya'nın manyetik alanı, diğer adıyla jeomanyetik alan, Dünya'dan uzaya doğru uzanan manyetik alandır. Dünya'dan çıkan manyetik alan, Güneş'ten gelen yüklü parçacıklardan oluşan Güneş rüzgarlarıyla buluşur. Manyetik alanın büyüklüğü, Dünya yüzeyinde 25 ve 65 microtesla arasıdır (0,25 ve 0,65 gauss arası). [Vikipedi'de oku](https://tr.wikipedia.org/wiki/D%C3%BCnya%27n%C4%B1n_manyetik_alan%C4%B1)
>
> *Görsel: http://www.ngdc.noaa.gov/seg/geomag/operobs.shtml · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Total_Magnetic_Field_for_2000.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Jeodezik / Zemin & Çevre Etüdü"] --> B["Kavramsal & Hidrolik Tasarım"]
    B --> C["Yapısal / Deprem Analizi"]
    C --> D["BIM, Metraj & İş Programı"]
    D --> E["Saha Uygulama & Kalite Kontrol"]
    E -->|"İzleme & Bakım"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Manning Kanal Debisi ve Deprem Taban Kesme Kuvveti

```python
def manning_discharge(area_m2: float, perimeter_m: float, slope: float, n: float = 0.015) -> float:
    rh = area_m2 / perimeter_m
    v = (1.0 / n) * (rh ** (2.0 / 3.0)) * (slope ** 0.5)
    return v * area_m2

def equivalent_lateral_force(mass_tons: float, sa_g: float, r_factor: float = 8.0, i_factor: float = 1.0) -> float:
    w_kn = mass_tons * 9.81
    cs = (sa_g * i_factor) / r_factor
    return w_kn * cs

if __name__ == "__main__":
    print(f"Dikdörtgen kanal debisi: {manning_discharge(area_m2=6.0, perimeter_m=7.0, slope=0.002):.2f} m³/s")
    print(f"Deprem taban kesme kuvveti: {equivalent_lateral_force(1200, sa_g=0.85, r_factor=7.0):.1f} kN")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Yapı, Mekanik ve Deprem (%30)** | — | Taşıyıcı sistem, yük aktarımları ve yönetmelik. |
| **Zemin ve Altyapı (%25)** | — | Geoteknik, temel tasarımı ve ulaşım. |
| **Su, Çevre ve Sürdürülebilirlik (%25)** | — | Hidrolik, arıtma ve çevresel etki. |
| **Ölçme, CBS ve Proje Yönetimi (%20)** | — | Haritalama, BIM, metraj ve İSG. |

---

## 5. Kanonik Ders Kitapları

- **R. C. Hibbeler** — *Structural Analysis*: Yapı statiği ve çözüm yöntemleri.
- **Braja M. Das** — *Principles of Geotechnical Engineering*: Zemin mekaniği ve temel mühendisliği.
- **Metcalf & Eddy** — *Wastewater Engineering: Treatment and Resource Recovery*: Su ve atıksu mühendisliği kanonu.
- **Paul R. Wolf & Charles D. Ghilani** — *Elementary Surveying*: Geomatik ve ölçme temelleri.
