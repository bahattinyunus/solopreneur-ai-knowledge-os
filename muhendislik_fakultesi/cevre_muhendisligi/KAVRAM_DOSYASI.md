[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Çevre Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Atık su arıtımı** | Sewage treatment | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 204.351 |
| 2 | **Çevre mühendisliği** | Environmental engineering | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 1.508.003 |
| 3 | **Hava kirliliği** | Air pollution | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 274.591 |
| 4 | **Çöplük** | Landfill | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Çevre Mühendisliği"])
    B --> K1["Atık su arıtımı"]
    K1 -.-> K1_1("Su")
    K1 -.-> K1_2("Endüstriyel")
    B --> K2["Çevre mühendisliği"]
    K2 -.-> K2_1("Çevre sorunları")
    B --> K3["Hava kirliliği"]
    K3 -.-> K3_1("Ekoloji")
    K3 -.-> K3_2("Atmosfer")
    B --> K4["Çöplük"]
    K4 -.-> K4_1("Çöp")
    K4 -.-> K4_2("Kompost")
```

---

## 1. Atık su arıtımı

![Atık su arıtımı](../../assets/lessons/sewage_treatment.webp)

Atık su arıtma, gün geçtikçe hızlı bir şekilde kirlenmekte olan temel yaşam kaynağı olan suyun evsel veya endüstriyel amaçlarla kullanıldıktan sonra arıtılması işidir.

Bu arıtım işlemi fiziksel, kimyasal veya Biyolojik yollarla yapılabilmektedir:

Kimyasal arıtım: atık suyun hızlı ve yavaş karıştırma ünitelerinde çeşitli kimyasallar eklenip, bu kimyasalların atık suyun içindeki kirleticiler ile reaksiyona girerek çökelmesi ile oluşur.

Biyolojik arıtım: evsel veya endüstriyel atık suların oksijenli veya oksijensiz bakteriler yardımı ile biyolojik olarak parçalanması ile gerçekleşir.

Fiziksel arıtma: hiçbir kimyasal veya bakteri kullanmadan mekanik işlemlerle fiziksel olarak atıksuyun içindeki yağ ve kaba atıkların ızgara, yağ sıyırıcı paletler ve benzeri düzenekler ile uzaklaştırılmasıdır.

Ana atık su arıtma prosesleri şunlardır; ızgara (ince veya kaba), ön çökeltim havuzu, kimyasal veya biyolojik arıtma üniteleri, son çökeltim havuzu ve dezenfeksiyon ünitesi.

Atık su arıtma proseslerinin veya proses kombinasyonlarının seçimi aşağıdaki kriterlere bağlıdır:

Atık su karakteri: Bu, kirleticinin askıda, koloidal veya çözünmüş, biyolojik parçalanabilen gibi hangi formda olduğunu ve toksisitesini kapsamalıdır.

Çıkış suyu kalitesi: Çıkış suyunun zehirlilik (bioassay) deney sonuçları gibi ileriye yönelik istenebilecek deşarj kısıtlamalarına da planlamada yer verilmelidir.

Herhangi atık su arıtma problemi için mevcut yer ve maliyet: İstenen arıtma verimine çoğu zaman bir veya daha fazla arıtım kombinasyonu ile ulaşılabilir. Ancak bu seçeneklerden yalnızca bir tanesi en ekonomiktir. Bu nedenle proses tasarımına geçemeden önce detaylı bir fizibilite analizi yapılmalıdır.

**Komşu kavramlar:**

- [Su](https://tr.wikipedia.org/wiki/Su) — Su, Dünya üzerinde bol miktarda bulunan ve tüm canlıların yaşaması için vazgeçilmez olan, kokusuz ve tatsız bir kimyasal bileşiktir.
- [Endüstriyel](https://tr.wikipedia.org/wiki/End%C3%BCstriyel) — Sanayi Devrimi, 19. yüzyılda endüstrinin oluşumu ile sonuçlanan bir ekonomik devrim.
- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/At%C4%B1k_su_ar%C4%B1t%C4%B1m%C4%B1) · CC BY-SA 4.0 — Görsel: A.Savin · FAL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Moscow_Kuryanovo_wastewater_plant_asv2018-08.jpg)*

---

## 2. Çevre mühendisliği

![Çevre mühendisliği](../../assets/lessons/environmental_engineering.webp)

Çevre mühendisliği, Türkiye'de resmi olarak tanınan bir mühendislik disiplini olarak 1970'li yıllarda ortaya çıkmıştır. İşte Türkiye'de çevre mühendisliğinin kısa tarihçesi:

1970 öncesi: Doğal kaynakları koruyucu ve çevreye zarar verici eylemleri kısıtlayan yasalar binlerce yıldır çeşitli toplumlar tarafından geliştirilmiştir. 19. yüzyılda Londra ve Paris'teki kanalizasyon inşası kararnameleri ve 20. yüzyıl başlarında ABD milli park sisteminin oluşturulması önemli örneklerdir.

1970'ler: Çevre Mühendisliği, Türkiye'de ilk kez 1970'lerde çevre sorunlarının artmasıyla birlikte önem kazanmıştır. Bu dönemde, su kirliliği, hava kirliliği, katı atık yönetimi ve endüstriyel kirlenme gibi çevresel sorunlar gözle görülür hale gelmiştir.

1980'ler: Uluslararası kamuoyunda oluşan çevre koruma bilincinin Türkiye'ye yansımalarını 1980 sonrasında gözlemleyebilmekteyiz. Bu süreçte çevre ile ilgili yasal düzenlemeler yapılmış, bir takım resmi kurumlar ve sivil toplum kuruluşları kurulmuştur. Bu kurum ve kuruluşlar Türkiye'de çevre konusunda faaliyetlerde bulunmaya başlamış ve dünden bugüne birçok başarılı işlere imza atmışlardır. Türkiye Cumhuriyeti Anayasaları arasında ilk olarak 1982 Anayasası çevre ile ilgilenmiş ve 1983 yılında Türkiye'nin ilk çevre kanunu kabul edilmiştir. Çevre Kanunu, kirleten öder prensibini benimsemiş ve çevre ile ilgili bir takım tanımlamalar yapmıştır. 1980'lerde çevre mühendisliği, Türkiye'de daha da tanınmış ve gelişmiştir. Bu dönemde üniversitelerde çevre mühendisliği bölümleri açılmaya başlanmıştır.

### 🔎 Çevre Mühendisi Kimdir?

Çevre mühendisliği, doğal kaynakların kullanımı ve insan sağlığına uygun çevre koşullarının yaratılması ile ilgili mühendislik dalıdır. Diğer mühendislik dallarından farklı olarak, doğanın kaynaklarını tüketmeyi değil, doğaya sahip olduklarını geri vermeye çalışan bir mühendislik dalıdır.

Çevre mühendislerinin başlıca çalışma alanları; su ve atık su arıtma, hava kirliliği kontrolü, katı atık bertarafı, toprak kirliliği, gürültü kirliliği vb. dir. Bir "mühendislik" dalı olan Çevre Mühendisliğinin başlıca faaliyet sahası su, hava ve toprak için birinci önceliği ve amacı, bu ortamların kirlenmemesi için yapılması gerekenleri belirlemek ve henüz kirlenmeden yapılması gerekenleri uygulamaya almaktır. İkinci olarak ise, eğer bu ortamlardan herhangi birisi herhangi bir şekilde kirlenmiş ise, bu ortamın doğal haline geri döndürülebilmesi için yapılacakları belirleyerek uygulamaya koymaktır.

### 🔎 Çevreci ve Çevre Mühendisi arasındaki fark nedir?

Çevreci, genel olarak çevrenin korunması ve doğal kaynakların sürdürülebilir kullanımı konularında duyarlı olan bir kişidir. Çevre sorunlarına dikkat çeker, bilinçlendirme yapar, çevre dostu davranışları teşvik eder ve çevre politikalarının iyileştirilmesi için çalışır. Çevreciler, farkındalık yaratma, eylem yapma, protesto gibi yöntemlerle toplumun çevre konularına olan ilgisini artırmaya çalışırlar. Çevresel sorunların çözülmesini isteyen ve bu yolda gönüllü çaba harcayan herhangi bir meslek grubuna dahil olan ya da olmayan herkes çevreci olarak tanımlanabilir. Çevreciler genel olarak çevreye hiçbir zarar gelmemesini savunurlar.

Çevre mühendisi ise, çevre sorunlarının çözümüne teknik bir perspektiften yaklaşan bir mühendislik uzmanıdır. Çevre mühendisleri, çevresel sorunları analiz eder, projeler geliştirir ve uygular.

**Maddenin ana başlıkları:** Çevre Mühendisi Kimdir? · Çevreci ve Çevre Mühendisi arasındaki fark nedir? · Çevre Mühendisleri Hangi Eğitimleri Alır?[1] · Çevre Mühendisleri Hangi Alanlarda Çalışabilir?[1]

**Komşu kavramlar:**

- [Çevre sorunları](https://tr.wikipedia.org/wiki/%C3%87evre_sorunlar%C4%B1) — Çevre sorunları, insan aktivitelerinin biyolojik ve fiziksel çevre üzerindeki zararlı etkilerinin toplamına verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87evre_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Dietmar Rabich · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Beech_Forest_(AU),_Great_Otway_National_Park,_Beauchamp_Falls_--_2019_--_1271.jpg)*

---

## 3. Hava kirliliği

![Hava kirliliği](../../assets/lessons/air_pollution.webp)

Hava kirliliği, canlıların sağlığını olumsuz yönde etkileyen ve havadaki yabancı maddelerin, normalin üzerinde miktar ve yoğunluğa ulaşmasıdır.

Hava kirliliği; havada katı, sıvı ve gaz şeklindeki yabancı maddelerin insan sağlığına, canlı hayatına ve ekolojik dengeye zarar verecek miktar, yoğunluk ve uzun sürede atmosferde bulunmasıdır. İnsanların çeşitli faaliyetleri sonucu meydana gelen üretim ve tüketim aktiviteleri sırasında ortaya çıkan atıklarla hava tabakası kirlenerek, yeryüzündeki canlı hayatını olumsuz yönde etkilemektedir. Yazın güneş ışığından dolayı ozon dumanı üretir. Ağaçlar uçucu hidrokarbon yayar. Bununla birlikte volkanik patlamalar, çöl tozları ve orman yangınları gibi doğal olaylar da atmosfere yüksek miktarda partikül ve gaz salarak hava kalitesini geçici olarak düşürebilmektedir.

Dünya Sağlık Örgütü (DSÖ) verilerine göre, dış ortam ve ev içi hava kirliliğinin birleşik etkileri nedeniyle dünya genelinde her yıl yaklaşık 6,7 ila 7 milyon kişi erken hayatını kaybetmektedir.Dünya Sağlık Örgütü (DSÖ) verilerine göre bu erken ölümlerin yaklaşık 4,2 milyonu doğrudan dış ortam hava kirliliğinden kaynaklanmakta olup, başlıca ölüm nedenleri arasında inme, kalp hastalıkları, kronik obstrüktif akciğer hastalığı (KOAH) ve akciğer kanseri yer almaktadır.

### 🔎 Hava kirliliğinin sonuçları

Kirli hava, insanlarda solunum yolu hastalıklarının artmasına sebep olmaktadır. Örneğin; kurşunun kan hücrelerinin gelişmesini ve olgunlaşmasını engellediği, kanda ve idrarda birikerek sağlığı olumsuz yönde etkilediği, karbon monoksit (CO)'in ise, kandaki hemoglobin ile birleşerek oksijen taşınmasını aksattığı bilinmektedir. Bununla birlikte kükürt dioksit (SO2)'in, üst solunum yollarında keskin, boğucu ve tahriş edici etkileri vardır. Özellikle duman akciğerden alveollere kadar girerek olumsuz etki yapmaktadır. Cilt hastalıkları, saç dökülmesi, akciğer hastalıkları ve kansere yol açtığı somut bir gerçektir. Ayrıca kükürt dioksit ve ozon bitkiler için zararlı olup; özellikle ozon, ürün kayıplarına sebep olmakta ve ormanlara zarar vermektedir. Kirli hava kilo yapar ve genleri etkiler. Azot dioksit(NO2) çocuklarda astım ve akciğer hastalıklarına yol açabiliyor.

**Maddenin ana başlıkları:** Isınmadan kaynaklanan hava  kirliliği · Motorlu taşıtlardan kaynaklanan hava kirliliği · Sanayiden kaynaklanan hava kirliliği · Hava kirliliğinin sonuçları

**Komşu kavramlar:**

- [Ekoloji](https://tr.wikipedia.org/wiki/Ekoloji) — Ekoloji (Yunanca: Οίκος - ev, Yunanca: Λόγος - bilim) ya da doğa bilimi, canlıların hem kendi aralarında hem de fiziksel çevreleri ile olan ilişkileri inceleyen bilim dalıdır.
- [Atmosfer](https://tr.wikipedia.org/wiki/Atmosfer) — Atmosfer, gaz yuvarı veya hava yuvarı, herhangi bir gök cisminin etrafını saran ve gaz ile buhardan oluşan tabaka.
- [Atık](https://tr.wikipedia.org/wiki/At%C4%B1k) — Atık, kullanılmış, artık istenmeyen ve çevre için zarar oluşturan her türlü maddedir.
- [Dünya Sağlık Örgütü](https://tr.wikipedia.org/wiki/D%C3%BCnya_Sa%C4%9Fl%C4%B1k_%C3%96rg%C3%BCt%C3%BC) — Dünya Sağlık Örgütü (DSÖ), (İngilizce: World Health Organization, WHO), Birleşmiş Milletler'in uluslararası halk sağlığından sorumlu uzmanlaşmış bir kuruluşudur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hava_kirlili%C4%9Fi) · CC BY-SA 4.0 — Görsel: Raimond Spekking · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Power_plant_Burshtyn_TES,_Ukraine-6057a.jpg)*

---

## 4. Çöplük

![Çöplük](../../assets/lessons/landfill.webp)

Çöplük, katı atıkların geleneksel biçimde depolanarak bertaraf edildiği alanlardır. Yakma veya kompostlaştırma gibi bertaraf etme yöntemleri arasında en az maliyetli olduğu için yaygın şekilde tercih edilir.

Çöp depolama alanlarında biriktirilen, katı atıklar biyolojik, kimyasal ve fiziksel değişimlere uğrar. Bu değişimler olumlu veya olumsuz olabilir: Örneğin, biriken çöp suları yer altı su kaynaklarına karışarak çevre kirliliğine yol açabileceği gibi, çöplerin oluşturduğu metan gazı elektrik üretiminde kullanılabilir.

**Komşu kavramlar:**

- [Çöp](https://tr.wikipedia.org/wiki/%C3%87%C3%B6p) — Çöp, işlevini yitirmiş ve kullanılamaz her türlü materyale verilen genel addır.
- [Kompost](https://tr.wikipedia.org/wiki/Kompost) — Kompost, bitkisel ve hayvansal atıkların nemli-oksijenli ortamda bozunarak dönüştüğü organik gübredir.
- [Metan gazı](https://tr.wikipedia.org/wiki/Metan_gaz%C4%B1) — Metan, kimyasal formülü CH4 (Karbon ve 4 Hidrojen atomu) olan bileşiktir.
- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Atık su arıtımı](https://tr.wikipedia.org/wiki/At%C4%B1k_su_ar%C4%B1t%C4%B1m%C4%B1) — Atık su arıtma, gün geçtikçe hızlı bir şekilde kirlenmekte olan temel yaşam kaynağı olan suyun evsel veya endüstriyel amaçlarla kullanıldıktan sonra arıtılması işidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87%C3%B6pl%C3%BCk) · CC BY-SA 4.0 — Görsel: Michelle Arseneault · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Landfill.jpg)*

---

## 📝 Çalışma Soruları

1. **Atık su arıtımı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Atık su arıtımı** ile **Su** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Çevre mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Çevre mühendisliği** maddesinin «Çevre Mühendisi Kimdir?» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Çevre mühendisliği** ile **Çevre sorunları** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Hava kirliliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Hava kirliliği** maddesinin «Isınmadan kaynaklanan hava  kirliliği» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Hava kirliliği** ile **Ekoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Çöplük** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Çöplük** ile **Çöp** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Atık su arıtımı**, **Çevre mühendisliği**, **Hava kirliliği**, **Çöplük** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Çevre Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Çevre Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çevre Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Çevre Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Çevre Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Çevre Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Çevre Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
