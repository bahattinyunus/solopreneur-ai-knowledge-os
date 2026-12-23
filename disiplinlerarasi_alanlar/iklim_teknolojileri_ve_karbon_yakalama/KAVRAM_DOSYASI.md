[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 İklim Teknolojileri ve Karbon Yakalama — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Karbondioksitin jeolojik depolanması** | Carbon capture and storage | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Direct air capture** | Direct air capture | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Keeling Curve** | Keeling Curve | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **İklim değişikliğini hafifletme** | Climate change mitigation | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 53.084 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["İklim Teknolojileri ve Karbon Yakalama"])
    B --> K1["Karbondioksitin jeolojik depolanması"]
    K1 -.-> K1_1("Fosil yakıt")
    K1 -.-> K1_2("Termik santral")
    B --> K2["Direct air capture"]
    K2 -.-> K2_1("Carbon dioxide")
    K2 -.-> K2_2("Carbon dioxide removal")
    B --> K3["Keeling Curve"]
    K3 -.-> K3_1("Carbon dioxide")
    K3 -.-> K3_2("Mauna Loa Observatory")
    B --> K4["İklim değişikliğini hafifletme"]
    K4 -.-> K4_1("Sera gazı")
    K4 -.-> K4_2("Ağaçlandırma")
```

---

## 1. Karbondioksitin jeolojik depolanması

![Karbondioksitin jeolojik depolanması](../../assets/lessons/carbon_capture_and_storage.webp)

CO2 emisyonunun temel kaynakları arasında fosil yakıt kullanılan termik santraller, demir-çelik, şeker ve çimento fabrikaları ve rafineriler gibi endüstriyel tesisler yer almaktadır. Atmosferdeki CO2 miktarını azaltmak için; enerji tasarrufu ve enerji verimliliğinin sağlanması, yenilenebilir enerji kaynaklarının kullanımının teşvik edilmesi, alternatif enerji teknolojilerinin ve enerji üretiminde sıfır CO2 emisyonu için metotların geliştirilmesi ve CO2'nin yeraltında jeolojik depolanması gibi seçenekler bir arada uygulanmalıdır. Dünyadaki doğal CO2 rezervuarlarının varlığı, yeraltında CO2'nin güvenli bir şekilde uzun süre depolanabileceğinin kanıtıdır.

### 🔎 Türkiye’ de CO2 için jeolojik depolama sahaları var mıdır?

Petrol üretimini arttırıcı bir metot olarak, Türkiye'deki en büyük doğal CO2 sahası olan Dodan Sahası'ndan 1985 yılından beri CO2 boru hattı ile taşınmakta ve Batı Raman Sahası'na CO2 enjeksiyonu sürdürülmektedir. Türkiye'de CO2 depolanması için uygun jeolojik ortamların belirlenmesi ve 500 MW üzerinde kurulu gücü olan termik santral, çimento, demir çelik ve şeker fabrikalarından ve rafinerilerden açığa çıkan CO2 emisyonlarının hesaplanması, seçilecek jeolojik yapılardaki depolama kapasitesinin belirlenmesi ve seçilen bir sahada CO2'nin yeraltına depolanmasının detaylarının jeolojik ve sayısal model ile incelenerek ekonomik analizinin yapılması amacıyla bir proje yürtülmüştür. Bu çalışmada, doğal CO2 sahası olan Dodan sahası ile petrol üretim sahaları öncelikle düşünülmesi gereken yerler olarak görülmüştür.

### 🔎 CO2’nin jeolojik depolanması

CO2'nin jeolojik depolanması karbon yakalama ve depolama teknolojisinin temel aşamalarından biridir.

Büyük ölçekli CO2 depolama için en uygun olarak değerlendirilen iki temel seçenek;

1. Petrol ve gaz üretimlerinden dolayı rezervuar özellikleri iyi tanımlanmış ve ekonomik ömrünü tamamlanmış doğal gaz ve petrol sahaları,

2. İçme suyu olarak uygun olmayan ve deniz suyundan bile daha fazla tuzlu su içeren derin akiferlerdir.

Kömür ve bazalt yatakları gibi halen araştırılmakta olan diğer seçenekler gelecekte daha fazla depolama olanağı sağlayabilecektir.

CO2, enjeksiyon kuyuları aracılığı ile gözenekleri ve/veya çatlakları bulunan derin formasyonlara basılır. CO2, önceden gözeneklerde bulunan akışkanın (doğal gaz, su veya petrol) yerini almış veya bu akışkanı sıkıştırmış olur. Yüksek gözeneklilik ve geçirgenliğe sahip kayaçlar uygun depolama formasyonlarıdır.

**Maddenin ana başlıkları:** Türkiye’ de CO2 için jeolojik depolama sahaları var mıdır? · CO2’nin jeolojik depolanması · Depolama potansiyelinin örnekleri · Depolama kapasitesi

**Komşu kavramlar:**

- [Fosil yakıt](https://tr.wikipedia.org/wiki/Fosil_yak%C4%B1t) — Fosil yakıt veya mineral yakıt, hidrokarbon ve yüksek oranlarda karbon içeren doğal enerji kaynağı.
- [Termik santral](https://tr.wikipedia.org/wiki/Termik_santral) — Termik santral, ana işletici makinesi buhar gücüyle çalışan güç santralıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Karbondioksitin_jeolojik_depolanmas%C4%B1) · CC BY-SA 4.0 — Görsel: Congressional Budget Office, U.S. Federal Government · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:CBO-how-carbon-capture-works.png)*

---

## 2. Direct air capture

![Direct air capture](../../assets/lessons/direct_air_capture.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Direct air capture (DAC) is the use of chemical or physical processes to extract carbon dioxide (CO2) directly from the ambient air. If the extracted CO2 is then sequestered in safe long-term storage, the overall process is called direct air carbon capture and sequestration (DACCS), achieving carbon dioxide removal. Systems that engage in such a process are referred to as negative emissions technologies (NET).

DAC is in contrast to carbon capture and storage (CCS), which captures CO2 from point sources, such as a cement factory or a bioenergy plant. After the capture, DAC generates a concentrated stream of CO2 for sequestration or utilization. Carbon dioxide removal is achieved when ambient air makes contact with chemical media, typically an aqueous alkaline solvent or sorbents. These chemical media are subsequently stripped of CO2 through the application of energy (namely heat), resulting in a CO2 stream that can undergo dehydration and compression, while simultaneously regenerating the chemical media for reuse.

DAC has yet to be integrated into emissions trading because, at over US\$1000, the cost per ton of carbon dioxide is many times the carbon price. The current high cost of DAC is driven by the scale of deployment and energy factors. In 2025 DAC costs exceeded \$1000 per tonne CO2. Some claim that for plant scales of 1 Mtpa (million tonnes per annum) and above, DAC cost could be reduced below \$200 per tonne of atmospheric CO2 removed, but others dispute this. Future innovations may reduce the energy intensity of this process.

DAC was suggested in 1999 and is still in development. Several commercial plants are planned or in operation in Europe and the US.

### 🔎 Methods of capture

There are the three stages of CO2 capture in DAC: the contacting stage, the capture stage, and the separation stage. In the contacting stage, the DAC system transports atmospheric air containing CO2 to the equipment using large-scale fans. Subsequently, in the CO2 capture stage, CO2 rapidly and effectively binds with liquid solvents in chemical reactors or solid sorbents in filters, which must possess binding energies equivalent to that of CO2. Later in the CO2 separation stage, external energy sources facilitate the separation of CO2 from the solvents or sorbents, yielding pure CO2 and regenerated solvents or sorbents. Following the completion of these three stages, the separated pure CO2 is either utilized or stored, while the recovered solvents or sorbents are recycled for reuse in the CO2 capture process.

### 🔎 Environmental impact

DAC is a carbon negative technology, with its greenhouse gas emissions (GHG) estimated to range from 0.01 tCO2 emitted per tCO2 captured when renewable electricity is used to 0.65 tCO2 emitted per tCO2 captured when grid electricity and natural gas (NG) heating are used. The energy source emission factor of DAC is the primary driver of DAC's GHG emissions. The combination of renewable wind and grid electricity would also be carbon negative, providing high carbon removal benefits. The emissions factors for renewable wind and grid electricity are typically less than 0.1 tCO2 emitted per tCO2 captured if the wind plant supplies at least 50–80% of the plant capacity factor (capacity usage) when grid electricity emission factors do not exceed 0.3077 kgCO2/kWh.

**Maddenin ana başlıkları:** Methods of capture · Environmental impact · Applications · Operational/developing DAC facilities · Cost · Development · Political discourse · Direct air capture shortcomings

**Komşu kavramlar:**

- [Carbon dioxide](https://en.wikipedia.org/wiki/Carbon_dioxide) — Carbon dioxide is a chemical compound with the chemical formula CO2. It is made up of molecules that each have one carbon atom covalently double bonded to two oxygen atoms.
- [Carbon dioxide removal](https://en.wikipedia.org/wiki/Carbon_dioxide_removal) — Carbon dioxide removal (CDR) is a process in which carbon dioxide (CO2) is removed from Earth's atmosphere by deliberate human activities and durably stored in geological, terrestrial, or marine reservoirs, or in…
- [Carbon capture and storage](https://en.wikipedia.org/wiki/Carbon_capture_and_storage) — Carbon capture and storage (CCS) is a process by which carbon dioxide (CO2) from industrial installations or natural sources is separated before it is released into the atmosphere, then transported to a long-term…
- [Cement](https://en.wikipedia.org/wiki/Cement) — A cement is a binder used for construction that sets, hardens, and adheres to other materials to bind them together.
- [Bioenergy](https://en.wikipedia.org/wiki/Bioenergy) — Bioenergy is the renewable energy obtained by using biomass as fuel.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Direct_air_capture) · CC BY-SA 4.0 — Görsel: StevenGandhi · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Direct_Air_Capture.jpg)*

---

## 3. Keeling Curve

![Keeling Curve](../../assets/lessons/keeling_curve.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The Keeling Curve is a graph of the annual variation and overall accumulation of carbon dioxide in the Earth's atmosphere based on continuous measurements taken at the Mauna Loa Observatory on the island of Hawaii from 1958 to the present day. The curve is named for the scientist Charles David Keeling, who started the monitoring program and supervised it until his death in 2005.

Keeling's measurements showed the first significant evidence of rapidly increasing carbon dioxide (CO2) levels in the atmosphere. According to Naomi Oreskes, Professor of History of Science at Harvard University, the Keeling Curve is one of the most important scientific works of the 20th century. Many scientists credit the Keeling Curve with first bringing the world's attention to the current increase of CO2 in the atmosphere.

### 🔎 Background

Prior to the 1950s, measurements of atmospheric CO2 concentrations had been taken on an ad hoc basis at various locations. In 1938, engineer and amateur meteorologist Guy Stewart Callendar compared datasets of atmospheric CO2 from Kew in 1898–1901, which averaged 274 parts per million by volume (ppm), and from the eastern United States in 1936–1938, which averaged 310 ppm, and concluded that CO2 concentrations were rising due to anthropogenic emissions. However, Callendar's findings were not widely accepted by the scientific community due to the patchy nature of the measurements.

Charles David Keeling, of the Scripps Institution of Oceanography at UC San Diego, was the first person to make frequent regular measurements of atmospheric CO2 concentrations in Antarctica, and on Mauna Loa, Hawaii from March 1958 onwards.

### 🔎 Mauna Loa measurements

In 1957–1958, the International Geophysical Year, Keeling obtained funding from the Weather Bureau to install infrared gas analyzers at remote locations, including the South Pole and on the volcano of Mauna Loa on the island of Hawaii. Mauna Loa was chosen as a long-term monitoring site due to its remote location far from continents and its lack of vegetation. Keeling and his collaborators measured the incoming ocean breeze above the thermal inversion layer to minimize local contamination from volcanic vents. The data was normalized to remove any influence from local contamination. Due to funding cuts in the mid-1960s, Keeling was forced to abandon continuous monitoring efforts at the South Pole, but he scraped together enough money to maintain operations at the Mauna Loa Observatory, which have continued to the present day.

**Maddenin ana başlıkları:** Background · Mauna Loa measurements · Results and interpretation · Legacy · Keeling Plot

**Komşu kavramlar:**

- [Carbon dioxide](https://en.wikipedia.org/wiki/Carbon_dioxide) — Carbon dioxide is a chemical compound with the chemical formula CO2. It is made up of molecules that each have one carbon atom covalently double bonded to two oxygen atoms.
- [Mauna Loa Observatory](https://en.wikipedia.org/wiki/Mauna_Loa_Observatory) — Mauna Loa Observatory (MLO) is an atmospheric baseline station on Mauna Loa on the island of Hawaiʻi, located in the US state of Hawaii.
- [Hawaii](https://en.wikipedia.org/wiki/Hawaii) — Hawaii (, hə-WY-ee; Hawaiian: Hawaiʻi [həˈʋɐjʔi, həˈwɐjʔi]) is an island state of the United States, in the Pacific Ocean about 2,000 miles (3,200 km) southwest of the U.S. mainland.
- [Charles David Keeling](https://en.wikipedia.org/wiki/Charles_David_Keeling) — Charles David Keeling (April 20, 1928 – June 20, 2005) was an American scientist whose recording of atmospheric carbon dioxide at the Mauna Loa Observatory confirmed Svante Arrhenius's proposition (1896) of the…
- [Naomi Oreskes](https://en.wikipedia.org/wiki/Naomi_Oreskes) — Naomi Oreskes (; born November 25, 1958) is an American historian of science.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Keeling_Curve) · CC BY-SA 4.0 — Görsel: Oeneis · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mauna_Loa_CO2_monthly_mean_concentration.svg)*

---

## 4. İklim değişikliğini hafifletme

![İklim değişikliğini hafifletme](../../assets/lessons/climate_change_mitigation.webp)

İklim değişikliğinin hafifletilmesi, uzun vadeli küresel ısınmanın ve ilgili etkilerinin büyüklüğünü veya oranını sınırlayan eylemlerden oluşur. İklim değişikliğinin hafifletilmesi genel olarak insan (antropojenik) sera gazı emisyonlarındaki azalmayı içerir. Karbon yutaklarının kapasitesini artırarak da hafifletme sağlanabilir. (örneğin, ağaçlandırma ile) Etki hafifletme politikaları, insan kaynaklı küresel ısınmayla ilişkili riskleri önemli ölçüde azaltabilir.

IPCC'nin 2014 değerlendirme raporuna göre, "İklim Değişikliğini Hafifletme bir kamu yararıdır; İklim değişikliği müştereklerin trajedisi durumudur. Etkili bir iklim değişikliği hafifletme, eğer her bir ajan (birey, kurum veya ülke) kendi bencil çıkarına göre bağımsız hareket ederse elde edilemez (bakınız Uluslararası işbirliği ve Emisyon ticareti) ve bu, kolektif eyleme olan ihtiyacı ortaya koyar. Bazı adaptasyon eylemleri ise, en azından kısa vadede, eylemlerin faydaları onları üstlenen bireylere, bölgelere veya ülkelere daha fazla tahakkuk edebileceklerinden, özel bir fayda özelliklerine sahiptir."

Etki azaltma örnekleri arasında enerji verimliliğini artırarak enerji talebini azaltma, düşük karbonlu enerji kaynaklarına geçerek fosil yakıtları geride bırakma ve karbondioksiti Dünya atmosferinden giderme sayılabilir. İklim değişikliğinin azaltılmasına bir diğer yaklaşım ise iklim mühendisliğidir. İklim değişikliğini azaltma önlemleri, ülkelerin ulusal çevre politika belgelerine yazılabilir. (örneğin Paris Anlaşması kapsamında ulusal olarak belirlenmiş katkılar (NDC)).

### 🔎 Sera gazı konsantrasyonları ve stabilizasyonu

İklim değişikliğini hafifletme ile ilgili sıkça tartışılan konulardan biri, atmosferdeki sera gazı konsantrasyonlarının dengelenmesidir. Birleşmiş Milletler İklim Değişikliği Çerçeve Sözleşmesi (UNFCCC), iklim sistemine “tehlikeli” antropojenik (yani, insan) müdahalenin önlenmesi hedefine sahiptir. Sözleşmenin 2. Maddesinde belirtildiği gibi, bu, atmosferdeki sera gazı (GHG) konsantrasyonlarının, ekosistemlerin iklim değişikliğine doğal olarak adapte olabileceği, gıda üretiminin tehdit altında olmayacağı ve ekonomik kalkınmanın sürdürülebilir bir şekilde ilerleyebileceği bir seviyede dengelenmesini gerektirir.

Çok sayıda antropojenik sera gazı vardır. Bunlar arasında karbondioksit (kimyasal formül: CO2), metan (CH4), azot oksit (N2O) ve halokarbonlar olarak adlandırılan bir gaz grubu bulunur.

### 🔎 Güç kaynaklarının enerji tüketimi

Uzun süreli iklim değişikliği hafifletme oluşturmak için, geleneksel fosil yakıtların (petrol, kömür ve doğalgaz gibi) yüksek karbon emisyonlu yoğunluklu güç kaynaklarının, düşük karbonlu güç kaynaklarıyla değiştirilmesi gerekir. Fosil yakıtlar, insanlığa enerji talebimizin büyük çoğunluğunu ve artan bir oranda tedarik etmektedir. 2012 yılında IEA, kömürün önceki on yılın artan enerji kullanımının yarısını oluşturduğunu ve tüm yenilenebilir enerji kaynaklarından daha hızlı büyüdüğünü belirtti. Hem hidroelektrik hem de nükleer enerji, küresel toplam enerji tüketiminin üretilen düşük karbonlu güç fraksiyonunun çoğunluğunu sağlar.

**Maddenin ana başlıkları:** Sera gazı konsantrasyonları ve stabilizasyonu · Güç kaynaklarının enerji tüketimi · Yöntemler ve araçlar · Sektör bazında · Maliyetler ve faydalar · Hükûmet ve hükûmetler arası eylem · Sivil toplum yaklaşımları

**Komşu kavramlar:**

- [Sera gazı](https://tr.wikipedia.org/wiki/Sera_gaz%C4%B1) — Sera gazları, Dünya'nın yüzeyi, atmosferi ve bulutları tarafından yayılan kızılötesi radyasyon spektrumu dahilinde belirli dalga boylarındaki radyasyonu emen ve yayan, atmosferin hem doğal hem de antropojenik gaz…
- [Ağaçlandırma](https://tr.wikipedia.org/wiki/A%C4%9Fa%C3%A7land%C4%B1rma) — Ağaçlandırma, yangın, zararlı biyolojik etkiler, kuraklık gibi doğal veya yanlış uygulamalar sebebiyle insan eliyle bozulan doğal orman alanlarında gerçekleştirilen suni ormancılık faaliyetidir.
- [Uluslararası işbirliği](https://tr.wikipedia.org/wiki/Uluslararas%C4%B1_i%C5%9Fbirli%C4%9Fi) — Uluslararası işbirliği, ortak bir veya birçok hedefi paylaşan devletlerin ittifakını ifade eder.
- [Emisyon ticareti](https://tr.wikipedia.org/wiki/Emisyon_ticareti) — Emisyon ticareti, çevre kirliliğini kontrol altına almak amacıyla kirletici salımını azaltanlara ekonomik avantajlar sağlayan piyasa temelli bir sistemdir.
- [Enerji verimliliği](https://tr.wikipedia.org/wiki/Enerji_verimlili%C4%9Fi) — Enerji verimliliği, ürün ve hizmetlerin sağlanması için gereken enerji miktarını azaltma hedefidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0klim_de%C4%9Fi%C5%9Fikli%C4%9Fini_hafifletme) · CC BY-SA 4.0 — Görsel: MrRenewables Westmill Solar Co-operative Neil Maw · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Westmill_Solar_2.jpg)*

---

## 📝 Çalışma Soruları

1. **Karbondioksitin jeolojik depolanması** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Karbondioksitin jeolojik depolanması** maddesinin «Türkiye’ de CO2 için jeolojik depolama sahaları var mıdır?» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Karbondioksitin jeolojik depolanması** ile **Fosil yakıt** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Direct air capture** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Direct air capture** maddesinin «Methods of capture» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Direct air capture** ile **Carbon dioxide** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Keeling Curve** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Keeling Curve** maddesinin «Background» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Keeling Curve** ile **Carbon dioxide** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **İklim değişikliğini hafifletme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **İklim değişikliğini hafifletme** maddesinin «Sera gazı konsantrasyonları ve stabilizasyonu» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **İklim değişikliğini hafifletme** ile **Sera gazı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Karbondioksitin jeolojik depolanması**, **Direct air capture**, **Keeling Curve**, **İklim değişikliğini hafifletme** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — İklim Teknolojileri ve Karbon Yakalama Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — İklim Teknolojileri ve Karbon Yakalama: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — İklim Teknolojileri ve Karbon Yakalama: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İklim Teknolojileri ve Karbon Yakalama: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Doğrudan Hava Yakalama (DAC), Jeolojik Mineralizasyon ve Yeşil Hidrojen Termodinamiği](04_Arastirma_ve_Bitirme/arastirma_dogrudan_hava_yakalama_ve_temiz_enerji.md)
- [Lisansüstü ve Akademik Kariyer — İklim Teknolojileri ve Karbon Yakalama: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — İklim Teknolojileri ve Karbon Yakalama: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
