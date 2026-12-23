[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Aktüerya Bilimleri — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Actuarial science** | Actuarial science | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.312.721 |
| 2 | **Sigorta** | Insurance | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Risk** | Risk | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Aktüerya Bilimleri"])
    B --> K1["Actuarial science"]
    K1 -.-> K1_1("Insurance")
    K1 -.-> K1_2("Pension")
    B --> K2["Sigorta"]
    K2 -.-> K2_1("Risk")
    B --> K3["Risk"]
    K3 -.-> K3_1("Toplumsal statü")
    K3 -.-> K3_2("Risk algısı")
```

---

## 1. Actuarial science

![Actuarial science](../../assets/lessons/actuarial_science.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Actuarial science is the discipline that applies mathematical and statistical methods to assess risk in insurance, pension, finance, investment, psychology, medicine, and other industries and professions.

Actuaries are professionals trained in this discipline. In many countries, actuaries must demonstrate their competence by passing a series of rigorous professional examinations focused in fields such as probability and predictive analysis. According to the U.S. News & World Report, their job often has to do with using mathematics to identify risk so they can mitigate risk.

Actuarial science includes a number of interrelated subjects, including mathematics, probability theory, statistics, finance, economics, financial accounting and computer science. Historically, actuarial science used deterministic models in the construction of tables and premiums. The science has gone through revolutionary changes since the 1980s due to the proliferation of high speed computers and the union of stochastic actuarial models with modern financial theory.

Many universities have undergraduate and graduate degree programs in actuarial science. In 2010, a study published by job search website CareerCast ranked actuary as the #1 job in the United States. The study used five key criteria to rank jobs: environment, income, employment outlook, physical demands, and stress. In 2024, U.S. News & World Report ranked actuary as the third-best job in the business sector and the eighth-best job in STEM.

### 🔎 Subfields

Actuarial science became a formal mathematical discipline in the late 17th century with the increased demand for long-term insurance coverage such as burial, life insurance, and annuities. These long term coverages required that money be set aside to pay future benefits, such as annuity and death benefits many years into the future. This requires estimating future contingent events, such as the rates of mortality by age, as well as the development of mathematical techniques for discounting the value of funds set aside and invested. This led to the development of an important actuarial concept, referred to as the present value of a future sum. Certain aspects of the actuarial methods for discounting pension funds have come under criticism from modern financial economics.

### 🔎 History

Historically, much of the foundation of actuarial theory predated modern financial theory. In the early twentieth century, actuaries were developing many techniques that can be found in modern financial theory, but for various historical reasons, these developments did not achieve much recognition.

As a result, actuarial science developed along a different path, becoming more reliant on assumptions, as opposed to the arbitrage-free risk-neutral valuation concepts used in modern finance. The divergence is not related to the use of historical data and statistical projections of liability cash flows, but is instead caused by the manner in which traditional actuarial methods apply market data with those numbers. For example, one traditional actuarial method suggests that changing the mix of investments can change the value of liabilities and assets (by changing the discount rate assumption).

**Maddenin ana başlıkları:** Subfields · History

**Komşu kavramlar:**

- [Insurance](https://en.wikipedia.org/wiki/Insurance) — Insurance is a means of protection from financial loss in which, in exchange for a fee, a party agrees to compensate another party in the event of a certain loss, damage, or injury.
- [Pension](https://en.wikipedia.org/wiki/Pension) — A pension (; from Latin pensiō 'payment') is a fund or pay-as-you-go scheme into which amounts are paid regularly during an individual's working career, and from which periodic payments are made to support the person's…
- [Finance](https://en.wikipedia.org/wiki/Finance) — Finance refers to the management, movement, investment, and raising of money.
- [Psychology](https://en.wikipedia.org/wiki/Psychology) — Psychology is the scientific study of the mind and behavior.
- [Medicine](https://en.wikipedia.org/wiki/Medicine) — Medicine is the science and practice of caring for patients, managing the diagnosis, prognosis, prevention, treatment and palliation of their injury or disease, while promoting their health.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Actuarial_science) · CC BY-SA 4.0 — Görsel: NellyF · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Historicka_VaR.png)*

---

## 2. Sigorta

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

## 3. Risk

![Risk](../../assets/lessons/risk.webp)

Risk veya riziko, bir olayın gerçekleşme olasılığı ve olaydan etkilenme olanağıdır. Değerler, fiziksel sağlık, toplumsal statü, duygusal durum ya da görülemeyen belirli bir eylem, aksiyon ya da eylemsizlik sonucu risk alındığında kazanılabilir ya da kaybedilebilir. Risk aynı zamanda belirsizlikle kasıtlı etkileşim olarak da tanımlanabilir. Belirsizlik olası, tahmin edilemeyen, ölçülemeyen ve kontrol edilemeyen sonuç olup; risk bu sonuca rağmen karar almanın bir neticesidir.

Risk algısı, bir riskin olasılığı ve şiddeti hakkında insanların aldığı sübjektif bir yargı (kanı) olup, kişiden kişiye değişiklik gösterebilir. Her bir insan çabası biraz risk taşır, ama bazıları diğerlerinden daha risklidir.

### 🔎 Tanımlar

Oxford İngilizce Sözlüğü 1621'deki şekliyle kâr ve gelir elde etmek için çalışma anlamına gelen İngilizcedeki ilk kullanımından bahseder (Arapça orijinalinden gelen kelime şekli ‘رزق’ “risque”dir) ve 1655’ten itibaren “risk” şekliyle kullanılır.

Riski şöyle tanımlar: Kayıp, yaralanma olasılığı (na maruz kalmak) veya istenmeyen ve tehlikeli durum; şans ya da böyle bir olasılığı içeren durum.

1. Risk belirsiz bir olay hatta bir koşuldur ki, eğer meydana gelirse, en azından bir proje (obje)nin etkilenmesini içerir (Bu tanım ‘Proje’ terminolojisi kullanılarak, projelere başvuruları kaldırarak kolayca evrensel yapılır).

2. Bir şeyin olasılığı eğer meydana gelirse ortaya çıkan maliyet veya faydayla çarpılır (Bu konsept “Beklenen Değer” ya da “Risk Faktörü olarak bilinir ve riskin seviyelerini kıyaslamakta kullanılır).

### 🔎 Uygulama Alanları

Risk hayatın bütün alanlarındadır ve risk yönetimi büyük bir organizasyonu yönetirken ya da sadece yolda karşıdan karşıya geçerken hepimizin yapması gereken bir şeydir. Bununla birlikte riski bazı özel uygulama alanlarındaki risk uygulayıcılarını göz önünde bulundurarak tanımlamak daha uygundur.

Ekonomik risk beklenenden daha yüksek maliyet ya da beklenenden düşük kâr olarak anlaşılabilmektedir. Sebepler çok sayıda olabilir, örneğin hammadde fiyatlarındaki artış, tesisin yapımının gecikmesi, üretim hattındaki sorunlar, piyasada ciddi bir rakibin ortaya çıkması, kilit personel kaybı, siyasi rejimin değişimi ya da doğal felaketler. Ekonomi, risk ve din arasında kuvvetli bir bağ vardır. Max Weber olağanüstü durumlar ile kapitalizm arasındaki bağlantıyı tanımlayan ilk kişidir. İlk eserlerinde Amerikalıları ve üretimlerin hali hazırdaki anlamlarının etkilerini araştırmıştır.

**Maddenin ana başlıkları:** Tanımlar · Uygulama Alanları · Risk değerlendirme ve analizi · Endişe, risk ve karar alma · Denetim riski · Bibliyografi

**Komşu kavramlar:**

- [Toplumsal statü](https://tr.wikipedia.org/wiki/Toplumsal_stat%C3%BC) — Sosyal statü veya toplumsal konum, bir bireyin belirli bir toplum ve kültür içindeki konumu.
- [Risk algısı](https://tr.wikipedia.org/wiki/Risk_alg%C4%B1s%C4%B1) — Risk algısı insanların riskin özellikleri ve şiddeti hakkında yaptıkları öznel bir yargı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Risk) · CC BY-SA 4.0 — Görsel: Keener, Jo L. · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:3_Alarm_Building_Fire.jpg)*

---

## 📝 Çalışma Soruları

1. **Actuarial science** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Actuarial science** maddesinin «Subfields» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Actuarial science** ile **Insurance** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Sigorta** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Sigorta** maddesinin «Sigortanın işleyişi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Sigorta** ile **Risk** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Risk** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Risk** maddesinin «Tanımlar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Risk** ile **Toplumsal statü** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Actuarial science**, **Sigorta**, **Risk** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Aktüerya Bilimleri Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Aktüerya Bilimleri: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Aktüerya Bilimleri: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Aktüerya Bilimleri: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Aktüerya Bilimleri: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Aktüerya Bilimleri: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Aktüerya Bilimleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
