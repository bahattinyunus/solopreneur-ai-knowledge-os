[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Ameliyathane Hizmetleri — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Ameliyathane** | Operating theater | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Surgical instrument** | Surgical instrument | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 5.109 |
| 3 | **Asepsi** | Asepsis | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 7.392 |
| 4 | **Surgical technologist** | Surgical technologist | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Ameliyathane Hizmetleri"])
    B --> K1["Ameliyathane"]
    K1 -.-> K1_1("Hastane")
    K1 -.-> K1_2("Cerrah")
    B --> K2["Surgical instrument"]
    K2 -.-> K2_1("Medical device")
    K2 -.-> K2_2("Surgeon")
    B --> K3["Asepsi"]
    K3 -.-> K3_1("Bakteri")
    K3 -.-> K3_2("Virüs")
    B --> K4["Surgical technologist"]
    K4 -.-> K4_1("Surgical team")
    K4 -.-> K4_2("Surgeon")
```

---

## 1. Ameliyathane

![Ameliyathane](../../assets/lessons/operating_theater.webp)

Ameliyathane, hastane içinde cerrahi işlemlerin aseptik bir ortamda gerçekleştirildiği bir odadır.

Ameliyathaneler, geniş ve temizlenmesi kolay odalar olup genellikle tepegöz cerrahi ışıklarla iyi aydınlatılmıştır ve izleme ekranları ve monitörlere sahiptir. Ameliyathaneler genellikle penceresizdir ve kontrollü sıcaklık ve neme sahiptir. Özel klima santralleri havayı filtreler ve hafifçe yükseltilmiş bir basıncı korur. Elektrik desteği, elektrik kesintisi durumunda yedekleme sistemlerine sahiptir. Odalara duvar emişi, oksijen ve muhtemelen diğer anestezik gazlar verilir. Anahtar ekipman ameliyat masası ve anestezi aletlerinden oluşur. Ek olarak, aletleri ayarlamak için panolar bulunur. Genel cerrahi malzemeler için de bir depolama alanı ve ek olarak tek kullanımlık kaplar vardır. Ameliyathanenin dışında cerrahlar, anestezistler, ameliyathane pratisyenleri ve ameliyattan önce hemşireler tarafından kullanılan özel bir ovma alanı vardır. Bir ameliyathane, terminal temizleyicinin, temizlik sırasında ameliyat masasını ve ekipmanını istenen düzene yeniden hizalamasını sağlayacak bir plana sahiptir.

Birkaç ameliyathane, bir sağlık kuruluşunda ayrı bir bölüm oluşturan ameliyathanenin bir parçasıdır. Ameliyathanelerin ve yıkama odalarının yanı sıra personelin değişmesi, yıkanması ve dinlenmesi için odalar, hazırlık ve kurtarma odaları, depolama ve temizlik tesisleri, ofisler, özel koridorlar ve muhtemelen diğer destek birimlerini içerir. Daha büyük tesislerde, ameliyathane hava kontrollüdür ve sadece yetkili personelin erişebilmesi için diğer departmanlardan ayrılmıştır.

**Komşu kavramlar:**

- [Hastane](https://tr.wikipedia.org/wiki/Hastane) — Hastane ya da sayrılarevi, hasta ve yaralılara acil sağlık hizmetlerini ayakta veya yatarak veren tıp merkezi ve sağlık kurumu.
- [Cerrah](https://tr.wikipedia.org/wiki/Cerrah) — Tıpta cerrah, ameliyat yapan bir tıp doktorudur.
- [Cerrahi](https://tr.wikipedia.org/wiki/Cerrahi) — Cerrahi, ilaçla ya da başka tedavi yöntemleriyle iyileştirilemeyen hastalıkların, yaralanmaların, vücuttaki yapı bozukluklarının ameliyatla onarılmasına ya da hastalıklı organı kesip çıkararak iyileştirilmesine dayanır.
- [Aseptik](https://tr.wikipedia.org/wiki/Aseptik) — Asepsi; bakteri, virüs, mantar, parazit gibi hastalık yapıcı maddelerin bulunmaması veya bu maddelerle temas edilmemesi durumuna verilen addır.
- [Monitör](https://tr.wikipedia.org/wiki/Monit%C3%B6r) — Bilgisayar monitörü, bilgileri görsel veya yazı biçimde görüntüleyen bir çıkış aygıtıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ameliyathane) · CC BY-SA 4.0 — Görsel: Chainwit. · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Thailand_Nonthaburi_%E0%B8%A8%E0%B8%B9%E0%B8%99%E0%B8%A2%E0%B9%8C%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%9E%E0%B8%97%E0%B8%A2%E0%B9%8C%E0%B8%9B%E0%B8%B1%E0%B8%8D%E0%B8%8D%E0%B8%B2%E0%B8%99%E0%B8%B1%E0%B8%99%E0%B8%97%E0%B8%A0%E0%B8%B4%E0%B8%81%E0%B8%82%E0%B8%B8_%E0%B8%8A%E0%B8%A5%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%97%E0%B8%B2%E0%B8%99_(%E0%B8%98%E0%B8%B1%E0%B8%99%E0%B8%A7%E0%B8%B2%E0%B8%84%E0%B8%A1_2022)_operating_room.jpg)*

---

## 2. Surgical instrument

![Surgical instrument](../../assets/lessons/surgical_instrument.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A surgical instrument is a medical device designed for use by a surgeon or other healthcare professional to perform a specific function during surgery, such as cutting, dissecting, grasping, surgical incision, retracting, probing, dilating, suturing, or providing access to the operative field. Surgical instruments range from relatively simple hand-held instruments, such as scalpels, forceps, and surgical scissors, to powered, optical, electrosurgical, and robotically controlled devices.

In clinical use, instruments are commonly selected and arranged into sets or trays containing the instruments required for a particular operation or type of procedure. The composition of these sets varies according to surgical specialty and procedure; for example, instruments used in general surgery may be arranged into a General Tray containing cutting and dissecting instruments, grasping and holding instruments, hemostatic instruments, retractors, and instruments for wound closure. Surgical instruments may be reusable or single-use medical devices. Reusable instruments typically undergo sterile processing between uses before being returned for clinical use.

**Maddenin ana başlıkları:** History · Classification · Design and nomenclature · Manufacture · Reprocessing · Terminology and regulatory classification · Contemporary development

**Komşu kavramlar:**

- [Medical device](https://en.wikipedia.org/wiki/Medical_device) — A medical device is any device intended to be used for medical purposes.
- [Surgeon](https://en.wikipedia.org/wiki/Surgeon) — In medicine, a surgeon is a medical doctor who performs surgery.
- [Surgery](https://en.wikipedia.org/wiki/Surgery) — Surgery is a medical specialty that uses manual and instrumental techniques to diagnose or treat pathological conditions (e.g., trauma, disease, injury, malignancy), to alter bodily functions (e.g., malabsorption…
- [Surgical incision](https://en.wikipedia.org/wiki/Surgical_incision) — A surgical incision is a cut made through the skin and soft tissue to facilitate an operation or procedure.
- [Scalpel](https://en.wikipedia.org/wiki/Scalpel) — A scalpel or bistoury is a small and extremely sharp bladed instrument used for surgery, anatomical dissection, podiatry and various handicrafts.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Surgical_instrument) · CC BY-SA 4.0 — Görsel: Dan Bollinger · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Circumcision_instruments_on_green_cloth_in_tray_2_-_centered.jpg)*

---

## 3. Asepsi

![Asepsi](../../assets/lessons/asepsis.webp)

Asepsi; bakteri, virüs, mantar, parazit gibi hastalık yapıcı maddelerin bulunmaması veya bu maddelerle temas edilmemesi durumuna verilen addır. Ameliyathanelerde veya özel ilaçların üretiminin gerçekleştirildiği tesislerde ortamda bakteri veya mantar bulunmaması istendiğinden bu tür ortamlarda aseptik malzemeler kullanılır.

**Komşu kavramlar:**

- [Bakteri](https://tr.wikipedia.org/wiki/Bakteri) — Bakteri (İngilizce telaffuz: [bækˈtɪəriə] ( dinle); tekil isim: bacterium), tek hücreli mikroorganizma grubudur.
- [Virüs](https://tr.wikipedia.org/wiki/Vir%C3%BCs) — Virüs, canlı hücreleri enfekte edebilen ve böylece kendi kendine çoğalabilen mikroskobik büyüklükte ve hastalıklara yol açan biyolojik yaratıkların genel adıdır.
- [Mantar](https://tr.wikipedia.org/wiki/Mantar) — Mantar (çoğul hâli: fungi, tekil hâli: fungus), çok sayıda çok hücreli ve tek hücreli ökaryotik canlıyı kapsayan bir biyolojik âlemin adıdır.
- [Parazit](https://tr.wikipedia.org/wiki/Parazit) — Asalak ya da parazit, bir canlıya bağımlı olarak yaşayabilen ve üzerinde yaşadığı canlıya zarar verebilen organizmadır.
- [Ameliyat](https://tr.wikipedia.org/wiki/Ameliyat) — Cerrahi, ilaçla ya da başka tedavi yöntemleriyle iyileştirilemeyen hastalıkların, yaralanmaların, vücuttaki yapı bozukluklarının ameliyatla onarılmasına ya da hastalıklı organı kesip çıkararak iyileştirilmesine dayanır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Asepsi) · CC BY-SA 4.0 — Görsel: Staff Sgt. Kevin Iinuma · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A_day_in_the_life_of_an_OR_technician_160920-F-AE629-070.jpg)*

---

## 4. Surgical technologist

![Surgical technologist](../../assets/lessons/surgical_technologist.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A surgical technologist (also called a surg tech, scrub, scrub tech, surgical technician, operating department practitioner or operating room technician) is an allied health professional working as a part of the team delivering surgical care. Surgical technologists are members of the surgical team, which include the surgeon, surgeon's assistant, scrub nurse, circulating nurse and anesthesia provider (anesthesiologist, anesthesiologist assistant or nurse anesthetist). They possess knowledge and skills in sterile and aseptic techniques. Education requirements for surgical technologists vary widely across countries and jurisdictions, but surgical technologists consistently receive less schooling than more specialized providers, such as doctors or nurses. They may complete 12-24 month degree or certificate programs at technical or junior colleges.

During surgery, the role of a surgical technologist is to assist the surgery team by readying surgical instruments and equipment, preparing medications and sterile solutions, and participating in routine safety checks (such as counting instruments and supplies before and during surgery). Experienced technologists have knowledge of hundreds of surgical procedures and can anticipate the surgeon's next steps, making them a valuable asset to the surgical team.

**Maddenin ana başlıkları:** Roles and Responsibilities · Employment · History · Training, certification and professional organizations

**Komşu kavramlar:**

- [Surgical team](https://en.wikipedia.org/wiki/Surgical_team) — Surgery is a medical specialty that uses manual and instrumental techniques to diagnose or treat pathological conditions (e.g., trauma, disease, injury, malignancy), to alter bodily functions (e.g., malabsorption…
- [Surgeon](https://en.wikipedia.org/wiki/Surgeon) — In medicine, a surgeon is a medical doctor who performs surgery.
- [Surgeon's assistant](https://en.wikipedia.org/wiki/Surgeon%27s_assistant) — A surgeon's assistant, also known as a surgical assistant, assistant in surgery or first assistant, is a healthcare professional who provides direct manual and/or instrumental assistance to meet the in-procedure…
- [Scrub nurse](https://en.wikipedia.org/wiki/Scrub_nurse) — A surgical nurse, also referred to as a theatre nurse or scrub nurse, specializes in perioperative care, providing care to patients before, during and after surgery.
- [Circulating nurse](https://en.wikipedia.org/wiki/Circulating_nurse) — Perioperative nursing is a nursing specialty that works with patients who are having operative or other invasive procedures.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Surgical_technologist) · CC BY-SA 4.0 — Görsel: دماوندی · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Iranian_surgical_tecnologist_with_hijab.jpg)*

---

## 📝 Çalışma Soruları

1. **Ameliyathane** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Ameliyathane** ile **Hastane** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Surgical instrument** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Surgical instrument** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Surgical instrument** ile **Medical device** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Asepsi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Asepsi** ile **Bakteri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Surgical technologist** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Surgical technologist** maddesinin «Roles and Responsibilities» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Surgical technologist** ile **Surgical team** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Ameliyathane**, **Surgical instrument**, **Asepsi**, **Surgical technologist** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Ameliyathane Hizmetleri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Ameliyathane Hizmetleri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Ameliyathane Hizmetleri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Ameliyathane Hizmetleri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Ameliyathane Hizmetleri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Ameliyathane Hizmetleri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Ameliyathane Hizmetleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
