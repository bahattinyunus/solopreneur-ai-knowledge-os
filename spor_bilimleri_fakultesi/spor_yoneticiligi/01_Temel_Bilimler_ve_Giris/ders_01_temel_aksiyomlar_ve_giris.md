[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Spor Yöneticiliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Spor Yöneticiliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles***

Bu modül, **Spor Yöneticiliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Fizyolojik Yük ve Toparlanma Dengesi:** Performansı sürdürülebilir kılmak için stres, beslenme, uyku ve dinlenmeyi nicel yönetmek.
- **Deneyim Tasarımı ve Hizmet Kalitesi:** Misafir memnuniyetini hijyen, kültürel özgünlük ve standart operasyonlarla (SOP) güvenceye almak.
- **Güvenlik, Etik ve Sürdürülebilirlik:** Sakatlık önleme, gıda/tesis güvenliği ve yerel ekosisteme saygılı operasyon kurmak.

<!-- uaos:gorsel -->
![Uluslararası Olimpiyat Komitesi](../../../assets/lessons/international_olympic_committee.webp)

> **🔎 Kavram Odağı · Uluslararası Olimpiyat Komitesi** — Uluslararası Olimpiyat Komitesi (İngilizceː International Olympic Committee, IOC, Fransızca: Comité international olympique, CIO), 23 Haziran 1894 günü Pierre de Coubertin'in önderliğinde kurulmuş olan ve Olimpiyat Oyunları'nı düzenleyen organizasyondur. Komitenin merkezi İsviçre'nin Lozan kentindedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Uluslararas%C4%B1_Olimpiyat_Komitesi)
>
> *Görsel: Gzzz · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Si%C3%A8ge_CIO_2020_(1).jpg)*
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

1. **Kavram Haritası:** *Spor Yöneticiliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Spor Etkinliğinde Başabaş Seyirci Sayısı

**Olay:** Bir salon etkinliğinin sabit gideri 500.000 TL, bilet fiyatı 250 TL, seyirci başına değişken gider (güvenlik, temizlik, bilet komisyonu) 50 TL'dir. Salon kapasitesi 4.000 kişidir. Başabaş seyirci sayısını, gereken doluluğu ve salon dolduğunda elde edilecek kârı hesaplayın.

```python
# UAOS-ornek: etkinlik-basabas
sabit, bilet, degisken, kapasite = 500_000, 250, 50, 4000
basabas = sabit / (bilet - degisken)
kar = kapasite * (bilet - degisken) - sabit
print(f"Başabaş: {basabas:.0f} seyirci | Gereken doluluk: %{basabas / kapasite * 100:.1f} | Tam dolulukta kâr: {kar:.0f} TL")
```

**Beklenen çıktı:** `Başabaş: 2500 seyirci | Gereken doluluk: %62.5 | Tam dolulukta kâr: 300000 TL`

### Sık yapılan hatalar

- Tek gelir kalemiyle plan yapmak: sponsorluk, yayın ve büfe gelirleri başabaş noktasını değiştirir.
- Davetiye ve indirimli biletleri tam fiyattan saymak: ortalama bilet geliri liste fiyatından düşüktür.

### Uygulama görevi

100.000 TL'lik sponsorluk geliri ve biletlerin %20'sinin yarı fiyatına satıldığı senaryoyu ekleyin; başabaş seyirci sayısını yeniden hesaplayın.

### Bu bölümün kaynakları

- Masteralexis, L. P., Barr, C. A. & Hums, M. A., *Principles and Practice of Sport Management*.
- Fried, G., DeSchriver, T. D. & Mondello, M., *Sport Finance*.
