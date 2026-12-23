[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Nükleer Tıp Teknikleri — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Nükleer tıp** | Nuclear medicine | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.502.634 |
| 2 | **Gamma camera** | Gamma camera | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 5.848 |
| 3 | **Tek foton emisyonlu bilgisayarlı tomografi** | Single-photon emission computed tomography | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 18.196 |
| 4 | **PET–CT** | PET–CT | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Nükleer Tıp Teknikleri"])
    B --> K1["Nükleer tıp"]
    K1 -.-> K1_1("Canlı")
    K1 -.-> K1_2("Radyoaktif")
    B --> K2["Gamma camera"]
    K2 -.-> K2_1("Scintigraphy")
    K2 -.-> K2_2("Drug development")
    B --> K3["Tek foton emisyonlu bilgisayarlı tomografi"]
    K3 -.-> K3_1("Tomography")
    K3 -.-> K3_2("Nuclear medicine")
    B --> K4["PET–CT"]
    K4 -.-> K4_1("Positron emission tomography")
    K4 -.-> K4_2("Nuclear medicine")
```

---

## 1. Nükleer tıp

![Nükleer tıp](../../assets/lessons/nuclear_medicine.webp)

Nükleer tıp, canlılara verilen ışın etkin (radyoaktif) maddelerin yaydıkları ışınların özel yöntemler veya aygıtlarla dışarıdan sayımı (parıltı sayımı) ya da görüntü olarak izlenmesi ya da tanımlanması ile tanı konulmasını sağlayan tıp dalıdır.

Sintigrafi; eser düzeyde ışın etkin (radyoaktif) bir maddenin genellikle damardan verilmesinden sonra "Gamma kamera" denen görüntüleme aygıtıyla işlevbilimsel bir durumun (organdaki kanlanma vb. değişim) görüntülenmesi tekniği olup, kemik, kalp, beyin ve dinamik böbrek sintigrafisi gibi türleri bulunmaktadır.

Kullanılan aygıtlar, radyoaktivite sayıcıları, Gamma kamera ve PET-CT (Pozitron Emisyon Tomografisi) olarak adlandırılır.

Görüntüleme için kullanılan bileşikler, radyonüklidler ya da radyonüklidler ile birleştirilen farmasötiklerdir. Bu maddeler vücutta fizyolojik işlevsellikleri ile görüntü sağlarlar. Görüntü almak için kullanılan en basit aygıta "Gamma kamera" adı verilir. Bu cihazların daha gelişmiş türleri "SPECT" (Single Photon Emission Tomography) adını alır. En son kullanıma giren Nükleer Tıp aygıtı PET/CT ya da PET/MR'dır. Bu sistemlerde amaçlanan işlev bilimsel görüntüleme ile anatomik görüntülemenin tek bir görüntüde birleştirilmesidir.

Nükleer tıbbın sağaltımı (tedaviyi) ilgilendiren yanında vücuda ayrı yollarla verilen radyonüklidlerden yararlanılır. Burada radyasyonun sağaltıcı ya da ağrı giderici özelliklerinden yararlanılır. Tiroid urları ve hipertiroidin tedavisi buna örnek gösterilebilir.

Türkiye'de birçok üniversite hastanesinde Nükleer Tıp Anabilim Dallarında, Sağlık Bakanlığı Hastanelerinde Nükleer Tıp Bölümleri'nde ve birçok özel nükleer tıp laboratuvarında, nükleer tıp incelemeleri yapılmaktadır.

### 🔎 Türleri ile kimi kullanım alanları

Tümör'ün iyicil ya da kötücül olmasının saptanması

Alzheimer (Bunama) hastalığının erken tanısı

Epilepside (Sara, tutarık) nöbete neden olan odakların saptanması

Tıkalı olan kalp damarının, kalp kasına verdiği zararın (oksijensizlikten ötürü) saptanması

Kalp hastalığının yaygınlığının saptanması

Kalp krızi sonrası PTCS/Stent cerrahisinden hastanın ne denli yararlanacağının saptanması

10-Sentinel Akkan (Lenf) Düğümü İncelemesi

12-Böbreküstü bezi kabuk bölgesi Sintigrafisi

Ayrıca kimi tür sintigrafiler kendi alt basamaklarıda çeşitlilikler içermektedir.

Nükleer tıp küçük oranlarda ışın etkin maddelerin genellikle toplar damardan (intravenöz) uygulanışının ardından doku ile organların fiziksel ve biyokimyasal olarak bunları almasıyla oluşan görüntüleri inceleyen tıp dalı.

Nükleer Tıp, biyolojik maddelerin X ve gama ışınına geçirgen olması ilkesine göre çalışır.

### 🔎 Radyonükleid jeneratörler (üreteçler)

Üreteç sisteminin temel ilkesi; fiziksel ya da kimyasal bir yöntemle daha uzun yarı ömrü bulunan ana radyonüklidden daha kısa yarı ömürlü bir yavru radyonüklid elde etmektir.

Nükleer Tıp merkezlerinde en çok Mo99-Tc99m jeneratörü kullanılmaktadır. Jeneratör içerisinde Mo99 bulunmaktadır. Mo99 bozunmaya uğrayarak Tc99m oluşturur. Üretecin içerisinden serum fizyolojik geçirilerek Tc99m perteknetat'ın molibdenden ayrılması sağlanır. Bu olaya sağım (elution) denir. Bir sağımdan sonra jeneratördeki molibdenden yeniden Tc oluşur. Bu da ikinci bir sağımda üreteçten dışarıya alınır.

Uygun fiziksel ve etkili yarı ömürFiziksel yarı ömür: Bir radyonüklidin başlangıçtaki atom sayısının ya da etkinlik düzeyinin % 50'sine inmesi için geçen süredir.Biyolojik yarı-ömür: bir maddenin yarısının olağan atılma yollarıyla vücuttan atılması için geçen süredir (Tb).

**Maddenin ana başlıkları:** Türleri ile kimi kullanım alanları · Radyonükleid jeneratörler (üreteçler) · Ek bilgiler · Onkolojide kullanımı · Endokrinde kullanım · Nefroürolojide (böbrek ile boşaltım yollarında) kullanımı · Kardiyolojide kullanımı

**Komşu kavramlar:**

- [Canlı](https://tr.wikipedia.org/wiki/Canl%C4%B1) — Canlı ya da organizma, biyoloji ve ekolojide, yaşam fonksiyonlarını sürdürebilen, çevresine mümkün olduğunca uyum sağlayarak varlığını devam ettiren, basit yapı moleküllerinden ya da karmaşık organ sistemlerinden…
- [Radyoaktif](https://tr.wikipedia.org/wiki/Radyoaktif) — Radyoaktivite, radyoaktiflik, ışınetkinlik veya nükleer bozunma; atom çekirdeğinin, daha küçük çekirdekler veya elektromanyetik ışımalar yayarak kendiliğinden parçalanmasıdır.
- [Radyoaktivite](https://tr.wikipedia.org/wiki/Radyoaktivite) — Radyoaktivite, radyoaktiflik, ışınetkinlik veya nükleer bozunma; atom çekirdeğinin, daha küçük çekirdekler veya elektromanyetik ışımalar yayarak kendiliğinden parçalanmasıdır.
- [Pozitron Emisyon Tomografisi](https://tr.wikipedia.org/wiki/Pozitron_Emisyon_Tomografisi) — Pozitron emisyon tomografisi (İngilizce: positron emission tomography, kısaca PET) adı verilen ve damar yolu ile enjekte edilen metabolik radyoaktif ajanların biriktiği normal veya patolojik dokuları görüntüleyen bir…
- [Radyonüklid](https://tr.wikipedia.org/wiki/Radyon%C3%BCklid) — En basit çekirdek olan hidrojen çekirdeği hariç bütün çekirdeklerde nötron ve proton bulunur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/N%C3%BCkleer_t%C4%B1p) · CC BY-SA 4.0 — Görsel: Mco44 · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Viewer_medecine_nucleaire_keosys.JPG)*

---

## 2. Gamma camera

![Gamma camera](../../assets/lessons/gamma_camera.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A gamma camera (γ-camera), also called a scintillation camera or Anger camera, is a device used to image gamma radiation emitting radioisotopes, a technique known as scintigraphy. The applications of scintigraphy include early drug development and nuclear medical imaging to view and analyse images of the human body or the distribution of medically injected, inhaled, or ingested radionuclides emitting gamma rays.

Scintigraphy ("scint") is the use of gamma cameras to capture emitted radiation from internal radioisotopes to create two-dimensional images.

SPECT (single photon emission computed tomography) imaging, as used in nuclear cardiac stress testing, is performed using gamma cameras. Usually one, two or three detectors or heads, are slowly rotated around the patient.

A gamma camera consists of one or more flat crystal planes (or detectors) optically coupled to an array of photomultiplier tubes in an assembly known as a "head", mounted on a gantry. The gantry is connected to a computer system that both controls the operation of the camera and acquires and stores images. The construction of a gamma camera is sometimes known as a compartmental radiation construction.

The system accumulates events, or counts, of gamma photons that are absorbed by the crystal in the camera. Usually a large flat crystal of sodium iodide with thallium doping NaI(Tl) in a light-sealed housing is used. The highly efficient capture method of this combination for detecting gamma rays was discovered in 1944 by Sir Samuel Curran whilst he was working on the Manhattan Project at the University of California at Berkeley. Nobel Prize–winning physicist Robert Hofstadter also worked on the technique in 1948.

### 🔎 Imaging techniques

Scintigraphy ("scint") is the use of gamma cameras to capture emitted radiation from internal radioisotopes to create two-dimensional images.

SPECT (single photon emission computed tomography) imaging, as used in nuclear cardiac stress testing, is performed using gamma cameras. Usually one, two or three detectors or heads, are slowly rotated around the patient.

### 🔎 Construction

A gamma camera consists of one or more flat crystal planes (or detectors) optically coupled to an array of photomultiplier tubes in an assembly known as a "head", mounted on a gantry. The gantry is connected to a computer system that both controls the operation of the camera and acquires and stores images. The construction of a gamma camera is sometimes known as a compartmental radiation construction.

The system accumulates events, or counts, of gamma photons that are absorbed by the crystal in the camera. Usually a large flat crystal of sodium iodide with thallium doping NaI(Tl) in a light-sealed housing is used. The highly efficient capture method of this combination for detecting gamma rays was discovered in 1944 by Sir Samuel Curran whilst he was working on the Manhattan Project at the University of California at Berkeley.

**Maddenin ana başlıkları:** Imaging techniques · Construction · Signal processing · Spatial resolution

**Komşu kavramlar:**

- [Scintigraphy](https://en.wikipedia.org/wiki/Scintigraphy) — Scintigraphy (from Latin scintilla, "spark"), previously also known as scintillography, also known as a gamma scan, is a diagnostic test in nuclear medicine, in which a radiopharmaceutical (a radioisotope attached to a…
- [Drug development](https://en.wikipedia.org/wiki/Drug_development) — Drug development is the process of bringing a new pharmaceutical drug to the market once a lead compound has been identified through the process of drug discovery.
- [Radionuclides](https://en.wikipedia.org/wiki/Radionuclides) — A radionuclide (radioactive nuclide, radioisotope, radioactive isotope, or unstable isotope) is a nuclide that is unstable and known to undergo radioactive decay into a different nuclide, which may be another…
- [Gamma ray](https://en.wikipedia.org/wiki/Gamma_ray) — A gamma ray, also known as gamma radiation (symbol γ), is a penetrating form of electromagnetic radiation arising from high-energy interactions like the radioactive decay of atomic nuclei or astronomical events like…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Gamma_camera) · CC BY-SA 4.0 — Görsel: Mco44 (talk) · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lung_scintigraphy_keosys.JPG)*

---

## 3. Tek foton emisyonlu bilgisayarlı tomografi

![Tek foton emisyonlu bilgisayarlı tomografi](../../assets/lessons/single_photon_emission_computed_tomography.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Single-photon emission computed tomography (SPECT, or less commonly, SPET) is a nuclear medicine tomographic imaging technique using gamma rays. It is very similar to conventional nuclear medicine planar imaging using a gamma camera (that is, scintigraphy), but is able to provide true 3D information. This information is typically presented as cross-sectional slices through the patient, but can be freely reformatted or manipulated as required.

The technique needs delivery of a gamma-emitting radioisotope (a radionuclide) into the patient, normally through injection into the bloodstream. On occasion, the radioisotope is a simple soluble dissolved ion, such as an isotope of gallium(III). Usually, however, a marker radioisotope is attached to a specific ligand to create a radioligand, whose properties bind it to certain types of tissues. This marriage allows the combination of ligand and radiopharmaceutical to be carried and bound to a place of interest in the body, where the ligand concentration is seen by a gamma camera.

### 🔎 Principles

SPECT and other nuclear medicine imaging technologies differ from radiography by imaging the amount of biological activity rather than the structure of the body. This is measured by detecting photon emissions from decaying radionuclides and then reconstructed into a 3D image. These radionucleotides are bonded to carrier molecules that localize the function of interest.

SPECT imaging is performed by using a gamma camera to acquire multiple 2D images (also called projections), from multiple angles. A computer is then used to apply a tomographic reconstruction algorithm to the multiple projections, yielding a 3D data set. This data set may then be manipulated to show thin slices along any chosen axis of the body, similar to those obtained from other tomographic techniques, such as magnetic resonance imaging (MRI), X-ray computed tomography (X-ray CT), and positron emission tomography (PET).

### 🔎 Application

SPECT can be used to complement any gamma imaging study, where a true 3D representation can be helpful, such as tumor imaging, infection (leukocyte) imaging, thyroid imaging or bone scintigraphy.

Because SPECT permits accurate localization in 3D space, it can be used to provide information about localized function in internal organs, such as functional cardiac or brain imaging.

Myocardial perfusion imaging (MPI) is a form of functional cardiac imaging, used for the diagnosis of ischemic heart disease. The underlying principle is that under conditions of stress, diseased myocardium receives less blood flow than normal myocardium. MPI is one of several types of cardiac stress test.

A cardiac specific radiopharmaceutical is administered, e.g., 99mTc-tetrofosmin (Myoview, GE healthcare), 99mTc-sestamibi (Cardiolite, Bristol-Myers Squibb) or Thallium-201 chloride.

**Maddenin ana başlıkları:** Principles · Application · Reconstruction · Typical SPECT acquisition protocols · SPECT/CT · Quality control

**Komşu kavramlar:**

- [Tomography](https://en.wikipedia.org/wiki/Tomography) — Tomography is imaging by sections or sectioning that uses any kind of penetrating wave.
- [Nuclear medicine](https://en.wikipedia.org/wiki/Nuclear_medicine) — Nuclear medicine (nuclear radiology) is a medical specialty involving the application of radioactive substances in the diagnosis and treatment of disease.
- [Gamma ray](https://en.wikipedia.org/wiki/Gamma_ray) — A gamma ray, also known as gamma radiation (symbol γ), is a penetrating form of electromagnetic radiation arising from high-energy interactions like the radioactive decay of atomic nuclei or astronomical events like…
- [Gamma camera](https://en.wikipedia.org/wiki/Gamma_camera) — A gamma camera (γ-camera), also called a scintillation camera or Anger camera, is a device used to image gamma radiation emitting radioisotopes, a technique known as scintigraphy.
- [Scintigraphy](https://en.wikipedia.org/wiki/Scintigraphy) — Scintigraphy (from Latin scintilla, "spark"), previously also known as scintillography, also known as a gamma scan, is a diagnostic test in nuclear medicine, in which a radiopharmaceutical (a radioisotope attached to a…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Single-photon_emission_computed_tomography) · CC BY-SA 4.0 — Görsel: Ytrottier · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SPECT_CT.JPG)*

---

## 4. PET–CT

![PET–CT](../../assets/lessons/pet_ct.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Positron emission tomography–computed tomography (better known as PET–CT or PET/CT) is a nuclear medicine technique which combines, in a single gantry, a positron emission tomography (PET) and a computed tomography (CT) scanner, to acquire sequential images from both devices in the same session. The combination of image data are then integrated into a single superposed (co-registered) image that aligns anatomical structures from both imaging modalities into one. Thus, functional imaging obtained by PET, which depicts the spatial distribution of metabolic or biochemical activity in the body can be more precisely aligned or correlated with anatomic imaging obtained by CT scanning. Two- and three-dimensional image reconstruction may be rendered as a function of a common software and control system.

PET–CT has revolutionized medical diagnosis in many fields by integrating the ability to improve quality in locating metabolically active regions to functional projection imaging such as CT. For example, many diagnostic imaging procedures in oncology, surgical planning, radiation therapy and cancer staging have been changing rapidly under the influence of PET–CT availability. Clinical sites that have been gradually substituting conventional PET devices with PET–CT systems have seen enhanced performance from the recently integrated imaging systems. The PET-CT system has the advantage of providing both functions of Positron emission tomography in three dimensions and Computed tomography in two dimensions to create high-quality, full-body diagnostic images.

### 🔎 History

The combination of PET and CT scanners was first suggested by R. Raylman in his 1991 Ph.D. thesis. The first PET–CT systems were constructed by David Townsend (at the University of Geneva) and Ronald Nutt (at CPS Innovations in Knoxville, TN) with help from colleagues. The first PET–CT prototype for clinical evaluation was funded by the NCI and installed at the University of Pittsburgh Medical Center in 1998. The first commercial system reached the market by 2001, and by 2004, over 400 systems had been installed worldwide.

In 2015, the European Association of Nuclear Medicine (EANM) published version 2.0 of its procedure guidelines of FDG PET/CT for oncological imaging of adult patients.

Over the following decade, hybrid FDG PET imaging became the method of choice for a wide variety of infectious and inflammatory disorders and was adopted into several clinical guidelines.

### 🔎 Procedure for FDG imaging

An example of how PET–CT works in the work-up of FDG metabolic mapping follows:

Before the exam, the patient fasts for at least 4 hours. They should also avoid strenuous exercise for at least 6 hours before (preferably for 24 hours).

Adequate hydration prior to the examination to ensure a low concentration of FDG in urine is very important. 1 liter of water consumed during the 2 hour period before injection is recommended.

Blood glucose is measured prior to injection, this is because elevated levels reduce tumor increases of FDG. The scan may need to be rescheduled if glucose levels exceed 11mmol/L (200mg/dL).

On the day of the exam, the patient rests lying for a minimum of 15 min, in order to quiet down muscular activity, which might be interpreted as abnormal metabolism.

**Maddenin ana başlıkları:** History · Procedure for FDG imaging

**Komşu kavramlar:**

- [Positron emission tomography](https://en.wikipedia.org/wiki/Positron_emission_tomography) — Positron emission tomography (PET) is a functional imaging technique that uses radioactive substances known as radiotracers to visualize and measure changes in metabolic processes, and in other physiological activities…
- [Nuclear medicine](https://en.wikipedia.org/wiki/Nuclear_medicine) — Nuclear medicine (nuclear radiology) is a medical specialty involving the application of radioactive substances in the diagnosis and treatment of disease.
- [Functional imaging](https://en.wikipedia.org/wiki/Functional_imaging) — Functional imaging (or physiological imaging) is a medical imaging technique of detecting or measuring changes in metabolism, blood flow, regional chemical composition, and absorption.
- [CT scan](https://en.wikipedia.org/wiki/CT_scan) — A computed tomography scan (CT scan), formerly known in a more rudimentary state as computed axial tomography scan (CAT scan), is a medical imaging technique used to obtain detailed internal images of the body.
- [Image reconstruction](https://en.wikipedia.org/wiki/Image_reconstruction) — Iterative reconstruction refers to iterative algorithms used to reconstruct 2D and 3D images in certain imaging techniques.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/PET%E2%80%93CT) · CC BY-SA 4.0 — Görsel: Mco44 · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Viewer_medecine_nucleaire_keosys.JPG)*

---

## 📝 Çalışma Soruları

1. **Nükleer tıp** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Nükleer tıp** maddesinin «Türleri ile kimi kullanım alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Nükleer tıp** ile **Canlı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Gamma camera** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Gamma camera** maddesinin «Imaging techniques» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Gamma camera** ile **Scintigraphy** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Tek foton emisyonlu bilgisayarlı tomografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Tek foton emisyonlu bilgisayarlı tomografi** maddesinin «Principles» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Tek foton emisyonlu bilgisayarlı tomografi** ile **Tomography** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **PET–CT** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **PET–CT** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **PET–CT** ile **Positron emission tomography** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Nükleer tıp**, **Gamma camera**, **Tek foton emisyonlu bilgisayarlı tomografi**, **PET–CT** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Nükleer Tıp Teknikleri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Nükleer Tıp Teknikleri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Nükleer Tıp Teknikleri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Nükleer Tıp Teknikleri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Nükleer Tıp Teknikleri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Nükleer Tıp Teknikleri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Nükleer Tıp Teknikleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
