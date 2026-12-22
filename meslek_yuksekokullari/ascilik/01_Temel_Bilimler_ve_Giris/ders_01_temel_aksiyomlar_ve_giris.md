[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Aşçılık: Temel Aksiyomlar ve Kuramsal Giriş
### *Aşçılık · Kademe 01 Ders ve Uygulama Modülü*

> *“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles***

Bu modül, **Aşçılık** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Fizyolojik Yük ve Toparlanma Dengesi:** Performansı sürdürülebilir kılmak için stres, beslenme, uyku ve dinlenmeyi nicel yönetmek.
- **Deneyim Tasarımı ve Hizmet Kalitesi:** Misafir memnuniyetini hijyen, kültürel özgünlük ve standart operasyonlarla (SOP) güvenceye almak.
- **Güvenlik, Etik ve Sürdürülebilirlik:** Sakatlık önleme, gıda/tesis güvenliği ve yerel ekosisteme saygılı operasyon kurmak.

<!-- uaos:gorsel -->
![Şef](../../../assets/lessons/chef.webp)

> **🔎 Kavram Odağı · Şef** — Şef, genellikle belirli bir mutfağa odaklanan, yemek hazırlamanın tüm yönlerinde uzman, eğitimli, profesyonel bir aşçı ve esnaftır. "Şef" kelimesi, bir mutfağın yöneticisi olan chef de cuisine, teriminden türetilmiştir. Şefler, bir kurumdan resmi eğitim almanın yanı sıra deneyimli bir şefle çıraklık yaparak da şef olabilirler. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C5%9Eef_%28a%C5%9F%C3%A7%C4%B1%29)
>
> *Görsel: Augustin Théodule Ribot · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ribot_Theodule_The_Cook_And_The_Cat-1.jpg)*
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

1. **Kavram Haritası:** *Aşçılık* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Standart Reçeteyi Ölçekleme

**Olay:** 10 porsiyonluk bir çorba reçetesi 35 porsiyona çıkarılacaktır. Dönüşüm katsayısı istenen verimin reçete verimine oranıdır; her malzeme bu katsayıyla çarpılır. Reçetede 1,2 kg sebze, 2,5 L su ve 30 g tuz vardır.

```python
# UAOS-ornek: recete-olcekleme
recete, istenen = 10, 35
malzeme = {"sebze (kg)": 1.2, "su (L)": 2.5, "tuz (g)": 30}
katsayi = istenen / recete
print(f"Katsayı: {katsayi} | " + " | ".join(f"{ad}: {miktar * katsayi:g}" for ad, miktar in malzeme.items()))
```

**Beklenen çıktı:** `Katsayı: 3.5 | sebze (kg): 4.2 | su (L): 8.75 | tuz (g): 105`

### Sık yapılan hatalar

- Her şeyi aynı katsayıyla çarpıp tatmadan servis etmek: tuz, baharat ve koyulaştırıcılar doğrusal ölçeklenmez; son ayar tadılarak yapılır.
- Pişirme süresini katsayıyla çarpmak: süre miktarla doğru orantılı artmaz; kap boyutu ve ısı kaynağı belirleyicidir.

### Uygulama görevi

Mutfağınızdaki bir reçeteyi 4 porsiyondan 60 porsiyona ölçekleyin; ölçü birimlerini (bardak, kaşık) grama çevirerek standart reçete kartı düzenleyin.

### Bu bölümün kaynakları

- Gisslen, W., *Professional Cooking*.
- The Culinary Institute of America, *The Professional Chef*.
