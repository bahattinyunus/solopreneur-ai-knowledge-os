[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Konaklama İşletmeciliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Konaklama İşletmeciliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles***

Bu modül, **Konaklama İşletmeciliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Fizyolojik Yük ve Toparlanma Dengesi:** Performansı sürdürülebilir kılmak için stres, beslenme, uyku ve dinlenmeyi nicel yönetmek.
- **Deneyim Tasarımı ve Hizmet Kalitesi:** Misafir memnuniyetini hijyen, kültürel özgünlük ve standart operasyonlarla (SOP) güvenceye almak.
- **Güvenlik, Etik ve Sürdürülebilirlik:** Sakatlık önleme, gıda/tesis güvenliği ve yerel ekosisteme saygılı operasyon kurmak.

<!-- uaos:gorsel -->
![Hospitality industry](../../../assets/lessons/hospitality_industry.webp)

> **🔎 Kavram Odağı · Hospitality industry** — [Vikipedi'de oku](https://en.wikipedia.org/wiki/Hospitality_industry)
>
> *Görsel: Palickap · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Praha,_hotel_Panorama,_interi%C3%A9r_03.jpg)*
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

1. **Kavram Haritası:** *Konaklama İşletmeciliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Doluluk, Ortalama Oda Fiyatı ve RevPAR

**Olay:** 120 odalı bir otel bir gecede 90 oda satmış ve 270.000 TL oda geliri elde etmiştir. Doluluk satılan odaların mevcut odalara oranı, ortalama oda fiyatı (ADR) oda gelirinin satılan odaya oranı, mevcut oda başına gelir (RevPAR) ise oda gelirinin mevcut odaya oranıdır.

```python
# UAOS-ornek: revpar
oda, satilan, gelir = 120, 90, 270_000
doluluk = satilan / oda
adr = gelir / satilan
revpar = gelir / oda
print(f"Doluluk: %{doluluk * 100:.0f} | ADR: {adr:.0f} TL | RevPAR: {revpar:.0f} TL | Sağlama: {doluluk * adr:.0f} TL")
```

**Beklenen çıktı:** `Doluluk: %75 | ADR: 3000 TL | RevPAR: 2250 TL | Sağlama: 2250 TL`

### Sık yapılan hatalar

- Yalnızca doluluğu kovalamak: fiyat kırarak yükselen doluluk RevPAR'ı düşürebilir; iki gösterge birlikte okunur.
- RevPAR'ı kârlılık sanmak: oda başına değişken maliyetleri ve diğer departman gelirlerini içermez.

### Uygulama görevi

İki senaryoyu karşılaştırın: 100 oda × 2.800 TL ve 80 oda × 3.400 TL. Oda başına değişken maliyet 500 TL ise hangi senaryo daha çok katkı bırakır?

### Bu bölümün kaynakları

- Hayes, D. K. & Ninemeier, J. D., *Hotel Operations Management*.
- *Uniform System of Accounts for the Lodging Industry (USALI)*.
