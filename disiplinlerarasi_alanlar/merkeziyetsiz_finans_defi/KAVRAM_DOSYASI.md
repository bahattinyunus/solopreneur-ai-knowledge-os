[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Merkeziyetsiz Finans (DeFi) — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Merkeziyetsiz finans** | Decentralized finance | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Akıllı sözleşme** | Smart contract | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 14.704 |
| 3 | **Ethereum** | Ethereum | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Kripto para** | Cryptocurrency | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 47.002 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Merkeziyetsiz Finans DeFi"])
    B --> K1["Merkeziyetsiz finans"]
    K1 -.-> K1_1("Finans")
    K1 -.-> K1_2("Kripto para")
    B --> K2["Akıllı sözleşme"]
    K2 -.-> K2_1("Blok zinciri")
    K2 -.-> K2_2("Nick Szabo")
    B --> K3["Ethereum"]
    K3 -.-> K3_1("Kripto para")
    K3 -.-> K3_2("Blok zinciri")
    B --> K4["Kripto para"]
    K4 -.-> K4_1("Antik Yunanca")
    K4 -.-> K4_2("Kriptografi")
```

---

## 1. Merkeziyetsiz finans

![Merkeziyetsiz finans](../../assets/lessons/decentralized_finance.webp)

Merkeziyetsiz Finans (Decentralized Finance ya da kısaltılmış ismiyle DeFi), süreç içerisinde hiçbir merkezi bir yapı barındırmayan ve tamamıyla blokzinciri üzerinde çalışan yazılımların işleyişi yönettiği finans ekosistemidir. Kripto paraların popüler olmasıyla birlikte finansal ekosistem içerisinde popülerliği artmıştır.

DeFi, başta Ethereum olmak üzere herkese açık blok zincirlerindeki finansal hizmetler için kullanılan kapsayıcı bir terimdir. DeFi ile faiz kazanma, kredi kullanma, borç verme, sigorta satın alma, türev takası ve varlık takası gibi bankaların desteklediği hizmetlerin çoğundan yararlanmak mümkündür.

**Maddenin ana başlıkları:** Merkeziyetsiz finansın önemi · Avantajları · Dezavantajları · Verilen hizmetler

**Komşu kavramlar:**

- [Finans](https://tr.wikipedia.org/wiki/Finans) — Finans, para, döviz ve sermaye varlıklarının incelenmesi ve disiplinidir.
- [Kripto para](https://tr.wikipedia.org/wiki/Kripto_para) — Kripto para veya kısaca kripto (Antik Yunancadan, κρυπτός, kruptós, lit. "gizlenmiş, şifreli"), bir değişim aracı olarak çalışmak üzere, işlemleri güvence altına almak için matematiğin bir dalı olan kriptografi…
- [Ethereum](https://tr.wikipedia.org/wiki/Ethereum) — Ethereum, ERC-20 kod sistemi sayesinde birçok kripto para biriminin altyapısını oluşturan merkeziyetsiz ve açık kaynak kodlu bir blok zinciridir.
- [Finansal hizmetler](https://tr.wikipedia.org/wiki/Finansal_hizmetler) — Finansal hizmetler, finans sektörünün sağladığı ekonomik hizmetlerdir.
- [Hizmet](https://tr.wikipedia.org/wiki/Hizmet) — Hizmet, ekonomide fiziksel özelliğe sahip malın tersine, elle tutulamayan ve saklanması mümkün olmayan, insan ihtiyaçlarının giderilmesine yönelik olarak üretilen veya organize edilen, turizm, haberleşme, danışmanlık…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Merkeziyetsiz_finans) · CC BY-SA 4.0 — Görsel: Dennis Consorte · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SXSW_2022_-_Larry_Sharpe_at_Radix_booth_(decentralized_finance).jpg)*

---

## 2. Akıllı sözleşme

![Akıllı sözleşme](../../assets/lessons/smart_contract.webp)

Akıllı sözleşmeler (İngilizce: Smart contract) anonim taraflar arasındaki işlemleri ve anlaşmaları güvenilir ve tutarlı bir şekilde yürütülebilen, geriye dönük değişimin mümkün olmadığı bilgisayar programlarıdır. Merkezi otoriteye, yasal sisteme veya harici icra mekanizmasına ihtiyaç duymamaktadır Akllı sözleşmeler aracı kurum ve kuruluşları ortadan kaldırdığı için hızlı ve düşük maliyetlidir. Yazılımsal algoritmalar ile şifrelenip dağıtık defterlerde tutulduğu için yüksek güvenliklidir. Akıllı sözleşmeler blok zinciri kavramından ayrı düşünülemezse de ilk olarak 1990'ların başında avukat ve kriptoloji uzmanı Nick Szabo tarafından geliştirilmiştir. Madeni veya kağıt para ile çalışan ve temelde bir takas sözleşmesi amacı üzerine kurulmuş otomat makineleri, akıllı sözleşmelerin atası olarak bilinir. Blok zincirlerine gömülü olan akıllı sözleşmeler, bir anlaşmanın sözleşme şartlarının güvenilir üçüncü tarafın müdahalesi olmadan otomatik olarak uygulanmasını sağlar. Bitcoin ilk kripto para olması dolayısıyla basit akıllı sözleşmelerin de ilk örneğidir. Fakat yapısı gereği bitcoin sadece para transferi amacıyla kullanılmaktadır. Ethereum akıllı sözleşmeleri bu noktada Bitcoinden ayrılır. Ethereum blok zinciri üzerinde daha farklı bir algoritmik yol izleyerek birçok amaca hizmet edebilecek akıllı sözleşmeler geliştirmede öncü olmuştur.

**Maddenin ana başlıkları:** Tarihçe · Akıllı sözleşmelerin yasal durumu · Çalışma prensibi · Uygulama alanları · Güvenlik sorunları · Akıllı yasal sözleşmelerden farkı

**Komşu kavramlar:**

- [Blok zinciri](https://tr.wikipedia.org/wiki/Blok_zinciri) — Blok zinciri, blokzincir ya da özgün İngilizce tabiriyle blockchain, kriptografi kullanılarak bağlanan ve güvenli hale getirilen, bloklar adı verilen, sürekli büyüyen bir kayıt listesidir.
- [Nick Szabo](https://tr.wikipedia.org/wiki/Nick_Szabo) — Nick Szabo bilgisayar bilimcisi, yazar ve George Washington Üniversitesi'nde eski hukuk profesörüdür.
- [Bitcoin](https://tr.wikipedia.org/wiki/Bitcoin) — Bitcoin, Satoshi Nakamoto adını kullanmış bilinmeyen bir kişi veya grup tarafından 2008'de icat edilmiş bir kripto paradır.
- [Ethereum](https://tr.wikipedia.org/wiki/Ethereum) — Ethereum, ERC-20 kod sistemi sayesinde birçok kripto para biriminin altyapısını oluşturan merkeziyetsiz ve açık kaynak kodlu bir blok zinciridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_s%C3%B6zle%C5%9Fme) · CC BY-SA 4.0 — Görsel: Davidstankiewicz · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blockchain_Illustration_4.jpg)*

---

## 3. Ethereum

![Ethereum](../../assets/lessons/ethereum.webp)

Ethereum, ERC-20 kod sistemi sayesinde birçok kripto para biriminin altyapısını oluşturan merkeziyetsiz ve açık kaynak kodlu bir blok zinciridir. Ethereum blok zincirinin kurumsal kripto para birimi ise Ether'dir. Ether, Bitcoin'den sonra en büyük piyasa değerine sahip sanal paradır.

Ethereum, 2013 yılının sonlarında kripto para araştırmacısı ve programcısı Vitalik Buterin tarafından yeni nesil bir blok zinciri olarak önerilmiştir. Ethereum'un geliştirilmesi için gereken maddi kaynak 2014 Temmuz ve Ağustos aylarında kitle fonlaması yöntemiyle internet üzerinden toplanmıştır. Ethereum, 30 Temmuz 2015'te, 11.9 milyon sanal birime karşılık gelecek şekilde “ön madencilik” yöntemiyle hayata geçirilmiştir.

Ether ya da kısa adıyla ETH, Ethereum platformu tarafından üretilen kripto para birimidir. Ether, kripto cüzdanlar arasında takas edilebilir ve madencilik hesaplamalarını karşılamak için kullanılabilir. Ethereum, merkeziyetsiz Turing sanal makinesinin [Ethereum Virtual Machine (EVM)] kullanımına olanak verir. Bu sanal makine komutları uluslararası internet ağını kullanarak çalıştırabilir. “Gas”, kendi içinde fiyat hesaplama mekanizmasıdır, spam riskini azaltmak ve kaynakları İnternete yüklemek için kullanılır.

2016 yılında, DAO projesinin çöküşünün sonucu olarak, Ethereum 2 farklı blok zincire ayrılmıştır. Yeni oluşan versiyon Ethereum (ETH) olarak bilinmektedir. Platformun özgün sürümü ise Ethereum Classic (ETC) adıyla yoluna devam etmiştir. Ethereum'un piyasa değeri 2017 yılında %13,000 büyümüştür.

Ocak 2016 itibarıyla, Ethereum protokolü saniyede 25 işlem yapabilir hale gelmiştir. 19 Aralık 2016'da ise Ethereum ilk defa bir gün içinde bir milyon işlemi aşmıştır.

**Maddenin ana başlıkları:** Etimoloji · Tarih · Ether · Akıllı sözleşmeler · Ethereum forkları

**Komşu kavramlar:**

- [Kripto para](https://tr.wikipedia.org/wiki/Kripto_para) — Kripto para veya kısaca kripto (Antik Yunancadan, κρυπτός, kruptós, lit. "gizlenmiş, şifreli"), bir değişim aracı olarak çalışmak üzere, işlemleri güvence altına almak için matematiğin bir dalı olan kriptografi…
- [Blok zinciri](https://tr.wikipedia.org/wiki/Blok_zinciri) — Blok zinciri, blokzincir ya da özgün İngilizce tabiriyle blockchain, kriptografi kullanılarak bağlanan ve güvenli hale getirilen, bloklar adı verilen, sürekli büyüyen bir kayıt listesidir.
- [Bitcoin](https://tr.wikipedia.org/wiki/Bitcoin) — Bitcoin, Satoshi Nakamoto adını kullanmış bilinmeyen bir kişi veya grup tarafından 2008'de icat edilmiş bir kripto paradır.
- [Vitalik Buterin](https://tr.wikipedia.org/wiki/Vitalik_Buterin) — Vitaly Dmitriyevich "Vitalik" Buterin (Rusça: Виталий Дмитриевич Бутерин) Ethereum'un ve Bitcoin Magazine'in kurucu ortağı olan Rus asıllı Kanadalı bilgisayar programcısı, girişimci ve kripto-hayırsever.
- [Ethereum Classic](https://tr.wikipedia.org/wiki/Ethereum_Classic) — Ethereum Classic, akıllı sözleşme işlevselliğine sahip açık kaynaklı, blok zinciri tabanlı dağıtılmış bir bilgi işlem platformudur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ethereum) · CC BY-SA 4.0 — Görsel: Ethereum Foundation · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Eth-diamond-(color).svg)*

---

## 4. Kripto para

![Kripto para](../../assets/lessons/cryptocurrency.webp)

Kripto para veya kısaca kripto (Antik Yunancadan, κρυπτός, kruptós, lit. "gizlenmiş, şifreli"), bir değişim aracı olarak çalışmak üzere, işlemleri güvence altına almak için matematiğin bir dalı olan kriptografi kullanılarak tasarlanmış bir dijital unsurdur. Kripto paralar bir nevi dijital döviz, alternatif döviz ve sanal dövizdir. Kripto varlıklar, merkezi elektronik para ve merkezi bankacılık sistemlerin aksine tümüyle merkeziyetsizlerdir. Her bir kripto para biriminin merkeziyetsizliği, umumi işlem veritabanı olan dağıtık muhasebe defteri (ledger) olarak işlev gören bir blok zincirinden (Blockchain) gelmektedir.

2009'da Satoshi Nakamoto tarafından oluşturulan Bitcoin, ilk merkeziyetsiz kripto paradır. O zamandan beri birçok farklı kripto para ortaya çıkmıştır. Bitcoin dışındaki kripto para birimlerine genel olarak altcoin denilir ki bu kısaltma alternatif ve coin yani madeni para’nın birleşimidir.

**Maddenin ana başlıkları:** Özellikleri · Tarihi · Eleştiri

**Komşu kavramlar:**

- [Antik Yunanca](https://tr.wikipedia.org/wiki/Antik_Yunanca) — Grekçe veya Antik Yunanca (Ἑλληνική, Hellēnikḗ), MÖ 1500 ila MÖ 300 yılları arasında antik Yunanistan ve antik dünyada konuşulan Yunanca dilinin biçimleri.
- [Kriptografi](https://tr.wikipedia.org/wiki/Kriptografi) — Kriptografi, kriptoloji ya da şifreleme (Eski Yunancadan: κρυπτός, romanlaştırılmış: kryptós "gizli, saklı" ve γράφειν graphein, "yazma" veya -λογία -logia, "çalışma"), okunabilir durumdaki bir verinin içerdiği…
- [Elektronik para](https://tr.wikipedia.org/wiki/Elektronik_para) — Elektronik para (dijital para, dijital döviz veya elektronik döviz), geleneksel kağıt para ya da madeni para gibi değerlilik, kabul edilirlik, ticaret, biriktirme ve borç verme işlerine yarayan ama gene de bazı…
- [Veritabanı](https://tr.wikipedia.org/wiki/Veritaban%C4%B1) — Veritabanları, yapılandırılmış bilgi veya verilerin depolandığı alanlardır.
- [Blok zinciri](https://tr.wikipedia.org/wiki/Blok_zinciri) — Blok zinciri, blokzincir ya da özgün İngilizce tabiriyle blockchain, kriptografi kullanılarak bağlanan ve güvenli hale getirilen, bloklar adı verilen, sürekli büyüyen bir kayıt listesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kripto_para) · CC BY-SA 4.0 — Görsel: Alexandr Gromov · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%9E%D0%B1%D0%BE%D1%80%D1%83%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5_HashCoins.jpg)*

---

## 📝 Çalışma Soruları

1. **Merkeziyetsiz finans** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Merkeziyetsiz finans** maddesinin «Merkeziyetsiz finansın önemi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Merkeziyetsiz finans** ile **Finans** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Akıllı sözleşme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Akıllı sözleşme** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Akıllı sözleşme** ile **Blok zinciri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Ethereum** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Ethereum** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Ethereum** ile **Kripto para** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kripto para** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Kripto para** maddesinin «Özellikleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Kripto para** ile **Antik Yunanca** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Merkeziyetsiz finans**, **Akıllı sözleşme**, **Ethereum**, **Kripto para** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Merkeziyetsiz Finans (DeFi) Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Merkeziyetsiz Finans (DeFi): Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Merkeziyetsiz Finans (DeFi): Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Merkeziyetsiz Finans (DeFi): İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Merkeziyetsiz Finans (DeFi): Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Merkeziyetsiz Finans (DeFi): Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Merkeziyetsiz Finans (DeFi): Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
