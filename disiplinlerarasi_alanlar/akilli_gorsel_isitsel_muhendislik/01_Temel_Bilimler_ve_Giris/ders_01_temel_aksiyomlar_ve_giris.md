[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Akıllı Görsel İşitsel Mühendislik: Temel Aksiyomlar ve Kuramsal Giriş
### *Akıllı Görsel İşitsel Mühendislik · Kademe 01 Ders ve Uygulama Modülü*

> *“Doğanın enerjisini anlamak ve onu insanlığın hizmetine dönüştürmek mühendisliğin en saf sanatlarındandır.” — **Nikola Tesla***

Bu modül, **Akıllı Görsel İşitsel Mühendislik** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Alan ve Devre Dualitesi:** Maxwell denklemlerinin toplu elemanlı devre modellerine indirgenmesi ve sınır koşullarının korunması.
- **Sinyal, Gürültü ve Bant Genişliği:** Bilgi iletimini zaman ve frekans domenlerinde SNR ve distorsiyon sınırları içinde optimize etmek.
- **Güç Kalitesi ve Elektromanyetik Uyumluluk:** Enerji dönüşüm verimliliği, harmonik bastırma ve EMC/EMI standartlarına tam uyum.

<!-- uaos:gorsel -->
![Mikrofon](../../../assets/lessons/microphone.webp)

> **🔎 Kavram Odağı · Mikrofon** — Mikrofon, ses dalgalarını elektriksel titreşimlere çeviren, elektroakustik bir cihazdır. Mikrofon ses dalgalarına göre sinyal gerilimi verdiğinden hoparlörü tamamlayan bir unsurdur. Bir ses dalgasındaki titreşimlerin elektriksel benzeri olan sinyali üretmeye yarayan birçok fiziksel prensip vardır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Mikrofon)
>
> *Görsel: Holger.Ellgaard · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Shure_mikrofon_55S.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Kirchhoff Yasaları (KCL/KVL)
Düğümde akımların ve kapalı çevrimde gerilimlerin cebirsel toplamı sıfırdır.

$$\sum_k I_k = 0, \quad \sum_m V_m = 0$$

### Maxwell–Faraday ve Ampère
Değişen manyetik ve elektrik alanların uzaysal kuplajı.

$$\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t}, \quad \nabla \times \mathbf{H} = \mathbf{J} + \frac{\partial \mathbf{D}}{\partial t}$$

### Bode / Nyquist Kararlılık
Kapalı çevrim transfer fonksiyonunda kutupların sol yarı düzlemde yer alma koşulu.

$$T(s) = \frac{G(s)}{1 + G(s)H(s)}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Fiziksel Model & Spesifikasyon"] --> B["Devre / RF / Güç Simülasyonu"]
    B --> C["Şematik & Çok Katmanlı PCB"]
    C --> D["Gömülü Yazılım & Kontrol"]
    D --> E["Osiloskop / VNA / EMC Testi"]
    E -->|"Revizyon"| B
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Akıllı Görsel İşitsel Mühendislik* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **Adel S. Sedra & Kenneth C. Smith** — *Microelectronic Circuits*: Analog ve sayısal elektronik devre tasarımının temel kaynağı.
- **Alan V. Oppenheim & Alan S. Willsky** — *Signals and Systems*: Zaman-frekans analizi ve doğrusal sistem teorisi.
- **David K. Cheng / M. N. O. Sadiku** — *Field and Wave Electromagnetics*: Elektromanyetik alan ve dalga yayılım temelleri.
- **Muhammad H. Rashid** — *Power Electronics*: Anahtarlamalı güç dönüştürücüleri ve motor sürücüleri.
