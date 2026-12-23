[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Tıbbi Dokümantasyon ve Sekreterlik — Kavram Dosyası

> Bu dosya bölümün 2 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Medical record** | Medical record | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Hastane** | Hospital | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Tıbbi Dokümantasyon ve Sekreterlik"])
    B --> K1["Medical record"]
    K1 -.-> K1_1("Patient")
    K1 -.-> K1_2("Medical history")
    B --> K2["Hastane"]
    K2 -.-> K2_1("Hasta")
    K2 -.-> K2_2("Acil sağlık hizmetleri")
```

---

## 1. Medical record

![Medical record](../../assets/lessons/medical_record.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The terms medical record, health record and medical chart are used somewhat interchangeably to describe the systematic documentation of a single patient's medical history and care across time within one particular health care provider's jurisdiction. A medical record includes a variety of types of "notes" entered over time by healthcare professionals, recording observations and administration of drugs and therapies, orders for the administration of drugs and therapies, test results, X-rays, reports, etc. The maintenance of complete and accurate medical records is a requirement of health care providers and is generally enforced as a licensing or certification prerequisite.

The terms are used for the written (paper notes), physical (image films) and digital records that exist for each individual patient and for the body of information found therein.

Medical records have traditionally been compiled and maintained by health care providers, but advances in online data storage have led to the development of personal health records (PHR) that are maintained by patients themselves, often on third-party websites. This concept is supported by US national health administration entities and by AHIMA, the American Health Information Management Association.

Because many consider the information in medical records to be sensitive private information covered by expectations of privacy, many ethical and legal issues are implicated in their maintenance, such as third-party access and appropriate storage and disposal.

### 🔎 Uses

The information contained in the medical record allows health care providers to determine the patient's medical history and provide informed care. The medical record serves as the central repository for planning patient care and documenting communication among patient and health care provider and professionals contributing to the patient's care. An increasing purpose of the medical record is to ensure documentation of compliance with institutional, professional or governmental regulation.

The traditional medical record for inpatient care can include admission notes, on-service notes, progress notes (SOAP notes), preoperative notes, operative notes, postoperative notes, procedure notes, delivery notes, postpartum notes, and discharge notes.

### 🔎 Contents

A patient's individual medical record identifies the patient and contains information regarding the patient's case history at a particular provider. The health record as well as any electronically stored variant of the traditional paper files contain proper identification of the patient. Further information varies with the individual medical history of the patient.

The contents are generally written with other healthcare professionals in mind. This can result in confusion and hurt feelings when patients read these notes. For example, some abbreviations, such as for shortness of breath, are similar to the abbreviations for profanities, and taking "time out" to follow a surgical safety protocol might be misunderstood as a disciplinary technique for children.

**Maddenin ana başlıkları:** Uses · Contents · Media applied · Administrative issues · Ownership of patient's record · Privacy · Regional medical records

**Komşu kavramlar:**

- [Patient](https://en.wikipedia.org/wiki/Patient) — A patient is any recipient of health care services that are performed by healthcare professionals.
- [Medical history](https://en.wikipedia.org/wiki/Medical_history) — The medical history, case history, or anamnesis (from Greek: ἀνά, aná, "again", and μνήσις, mnesis, "memory") of a patient is a set of information the physicians collect over medical interviews.
- [Health care](https://en.wikipedia.org/wiki/Health_care) — Health care or healthcare, is the improvement or maintenance of health via the prevention, diagnosis, treatment, amelioration or cure of disease, illness, injury, and other physical and mental impairments in people.
- [Healthcare professional](https://en.wikipedia.org/wiki/Healthcare_professional) — A health professional, healthcare professional (HCP), or healthcare worker (sometimes abbreviated as HCW) is a provider of health care treatment and advice based on formal training and experience.
- [X-ray](https://en.wikipedia.org/wiki/X-ray) — An X-ray is a form of high-energy electromagnetic radiation with a wavelength shorter than those of ultraviolet rays and longer than those of gamma rays.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Medical_record) · CC BY-SA 4.0 — Görsel: U.S. Navy photo by Photographer's Mate 3rd Class Jason T. Poplin · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:US_Navy_041019-N-5821P-019_Airman_Lauren_Thurgood_of_Las_Vegas,_Nev.,_pulls_patient_medical_records_in_the_inpatient_ward_aboard_the_conventionally_powered_aircraft_carrier_USS_Kitty_Hawk.jpg)*

---

## 2. Hastane

![Hastane](../../assets/lessons/hospital.webp)

Hastane ya da sayrılarevi, hasta ve yaralılara acil sağlık hizmetlerini ayakta veya yatarak veren tıp merkezi ve sağlık kurumu. Devlet hastaneleri, özel sağlık kuruluşları, vakıf hastaneleri ve üniversite hastaneleri gibi çok çeşitli sağlık kuruluşu işletme türleri vardır. Uzman sağlık bilimi ve yardımcı sağlık personeli ve tıbbi ekipman ile hasta tedavisi sağlar.

Hastanenin Osmanlı zamanındaki adı Dârüşşifâ olup, sonraki zamanlarda hastane sözcüğü kullanılmaya başlanmıştır.

Modern hastaneleŕ tanı, anamnez, fizik muayene, tedavi, aşılama, cerrahi, tıbbi test, tıbbi prosedürler, sosyal hizmetler, tıbbi araştırma'lar, klinik araştırma'lar ve başka hizmetler verebilir. Ücretli sağlık hizmetleri alınabileceği gibi Sosyal Güvenlik Kurumu gibi kurumların desteği ile de ücretsiz sağlık hizmetleri alınabilir. Eskiden sadece tıbbi tedavi yöntemleri kullanılan bu kuruluşlar, son dönemde alternatif tıp tedavi yöntemlerini de ek olarak sunmaktadır. Birçok hastanelerin tipik olarak, acil sağlık sorunlarını tedavi etmek için ilk yardım, acil sağlık hizmetleri ve acil servise sahiptir.

Bir bölge hastanesi, yoğun bakım için birçok yatağı ve uzun süreli bakıma ihtiyacı olan hastalar için ek yatakları ile tipik olarak bölgesindeki en büyük sağlık tesisidir. İhtisas hastaneleri arasında travma merkezi, rehabilitasyon hastanesi, çocuk hastanesi, yaşlılar için (geriatri) hastaneler, ruh ve sinir hastalıkları hastanesi, farklı tıp dalları üzerine tıp eğitimi ve tıbbi staj vermek için eğitim hastanesi, doğumevi, klinik, poliklinik, belirli hastalık kategorileri gibi özel tıbbi ihtiyaçlarla ilgilenen hastaneler bulunur.

### 🔎 İlk hastaneler

Hastaların bakımıyla uğraşan ilk kurumların tapınaklar olduğu anlaşılmaktadır. Epidauros'taki Asklepios Tapınağı'nda Yunanların şifa veren tanrısından yardım istemeye gelenler için yatacak yerler bulunmuyordu. MÖ 3. yüzyılda o zamanlar Buda inancı hâkim olan Hindistan'da da hastanelerin bulunduğunu gösteren bazı kanıtlar vardır. Eski Yunan'da doktorların özel muayenehanelerini veya dükkânlarını andıran, İatreia denilen ameliyat odaları vardı. İslam dünyasında bimaristan yaygın idi.

### 🔎 Mimari

Modern hastane binaları, tüm sistemin verimliliğini en üst düzeye çıkarırken, sağlık personelinin çabasını ve kontaminasyon olasılığını en aza indirecek şekilde tasarlanmıştır. Modern mimarlık hastanelere de sık uygulanır. Personelin hastane içinde seyahat süresi ve hastaların birimler arası ulaşımı kolaylaştırılır ve minimuma indirilir. Bina ayrıca radyoloji ve ameliyathane gibi ağır bölümleri barındıracak şekilde inşa edilmeli ve tasarımda özel kablolama, tesisat ve atık bertarafı için alan bırakılmalıdır.

**Maddenin ana başlıkları:** İlk hastaneler · Mimari · Hastane türleri · Hastane ve teknoloji

**Komşu kavramlar:**

- [Hasta](https://tr.wikipedia.org/wiki/Hasta) — Hasta veya sayrı (Latince: patiens), herhangi bir sağlık hizmetleri alıcısıdır.
- [Acil sağlık hizmetleri](https://tr.wikipedia.org/wiki/Acil_sa%C4%9Fl%C4%B1k_hizmetleri) — Acil sağlık hizmetleri, ciddi hastalık ve yaralanmalar için hastane öncesi acil tedavi ve stabilizasyon ve kesin bakıma nakil sağlayan acil servislerdir.
- [Sağlık hizmetleri](https://tr.wikipedia.org/wiki/Sa%C4%9Fl%C4%B1k_hizmetleri) — Sağlık, sağlık hizmetleri veya sağlık hizmeti, insanlarda hastalık, rahatsızlık, yaralanma ve diğer fiziksel ve zihinsel bozuklukların önlenmesi, teşhisi, tedavisi yoluyla sağlığın korunması veya iyileştirilmesidir.
- [Tedavi](https://tr.wikipedia.org/wiki/Tedavi) — Tedavi (Sağaltım). Sağlığı bozulmuş olan bireyi sağlıklı duruma kavuşturma amacıyla yapılan tıbbi işlemler bütünüdür.
- [Dârüşşifâ](https://tr.wikipedia.org/wiki/D%C3%A2r%C3%BC%C5%9F%C5%9Fif%C3%A2) — Darüşşifa; kökeni arapça dilinden gelmektedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hastane) · CC BY-SA 4.0 — Görsel: H501zalc · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hospital-de-Bellvitge.jpg)*

---

## 📝 Çalışma Soruları

1. **Medical record** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Medical record** maddesinin «Uses» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Medical record** ile **Patient** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Hastane** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Hastane** maddesinin «İlk hastaneler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Hastane** ile **Hasta** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Medical record**, **Hastane** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Tıbbi Dokümantasyon ve Sekreterlik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Tıbbi Dokümantasyon ve Sekreterlik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Tıbbi Dokümantasyon ve Sekreterlik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Tıbbi Dokümantasyon ve Sekreterlik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Tıbbi Dokümantasyon ve Sekreterlik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Tıbbi Dokümantasyon ve Sekreterlik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Tıbbi Dokümantasyon ve Sekreterlik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
