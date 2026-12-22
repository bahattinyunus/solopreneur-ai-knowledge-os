[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ İnşaat Mühendisliği: Çekirdek Kuram ve Uygulama
### *İnşaat Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Yapısal dayanım, zemin davranışı, su/çevre mühendisliği, jeodezik doğruluk ve BIM tabanlı altyapı yönetimini birleştirir. Bu modül, **İnşaat Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Betonarme](../../../assets/lessons/reinforced_concrete.webp)

> **🔎 Kavram Odağı · Betonarme** — Betonarme, betonun çelik (donatı) kullanılarak güçlendirilmesiyle imal edilen yapı malzemesinin ismidir. Türkçeye Fransızcadan geçmiş bir mühendislik terimidir. Kelimenin Fransızca orijinali olan 'béton armé' kelimesi güçlendirilmiş beton anlamındadır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Betonarme)
>
> *Görsel: Photos: Benutzer:Störfix. Combination: Florian.Arnd · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Talbruecke-Bruenn_2005-08-04.jpg)*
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

---

## 6. Çözümlü Tasarım: Betonarme Kiriş Donatısı

b=300 mm, d=450 mm, C30 beton ve B420 donatı için tasarım momenti 180 kNm olsun. TS 500 yaklaşımında fcd=30/1,5=20 MPa ve fyd=420/1,15≈365,2 MPa. Tek donatılı kesitte eşdeğer dikdörtgen basınç bloğu:

$$0{,}85f_{cd}ba=A_sf_{yd},\qquad M_d=0{,}85f_{cd}ba(d-a/2)$$

Buradan a≈86,8 mm ve As≈1212 mm² bulunur. 4Ø20=1257 mm² seçilir. Bu yalnızca eğilme hesabıdır; kesme, sehim, donatı oranları, aralık ve ankraj ayrıca kontrol edilmelidir.

```python
import math
b, d, fck, fyk, Md = 300, 450, 30, 420, 180e6
fcd, fyd = fck/1.5, fyk/1.15
k = 0.85*fcd*b
a = d-math.sqrt(d*d-2*Md/k)
As = k*a/fyd
print(round(a,1), round(As), math.ceil(As/(math.pi*20**2/4)))
# 86.8 1212 4
```

**Kontrol listesi:** moment tasarım birleşiminden mi geliyor? d, toplam yükseklik değil faydalı yükseklik mi? Basınç bölgesi denge altı davranışı sağlıyor mu? Seçilen donatı kesite sığıyor mu? Etriye hesabı yapıldı mı?

**Görev:** 180 kNm'yi 240 kNm'ye artırıp aynı kesitle çözün; artan momentin donatı alanına etkisi neden doğrusal değildir?

**Kaynak:** Ersoy, Özcebe & Tankut, *Betonarme*; TS 500 eğilme tasarımı hükümleri.

---

## 7. Çözümlü Temel Kontrolü: Eksenel Yük ve Moment Birlikte

$2\times3$ m dikdörtgen tekil temele $N=1200$ kN düşey yük ve 3 m doğrultusunda $M=120$ kN·m moment aktarılıyor. Alan $A=6$ m², taban kesit modülü $W=2\times3^2/6=3$ m³ olur. Doğrusal basınç dağılımıyla:

$$q_{\min,\max}=\frac{N}{A}\mp\frac{M}{W}=200\mp40\ \text{kPa}$$

Dolayısıyla $q_{\min}=160$ kPa ve $q_{\max}=240$ kPa bulunur. Her iki değer de pozitif olduğundan bu idealize modelde tabanın tamamı basınç altındadır. İzin verilebilir taşıma gücü 250 kPa ise en büyük basınç sınırın altındadır; ancak oturma ve devrilme kontrolleri bundan ayrıdır.

```python
N, M, B, L = 1200.0, 120.0, 2.0, 3.0
area = B * L
section_modulus = B * L**2 / 6
q_average = N / area
q_min = q_average - M / section_modulus
q_max = q_average + M / section_modulus
print(f"q_min: {q_min:.1f} kPa | q_max: {q_max:.1f} kPa")
```

**Beklenen çıktı:** `q_min: 160.0 kPa | q_max: 240.0 kPa`.

$M/N=0{,}10$ m eksantriklik, çekirdek sınırı $L/6=0{,}50$ m'nin içindedir. Eksantriklik sınırı aşarsa doğrusal üçgen dağılım ve temel–zemin ayrılması değerlendirilir; negatif basınç “zeminin çekme taşıdığı” anlamına gelmez.

**Uygulama görevi:** Momenti 400 kN·m yapın; eksantrikliği ve basınç dağılımını yorumlayın. Güvenlik kararını yalnızca ortalama $200$ kPa üzerinden vermemenin nedenini açıklayın.

**Kaynak:** Das, *Principles of Foundation Engineering*, eksantrik yüklü tekil temeller.
