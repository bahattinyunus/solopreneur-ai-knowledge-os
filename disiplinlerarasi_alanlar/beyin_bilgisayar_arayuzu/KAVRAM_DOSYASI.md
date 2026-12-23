[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Beyin-Bilgisayar Arayüzü (BCI) — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Beyin-bilgisayar arayüzü** | Brain–computer interface | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 47.537 |
| 2 | **Elektroensefalografi** | Electroencephalography | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 347.914 |
| 3 | **Sinir hücresi** | Neuron | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 74.612 |
| 4 | **Electrocorticography** | Electrocorticography | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 4.294 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Beyin-Bilgisayar Arayüzü BCI"])
    B --> K1["Beyin-bilgisayar arayüzü"]
    K1 -.-> K1_1("Ulusal Bilim Vakfı")
    K1 -.-> K1_2("DARPA")
    B --> K2["Elektroensefalografi"]
    K2 -.-> K2_1("Beyin")
    K2 -.-> K2_2("Hans Berger")
    B --> K3["Sinir hücresi"]
    K3 -.-> K3_1("Sinir sistemi")
    K3 -.-> K3_2("Dendrit")
    B --> K4["Electrocorticography"]
    K4 -.-> K4_1("Electroencephalography")
    K4 -.-> K4_2("Electrode")
```

---

## 1. Beyin-bilgisayar arayüzü

![Beyin-bilgisayar arayüzü](../../assets/lessons/braincomputer_interface.webp)

Beyin-bilgisayar arayüzü veya zihin-makine arayüzü veya beyin-makine arayüzü, beyin ile dış bir cihaz arasındaki doğrudan iletişim yoludur. Beyin-bilgisayar arayüzü genellikle insanoğlunun bilişsel veya duyusal motor fonksiyonlarına yardımcı olmak veya onları tamir etmek için kullanılır.

Beyin-bilgisayar arayüzü araştırmaları ilk kez 1970'li yıllarda Ulusal Bilim Vakfı tarafından sağlanan bir hibeyle ve DARPA girişimiyle Kaliforniya Üniversitesi'nde başladı. Beyin-bilgisayar arayüzü ifadesi bu çalışmaların ardından yayınlanan makalelerde ilk kez kullanılarak böylelikle bilim literatürüne girmiş oldu. Beyin-bilgisayar arayüzü araştırmaları daha çok duyma, görme ve hareket gibi duyuları onarmak üzere nöroprotez uygulamalarına odaklandı.

Beynin kortikal plastisitesi nedeniyle, implante edilmiş protezlerden gelen sinyaller, adaptasyondan sonra, beyin tarafından doğal sensör veya efektör kanalları gibi kullanılabilir. Yıllarca süren hayvan deneylerinin ardından, insanlara implante edilen ilk nöroprotez cihazlar 1990'ların ortalarında ortaya çıktı.

Günümüzde çok çeşitli beyin - bilgisayar arayüzü uygulamaları bulunmaktadır. Bu uygulamalar başlıca kelime işleyiciler, uyarlanmış web tarayıcıları, tekerlekli sandalye ve nöro protezlerin kullanımı olarak sayılabilir.

### 🔎 TARİHÇE

Beyin - bilgisayar arayüzlerinin (BBA) tarihi, Hans Berger'in insan beyninin elektriksel aktivitesini keşfi ve elektroensefalografi (EEG)'in geliştirilmesiyle başlar. Berger ilk kez 1924 yılında, EEG aracılığıyla insan beyninin faaliyetini kaydetmeyi başarmıştır. Yaptığı çalışmada EEG izlerini analiz ederek Berger dalgası veya alfa dalgası gibi osilatuar aktivitelerini tanımlamıştır. Ardından, 1964 yılında Dr. William Gray Walter, beyin - bilgisayar arayüzü alanındaki ikinci çalışmayı yürütmüştür. Bu çalışma kapsamında, hastanın beyin motor bölgesine doğrudan elektrot bağlanmış ve hastadan önündeki sunumu değiştirmesi için bir düğmeye basmasını istemiştir.

Bu çalışma ile Dr. Walter, beyin aktivitesinin hastanın butona basmaya niyetlendiğinde ortaya çıktığını ve bu aktiviteden sonra gecikmeli olarak projektörün hareket ettiğini gözlemlemiştir.

### 🔎 Beyindeki Elektrik ve Manyetik Alanlar

Beyin, sinir sisteminin komuta merkezidir. Duyu organlarından aldığı bilgileri işler, birleştirerek koordine eder ve üretmiş olduğu talimatları kaslara ve organlara gönderir. Beyin, temelde üç ana bölümden oluşur: beyin (serebrum), beyin sapı ve beyincik (serebellum).

Bir insanda serebral korteks, yaklaşık olarak 15-33 milyar nöron içerir; bunların her biri birkaç bin nöronla sinaptik olarak bağlantılıdır. Beyin veya vücudun uzak bölümlerinde yer alan nöronlar birbirleriyle iletişimi aksiyon potansiyelleri ile kurmaktadırlar. Bellek, algılama, dikkat, farkındalık, düşünme ve bilinç gibi konularda serebral korteks önemli bir rol oynamaktadır.

Beyin yapısal olarak 4 bölümden oluşur: Frontal lob, parietal lob, oksipital lob ve temporal lob. Frontal lob akıl yürütme, planlama, konuşma ve problem çözme gibi işlevlerden sorumludur.

**Maddenin ana başlıkları:** TARİHÇE · Beyindeki Elektrik ve Manyetik Alanlar · Beyin Bilgisayar Arayüzü Sınıflandırması · Hayvanlarda BBA Araştırmaları · İnsanlarda BBA Araştırmaları

**Komşu kavramlar:**

- [Ulusal Bilim Vakfı](https://tr.wikipedia.org/wiki/Ulusal_Bilim_Vakf%C4%B1) — Ulusal Bilim Vakfı (İngilizce: National Science Foundation (NSF)), Amerika Birleşik Devletleri'nde bilim ve mühendislik alanlarında temel araştırma ve eğitim veren federal bir kuruluştur.
- [DARPA](https://tr.wikipedia.org/wiki/DARPA) — The Defense Advanced Research Projects Agency (DARPA) (Savunma İleri Araştırma Projeleri Ajansı), Amerikan ordusu tarafından kullanılmak üzere, yeni teknolojiler üretmekle sorumlu ABD Savunma Bakanlığı'na bağlı bir…
- [Kaliforniya Üniversitesi](https://tr.wikipedia.org/wiki/Kaliforniya_%C3%9Cniversitesi) — Kaliforniya Üniversitesi (İngilizce: University of California (kısaca UC) Kaliforniya'da Kaliforniya Üniversitesi sistemi içinde yer alan, arazisi devlet tarafından bağışlanmış bir araştırma ve devlet üniversitesidir.
- [Nöroprotez](https://tr.wikipedia.org/wiki/N%C3%B6roprotez) — Nöroprotez (sinir protezi olarak da adlandırılır), sinir bilimi ve biyomedikal mühendisliği ile ilgili, sinir protezlerinin geliştirilmesiyle ilgilenen bir bilim dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Beyin-bilgisayar_aray%C3%BCz%C3%BC) · CC BY-SA 4.0 — Görsel: Mike Cai Chen · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Photograph-by-mikeCaiChen.jpg)*

---

## 2. Elektroensefalografi

![Elektroensefalografi](../../assets/lessons/electroencephalography.webp)

Elektroensefalografi (EEG) veya beyin çizgesi yöntemi, beyin dalgaları aktivitesinin elektriksel yöntemle izlenmesini ölçen yöntemdir. Hastaya elektrik akımı verilmediğinden ağrı ya da acı hissedilmez.

Elektroensefalografla elde edilen kayda elektroensefalogram (EEG) denir. Elektroensefalografi ya da halk arasında yaygın deyimle "beyin elektrosu çekme" diye adlandırılan bu teknik, 1929'da Alman ruh hekimi Hans Berger tarafından geliştirilmiştir.

EEG'de çekim küçük elektrotların saçlı deriye yerleştirilmesiyle yani "pasta" denilen iletken bir madde aracılığı ile yapıştırılmasıyla olur. Bu elektrotların ikisi arasındaki elektriksel potansiyel değişiklikleri bilgisayara kayıt edilir ve sonuç uzman tarafından yorumlanarak, hastaya gerekli bilgi verilir. Elde edilen kaydın incelenmesinde, normale oranla sapmalar bulunmasına dayanılarak, beynin birçok çalışma bozukluğu (sara vb.) teşhis edilebilir.

İnsanın sinir sistemi, yaklaşık 10 milyar sinir hücresi içerir. Bunların çoğu beyinde, geri kalanı omurgada ve bedenin öbür kesimlerinde, ilgili sinirlerde yer alır. Her beyin hücresi 5.000-50.000 sinir hücresiyle bağlantılıdır. Sinir akıları sinir lifleri boyunca taşınır ve beyinde elektrik dalgalarına yol açar. Bu elektrik dalgaları kafa derisinde ölçülebilir.

Klinik olarak nöbeti olan her hastada EEG anormalliği gösterilemeyebileceği gibi nöbet veya epilepsisi olmayan kişilerde de EEG anormalliği görülebilir. Nöbeti veya epilepsisi olan hastalarda nöbetler arasında EEG'lerde ortalama %70 oranında anormallik gösterilebilir.

Yetişkinlerde çekime gelmeden önce saçın bir gün önceden temizlenmesi gereklidir. Uyku EEG'si çekimi için, hasta kişinin 24 saat uykusuz kalması gerekebilir.

**Maddenin ana başlıkları:** Karşılaştırma Tablosu · Çeşitleri

**Komşu kavramlar:**

- [Beyin](https://tr.wikipedia.org/wiki/Beyin) — Beyin (Eski Türkçede meñi, Orta Türkçede mengi ya da meyin), sinir sisteminin merkezi olarak hizmet eden bir organıdır.
- [Hans Berger](https://tr.wikipedia.org/wiki/Hans_Berger) — Hans Berger (21 Mayıs 1873 - 1 Haziran 1941) bir Alman psikiyatristti.
- [Elektrot](https://tr.wikipedia.org/wiki/Elektrot) — Elektrot, elektrokimyasal tepkimede oluşan elektronları ortamdan uzaklaştırmak ya da gereken elektronları sağlamak için kullanılan artı ya da eksi yüklü iletken maddedir.
- [Deri](https://tr.wikipedia.org/wiki/Deri) — Deri, cilt veya ten, bazı hayvanların vücutlarını kaplayan en üst katman olup, altında barındırdığı kas ve organları koruyan doku tabakalarından oluşan bir örtü sistemi organıdır.
- [Sara](https://tr.wikipedia.org/wiki/Sara) — Epilepsi ya da sara, beyin içinde bulunan sinir hücrelerinin olağan dışı bir elektro-kimyasal boşalma yapması sonucu ortaya çıkan sinirsel bozukluktur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektroensefalografi) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spike-waves.png)*

---

## 3. Sinir hücresi

![Sinir hücresi](../../assets/lessons/neuron.webp)

Sinir hücresi ya da nöron sinir sisteminin temel fonksiyonel birimidir. Başlıca işlevi bilgi transferini gerçekleştirmektir. İnsan sinir sisteminde yaklaşık olarak 100 milyar nöron olduğu tahmin edilmektedir. Normal bir sinir hücresi 50.000'den 250.000'e kadar başka nöronlarla bağlantılıdır. Yaptıkları özelleşmiş işlere bağlı olarak farklı şekillerde ve çeşitlerde olabilirler. Nöronların büyük çoğunluğu dört farklı yapıya sahiptir: Soma, dendritler, akson ve terminal butonlar.

Soma bölgesinde çekirdek (nucleus) ve hücrenin yaşamsal işlevlerini sağlayan mekanizma bulunur. Dendiritler ise isimlerini Yunanca bir sözcük olan dendrondan almışlardır. Bu şekilde isimlendirilmelerinin sebebi şekillerinin bir ağaca benzemesidir. Dendiritler nöral iletişimin önemli alıcılarıdır. Bir nörondan diğerine geçen mesajlar, mesajı yollayan hücrenin terminal butonlarıyla mesajı alan hücrenin dendirit membranı ya da soma (hücre gövdesi) bölümü arasındaki birleşme yerleri olan sinapslar aracılığıyla iletilir/transfer edilir. Sinapslar işlevlerinden yola çıkılarak isimlerini Yunancada "bir araya gelmek" anlamındaki sunaptein sözcüğünden almışlardır. Sinapstaki iletişim terminal butondan öteki hücrenin membranına kadar olmak üzere tek yönlü bir şekilde gerçekleşir. Nöronun bir diğer bölümü olan akson, çoğu kez miyelin kılıfı ile kaplı uzun ve ince bir tüp şeklindedir. Aksonun temel işlevi bilgiyi hücre gövdesinden terminal butonlara taşımaktır. Aksonun taşıdığı bu temel mesaj aksiyon potansiyeli olarak adlandırılır. Aksiyon potansiyeli, kısa bir nabız atışına benzeyen elektriksel/kimyasal bir olaydır. Bütün aksonlardaki aksiyon potansiyeli her zaman aynı ölçüde ve hızdadır.

### 🔎 Nöronun İç Yapısı

Çift katmanlı lipit moleküllerinden meydana gelen ve içinde özel fonksiyonlara sahip çeşitli protein molekülleri bulunan membran nöronun sınırını oluşturur. Membranda bulunan proteinler bilginin iletimi açısından önemlidir.

Hücre, içinde özelleşmiş küçük yapıları barındıran jölemsi bir maddeyle doludur. Bu maddeye sitoplazma denir. Sitoplazmanın içindeki özelleşmiş küçük yapılardan olan mitokondri, glikoz gibi besinleri parçalar ve böylelikle hücrenin işlevlerini gerçekleştirmesi için gereken enerji sağlanmış olur. Mitokondri, adenozin trifosfat (ATP) denilen kimyasalı üretir. Hücrenin iç kısmında çekirdek (nucleus) bulunur. Adını Latincede "kabuklu yemiş" anlamına gelen nucleustan alan çekirdek, içinde kromozomları barındırır. Kromozomlar uzun DNA dizilerinden oluşur ve protein yapmak için gerekli reçeteleri içermek gibi çok önemli bir işleve sahiptirler.

### 🔎 İşlevlerine Göre Nöron Çeşitleri

Üçe ayrılırlar: Duyusal nöronlar, motor nöronlar ve internöronlar (ara nöronlar). Duyusal nöronlar denilen özelleşmiş hücreler çevreden koku, tat, dokunma ve ses vasıtasıyla aldıkları bilgiyi beyne iletir. Motor nöronlar kasların kasılmasını kontrol ederek hareketi sağlar. Tamamen sinir sistemi içinde bulunan internöronlar (ara nöronlar) ise yanlarındaki nöronların yanında circuit (döngü) oluşturur (circuit lokal internöronlar tarafından gerçekleştirilir). Nakilci internöronlar ise beynin bir bölgesinde bulunan lokal internöronun oluşturduğu döngüyü (circuit) başka bir yerdeki döngüye bağlar. Beyindeki nöron döngüleri bu bağlantılardan yararlanarak öğrenme, algı için gereken işlevleri gerçekleştirir.

**Maddenin ana başlıkları:** Nöronun İç Yapısı · İşlevlerine Göre Nöron Çeşitleri

**Komşu kavramlar:**

- [Sinir sistemi](https://tr.wikipedia.org/wiki/Sinir_sistemi) — Sinir sistemi veya sinir ağı, canlıların içsel ve dışsal çevresini algılamasına yol açan, bilgi elde eden ve elde edilen bilgiyi işleyen, vücut içerisinde hücreler ağı sayesinde sinyallerin farklı bölgelere iletimini…
- [Dendrit](https://tr.wikipedia.org/wiki/Dendrit) — Dendrit (Yunanca déndron, "ağaç"), nöronda diğer nörondan alınan elektrokimyasal uyartının somaya (hücre gövdesine) iletilmesini sağlayan, dal benzeri yapılardır.
- [Akson](https://tr.wikipedia.org/wiki/Akson) — Akson (Yunanca, axis), bir sinir lifi olarak da bilinir, bir sinir hücresinin (nöronun) ince, uzun bir çıkıntısıdır.
- [Terminal butonlar](https://tr.wikipedia.org/wiki/Terminal_butonlar) — Akson uçları (akson terminali), bir aksonun dallarındaki distal uçlardır.
- [Hücre gövdesi](https://tr.wikipedia.org/wiki/H%C3%BCcre_g%C3%B6vdesi) — Soma, perikaryon, nörositon ya da hücre gövdesi, sinir hücresinin gövde kısmıdır ve merkezinde çekirdek bulunur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sinir_h%C3%BCcresi) · CC BY-SA 4.0 — Görsel: BruceBlaus · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blausen_0657_MultipolarNeuron.png)*

---

## 4. Electrocorticography

![Electrocorticography](../../assets/lessons/electrocorticography.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Electrocorticography (ECoG), a type of intracranial electroencephalography (iEEG), is a type of electrophysiological monitoring that uses electrodes placed directly on the exposed surface of the brain to record electrical activity from the cerebral cortex. In contrast, conventional electroencephalography (EEG) electrodes monitor this activity from outside the skull. ECoG may be performed either in the operating room during surgery (intraoperative ECoG) or outside of surgery (extraoperative ECoG). Because a craniotomy (a surgical incision into the skull) is required to implant the electrode grid, ECoG is an invasive procedure.

### 🔎 History

ECoG was pioneered in the early 1950s by Wilder Penfield and Herbert Jasper, neurosurgeons at the Montreal Neurological Institute. The two developed ECoG as part of their groundbreaking Montreal procedure, a surgical protocol used to treat patients with severe epilepsy. The cortical potentials recorded by ECoG were used to identify epileptogenic zones – regions of the cortex that generate epileptic seizures. These zones would then be surgically removed from the cortex during resectioning, thus destroying the brain tissue where epileptic seizures had originated. Penfield and Jasper also used electrical stimulation during ECoG recordings in patients undergoing epilepsy surgery under local anesthesia.

A doctor named Robert Galbraith Heath was also an early researcher of the brain at the Tulane University School of Medicine.

### 🔎 Electrophysiological basis

ECoG signals are composed of synchronized postsynaptic potentials (local field potentials), recorded directly from the exposed surface of the cortex. The potentials occur primarily in cortical pyramidal cells, and thus must be conducted through several layers of the cerebral cortex, cerebrospinal fluid (CSF), pia mater, and arachnoid mater before reaching subdural recording electrodes placed just below the dura mater (outer cranial membrane). However, to reach the scalp electrodes of a conventional electroencephalogram (EEG), electrical signals must also be conducted through the skull, where potentials rapidly attenuate due to the low conductivity of bone. For this reason, the spatial resolution of ECoG is much higher than EEG, a critical imaging advantage for presurgical planning. ECoG offers a temporal resolution of approximately 5 ms and spatial resolution as low as 1-100 μm.

**Maddenin ana başlıkları:** History · Electrophysiological basis · Procedure · DCES · Clinical applications · Research applications · Recent advances

**Komşu kavramlar:**

- [Electroencephalography](https://en.wikipedia.org/wiki/Electroencephalography) — is a method to record an electrogram of the spontaneous electrical activity of the brain.
- [Electrode](https://en.wikipedia.org/wiki/Electrode) — An electrode is an electrical conductor used to make contact with a nonmetallic part of a circuit (e.g. a semiconductor, an electrolyte, a vacuum or a gas). In electrochemical cells, electrodes are essential parts that…
- [Brain](https://en.wikipedia.org/wiki/Brain) — The brain is an organ that serves as the center of the nervous system in all vertebrate and most invertebrate animals.
- [Cerebral cortex](https://en.wikipedia.org/wiki/Cerebral_cortex) — The cerebral cortex, also known as the cerebral mantle, is the outer layer of neural tissue of the cerebrum of the brain in humans and other mammals.
- [Craniotomy](https://en.wikipedia.org/wiki/Craniotomy) — A craniotomy is a type of brain surgery where surgeons temporarily remove a portion of the skull to access the brain.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Electrocorticography) · CC BY-SA 4.0 — Görsel: BruceBlaus. When using this image in external sources it can be cited… · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Intracranial_electrode_grid_for_electrocorticography.png)*

---

## 📝 Çalışma Soruları

1. **Beyin-bilgisayar arayüzü** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Beyin-bilgisayar arayüzü** maddesinin «TARİHÇE» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Beyin-bilgisayar arayüzü** ile **Ulusal Bilim Vakfı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Elektroensefalografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Elektroensefalografi** maddesinin «Karşılaştırma Tablosu» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Elektroensefalografi** ile **Beyin** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Sinir hücresi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Sinir hücresi** maddesinin «Nöronun İç Yapısı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Sinir hücresi** ile **Sinir sistemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Electrocorticography** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Electrocorticography** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Electrocorticography** ile **Electroencephalography** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Beyin-bilgisayar arayüzü**, **Elektroensefalografi**, **Sinir hücresi**, **Electrocorticography** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Beyin-Bilgisayar Arayüzü (BCI) Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Beyin-Bilgisayar Arayüzü (BCI): Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Beyin-Bilgisayar Arayüzü (BCI): Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Beyin-Bilgisayar Arayüzü (BCI): İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Beyin-Bilgisayar Arayüzü (BCI): Nöral Kod Çözümleme, Elektrofizyoloji ve Nöromorfik Sinyal İşleme](04_Arastirma_ve_Bitirme/arastirma_bci_sinyal_isleme_ve_noroteknoloji.md)
- [Lisansüstü ve Akademik Kariyer — Beyin-Bilgisayar Arayüzü (BCI): Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Beyin-Bilgisayar Arayüzü (BCI): Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
