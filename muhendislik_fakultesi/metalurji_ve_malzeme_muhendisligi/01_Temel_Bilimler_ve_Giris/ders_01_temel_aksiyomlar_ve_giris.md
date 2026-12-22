[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Metalurji ve Malzeme Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Metalurji ve Malzeme Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Bu modül, **Metalurji ve Malzeme Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Kütle ve Enerji Denkliği:** Her proses birimini giriş-çıkış, dönüşüm ve birikim denklikleriyle kapatmak.
- **Yapı–İşlem–Özellik İlişkisi:** Mikroyapı ve moleküler düzenin makroskobik dayanım, geçirgenlik ve reaktiviteyi belirlemesi.
- **Proses Güvenliği ve Yeşil Kimya:** Toksik atık ve kaza riskini tasarımda azaltmak (HAZOP ve atom ekonomisi).

<!-- uaos:gorsel -->
![Yüksek fırın](../../../assets/lessons/blast_furnace.webp)

> **🔎 Kavram Odağı · Yüksek fırın** — Yüksek fırın, metal cevherlerini (çoğunlukla demir cevheri) işlemekte kullanılan dikey izabe fırını. Bir yüksek fırında; demirli malzemeler (demir cevheri, sinter ve pelet), yakıt malzemeleri (metalurjik kok) ve cüruflaştırıcı malzemeler (kireçtaşı) fırının tepesinden kesintisiz bir şekilde şarj edilirken sıcak hava ise fırının… [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Y%C3%BCksek_f%C4%B1r%C4%B1n)
>
> *Görsel: Diego Delso · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Alto_Horno,_Puerto_de_Sagunto,_Espa%C3%B1a,_2015-01-04,_DD_91.JPG)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Arrhenius Hız Yasası
Tepkime hız sabitinin sıcaklığa üstel bağımlılığı.

$$k(T) = A e^{-E_a / (RT)}$$

### Fick Birinci Yasası
Konsantrasyon gradyanına bağlı moleküler difüzyon akısı.

$$J = -D \frac{dC}{dx}$$

### Genel Kütle Denkliği
Kontrol hacmi için zamanla birikim dengesi.

$$\text{Giriş} - \text{Çıkış} + \text{Üretim} - \text{Tüketim} = \text{Birikim}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Hammadde & Karakterizasyon"] --> B["Tepkime / Mikroyapı Modeli"]
    B --> C["Ayırma & Proses Akış Şeması"]
    C --> D["Pilot Ölçek & Kalite Testi"]
    D --> E["HAZOP Güvenlik & Çevre"]
    E -->|"Süreç Optimizasyonu"| B
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Metalurji ve Malzeme Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **W. D. Callister & D. G. Rethwisch** — *Materials Science and Engineering*: Malzeme biliminin temel ansiklopedisi.
- **R. B. Bird, W. E. Stewart, E. N. Lightfoot** — *Transport Phenomena*: Taşınım olayları klasiği.
- **H. Scott Fogler** — *Elements of Chemical Reaction Engineering*: Kinetik ve reaktör tasarımı.
- **R. Sinnott & G. Towler** — *Chemical Engineering Design*: Proses ve tesis tasarımı.
