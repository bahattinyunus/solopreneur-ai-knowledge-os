[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Raylı Sistemler İşletmeciliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Raylı Sistemler İşletmeciliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Uygulamaya dökülmeyen teori eksiktir; atölye ve saha ustalığı mühendisliğin can damarıdır.” — **El-Cezerî***

Bu modül, **Raylı Sistemler İşletmeciliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Güvenli Atölye ve İSG Kültürü:** Her ölçümden ve makine çalıştırmadan önce kilitleme-etiketleme (LOTO) ve KKD kullanımı.
- **Ölçüm, Arıza Teşhisi ve Bakım:** Multimetre, kumpas, osiloskop veya teknik çizimle sistematik kök neden bulma.
- **Standartlara Uygun Üretim:** TS/EN/ISO teknik resim, tolerans ve kalite kontrol formlarına bağlı çalışma.

<!-- uaos:gorsel -->
![Tren istasyonu](../../../assets/lessons/train_station.webp)

> **🔎 Kavram Odağı · Tren istasyonu** — Tren istasyonu, trenlerin yolcu veya yük alıp bırakmak için düzenli olarak durdukları demiryolu tesisidir. Genellikle en az bir platform ve bilet satışı ile bekleme odalarının olduğu bir istasyon binasına sahiptir. Daha büyük tren istasyonları gar olarak adlandırılır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Tren_istasyonu)
>
> *Görsel: Diliff · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gare_Du_Nord_Interior,_Paris,_France_-_Diliff_(cropped).jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Ohm ve Güç Yasası
Temel elektriksel arıza ve yük hesabı.

$$V = I \cdot R, \quad P = V \cdot I$$

### Pascal Basınç İlkesi
Hidrolik sistemlerde kuvvet çoğaltma bağıntısı.

$$\frac{F_1}{A_1} = \frac{F_2}{A_2}$$

### 5-Adım Arıza Teşhisi
Güvenliği sağla → Belirtiyi gözle → Ölç → Onar → Yükte test et.

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["İş Emri & İSG / LOTO"] --> B["Şematik & Görsel İnceleme"]
    B --> C["Ölçüm & Arıza Teşhisi"]
    C --> D["Onarım / Montaj / Kurulum"]
    D --> E["Fonksiyon Testi & Kayıt"]
    E -->|"5S & Teslim"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Raylı Sistemler İşletmeciliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **R. L. Boylestad** — *Introductory Circuit Analysis*: Temel elektrik ve devre uygulamaları.
- **TSE / MEB Modülleri** — *Teknik Resim ve Ölçme Bilgisi*: Standart çizim ve atölye pratikleri.
- **M. Groover** — *Automation, Production Systems*: Otomasyon ve üretim sistemleri.
- **T. R. Chandrupatla** — *Introduction to Quality Control*: Kalite ve bakım iyileştirme.
