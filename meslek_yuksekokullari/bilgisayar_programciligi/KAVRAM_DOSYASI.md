[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Bilgisayar Programcılığı — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Programlama** | Computer programming | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 15.416 |
| 2 | **Kaynak kodu** | Source code | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 207.390 |
| 3 | **Programlama dili** | Programming language | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 9.932.362 |
| 4 | **Ada Lovelace** | Ada Lovelace | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Bilgisayar Programcılığı"])
    B --> K1["Programlama"]
    K1 -.-> K1_1("Yazılım")
    K1 -.-> K1_2("İngilizce")
    B --> K2["Kaynak kodu"]
    K2 -.-> K2_1("İngilizce")
    K2 -.-> K2_2("Yazı")
    B --> K3["Programlama dili"]
    K3 -.-> K3_1("Yazılım")
    K3 -.-> K3_2("Algoritma")
    B --> K4["Ada Lovelace"]
    K4 -.-> K4_1("Londra")
    K4 -.-> K4_2("Matematik")
```

---

## 1. Programlama

![Programlama](../../assets/lessons/computer_programming.webp)

Programlama ya da diğer adı ile yazılımlama (İngilizce: programming), bilgisayarın donanıma nasıl davranacağını anlatan, bilgisayara yön veren komutlar, kelimeler, aritmetik işlemlerdir. Diğer bir tanımla programlama, bilgisayar programlarının yazılması, test edilmesi ve bakımının yapılması sürecine verilen isimdir.

Programlama, bir programlama dilinde yapılır. Bu programlama dili Java ve C# gibi yüksek seviyede bir dil olabileceği gibi C, assembly ve bazı durumlarda makine dili de olabilir. Yazılan kaynak kodu genellikle bir derleyici ve bağlayıcı yardımıyla belirli bir sistemde çalıştırılabilir hale getirilir. Ayrıca kaynak kodu, bir yorumlayıcı yardımıyla derlemeye gerek duyulmadan satır satır çalıştırılabilir. Derleyici, yazılan programları okuyup içerisinde mantıksal veya yazımsal hatalar olup olmadığını bulan, bulduğu hataları kullanıcıya göstererek programın düzeltilmesine yardım eden, hata yoksa programı çalıştırıp sonucunu gösteren, ayrıca çeşidine göre pek çok başka özelliği barındırabilen (bir değişkenin üzerine fare ile gelindiğinde değişkenin özelliklerini gösterme, fonksiyonun üzerine gelindiğinde kod içerisinde fonksiyonu bulup yazıldığı satıra gidebilme, kodların daha kolay okunabilmesi için etiketler yardımıyla kodları toparlayacak bölgeler oluşturabilme vb.) birer platformdur.

Programcılar genelde programlamayı gerçek hayata benzetirler. Bir program yazmak veya bir problemi çözmek için öncelikle komutları unutmak ve çözümü gerçek hayatta yapıyormuş gibi düşünmek gerekir. Onlara göre komutlar sadece araçtır.

### 🔎 Programlamanın Önemi

Proglamlama veya yazılım günlük hayatta oldukça işlevseldir.Örneğin bilgisiyar,telefon ve diğer devre kart benzerilerin işlevselliği için programlanır, aynı zamanda bireyin işlerin kolaylaştırmasına ve hızlıca çözüme ulaşmasına katkıda bulunur.Genelde iş dünyasında üretkenliği ve çalışma performansını üst düzeye taşır.Birçok insan kendi PCB kartına sahip(baskı kartı) olan insanlar internetten açık kaynaklı kodlara erişerek(veya kendi yazar)kendi devre kartını yaparak birçok proje yapılabilir imkanı sağlar, örneğin birey kendi DIY (ing "Do İt Yourself") yani "kendin yap" adı altında bireyin kendi imkanlarıyla devre kart programlayabilir.

### 🔎 Programlama dilleri Örnekleri

python,yapısı gereği hızlı, basit, sade ve kullanıcı dostu olmasıyla hatırlanır.basit işlemler için idealdir.python'da nesneye yönelik programlama yani OOP bulunur ve bu da python'nun ünlenmesine yardımcı oldu, aynı zamanda python yorumlayıcı bir dildir.

java yapısı gereği ortalama bir hızda olup aynı zamanda derleyici bir dildir, genelde java her yerde olunması ve yüksek seviyeli olmasıyla oldukça beğenilen bir programlama dilidir.genelde bazı bireyler için java zor olabilir, zor ve yüksek seviyeli bir dil olduğundan dolayı öğrenim açısından yazılımcılığa yeni başlayan bireylere önerilmez.

C++ kullanıcıları zorlayan, anlaşılması zor olan ve derleyici olmasıyla bilinir,C programlama dilinin bir üst versiyonudur ve C de olamayan özellikler C++ da bulunur ancak arasında neredeyse çok bir fark yoktur.C++ en çok işletim sistemlerinde kullanılır.

**Maddenin ana başlıkları:** Programlamanın Önemi · Programcılığın katkıları · Programlama dilleri Örnekleri

**Komşu kavramlar:**

- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Aritmetik](https://tr.wikipedia.org/wiki/Aritmetik) — Aritmetik; matematiğin sayılar arasındaki ilişkiler ile sayıların problem çözmede kullanımı ile ilgilenen dalı.
- [Programlama dili](https://tr.wikipedia.org/wiki/Programlama_dili) — Programlama dili, yazılımcının bir algoritmayı ifade etmek amacıyla, bir bilgisayara ne yapmasını istediğini anlatmasının tektipleştirilmiş yoludur.
- [Java](https://tr.wikipedia.org/wiki/Java) — Java; Sun Microsystems mühendislerinden James Gosling tarafından geliştirilmeye başlanmış açık kaynak kodlu, nesneye yönelik, platform bağımsız, yüksek verimli, çok işlevli, yüksek seviye, hem yorumlanan hem de…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Programlama) · CC BY-SA 4.0 — Görsel: Joonspoon · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Programmer_writing_code_with_Unit_Tests.jpg)*

---

## 2. Kaynak kodu

![Kaynak kodu](../../assets/lessons/source_code.webp)

Kaynak kodu (İngilizce: source code), yazılımı oluşturan yazıdır. Kaynak kod, herhangi bir yazılımın işlenip makine diline çevrilmeden önce insanların okuyup üzerinde çalışabildiği programlama diliyle yazılmış halidir. Kaynak kod bir tümleşik geliştirme ortamında açılabilir, derlenebilir, çalışabilir kaynak kod dosyalarının tümü birleştirilip, hedef bilgisayarlarda kullanılabilir hale getirilebilir.

Ürün ve hizmet sırlarının kullandıkları yazılımda kayıtlı olduğunu düşünen kâr amaçlı kuruluşlar ekseriyetle ürünlerinin kaynak kodlarını gizlerler. Kaynak kodu gizlenmeyen yazılımlar 'açık kaynak', 'özgür yazılım' gibi isimlerle anılır. Özgür yazılıma örnekler GNU/Linux işletim sistemi ve "Eclipse" tümleşik geliştirme ortamıdır. Birçok kâr amaçlı kurum da güven, "good-will" kazanmak, irdeleme ve kullanım kolaylığı sağlamak veya özgür yazılım ekler üretimine olanak vermek gibi amaçlarla yazılımlarını açık kaynak hale getirmişlerdir.

**Maddenin ana başlıkları:** Örnekler

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Yazı](https://tr.wikipedia.org/wiki/Yaz%C4%B1) — Yazı, belirli işaretler kullanılarak kişiler arasında görsel tabanlı iletişim kurulmasını sağlayan bir araçtır.
- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Makine dili](https://tr.wikipedia.org/wiki/Makine_dili) — Makine dili (İngilizce: machine code ya da machine language), bir işlemcinin doğrudan yürütebildiği ikilik (bit) dizilerinden oluşan en alt düzey programlama dilidir.
- [Programlama dili](https://tr.wikipedia.org/wiki/Programlama_dili) — Programlama dili, yazılımcının bir algoritmayı ifade etmek amacıyla, bir bilgisayara ne yapmasını istediğini anlatmasının tektipleştirilmiş yoludur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kaynak_kodu) · CC BY-SA 4.0 — Görsel: No machine-readable author provided. Tysto assumed (based on… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Html-source-code.png)*

---

## 3. Programlama dili

![Programlama dili](../../assets/lessons/programming_language.webp)

Programlama dili, yazılımcının bir algoritmayı ifade etmek amacıyla, bir bilgisayara ne yapmasını istediğini anlatmasının tektipleştirilmiş yoludur. Programlama dilleri, yazılımcının bilgisayara hangi veri üzerinde işlem yapacağını, verinin nasıl depolanıp iletileceğini, hangi koşullarda hangi işlemlerin yapılacağını tam olarak anlatmasını sağlar.

Şu ana kadar 250'den fazla programlama dili geliştirilmiştir. Bunlardan bazıları Pascal, Basic, C, C#, C++, Java, JavaScript, Cobol, Perl, PHP, Python, Ada, Fortran, Delphi ve Swift'tir.

Donanım ve yazılımın bir veya daha fazla yapılandırması o programı çalıştırmak için bir tür yol sağlar. Programlama dili gerçekleniminde (implementasyon) iki temel yaklaşım vardır: Derleme ve yorumlama. Herhangi birini tekniği kullanarak bir programlama dili gerçeklemek mümkündür.

Genellikle donanım üzerinde çalışan programlama dilleri, yazılım ile yorumlananlardan daha hızlıdır. Yorumlanan programların performansını geliştirmek için anında derleme programları kullanılır. Derleyiciden gelen çıktı ya donanım tarafından ya da yorumlayıcı diye adlandırılan programlar tarafından çalıştırılır.

Cihaza komut göndermeyi sağlayan, verileri cihaza aktarma stilidir. Şu anda hemen hemen tüm yazılım dilleri İngilizcedir. Bazı uygulamaların dili ise İspanyolca olarak kullanılmaya başlanmıştır.

### 🔎 Gerçeklenim

Donanım ve yazılımın bir veya daha fazla yapılandırması o programı çalıştırmak için bir tür yol sağlar. Programlama dili gerçekleniminde (implementasyon) iki temel yaklaşım vardır: Derleme ve yorumlama. Herhangi birini tekniği kullanarak bir programlama dili gerçeklemek mümkündür.

Genellikle donanım üzerinde çalışan programlama dilleri, yazılım ile yorumlananlardan daha hızlıdır. Yorumlanan programların performansını geliştirmek için anında derleme programları kullanılır. Derleyiciden gelen çıktı ya donanım tarafından ya da yorumlayıcı diye adlandırılan programlar tarafından çalıştırılır.

Cihaza komut göndermeyi sağlayan, verileri cihaza aktarma stilidir. Şu anda hemen hemen tüm yazılım dilleri İngilizcedir. Bazı uygulamaların dili ise İspanyolca olarak kullanılmaya başlanmıştır.

**Maddenin ana başlıkları:** Gerçeklenim

**Komşu kavramlar:**

- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Algoritma](https://tr.wikipedia.org/wiki/Algoritma) — Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol.
- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.
- [BASIC](https://tr.wikipedia.org/wiki/BASIC) — BASIC (İngilizce: Beginner's All-Purpose Symbolic Instruction Code Türkçe: Yeni başlayanların çok amaçlı simgesel öğretim kodu) 1964'te John George Kemeny ve Thomas Eugene Kurtz tarafından New Hampshire, ABD'de icat…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Programlama_dili) · CC BY-SA 4.0 — Görsel: Esquivalience · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:C_Hello_World_Program.png)*

---

## 4. Ada Lovelace

![Ada Lovelace](../../assets/lessons/ada_lovelace.webp)

Augusta Ada King, Lovelace Kontesi (10 Aralık 1815, Londra - 27 Kasım 1852, Londra), Augusta Ada Byron adıyla doğan ve günümüzde yaygın olarak Ada Lovelace adıyla bilinen, İngiliz matematikçi ve yazardır. Esas olarak Charles Babbage'in erken dönem mekanik genel amaçlı bilgisayarı Analitik Makine üzerindeki çalışmaları ile bilinir. Makine hakkındaki notları, bir bilgisayar tarafından işlenmek üzere yazılan ilk algoritmayı içerir. Bundan dolayı genel kanı dünyanın ilk bilgisayar programcısı olduğudur.

Lovelace, şair olan Lord Byron ve Anne Isabella Byron çiftinin meşru tek çocuğu olarak 10 Aralık 1815'te doğmuştur. Byron'un diğer bütün çocukları gayrimeşru doğmuştur. Ada doğduktan bir ay sonra Lord Byron eşinden ayrıldı ve dört ay sonra İngiltere'yi terk etti. Ada'nın babası Ada henüz 8 yaşındayken Yunan Bağımsızlık Savaşı'nda hastalıktan öldü. Ada'nın annesi Lord Byron'a kızgındı ve onda delilik olarak gördüğü davranışları Ada'nın da geliştirmemesi için kızının matematiğe ve mantığa ilgisini destekledi. Buna rağmen, Ada'nın babasına ilgisi devam etti ve isteği üzerine öldüğünde babasının yanına gömüldü.

Ada, bilime şiirsel yaklaşımını ve kendisini analizci ve metafizikçi olarak tanımladı. Daha gençken, matematiksel yetenekleri, İngiliz matematikçi Charles Babbage ile süregelen bir iş ilişkisine ve arkadaşlığa, özellikle de Babbage'ın Analitik Motor üzerine çalışmalarına neden oldu.1842-1843 yılları arasında, İtalyan ordu mühendisi Luigi Menabrea'nın motor üzerine makalesini kendi ayrıntılı notlarıyla destekleyerek çevirdi. Bu notlar birçok insanın ilk bilgisayar programı olarak düşündüğü bir makine tarafından yapılması tasarlanan algoritmayı içerir.

### 🔎 Biyografisi

Şair George Gordon Byron ve Anne Isabella Byron çiftinin kızı Ada Lovelace 10 Aralık 1815'te doğdu. George Byron doğacak çocuğun erkek olmasını bekliyordu ve eşi bir kız çocuğu dünyaya getirdiğinde hayal kırıklığına uğradı. Ada'ya, Byron'ın üvey kız kardeşi Augusta Leigh'in ismi verildi ama Byron onu ‘Ada‘ adıyla andı. 16 Ocak 1816'da Isabella, George'un ısrarıyla, bir aylık Ada'yla beraber Kirkby Mallory'deki ailesinin evine gitti. İngiliz yasaları boşanma durumunda çocukların tüm vesayetini babaya verdiği halde, Byron kız kardeşinden Ada'nın durumu hakkında bilgilendirmesini istemek dışında hiçbir girişimde bulunmadı. İsteksiz olmasına rağmen 21 Nisan'da boşanma sözleşmesini imzaladı ve birkaç gün sonra da İngiltere'den ayrıldı. Bu acı ayrılığın yanı sıra, Isabella hayatı boyunca sürekli Byron'ın ahlaksız davranışlarıyla ilgili suçlamalarda bulundu.

### 🔎 Çalışmaları

Ada hayatı boyunca, mesmerizm ve frenoloji dahil olmak üzere bilimsel gelişmelere ve günün modasına güçlü bir ilgisi vardı. Babbage'le yaptığı ünlü çalışmasından sonra bile, diğer projelerde çalışmasını sürdürdü. Arkadaşı Woronzow Greig'e beynin nasıl düşünce ürettiğinin ve sinirlere duygularımızı nasıl aktardığının matematiksel bir modelini yaratmayı istediğini söyledi. Ne yazık ki bunu hiçbir zaman başaramadı. Ada'nın beyne olan ilgisi annesinden kalan uzun süredir kafasını meşgul eden deli olma ihtimalinden geliyordu. Bu proje üzerine araştırmasının bir parçası olarak, 1844'te elektrik mühendisi Andrew Crosse'yi elektrik deneylerini nasıl yaptığını öğrenmek için ziyaret etti. Aynı yıl, Karl Von Reichenbach'ın "Manyetizm Üzerine Araştırmalar" kitabı hakkında bir değerlendirme yazısı yazdı. Ama bu yazı ne yayınlandı ne de taslak geçmişin ilerlediği görüldü.

**Maddenin ana başlıkları:** Biyografisi · Çalışmaları · İlk Bilgisayar Programı · Kavramsal  Sıçrama · Katkılarının boyutları üzerine tartışmalar · Popüler kültürde Ada Lovelace · Anmalar

**Komşu kavramlar:**

- [Londra](https://tr.wikipedia.org/wiki/Londra) — Londra, İngiltere'nin ve Birleşik Krallık'ın başkenti ve en büyük şehridir.
- [Matematik](https://tr.wikipedia.org/wiki/Matematik) — Matematik (Yunanca μάθημα máthēma, "bilgi, çalışma, öğrenme"); sayılar, felsefe, uzay ve fizik gibi konularla ilgilenir.
- [Matematikçi](https://tr.wikipedia.org/wiki/Matematik%C3%A7i) — Bir matematikçi, genellikle matematik problemlerini çözmek için çalışmalarında kapsamlı bir matematik bilgisini kullanan kişidir.
- [Yazar](https://tr.wikipedia.org/wiki/Yazar) — Yazar, fikirleri iletmek, hisleri ve duyguları uyandırmak veya eğlendirmek için farklı yazı stilleri, türleri ve teknikleriyle yazılı kelimeler kullanan kişidir.
- [Charles Babbage](https://tr.wikipedia.org/wiki/Charles_Babbage) — Charles Babbage (d. 26 Aralık 1791 – ö. 18 Ekim 1871), İngiliz matematikçi, analitik filozof, makine mühendisi ve programlanabilir bilgisayar fikrini ortaya atan (proto-)bilgisayar bilimcisi mucit.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ada_Lovelace) · CC BY-SA 4.0 — Görsel: Antoine Claudet · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ada_Lovelace_daguerreotype_by_Antoine_Claudet_1843_-_cropped.png)*

---

## 📝 Çalışma Soruları

1. **Programlama** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Programlama** maddesinin «Programlamanın Önemi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Programlama** ile **Yazılım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kaynak kodu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kaynak kodu** maddesinin «Örnekler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Kaynak kodu** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Programlama dili** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Programlama dili** maddesinin «Gerçeklenim» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Programlama dili** ile **Yazılım** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Ada Lovelace** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Ada Lovelace** maddesinin «Biyografisi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Ada Lovelace** ile **Londra** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Programlama**, **Kaynak kodu**, **Programlama dili**, **Ada Lovelace** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Programlama Terminolojisi, Komut Satırı ve Teknik İngilizce Hazırlığı](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Algoritma Analizi, Bellek Modeli ve Programlamanın Temel Aksiyomları](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Veri Yapıları, Veritabanı, Web API ve Nesne Yönelimli Programlama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Sistem Programlama, Bulut-Yerel Uygulamalar ve Bitirme Projesi Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Yüksek Verimli Sistem Programlama, Bellek Güvenliği ve Donanım Uyumlu Mimariler](04_Arastirma_ve_Bitirme/arastirma_yuksek_verimli_sistem_programlama_ve_bellek_guvenligi.md)
- [Lisansüstü ve Akademik Kariyer — DGS ile Lisansa Geçiş, Yazılım Mühendisliği Literatürü ve Araştırma Yöntemleri](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Linux, Bulut ve Geliştirici Sertifikasyonları ile Profesyonel Kariyer Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
