[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Sualtı Teknolojisi: Çekirdek Kuram ve Uygulama
### *Sualtı Teknolojisi · Kademe 02 Ders ve Uygulama Modülü*

> *“Uygulamaya dökülmeyen teori eksiktir; atölye ve saha ustalığı mühendisliğin can damarıdır.” — **El-Cezerî***

Teknik resim, ölçme, atölye güvenliği (İSG/LOTO), arıza teşhisi, önleyici bakım ve devreye alma becerilerini uygulamalı öğretir. Bu modül, **Sualtı Teknolojisi** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Teknik Resim, Ölçme ve İSG | İzdüşüm, kumpas/multimetre kullanımı, 5S ve LOTO | Teknik resim ve ölçüm föyü |
| 3–4 | Temel Elektrik, Mekanik ve Malzeme | DC/AC devreler, malzeme türleri, bağlantı elemanları | Temel devre/montaj deneyi |
| 5–6 | CAD / Şematik Modelleme | 2B/3B çizim, kesit, elektrik/tesisat şema okuma | CAD parça ve şema dosyası |
| 7–8 | Çekirdek Sistem ve Donanım | Mekanizma, sensör, aktüatör, hidrolik/pnömatik veya yapı | Alt sistem kurulumu |
| 9–10 | Kontrol, Otomasyon ve Operasyon | PLC temel merdiven mantığı, devreye alma ve ayar | Çalışır kontrol/test düzeneği |
| 11–12 | Arıza Teşhisi ve Önleyici Bakım | Kök neden analizi, bakım planı, yedek parça ve test | Bakım ve arıza giderme raporu |
| 13–14 | Kalite, Mevzuat ve Saha Uygulaması | TS/EN/ISO uyumu, iş emri ve mesleki yeterlilik | Uygulamalı staj portfolyosu |

<!-- uaos:gorsel -->
![Uzaktan kumandalı sualtı aracı](../../../assets/lessons/remotely_operated_underwater_vehicle.webp)

> **🔎 Kavram Odağı · Uzaktan kumandalı sualtı aracı** — Uzaktan kumandalı sualtı aracı (ROV), sualtı gözlemi, incelemesi ve valf işlemleri, hidrolik işlevler ve deniz altı petrol ve doğalgaz endüstrisi, askeri, bilimsel ve diğer uygulamalar diğer genel görevler gibi fiziksel görevleri gerçekleştirmek için kullanılan, serbest yüzen bir dalgıç aracıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Uzaktan_kumandal%C4%B1_sualt%C4%B1_arac%C4%B1)
>
> *Görsel: Mountains in the Sea Research Team; the IFE Crew; and NOAA/OAR/OER. · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Expl1196_-_Flickr_-_NOAA_Photo_Library.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["İş Emri & İSG / LOTO"] --> B["Şematik & Görsel İnceleme"]
    B --> C["Ölçüm & Arıza Teşhisi"]
    C --> D["Onarım / Montaj / Kurulum"]
    D --> E["Fonksiyon Testi & Kayıt"]
    E -->|"5S & Teslim"| A
```

---

## 3. Uygulamalı Atölye ve Arıza Teşhis Protokolü

1. **İSG ve Enerji İzolasyonu:** KKD kontrol edilir; bakım öncesi elektrik/basınç kesilir ve LOTO etiketi takılır.
2. **Referans Şema ve Belirti:** Cihazın normal çalışma parametreleri ile arıza belirtisi karşılaştırılır.
3. **Bölerek Ölçüm:** Sistem giriş–orta–çıkış bloklarına ayrılır; gerilim, süreklilik, basınç veya boyut ölçülür.
4. **Müdahale ve Kalibrasyon:** Yalnızca doğrulanan arızalı bileşen değiştirilir; tork ve ayar değerleri standartta bırakılır.
5. **Test ve Raporlama:** Yük altında güvenli deneme yapılır; iş emrine süre, parça no ve önerilen önleyici bakım yazılır.

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Teknik Resim, Ölçme ve İSG (%25)** | — | Kumpas, tolerans, LOTO ve sembol okuma. |
| **Temel Sistem ve Donanım (%30)** | — | Mekanik, elektrik, akışkan veya saha prensipleri. |
| **Arıza Teşhisi ve Bakım (%25)** | — | Ölçüm, kök neden ve iş emri yönetimi. |
| **Kalite ve Mevzuat (%20)** | — | TS/EN/ISO standartları ve kayıt tutma. |

---

## 5. Kanonik Ders Kitapları

- **R. L. Boylestad** — *Introductory Circuit Analysis*: Temel elektrik ve devre uygulamaları.
- **TSE / MEB Modülleri** — *Teknik Resim ve Ölçme Bilgisi*: Standart çizim ve atölye pratikleri.
- **M. Groover** — *Automation, Production Systems*: Otomasyon ve üretim sistemleri.
- **T. R. Chandrupatla** — *Introduction to Quality Control*: Kalite ve bakım iyileştirme.
