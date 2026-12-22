[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Beden Eğitimi ve Spor Bilimleri: Temel Aksiyomlar ve Kuramsal Giriş
### *Beden Eğitimi ve Spor Bilimleri · Kademe 01 Ders ve Uygulama Modülü*

> *“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles***

Bu modül, **Beden Eğitimi ve Spor Bilimleri** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Fizyolojik Yük ve Toparlanma Dengesi:** Performansı sürdürülebilir kılmak için stres, beslenme, uyku ve dinlenmeyi nicel yönetmek.
- **Deneyim Tasarımı ve Hizmet Kalitesi:** Misafir memnuniyetini hijyen, kültürel özgünlük ve standart operasyonlarla (SOP) güvenceye almak.
- **Güvenlik, Etik ve Sürdürülebilirlik:** Sakatlık önleme, gıda/tesis güvenliği ve yerel ekosisteme saygılı operasyon kurmak.

<!-- uaos:gorsel -->
![Egzersiz fizyolojisi](../../../assets/lessons/exercise_physiology.webp)

> **🔎 Kavram Odağı · Egzersiz fizyolojisi** — [Vikipedi'de oku](https://en.wikipedia.org/wiki/Exercise_physiology)
>
> *Görsel: DarkSideX · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MatteoTosatto2.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Süperkompansasyon İlkesi
Uygun antrenman uyarısı + yeterli toparlanma = önceki kapasitenin üzerinde adaptasyon.

### RevPAR Denklemi
Konaklama gelir yönetimi temel formülü.

$$\mathrm{RevPAR} = \mathrm{ADR} \times \mathrm{Doluluk\ Oran\i}$$

### Gıda Maliyet Oranı
Menü mühendisliği ve kârlılık denetimi.

$$\mathrm{Food\ Cost\ \%} = \frac{\text{Reçete Maliyeti}}{\text{Satış Fiyatı}} \times 100$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Hedef / Misafir / Sporcu Profili"] --> B["Program / Menü / Rota Tasarımı"]
    B --> C["Uygulama & Güvenlik (SOP/HACCP)"]
    C --> D["Ölçüm (KPI / RPE / Memnuniyet)"]
    D --> E["Analiz, Toparlanma & Revizyon"]
    E -->|"Sürekli Gelişim"| B
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Beden Eğitimi ve Spor Bilimleri* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **T. O. Bompa & C. A. Buzzichelli** — *Periodization: Theory and Methodology of Training*: Antrenman planlaması klasiği.
- **W. D. McArdle et al.** — *Exercise Physiology*: Egzersiz fizyolojisi ve enerji sistemleri.
- **H. McGee** — *On Food and Cooking*: Gastronomi bilimi ve kimyası.
- **P. Kotler, J. Bowen et al.** — *Marketing for Hospitality and Tourism*: Turizm ve konaklama yönetimi.

---

## 🧪 Çözümlü Hesap Laboratuvarı: MET ile Enerji Harcaması Tahmini

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir; bireysel değerlendirme ya da öneri değildir.

**Olay:** 70 kg ağırlığındaki bir kişi 30 dakika boyunca 8 MET şiddetinde koşmuştur. Bir MET, dinlenme hâlindeki enerji harcamasıdır ve yaklaşık 1 kcal/kg/saat kabul edilir; enerji harcaması $\text{MET} \times \text{kg} \times \text{saat}$ ile kestirilir. Haftada üç kez yapılan bu çalışmanın haftalık MET-dakika değerini de bulun.

```python
# UAOS-ornek: met
met, kilo, dakika, gun = 8, 70, 30, 3
kcal = met * kilo * dakika / 60
print(f"Enerji harcaması: {kcal:.0f} kcal | Haftalık: {met * dakika * gun} MET-dk")
```

**Beklenen çıktı:** `Enerji harcaması: 280 kcal | Haftalık: 720 MET-dk`

### Sık yapılan hatalar

- Tablo değerini bireysel ölçüm saymak: MET değerleri grup ortalamalarıdır; kondisyon, vücut bileşimi ve teknik bireysel harcamayı değiştirir.
- Brüt ve net harcamayı karıştırmak: formül dinlenme harcamasını da içerir; egzersizin ek katkısı için 1 MET düşülür.

### Uygulama görevi

Dünya Sağlık Örgütü'nün yetişkinler için haftalık fiziksel aktivite önerisini bulun ve bu programın öneriyi karşılayıp karşılamadığını MET-dakika üzerinden değerlendirin.

### Bu bölümün kaynakları

- Ainsworth, B. E. ve ark. (2011), “2011 Compendium of Physical Activities”, *Medicine & Science in Sports & Exercise*, 43(8), 1575–1581.
- American College of Sports Medicine, *ACSM's Guidelines for Exercise Testing and Prescription*.
