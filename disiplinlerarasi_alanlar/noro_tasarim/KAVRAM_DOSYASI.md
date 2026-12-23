[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Nöro-Tasarım — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Göz takibi** | Eye tracking | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 81.352 |
| 2 | **Nöropazarlama** | Neuromarketing | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 6.978 |
| 3 | **Functional magnetic resonance imaging** | Functional magnetic resonance imaging | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 105.833 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Nöro-Tasarım"])
    B --> K1["Göz takibi"]
    K1 -.-> K1_1("Göz")
    K1 -.-> K1_2("Göz hareketi")
    B --> K2["Nöropazarlama"]
    K2 -.-> K2_1("Pazarlama")
    K2 -.-> K2_2("Nörobilim")
    B --> K3["Functional magnetic resonance imaging"]
    K3 -.-> K3_1("Brain")
    K3 -.-> K3_2("Blood flow")
```

---

## 1. Göz takibi

![Göz takibi](../../assets/lessons/eye_tracking.webp)

Göz takibi bakış açısını ölçme sürecidir ve gözün kafaya göre hareketidir. Bir göz izleyici cihazı, göz konumlarını ve göz hareketini ölçmek için bir cihazdır. Göz takibi, görme sisteminde, görsel sistem araştırmasında, psikolojide, psikodilbilimde, pazarlamada, insan-bilgisayar etkileşimi ve ürün tasarımında kullanılır. Son yıllar'da göz takip teknolojisi daha yaygın hale gelmekdedir. Önümüzdeki yıllarda bu teknolojinin bilgisayar ve mobil işletim sistemlerine entegre olunması bekleniyor. Teknolojinin gelişimi USB aygıtları, akıllı cam, akıllı gözlük, lens, sanal gerçeklik cihazları ile gerçekleşir.

**Maddenin ana başlıkları:** Göz takib teknoloji şirketleri

**Komşu kavramlar:**

- [Göz](https://tr.wikipedia.org/wiki/G%C3%B6z) — Göz, göz çukurunda bulunan, iri bir bilye büyüklüğünde, görmeyi sağlayan küremsi bir organdır.
- [Göz hareketi](https://tr.wikipedia.org/wiki/G%C3%B6z_hareketi) — Göz hareketi, gözlerin bir uyarıcıyı takip etmek amacıyla istençli ya da istençdışı hareket ettirilmesi ve takip işleminin sonunda sabitlenmesine verilen addır.
- [Görme sistemi](https://tr.wikipedia.org/wiki/G%C3%B6rme_sistemi) — Görme sistemi (Vizüel sistem) organizmaların görmesini sağlayan merkezi sinir sistemi parçasıdır.
- [Psikoloji](https://tr.wikipedia.org/wiki/Psikoloji) — Psikoloji veya ruh bilimi, davranışları ve zihinsel süreçleri inceleyen bilimdir.
- [Psikodilbilim](https://tr.wikipedia.org/wiki/Psikodilbilim) — Psikodilbilim veya ruhdilbilim, psikolojik süreçlerle dilsel etkenler arasındaki iletişimi çalışan disiplindir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/G%C3%B6z_takibi) · CC BY-SA 4.0 — Görsel: Z22 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:EYE-SYNC_eye-tracking_analyzer.JPG)*

---

## 2. Nöropazarlama

![Nöropazarlama](../../assets/lessons/neuromarketing.webp)

Nöropazarlama, nörobilim ve pazarlama ana bilim dallarındaki yöntem ve uygulamaların disiplinlerarası bir yaklaşımla pazarlama alanında kullanılmasını ifade etmektedir. Nöropazarlama, literatürde pazarlamanın alt dallarından biri olarak geçmekle birlikte "Nörobilim" ve "Davranış Bilimleri (Behavioral Science)" alt kategorisi olarak da bahsedilmektedir. Dolayısıyla hangi bilim dalına ait bir kategori olduğu konusunda net bir sınıflandırma yapmak henüz mümkün değildir.

Akademik olarak nöropazarlama, "pazarlama stratejilerini geliştirmek için beyin aktivitelerini ve biyolojik tepkileri analiz eden bir yaklaşım" olarak tanımlanabilir. Tüketicilerin satın alma sürecindeki davranışlarını anlamak ve anlamlandırmak amacıyla Nörobilim verilerinden yararlanılmasına dayanan Nöropazarlama, markaların müşterileriyle daha etkili bir şekilde iletişim kurmasını amaçlar.

### 🔎 Tarihçe

Nöropazarlama (neuromarketing) kavramı ilk olarak ABD'de, Martin Lindstrom'un "Buyology" isimli kitabı ile pazarlama dünyasının gündemine girmiştir. Martin Lindstrom'un doğrudan bu yönde herhangi bir iddiası olmasa da pazarlama uzmanları müşterinin ve genel anlamda tüketicinin "beynindeki satın alma tuşu"nu sonunda bulabileceklerine ikna olarak nöropazarlama tekniklerini uygulamaya başlamışlardır.

Teorik olarak ele alındığında nöropazarlamanın temel hipotezleri, Harvard Üniversitesi'nden Gerald Zaltman tarafından 1990'lı yıllarda ortaya konulmuştur. Bu pazarlama yaklaşımları bütünü için "neuromarketing" ismi ise 2002 yılında Ale Smidts tarafından literatüre kazandırılmıştır.

### 🔎 Teknik ve yöntemler

En çok uygulanan nöropazarlama teknik ve yöntemleri arasında; fMRI (Fonksiyonel Manyetik Rezonans Görüntüleme), EEG (Elektroensefalografi), ''Eye Tracking'' (Göz İzleme), GSR 7 Temmuz 2020 tarihinde Wayback Machine sitesinde arşivlendi. (Deri İletkenliği), ''Facial Coding'' (Yüz Kodlama), PPG (Kalp Ritmi) ve Implicit Tests (Örtülü Bağlantı Testleri) bulunmaktadır.

Geçmişten günümüze teknolojik, tıp ve bilim anlamında yaşanan gelişmeler sonucu geldiğimiz noktada nöro bilim uzmanları beyin görüntüleme teknikleri ve araçları sayesinde bireyin duyusal ve zihinsel aktivitelerini yerine getirirken beyin içinde gerçekleşen elektriksel aktiviteleri ve beynin farklı bölgelerinin birlikte nasıl çalıştığı, nasıl sinyaller gönderdiğini tespit edebilmektedirler. Böylece belirli kalıplar içerisinde oluşan davranış ve duyguların hangi tür aktivitelerle ilişkili olduğunu tanımlayabilmektedirler.

**Maddenin ana başlıkları:** Tarihçe · Teknik ve yöntemler · Eğitim

**Komşu kavramlar:**

- [Pazarlama](https://tr.wikipedia.org/wiki/Pazarlama) — Pazarlama firmaların veya şirketlerin, herhangi ürün veya hizmet'lerin müşterilerinin ilgisini çekeceğini tayin etmeleri ve satış, hizmet, ticaret, reklam, iletişim ve işletme idaresi geliştirmeleri için stratejileri…
- [Nörobilim](https://tr.wikipedia.org/wiki/N%C3%B6robilim) — Nörobilim (diğer adıyla sinirbilim veya nörobiyoloji), sinir sistemini inceleyen disiplinlerarası bir bilim dalıdır.
- [Marka](https://tr.wikipedia.org/wiki/Marka) — Marka, bir işletmenin mal veya hizmetlerini bir başka işletmenin mal veya hizmetlerinden ayırt etmeyi sağlaması koşuluyla kişi adları dahil, özellikle sözcükler, şekiller, harfler, sayılar, malların biçimi veya…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/N%C3%B6ropazarlama) · CC BY-SA 4.0 — Görsel: Alanmkg · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Outil_Eye_tracking_fixe.jpeg)*

---

## 3. Functional magnetic resonance imaging

![Functional magnetic resonance imaging](../../assets/lessons/functional_magnetic_resonance_imaging.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Functional magnetic resonance imaging or functional MRI (fMRI) measures brain activity by detecting changes associated with blood flow. This technique relies on the fact that cerebral blood flow and neuronal activation are coupled: When an area of the brain is in use, blood flow to that region increases.

The primary form of fMRI uses the blood-oxygen-level dependent (BOLD) contrast, discovered by Seiji Ogawa and his colleagues in 1990. This is a type of specialized brain and body scan used to map neural activity in the brain or spinal cord of humans or other animals by imaging the change in blood flow (hemodynamic response) related to energy use by nerve cells. Since the early 1990s, fMRI has come to dominate brain mapping research because it is noninvasive, typically requiring no injections, surgery, or the ingestion of substances such as radioactive tracers as in positron emission tomography. Data acquired using fMRI, however, is frequently corrupted by noise from various sources; hence, statistical procedures are used to extract the underlying signal. The resulting brain activation can be graphically represented by color-coding the strength of activation across the brain or the specific region studied. The technique can localize activity to within millimeters but, using standard techniques, no better than within a window of a few seconds. Other methods of obtaining contrast are arterial spin labeling and diffusion MRI. Diffusion MRI is similar to BOLD fMRI but provides contrast based on the magnitude of diffusion of water molecules in the brain.

### 🔎 Overview

The fMRI concept builds on the earlier MRI scanning technology and the discovery of properties of oxygen-rich blood. MRI brain scans use a strong, uniform, static magnetic field to align the spins of nuclei in the brain region being studied. Another magnetic field, with a gradient strength rather than a uniform one, is then applied to spatially distinguish different nuclei. Finally, a radiofrequency (RF) pulse is applied to flip the nuclear spins, with the effect depending on where they are located, due to the gradient field. After the RF pulse, the nuclei return to their original (equilibrium) spin populations, and the energy they emit is measured with a coil. The use of the gradient field allows the positions of the nuclei to be determined. MRI thus provides a static structural view of brain matter.

### 🔎 BOLD hemodynamic response

The change in the MR signal from neuronal activity is called the hemodynamic response (HR). It lags the neuronal events triggering it by a couple of seconds, since it takes a while for the vascular system to respond to the brain's need for glucose. From this point it typically rises to a peak at about 5 seconds after the stimulus. If the neurons keep firing, say from a continuous stimulus, the peak spreads to a flat plateau while the neurons stay active. After activity stops, the BOLD signal falls below the original level, the baseline, a phenomenon called the undershoot. Over time the signal recovers to the baseline. There is some evidence that continuous metabolic requirements in a brain region contribute to the undershoot.

**Maddenin ana başlıkları:** Overview · BOLD hemodynamic response · Matching neural activity to the BOLD signal · Medical use · Animal research · Analyzing the data · Combining with other methods · Issues in fMRI

**Komşu kavramlar:**

- [Brain](https://en.wikipedia.org/wiki/Brain) — The brain is an organ that serves as the center of the nervous system in all vertebrate and most invertebrate animals.
- [Blood flow](https://en.wikipedia.org/wiki/Blood_flow) — Hemodynamics or haemodynamics are the dynamics of blood flow as well as a branch of biofluid dynamics.
- [Neuron](https://en.wikipedia.org/wiki/Neuron) — A neuron (American English), neurone (British English), or nerve cell, is an electrically excitable cell that communicates with other cells by firing electric signals called action potentials.
- [Blood-oxygen-level dependent](https://en.wikipedia.org/wiki/Blood-oxygen-level_dependent) — Blood-oxygenation-level–dependent imaging, or BOLD-contrast imaging, is a method used in functional magnetic resonance imaging (fMRI) to observe the Blood-oxygenation-level in different areas of the brain or other…
- [Seiji Ogawa](https://en.wikipedia.org/wiki/Seiji_Ogawa) — Seiji Ogawa (Japanese: 小川 誠二, Hepburn: Ogawa Seiji; born January 19, 1934) is a Japanese biophysicist and neuroscientist known for discovering the technique that underlies Functional Magnetic Resonance Imaging (fMRI).…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Functional_magnetic_resonance_imaging) · CC BY-SA 4.0 — Görsel: OpenStax · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:1206_FMRI.jpg)*

---

## 📝 Çalışma Soruları

1. **Göz takibi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Göz takibi** maddesinin «Göz takib teknoloji şirketleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Göz takibi** ile **Göz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Nöropazarlama** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Nöropazarlama** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Nöropazarlama** ile **Pazarlama** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Functional magnetic resonance imaging** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Functional magnetic resonance imaging** maddesinin «Overview» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Functional magnetic resonance imaging** ile **Brain** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Göz takibi**, **Nöropazarlama**, **Functional magnetic resonance imaging** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Nöro-Tasarım Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Nöro-Tasarım: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Nöro-Tasarım: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Nöro-Tasarım: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Nöro-Tasarım: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Nöro-Tasarım: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Nöro-Tasarım: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
