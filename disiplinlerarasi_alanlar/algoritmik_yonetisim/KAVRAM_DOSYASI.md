[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Algoritmik Yönetişim — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Algoritma** | Algorithm | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 7.543.759 |
| 2 | **Algokrasi** | Government by algorithm | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Akış şeması** | Flowchart | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 14.040 |
| 4 | **E-devlet** | E-government | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Algoritmik Yönetişim"])
    B --> K1["Algoritma"]
    K1 -.-> K1_1("Matematik")
    K1 -.-> K1_2("Bilgisayar")
    B --> K2["Algokrasi"]
    K2 -.-> K2_1("Algoritma")
    K2 -.-> K2_2("Yönetim")
    B --> K3["Akış şeması"]
    K3 -.-> K3_1("Algoritma")
    B --> K4["E-devlet"]
    K4 -.-> K4_1("Kamu yönetimi")
```

---

## 1. Algoritma

![Algoritma](../../assets/lessons/algorithm.webp)

Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol. Matematikte ve bilgisayar biliminde bir işi yapmak için tanımlanan, bir başlangıç durumundan başladığında, açıkça belirlenmiş bir son durumunda sonlanan, sonlu işlemler kümesidir. Genellikle bilgisayar programlamada kullanılır ve tüm programlama dillerinin temeli algoritmaya dayanır. Aynı zamanda algoritma tek bir problemi çözecek davranışın, temel işleri yapan komutların veya deyimlerin adım adım ortaya konulmasıdır ve bu adımların sıralamasına dikkat edilmelidir. Bir problem çözülürken algoritmik ve sezgisel (herustic) olmak üzere iki yaklaşım vardır. Algoritmik yaklaşımda da çözüm için olası yöntemlerden en uygun olan seçilir ve yapılması gerekenler adım adım ortaya konulur. Algoritmayı belirtmek için; metinsel olarak düz ifade ve akış diyagramı olmak üzere 2 yöntem kullanılır. Algoritmalar bir programlama dili vasıtasıyla bilgisayarlar tarafından işletilebilirler.

İlk algoritma, el-Hârizmî tarafından "Hisab el-cebir ve el-mukabala" kitabında sunulmuştur. Algoritma sözcüğü de el-Hârizmî'nin isminin Avrupalılarca telaffuzundan doğmuştur.

### 🔎 Tarihi

Algoritma sözcüğü, Özbekistan'ın Harezm bölgesindeki Hive kentinde doğmuş olan Ebu Abdullah Muhammed İbn Musa el Harezmi'den gelir. Bu alim 9. yüzyılda cebir alanındaki algoritmik çalışmalarını kitaba dökerek matematiğe çok büyük bir katkı sağlamıştır. "Hisab el-cebir ve el-mukabala (حساب الجبر و المقابلة)" kitabı dünyanın ilk cebir kitabı ve aynı zamanda ilk algoritma koleksiyonunu oluşturur. Latince çevirisi Avrupa'da çok ilgi görür. Alimin ismini telaffuz edemeyen Avrupalılar "algorizm" sözcüğünü "Arap sayıları kullanarak aritmetik problemler çözme kuralları" manasında kullanırlar. Bu sözcük daha sonra "algoritma"ya dönüşür ve genel kapsamda kullanılır.

### 🔎 Uygulama

Çoğu algoritmalar bilgisayar olarak uygulanmak üzere tasarlanmıştır. Bununla birlikte, başka yöntemlerle de uygulanmaktadır, biyolojik sinir ağı (örneğin insan beyninin hesap yapması veya bir böceğin yemek araması), elektrik devresi veya mekanik cihazlar gibi.

Bilgisayar algoritmasına örnek verelim. Kullanıcının girdiği dört sayının ortalamasını görüntüleyen algoritmayı yazalım:

A1 --> Sayaç=0 (Sayaç'ın ilk sayısı 0 olarak başlar.)

A2 --> Sayı=?: T=T+Sayı (Sayıyı giriniz. T'ye sayıyı ekle ve T'yi göster.)

A3 --> Sayaç=Sayaç+1 (Sayaç'a 1 ekle ve sayacı göster.)

A4 --> Sayaç&lt;4 ise A2'ye git. (Eğer sayaç 4'ten küçükse Adım 2'ye git.)

A5 --> O=T/4 (Ortalama için T değerini 4'e böl)

A6 --> O'yu göster. (Ortalamayı göster.)

İkinci dereceden ax² + bx + c = 0 biçiminde bir denklemin tüm köklerini bulmak için algoritma yazalım:

**Maddenin ana başlıkları:** Tarihi · Uygulama · Hukuki Konular · 1950'den Sonraki Tarihi · Algoritmalara eleştirel yaklaşımlar · Önemli algoritma türleri

**Komşu kavramlar:**

- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Bilgisayar bilimi](https://tr.wikipedia.org/wiki/Bilgisayar_bilimi) — Bilgisayar bilimi, bilgisayarların tasarımı ve kullanımı için temel oluşturan teori, deney ve mühendislik çalışmasıdır.
- [Programlama](https://tr.wikipedia.org/wiki/Programlama) — Programlama ya da diğer adı ile yazılımlama (İngilizce: programming), bilgisayarın donanıma nasıl davranacağını anlatan, bilgisayara yön veren komutlar, kelimeler, aritmetik işlemlerdir.
- [Programlama dili](https://tr.wikipedia.org/wiki/Programlama_dili) — Programlama dili, yazılımcının bir algoritmayı ifade etmek amacıyla, bir bilgisayara ne yapmasını istediğini anlatmasının tektipleştirilmiş yoludur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Algoritma) · CC BY-SA 4.0 — Görsel: Arthur Baelde · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GCD_through_successive_subtractions.svg)*

---

## 2. Algokrasi

![Algokrasi](../../assets/lessons/government_by_algorithm.webp)

Algokrasi (Algoritma ile yönetim), özellikle yapay zeka ve blok zinciri gibi teknolojiler başta olmak üzere, bilgisayar algoritmalarının yasal düzenlemelerde, kanun yapımında ve genellikle ulaşım veya tapu kaydı gibi günlük yaşamın herhangi bir yerinde kullanıldığı alternatif bir hükûmet veya sosyal düzen biçimidir. "Algoritma ile yönetim" terimi, 2013 yılında akademik literatürde “Algoritmik Yönetim'e” alternatif olarak ortaya çıkmıştır. İlgili bir terim olan "Algoritmik Düzenleme", standart belirleme ve davranışın hesaplama algoritmaları aracılığıyla izlenmesi veya değiştirilmesi olarak tanımlanır - yargının otomasyonu da bu kapsamda bulunmaktadır.

Algoritma ile yönetim, e-devlet literatüründe ve geleneksel kamu yönetimi uygulamalarında yer almayan yeni zorluklar ortaya çıkarmaktadır. Bazı kaynaklar, bilginin etkin kullanımıyla hükmeden varsayımsal bir hükûmet biçimi olan siberokrasi ile algoritmik yönetim arasında bir ilişki kurar, ancak algoritmalar bilgiyi işlemenin tek yolu değildir. Nello Cristianini ve Teresa Scantamburlo, bir insan toplumu ile belirli düzenleme algoritmalarının (itibara dayalı puanlama gibi) birleşiminin bir sosyal makine oluşturduğunu savunur.

**Komşu kavramlar:**

- [Algoritma](https://tr.wikipedia.org/wiki/Algoritma) — Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol.
- [Yönetim](https://tr.wikipedia.org/wiki/Y%C3%B6netim) — Bir devletin yönetimi, devleti kontrol eden idari bürokrasi içinde yer alan yasamacılar, idareciler ve hakimlere karşılık gelir.
- [Yapay zeka](https://tr.wikipedia.org/wiki/Yapay_zeka) — Yapay zekâ (İngilizce: Artificial intelligence, AI); hesaplama sistemlerinin öğrenme, akıl, problem çözme, algılama ve karar verme gibi tipik olarak insan zekâsıyla ilişkilendirilen görevleri yerine getirme yeteneğidir.
- [Blok zinciri](https://tr.wikipedia.org/wiki/Blok_zinciri) — Blok zinciri, blokzincir ya da özgün İngilizce tabiriyle blockchain, kriptografi kullanılarak bağlanan ve güvenli hale getirilen, bloklar adı verilen, sürekli büyüyen bir kayıt listesidir.
- [Yargı](https://tr.wikipedia.org/wiki/Yarg%C4%B1) — Yargı (yargı kolu veya yargı sistemi olarak da bilinir), yasal anlaşmazlıkları/uyuşmazlıkları karara bağlayan ve yasal davalarda yasayı yorumlayan, savunan ve uygulayan mahkemeler sistemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Algokrasi) · CC BY-SA 4.0 — Görsel: Geysirhead · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AlgorithmicGovernance.svg)*

---

## 3. Akış şeması

![Akış şeması](../../assets/lessons/flowchart.webp)

Akış şeması algoritmaları ve işlemleri birbirine oklarla bağlı değişik tiplerdeki kutular içerisinde gösteren yaygın bir şema tipidir. Akış şemaları çeşitli alanlardaki işlem ve uygulamaların yönetilmesi, belgelendirilmesi, tasarlanması ve çözümlenmesinde kullanılır.

Süreç akışını belgelemek için oluşturulan ilk metot olan "akış süreç şeması" Frank Gilbreth tarafından ASME (Amerikalı Mekanik Mühendisleri Topluluğu) üyelerine 1921'de sunulmuştur. Gilbreth'in araçları endüstri mühendisliği uygulaması yerini edinmiştir. 1930'ların başlarında, endüstri mühendisi olana Allan H. Mogensen New York'ta iş dünyasında kullanılmak üzere bazı endüstriyel uygulamaların eğitimini vermeye başladı.

### 🔎 Tarihi

Süreç akışını belgelemek için oluşturulan ilk metot olan "akış süreç şeması" Frank Gilbreth tarafından ASME (Amerikalı Mekanik Mühendisleri Topluluğu) üyelerine 1921'de sunulmuştur. Gilbreth'in araçları endüstri mühendisliği uygulaması yerini edinmiştir. 1930'ların başlarında, endüstri mühendisi olana Allan H. Mogensen New York'ta iş dünyasında kullanılmak üzere bazı endüstriyel uygulamaların eğitimini vermeye başladı.

**Maddenin ana başlıkları:** Tarihi

**Komşu kavramlar:**

- [Algoritma](https://tr.wikipedia.org/wiki/Algoritma) — Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ak%C4%B1%C5%9F_%C5%9Femas%C4%B1) · CC BY-SA 4.0 — Görsel: ImYourTurboLover · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Total_Eclipse_of_the_Heart_flowchart_lyrics.png)*

---

## 4. E-devlet

![E-devlet](../../assets/lessons/e_government.webp)

E-Devlet (Elektronik devlet), kamu yönetiminde bilgi ve iletişim teknolojilerinin kullanımıdır.

E-Devlet kavramının idari boyutu kamu kurum ve kuruluşları ve yerel yönetim birimlerin kamusal nitelikteki bilgi ve hizmetleri bilgi ve iletişim teknolojilerini kullanarak vatandaşlara ve kamu yönetiminin diğer paydaşlarına sunmasını içerir. Kavramın siyasi boyutu ise bilgi ve iletişim teknolojilerinin kamu yönetiminde katılımı ve şeffaflığı, yönetimin denetimini ve hesap verirliğini artıracak yönde kullanılmasını ifade eder.

E-Devlet, bilgi ve iletişim teknolojileri aracılığıyla ayakta duracak olan yeni bir devlet anlayışının ifadesi olarak değerlendirilir ve devletin gerek yapısal gerek zihinsel dönüşümünü gerekli kılan bir model olarak kabul görmüştür.

### 🔎 Kavramın yazımı

E-Devlet kavramı birçok kaynakta cümle içinde kasıtlı olarak ilk "e" harfi küçük, "d" harfi ise büyük olarak "e-Devlet" şekinde yazılmaktadır. E harfinin küçük yazılması, e'nin simgelediği elektronik sözcüğü ile ifade edilen teknolojilerin sadece bir araç

olduğunu anlatır. Büyük harfle yazılan "D" harfi ise asıl amacı, yani devlet idaresinin gerek örgüt gerek zihniyet anlamında dönüşümünü simgeler.

### 🔎 Kavramın ana kategorileri

Devletten devlete, iki kamu kurumu arasında bilgi ve iletişim teknolojileri yolu ile hareket eden bilgi ve hizmetleri ifade eder. Örneğin iki kamu kurumunun ortak veritabanı kullanması.

Devletten vatandaşa; kamu kurumunun tek bir vatandaşa veya bir grup vatandaşa kamusal bilgi ve hizmetleri bilgi ve iletişim teknolojilerini kullanarak sunmasıdır. Örneğin, kamu kurumunun sağladığı mobil platform üzerinden vatadaşın vergisini ödeyebilmesi.

Devletten özel sektöre/iş dünyasına kamu kurumunun özel sektör birimlerine bilgi ve iletişim teknolojilerini kullanarak bilgi ve hizmet sunmasıdır. Örneğin ihale ilanlarının kamu kurumunun web sitesi üzerinde sunulması.

Vatandaştan vatandaşa; kamusal bilginin vatandaşlar arası değiş tokuşu sürecinde bilgi ve iletişim teknolojilerinin kullanılmasıdır.

**Maddenin ana başlıkları:** Kavramın yazımı · Kavramın ana kategorileri · İyimser ve kötümser yaklaşımlar

**Komşu kavramlar:**

- [Kamu yönetimi](https://tr.wikipedia.org/wiki/Kamu_y%C3%B6netimi) — Kamu yönetimi, işlevsel anlamda kamu politikaları belirleme ve uygulama, yapısal anlamda ise devletin örgütsel yapısını ifade eder.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/E-devlet) · CC BY-SA 4.0 — Görsel: Ahmed aboelfotoh22 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Egyptian_E-government_portal.png)*

---

## 📝 Çalışma Soruları

1. **Algoritma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Algoritma** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Algoritma** ile **Matematik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Algokrasi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Algokrasi** ile **Algoritma** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Akış şeması** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Akış şeması** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Akış şeması** ile **Algoritma** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **E-devlet** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **E-devlet** maddesinin «Kavramın yazımı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **E-devlet** ile **Kamu yönetimi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Algoritma**, **Algokrasi**, **Akış şeması**, **E-devlet** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Algoritmik Yönetişim Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Algoritmik Yönetişim: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Algoritmik Yönetişim: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Algoritmik Yönetişim: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Algoritmik Yönetişim: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Algoritmik Yönetişim: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Algoritmik Yönetişim: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
