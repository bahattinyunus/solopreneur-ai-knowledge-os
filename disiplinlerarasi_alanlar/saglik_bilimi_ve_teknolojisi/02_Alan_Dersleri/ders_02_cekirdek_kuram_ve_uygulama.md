[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Sağlık Bilimi ve Teknolojisi: Çekirdek Kuram ve Uygulama
### *Sağlık Bilimi ve Teknolojisi · Kademe 02 Ders ve Uygulama Modülü*

> *“İyi uygulayıcı hastalığı tedavi eder; büyük uygulayıcı ise hastayı bütünüyle anlar ve korur.” — **William Osler***

Temel sağlık bilimleri, enfeksiyon kontrolü, klinik muhakeme, farmakolojik güvenlik ve hasta odaklı bakım uygulamalarını birleştirir. Bu modül, **Sağlık Bilimi ve Teknolojisi** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Anatomi, Fizyoloji ve Etik Temeller | Sistemik yapı-işlev bütünlüğü, biyogüvenlik ve hasta iletişimi | Anatomik/etik vaka özeti |
| 3–4 | Mikrobiyoloji, Hijyen ve Biyokimya | Enfeksiyon zinciri, sterilizasyon, laboratuvar değerleri | Asepsi uygulama kontrol listesi |
| 5–6 | Patofizyoloji ve Klinik Değerlendirme | Hücresel hasar, enflamasyon, fizik muayene ve vital izlem | SOAP değerlendirme formu |
| 7–8 | Farmakoloji ve Güvenli Uygulama | İlaç grupları, etkileşimler, yan etki ve doz güvenliği | Akılcı ilaç vaka çalışması |
| 9–10 | Çekirdek Klinik Protokoller | Akut/kronik olgu yönetimi, algoritma ve komplikasyon önleme | Klinik senaryo simülasyonu |
| 11–12 | Rehabilitasyon ve Koruyucu Sağlık | Fonksiyonel değerlendirme, hasta eğitimi ve toplum sağlığı | Bireyselleştirilmiş bakım planı |
| 13–14 | Acil Yaklaşım, Kalite ve Dokümantasyon | Triyaj, temel yaşam desteği, hasta güvenliği ve kayıt | OSCE klinik beceri değerlendirmesi |

<!-- uaos:gorsel -->
![Giyilebilir teknoloji](../../../assets/lessons/wearable_technology.webp)

> **🔎 Kavram Odağı · Giyilebilir teknoloji** — Giyilebilir teknoloji, insanlar tarafından giyilebilen teknolojik aletlerin genel adıdır ve vücut hareketlerini izleyen akıllı sensörlerle yüklüdür. Akıllı saat, akıllı gözlük, vücut sensörleri, elektronik giyim eşyaları, mücevher ve kişisel video kayıt cihazları giyilebilir teknoloji ürünleri arasında yer alır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Giyilebilir_teknoloji)
>
> *Görsel: Ka Kit Pang · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Smartwatches.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart TD
    A["Başvuru & Vital Bulgular"] --> B["Anamnez & Klinik Değerlendirme"]
    B --> C{"Acil Tehdit / Kırmızı Bayrak?"}
    C -->|"Evet"| D["Acil Stabilizasyon & Triyaj"]
    C -->|"Hayır"| E["Ayırıcı Tanı & Hedefe Yönelik Tetkik"]
    E --> F["Kanıta Dayalı Tedavi / Bakım Planı"]
    F --> G["İzlem, Hasta Eğitimi & Rehabilitasyon"]
```

---

## 3. Yapılandırılmış Klinik Olgu ve Protokol Uygulaması (SOAP Yaklaşımı)

- **S (Subjektif):** Başvuru yakınması, başlangıç zamanı, eşlik eden belirtiler, kronik hastalık/alerji ve ilaç öyküsü sistematik alınır.
- **O (Objektif):** Vital bulgular ($KB$, nabız, solunum, ateş, $\mathrm{SpO}_2$), odaklı fizik muayene bulguları ve kritik laboratuvar/görüntüleme parametreleri kaydedilir.
- **A (Değerlendirme):** Kırmızı bayraklar dışlanır; olasılık sırasına göre en az 3 ayırıcı tanı ve gerekçeleri oluşturulur.
- **P (Plan):** Akut stabilizasyon, kanıta dayalı tedavi/bakım girişimleri, yan etki izlem parametreleri, hasta eğitimi ve kontrol randevusu tanımlanır.
- **Güvenlik Kontrolü:** Kimlik doğrulama, alerji kontrolü, el hijyeni (5 endikasyon) ve doğru doz/zaman/yol ilkesi her adımda doğrulanır.

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Temel Sağlık & Patofizyoloji (%25)** | — | Anatomi, fizyoloji ve hastalık mekanizmaları. |
| **Klinik Değerlendirme ve Protokol (%30)** | — | Vital izlem, ayırıcı tanı ve vaka yönetimi. |
| **Güvenlik, Farmakoloji ve Hijyen (%25)** | — | İlaç güvenliği, asepsi ve acil müdahale. |
| **Etik, İletişim ve Kanıt (%20)** | — | Aydınlatılmış onam, SOAP kayıt ve kanıta dayalı karar. |

---

## 5. Kanonik Ders Kitapları

- **J. Loscalzo, A. Fauci et al.** — *Harrison's Principles of Internal Medicine*: Klinik muhakeme ve iç hastalıkları referansı.
- **V. Kumar, A. Abbas, J. Aster** — *Robbins & Cotran Pathologic Basis of Disease*: Genel ve sistemik patoloji.
- **J. E. Hall** — *Guyton and Hall Textbook of Medical Physiology*: İnsan fizyolojisi ve homeostaz.
- **B. G. Katzung** — *Basic & Clinical Pharmacology*: Klinik farmakoloji ve ilaç güvenliği.
