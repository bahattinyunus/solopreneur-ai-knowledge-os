[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Yiyecek İçecek İşletmeciliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Yiyecek İçecek İşletmeciliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles***

Bu modül, **Yiyecek İçecek İşletmeciliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Fizyolojik Yük ve Toparlanma Dengesi:** Performansı sürdürülebilir kılmak için stres, beslenme, uyku ve dinlenmeyi nicel yönetmek.
- **Deneyim Tasarımı ve Hizmet Kalitesi:** Misafir memnuniyetini hijyen, kültürel özgünlük ve standart operasyonlarla (SOP) güvenceye almak.
- **Güvenlik, Etik ve Sürdürülebilirlik:** Sakatlık önleme, gıda/tesis güvenliği ve yerel ekosisteme saygılı operasyon kurmak.

<!-- uaos:gorsel -->
![Food service](../../../assets/lessons/foodservice.webp)

> **🔎 Kavram Odağı · Food service** — [Vikipedi'de oku](https://en.wikipedia.org/wiki/Food_service)
>
> *Görsel: Karsten Seiferlin · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Curry_dishes.jpg)*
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

1. **Kavram Haritası:** *Yiyecek İçecek İşletmeciliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Koltuk Devir Hızı ve Ortalama Hesap

**Olay:** 60 koltuklu bir restoran akşam servisinde 150 misafir ağırlamış ve 90.000 TL ciro yapmıştır. Koltuk devir hızı misafir sayısının koltuk sayısına oranı, ortalama hesap cironun misafir sayısına oranıdır. Koltuk başına geliri de hesaplayın.

```python
# UAOS-ornek: masa-devir
koltuk, misafir, ciro = 60, 150, 90_000
devir = misafir / koltuk
ortalama = ciro / misafir
print(f"Devir hızı: {devir:.1f} | Ortalama hesap: {ortalama:.0f} TL | Koltuk başına gelir: {ciro / koltuk:.0f} TL")
```

**Beklenen çıktı:** `Devir hızı: 2.5 | Ortalama hesap: 600 TL | Koltuk başına gelir: 1500 TL`

### Sık yapılan hatalar

- Devir hızını her konseptte artırmaya çalışmak: yüksek hesaplı, uzun oturumlu konseptlerde devir düşük olur; ölçüt koltuk başına gelirdir.
- Boş koltukları görmezden gelmek: dört kişilik masaya oturan iki kişi kapasiteyi yarıya indirir; masa karması devri belirler.

### Uygulama görevi

Ortalama oturma süresini 90 dakikadan 75 dakikaya indirmenin dört saatlik serviste devir hızına ve ciroya etkisini hesaplayın. Bunu misafir deneyimini bozmadan sağlayacak iki önlem önerin.

### Bu bölümün kaynakları

- Walker, J. R., *The Restaurant: From Concept to Operation*.
- Dopson, L. R. & Hayes, D. K., *Food and Beverage Cost Control*.
