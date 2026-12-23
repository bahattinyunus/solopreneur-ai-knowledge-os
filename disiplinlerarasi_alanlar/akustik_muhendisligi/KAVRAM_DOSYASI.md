[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Akustik Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Akustik** | Acoustics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 3.804.803 |
| 2 | **Anechoic chamber** | Anechoic chamber | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 12.766 |
| 3 | **Ses** | Sound | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Konser salonları listesi** | List of concert halls | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Akustik Mühendisliği"])
    B --> K1["Akustik"]
    K1 -.-> K1_1("Gürültü")
    B --> K2["Anechoic chamber"]
    K2 -.-> K2_1("Sound")
    K2 -.-> K2_2("Electromagnetic waves")
    B --> K3["Ses"]
    K3 -.-> K3_1("Canlı")
    K3 -.-> K3_2("Basınç")
    B --> K4["Konser salonları listesi"]
```

---

## 1. Akustik

![Akustik](../../assets/lessons/acoustics.webp)

Akustik (ses bilimi), sesi inceleyen bir bilim dalıdır. Katı, sıvı veya gaz halindeki maddelerde dalga yayılımının fiziksel özelliklerini inceler. Bunlar arasında gürültüye yol açan titreşimlerin ve gürültünün kontrolü de vardır.

Akustik ile uğraşan bilim insanları ve mühendisler, sesi ve insan işitmesini incelerler. Farklı nesnelerin sesle ne şekilde etkilendiklerini de araştırırlar.

Mühendisler, uygun seste iletişim sistemleri ve binaları tasarımda bulunurlar. Zararlı yüksek seslerden insanları koruma yollarını bulurlar. Tüm çalışmalar insanların duymak istemedikleri zararsız seslere yöneliktir. Gürültüyü kontrol etmenin bir yolu, gürültü kaynağını daha sessiz hale getirmektir. Gürültü ile çalışan bir serinletici yanında hiç bulundunuz mu? Düşük hızda dönen büyük bir pervane, yüksek hızda dönen küçük bir pervaneden daha az gürültü çıkarır. Gürültü, bir yerden

diğer bir yere geçmesini önlemekle azaltılabilir. Gürültü gelen bir odanın kapısını hiç kapattığınız oldu mu? Böyle yapmakla, perdeler ve akustik gereçler sesi soğururlar (yutarlar).

Yansımış bir sesi işitirseniz buna yankı (akis) adı verilir. Geniş bir odayı uygun bir şekilde döşemekle yankılar giderilebilir. Bir sesten sonra saniyenin 1/20 si kadar bir süre içinde kulağınıza ulaşan bir yankı hiçbir problem yaratmaz. Zaman aralığı uzadığı takdirde, yankı sinirlendirici olabilir. Rahatsız edici diğer bir seste çoklu yankıdır. Reverberasyon adı verilen bu ses, yansımış birçok seslerin birleşip, yavaş yavaş sönümlenmesidir. Bir müzik salonunda bunlar bir saniyeden fazla sürmemelidir. Uzun perdelerin asılması, döşeme ve koltukların, duvarların yumuşak malzemelerden yapılması yankıları ve reverberasyonları azaltır.

### 🔎 Çalışmalar

Akustik ile uğraşan bilim insanları ve mühendisler, sesi ve insan işitmesini incelerler. Farklı nesnelerin sesle ne şekilde etkilendiklerini de araştırırlar.

Mühendisler, uygun seste iletişim sistemleri ve binaları tasarımda bulunurlar. Zararlı yüksek seslerden insanları koruma yollarını bulurlar. Tüm çalışmalar insanların duymak istemedikleri zararsız seslere yöneliktir. Gürültüyü kontrol etmenin bir yolu, gürültü kaynağını daha sessiz hale getirmektir. Gürültü ile çalışan bir serinletici yanında hiç bulundunuz mu? Düşük hızda dönen büyük bir pervane, yüksek hızda dönen küçük bir pervaneden daha az gürültü çıkarır. Gürültü, bir yerden

diğer bir yere geçmesini önlemekle azaltılabilir. Gürültü gelen bir odanın kapısını hiç kapattığınız oldu mu? Böyle yapmakla, perdeler ve akustik gereçler sesi soğururlar (yutarlar).

**Maddenin ana başlıkları:** Çalışmalar

**Komşu kavramlar:**

- [Gürültü](https://tr.wikipedia.org/wiki/G%C3%BCr%C3%BClt%C3%BC) — Gürültü, yaygın olarak, istenmeyen ses veya ses kirliliği anlamıyla kullanılır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Akustik) · CC BY-SA 4.0 — Görsel: Amitchell125 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lindsay%27s_Wheel_of_Acoustics.svg)*

---

## 2. Anechoic chamber

![Anechoic chamber](../../assets/lessons/anechoic_chamber.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

An anechoic chamber (an-echoic meaning "non-reflective" or "without echoes") is a room designed to stop reflections or echoes of either sound or electromagnetic waves. They are also often isolated from energy entering from their surroundings. This combination means that a person or detector exclusively hears direct sounds (no reflected sounds), in effect simulating being outside in a free field.

Anechoic chambers, a term coined by American acoustics expert Leo Beranek, were initially exclusively used to refer to acoustic anechoic chambers. Recently, the term has been extended to radio frequency (RF) anechoic chambers, which eliminate reflection and external noise caused by electromagnetic waves.

Anechoic chambers range from small compartments the size of household microwave ovens to ones as large as aircraft hangars. The size of the chamber depends on the size of the objects and frequency ranges being tested.

### 🔎 Acoustic anechoic chambers

The requirement for what was subsequently called an anechoic chamber originated to allow testing of loudspeakers that generated such intense sound levels that they could not be tested outdoors in inhabited areas.

Anechoic chambers are commonly used in acoustics to conduct experiments in nominally "free field" conditions, free field meaning that there are no reflected signals. All sound energy will be traveling away from the source with almost none reflected back. Common anechoic chamber experiments include measuring the transfer function of a loudspeaker or the directivity of noise radiation from industrial machinery. In general, the interior of an anechoic chamber can be very quiet, with typical noise levels in the 10–20 dBA range. In 2005, the best anechoic chamber measured at −9.4 dBA.

### 🔎 Radio-frequency anechoic chambers

The internal appearance of the radio frequency (RF) anechoic chamber is sometimes similar to that of an acoustic anechoic chamber; however, the interior surfaces of the RF anechoic chamber are covered with radiation absorbent material (RAM) instead of acoustically absorbent material. Uses for RF anechoic chambers include testing antennas and radars, and they are typically used to house the antennas for performing measurements of antenna radiation patterns and electromagnetic interference.

Performance expectations (gain, efficiency, pattern characteristics, etc.) constitute primary challenges in designing stand alone or embedded antennas. Designs are becoming ever more complex with a single device incorporating multiple technologies such as cellular, WiFi, Bluetooth, LTE, MIMO, RFID and GPS.

**Maddenin ana başlıkları:** Acoustic anechoic chambers · Radio-frequency anechoic chambers

**Komşu kavramlar:**

- [Sound](https://en.wikipedia.org/wiki/Sound) — Sound is a phenomenon in which pressure disturbances propagate through an elastic material medium.
- [Electromagnetic waves](https://en.wikipedia.org/wiki/Electromagnetic_waves) — In physics, electromagnetic radiation (EMR) or an electromagnetic wave (EMW) is a self-propagating wave of the electromagnetic field that carries momentum and radiant energy through space.
- [Leo Beranek](https://en.wikipedia.org/wiki/Leo_Beranek) — Leo Leroy Beranek (September 15, 1914 – October 10, 2016) was an American acoustician, former MIT professor, and a founder and former president of Bolt, Beranek and Newman (now BBN Technologies). He authored Acoustics,…
- [Radio frequency](https://en.wikipedia.org/wiki/Radio_frequency) — Radio frequency (RF) is the oscillation rate of an alternating electric current or voltage or of a magnetic, electric or electromagnetic field or mechanical system in the frequency range from around 9 kHz to around 300…
- [Microwave oven](https://en.wikipedia.org/wiki/Microwave_oven) — A microwave oven, or simply microwave, is an electric oven that heats and cooks food by exposing it to electromagnetic radiation in the microwave frequency range.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Anechoic_chamber) · CC BY-SA 4.0 — Görsel: Daniel Wong-McSweeney · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:360_anechoic_chamber_salford_university_uk.jpg)*

---

## 3. Ses

![Ses](../../assets/lessons/sound.webp)

Ses, canlıların işitme organları tarafından algılanabilen periyodik basınç değişimleridir. Fiziksel boyutta ses, katı, sıvı veya gaz ortamlarda oluşan basit bir mekanik düzensizliktir. Bir maddedeki moleküllerin titreşmesi sonucunda oluşur.

Ses bir enerji türüdür. Ses titreşimle oluşur, titreşimi enerjiye dönüştürür. Sesin kuvvetine gürlük denir ve "Desibel (dB)" ile ölçülür. Örneğin kalkış yapan füze 120 desibel ses üretir. Yüksek sesli müzik 90 desibel üretir. Normal insanın konuşması 50-60 desibel gücüne eşittir.

Sesin yayılması için maddesel ortama ihtiyaç vardır. Yani boşlukta ses yayılmaz. Ses dalgalar hâlinde yayılır. Ses kaynağından çıkan ses, maddenin taneciklerini titreştirir. Bu nedenle ses yayılır. Ses dalgasının her bir tam devrinde bir sıkışma ve bir seyrekleşme serisi vardır. Ses, tanecikler hâlinde yayılır; tanecikler ne kadar sık ise, ses o kadar hızlıdır. Sesin yayılma hızı sırasıyla katıdan sıvıya, sıvıdan gaza azalır. Hız (V) = uzaklık (D) / süre (T) biçiminde gösterilen genel hız formülü aslında teorik bir değer niteliği taşımamaktadır. Çünkü bu formülde göz önüne alınmayan dış faktörler, ses dalgalarının hızı üzerinde bir dizi etki yaratır. Örneğin rüzgâr sesi uzaklara taşır, gece ve gündüzün sıcaklık farkları ses dalgalarını etkiler. Ses dalgaları katılarda yaklaşık olarak 5000 m/s hızla yayılır. Suda 1453 m/s hızla yol alır. Havada 340 m/s yol alır. Ses kaynakları ikiye ayrılır: doğal ses kaynakları ve yapay ses kaynakları.

Ses veren her madde bir ses kaynağıdır. Sesler, kaynaktan aldığı enerjiyle titreşerek yayılırlar. Titreşen cisimler esnek olup sesi oluşturur. Esnek olan cisimler ses dalgaları meydana getirebilir ve ses dalgalarını iletebilir.

### 🔎 Yayılma

Sesin yayılması için maddesel ortama ihtiyaç vardır. Yani boşlukta ses yayılmaz. Ses dalgalar hâlinde yayılır. Ses kaynağından çıkan ses, maddenin taneciklerini titreştirir. Bu nedenle ses yayılır. Ses dalgasının her bir tam devrinde bir sıkışma ve bir seyrekleşme serisi vardır. Ses, tanecikler hâlinde yayılır; tanecikler ne kadar sık ise, ses o kadar hızlıdır. Sesin yayılma hızı sırasıyla katıdan sıvıya, sıvıdan gaza azalır. Hız (V) = uzaklık (D) / süre (T) biçiminde gösterilen genel hız formülü aslında teorik bir değer niteliği taşımamaktadır. Çünkü bu formülde göz önüne alınmayan dış faktörler, ses dalgalarının hızı üzerinde bir dizi etki yaratır. Örneğin rüzgâr sesi uzaklara taşır, gece ve gündüzün sıcaklık farkları ses dalgalarını etkiler. Ses dalgaları katılarda yaklaşık olarak 5000 m/s hızla yayılır. Suda 1453 m/s hızla yol alır. Havada 340 m/s yol alır.

### 🔎 Ses kaynakları

Ses veren her madde bir ses kaynağıdır. Sesler, kaynaktan aldığı enerjiyle titreşerek yayılırlar. Titreşen cisimler esnek olup sesi oluşturur. Esnek olan cisimler ses dalgaları meydana getirebilir ve ses dalgalarını iletebilir. Ses mekanik bir dalga olduğundan yayılması için bir ortama ihtiyaç duyar. Ses dalgaları ortamlarda sıkışma ve genleşme şeklinde, boyuna ilerleyen dalgalardır. Ses dalgalarının basıncı olup girişim ve vuruş oluştururlar.

Yağmur, rüzgâr, akarsular, gök gürültüsü, canlı sesleri ve doğa sesleri gibi kendiliğinden ses çıkaran ses kaynaklarıdır.

Makine ve enstrüman gibi üretilmiş araç veya gereçler yapay ses kaynaklarıdır.

**Maddenin ana başlıkları:** Yayılma · Ses kaynakları · Frekans (f) · Şiddet · Ses grupları · Sesin yayılımı · Sesin yapısal yönü · Sesin tınısı

**Komşu kavramlar:**

- [Canlı](https://tr.wikipedia.org/wiki/Canl%C4%B1) — Canlı ya da organizma, biyoloji ve ekolojide, yaşam fonksiyonlarını sürdürebilen, çevresine mümkün olduğunca uyum sağlayarak varlığını devam ettiren, basit yapı moleküllerinden ya da karmaşık organ sistemlerinden…
- [Basınç](https://tr.wikipedia.org/wiki/Bas%C4%B1n%C3%A7) — Basınç, bir yüzey üzerine etkide bulunan dik kuvvetin, birim alana düşen miktarıdır.
- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Mekanik](https://tr.wikipedia.org/wiki/Mekanik) — Mekanik (Grekçe: μηχανική), fiziğin fiziksel nesnelerin hareketleriyle, özellikle kuvvet, madde ve hareket arasındaki ilişkilerle ilgili alanıdır.
- [Molekül](https://tr.wikipedia.org/wiki/Molek%C3%BCl) — Molekül, birbirine bağlı gruplar halindeki atomların oluşturduğu kimyasal bileşiklerin en küçük temel yapısına verilen addır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ses) · CC BY-SA 4.0 — Görsel: Infrogmation of New Orleans · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Thoth08BigasDrumEvansChalmette.jpg)*

---

## 4. Konser salonları listesi

![Konser salonları listesi](../../assets/lessons/concert_hall.webp)

Konser salonu özellikle enstrümantal müzik için icra yeri olarak kullanılan kültürel alanların bulunduğu binadır. Çoğu konser salonu birkaç diğer konser salonuyla beraber aynı sahne sanatları merkezi içinde yer alır ve uygun olduğu yerde sanat merkezi ismiyle birlikte geçer.

Pek çok büyük şehrin özel ve kamuya ait konser salonları bulunur. Alternatif alanların az olduğu küçük şehirlerde konser salonları mezuniyet törenleri ve rock konserleri gibi diğer faaliyetler için de kullanılır

Bu liste konserler için kullanılan stadyum ve benzeri mekanları kapsamaz.

Bu liste, jeopolitik bölgelere, kıtalara ve ülkelere göre düzenlenmiştir.

**Maddenin ana başlıkları:** Afrika · Asya · Avrupa · Okyanusya · Kuzey Amerika · Güney Amerika · Karayipler

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Konser_salonlar%C4%B1_listesi) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Teatro_dal_Verme_Interior_Circa_1875.jpg)*

---

## 📝 Çalışma Soruları

1. **Akustik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Akustik** maddesinin «Çalışmalar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Akustik** ile **Gürültü** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Anechoic chamber** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Anechoic chamber** maddesinin «Acoustic anechoic chambers» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Anechoic chamber** ile **Sound** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Ses** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Ses** maddesinin «Yayılma» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Ses** ile **Canlı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Konser salonları listesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Konser salonları listesi** maddesinin «Afrika» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Akustik**, **Anechoic chamber**, **Ses**, **Konser salonları listesi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Akustik Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Akustik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Akustik Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Akustik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Akustik Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Akustik Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Akustik Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
