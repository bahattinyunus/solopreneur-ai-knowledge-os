[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Uçak Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş
### *Uçak Teknolojisi · Kademe 01 Ders ve Uygulama Modülü*

> *“Uygulamaya dökülmeyen teori eksiktir; atölye ve saha ustalığı mühendisliğin can damarıdır.” — **El-Cezerî***

Bu modül, **Uçak Teknolojisi** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Güvenli Atölye ve İSG Kültürü:** Her ölçümden ve makine çalıştırmadan önce kilitleme-etiketleme (LOTO) ve KKD kullanımı.
- **Ölçüm, Arıza Teşhisi ve Bakım:** Multimetre, kumpas, osiloskop veya teknik çizimle sistematik kök neden bulma.
- **Standartlara Uygun Üretim:** TS/EN/ISO teknik resim, tolerans ve kalite kontrol formlarına bağlı çalışma.

<!-- uaos:gorsel -->
![Hangar](../../../assets/lessons/hangar.webp)

> **🔎 Kavram Odağı · Hangar** — Hangar, uçak veya uzay araçlarını barındırmak için kullanılan kapalı bir yapıdır. Hangarlar, metal, ahşap ve betondan yapılmakta olup hava taşıtlarını hava ve doğrudan güneş ışığından korumak ile onarım, imalat, montaj ve barındırmak için kullanılır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Hangar)
>
> *Görsel: Hangar.jpeg: created by NASA / derivative work: Malyszkz · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hangar.svg)*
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

1. **Kavram Haritası:** *Uçak Teknolojisi* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **R. L. Boylestad** — *Introductory Circuit Analysis*: Temel elektrik ve devre uygulamaları.
- **TSE / MEB Modülleri** — *Teknik Resim ve Ölçme Bilgisi*: Standart çizim ve atölye pratikleri.
- **M. Groover** — *Automation, Production Systems*: Otomasyon ve üretim sistemleri.
- **T. R. Chandrupatla** — *Introduction to Quality Control*: Kalite ve bakım iyileştirme.
