[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Jeofizik Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Jeofizik** | Geophysics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 631.482 |
| 2 | **Sismometre** | Seismometer | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 16.230 |
| 3 | **Dünya'nın manyetik alanı** | Earth's magnetic field | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 79.391 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Jeofizik Mühendisliği"])
    B --> K1["Jeofizik"]
    K1 -.-> K1_1("Fizik")
    K1 -.-> K1_2("Hidrosfer")
    B --> K2["Sismometre"]
    K2 -.-> K2_1("Deprem")
    K2 -.-> K2_2("Volkanik patlama")
    B --> K3["Dünya'nın manyetik alanı"]
    K3 -.-> K3_1("Güneş")
    K3 -.-> K3_2("Levha hareketleri")
```

---

## 1. Jeofizik

![Jeofizik](../../assets/lessons/geophysics.webp)

Jeofizik, yerfiziği olarak da bilinir, fiziğin temel ilkelerinden yararlanılarak, hidrosferi ve atmosferi de içerecek biçimde Dünya'nın araştırılmasını konu edinen yer bilimleri dalı. Jeofizik tarihi insanoğlunun bilimsel merakını giderme ile ilişkili "kuramsal" problemlerle ve yerin doğal kaynaklarından yarar sağlama ile yer kaynaklı afetlerle ilişkili "pratik" problemlerle ilişkili olarak gelişmiştir.

Jeofizik, Yerküre ve onun etrafındaki uzay çevresinin fiziksel özellikleri ve fiziksel süreçleri ile bunların analizi için nicel yöntemlerin kullanımı ile ilişkili doğa bilimidir. Jeofizik terimi ile bazen sadece katı Yerküre uygulamaları kastedilir: Yerküre'nin biçimi, onun gravite ve manyetik alanı, iç yapısı ve bileşimi, dinamiği ve levha tektoniğinde bunların yüzeydeki dışavurumu, magmaların üretimi, volkanizma ve kayaç oluşumu. Ancak modern jeofizik organizasyonları daha geniş bir tanımı kullanır ki bunlar; kar ve buzu içerecek biçimde su döngüsü, atmosferin ve okyanusların akışkan dinamiği, iyonosferde ve manyetosferde elektrik ve manyetizma, Güneş-Yer ilişkileri, Ay ve diğer gezegenlerle ilişkili benzer problemleri de kapsamaktadır.

### 🔎 Jeofizik sözcüğünün doğuşu

Jeofizik anlamına gelen Almanca "Geophysik" sözcüğü, bilindiği kadarıyla, ilk olarak 1844'te J. Fröbel tarafından kullanılmıştır.

Jeofizik sözcüğü 1834 ile 1880 yılları arasında dönemin çeşitli yazılı eserlerinde görünür. Fröbel tarafından yazıldığı sanılan fakat Meyers Grosses Conversationslexikon adlı eserde anonim bir “Geophysik” maddesi vardır. 1863'te Adolph Muhry (1810-1888) sözcüğü meteoroloji ve klimatoloji ile ilişkili olarak kullanır. 1870'lerde, Georg von Neumayer (1826-1909) sözcüğü okyanusları içerecek şekilde ve Ferdinand von Richthofen (1833-1905) katı Yerküre'yi içerecek şekilde kullanır. İngilizcede, İtalyancada ve büyük olasılıkla diğer dillerde ilişkili terimler vardır. Herschel "terrestrial physics" sözcüğünü kullanır (Herschel, 1840).

### 🔎 Jeofizik dalları

Türkiye'deki üniversitelerde Uygulamalı Jeofizik, Yerfiziği ve Sismoloji Ana Bilim Dallarında eğitim yapılmaktadır. Son yıllarda özellikle zemin etütlerinde, petrol, doğal gaz ve jeotermal aramacılığında jeofiziğin kullanım alanları her geçen gün artmaktadır.

Sismoloji (Depremlerin büyüklük ve şiddetlerinin belirlenmesi ve elastik dalga kuramı)

Gravite ve jeodezi (Yer'in gravite alanı ve Yer'in biçimi ve boyutu)

Atmosfer bilimleri; ki izleyen alanları kapsar: Atmosfer Elektriği ve Yer Manyetik Alanı (İyonosfer, Van Allen Kuşağı, Tellürik Akımlar vb. içerecek biçimde) Meteoroloji ve Klimatoloji, Her ikisi de iklim çalışmalarını kapsar. Aeronomi, atmosferin fiziksel ve kimyasal yapısı.

Jeotermik ve jeotermal (Yer ısısı, ısı akısı, Volkanoloji ve sıcak noktalar)

Hidroloji (yer altı ve yüzey suyu, bazen glasiyolojiyi de kapsar)

**Maddenin ana başlıkları:** Jeofizik sözcüğünün doğuşu · Jeofizik dalları · Uygulama alanları · Kullanılan başlıca yöntemler

**Komşu kavramlar:**

- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Hidrosfer](https://tr.wikipedia.org/wiki/Hidrosfer) — Hidrosfer (Yunanca ōρ hydōr, "su" ve σφαῖρα sphaira, "küre"), su küre demektir.
- [Atmosfer](https://tr.wikipedia.org/wiki/Atmosfer) — Atmosfer, gaz yuvarı veya hava yuvarı, herhangi bir gök cisminin etrafını saran ve gaz ile buhardan oluşan tabaka.
- [Dünya](https://tr.wikipedia.org/wiki/D%C3%BCnya) — Dünya, Güneş Sistemi'nde Güneş'e en yakın üçüncü gezegen olup şu an için üzerinde yaşam ve sıvı su barındırdığı kesin olarak bilinen tek astronomik cisimdir.
- [Yer bilimleri](https://tr.wikipedia.org/wiki/Yer_bilimleri) — Yer bilimleri, Dünya'nın ve atmosferinin fiziksel ve kimyasal yapısıyla uğraşan bir bilim dalı olup, Dünya gezegenine ait bütün doğa bilimi alanlarını kapsar.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Jeofizik) · CC BY-SA 4.0 — Görsel: CharlesC · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Earth_cutaway.png)*

---

## 2. Sismometre

![Sismometre](../../assets/lessons/seismometer.webp)

Sismometre; depremler, volkanik patlamalar ve patlamaların neden olduğu yer değiştirmelerine ve sarsıntılara tepki veren bir ölçüm cihazıdır. Genellikle bir zamanlama ve kayıt cihazıyla birlikte kullanılarak sismograf oluşturur. Daha önce kağıda (resme bakınız) veya filme ama artık dijital olarak kaydedilen ve işlenen bu cihazın çıktısı bir sismogramdır. Bu tür veriler depremlerin yerini belirlemek ve karakterize etmek ve Dünya'nın iç yapısını incelemek için kullanılır.

En basit türü bir ucu dayanaklı, öbür ucunda bir kayıt kalemi bulunan, yay ile desteklenmiş ağırlıklı bir çubuktan oluşmaktadır. Herhangi bir sarsıntı anında, üzerindeki ağırlık atıldığından dolayı, çubuğun sabit kalarak diğer bölümlerin salınması ilkesine göre çalışır. Kayıt kalemi, saat ibresi yönünde ağır ağır dönen bir silindir üzerinde sarsıntıları saptar. Günümüzde, gözlemevlerinde daha çok, benzer mekanik düzenekten yola çıkarak salınımları değişik elektronik aygıtlarla yükseltip otomatik olarak saptayan, çok daha duyarlı sismograf türleri kullanılmaktadır.

Ölçümler için bir doğrultu boyunca jeofonlar yere 1 metre saplanacak kadar yerleştirilir. Her bir jeofon arasında 1,5-2 metre bırakılır. Daha sonra, en baştaki jeofondan yerin altına titreşim yollanarak diğer jeofonlardan geri dönüş dalgaları ölçülür. Geri gelen s-p dalga boylarına göre zemin sınıflandırılır.

### 🔎 Modern aletler

Modern enstrümanlar elektronik sensörler, amplifikatörler ve kayıt cihazları kullanır. Çoğu, geniş bir frekans aralığını kapsayan geniş banttır. Bazı sismograflar 500 Hz ila 0,00118 Hz (1/500 = döngü başına 0,002 saniyeden, 1/0,00118 = döngü başına 850 saniyeye kadar) arasındaki frekanslardaki hareketleri ölçebilir. Yatay aletler için mekanik süspansiyon yukarıda açıklanan bahçe-kapısı olarak kalır. Dikey aletler, LaCoste süspansiyonu gibi bir tür sabit kuvvet süspansiyonu kullanır. LaCoste süspansiyonu, uzun periyot (yüksek hassasiyet) sağlamak için sıfır uzunlukta yay kullanır.

Bazı modern cihazlar, üç özdeş hareket sensörünün dikeyle aynı açıda, yatayda ise 120 derece aralıklarla yerleştirildiği "üç eksenli" veya "Galperin" tasarımını kullanır. Üç sensörün çıkışlarından dikey ve yatay hareketler hesaplanabilir.

**Maddenin ana başlıkları:** Sismoskop · Modern aletler

**Komşu kavramlar:**

- [Deprem](https://tr.wikipedia.org/wiki/Deprem) — Deprem, yer sarsıntısı, seizma veya zelzele, yer kabuğunda beklenmedik bir anda ortaya çıkan enerji sonucunda meydana gelen sismik dalgalanmalar ve bu dalgaların yeryüzünü sarsması olayıdır.
- [Volkanik patlama](https://tr.wikipedia.org/wiki/Volkanik_patlama) — Volkanik patlama; lav, tefra (kül, lapilli, volkanik bombalar ve volkanik bloklar) ve çeşitli volkanik gazların volkanik bir baca veya yarıktan dışarı atıldığı volkanologlar tarafından ayırt edilmiştir.
- [Patlama](https://tr.wikipedia.org/wiki/Patlama) — Patlama, genellikle ani ısı yükselmesi ve gaz salınımı ile oluşan, çok yüksek bir sesle birlikte gerçekleşen hızlı hacim artışı ve aşırı yüksek enerjinin açığa çıkmasına sebep olan kimyasal olaydır.
- [Sismograf](https://tr.wikipedia.org/wiki/Sismograf) — Sismometre; depremler, volkanik patlamalar ve patlamaların neden olduğu yer değiştirmelerine ve sarsıntılara tepki veren bir ölçüm cihazıdır.
- [Saat](https://tr.wikipedia.org/wiki/Saat) — Saat, zamanı ölçmeye yarayan alettir. İki farklı zaman arasındaki farkı insanlar tarafından oluşturulan ölçüler dahilinde ölçmeyi sağlar.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sismometre) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kinemetrics_seismograph.jpg)*

---

## 3. Dünya'nın manyetik alanı

![Dünya'nın manyetik alanı](../../assets/lessons/earth_s_magnetic_field.webp)

Dünya'nın manyetik alanı, diğer adıyla jeomanyetik alan, Dünya'dan uzaya doğru uzanan manyetik alandır. Dünya'dan çıkan manyetik alan, Güneş'ten gelen yüklü parçacıklardan oluşan Güneş rüzgarlarıyla buluşur. Manyetik alanın büyüklüğü, Dünya yüzeyinde 25 ve 65 microtesla arasıdır (0,25 ve 0,65 gauss arası). Kabaca bakarsak, bu alan, Dünya'nın dönüş eksenini baz alarak, yaklaşık 10 derece kaymış bir manyetik dipoldur. Diğer bir deyişle, düz bir dikdörtgen mıknatısın, yine aynı açıyla Dünya'nın merkezine konması gibidir. Kuzey jeomanyetik kutup, Grönland'ın yakınlarında kuzey yarımkürede olan kutup, aslında manyetik olarak Dünya'nın manyetik alanının güney kutbudur ve Güney jeomanyetik kutup da manyetik alanın kuzey kutbudur. Çubuk mıknatıslardan farklı olarak, Dünya'nın manyetik alanı zamanla değişir çünkü bu manyetik alan, Dünya'nın dönüş hareketinden meydana gelir (Dünya'nın içindeki yüksek sıcaklıktaki demir alaşımlarının yaptığı hareket).

Kuzey ve Güney manyetik kutuplar jeolojik zaman aralıkları arasında değişim gösterir; fakat bu değişim çok küçük hızlarla olduğundan genel pusulaların çalışmalarını engelleyecek bir harekette bulunmaz ve böylece pusulalar yön bulmakta kullanılabilir. Ancak, belirsiz zaman aralıklarında, yaklaşık birkaç yüz bin yıllar arası, Dünya'nın manyetik alanı, yer değiştirir ve kuzey ve güney kutupları birbirinin yerine geçer. Bu değişimler, kayalar üzerinde izler bıraktığından gözlemlenmiştir ve bu gözlemle, geçmişteki jeomanyetik alanlarla ilgili bilgi edinilmiştir. Bu tarzda bir bilgi, kıtaların ve okyanus tabanlarının levha hareketleriyle birlikte yer değiştirmesi üzerine yapılan çalışmalarda yardımcı olur.

### 🔎 Önemi

Dünya'nın manyetik alanı, Dünya'yı Güneş rüzgarlarından ve rüzgarlardan gelen yüklü parçacıklardan korur ve bu sayede bu tarz zararlı parçacıklar ozon tabakasını içinde bulunduran üst atmosfere zarar veremez. Ozon tabakası da Dünya'yı zararlı ultraviyole ışınlardan korur. Örnek olarak, manyetik alana sıkışan gazlar, güneş rüzgarları tarafından serbest kalabilir. Mars yüzeyindeki karbondioksidin kaybını baz alarak yapılan hesaplamalardan yola çıkılarak, manyetik alanın zayıflayarak azalmasının sonucu olarak, Mars neredeyse bütün atmosferini kaybetmiştir.

Dünya'nın, geçmişteki manyetik alanı üzerine yapılan çalışmalar, paleomanyetizma olarak bilinmektedir. Dünya'nın manyetik alanının polaritesi, manyetik kayaçlar içinde kaydedilmiştir, manyetik alan üzerindeki değişimler ise okyanusların orta seviyelerindeki sırtlardaki çizgilere bakarak anlaşılabilir.

### 🔎 Ana özellikleri

Herhangi bir noktada, Dünya'nın manyetik alanı, üç boyutlu vektör bazında tarif edilebilir. Normal prosedür açısından, pusula, yön bulmak için, yani manyetik kuzeyi bulmak için kullanılır. Gerçek kuzey ve manyetik kuzey arasındaki açı ise sapma (D) açısı olarak adlandırılır. Manyetik kuzeye bakarsak, manyetik kuzey ve yatay düzlem arasındaki açı ise eğilim (I) olarak adlandırılır. Manyetik alanın şiddeti (F) ise, mıknatıs üzerindeki kuvvetle doğru orantılıdır. Diğer genel bir gösterim ise, X, Y, Z bazındadır, X kuzeye, Y doğuya, Z ise aşağıya tekabül eder.

Manyetik alan şiddeti, çoğunlukla gauss (G) cinsinden ölçülür; fakat genel olarak nanotesla (nT) cinsinden yazılır. 1 Gauss, 100,000 nanotesla büyüklüğündedir. Nanotesla, aynı zamanda gamma (γ) olarak da adlandırılır. Tesla, manyetik alanın (B), SI ölçü birimidir.

**Maddenin ana başlıkları:** Önemi · Ana özellikleri · Manyetosfer · Zaman bağımlılığı · Fiziksel kökeni · Ölçümü ve analizi · Biomanyetizma

**Komşu kavramlar:**

- [Güneş](https://tr.wikipedia.org/wiki/G%C3%BCne%C5%9F) — Güneş, Güneş Sistemi'nin merkezinde yer alan bir yıldızdır.
- [Levha hareketleri](https://tr.wikipedia.org/wiki/Levha_hareketleri) — Levha tektoniği (Yunanca: Tekton, τεκτονικός, binayla ilgili anlamında), Dünya'nın litosferinin yaklaşık 3,4 milyar yıl öncesinden beri yavaş hareket eden birçok büyük tektonik levha içerdiği düşünülen genel kabul…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/D%C3%BCnya%27n%C4%B1n_manyetik_alan%C4%B1) · CC BY-SA 4.0 — Görsel: http://www.ngdc.noaa.gov/seg/geomag/operobs.shtml · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Total_Magnetic_Field_for_2000.jpg)*

---

## 📝 Çalışma Soruları

1. **Jeofizik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Jeofizik** maddesinin «Jeofizik sözcüğünün doğuşu» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Jeofizik** ile **Fizik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Sismometre** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Sismometre** maddesinin «Sismoskop» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Sismometre** ile **Deprem** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Dünya'nın manyetik alanı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Dünya'nın manyetik alanı** maddesinin «Önemi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Dünya'nın manyetik alanı** ile **Güneş** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Jeofizik**, **Sismometre**, **Dünya'nın manyetik alanı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Jeofizik Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Jeofizik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Jeofizik Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Jeofizik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Jeofizik Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Jeofizik Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Jeofizik Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
