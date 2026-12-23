[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Nöro Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Nöromühendislik** | Neural engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 2.562 |
| 2 | **Derin beyin stimülasyonu** | Deep brain stimulation | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 45.718 |
| 3 | **Nöroprotez** | Neuroprosthetics | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 6.922 |
| 4 | **İnsan beyni** | Human brain | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 61.846 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Nöro Mühendisliği"])
    B --> K1["Nöromühendislik"]
    K1 -.-> K1_1("Biyomedikal mühendislik")
    B --> K2["Derin beyin stimülasyonu"]
    K2 -.-> K2_1("Beyin")
    K2 -.-> K2_2("İngilizce")
    B --> K3["Nöroprotez"]
    K3 -.-> K3_1("Protez")
    K3 -.-> K3_2("Bilim")
    B --> K4["İnsan beyni"]
    K4 -.-> K4_1("Sinir sistemi")
    K4 -.-> K4_2("Omurilik")
```

---

## 1. Nöromühendislik

![Nöromühendislik](../../assets/lessons/neural_engineering.webp)

Nöromühendislik, biyomedikal mühendislik alanı içinde bir alt disiplindir ve nöral sistemlerin anlaşılması, onarımı, yenilenmesi ve geliştirilmesi için mühendislik tekniklerini kullanmaya dayanır.

**Komşu kavramlar:**

- [Biyomedikal mühendislik](https://tr.wikipedia.org/wiki/Biyomedikal_m%C3%BChendislik) — Biyomedikal mühendisliği, geleneksel mühendisliğin analitik deneyimlerinden yararlanarak, biyoloji ve tıpta karşılaşılan problemlerin çözümü için çalışan ve teşhis, izleme ve tedavi dahil olmak üzere sağlık bakımı…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/N%C3%B6rom%C3%BChendislik) · CC BY-SA 4.0 — Görsel: Sailko · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Electric_catfish_in_Mastaba_of_Ti_bas-relief_colour.jpg)*

---

## 2. Derin beyin stimülasyonu

![Derin beyin stimülasyonu](../../assets/lessons/deep_brain_stimulation.webp)

Derin beyin stimülasyonu (DBS) (İngilizce: deep brain stimulation), beynin spesifik bölümlerini elektriksel uyaran bir beyin pacemaker (uyarıcı) implantasyonunu da içeren bir grup tedavi çeşidinden biridir.

Bu cerrahi yöntem, Parkinson hastalığı ile alakalı şiddetli esansiyel tremor ve tremor, rijitide ve bradikinezi (yavaş hareket) için kullanılmakla birlikte distoni ve diğer durumlarda da kullanılmıştır. Beyin uyarıcılarının kullanımı FDA tarafından 1997'de epilepsi (bu tedavi yöntemi vagus siniri stimülasyonu olarak adlandırılmaktadır), Parkinson hastalığı ve esansiyel tremor tedavisi için onaylanmıştır; Nisan 2003'te de primer distoni için. Mart 2005'te de basılan bir Kanada kökenli çalışma sonuçları DBS'in tedaviye dirençli klinik depresyon semptomlarını azalttığını göstermiştir.

**Komşu kavramlar:**

- [Beyin](https://tr.wikipedia.org/wiki/Beyin) — Beyin (Eski Türkçede meñi, Orta Türkçede mengi ya da meyin), sinir sisteminin merkezi olarak hizmet eden bir organıdır.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Parkinson hastalığı](https://tr.wikipedia.org/wiki/Parkinson_hastal%C4%B1%C4%9F%C4%B1) — Parkinson hastalığı (PH) veya kısaca Parkinson, başlıca merkezî sinir sisteminin etkilendiği, uzun süreli bir nörodejeneratif hastalıktır ve hem motor hem de motor olmayan sistemleri etkiler.
- [Tremor](https://tr.wikipedia.org/wiki/Tremor) — Tremor, irade dışı titremelere verilen addır.
- [Bradikinezi](https://tr.wikipedia.org/wiki/Bradikinezi) — Bradikinezi, yavaş hareket ve vücudun komut üzerine hızla hareket etme yeteneğinin bozulmasıyla tanımlanır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Derin_beyin_stim%C3%BClasyonu) · CC BY-SA 4.0 — Görsel: Hellerhoff · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tiefe_Hirnstimulation_-_Sonden_RoeSchaedel_ap.jpg)*

---

## 3. Nöroprotez

![Nöroprotez](../../assets/lessons/neuroprosthetics.webp)

Nöroprotez (sinir protezi olarak da adlandırılır), sinir bilimi ve biyomedikal mühendisliği ile ilgili, sinir protezlerinin geliştirilmesiyle ilgilenen bir bilim dalıdır. Bu protezler, bazen eksik biyolojik işlevlerin yerine geçmeyi amaçlayan bir cihazdan ziyade beyni bir bilgisayara bağlayan beyin-bilgisayar arayüzü ile karşılaştırılır.

Nöral protezler, bir yaralanma veya hastalık sonucu hasar görmüş olabilecek motor, duyusal veya bilişsel işlevlerin yerine geçebilen bir dizi cihazdır. Koklear implantlar bu tür cihazlara bir örnektir. Bu cihazlar, kulak zarı ve stapes tarafından yerine getirilen işlevlerin yerine geçerken, kokleada gerçekleştirilen frekans analizini simüle eder. Harici bir ünitedeki mikrofon sesi toplar ve işler; işlenen sinyal daha sonra, bir mikroelektrot dizisi aracılığıyla işitme sinirini uyaran implante edilmiş bir üniteye aktarılır. Hasar görmüş duyuların yerine geçmesi veya güçlendirilmesi yoluyla bu cihazlar, engelli kişilerin yaşam kalitesini iyileştirmeyi amaçlamaktadır.

Bu implante edilebilir cihazlar, nörobilimcilerin beyni ve işleyişini daha iyi anlamalarına yardımcı olmak amacıyla hayvan deneylerinde de yaygın olarak kullanılmaktadır. Deneklerin beynine yerleştirilen elektrotlar aracılığıyla beyinden gönderilen elektrik sinyallerini kablosuz olarak izleyerek, cihazın sonuçları etkilemesi söz konusu olmadan denek üzerinde araştırma yapılabilmektedir. Beyindeki elektrik sinyallerini doğru bir şekilde incelemek ve kaydetmek, belirli bir işlevden sorumlu olan yerel nöron popülasyonu arasındaki ilişkiyi daha iyi anlamaya yardımcı olacaktır.

### 🔎 Tarihçe

Bilinen ilk koklear implant 1957 yılında geliştirildi. Diğer önemli gelişmeler arasında 1961’de hemiplejide ayak düşmesi için geliştirilen ilk motor protez, 1977’de ilk işitsel beyin sapı implantı ve 1981’de yetişkin bir sıçanın omuriliğine yerleştirilen periferik sinir köprüsü sayılabilir. 1988 yılında, lomber anterior kök implantı ve fonksiyonel elektriksel stimülasyon (FES), bir grup paraplejik hastanın sırasıyla ayakta durmasını ve yürümesini kolaylaştırdı.

Beyne implante edilen elektrotların geliştirilmesiyle ilgili olarak, başlangıçta karşılaşılan bir zorluk, elektrotların güvenilir bir şekilde konumlandırılmasıydı; bu işlem, başlangıçta elektrotları iğnelerle yerleştirip istenen derinlikte iğneleri kırarak gerçekleştiriliyordu.

**Maddenin ana başlıkları:** Tarihçe

**Komşu kavramlar:**

- [Protez](https://tr.wikipedia.org/wiki/Protez) — Protez, eksik olan vücut uzuvlarını taklit edecek şekilde yapılmış aygıtların genel adıdır.
- [Bilim](https://tr.wikipedia.org/wiki/Bilim) — Bilim veya ilim, nedensellik, merak ve amaç besleyen, olguları ve iddiaları deney, gözlem ve düşünce aracılığıyla sistematik bir şekilde inceleyen entelektüel ve uygulamalı disiplinler bütünüdür.
- [Biyomedikal mühendisliği](https://tr.wikipedia.org/wiki/Biyomedikal_m%C3%BChendisli%C4%9Fi) — Biyomedikal mühendisliği, geleneksel mühendisliğin analitik deneyimlerinden yararlanarak, biyoloji ve tıpta karşılaşılan problemlerin çözümü için çalışan ve teşhis, izleme ve tedavi dahil olmak üzere sağlık bakımı…
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.
- [Beyin](https://tr.wikipedia.org/wiki/Beyin) — Beyin (Eski Türkçede meñi, Orta Türkçede mengi ya da meyin), sinir sisteminin merkezi olarak hizmet eden bir organıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/N%C3%B6roprotez) · CC BY-SA 4.0 — Görsel: PaulWicks at English Wikipedia · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:BrainGate.jpg)*

---

## 4. İnsan beyni

![İnsan beyni](../../assets/lessons/human_brain.webp)

İnsan beyni, insan sinir sisteminin merkezi organıdır ve omurilikle birlikte merkezi sinir sistemini oluşturur.

İnsan beyni, kraniyal sinirler ve omurilik sayesinde merkezî sinir sistemini kontrol eder, çevresel sinir sistemini yönetir ve hemen hemen insanın tüm işlevlerini düzenler. Kalp atışı, soluk alma ve sindirim gibi istemsiz eylemler, otonom sinir sistemi yoluyla farkına varmadan beyin tarafından yönetilir. Düşünce, mantık ve soyutlama gibi daha karmaşık zihinsel eylemler ise bilinçli olarak beyin tarafından yönetilir.

Beyin, serebrum, beyinsapı ve beyincikten oluşur. Vücudun çoğu aktivitesini kontrol eder, duyu organlarından aldığı bilgileri işler, bütünleştirir ve koordine eder ve vücudun geri kalanına gönderilen talimatlara ilişkin kararlar alır. Beyin, kafatası içindedir ve kafatası kemikleri tarafından korunur.

İnsan beyninin en büyük kısmı olan serebrum, iki serebral yarım küreden oluşur. Her yarım kürenin beyaz maddeden oluşan bir iç çekirdeği ve boz maddeden oluşan bir dış yüzeyi (serebral korteks) vardır. Korteksin dış katmanı neokorteks ve iç allokortekstir. Neokorteks altı nöronal katmandan oluşurken, allokorteks üç veya dört katmandan oluşur. Her yarım küre dört loba ayrılır - frontal, temporal, parietal ve oksipital loblar. Frontal lob, özdenetim, planlama, muhakeme ve soyut düşünme gibi yönetici işlevlerle ilişkilendirilirken, oksipital lob görmeyle ilişkilendirilir. Her lobda, kortikal alanlar duyusal, motor ve ilişki bölgeleri gibi belirli işlevlerle ilişkilendirilir. Sol ve sağ yarım küreler şekil ve işlev olarak genel olarak benzer olsa da, bazı işlevler bir tarafla ilişkilendirilir, örneğin solda dil ve sağda görsel-mekansal yetenek gibi.

### 🔎 Yapı

Yetişkin insan beyni ortalama olarak yaklaşık 1,2-1,4 kg (2,6-3,1 lb) ağırlığındadır. Bu da toplam vücut ağırlığının yaklaşık %2'sine denk gelir ve erkeklerde yaklaşık 1260 cm3, kadınlarda ise 1130 cm3'lük hacmındadır. Önemli bireysel farklılıklar vardır, erkekler için standart referans aralığı 1.180-1.620 g (2,60-3,57 lb) ve kadınlar için 1.030-1.400 g (2,27-3,09 lb).'dır.

Serebral yarım kürelerden oluşan serebrum, beynin en büyük kısmıdır ve diğer beyin yapılarını örter. Yarım kürelerin dış bölgesi olan serebral korteks, nöronların kortikal katmanlarından oluşan boz maddedir. Her yarım küre dört ana loba ayrılır - frontal lob, parietal lob, temporal lob ve oksipital lob. Bazı kaynaklara göre merkezi lob, limbik lob ve insular lob olmak üzere üç lob daha dahil edilmiştir.

### 🔎 Metabolizma

Beyin, insan vücudunun kullandığı enerjinin %20'sine kadarını tüketir; bu diğer tüm organlardan daha fazladır.

İnsanlarda kan şekeri, çoğu hücre için birincil enerji kaynağıdır ve beyin de dahil olmak üzere birçok dokuda normal işlev için kritik önemi vardır. İnsan beyni, aç ve hareketsiz kişilerde kan şekerinin yaklaşık %60'ını tüketir. Beyin metabolizması normalde enerji kaynağı olarak kan şekerine dayanır; ancak az glikoz zamanlarında (oruç, dayanıklılık egzersizi veya sınırlı karbonhidrat alımı gibi) beyin, daha az glikoz ihtiyacıyla yakıt olarak keton cisimciklerini kullanır. Beyin egzersiz sırasında laktat da kullanabilir. Beyin, glikozu glikojen formunda depolar, ancak karaciğer veya iskelet kasındaki miktardan önemli ölçüde daha az miktarlardadır.

Uzun zincirli yağ asitleri kan-beyin bariyerini geçemez, ancak karaciğer bunları parçalayarak keton cisimcikleri üretebilir.

**Maddenin ana başlıkları:** Yapı · Metabolizma · İşlev · Evrim

**Komşu kavramlar:**

- [Sinir sistemi](https://tr.wikipedia.org/wiki/Sinir_sistemi) — Sinir sistemi veya sinir ağı, canlıların içsel ve dışsal çevresini algılamasına yol açan, bilgi elde eden ve elde edilen bilgiyi işleyen, vücut içerisinde hücreler ağı sayesinde sinyallerin farklı bölgelere iletimini…
- [Omurilik](https://tr.wikipedia.org/wiki/Omurilik) — Omurilik, omurga denilen kemik bir yapının içinde boyundan kuyruk sokumuna kadar uzanan ve ortasında yine boydan boya bir kanal içeren merkezî sinir sisteminin bir parçasıdır.
- [Kraniyal sinirler](https://tr.wikipedia.org/wiki/Kraniyal_sinirler) — Kraniyal sinirler, kafa çiftleri veya kafatası sinirleri (Latince: nervi craniales), merkezî sinir sisteminden çıkarak çevreye dağılan, çevresel sinir sisteminin beyinden çıkan (encephalic) bölümüdür.
- [Merkezî sinir sistemi](https://tr.wikipedia.org/wiki/Merkez%C3%AE_sinir_sistemi) — Merkezî sinir sistemi (MSS, zaman zaman İngilizce kısaltmasıyla: CNS yani "Central nervous system") sinir sisteminin en büyük bölümünü teşkil eder.
- [Çevresel sinir sistemi](https://tr.wikipedia.org/wiki/%C3%87evresel_sinir_sistemi) — Çevresel sinir sistemi (ÇSS), beyin ve omurilik haricindeki sinirler ve gangliyondan oluşur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0nsan_beyni) · CC BY-SA 4.0 — Görsel: Jensflorian · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brain_autopsy_lateral_view.jpg)*

---

## 📝 Çalışma Soruları

1. **Nöromühendislik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Nöromühendislik** ile **Biyomedikal mühendislik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Derin beyin stimülasyonu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Derin beyin stimülasyonu** ile **Beyin** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Nöroprotez** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Nöroprotez** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
7. **Nöroprotez** ile **Protez** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **İnsan beyni** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **İnsan beyni** maddesinin «Yapı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **İnsan beyni** ile **Sinir sistemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Nöromühendislik**, **Derin beyin stimülasyonu**, **Nöroprotez**, **İnsan beyni** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Nöro Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Nöro Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Nöro Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Nöro Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Nöro Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Nöro Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Nöro Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
