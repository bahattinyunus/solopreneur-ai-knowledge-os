[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Medikal Cihaz ve Ekipman Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Tıbbi cihaz** | Medical device | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 23.228 |
| 2 | **Solunum cihazı** | Ventilator | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Infusion pump** | Infusion pump | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 2.539 |
| 4 | **Defibrilasyon** | Defibrillation | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 18.987 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Medikal Cihaz ve Ekipman Mühendisliği"])
    B --> K1["Tıbbi cihaz"]
    K1 -.-> K1_1("Cihaz")
    K1 -.-> K1_2("Tıbbi yazılım")
    B --> K2["Solunum cihazı"]
    K2 -.-> K2_1("Tıbbi cihaz")
    K2 -.-> K2_2("Oksijen")
    B --> K3["Infusion pump"]
    K3 -.-> K3_1("Medication")
    K3 -.-> K3_2("Nutrient")
    B --> K4["Defibrilasyon"]
    K4 -.-> K4_1("Ventriküler fibrilasyon")
    K4 -.-> K4_2("Ventriküler taşikardi")
```

---

## 1. Tıbbi cihaz

![Tıbbi cihaz](../../assets/lessons/medical_device.webp)

Tıbbi cihaz, üreticisi tarafından özellikle teşhis veya terapötik amaçlı kullanılmak üzere tasarlanan ve doğru uygulanması için gerekli olan tıbbi yazılım da dahil olmak üzere, tek başına veya kombinasyon halinde kullanılan herhangi bir cihaz, alet, implant, tıbbi yazılım, materyal veya başka bir üründür. Farklı tıp dallarında tıbbi aletler kimyasal madde ve ilaçlar ile hastalarda tanı, ilk yardım, anamnez, fizik muayene, tedavi, aşılama, cerrahi, tıbbi test, tıbbi görüntüleme, tıbbi prosedürler yapılmasında uygulanır. Tıbbi cihazlar hastane, ambulans, açık alanda kullanılabilir.

2006 yılı itibari ile dünya tıbbî cihaz pazarı 209 milyar dolardır.

**Maddenin ana başlıkları:** Tıbbi cihaz ve aletler

**Komşu kavramlar:**

- [Cihaz](https://tr.wikipedia.org/wiki/Cihaz) — Cihaz ya da aygıt şu anlamlara gelebilir:
- [Tıbbi yazılım](https://tr.wikipedia.org/wiki/T%C4%B1bbi_yaz%C4%B1l%C4%B1m) — Tıbbi yazılım; hastalıkların teşhisi, tedavisi, takibi ve sağlık verilerinin yönetimi amacıyla tasarlanan program ve dijital sistemlerdir.
- [Alet](https://tr.wikipedia.org/wiki/Alet) — Alet, belirli bir işi yapmak için özel olarak üretilmiş, iş sürecinde kullanılan ancak tüketilmeyen nesnedir.
- [Materyal](https://tr.wikipedia.org/wiki/Materyal) — Malzeme, kullanılabilir cisimler yapmak amacı ile doğal veya yapay olarak kullanılan her türlü maddelere "malzeme" denir.
- [Tıp dalları](https://tr.wikipedia.org/wiki/T%C4%B1p_dallar%C4%B1) — Tıp, Türkiye'de üç ana akademik bölüm altında gruplandırılmıştır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/T%C4%B1bbi_cihaz) · CC BY-SA 4.0 — Görsel: Welleschik · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mundspatel.jpg)*

---

## 2. Solunum cihazı

![Solunum cihazı](../../assets/lessons/medical_ventilator.webp)

Solunum cihazı veya ventilatör, tıbbi cihaz türüdür. Bu cihazla gaz karışımı (oksijen ve sıkıştırılmış, kurutulmuş hava) kanı oksijenle doyurmak ve karbondioksiti akciğerlerden çıkarmak için akciğerlere zorla verilir. Modern ventilatörler bilgisayarlı mikroişlemci kontrollü makinelerdir ancak hastalar aynı zamanda elle çalıştırılan valf maskesi ile de havalandırılabilir.

**Komşu kavramlar:**

- [Tıbbi cihaz](https://tr.wikipedia.org/wiki/T%C4%B1bbi_cihaz) — Tıbbi cihaz, üreticisi tarafından özellikle teşhis veya terapötik amaçlı kullanılmak üzere tasarlanan ve doğru uygulanması için gerekli olan tıbbi yazılım da dahil olmak üzere, tek başına veya kombinasyon halinde…
- [Oksijen](https://tr.wikipedia.org/wiki/Oksijen) — Oksijen atom numarası 8 olan ve O harfi ile simgelenen kimyasal elementtir.
- [Kan](https://tr.wikipedia.org/wiki/Kan) — Kan, atardamar, toplardamar ve kılcal damarlardan oluşan damar ağının içinde dolaşan; akıcı plazma ve hücrelerden (alyuvar, akyuvar ve kan pulcukları) meydana gelmiş kırmızı renkli hayati sıvıdır.
- [Karbondioksit](https://tr.wikipedia.org/wiki/Karbondioksit) — Karbon dioksit, kovalent bağlı bir karbon ve iki oksijen atomundan oluşan moleküle sahip, normal koşullarda gaz hâlinde bulunan bileşiğin adıdır.
- [Akciğer](https://tr.wikipedia.org/wiki/Akci%C4%9Fer) — Hava soluyan omurgalılardaki temel solunum organıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Solunum_cihaz%C4%B1) · CC BY-SA 4.0 — Görsel: BreathDriver · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hamilton_C6.jpg)*

---

## 3. Infusion pump

![Infusion pump](../../assets/lessons/infusion_pump.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

An infusion pump infuses fluids, medication or nutrients into a patient's circulatory system. It is generally used intravenously, although subcutaneous, arterial and epidural infusions are occasionally used.

Infusion pumps can administer fluids in ways that would be impractically expensive or unreliable if performed manually by nursing staff. For example, they can administer as little as 0.1 mL per hour injections (too small for a drip), injections every minute, injections with repeated boluses requested by the patient, up to maximum number per hour (e.g. in patient-controlled analgesia), or fluids whose volumes vary by the time of day.

Because they can also produce quite high but controlled pressures, they can inject controlled amounts of fluids subcutaneously (beneath the skin), or epidurally (just within the surface of the central nervous system – a very popular local spinal anesthesia for childbirth).

### 🔎 Types of infusion

The user interface of pumps usually requests details on the type of infusion from the technician or nurse that sets them up:

Continuous infusion usually consists of small pulses of infusion, usually between 500 nanoliters and 10 milliliters, depending on the pump's design, with the rate of these pulses depending on the programmed infusion speed.

Intermittent infusion has a "high" infusion rate, alternating with a low programmable infusion rate to keep the cannula open. The timings are programmable. This mode is often used to administer antibiotics, or other drugs that can irritate a blood vessel.

To get the entire dose of antibiotics into the patient, the "volume to be infused" or VTBI must be programmed for at least 30 CCs more than is in the medication bag; failure to do so can potentially result in up to half of the antibiotic being left in the IV tubing.

### 🔎 Types of pump

There are two basic classes of pumps. Large volume pumps can pump fluid replacement such as saline solution, medications such as antibiotics or nutrient solutions large enough to feed a patient. Small-volume pumps infuse hormones, such as insulin, or other medicines, such as opiates.

Within these classes, some pumps are designed to be portable, others are designed to be used in a hospital, and there are special systems for charity and battlefield use.

Large-volume pumps usually use some form of peristaltic pump. Classically, they use computer-controlled rollers compressing a silicone-rubber tube through which the medicine flows. Another common form is a set of fingers that press on the tube in sequence.

Small-volume pumps usually use a computer-controlled motor turning a screw that pushes the plunger on a syringe.

**Maddenin ana başlıkları:** Types of infusion · Types of pump · Safety features available on some pumps · Safety issues

**Komşu kavramlar:**

- [Medication](https://en.wikipedia.org/wiki/Medication) — Medication (also called medicament, medicine, pharmaceutical drug, medicinal product, medicinal drug, or simply drug) is a drug used to diagnose, cure, treat, or prevent disease.
- [Nutrient](https://en.wikipedia.org/wiki/Nutrient) — A nutrient is a substance used by an organism to survive, grow and reproduce.
- [Patient](https://en.wikipedia.org/wiki/Patient) — A patient is any recipient of health care services that are performed by healthcare professionals.
- [Circulatory system](https://en.wikipedia.org/wiki/Circulatory_system) — In vertebrates, the circulatory system is a system of organs that includes the heart, the vascular network (i.e., all blood vessels), and blood which is circulated throughout the body.
- [Intravenous](https://en.wikipedia.org/wiki/Intravenous) — Intravenous therapy (abbreviated as IV therapy) is a medical process that administers fluids, medications and nutrients directly into a person's vein.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Infusion_pump) · CC BY-SA 4.0 — Görsel: Pflegewiki-User Würfel · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Infusionspumpe.JPG)*

---

## 4. Defibrilasyon

![Defibrilasyon](../../assets/lessons/defibrillation.webp)

Defibrilasyon ventriküler fibrilasyon (VF) ve nabızsız ventriküler taşikardi (nVT) gibi kardiyak disritmilerin, tedavisinde kullanılan bir tedavi yöntemidir.

Defibrilasyon defibrilatör denilen bir cihazla kalbe terapötik dozlarda elektrik enerjisi verilmesi ile sağlanır. Bu işlem kritik bir kalp kası kitlesini depolarize eder ve disritmiyi sonlandırarak sinoatrial düğümden çıkan normal sinüs ritmine dönüşü sağlar.

Defibrilasyon eksternal, internal (ameliyat sırasında) veya implant tipte defibralatörler ile yapılabilir. Eksternal defibrilatörlerin ritm analizi ve dozlamayı otomatik olarak analiz eden ve uygulayan tipleri bulunmaktadır.

**Komşu kavramlar:**

- [Ventriküler fibrilasyon](https://tr.wikipedia.org/wiki/Ventrik%C3%BCler_fibrilasyon) — Ventriküler fibrilasyon (VF), kalbin ventriküllerinin sağlıklı atım yapamayıp bunun yerine titreştiği anormal bir kalp ritmidir.
- [Ventriküler taşikardi](https://tr.wikipedia.org/wiki/Ventrik%C3%BCler_ta%C5%9Fikardi) — Ventriküler taşikardi (VT), kalp karıncıklarında anormal elektrik sinyallerine bağlı olarak atış hızının normalden fazla artmasına bağlı kardiyovasküler bir bozukluktur.
- [Kalp kası](https://tr.wikipedia.org/wiki/Kalp_kas%C4%B1) — Kalp kası (miyokardiyum da denir) omurgalılar'ın üç tip kas dokusundan biridir; diğer ikisi iskelet kası ve düz kas'tır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Defibrilasyon) · CC BY-SA 4.0 — Görsel: PhilippN · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Defibrillation_Electrode_Position.jpg)*

---

## 📝 Çalışma Soruları

1. **Tıbbi cihaz** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Tıbbi cihaz** maddesinin «Tıbbi cihaz ve aletler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Tıbbi cihaz** ile **Cihaz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Solunum cihazı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Solunum cihazı** ile **Tıbbi cihaz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Infusion pump** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Infusion pump** maddesinin «Types of infusion» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Infusion pump** ile **Medication** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Defibrilasyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Defibrilasyon** ile **Ventriküler fibrilasyon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Tıbbi cihaz**, **Solunum cihazı**, **Infusion pump**, **Defibrilasyon** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Medikal Cihaz ve Ekipman Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Medikal Cihaz ve Ekipman Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Medikal Cihaz ve Ekipman Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Medikal Cihaz ve Ekipman Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Medikal Cihaz ve Ekipman Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Medikal Cihaz ve Ekipman Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Medikal Cihaz ve Ekipman Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
