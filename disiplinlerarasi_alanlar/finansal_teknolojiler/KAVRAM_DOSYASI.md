[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Finansal Teknolojiler (FinTech) — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Finans teknolojisi** | Financial technology | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Mobil ödeme** | Mobile payment | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 28.483 |
| 3 | **Temassız ödeme** | Contactless payment | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Dijital bankacılık** | Digital banking | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Finansal Teknolojiler FinTech"])
    B --> K1["Finans teknolojisi"]
    K1 -.-> K1_1("Teknoloji")
    K1 -.-> K1_2("Finansal hizmetler")
    B --> K2["Mobil ödeme"]
    K2 -.-> K2_1("Mobil bankacılık")
    K2 -.-> K2_2("Banka")
    B --> K3["Temassız ödeme"]
    K3 -.-> K3_1("Kredi")
    K3 -.-> K3_2("Banka")
    B --> K4["Dijital bankacılık"]
    K4 -.-> K4_1("Banka")
    K4 -.-> K4_2("Bankacılık")
```

---

## 1. Finans teknolojisi

![Finans teknolojisi](../../assets/lessons/financial_technology.webp)

Finans teknolojisi, fintech veya fintek, finansal hizmetlerin sunumunda geleneksel finansal yöntemlerle rekabet etmeyi amaçlayan bir teknoloji ve yeniliktir. Finans teknolojisi, finans alanındaki faaliyetleri iyileştirmek için teknolojiyi kullanan gelişmekte olan bir sektördür. Akıllı telefonların mobil bankacılık, yatırım, borçlanma hizmetleri ve kripto para birimi için kullanılması, finansal hizmetleri genel halk için daha erişilebilir hale getirmeyi amaçlayan teknolojilere örneklerdir. Finansal teknoloji şirketleri, hem yeni girişim şirketleri hem de mevcut finans şirketleri tarafından sağlanan finansal hizmetlerin kullanımını değiştirmeye veya geliştirmeye çalışan yerleşik finansal kuruluşlardan ve teknoloji şirketlerinden oluşmaktadır.

Terimin belgelenmiş ilk kullanımı 1967 yılına kadar uzanmaktadır ve The Boston Globe'da "Yeni Finansal Teknolojiler - İlk Para Kaynağı" başlıklı bir makalede ortaya çıkmıştır. Bu makale, Computer Control Company'nin eski yöneticileri tarafından kurulan ve finansal teknoloji endüstrisindeki girişimlere risk sermayesi ve sektörel deneyim sunmayı amaçlayan bir yatırım şirketini anlatıyordu. Terim, 1990'ların başında Citicorp yönetim kurulu başkanı John Reed'in, finans sektöründe teknolojik iş birliğini geliştirmek amacıyla Citigroup öncülüğünde kurulan Finansal Hizmetler Teknoloji Konsorsiyumu'nu tanımlamak için kullanmasıyla yaygınlık kazanmıştır.

Fintech şirketleri geleneksel finansal hizmetleri bozmayı hedeflediklerinden, bazıları büyümeye, uyumluluktan, güvenlikten ve tüketici korumasından daha fazla öncelik verdikleri için eleştirildi.

**Komşu kavramlar:**

- [Teknoloji](https://tr.wikipedia.org/wiki/Teknoloji) — Teknoloji ya da uygulayım bilimi, (Yunanca: τέχνη, tekno; "zanaat, beceri, el sanatları"; Yunanca: -λογία; -loji) İnsanlığın, içinde bulunduğu koşullarla baş etmedeki yetersizliğini gidermek üzere faydalanabileceği…
- [Finansal hizmetler](https://tr.wikipedia.org/wiki/Finansal_hizmetler) — Finansal hizmetler, finans sektörünün sağladığı ekonomik hizmetlerdir.
- [Akıllı telefon](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_telefon) — Akıllı telefon (İngilizce: smartphone), cep telefonunun sağladığı klasik özelliklere, bilgisayar dünyasının bir ürünü olan PDA'lerin özelliklerinin de eklenmesiyle tasarlanan gelişmiş mobil iletişim cihazıdır.
- [Mobil bankacılık](https://tr.wikipedia.org/wiki/Mobil_bankac%C4%B1l%C4%B1k) — Mobil bankacılık, bir banka veya başka bir finans kurumu tarafından sunulan bir hizmettir.
- [Yatırım](https://tr.wikipedia.org/wiki/Yat%C4%B1r%C4%B1m) — Yatırım, belirli bir kaynağın ya da değerin, gelir sağlamak amacıyla kalıcı bir biçimde kullanılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Finans_teknolojisi) · CC BY-SA 4.0 — Görsel: Daniele Pieroni · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Luchtfoto_van_Lower_Manhattan.jpg)*

---

## 2. Mobil ödeme

![Mobil ödeme](../../assets/lessons/mobile_payment.webp)

Mobil ödeme (Mobil para, mobil para transferi ve mobil cüzdan olarak da bilinir) mobil bankacılık'da en yaygın ödeme şekilleri'nden biridir. Genel olarak finansal düzenlemeler altında işletilir. Dijital cüzdanın ana sınıfı olarak mobil cihazdan veya bir mobil cihaz aracılığıyla gerçekleştirilir. Nakit ödeme, çek ya da kredi kartları yerine, geniş bir hizmet yelpazesi, dijital ya da sabit mallar için akıllı telefon kullanabilir. Madeni para temelli para sistemleri kullanmanın konseptinin uzun bir geçmişi olmasına rağmen, sadece bu tür sistemleri destekleyen teknoloji yaygın olarak kullanılmaya başlanır.

Mobil ödeme dünyada farklı şekillerde benimseniyor. 2008'de, mobil ödemelerin her türü için birleşik pazarın, 2013 yılına kadar dünya genelinde 600 milyar dolardan fazla idi. Yakın alan iletişimi (NFC) ve temassız kartlarla para transferlerini kullanan temassız ödemeler hariç, mal ve hizmetlere yönelik mobil ödeme pazarı 2013 yılına kadar 300 milyar doları aştı. Mobil para hizmetlerine yapılan yatırımın önümüzdeki iki yıl boyunca dünya genelinde % 22,2 oranında artması bekleniyor. Asya ve Afrika, teknolojik yeniliklerle mobil para birimi için belirgin bir büyüme gösterecek ve 2018 yılına kadar öne çıkan eğilimler olarak ortaya çıkan birlikte çalışabilirlik üzerinde yoğunlaşacak. Birçok büyük şirketler mobil yazılımlar tanıtmış, şu anda PayPal, Android Pay, Apple Pay, Apple Wallet, Google Wallet, Microsoft Pay gibi yazılımlar yaygın kullanılır.

Mobil Ödemeler, Avrupa Ödemeler Konseyi (EPC) 'ya göre yeni büyüme fırsatları elde etmek için PSP'ler ve diğer piyasa katılımcıları için önemli bir araç haline geliyor.

### 🔎 Modeller

Mobil ödemeler için beş temel model bulunmaktadır:

Taşıyıcı faturalandırma (Premium SMS veya doğrudan operatör faturalandırması)

Gerçek zamanlı olarak neredeyse gerçek zamanlı olarak alıcılar arasındaki banka hesapları arasında doğrudan transferler (banka liderliğindeki model, hem banka içi hem de bankalar arası banka havaleleri ödemeleri ve mobil operatör agnostik)

### 🔎 Cep cüzdanları

PayPal, Amazon Pay, Apple Pay, Apple Wallet, Microsoft Cüzdan ve Google Wallet gibi çevrimiçi cüzdanları var.

Kullanıcı kaydeder, telefon numaralarını girer ve sağlayıcı kendisine bir PIN ile bir SMS gönderir.

Kullanıcı, alınan PIN'i girerek numarayı doğruluyor.

Kullanıcı kredi kartı bilgilerini veya gerekirse başka bir ödeme yöntemini girer (hesap zaten eklenmişse gerekmez) ve ödemeyi onaylar.

Kullanıcı kimlik doğrulaması yapmak için PIN'ini girer ve ödemeyi onaylar

Bir PIN istemek, ödemeler için başarı oranını (dönüşüm) düşürdüğü bilinmektedir. Bu sistemler direkt olarak entegre edilebilir veya birleşik bir mobil web ödeme platformu aracılığıyla operatör ve kredi kartı ödemeleri ile birleştirilebilir.

**Maddenin ana başlıkları:** Modeller · Cep cüzdanları · Kredi kartı · Taşıyıcı fatura

**Komşu kavramlar:**

- [Mobil bankacılık](https://tr.wikipedia.org/wiki/Mobil_bankac%C4%B1l%C4%B1k) — Mobil bankacılık, bir banka veya başka bir finans kurumu tarafından sunulan bir hizmettir.
- [Banka](https://tr.wikipedia.org/wiki/Banka) — Banka, faizle para alınıp verilebilen, kredi, iskonto, kambiyo işlemleri yapan, kasalarında para, değerli belge, eşya saklayan ve bunun dışındaki diğer ticari, finansal ve ekonomik etkinliklerde bulunan kuruluşlara…
- [Bankacılık](https://tr.wikipedia.org/wiki/Bankac%C4%B1l%C4%B1k) — Banka, faizle para alınıp verilebilen, kredi, iskonto, kambiyo işlemleri yapan, kasalarında para, değerli belge, eşya saklayan ve bunun dışındaki diğer ticari, finansal ve ekonomik etkinliklerde bulunan kuruluşlara…
- [Ödeme şekilleri](https://tr.wikipedia.org/wiki/%C3%96deme_%C5%9Fekilleri)
- [Dijital cüzdan](https://tr.wikipedia.org/wiki/Dijital_c%C3%BCzdan) — Dijital cüzdan bir çevrimiçi cüzdan, çevrimiçi hizmet sağlayıcı veya bilgisayar programıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Mobil_%C3%B6deme) · CC BY-SA 4.0 — Görsel: World Bank (2021) – with minor processing by Our World in Data · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mobile_money_account_usage,_World,_2022_(cropped).svg)*

---

## 3. Temassız ödeme

![Temassız ödeme](../../assets/lessons/contactless_payment.webp)

Temassız ödeme, kullanıcı ödeme aracı (kredi kartları, banka kartları, temassız kartlar, akıllı telefonlar ve diğer mobil cihazlar da dahil) ve POS cihazı arasında temas olmadan yapılan ödeme işlemlerine verilen isimdir. Temassız ödeme işleminde, kullanıcı temassız kartını veya temassız ödeme yapabilen (NFC özellikli) telefonunu işyeri POS cihazına yakın mesafede (maksimum 4 santimetre uzaklık) tutar ve ödeme bilgileri kablosuz olarak (radyo frekansı ile tanımlama - RFID) gönderilir. Samsung Pay, Apple Pay, Google Pay, Fitbit Pay veya herhangi bir banka mobil uygulaması kullanılır.

Temassız ödeme kabul eden işyerlerinde POS terminal üzerinde temassız dalga işareti ve/veya «Contactless» ifadesi yer alır.

COVID-19 pandemisi ile birlikte yaygınlaşan temassız ödeme, bireylerin geliri, finansal okuryazarlığı ve eğitim düzeyindeki artışa paralel tercih konusu olmaktadır.

**Komşu kavramlar:**

- [Kredi](https://tr.wikipedia.org/wiki/Kredi) — Kredi, bir tarafın diğer tarafa para veya kaynak sağlamasına izin veren ve ikinci tarafın birinci tarafa hemen geri ödeme yapmadığı borç ve güvendir.
- [Banka](https://tr.wikipedia.org/wiki/Banka) — Banka, faizle para alınıp verilebilen, kredi, iskonto, kambiyo işlemleri yapan, kasalarında para, değerli belge, eşya saklayan ve bunun dışındaki diğer ticari, finansal ve ekonomik etkinliklerde bulunan kuruluşlara…
- [Temassız kart](https://tr.wikipedia.org/wiki/Temass%C4%B1z_kart) — Temassız akıllı kart, temassız 13.56 MHz kimlik bilgisi olan standart kredi kartı boyutundaki bir karttır.
- [Akıllı telefon](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_telefon) — Akıllı telefon (İngilizce: smartphone), cep telefonunun sağladığı klasik özelliklere, bilgisayar dünyasının bir ürünü olan PDA'lerin özelliklerinin de eklenmesiyle tasarlanan gelişmiş mobil iletişim cihazıdır.
- [Mobil cihaz](https://tr.wikipedia.org/wiki/Mobil_cihaz) — Mobil cihaz, elinde tutabilmek ve kullanabilmek için yeterince küçük olan bir bilgisayardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Temass%C4%B1z_%C3%B6deme) · CC BY-SA 4.0 — Görsel: AmarinderBrar · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Contactless_Payment_Card_opened_to_show_RF_antenna.jpg)*

---

## 4. Dijital bankacılık

![Dijital bankacılık](../../assets/lessons/digital_banking.webp)

Dijital bankacılık, telefon bankacılığı ve çevrimiçi bankacılığ'ın daha gelişmiş bir türüdür. Burada bankacılık hizmetleri internet üzerinden verilmektedir. Dijital bankacılık, bankacılık ürünlerini sunmak ve işlem sağlamak için yüksek düzeyde süreç otomasyonu, mobil uygulama, mobil ödeme ve web tabanlı hizmetler içerir. Kullanıcıların finansal verilere masaüstü, mobil ve ATM hizmetleri aracılığıyla erişmesini sağlar.

**Komşu kavramlar:**

- [Banka](https://tr.wikipedia.org/wiki/Banka) — Banka, faizle para alınıp verilebilen, kredi, iskonto, kambiyo işlemleri yapan, kasalarında para, değerli belge, eşya saklayan ve bunun dışındaki diğer ticari, finansal ve ekonomik etkinliklerde bulunan kuruluşlara…
- [Bankacılık](https://tr.wikipedia.org/wiki/Bankac%C4%B1l%C4%B1k) — Banka, faizle para alınıp verilebilen, kredi, iskonto, kambiyo işlemleri yapan, kasalarında para, değerli belge, eşya saklayan ve bunun dışındaki diğer ticari, finansal ve ekonomik etkinliklerde bulunan kuruluşlara…
- [Telefon bankacılığı](https://tr.wikipedia.org/wiki/Telefon_bankac%C4%B1l%C4%B1%C4%9F%C4%B1) — Telefon bankacılığı, bir banka veya başka bir finans kurumu tarafından, müşterilerin bir banka şubesine veya ATM'ye gitmesine gerek kalmadan bir dizi finansal işlemi telefon üzerinden gerçekleştirmelerini sağlayan bir…
- [Mobil uygulama](https://tr.wikipedia.org/wiki/Mobil_uygulama) — Mobil uygulama, akıllı telefon, tablet bilgisayar ve akıllı saat gibi mobil cihazlarda çalışması için hazırlanmış uygulama yazılımı.
- [Mobil ödeme](https://tr.wikipedia.org/wiki/Mobil_%C3%B6deme) — Mobil ödeme (Mobil para, mobil para transferi ve mobil cüzdan olarak da bilinir) mobil bankacılık'da en yaygın ödeme şekilleri'nden biridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dijital_bankac%C4%B1l%C4%B1k) · CC BY-SA 4.0 — Görsel: Frap · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bank_account_(UML_class_diagram).svg)*

---

## 📝 Çalışma Soruları

1. **Finans teknolojisi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Finans teknolojisi** ile **Teknoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Mobil ödeme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Mobil ödeme** maddesinin «Modeller» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Mobil ödeme** ile **Mobil bankacılık** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Temassız ödeme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Temassız ödeme** ile **Kredi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Dijital bankacılık** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Dijital bankacılık** ile **Banka** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Finans teknolojisi**, **Mobil ödeme**, **Temassız ödeme**, **Dijital bankacılık** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Finansal Teknolojiler (FinTech) Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Finansal Teknolojiler (FinTech): Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Finansal Teknolojiler (FinTech): Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Finansal Teknolojiler (FinTech): İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Algoritmik Piyasa Yapıcılığı (Market Making), Limit Emir Defteri Dinamiği ve Yüksek Frekanslı İşlemler (HFT)](04_Arastirma_ve_Bitirme/arastirma_algoritmik_piyasa_yapiciligi_ve_yuksek_frekansli_hft.md)
- [Lisansüstü ve Akademik Kariyer — Finansal Teknolojiler (FinTech): Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Finansal Teknolojiler (FinTech): Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
