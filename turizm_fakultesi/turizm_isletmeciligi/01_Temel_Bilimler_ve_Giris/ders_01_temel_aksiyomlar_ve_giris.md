[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Turizm İşletmeciliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Turizm İşletmeciliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles***

Bu modül, **Turizm İşletmeciliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Fizyolojik Yük ve Toparlanma Dengesi:** Performansı sürdürülebilir kılmak için stres, beslenme, uyku ve dinlenmeyi nicel yönetmek.
- **Deneyim Tasarımı ve Hizmet Kalitesi:** Misafir memnuniyetini hijyen, kültürel özgünlük ve standart operasyonlarla (SOP) güvenceye almak.
- **Güvenlik, Etik ve Sürdürülebilirlik:** Sakatlık önleme, gıda/tesis güvenliği ve yerel ekosisteme saygılı operasyon kurmak.

<!-- uaos:gorsel -->
![Seyahat acentesi](../../../assets/lessons/travel_agency.webp)

> **🔎 Kavram Odağı · Seyahat acentesi** — Seyahat acentesi, özel bir satıcı veya kamu hizmetidir. Seyahat ve turizmle ilgili hizmetler, açık hava etkinlikleri, vize, hava yolu, oto kiralama, seyahat hattı, oteller, demiryolları, seyahat sigortası ve tur paketler sağlar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Seyahat_acentesi)
>
> *Görsel: Jean-François Gornet from Paris, France · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Allamanda_Voyages,_3_Impasse_de_la_Gait%C3%A9,_75014_Paris_2014.jpg)*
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

1. **Kavram Haritası:** *Turizm İşletmeciliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Paket Turda Başabaş Katılımcı Sayısı

**Olay:** Bir günübirlik turda otobüs ve rehber için 40.000 TL sabit gider vardır. Kişi başı değişken gider (yemek, müze girişi) 3.000 TL, satış fiyatı 4.600 TL'dir. Otobüs kapasitesi 45 kişidir. Başabaş katılımcı sayısını ve tam kapasitede kârı bulun.

```python
# UAOS-ornek: tur-basabas
sabit, degisken, fiyat, kapasite = 40_000, 3000, 4600, 45
basabas = sabit / (fiyat - degisken)
print(f"Başabaş: {basabas:.0f} kişi | Tam kapasitede kâr: {kapasite * (fiyat - degisken) - sabit:.0f} TL | 20 kişide sonuç: {20 * (fiyat - degisken) - sabit:.0f} TL")
```

**Beklenen çıktı:** `Başabaş: 25 kişi | Tam kapasitede kâr: 32000 TL | 20 kişide sonuç: -8000 TL`

### Sık yapılan hatalar

- Sabit gideri kişi başına bölüp sabitlemek: kişi başı sabit gider katılımcı sayısına bağlıdır; fiyat, gerçekçi bir doluluk varsayımıyla kurulur.
- Son dakika indirimini zarar saymak: başabaş aşıldıktan sonra değişken giderin üzerindeki her satış katkı sağlar.

### Uygulama görevi

Başabaş noktasına ulaşılamayan turu iptal etme kuralı yazın: iptal bildirim süresi, iade koşulları ve acente itibarı açısından değerlendirin. Fiyatı %10 düşürmek kaç ek katılımcı gerektirir?

### Bu bölümün kaynakları

- Kozak, N., Kozak, M. A. & Kozak, M., *Genel Turizm: İlkeler – Kavramlar*.
- Holloway, J. C. & Humphreys, C., *The Business of Tourism*.
