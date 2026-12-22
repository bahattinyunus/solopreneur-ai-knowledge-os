[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Kimya Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Kimya Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Bu modül, **Kimya Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Kütle ve Enerji Denkliği:** Her proses birimini giriş-çıkış, dönüşüm ve birikim denklikleriyle kapatmak.
- **Yapı–İşlem–Özellik İlişkisi:** Mikroyapı ve moleküler düzenin makroskobik dayanım, geçirgenlik ve reaktiviteyi belirlemesi.
- **Proses Güvenliği ve Yeşil Kimya:** Toksik atık ve kaza riskini tasarımda azaltmak (HAZOP ve atom ekonomisi).

<!-- uaos:gorsel -->
![Petrol rafinerisi](../../../assets/lessons/oil_refinery.webp)

> **🔎 Kavram Odağı · Petrol rafinerisi** — Petrol rafinerisi (kısaca rafineri olarak da adlandırılır), petrol endüstrisi'nde ham petrolün arıtılarak ve çeşitli işlemlerden geçirilerek nafta, benzin, dizel yakıtı, sıvılaştırılmış petrol gazı, asfalt, kerosen, bitüm, gudron, mazut, petrol koku ve fuel oil gibi kullanışlı ürünlere dönüştürüldüğü bir endüstriyel işlem… [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Petrol_rafinerisi)
>
> *Görsel: Hans Peters for Anefo · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gulf_raffinaderij,_Rozenburg,_Bestanddeelnr_924-8259.jpg)*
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

1. **Kavram Haritası:** *Kimya Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **W. D. Callister & D. G. Rethwisch** — *Materials Science and Engineering*: Malzeme biliminin temel ansiklopedisi.
- **R. B. Bird, W. E. Stewart, E. N. Lightfoot** — *Transport Phenomena*: Taşınım olayları klasiği.
- **H. Scott Fogler** — *Elements of Chemical Reaction Engineering*: Kinetik ve reaktör tasarımı.
- **R. Sinnott & G. Towler** — *Chemical Engineering Design*: Proses ve tesis tasarımı.

---

## 6. Çözümlü Kütle ve Enerji Denklikleri

**Karıştırma:** %10 NaCl içeren 100 kg/sa akım ile %30'luk F2 akımı karıştırılıp %20 ürün P elde edilecek.

$$100+F_2=P,\quad0{,}10(100)+0{,}30F_2=0{,}20P$$

F2=100 kg/sa, P=200 kg/sa. Su sağlaması: 90+70=0,80×200=160 kg/sa. İki bilinmeyen ve iki bağımsız denklem; serbestlik derecesi sıfır.

**Isıtma:** 2 kg/s su 20'den 80 °C'ye çıkarılıyor; cp=4,18 kJ/(kgK):

$$\dot Q=\dot m c_p\Delta T=501{,}6\ \text{kW}$$

Yoğuşma ısısı 2200 kJ/kg olan buhar için tüketim 0,228 kg/s≈821 kg/sa. Isı kaybı ve kondens soğuması ihmal edildiği açıkça yazılmalıdır.

**Kinetik duyarlılık:** Ea=50 kJ/mol için sıcaklığı 25'ten 35 °C'ye çıkarmak Arrhenius oranıyla hızı 1,924 kat artırır. "Her 10 °C'de iki kat" genellemesi yalnız belirli aktivasyon enerjileri için yaklaşık doğrudur.

**Görev:** ürün derişimini %25 yapıp debileri yeniden çözün; cp sıcaklığa bağlıysa enerji integralini kurun.

**Kaynak:** Felder ve ark.; Smith, Van Ness, Abbott & Swihart, *Introduction to Chemical Engineering Thermodynamics*.
