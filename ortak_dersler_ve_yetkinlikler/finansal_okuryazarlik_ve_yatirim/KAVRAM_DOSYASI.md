[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Finansal Okuryazarlık ve Yatırım — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Finansal okuryazarlık** | Financial literacy | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 49.186 |
| 2 | **Bileşik faiz** | Compound interest | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Hisse senedi piyasası** | Stock market | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 166.963 |
| 4 | **Madenî para** | Coin | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Finansal Okuryazarlık ve Yatırım"])
    B --> K1["Finansal okuryazarlık"]
    K1 -.-> K1_1("Finans")
    K1 -.-> K1_2("Para")
    B --> K2["Bileşik faiz"]
    K2 -.-> K2_1("Faiz")
    B --> K3["Hisse senedi piyasası"]
    K3 -.-> K3_1("Hisse senedi")
    K3 -.-> K3_2("Stok")
    B --> K4["Madenî para"]
    K4 -.-> K4_1("Maden")
    K4 -.-> K4_2("Para")
```

---

## 1. Finansal okuryazarlık

![Finansal okuryazarlık](../../assets/lessons/financial_literacy.webp)

Finansal okuryazarlık, dünyada paranın nasıl kullanıldığını anlayabilme yeteneği ya da kişinin finansı anlayabilme becerisi olarak tanımlanabilir. Kişinin parayı nasıl kazandığı, onu nasıl yönettiği, onunla nasıl yatırım yaptığı (onu nasıl çoğalttığı) ve onu başkalarına yardım etmek amacıyla nasıl bağışladığı, finansal okuryazarlık kapsamındaki konulardır. Daha spesifik ele alınırsa, finansal okuryazarlık, bireyin tüm finansal kaynaklarıyla bilgi sahibi olarak, etkili kararlar almasını sağlayan yetenek ve bilgilerdir. Günümüzde Avustralya, Kanada, Japonya, Amerika Birleşik Devletleri ve Birleşik Krallık gibi ülkelerde, kişisel finansa yönelik ilginin artırılması amacıyla devlet tarafından yürütülen programlar mevcuttur.

Ekonomik Kalkınma ve İşbirliği Örgütü (OECD) 2003'te, ortak finansal okuryazarlık ilkeleri yoluyla finansal eğitim ve okuryazarlık standartları geliştirmek amacıyla devletler arası bir proje başlattı. Mart 2008'de OECD finansal eğitim programları, bilgi edinme ve araştırma için dünya çapında bir takas odası olarak hizmet görmeyi amaçlayan Uluslararası Finansal Eğitim Kapısı'nı (International Gateway for Financial Education) başlattı. Birleşik Krallık'ta devlet ve devletin birimleri tarafından bu terimin alternatifi olarak "financial capability" ("finansal yetenek") kullanılmaktadır: Birleşik Krallık'ta Financial Services Authority (FSA) 2003 yılında finansal yeteneğe ilişkin bir ulusal strateji başlattı. ABD ise 2003'te Financial Literacy and Education Commission (Finansal Okuryazarlık ve Eğitim Komisyonu) kurdu.

**Komşu kavramlar:**

- [Finans](https://tr.wikipedia.org/wiki/Finans) — Finans, para, döviz ve sermaye varlıklarının incelenmesi ve disiplinidir.
- [Para](https://tr.wikipedia.org/wiki/Para) — Para, mal ve hizmetlerin değiş-tokuşu için kullanılan araçlardan en yaygın olanı.
- [Yatırım](https://tr.wikipedia.org/wiki/Yat%C4%B1r%C4%B1m) — Yatırım, belirli bir kaynağın ya da değerin, gelir sağlamak amacıyla kalıcı bir biçimde kullanılmasıdır.
- [Avustralya](https://tr.wikipedia.org/wiki/Avustralya) — Avustralya, resmî adıyla Avustralya Kamuvarlığı (İngilizce: Commonwealth of Australia), Güney Yarımkürede yer alan bir kıta ülkesidir.
- [Kanada](https://tr.wikipedia.org/wiki/Kanada) — Kanada (İngilizce:; Fransızca: ), Kuzey Amerika'da bir ülkedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Finansal_okuryazarl%C4%B1k) · CC BY-SA 4.0 — Görsel: Consumer Financial Protection Bureau from United States · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Geraldine_Walsh-_CFPB_Financial_Education_Project_Launch_(13739433415).jpg)*

---

## 2. Bileşik faiz

![Bileşik faiz](../../assets/lessons/compound_interest.webp)

Bileşik faiz, her devre kazanılan faizin ana paraya ilave edilerek, bu miktara tekrar faiz işletilmesi usulüdür.

Faiz hesaplamasında, anapara üzerine hesap dönemi için işletilen faizin anaparaya eklenmediği, böylece her hesap dönemi için aynı kalan anapara üzerinden aynı oranda faiz işletilmesini sağlayan basit faiz yönteminden farklılık içermektedir. Bileşik faiz hesabında, bir hesap dönemi için anaparaya işleyen faiz, hesap dönemi sonunda anaparaya eklenir. Yeni hesap döneminde faiz, önceki dönemde işleyen faizin anaparaya eklenmesiyle bulunan miktar üzerinden işler. Bu şekilde, faize de faiz işletilmiş olur.

**Komşu kavramlar:**

- [Faiz](https://tr.wikipedia.org/wiki/Faiz) — Faiz, ekonomi biliminde iki anlamda kullanılmaktadır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bile%C5%9Fik_faiz) · CC BY-SA 4.0 — Görsel: Wikideas1 · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Compound_interest.webp)*

---

## 3. Hisse senedi piyasası

![Hisse senedi piyasası](../../assets/lessons/stock_market.webp)

Hisse senedi piyasası, işletmeler üzerindeki sahiplik iddialarını temsil eden ve stok alışverişi yapan alıcı ve satıcıların toplamasıdır. Bunlar halka açık bir borsada listelenen menkul kıymetleri içerebilir. Hisse senedi kitle fonlaması platformları aracılığıyla yatırımcılara satılan özel şirketlerin hisseleridir.

Borsaya yatırım genellikle borsalar ve elektronik ticaret platformları aracılığıyla yapılır. Yatırım genellikle akılda bir yatırım stratejisi ile yapılır.

**Komşu kavramlar:**

- [Hisse senedi](https://tr.wikipedia.org/wiki/Hisse_senedi) — Finans piyasalarında hisse, bir şirketin sermaye stoku içindeki özkaynak sahipliği birimidir ve yatırım fonu, limited ortaklık ve gayrimenkul yatırım ortaklığı birimlerine atıfta bulunabilir.
- [Stok](https://tr.wikipedia.org/wiki/Stok) — Bir şirketin stoku (aynı zamanda sermaye stoku), şirketin sahipliğinin bölündüğü hisselerin tamamıdır.
- [Borsa](https://tr.wikipedia.org/wiki/Borsa) — Borsa, alınıp satılabilir menkul kıymetler, stok, hisse senedi, emtialar, döviz, istikraz, vadeli kontratlar ve opsiyon sözleşmelerinin halka açık satıldığı veya satın alındığı organize bir piyasadır.
- [Menkul kıymet](https://tr.wikipedia.org/wiki/Menkul_k%C4%B1ymet) — Varlığa dayalı menkul kıymet ya da kısa adıyla menkul kıymet, değiş tokuş edilebilir, devredebilir finansal değer taşıyan enstrümanlara verilen genel ad.
- [Yatırım](https://tr.wikipedia.org/wiki/Yat%C4%B1r%C4%B1m) — Yatırım, belirli bir kaynağın ya da değerin, gelir sağlamak amacıyla kalıcı bir biçimde kullanılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hisse_senedi_piyasas%C4%B1) · CC BY-SA 4.0 — Görsel: Katrina.Tuliao · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Philippine-stock-market-board.jpg)*

---

## 4. Madenî para

![Madenî para](../../assets/lessons/coin.webp)

Madenî para veya eski dilde sikke; altın, gümüş, bakır, bronz, alüminyum vb. madenlerin alaşımından yapılan para. İlkel çağlardan beri ticarette geçerli olan değiş-tokuş yöntemleri yerine, daha kullanışlı bir değişim aracı olarak ortaya çıkmıştır. Sikke kavramı daha çok tarihî madenî paraları tanımlamak için kullanılır. Günümüzde madenî paraları tanımlamak için bozuk para kavramı da kullanılır ancak bozuk para kavramı her zaman 'sadece' madenî paraları kapsamayabilir.

Para, malların alım ve satımında kullanılan en yaygın değişim aracıdır. Para, fiyatları ve değerleri ifade eden bir araçtır. İnsanlar ve ülkeler arasında el değiştirerek ticari etkinliklerin yürütülmesini sağlar. Bununla birlikte temel bir zenginlik ölçüsüdür. Taşıma ve ölçme kolaylığı sağlamak gibi özellikleri bulunan paranın asıl önemi, biçiminden ve yapıldığı madenden çok mal ve hizmet alımında herkesin benimsediği bir ödeme aracı olmasıdır. Eskiden, aralarında deniz kabuğu, boncuk, taş ve sığırın da bulunduğu bazı değerli nesneler para gibi kullanılıyordu. MÖ 8. yüzyılda Çin'de, para yerine çapa, tırmık gibi bazı tarım aletlerinin küçük modellerinin yapılıp kullanıldığı bilinmektedir.

Metal paraları inceleyen bilim dalına "nümismatik" denir. Yunanca "nomisma" ve Latince "numisma" sözcüklerinden türetilmiştir. Osmanlıcada bu kavram "ilm-i meskukat" ya da kısaca "meskukat" (Arapça 'sikke'den) olarak geçmektedir. Madenî paraların ilk olarak Lidya'da bulunduğu kabul edilmektedir.

Eski metal paralar "sikke" biçiminde adlandırılır. Kazılarda, temel altında veya duvar harcı içinde bulunmuş herhangi bir sikke tabakanın tespit edilmesi için önemli veri sağlar.

### 🔎 Para

Para, malların alım ve satımında kullanılan en yaygın değişim aracıdır. Para, fiyatları ve değerleri ifade eden bir araçtır. İnsanlar ve ülkeler arasında el değiştirerek ticari etkinliklerin yürütülmesini sağlar. Bununla birlikte temel bir zenginlik ölçüsüdür. Taşıma ve ölçme kolaylığı sağlamak gibi özellikleri bulunan paranın asıl önemi, biçiminden ve yapıldığı madenden çok mal ve hizmet alımında herkesin benimsediği bir ödeme aracı olmasıdır. Eskiden, aralarında deniz kabuğu, boncuk, taş ve sığırın da bulunduğu bazı değerli nesneler para gibi kullanılıyordu. MÖ 8. yüzyılda Çin'de, para yerine çapa, tırmık gibi bazı tarım aletlerinin küçük modellerinin yapılıp kullanıldığı bilinmektedir.

Metal paraları inceleyen bilim dalına "nümismatik" denir. Yunanca "nomisma" ve Latince "numisma" sözcüklerinden türetilmiştir.

### 🔎 Sikke

Eski metal paralar "sikke" biçiminde adlandırılır. Kazılarda, temel altında veya duvar harcı içinde bulunmuş herhangi bir sikke tabakanın tespit edilmesi için önemli veri sağlar. Aynı zamanda devletin adını, bölgesini ve döneminin özelliklerini yansıtır. Sikkelerin incelenmesiyle sayısız tarihî olay ve gerçekler ortaya çıkar. Ortadan kalkmış şehirlerin isimlerini, kaybolmuş bir heykeli, yıkılmış bir binayı veya o zaman var olan ancak bugün yetişmeyen bir bitkiyi sikkelerdeki tasvirler sayesinde öğrenebiliriz.

Sikke, devletin resmî damgasıyla garantilenmiş, kullanımı kolay, madenî bir ödeme aracıdır. Sikke, MÖ 7. yüzyılda Anadolu'da Lidyalılar tarafından ortaya çıkarılmıştır. İlk sikkeler, altın ve gümüş karışımından meydana gelen elektrondan yapılmıştır. Bu doğal elektronu ilk kez altın ve gümüşe ayırarak sikke bastıran Pers kralı Kyros'tur.

**Maddenin ana başlıkları:** Para · Sikke · Malzemeler · İslam ülkelerinde · Literatür

**Komşu kavramlar:**

- [Maden](https://tr.wikipedia.org/wiki/Maden) — Maden cevheri ya da kısaca maden ya da cevher, yer kabuğunda iç ve dış doğal etkenlerle oluşan, ekonomik yönden değer taşıyan minerallere verilen ad. Her mineral cevher değeri taşımaz.
- [Para](https://tr.wikipedia.org/wiki/Para) — Para, mal ve hizmetlerin değiş-tokuşu için kullanılan araçlardan en yaygın olanı.
- [Altın](https://tr.wikipedia.org/wiki/Alt%C4%B1n) — Altın, kimyasal bir elementtir; kimyasal sembolü Au (Latince aurum'dan), atom numarası 79'dur.
- [Gümüş](https://tr.wikipedia.org/wiki/G%C3%BCm%C3%BC%C5%9F) — Gümüş, elementlerin periyodik tablosunda simgesi Ag (Ag sembolü Latince argentum kelimesinden gelir) olan, beyaz, parlak, değerli bir metalik element.
- [Bakır](https://tr.wikipedia.org/wiki/Bak%C4%B1r) — Bakır, Cu sembollü ve 29 atom sayılı bir kimyasal elementtir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Maden%C3%AE_para) · CC BY-SA 4.0 — Görsel: Michael Sander · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kiloware.JPG)*

---

## 📝 Çalışma Soruları

1. **Finansal okuryazarlık** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Finansal okuryazarlık** ile **Finans** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Bileşik faiz** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Bileşik faiz** ile **Faiz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Hisse senedi piyasası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Hisse senedi piyasası** ile **Hisse senedi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Madenî para** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Madenî para** maddesinin «Para» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Madenî para** ile **Maden** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Finansal okuryazarlık**, **Bileşik faiz**, **Hisse senedi piyasası**, **Madenî para** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Finansal Okuryazarlık ve Yatırım Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Finansal Okuryazarlık ve Yatırım: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Finansal Okuryazarlık ve Yatırım: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Finansal Okuryazarlık ve Yatırım: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Finansal Okuryazarlık ve Yatırım: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Finansal Okuryazarlık ve Yatırım: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Finansal Okuryazarlık ve Yatırım: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
