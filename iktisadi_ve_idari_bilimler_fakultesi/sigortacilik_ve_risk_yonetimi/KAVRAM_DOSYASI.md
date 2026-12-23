[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Sigortacılık ve Risk Yönetimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Sigorta** | Insurance | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Lloyd's of London** | Lloyd's of London | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Risk yönetimi** | Risk management | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 360.499 |
| 4 | **Reasürans** | Reinsurance | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 8.755 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Sigortacılık ve Risk Yönetimi"])
    B --> K1["Sigorta"]
    K1 -.-> K1_1("Risk")
    B --> K2["Lloyd's of London"]
    K2 -.-> K2_1("Londra")
    K2 -.-> K2_2("Sigorta")
    B --> K3["Risk yönetimi"]
    B --> K4["Reasürans"]
    K4 -.-> K4_1("Sigorta")
    K4 -.-> K4_2("Banka")
```

---

## 1. Sigorta

![Sigorta](../../assets/lessons/insurance.webp)

Sigorta, risklerin gerçekleşmesi sonucu doğabilecek zararları gidermek için kullanılan mali araçtır. Sigorta sözleşmesi, sigorta yapılması için hukuken gerekli sözleşmedir. Sigorta şirketi, sigorta işlerinin yönetilmesi, işletilmesi, satışı ile ilgilenen şirkettir. Sigortacılık, bu işlerle ilgilenen meslektir.

İnsanların tüm varlık ve girişimleri risk (riziko) adı verilen belirsizliklerin tehdidi altındadır. Sigorta, risklerin gerçekleşmesi halinde doğan zararı karşılar, böylece geleceğin maddi açıdan belirli hale gelmesini sağlar. Sigorta kişi ve kurumlara güven sağlar, böylece geleceğin planlanmasını mümkün kılar, girişimciliği teşvik eder.

### 🔎 Sigortanın işleyişi

Sigorta, temelde, benzer riske maruz kalan kişilerin (sigortalılar) maddi güçlerini birleştirerek yardımlaşmasıdır. Sigorta şirketlerinin işlevi, bu kişilerin birbirlerini bulmasını ve gerçekleşen zararların giderilmesini organize etmektir.

Aynı riske maruz kalan kişiler bir araya gelerek gerçekleşen riskleri hep birlikte karşıladıklarında, kişi başına düşen ödeme miktarı düştüğünden büyük bir risk bile herkes için karşılanabilir hale gelebilir. Bir araya gelen kişi sayısı ne kadar fazla olursa, kişi başına düşen zarar miktarı o kadar tahmin edilebilir hale gelir. Olasılık hesaplarında büyük adetler kanunu (veya büyük sayılar kanunu) adı verilen kanuna göre, aynı riske konu olan kıymetlerin sayısı ne kadar fazla olursa, gerçekleşecek hasar, riskin oluşma ihtimaline o denli yakın olacaktır.

### 🔎 Tarihçe

Babilliler'in M.Ö. 1800 yıllarında geliştirdiği Hammurabi Kanunları, sigortanın bilinen ilk hukuki şeklini içeriyordu. Buna göre, bir kervana haydutların saldırması halinde, zarar kervan sahipleri arasında bölüşülür.

Antik Yunan ve Roma medeniyetlerinde bir tür nakliyat sigortası vardı. Gemi sahipleri, ticaret seferine çıkacakları zaman sermaye olarak deniz ödüncü denilen bir borç alırlardı. Eğer gemi sağ salim geri dönerse, gemi sahibi deniz ödüncünü misliyle geri öderdi. Ancak gemi yolda batarsa, deniz ödüncü gemi sahibinde kalırdı.

Yine aynı dönemde, Rodos Kuralları denilen bir düzenlemeyle müşterek avarya kavramı ortaya çıktı. Buna göre, kaptan bir tehlikeyle karşılaştığında gemisini kurtarmak için yükün bir kısmını denize atarsa, bu zarar gemi ve yük sahipleri arasında paylaşılırdı.

**Maddenin ana başlıkları:** Sigortanın işleyişi · Tarihçe · Konservasyon

**Komşu kavramlar:**

- [Risk](https://tr.wikipedia.org/wiki/Risk) — Risk veya riziko, bir olayın gerçekleşme olasılığı ve olaydan etkilenme olanağıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sigorta) · CC BY-SA 4.0 — Görsel: Internet Archive Book Images · No restrictions · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Coast_review_(1910)_(14760820941).jpg)*

---

## 2. Lloyd's of London

![Lloyd's of London](../../assets/lessons/lloyd_s_of_london.webp)

Lloyd of London, genellikle kısaca Lloyd olarak bilinen bir Londra merkezli sigorta ve reasürans şirketi. Sektördeki çoğu rakiplerinin aksine bir sigorta şirketi değildir; Lloyd's, Lloyd's Act 1871 ve müteakip Parlamento Kararları ile yönetilen kurumsal bir organdır. Sendikalarda gruplanmış birden çok finansal destekçinin bir araya gelerek riski havuzlayarak ve yaymak için bir araya geldiği, kısmen karşılıklı bir piyasa olarak çalışır.

**Komşu kavramlar:**

- [Londra](https://tr.wikipedia.org/wiki/Londra) — Londra, İngiltere'nin ve Birleşik Krallık'ın başkenti ve en büyük şehridir.
- [Sigorta](https://tr.wikipedia.org/wiki/Sigorta) — Sigorta, risklerin gerçekleşmesi sonucu doğabilecek zararları gidermek için kullanılan mali araçtır.
- [Reasürans](https://tr.wikipedia.org/wiki/Reas%C3%BCrans) — Reasürans, sigorta şirketlerinin üstlerindeki riskleri tekrar sigortalatarak kendilerini güvence altına alması.
- [Sendika](https://tr.wikipedia.org/wiki/Sendika) — Sendika, belirli bir işi yürütmek, ortak bir menfaati takip etmek veya teşvik etmek için kurulan bireyler, şirketler, kurumlar veya kuruluşlardan oluşan kendi kendini organize eden bir gruptur.
- [Risk](https://tr.wikipedia.org/wiki/Risk) — Risk veya riziko, bir olayın gerçekleşme olasılığı ve olaydan etkilenme olanağıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Lloyd%27s_of_London) · CC BY-SA 4.0 — Görsel: Lloyd's of London · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lloyd%27s_insurance_exterior_at_night.jpg)*

---

## 3. Risk yönetimi

![Risk yönetimi](../../assets/lessons/risk_management.webp)

Risk yönetimi, işletmelerin işlevleri sırasında ortaya çıkabilecek risklerin önceden dikkatli bir biçimde ve ayrıntıları ile tanımlanıp değerlendirilmesi ve bu riskleri minimize edecek veya tam olarak ortadan kaldıracak önlemlerin alınması.

Öncelikle potansiyel risklerin belirlenmesi gerekiyor. Risk belirlemede risk kategorileri bazında bir çalışma yapmak önemli risk alanlarının unutulmasını engeller. Örneğin, her şirket, girdileri, üretim süreçleri, piyasa şartları, finansal piyasalar, hukuka aykırılık, kanunlarda ve denetim kurumlarındaki değişiklikler ve vergi konularındaki risklerini belirlemelidir.

İkinci adımda ise tanımlanan risklerin gerçekleşme olasılıkları ve gerçekleşmeleri durumunda kuruma yükleyeceği maliyetler ile ilgili değerlendirmelerin yapılmasıdır. Bu değerlendirme ışığında riskler gruplandırılarak alınacak tedbirler belirlenir. Örneğin, potansiyel etkisi yüksek ancak gerçekleşme olasılığı düşük risklerin sigortalanması veya kiralama gibi farklı finansman yöntemleriyle yönetilmesi sağlanırken, potansiyel etkisi düşük ve gerçekleşme olasılığı yüksek risklerin azaltılması için yatırım yapılması tercih edilebilir.

Risklerin değerlendirilmesi aşamasında riskin yapısına göre farklı teknikler kullanılmaktadır. Örneğin, ihmal edilebilecek düzeydeki belirsizliklerin olduğu ortamda proje değerlendirmeleri için nakit akışlarının bugünkü değere getirilmesi ve duyarlılık analizi tercih ediliyor. Sınırlı sayıda olasılığın olduğu durumlarda ise senaryo analizleri ve karar ağacı yöntemleri tercih ediliyor. Belirsizliklerin ve sonuçlarının belli dağılımlarla modellenebildiği durumlarda ise simülasyon çalışmaları ve opsiyon teorisi kullanılıyor.

### 🔎 Risk yönetimlerin aşamaları

Öncelikle potansiyel risklerin belirlenmesi gerekiyor. Risk belirlemede risk kategorileri bazında bir çalışma yapmak önemli risk alanlarının unutulmasını engeller. Örneğin, her şirket, girdileri, üretim süreçleri, piyasa şartları, finansal piyasalar, hukuka aykırılık, kanunlarda ve denetim kurumlarındaki değişiklikler ve vergi konularındaki risklerini belirlemelidir.

İkinci adımda ise tanımlanan risklerin gerçekleşme olasılıkları ve gerçekleşmeleri durumunda kuruma yükleyeceği maliyetler ile ilgili değerlendirmelerin yapılmasıdır. Bu değerlendirme ışığında riskler gruplandırılarak alınacak tedbirler belirlenir.

Risklerin değerlendirilmesi aşamasında riskin yapısına göre farklı teknikler kullanılmaktadır. Örneğin, ihmal edilebilecek düzeydeki belirsizliklerin olduğu ortamda proje değerlendirmeleri için nakit akışlarının bugünkü değere getirilmesi ve duyarlılık analizi tercih ediliyor.

### 🔎 Risk yönetimi ve değerlendirme

Tehlike: İnsanların yaralanması, sağlığının bozulması veya bunların gerçekleşmesine sebep olabilecek kaynak, durum veya işlem.

Sağlığın bozulması: Bir iş faaliyetinin veya işle ilgili durumun yol açtığı ve/veya kötüleştirdiği belirlenebilir, olumsuz fiziksel veya ruhsal durum

Olay: Yaralanmaya, sağlığın bozulmasına veya ölüme sebep olan veya sebep olacak potansiyele sahip olan işle ilgili olaylar. Yaralanmaya, sağlığın bozulmasına veya ölüme sebep olmadan gerçekleşen olaylara “Hasarsız olay- Ramak kaldı” denilmektedir.

Kaza: Yaralanmaya, sağlığın bozulmasına veya ölüme sebep olan olaydır.

Risk: Tehlikeli bir olayın veya maruz kalma durumunun meydana gelme olasılığı ile olay veya maruz kalma durumunun yol açabileceği yaralanma veya sağlık bozulmasının ciddiyet derecesinin birleşimi.

**Maddenin ana başlıkları:** Risk yönetimlerin aşamaları · Risk yönetimi ve değerlendirme

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Risk_y%C3%B6netimi) · CC BY-SA 4.0 — Görsel: National Aeronautics and Space Administration (NASA): NASA Johnson… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ISS_impact_risk.jpg)*

---

## 4. Reasürans

![Reasürans](../../assets/lessons/reinsurance.webp)

Reasürans, sigorta şirketlerinin üstlerindeki riskleri tekrar sigortalatarak kendilerini güvence altına alması.

Reasürans işinde uzmanlaşan şirketlere ve bu şirketlerde çalışan reasürans konusunda uzman kişilere reasürör denir.

Reasürans sayesinde, sigorta şirketleri, kendi mali kapasitelerinin çok üzerindeki risklere teminat verebilir. Reasürörlere devredilen riskler, dünyanın her tarafında reasürans yapan şirketlere dağılır. Böylece, özellikle büyük risklerin etkileri bölünür ve uluslararası mali piyasalara dağılarak karşılanabilir hale gelir.

Sigorta şirketleri, reasürans işinde genellikle riski veren taraf olmakla birlikte, bazen risk kabulü de yaparlar. Sigorta şirketlerinin reasürans işi kabulü, çoğu kez havuzlar (pool'ler) yoluyla olur.

Sigorta şirketleri, risklerin tümünü reasürörlere devretmez, bir kısmını kendileri üstlenir. Sigorta şirketlerinin kendilerinde kalan bu riske saklama payı (veya konservasyon) denir.

Sigorta şirketleri, devrettikleri riskler karşılığında reasürörlere prim öderler. Reasürörler ise, sigorta şirketlerine, üstlendikleri risklerden kaynaklanan hasar tazminatlarını ödedikleri gibi, kendilerine devrettikleri riskler için ayrıca bir de komisyon ödemesinde bulunurlar.

Sigorta şirketinin reasürörle anlaşarak belli bir dönem içinde (çoğu kez bir yıl boyunca) kabul ettikleri tüm poliçelerin sigortalanmasını sağlamasıdır. Bu durumda sigortacı ve reasürör bir anlaşma (trete) imzalarlar.

Zorunlu reasürans anlaşmalarında sigortacı üstlendiği her riski anlaşma kapsamına girdiği sürece reasüröre devretmek zorundadır. Buna karşılık reasürör de kendisine devredilen her riski kabul etmek zorundadır.

### 🔎 Reasürans tekniği

Reasürans sayesinde, sigorta şirketleri, kendi mali kapasitelerinin çok üzerindeki risklere teminat verebilir. Reasürörlere devredilen riskler, dünyanın her tarafında reasürans yapan şirketlere dağılır. Böylece, özellikle büyük risklerin etkileri bölünür ve uluslararası mali piyasalara dağılarak karşılanabilir hale gelir.

Sigorta şirketleri, reasürans işinde genellikle riski veren taraf olmakla birlikte, bazen risk kabulü de yaparlar. Sigorta şirketlerinin reasürans işi kabulü, çoğu kez havuzlar (pool'ler) yoluyla olur.

Sigorta şirketleri, risklerin tümünü reasürörlere devretmez, bir kısmını kendileri üstlenir. Sigorta şirketlerinin kendilerinde kalan bu riske saklama payı (veya konservasyon) denir.

### 🔎 Türkiye'de reasürans

2019 itibarıyla Türkiye Sigorta ve Reasürans Şirketleri Birliğine kayıtlı dört reasürans şirketi vardır. Bunlardan ilki olan Milli Reasürans, Türkiye İş Bankası iştiraki ile 19 Temmuz 1929 tarihinde faaliyete başlamıştır. Geçmişte Destek Reasürans, İstanbul Reasürans gibi şirketler kurulmuş, ancak sektördeki konsolidasyon ve dış rekabet nedeniyle faaliyetlerini sürdürememiştir. Halk Reasürans, uzun süre risk kabulü yapmadan tüzel kişiliğini korumuş, daha sonra Artı Reasürans A.Ş. adıyla yeniden kurulmuş, ancak yeni kurulan şirket henüz faaliyete geçmemiştir. Türkiye'de reasürans alanında faaliyet gösteren diğer bir şirket ise VHV Allgemeine Versicherung Inc.’nin (VHV Almanya) iştiraki olan VHV Reasürans A.Ş.'dir.

**Maddenin ana başlıkları:** Reasürans tekniği · Türkiye'de reasürans

**Komşu kavramlar:**

- [Sigorta](https://tr.wikipedia.org/wiki/Sigorta) — Sigorta, risklerin gerçekleşmesi sonucu doğabilecek zararları gidermek için kullanılan mali araçtır.
- [Banka](https://tr.wikipedia.org/wiki/Banka) — Banka, faizle para alınıp verilebilen, kredi, iskonto, kambiyo işlemleri yapan, kasalarında para, değerli belge, eşya saklayan ve bunun dışındaki diğer ticari, finansal ve ekonomik etkinliklerde bulunan kuruluşlara…
- [Hisse senedi piyasası](https://tr.wikipedia.org/wiki/Hisse_senedi_piyasas%C4%B1) — Hisse senedi piyasası, işletmeler üzerindeki sahiplik iddialarını temsil eden ve stok alışverişi yapan alıcı ve satıcıların toplamasıdır.
- [Maliye](https://tr.wikipedia.org/wiki/Maliye) — Maliye, kamu maliyesi veya kamu ekonomisi, devletin mali faaliyetlerini inceleyen ve bu faaliyetlerin neden ve sonuçlarını araştıran bilim dalıdır.
- [Menkul kıymetler borsası](https://tr.wikipedia.org/wiki/Menkul_k%C4%B1ymetler_borsas%C4%B1) — Menkul kıymetler borsası, hisse senedi komisyoncuları ve tüccarların hisse senedi, tahvil ve diğer menkul kıymetleri satın alıp satabildiği borsalardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Reas%C3%BCrans) · CC BY-SA 4.0 — Görsel: Rufus46 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Koeniginstr._107_Muenchen-8.jpg)*

---

## 📝 Çalışma Soruları

1. **Sigorta** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Sigorta** maddesinin «Sigortanın işleyişi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Sigorta** ile **Risk** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Lloyd's of London** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Lloyd's of London** ile **Londra** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Risk yönetimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Risk yönetimi** maddesinin «Risk yönetimlerin aşamaları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Reasürans** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Reasürans** maddesinin «Reasürans tekniği» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Reasürans** ile **Sigorta** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Sigorta**, **Lloyd's of London**, **Risk yönetimi**, **Reasürans** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Sigortacılık ve Risk Yönetimi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Sigortacılık ve Risk Yönetimi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Sigortacılık ve Risk Yönetimi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Sigortacılık ve Risk Yönetimi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Sigortacılık ve Risk Yönetimi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Sigortacılık ve Risk Yönetimi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Sigortacılık ve Risk Yönetimi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
