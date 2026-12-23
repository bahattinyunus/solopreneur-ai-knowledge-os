[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Ergoterapi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Ergoterapi** | Occupational therapy | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 52.555 |
| 2 | **Yardımcı teknoloji** | Assistive technology | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 25.697 |
| 3 | **Tekerlekli sandalye** | Wheelchair | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 24.247 |
| 4 | **Günlük yaşam aktiviteleri** | Activities of daily living | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 154.964 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Ergoterapi"])
    B --> K1["Ergoterapi"]
    K1 -.-> K1_1("Türkiye")
    K1 -.-> K1_2("Pediatri")
    B --> K2["Yardımcı teknoloji"]
    K2 -.-> K2_1("Teknoloji")
    K2 -.-> K2_2("Tekerlekli sandalye")
    B --> K3["Tekerlekli sandalye"]
    K3 -.-> K3_1("Tekerlek")
    K3 -.-> K3_2("Akü")
    B --> K4["Günlük yaşam aktiviteleri"]
    K4 -.-> K4_1("Dil ve konuşma patolojisi")
    K4 -.-> K4_2("Engellilik")
```

---

## 1. Ergoterapi

![Ergoterapi](../../assets/lessons/occupational_therapy.webp)

Ergoterapi veya Türkiye'de yaygın adıyla iş ve uğraşı terapisi, kişilerin günlük yaşamlarında bağımsız olmalarını sağlamak, yaşamlarını anlamlı kılmak ve yaşam kalitesini yükseltme üzerine geliştirilmiş bir bilimdir. Ergoterapistler, kişilere gerekli yetkinlikleri kazandırdıktan sonra gerek çevreye müdahaleler gerekse aktivitelere müdahalalerle kişileri bağımsızlık kazandırmaya çalışırlar. Ergoterapinin çalışma alanı geniş olsa da Türkiye'de genel olarak pediatri, psikiyatri, el rehabilitasyonu, duyu bütünleme baskın şekilde öndedir. Türkiye'de şu ana kadar mezun olan ortalama 1000 ergoterapist olduğu tahmin edilmektedir.

Ergoterapistler devlet hastaneleri, özel hastaneler, özel eğitim merkezleri, huzurevleri, dernekler, belediyeler gibi birçok farklı merkezde çalışabilirler.

**Komşu kavramlar:**

- [Türkiye](https://tr.wikipedia.org/wiki/T%C3%BCrkiye) — Türkiye, resmî adıyla Türkiye Cumhuriyeti, topraklarının büyük bölümü Batı Asya'da Anadolu'da, diğer bir bölümü ise Güneydoğu Avrupa'nın uzantısı Doğu Trakya'da olan kıtalararası bir ülkedir.
- [Pediatri](https://tr.wikipedia.org/wiki/Pediatri) — Pediatri, yenidoğan, bebek, çocuk ve ergenlerin (yeni doğmuşlardan yaklaşık 18-19 yaşındakilere kadar) sağlığı ve hastalıkları ile ilgilenen tıp dalıdır.
- [Psikiyatri](https://tr.wikipedia.org/wiki/Psikiyatri) — Psikiyatri ya da ruh hekimliği, ruhsal durumların teşhisi, korunması ve tedavisine adanmış tıbbi uzmanlık alanıdır.
- [Duyu bütünleme](https://tr.wikipedia.org/wiki/Duyu_b%C3%BCt%C3%BCnleme) — Duyu bütünleme, tüm dünyada yalnızca ergoterapistler tarafından uygulanan bir terapi yöntemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ergoterapi) · CC BY-SA 4.0 — Görsel: derivative work: Grazioso2; photographs by Joseph A. Boomhower and… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:US_Navy_Occupational_therapists_working_with_outpatients.png)*

---

## 2. Yardımcı teknoloji

![Yardımcı teknoloji](../../assets/lessons/assistive_technology.webp)

Yardımcı teknoloji (AT), engelli insanlar ve yaşlılar için kullanılan bir terimdir. Bu teknoloji, günlük yaşam aktivitelerini (GYA'lar) bağımsız olarak gerçekleştirmekte zorluk çeken bireylerin yaşam kalitesini artırmayı amaçlar. GYA'lar, tuvalet kullanımı, hareketlilik, yemek yeme, banyo yapma, giyinme, kişisel bakım ve cihaz bakımını içerir. Yardımcı teknoloji, bu aktiviteleri gerçekleştirmede yaşanan zorlukları azaltabilir veya ortadan kaldırabilir.

Yardımcı teknoloji, engellilerin daha önce başaramadıkları veya zorlandıkları görevleri yerine getirmelerine yardımcı olur. Örneğin, tekerlekli sandalyeler yürüme zorluğu yaşayan kişilere bağımsız hareket imkanı sunarken, yardımcı yeme cihazları kendi başına yemek yiyemeyen bireylerin bu aktiviteyi gerçekleştirmelerine olanak tanır.

Bu teknoloji, toplumsal katılımı artırabilir, güvenlik ve kontrolü artırabilir ve kurumsal maliyetleri azaltmadan hane harcamalarını önemli ölçüde artırma şansı sunabilir. Okullarda kullanıldığında, yardımcı teknoloji engelli öğrencilerin genel eğitim müfredatına erişimini kolaylaştırabilir. Örneğin, yazma veya klavye kullanma konusunda zorluk yaşayan öğrenciler, ses tanıma yazılımını kullanarak bu engelleri aşabilirler. Ayrıca, felç geçiren ve günlük görevlerini etkileyen yaralanmalara maruz kalan bireylere de yardımcı olabilir.

### 🔎 Uyarlanabilir teknoloji

Uyarlanabilir teknoloji ve yardımcı teknoloji arasında bir fark vardır. Yardımcı teknoloji, genel olarak engelli insanlara yardımcı olmak için kullanılan her türlü nesne veya sistemdir. Diğer yandan, uyarlanabilir teknoloji özellikle engelli bireyler için tasarlanmış ve genellikle engelli olmayan kişiler tarafından nadiren kullanılacak öğeleri içerir. Başka bir deyişle, yardımcı teknoloji genel bir kapsama sahipken, uyarlanabilir teknoloji engelli insanlar için özel olarak geliştirilmiştir. Bu bağlamda, uyarlanabilir teknoloji, özellikle elektronik ve bilgi teknolojisi erişimini içeren bir alt kümeyi temsil eder.

### 🔎 İş terapisi

Mesleki terapi (OT), yaşamları boyunca mesleki aktivitelerde bağımsızlık sorunları yaşayan bireylerin yaşam kalitesini koruma veya iyileştirme konusunda uzmanlaşmış bir sağlık mesleğidir.

Ergoterapi Uygulama Çerçevesi: Etki Alanı ve Süreç (3. baskı; AOTA, 2014)'e göre meslekler, günlük yaşamın temel ve araçsal aktivitelerini (GYA'lar), dinlenme ve uyku, eğitim, çalışma, oyun, boş zaman ve sosyal katılımı içerir. Ergoterapistler, bireylerin mesleklere optimal, işlevsel katılımını geliştirmek ve sürdürmek için yardımcı teknolojiyi (AT) kullanma konusunda uzmanlaşmış becerilere sahiptir.

AT'nin uygulanması, bir bireyin, çevresinin aksi takdirde zorlayıcı olabilecek yönlerini kullanıcıya uyarlamasını sağlayarak bu mesleklere işlevsel katılımı optimize etmek amacıyla yapılır.

**Maddenin ana başlıkları:** Uyarlanabilir teknoloji · İş terapisi

**Komşu kavramlar:**

- [Teknoloji](https://tr.wikipedia.org/wiki/Teknoloji) — Teknoloji ya da uygulayım bilimi, (Yunanca: τέχνη, tekno; "zanaat, beceri, el sanatları"; Yunanca: -λογία; -loji) İnsanlığın, içinde bulunduğu koşullarla baş etmedeki yetersizliğini gidermek üzere faydalanabileceği…
- [Tekerlekli sandalye](https://tr.wikipedia.org/wiki/Tekerlekli_sandalye) — Tekerlekli sandalye; fiziksel bir rahatsızlık ya da engel nedeniyle yürüyemeyen veya kolayca hareket edemeyen kişilerin mobilizasyonu için kullanılan bir araçtır.
- [Eğitim](https://tr.wikipedia.org/wiki/E%C4%9Fitim) — Eğitim; okullar, kurslar ve üniversiteler vasıtasıyla bireylere hayatta gerekli olan bilgi ve kabiliyetlerin sistematik bir şekilde verilmesi.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yard%C4%B1mc%C4%B1_teknoloji) · CC BY-SA 4.0 — Görsel: photo taken by Udo Schröter · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hoergeraet_analog_050609.jpg)*

---

## 3. Tekerlekli sandalye

![Tekerlekli sandalye](../../assets/lessons/wheelchair.webp)

Tekerlekli sandalye; fiziksel bir rahatsızlık ya da engel nedeniyle yürüyemeyen veya kolayca hareket edemeyen kişilerin mobilizasyonu için kullanılan bir araçtır. Çeşitli ölçülerde tekerleklere sahiptir. Genelde ellerle kullanılır ama özel ihtiyaçlara göre vücudun neredeyse her yeriyle kullanılabilecek çözümleri de barındırabilir. Hareket açısından akülü ve manuel olarak iki çeşidi bulunur. Her ölçüye ve her türlü ihtiyaca göre özel olarak dizayn edilebilirler. Kontrolü kullanıcısında olabildiği gibi, refakatçisinde olan seçenekleri de mevcuttur.

Kullanıcılar ihtiyaçlarına göre büyüklük ve güç tercihinde bulunurlar. Dar mekanlarda kullanılacaksa kompakt yapıda olması tercih edilebilirken, arazi koşullarında kullanılacaksa gücü ve dayanıklılığı ön plana çıkmaktadır.

Tekerlekli sandalye ile yapılan onlarca spor dalı bulunmaktadır ve her spor dalının ihtiyaçları doğrultusunda farklı tasarım ve özelliklerde tekerlekli sandalye modelleri geliştirilmiştir.

**Maddenin ana başlıkları:** Tipleri

**Komşu kavramlar:**

- [Tekerlek](https://tr.wikipedia.org/wiki/Tekerlek) — Tekerlek ya da teker; daire veya çember şeklinde, bir eksen etrafında dönen ve çoğunlukla taşımacılıkta kullanılan araç.
- [Akü](https://tr.wikipedia.org/wiki/Ak%C3%BC) — Akümülatör, Akü, Akımtoplar, Batarya ya da Biriktireç, elektrik enerjisini kimyasal enerji olarak depo eden, istenildiğinde bunu elektrik enerjisi olarak veren cihaz, araçlarda bulunan elektrik enerjisi kaynağı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tekerlekli_sandalye) · CC BY-SA 4.0 — Görsel: File:Man in wheelchair with AFO braces and crutches.jpg: Pagemaker787… · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Man_in_wheelchair_with_AFO_braces_and_crutches_b.jpg)*

---

## 4. Günlük yaşam aktiviteleri

![Günlük yaşam aktiviteleri](../../assets/lessons/activities_of_daily_living.webp)

Günlük yaşam aktiviteleri(GYA), sağlık hizmetlerinde insanların günlük öz bakım aktivitelerini ifade etmek için kullanılan bir terimdir. Sağlık çalışanları, bir ölçüm olarak genellikle bir bireyin günlük yaşam becerilerini gerçekleştirme yeterliliğine veya yetersizliğine bakarlar. Günlük yaşam aktiviteleri yani GYA kavramı ilk olarak 1950'lerde Sidney Katz ve ekibi tarafından Cleveland, Ohio'daki Benjamin Rose Hastanesinde önerildi. GYA kavramı, o zamandan beri çeşitli araştırmacılar tarafından düzenlenmiş ve geliştirilmiştir. 1969'da bağımsız yaşamı destekleyen faaliyetleri daha kapsayıcı olması için Lawton ve Brody, araçsal günlük yaşam aktiviteleri kavramını (IADL'ler) geliştirdiler. Günlük yaşam aktivitelerinde sıkıntı yaşayan gruplar genellikle yaşlılar veya yetersizliğe sahip bireylerdir. Bu yüzden Gereksinimlerin karşılanması için bakıma ihtiyaç duyarlar.

Günlük yaşam aktiviteleri arasında yemek yeme, banyo yapma, giyinme, çalışma, ev işleri, tuvalet temizliği ve boş zaman kullanımı yer alır.

GYA'lar, bebeklikten başlayarak edinilen temel öz bakım becerileri ve ergenlik boyunca öğrenilen araçsal becereiler olarak sınıflandırılır. Temel GYA'ları gerçekleştiremeyen bir kişi, daha düşük yaşam kalitesine sahip olabilir ve mevcut yaşam koşullarında güvensiz olabilir; bu nedenle başka kişilerin veya mekanik cihazların yardımına ihtiyaç duyabilirler. GYA'lara yardımcı olacak araçlara örnek olarak elektrikli kaldırma koltukları, küvet ve rampa merdivenler örnek verilebilir.

### 🔎 Temel

Temel Günlük yaşam aktiviteleri, aşağıdaki kişisel bakım becerilerinden oluşur:

Kişisel hijyen ve bakım (fırçalama/tarama/saç şekillendirme dahil)

Tuvalet hijyeni (tuvalete gitme, kendini temizleme ve tekrar kalkma)

Yürüme, yatağa girip çıkma ve bir sandalyeye oturup kalkma

kendi kendine beslenme (pişirme çiğneme veya yutma dahil değil)

**Maddenin ana başlıkları:** Temel

**Komşu kavramlar:**

- [Dil ve konuşma patolojisi](https://tr.wikipedia.org/wiki/Dil_ve_konu%C5%9Fma_patolojisi) — Konuşma dili patolojisi veya logopedi, odyoloji, optometri, ergoterapi, rehabilitasyon psikolojisi, fiziksel tıp ve rehabilitasyon, davranışçılık ve diğerleri ile beraber "profesyonel sağlık mesleği"'dir.
- [Engellilik](https://tr.wikipedia.org/wiki/Engellilik) — Engelli, yaralanma ya da fiziksel veya zihinsel bir rahatsızlık nedeniyle bazı hareketleri, duyuları veya işlevleri kısıtlanan kişidir.
- [Ergoterapi](https://tr.wikipedia.org/wiki/Ergoterapi) — Ergoterapi veya Türkiye'de yaygın adıyla iş ve uğraşı terapisi, kişilerin günlük yaşamlarında bağımsız olmalarını sağlamak, yaşamlarını anlamlı kılmak ve yaşam kalitesini yükseltme üzerine geliştirilmiş bir bilimdir.
- [Evrensel tasarım](https://tr.wikipedia.org/wiki/Evrensel_tasar%C4%B1m) — Evrensel tasarım, üretilecek bir yapının, ürünlerin, yazılımın veya ortamların; dünyadaki tüm insanların fizyolojik özelliklerine, yaşına, cinsiyetine, ırkına, boyuna, kilosuna, yetersizliğine, ekonomik ve eğitim…
- [Fizik tedavi](https://tr.wikipedia.org/wiki/Fizik_tedavi) — Fizik tedavi veya fizyoterapi, yaralanma, hastalık, travma ya da yaşlılık gibi nedenlerle eksilme gösteren fonksiyonel hareketleri geri kazandırma amaçlı yapılan; elektrik akımı, sıcak ya da soğuk uygulaması,…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/G%C3%BCnl%C3%BCk_ya%C5%9Fam_aktiviteleri) · CC BY-SA 4.0 — Görsel: Shinshines1110 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Daily_activities_at_the_Assisted_Living_Center_include_family_visits,_holiday_parties,_and_a_commitment_by_a_dedicated_staff_to_the_highest_levels_of_attention_and_care.png)*

---

## 📝 Çalışma Soruları

1. **Ergoterapi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Ergoterapi** ile **Türkiye** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Yardımcı teknoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Yardımcı teknoloji** maddesinin «Uyarlanabilir teknoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Yardımcı teknoloji** ile **Teknoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Tekerlekli sandalye** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Tekerlekli sandalye** maddesinin «Tipleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Tekerlekli sandalye** ile **Tekerlek** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Günlük yaşam aktiviteleri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Günlük yaşam aktiviteleri** maddesinin «Temel» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Günlük yaşam aktiviteleri** ile **Dil ve konuşma patolojisi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Ergoterapi**, **Yardımcı teknoloji**, **Tekerlekli sandalye**, **Günlük yaşam aktiviteleri** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Ergoterapi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Ergoterapi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Ergoterapi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Ergoterapi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Ergoterapi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Ergoterapi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Ergoterapi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
