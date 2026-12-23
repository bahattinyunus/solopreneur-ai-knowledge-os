[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Enerji Sistemleri Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Rüzgâr türbini** | Wind turbine | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Güneş paneli** | Solar panel | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Hidroelektrik** | Hydroelectricity | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 36.235 |
| 4 | **Elektrik şebekesi** | Electrical grid | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Enerji Sistemleri Mühendisliği"])
    B --> K1["Rüzgâr türbini"]
    K1 -.-> K1_1("Rüzgâr")
    K1 -.-> K1_2("Kinetik enerji")
    B --> K2["Güneş paneli"]
    K2 -.-> K2_1("Sunlight")
    K2 -.-> K2_2("Electricity")
    B --> K3["Hidroelektrik"]
    K3 -.-> K3_1("Elektrik")
    K3 -.-> K3_2("Hidrolik güç")
    B --> K4["Elektrik şebekesi"]
```

---

## 1. Rüzgâr türbini

![Rüzgâr türbini](../../assets/lessons/wind_turbine.webp)

Rüzgâr türbini, rüzgârdaki kinetik enerjiyi elektrik enerjisine dönüştüren sistemdir. Rüzgar türbinleri, aralıklı yenilenebilir enerjinin giderek daha önemli bir kaynağı haline gelmekte ve birçok ülkede enerji maliyetlerini düşürmek ve fosil yakıtlara bağımlılığı azaltmak için kullanılmaktadır. Bir çalışma, 2009 yılı itibarıyla rüzgarın fotovoltaik, hidro, jeotermal, kömür ve gaz enerji kaynaklarına kıyasla "en düşük göreceli sera gazı emisyonlarına, en az su tüketimi talebine ve en olumlu sosyal etkilere" sahip olduğunu öne sürmüştür.

Rüzgâr türbini genellikle kule, kanatlar, rotor, dişli kutusu, generatör (alternatör), elektrik-elektronik elemanlardan oluşur. Rüzgârın kinetik enerjisi rotorda dönme kinetik enerjisine çevrilir. Rotor milinin dönüş hareketi hızlandırılarak gövdedeki alternatöre aktarılır. Alternatörden elde edilen elektrik enerjisi aküler vasıtasıyla depolanarak veya doğrudan alıcılara ulaştırılır.

Rüzgâr türbinlerinin nasıl çalıştığını anlamak için iki önemli aerodinamik kuvvet iyi bilinmelidir. Bunlar sürükleme ve kaldırma kuvvetleridir.

Sürükleme kuvveti, cisim üzerinde akış yönünde oluşan bir kuvvettir. Örneğin düz bir plaka üzerinde oluşabilecek maksimum sürükleme kuvveti hava akışının cisim üzerine 90o dik geldiği durumda iken; minimum sürükleme kuvveti ise hava akışı cismin yüzeyine paralel iken oluşur.

Kaldırma kuvveti ise, akış yönüne dik olarak oluşan kuvvettir. Uçakların yerden havalanmasına da bu kuvvet sebep olduğu için kaldırma kuvveti denilir.

### 🔎 Tarihçe

İskenderiyeli Heron'un (10 M.S. – 70 CE) rüzgar çarkı, tarihte bir makineye rüzgar gücü sağlayan ilk kayıtlı örneklerdendi. Ancak, bilinen ilk pratik rüzgar enerjisi santralleri, 7. yüzyıldan itibaren Pers (şimdiki İran)'ın doğu eyaleti Sistan'da inşa edildi. Bu "Panemone yel değirmeni", dikdörtgen kanatlı uzun dikey tahrik milli ve dikey eksenli yel değirmenleriydi.

Kamıştan hasır veya kumaş malzemeyle kaplı altı ila on iki yelkenden yapılmış bu yel değirmenleri tahıl öğütmek veya su çekmek için değirmencilikte ve şeker kamışı sanayiinde kullanıldı.

Rüzgar enerjisi ilk olarak Avrupa'da Orta Çağ'da ortaya çıktı. İngiltere'de kullanımlarına ilişkin ilk tarihsel kayıtlar 11. veya 12. yüzyıllara aittir. Alman haçlıların yel değirmeni yapma becerilerini 1190 civarında Suriye'ye götürdüğüne dair raporlar vardır. 14.

### 🔎 Rüzgar gücü yoğunluğu

Rüzgâr Enerjisi Yoğunluğu (WPD), herhangi bir yerde mevcut olan rüzgar enerjisinin niceliksel bir ölçüsüdür. Bir türbinin taranan alanının metrekaresi başına elde edilen ortalama yıllık güçtür ve yerden farklı yükseklikler için hesaplanır. Rüzgâr gücü yoğunluğunun hesaplanması, rüzgar hızı ve hava yoğunluğunun etkisini içerir.

Rüzgar türbinleri, A'dan C'ye rüzgarın türbülans yoğunluğuna atıfta bulunularak, tasarlandıkları rüzgar hızına göre sınıf I'den sınıf III'e kadar sınıflandırılır.

**Maddenin ana başlıkları:** Tarihçe · Rüzgar gücü yoğunluğu · Verimlilik · Türler · Uçan rüzgâr türbini · Tasarım ve yapım · Küçük rüzgâr türbinleri · Rüzgâr gücünün hesaplanması

**Komşu kavramlar:**

- [Rüzgâr](https://tr.wikipedia.org/wiki/R%C3%BCzg%C3%A2r) — Rüzgâr ya da yel, hava veya diğer gazların gezegen yüzeyine göre doğal hareketidir.
- [Kinetik enerji](https://tr.wikipedia.org/wiki/Kinetik_enerji) — Kinetik enerji, fiziksel bir cismin hareketinden dolayı sahip olduğu enerjidir.
- [Elektrik enerjisi](https://tr.wikipedia.org/wiki/Elektrik_enerjisi) — Elektrik enerjisi, elektriksel potansiyel enerjiden yeniden türetilen enerjidir.
- [Yenilenebilir enerji](https://tr.wikipedia.org/wiki/Yenilenebilir_enerji) — Yenilenebilir enerji, güneş ışığı, rüzgar, yağmur, gelgitler, dalgalar ve jeotermal ısı gibi doğal süreçlerle sürekli yenilenen ve insan zaman ölçeğinde tükenmeyen enerji kaynaklarından elde edilen enerjidir.
- [Rotor](https://tr.wikipedia.org/wiki/Rotor) — Rotor kelimesi, makinelerin dönen bölümlerini tanımlamakta kullanılır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/R%C3%BCzg%C3%A2r_t%C3%BCrbini) · CC BY-SA 4.0 — Görsel: Hans Hillewaert · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Windmills_D1-D4_(Thornton_Bank).jpg)*

---

## 2. Güneş paneli

![Güneş paneli](../../assets/lessons/solar_panel.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A solar panel, also known as a solar photovoltaic (PV) module, is a device that converts sunlight into electricity by using multiple solar cells. PV cells are made of materials that produce excited electrons when exposed to light. These electrons flow through a circuit and produce direct current electricity, which can be used to power various devices or be stored in batteries.

Solar panels are usually arranged in groups called arrays forming part of a complete solar PV system that consists of one or more solar panels, an inverter that converts direct current electricity to alternating current where it is necessary, and sometimes other components such as charge controllers, meters, or solar trackers to maximize direct sunlight. Most panels are used in solar farms or rooftop solar panels, which supply grid electricity.

Solar panels use sunlight as a renewable and clean source of energy production, reducing greenhouse gas emissions as compared to hydrocarbon-sourced energy. Solar panels are widely used for residential, commercial, and industrial, and space power production.

Solar panel power production depends on the availability and intensity of sunlight and a clean surface to allow the sun to penetrate. Solar panels in a PV system can be combined with batteries to store energy for power production at night when sunlight is unavailable or during times of low intensity sunlight..

### 🔎 History

Falling costs are considered one of the biggest factors in the rapid growth of renewable energy. The decreasing cost of solar panels is driving an increase in solar energy use in the Global South countries, which many rely on expensive fossil fuel imports. Many homes and businesses are switching to solar energy to save money Adjusting for inflation, it cost \$96 per watt for a solar panels in the mid-1970s. Automated process improvements allowing for a very large boost in production have brought that figure down more than 99%, to 30¢ per watt in 2018and as low as 20¢ per watt in 2020. Between 2010 (solar and wind made up 1.7% of global electricity generation) and 2021 (where they made up 8.7%) alone, cost declines accelerated as the cost of solar photovoltaic electricity fell 85%.

### 🔎 Solar cell Technology

Most solar modules are currently produced from crystalline silicon (c-Si) solar cells made of polycrystalline or monocrystalline silicon. In 2021, crystalline silicon accounted for 95% of worldwide PV production, while the rest of the overall market is made up of thin-film technologies using cadmium telluride (CdTe), copper indium gallium selenide, and amorphous silicon (a-Si).

Bifacial cells produce energy on both sides which increases the total output of the module, this boost depends on the reflectivity of the surroundings and benefits from raised constructions since more light can reach the rear side.

High-cost, high-efficiency, and close-packed rectangular multi-junction solar cells are usually used in solar panels on spacecraft, as they offer the highest ratio of generated power per kilogram lifted into space.

**Maddenin ana başlıkları:** History · Solar cell Technology · Construction and interconnection theory · Efficiency · Performance and degradation · Mounting and tracking · Maintenance · Waste and recycling

**Komşu kavramlar:**

- [Sunlight](https://en.wikipedia.org/wiki/Sunlight) — Sunlight is the portion of the electromagnetic radiation which is emitted by the Sun (i.e. solar radiation) and received by the Earth, in particular the visible light perceptible to the human eye as well as invisible…
- [Electricity](https://en.wikipedia.org/wiki/Electricity) — Electricity is physical phenomena associated with the presence and motion of electrically charged matter.
- [Solar cell](https://en.wikipedia.org/wiki/Solar_cell) — A solar cell, also known as a photovoltaic cell (PV cell), is an electronic device that converts the energy of light (sunlight or artificial) directly into electricity using the photovoltaic effect.
- [Electrons](https://en.wikipedia.org/wiki/Electrons) — The electron (e−, or β− in nuclear reactions) is a subatomic particle whose electric charge is negative one elementary charge.
- [Direct current](https://en.wikipedia.org/wiki/Direct_current) — Direct current (DC) is one-directional flow of electric charge.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Solar_panel) · CC BY-SA 4.0 — Görsel: Wikipedeon · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dji_fly_20230602_13826_PM_27_1719032149374_photo_optimized.jpg)*

---

## 3. Hidroelektrik

![Hidroelektrik](../../assets/lessons/hydroelectricity.webp)

Hidroelektrik, hidrolik güç'den (su gücü) üretilen elektriktir. Hidroelektrik, 2020 yılında neredeyse 4500 TWh olan dünya elektriğinin altıda birini sağlıyor. Bu, diğer tüm yenilenebilir kaynakların toplamından ve ayrıca nükleer enerjiden daha fazladır.

Hidroelektrik, talep üzerine büyük miktarlarda düşük karbonlu elektrik sağlayabilir. Barajı ve rezervuarı olan bir hidroelektrik santrali esnek bir kaynaktır.

**Komşu kavramlar:**

- [Elektrik](https://tr.wikipedia.org/wiki/Elektrik) — Elektrik, elektrik yüküne sahip maddenin varlığı ve hareketiyle ilişkili fiziksel olaylar bütünüdür.
- [Hidrolik güç](https://tr.wikipedia.org/wiki/Hidrolik_g%C3%BC%C3%A7) — Hidrolik güç ya da su gücü (Yunanca: hydro→su) düşen veya hızlı akan suyun enerjisinden elde edilen, faydalı bir amaç için kullanılabilecek güçtür.
- [Nükleer enerji](https://tr.wikipedia.org/wiki/N%C3%BCkleer_enerji) — Nükleer enerji, atomun çekirdeğinden elde edilen bir enerji türüdür.
- [Baraj](https://tr.wikipedia.org/wiki/Baraj) — Baraj, eski zamanlardan beri insanlığın su ihtiyacını karşılamak ve tarımsal alanların sulanması amacıyla inşa edilen su yapılarıdır.
- [Rezervuar](https://tr.wikipedia.org/wiki/Rezervuar) — Rezervuar, tuvaletlerde işlem bittikten sonra, klozet, helataşı ya da pisuvarları temizleme amacıyla kullanılan tanktır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hidroelektrik) · CC BY-SA 4.0 — Görsel: Source file: Le Grand Portage Derivative work: Rehman · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:ThreeGorgesDam-China2009.jpg)*

---

## 4. Elektrik şebekesi

![Elektrik şebekesi](../../assets/lessons/electrical_grid.webp)

Elektrik şebekesi üretilen elektrik enerjisini kullanıcılara iletmek için oluşturulmuş bileşik bir ağdır. Elektrik gücü üreten enerji santralları, üretim kaynaklarından talep merkezlerine enerji aktaran iletim (nakil) hatları ve kullanıcılara bağlantı sağlayan bileşik dağıtım hatlarından oluşur.

Enerji santralları yakıt kaynaklarına erişim olan yerlerde, baraj bölgelerinde ya da yenilenebilir enerji kaynaklarına yakın olan bölgelerde ve de çoğunlukla yerleşim alanlarından uzakta konumlanmıştır. Ekonomik ölçekli olması için genellikle oldukça büyük boyutlarda inşa edilirler. Üretilen elektrik enerjisi, gerilimi yükseltilerek iletim şebekesine aktarılır.

İletim şebekesi elektrik enerjisini uzak mesafelere, zaman zaman bir ülkenin sınırları haricinde de olabilen dağıtım merkezlerine aktarır. Bu dağıtım merkezleri genellikle yerel dağıtım ağını işleten kuruluşlardır.

İkincil(indirici) merkeze ulaşan elektrik enerjisi, iletim hattı gerilim seviyelerinden dağıtım gerilimi seviyesine indirilir. İndirici merkez çıkışında elektrik enerjisi dağıtım şebekesine aktarılır. Son olarak da servis merkezine ulaşan elektrik enerjisi dağıtım gerilimi seviyesinden gereksinim duyulan servis gerilim(ler)ine indirilir.

### 🔎 Şebeke

Şebeke terimi genel olarak bütünleşik bir ağ anlamında kullanılır ve belirli bir fiziksel nitelik ya da ölçeği ifade etmez. Tüm bir kıtanın elektrik ağını ifade edebileceği gibi bir sistem operatörüne ait iletim ağını ya da yerel bir dağıtım ağını da ifade edebilir.

### 🔎 Tarihçe

Sanayi Devrimi ile birlikte öncelikle birbirinden tecrit edilmiş ve belirli bir coğrafi alanı kapsayacak şekilde kurulan elektrik şebekeleri, zaman içinde genişleyerek pek çok alanı kapsayan bütünleşik ağlara dönüşmüştür. Önceleri tüm enerji üretimi talep merkezleri yakınında yapılmaktaydı. 19. yüzyıl başlarında elektrik enerjisi, buhar, hidrolik güç, ısı enerjisi, ışık ve en önemlisi doğalgaz ile rekabet edebilecek yenilikçi bir buluş haline gelmişti. Bu dönemde doğal gazın üretim ve dağıtımı çağdaş enerji endüstrisinin başlıca unsuruydu. Gaz üretimi öncelikle kullanıcının mülkiyetinde olarak başlamış, daha sonra büyük ölçekli gaz üretim tesisleri kurulmuştur. Konutlardaki enerji tüketimi ağırlıklı olarak gaza dayalı olduğundan, Amerika Birleşik Devletleri'nde hemen her kent belediyesinin bir gaz dağıtım sistemi mevcuttu.

**Maddenin ana başlıkları:** Şebeke · Tarihçe · Özellikler · Yaşlanan altyapı · Modern eğilimler · Geleceğin eğilimleri · Akıllı şebekelerin ortaya çıkması

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektrik_%C5%9Febekesi) · CC BY-SA 4.0 — Görsel: United States Department of Energy, SVG version by User:J JMesserly · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Electricity_grid_simple-_North_America.svg)*

---

## 📝 Çalışma Soruları

1. **Rüzgâr türbini** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Rüzgâr türbini** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Rüzgâr türbini** ile **Rüzgâr** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Güneş paneli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Güneş paneli** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Güneş paneli** ile **Sunlight** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Hidroelektrik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Hidroelektrik** ile **Elektrik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Elektrik şebekesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Elektrik şebekesi** maddesinin «Şebeke» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Rüzgâr türbini**, **Güneş paneli**, **Hidroelektrik**, **Elektrik şebekesi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Enerji Sistemleri Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Enerji Sistemleri Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Enerji Sistemleri Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Enerji Sistemleri Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Küçük Modüler Reaktörler (SMR), Katı Hal Bataryaları ve Şebeke Ölçekli Enerji Depolama Mimarisi](04_Arastirma_ve_Bitirme/arastirma_yeni_nesil_nukleer_smr_ve_sebeke_olcekli_enerji_depolama.md)
- [Lisansüstü ve Akademik Kariyer — Enerji Sistemleri Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Enerji Sistemleri Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
