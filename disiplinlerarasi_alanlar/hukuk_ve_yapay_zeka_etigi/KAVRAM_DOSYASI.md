[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Hukuk ve Yapay Zeka Etiği — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Tramvay problemi** | Trolley problem | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Otonom araba** | Self-driving car | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Yüz tanıma sistemi** | Facial recognition system | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 103.687 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Hukuk ve Yapay Zeka Etiği"])
    B --> K1["Tramvay problemi"]
    K1 -.-> K1_1("Düşünce deneyi")
    K1 -.-> K1_2("Philippa Foot")
    B --> K2["Otonom araba"]
    K2 -.-> K2_1("Otomobil")
    K2 -.-> K2_2("Bilgi teknolojisi")
    B --> K3["Yüz tanıma sistemi"]
    K3 -.-> K3_1("Yüz")
    K3 -.-> K3_2("Biyometri")
```

---

## 1. Tramvay problemi

![Tramvay problemi](../../assets/lessons/trolley_problem.webp)

Tramvay problemi, ahlâk bilimi ve psikolojide yer alan bir dizi düşünce deneyidir. Philippa Foot tarafından 1967'de yayınlanan bir felsefe makalesinde gündeme getirilmiş bu çeşit ikilem problemleri kürtaj üzerine olan tartışmalarla alâkalı bir çeşit araştırma içindi. Benzer bir ikilem Alman hukuk filozofu Karl Engisch tarafından 1930 tarihli habilitasyon tezinde ve Alman hukukçu Hans Welzel tarafından 1951 tarihli bir çalışmada analiz edilmiştir.

Biçimlendirilmiş etik ikilemler içeren tramvay problemi orijinal olarak iki makası olan bir tramvay yolunda; birinci makasta yerde yatan beş insan, ikinci makasta ise yerde yatan bir insan bulunmaktadır. Bu iki makas arasında geçiş yapabilen bir kol (levye) mevcuttur. Bu kola müdahale etmediğiniz sürece tramvay yoluna devam edecek ve birinci makastaki beş insanın hayatı son bulacaktır ama kolu çevirip, dışarıdan bir müdahale ederseniz tramvay ikinci makasa geçiş yapacak ve bir insanın ölümüne sebep olacaktır. Farklı çeşitleri olan tramvay probleminde, benzer yaşam ve ölüm ikilemleri içeren, size hiçbir şey yapmama tercihi sunan (hiçbir şey yapmadığınız takdirde genel olarak daha fazla kişi ölecektir) ya da kasıtlı olarak seçtiğiniz ‘kurtarıcı’ kişi veya azınlık hayatını kaybedecektir.

2009’da David Chalmers tarafından profesyonel filozoflar arasında yapılan ankette, filozofların %68’i kola müdahale edip bir kişinin ölümünü seçti. %8’i kola müdahale etmedi. Kalan %24'lük kesim ise ya farklı görüşler ileri sürdü ya da soruyu cevaplayamadı.

İnsanların %90’ı kolu çevirip bir kişinin ölmesini tercih etse de, bu bir kişi sevdikleri akraba veya romantik partner ise bu sayı ciddi şekilde azaldı.

### 🔎 Eleştiriler

2014’te yayımlanan bir Social and Personality Psychology Compass makalesinde araştırmacılar tramvay probleminin aşırıya kaçtığını, işe yaraması veya eğitimde kullanılması içinse gerçek hayattaki ahlaki ikilemlerden fazla uzak olduğunu savundular.

Current Affairs'da ise Brianna Rennix ve Nathan J. Robinson ikilisi ise tramvay probleminin işlevsiz olmasından öte insan psikolojisine zararlı olduğunu söylediler. Kendi rızam olmadan ölümün kaçınılmaz olduğu iki senaryodan birini seçmem istendiği zaman seçimim ne kadar etik olabilir ki? diye de eklediler.

### 🔎 İnsansız araçlar

Tramvay Probleminin yayılmasından itibaren insansız araçların yazılımlarına kime veya neye, azınlığa veya çoğunluğa çarparken vereceği kararların yazılıma nasıl ekleneceği büyük ses getirdi.

Moral Machine adındaki sitenin amacı ise toplumun, insansız araçların tramvay problemi benzeri olaylarda nasıl kararlar alması gerektiği hakkındaki düşüncelerini toplamaktı. Bu anketin sonucunda ülkeden ülkeye seçimlerin farklılık gösterdiği anlaşıldı. Örnek olarak varlıklı ülkelerden gelen anket cevaplarında, insanların yayalardan önce sürücüleri kurtardığı fark edildi. Yaş, cinsiyet, ülke farketmeksizin çoğu insanın, insanlar yerine hayvanların ölmesini tercih ettiği görüldü.

"İnsansız araçların tramvay problemi benzeri olaylarda alacağı kararlarla alakalı bir yasa bulunmalı mı? Yoksa insansız aracın sahibi aracın etik değerlerini kendi mi belirlemeli?" soruları da dikkat çekti.

**Maddenin ana başlıkları:** Doctrine Of Double Effect · Şişman Adam · Eleştiriler · İnsansız araçlar

**Komşu kavramlar:**

- [Düşünce deneyi](https://tr.wikipedia.org/wiki/D%C3%BC%C5%9F%C3%BCnce_deneyi) — Düşünce deneyi; bir deneyde, varsayım ya da kuramı aydınlatacak önermeye verilen addır.
- [Philippa Foot](https://tr.wikipedia.org/wiki/Philippa_Foot) — Philippa Ruth Foot (3 Ekim 1920, Owston Ferry, Lincolnshire - 3 Ekim 2010, Oxford), İngiliz filozoftur ve Aristoteles'in etiğinden esinlenerek çağdaş erdem etiğinin kurucularındandır.
- [Kürtaj](https://tr.wikipedia.org/wiki/K%C3%BCrtaj) — Kürtaj, hamilelikte rahim içerisindeki ceninin tıbbi müdahale ile alınmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tramvay_problemi) · CC BY-SA 4.0 — Görsel: Original: McGeddon Vector: Zapyon · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Trolley_Problem.svg)*

---

## 2. Otonom araba

![Otonom araba](../../assets/lessons/self_driving_car.webp)

Otonom araba bilinen diğer adlarıyla robot araba, sürücüsüz araba, çevresini algılayabilen ve çok az insan girdisi veya hiç girdi olmadan hareket edebilen bir otomobil türüdür. Otomotiv ve bilgi teknolojisi şirketlerinin birge çabaları ve ortak girişimleri ile geliştirildi.

Otonom arabalar; radar, yapay zekâ, bilgisayar görüşü, mekatronik, çoklu ajan sistemi, Lidar, sonar, GPS, odometre ve atalet gibi ölçüm birimleri kullanarak çevrelerini algılamaya yarayan çeşitli sensörleri içinde bulundururlar. Gelişmiş kontrol sistemleri; uygun gezinme yollarını, engelleri ve ilgili işaretleri tanımlamak için duyusal bilgileri yorumlar. Ayrıca, son zamanlarda robotaksi, araçların interneti, araç otomasyonu, otonom kamyon, mürettebatsız araç, uçan otomobil gibi teknolojiler de gelişmiştir.

Potansiyel faydalar arasında azaltılmış maliyetler, artırılmış güvenlik, artırılmış mobilite, artırılmış müşteri memnuniyeti ve azaltılmış suç sayılabilir. Güvenlik avantajları arasında trafik çarpışmalarında azalma, bunun sonucunda azalan yaralanmalar ve sigorta dahil olmak üzere diğer maliyetler bulunmaktadır.

Otomatik araçların trafik akışını arttırması beklenirken; çocuklar, yaşlılar, engelli ve yoksullar için daha fazla hareketlilik sağlamak; yolcuları sürüş ve navigasyon işlerinden kurtarmak; aracın yakıt verimliliğini artırmak; park yeri gereksinimlerini önemli ölçüde azaltmak; suçu azaltmak; ve özellikle paylaşım ekonomisi yoluyla bir hizmet olarak ulaşım için iş modellerini kolaylaştırmak gibi çeşitli biçimlerde yararları olmaktadır.

### 🔎 Daha fazlası için

http://www.acikbilim.com/2012/02/dosyalar/surucusuz-arabalar.html19 Mart 2015 tarihinde Wayback Machine sitesinde arşivlendi.

http://www.elektrikport.com/teknik-kutuphane/otonom-(surucusuz)-araclar-nedir/88362 Temmuz 2015 tarihinde Wayback Machine sitesinde arşivlendi.

**Maddenin ana başlıkları:** Otonom araba örnekleri · Daha fazlası için

**Komşu kavramlar:**

- [Otomobil](https://tr.wikipedia.org/wiki/Otomobil) — Otomobil, yolcu veya yük taşımak üzere tasarlanmış, motorlu ve tekerlekli kara ulaşım aracı.
- [Bilgi teknolojisi](https://tr.wikipedia.org/wiki/Bilgi_teknolojisi) — Bilgi teknolojisi (IT), genellikle bir işletme veya başka bir girişim bağlamında veri veya bilgi depolamak, almak, iletmek, çalışmak ve işlemek için bilgisayarların kullanılmasıdır.
- [Ortak girişim](https://tr.wikipedia.org/wiki/Ortak_giri%C5%9Fim) — Ortak girişim (İngilizce: joint venture (JV)), genellikle ortak sahiplik, ortak getiri ve riskler ve ortak yönetişim ile karakterize edilen iki veya daha fazla tarafın oluşturduğu bir ticari varlıktır.
- [Radar](https://tr.wikipedia.org/wiki/Radar) — Radar, radyo dalgalarının yansıması yardımıyla uzaktaki nesneleri ve bu nesnelerin hız, kerteriz ve mesafesini tespit eden cihazdır.
- [Yapay zekâ](https://tr.wikipedia.org/wiki/Yapay_zek%C3%A2) — Yapay zekâ (İngilizce: Artificial intelligence, AI); hesaplama sistemlerinin öğrenme, akıl, problem çözme, algılama ve karar verme gibi tipik olarak insan zekâsıyla ilişkilendirilen görevleri yerine getirme yeteneğidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Otonom_araba) · CC BY-SA 4.0 — Görsel: Phillip Pessar · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zoox_Self_Driving_Car_Brickell,_Miami_April_2026.jpg)*

---

## 3. Yüz tanıma sistemi

![Yüz tanıma sistemi](../../assets/lessons/facial_recognition_system.webp)

Yüz tanıma, Biyometri kişilerin fiziksel ve davranışsal özelliklerini göz önüne alarak yürütülen kimlik belirleme çalışmaları olarak tanımlanır. Bu kişi özelliklerine örnek olarak, retina ve iris görüntüleri, el geometrisi, Ayak izileri ve parmak izleri, elin damar görüntüsü, konuşma sesi, yüz özellikleri, kulak memesi, yürüyüş, klavye kullanım şekli, konuşma devinimleri örüntüleri verilebilir. Daha genel anlamda, biyometri bilişim teknolojilerinin bir parçası olup, insanların fiziksel özelliklerini ve davranış biçimlerini irdeleyip kişiyi tanıma amaçlı ipuçları çıkaran bir bilim dalıdır. Bizim içinde çalıştığımız bu biyometriğin içinde yüz özelliklerine bağlı insan tanıma, diğer bir deyiş ile “yüz bulma ve yüz tanıma”dır. Yüz tanımadaki üç temel unsur şöyle tanımlanır:

- Kişi tanılama: Bir nüfus dağarcığı içinde bir kişinin kim olduğunu anlamak.

- Kişi doğrulama: Belirli bir kimlik savıyla başvuran kişinin savının doğru olup olmadığını anlamak.

- Kişi onaylama: Kişinin önceden kayıtlı kişi olup olmadığını, kayıtlı ise bu kaydın güncellenmesini sağlamak.

### 🔎 Yüz tanıma sisteminin ana yapıtaşları

Tipik bir yüz tanıma sisteminin ana yapıtaşları şöyle sıralanır:

- Devşirilme ve kayıt: Kişiler, bir ya da birden fazla Zaman diliminde bir ya da daha fazla fiziksel/davranışsal özelliklerini ölçtürerek sisteme kayıt olurlar.

- Veri işleme: Ölçülen yüz özellikleri süzgeçlenir, gürültüden arıtılmaya çalışılır, veriler istatistiksel olarak değerlendirilir, veri sınıflandırıcılar alıştırma döneminden geçirilir, birden fazla veri parçası veya karar mekanizması tümleştirilmeye çalışılır. Mesela, yüz imgelerini ele alalım. Yüz imgeleri, ısıl kamera, derinlik kamerası, ışık kamerası, stereo kamera veya video kamerası ile elde edilir. Ham veriler, poz kestirimi, ışıklandırma kaynaklı etkilerin giderimi, farklı ölçekteki yüzlerin aynı boya getirilmesi gibi önişlemlere tabi tutulur.

**Maddenin ana başlıkları:** Yüz tanıma sisteminin ana yapıtaşları

**Komşu kavramlar:**

- [Yüz](https://tr.wikipedia.org/wiki/Y%C3%BCz) — Yüz veya surat, canlıların başlarının ön bölümüne verilen isimdir.
- [Biyometri](https://tr.wikipedia.org/wiki/Biyometri) — Biyometri, yaşayan organizmaların ölçümlerine verilen genel isimdir.
- [El](https://tr.wikipedia.org/wiki/El) — El, şempanze, maki ve insan gibi primatlarda birden fazla parmağı barındıran, kolun bilekten parmak uçlarına kadar olan bölümünü tanımlar.
- [Kimlik](https://tr.wikipedia.org/wiki/Kimlik) — Kimlik, bir kişiyi veya bir grubu karakterize eden nitelikler, inançlar, kişilik özellikleri, görünüm veya ifadeler bütünüdür.
- [Retina](https://tr.wikipedia.org/wiki/Retina) — Retina (latince:rete) ya da ağkatman çoğu omurgalı ve bazı yumuşakçaların gözünün en içindeki görmeyi sağlayan ışığa ve renge duyarlı hücrelerin bulunduğu göz doku tabakasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Y%C3%BCz_tan%C4%B1ma_sistemi) · CC BY-SA 4.0 — Görsel: Delta News Hub · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Customer_cleared_to_board_flight_(46092017161).jpg)*

---

## 📝 Çalışma Soruları

1. **Tramvay problemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Tramvay problemi** maddesinin «Doctrine Of Double Effect» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Tramvay problemi** ile **Düşünce deneyi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Otonom araba** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Otonom araba** maddesinin «Otonom araba örnekleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Otonom araba** ile **Otomobil** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Yüz tanıma sistemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Yüz tanıma sistemi** maddesinin «Yüz tanıma sisteminin ana yapıtaşları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Yüz tanıma sistemi** ile **Yüz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Tramvay problemi**, **Otonom araba**, **Yüz tanıma sistemi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Hukuk ve Yapay Zeka Etiği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Hukuk ve Yapay Zeka Etiği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Hukuk ve Yapay Zeka Etiği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Hukuk ve Yapay Zeka Etiği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Hukuk ve Yapay Zeka Etiği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Hukuk ve Yapay Zeka Etiği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Hukuk ve Yapay Zeka Etiği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
