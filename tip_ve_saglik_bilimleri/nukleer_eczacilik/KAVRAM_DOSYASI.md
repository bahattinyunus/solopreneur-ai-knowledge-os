[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Nükleer Eczacılık — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Nuclear pharmacy** | Nuclear pharmacy | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 944 |
| 2 | **Pozitron emisyon tomografisi** | Positron emission tomography | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 134.443 |
| 3 | **Technetium-99m** | Technetium-99m | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 7.250 |
| 4 | **Radyofarmasötik** | Radiopharmaceutical | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Nükleer Eczacılık"])
    B --> K1["Nuclear pharmacy"]
    K1 -.-> K1_1("Radioactive")
    K1 -.-> K1_2("Nuclear medicine")
    B --> K2["Pozitron emisyon tomografisi"]
    K2 -.-> K2_1("Pozitron")
    K2 -.-> K2_2("Tomografi")
    B --> K3["Technetium-99m"]
    K3 -.-> K3_1("Technetium")
    K3 -.-> K3_2("Technetium-99")
    B --> K4["Radyofarmasötik"]
    K4 -.-> K4_1("Teşhis")
    K4 -.-> K4_2("Tedavi")
```

---

## 1. Nuclear pharmacy

![Nuclear pharmacy](../../assets/lessons/nuclear_pharmacy.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Nuclear pharmacy, also known as radiopharmacy, involves preparation of radioactive materials for patient administration that will be used to diagnose and treat specific diseases in nuclear medicine. It generally involves the practice of combining a radionuclide tracer with a pharmaceutical component that determines the biological localization in the patient. Radiopharmaceuticals compounded in hospitals are generally not designed to have a therapeutic effect themselves, but there is a risk to staff from radiation exposure and to patients from possible contamination in production. Due to these intersecting risks, nuclear pharmacy is a heavily regulated field. The majority of diagnostic nuclear medicine investigations are performed using technetium-99m.

### 🔎 History

The concept of nuclear pharmacy was first described in 1960 by Captain William H. Briner while at the National Institutes of Health (NIH) in Bethesda, Maryland. Along with Mr. Briner, John E. Christian, who was a professor in the School of Pharmacy at Purdue University, had written articles and contributed in other ways to set the stage of nuclear pharmacy. William Briner started the NIH Radiopharmacy in 1958. John Christian and William Briner were both active on key national committees responsible for the development, regulation and utilization of radiopharmaceuticals. A technetium-99m generator was commercially available, followed by the availability of a number of Tc-99m based radiopharmaceuticals.

In the United States nuclear pharmacy was the first pharmacy specialty established in 1978 by the Board of Pharmacy Specialties.

### 🔎 Operation

A few basic steps are typically involved in technetium-based preparations. First the active technetium is obtained from a radionuclide generator on site, which is then added to a non-radioactive kit containing the pharmaceutical component. Further steps may be required, depending on the materials in question, to ensure full binding of the two components. These procedures are usually carried out in a clean room or isolator to provide radiation shielding and sterile conditions.

For positron emission tomography (PET), fludeoxyglucose (18F) is the most common radiopharmaceutical, with the radioactive component usually obtained from a cyclotron. The short half-life of Fluorine-18 and many other PET isotopes necessitates rapid production. PET radiopharmaceuticals are now often produced by automated computer-controlled systems to reduce complexity and radiation doses to staff.

**Maddenin ana başlıkları:** History · Operation · Training and regulation

**Komşu kavramlar:**

- [Radioactive](https://en.wikipedia.org/wiki/Radioactive) — Radioactive decay (also known as nuclear decay, radioactivity, radioactive disintegration, or nuclear disintegration) is the process by which an unstable atomic nucleus loses energy by radiation.
- [Nuclear medicine](https://en.wikipedia.org/wiki/Nuclear_medicine) — Nuclear medicine (nuclear radiology) is a medical specialty involving the application of radioactive substances in the diagnosis and treatment of disease.
- [Radionuclide](https://en.wikipedia.org/wiki/Radionuclide) — A radionuclide (radioactive nuclide, radioisotope, radioactive isotope, or unstable isotope) is a nuclide that is unstable and known to undergo radioactive decay into a different nuclide, which may be another…
- [Radiopharmaceutical](https://en.wikipedia.org/wiki/Radiopharmaceutical) — Radiopharmaceuticals, or medicinal radiocompounds, are a group of pharmaceutical drugs containing radioactive isotopes.
- [Radiation exposure](https://en.wikipedia.org/wiki/Radiation_exposure) — Radiation exposure is a measure of the ionization of air due to ionizing radiation from photons.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Nuclear_pharmacy) · CC BY-SA 4.0 — Görsel: Sahehco · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radiopharmaceutical.jpg)*

---

## 2. Pozitron emisyon tomografisi

![Pozitron emisyon tomografisi](../../assets/lessons/positron_emission_tomography.webp)

Pozitron emisyon tomografisi (İngilizce: positron emission tomography, kısaca PET) adı verilen ve damar yolu ile enjekte edilen metabolik radyoaktif ajanların biriktiği normal veya patolojik dokuları görüntüleyen bir sintigrafi ve tomografi tekniği. Genel anlamda metabolik veya fonksiyonel görüntüleme için kullanılır.

Pet organ ve dokularda ortaya çıkan fonksiyonel değişikleri gösteren etkinliği kanıtlanmış bir nükleer tıp görüntüleme tekniğidir. Bir şeker türevi olan ve pozitron ışıması yapan flor-18 ile işaretlenmiş fdg molekülü damar yoluyla enjekte edilerek hastaya uygulanır.

Yöntem, pozitronların elektronlarla yok edilmesiyle üretilen bir çift gama ışınının kaydedilmesine dayanmaktadır. Pozitronlar, çalışmadan önce vücuda giren bir radyofarmasötiğin parçası olan bir radyonüklidin pozitron beta bozunması ile üretilir.

Bir maddedeki (özellikle bir organizmanın dokusundaki) sabit bir pozitronun ortamın elektronlarından biri tarafından yok edilmesi, düz bir çizgi boyunca zıt yönlerde yayılan, aynı enerjiye sahip iki gama kuantumu yaratır. İncelenen nesnenin etrafına yerleştirilmiş geniş bir dedektör seti ve bunlardan gelen sinyallerin bilgisayar tarafından işlenmesi, taranan nesnedeki radyonüklid dağılımının üç boyutlu yeniden yapılandırılmasını sağlar. PET tomografisi neredeyse her zaman bilgisayarlı tomografi veya manyetik rezonans görüntüleme tarayıcısıyla birleştirilir.

Alternatif tıbbi görüntüleme yöntemleri arasında tek foton emisyonlu bilgisayarlı tomografi (SPECT), Bilgisayarlı Tomografi (BT), manyetik rezonans görüntüleme (MRI) ve fonksiyonel manyetik rezonans görüntüleme (fMRI) ve ultrason yer alır. SPECT, PET'e benzer bir görüntüleme tekniğidir.

### 🔎 Kullanımlar

PET, hem tıbbi hem de araştırma aracı olarak klinik ortamlarda kullanılır. Klinik onkoloji alanında tümörlerin görüntülenmesi ve metastazların araştırılmasında yaygın olarak kullanılır. Ayrıca çeşitli demans türlerine neden olan beyin hastalıklarının klinik teşhisinde de önemlidir.

PET, hayvanlar üzerinde yapılan özel klinik çalışmalarda da kullanılır. Aynı denekler üzerinde zamanla tekrarlanan araştırmalar yapılmasına olanak tanıyarak, deneklerin kendi kontrol grupları gibi hareket etmelerini sağlar ve bir çalışmada gereken hayvan sayısını önemli ölçüde azaltır. Bu yaklaşım, daha az örneklem büyüklüğü ile çalışmayı mümkün kılar ve sonuçların istatistiksel kalitesini artırır.

PET, biyokimyasal süreçleri ve bazı proteinlerin ifadesini tespit edebildiği için, herhangi bir anatomik değişiklik görünmeden önce moleküler düzeyde bilgi sağlayabilir.

**Maddenin ana başlıkları:** Kullanımlar · Pozitron emisyon tomografisi terimleri

**Komşu kavramlar:**

- [Pozitron](https://tr.wikipedia.org/wiki/Pozitron) — Pozitron, elektronun karşı parçacığı olan artı yüklü leptondur.
- [Tomografi](https://tr.wikipedia.org/wiki/Tomografi) — Tomografi, radyolojik teşhis yöntemidir. 1915 yılında Fransız hekim ve fizikçi André Bocage tarafından icat edilmiştir.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Sintigrafi](https://tr.wikipedia.org/wiki/Sintigrafi) — Sintigrafi veya gamma taraması, nükleer tıpta kullanılan bir diyagnostik testtir.
- [Nükleer tıp](https://tr.wikipedia.org/wiki/N%C3%BCkleer_t%C4%B1p) — Nükleer tıp, canlılara verilen ışın etkin (radyoaktif) maddelerin yaydıkları ışınların özel yöntemler veya aygıtlarla dışarıdan sayımı (parıltı sayımı) ya da görüntü olarak izlenmesi ya da tanımlanması ile tanı…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Pozitron_emisyon_tomografisi) · CC BY-SA 4.0 — Görsel: Spacecoastcreative · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Positron_emission_tomography.png)*

---

## 3. Technetium-99m

![Technetium-99m](../../assets/lessons/technetium_99m.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Technetium-99m (99mTc) is a metastable nuclear isomer of technetium-99 (itself an isotope of technetium), symbolized as 99mTc, that is used in tens of millions of medical diagnostic procedures annually, making it the most commonly used medical radioisotope in the world.

Technetium-99m is used as a radioactive tracer and can be detected in the body by medical equipment (gamma cameras). It is well suited to the role, because it emits readily detectable gamma rays with a photon energy of 140.5 keV (within the range emitted by conventional X-ray diagnostic equipment) and its half-life is 6.0066 hours (meaning 93.7% of it decays to 99Tc in 24 hours). The relatively short physical half-life of the isotope and its biological half-life of 1 day (in terms of human activity and metabolism) allows for scanning procedures which collect data rapidly but keep total patient radiation exposure low. The same characteristics make the isotope unsuitable for therapeutic use because Technetium-99m emits penetrating gamma rays and decays quickly, so it cannot deliver a strong, localized dose to destroy diseased tissue.

Technetium-99m was discovered as a product of cyclotron bombardment of molybdenum. This procedure produced molybdenum-99, a radionuclide with a longer half-life (2.75 days), which decays to 99mTc. This longer decay time allows for 99Mo to be shipped to medical facilities, where 99mTc is extracted from the sample as it is produced. In turn, the 99Mo is usually created by fission of highly enriched uranium in a small number of research and material testing nuclear reactors in several countries.

### 🔎 History

In 1938, Emilio Segrè and Glenn T. Seaborg isolated for the first time the metastable isotope technetium-99m, after bombarding natural molybdenum with 8 MeV deuterons in the 37-inch (940 mm) cyclotron of Ernest Orlando Lawrence's Radiation laboratory. In 1970 Seaborg explained that:

we discovered an isotope of great scientific interest, because it decayed by means of an isomeric transition with emission of a line spectrum of electrons coming from an almost completely internally converted gamma ray transition. [actually, only 12% of the decays are by internal conversion] (...) This was a form of radioactive decay which had never been observed before this time.

### 🔎 Nuclear properties

Technetium-99m is a metastable nuclear isomer, as indicated by the "m" after its mass number 99. This means it is a nuclide in an excited (metastable) state that lasts much longer than is typical. The nucleus will eventually relax (i.e., de-excite) to its ground state through the emission of gamma rays or internal conversion electrons. These decays do not change the number of protons or neutrons, but only give them a lower-energy 'arrangement', which here is the ground state.

The excitation energy above the ground state is 142.7 keV, but 99% of the time, it relaxes first to a slightly lower state (140.5 keV) by internal conversion (and the rate of this transition determines the uncertainty in half-life), which decays at once.

These gammas are the radiations that are picked up by a gamma camera when 99mTc is used as a radioactive tracer for medical imaging.

**Maddenin ana başlıkları:** History · Nuclear properties · Production · Medical uses

**Komşu kavramlar:**

- [Technetium](https://en.wikipedia.org/wiki/Technetium) — Technetium is a generally synthetic chemical element; it has symbol Tc and atomic number 43. It is the lightest element whose isotopes are all radioactive.
- [Technetium-99](https://en.wikipedia.org/wiki/Technetium-99) — Technetium-99 (99Tc) is an isotope of technetium that decays with a half-life of 211,000 years to stable ruthenium-99, emitting beta particles, but effectively no gamma rays.
- [Metastable](https://en.wikipedia.org/wiki/Metastable) — In chemistry and physics, metastability is an intermediate energetic state within a dynamical system other than the system's state of least energy.
- [Nuclear isomer](https://en.wikipedia.org/wiki/Nuclear_isomer) — A nuclear isomer is a metastable state of an atomic nucleus in which one or more nucleons (protons or neutrons) occupy excited state levels (higher energy levels). "Metastable" describes nuclei whose excited states…
- [Isotope](https://en.wikipedia.org/wiki/Isotope) — Isotopes are distinct nuclear species (or nuclides) of the same chemical element.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Technetium-99m) · CC BY-SA 4.0 — Görsel: Brookhaven National Laboratory. · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:First_technetium-99m_generator_-_1958.jpg)*

---

## 4. Radyofarmasötik

![Radyofarmasötik](../../assets/lessons/radiopharmaceutical.webp)

Radyofarmasötikler, radyoaktif izotoplar içeren bir ilaç grubudur. Teşhis ve tedavi ajanı olarak kullanılabilirler. Radyofarmasötikler, dış elektromanyetizmayı veya ultrasonu emen veya değiştiren kontrast maddeden farklı olarak radyasyonu kendileri yayarlar. Radyofarmakoloji, bu ajanlar üzerine uzmanlaşmış bir farmakoloji dalıdır.

Bu bileşiklerin ana grubu, vücut dokularındaki fonksiyon kaybını teşhis etmek için kullanılan radyoizleyicilerdir. Tüm tıbbi izotoplar radyoaktif olmasa da, radyofarmasötikler bu tür ilaçların en eski ve en yaygın olanlarıdır.

Diğer farmasötik ilaçlarda olduğu gibi, çeşitli standartlar bir arada bulunmasına rağmen, radyofarmasötikler için de ilaç terminolojisinde bir standardizasyon mevcuttur. Bu ajanlar için INN, Amerikan Farmakopesi (USP) adları ve IUPAC adları, önemsiz biçim farklılıkları dışında genellikle benzerdir.

### 🔎 İlaç isimlendirme

Diğer farmasötik ilaçlarda olduğu gibi, çeşitli standartlar bir arada bulunmasına rağmen, radyofarmasötikler için de ilaç terminolojisinde bir standardizasyon mevcuttur. Bu ajanlar için INN, Amerikan Farmakopesi (USP) adları ve IUPAC adları, önemsiz biçim farklılıkları dışında genellikle benzerdir.

**Maddenin ana başlıkları:** İlaç isimlendirme

**Komşu kavramlar:**

- [Teşhis](https://tr.wikipedia.org/wiki/Te%C5%9Fhis) — Tanı, teşhis veya diyagnoz (Dx ya da DS olarak kısaltılabilir), bir kişinin sahip olduğu belirti ve semptomlara dayanarak kişinin hastalık ya da durumunun belirlenmesini içeren tıbbi işlem.
- [Tedavi](https://tr.wikipedia.org/wiki/Tedavi) — Tedavi (Sağaltım). Sağlığı bozulmuş olan bireyi sağlıklı duruma kavuşturma amacıyla yapılan tıbbi işlemler bütünüdür.
- [Elektromanyetizma](https://tr.wikipedia.org/wiki/Elektromanyetizma) — Elektromanyetizma, elektrikle yüklü parçacıklar arasındaki etkileşime neden olan fiziksel kuvvet'tir.
- [Ultrason](https://tr.wikipedia.org/wiki/Ultrason) — Ultrason, 20 kilohertz'den daha yüksek frekanslara sahip sestir.
- [Kontrast madde](https://tr.wikipedia.org/wiki/Kontrast_madde) — Kontrast madde, tıbbi görüntülemede vücuttaki yapıların veya sıvıların kontrastını artırmak için kullanılan maddedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Radyofarmas%C3%B6tik) · CC BY-SA 4.0 — Görsel: Sahehco · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radiopharmaceutical.jpg)*

---

## 📝 Çalışma Soruları

1. **Nuclear pharmacy** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Nuclear pharmacy** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Nuclear pharmacy** ile **Radioactive** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Pozitron emisyon tomografisi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Pozitron emisyon tomografisi** maddesinin «Kullanımlar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Pozitron emisyon tomografisi** ile **Pozitron** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Technetium-99m** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Technetium-99m** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Technetium-99m** ile **Technetium** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Radyofarmasötik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Radyofarmasötik** maddesinin «İlaç isimlendirme» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Radyofarmasötik** ile **Teşhis** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Nuclear pharmacy**, **Pozitron emisyon tomografisi**, **Technetium-99m**, **Radyofarmasötik** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Nükleer Eczacılık Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Nükleer Eczacılık: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Nükleer Eczacılık: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Nükleer Eczacılık: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Nükleer Eczacılık: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Nükleer Eczacılık: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Nükleer Eczacılık: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
