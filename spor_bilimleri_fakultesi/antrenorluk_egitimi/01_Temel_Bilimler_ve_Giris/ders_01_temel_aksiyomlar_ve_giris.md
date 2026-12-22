[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Antrenörlük Eğitimi: Temel Aksiyomlar ve Kuramsal Giriş
### *Antrenörlük Eğitimi · Kademe 01 Ders ve Uygulama Modülü*

> *“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles***

Bu modül, **Antrenörlük Eğitimi** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Fizyolojik Yük ve Toparlanma Dengesi:** Performansı sürdürülebilir kılmak için stres, beslenme, uyku ve dinlenmeyi nicel yönetmek.
- **Deneyim Tasarımı ve Hizmet Kalitesi:** Misafir memnuniyetini hijyen, kültürel özgünlük ve standart operasyonlarla (SOP) güvenceye almak.
- **Güvenlik, Etik ve Sürdürülebilirlik:** Sakatlık önleme, gıda/tesis güvenliği ve yerel ekosisteme saygılı operasyon kurmak.

<!-- uaos:gorsel -->
![Kas sporu](../../../assets/lessons/strength_training.webp)

> **🔎 Kavram Odağı · Kas sporu** — [Vikipedi'de oku](https://en.wikipedia.org/wiki/Strength_training)
>
> *Görsel: Getmotivatedfitnes · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Small_group_fitness_sessions_bundall.jpg)*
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

1. **Kavram Haritası:** *Antrenörlük Eğitimi* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Hedef Kalp Atım Hızı: Karvonen Yöntemi

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir; bireysel sağlık ya da antrenman önerisi değildir.

**Olay:** 25 yaşındaki bir sporcunun dinlenik kalp atım hızı 60 atım/dk'dır. Maksimal kalp atım hızı ölçülmemiş, $220 - \text{yaş}$ ile kestirilmiştir. Karvonen yöntemi hedef nabzı kalp atım hızı yedeği üzerinden verir: $\text{hedef} = \text{dinlenik} + \text{şiddet} \times (\text{maksimal} - \text{dinlenik})$. %60–%70 şiddet aralığını bulun.

```python
# UAOS-ornek: karvonen
yas, dinlenik = 25, 60
maksimal = 220 - yas
yedek = maksimal - dinlenik
alt, ust = dinlenik + 0.60 * yedek, dinlenik + 0.70 * yedek
print(f"Maksimal (kestirim): {maksimal} | Yedek: {yedek} | Hedef aralık: {alt:.0f}–{ust:.0f} atım/dk")
```

**Beklenen çıktı:** `Maksimal (kestirim): 195 | Yedek: 135 | Hedef aralık: 141–154 atım/dk`

### Sık yapılan hatalar

- Kestirilen maksimali ölçüm saymak: $220 - \text{yaş}$ bireyde 10 atım/dk'yı aşan hatalar verebilir; mümkünse saha ya da laboratuvar testiyle ölçülür.
- Maksimalin yüzdesi ile yedeğin yüzdesini karıştırmak: aynı yüzde iki yöntemde farklı nabız verir.
- Nabzı tek şiddet göstergesi yapmak: sıcak, sıvı kaybı, yorgunluk ve ilaçlar nabzı kaydırır; algılanan zorluk derecesiyle birlikte izlenir.

### Uygulama görevi

Aynı sporcu için beş şiddet bölgesinin nabız aralıklarını hesaplayan bir tablo üretin. Bir haftalık dayanıklılık planında her bölgede geçirilecek süreyi dakika olarak dağıtın ve gerekçelendirin.

### Bu bölümün kaynakları

- Karvonen, M. J., Kentala, E. & Mustala, O. (1957), “The effects of training on heart rate”, *Annales Medicinae Experimentalis et Biologiae Fenniae*, 35, 307–315.
- American College of Sports Medicine, *ACSM's Guidelines for Exercise Testing and Prescription*.
