[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Raylı Sistemler Makine Teknolojisi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Lokomotif** | Locomotive | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Boji** | Bogie | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 9.781 |
| 3 | **Railway brake** | Railway brake | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Dizel lokomotif** | Diesel locomotive | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 2.271 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Raylı Sistemler Makine Teknolojisi"])
    B --> K1["Lokomotif"]
    K1 -.-> K1_1("Buhar")
    K1 -.-> K1_2("Motor")
    B --> K2["Boji"]
    K2 -.-> K2_1("Demiryolu ulaşımı")
    B --> K3["Railway brake"]
    K3 -.-> K3_1("Brake")
    K3 -.-> K3_2("Train")
    B --> K4["Dizel lokomotif"]
    K4 -.-> K4_1("Lokomotif")
    K4 -.-> K4_2("Dizel motor")
```

---

## 1. Lokomotif

![Lokomotif](../../assets/lessons/locomotive.webp)

Lokomotif, raylar üstünde bir vagon dizisini çekmede kullanılan buharla ya da bir motorla çalışan makinedir. Fransızcadaki locomotive sözünden alınmıştır.

Demir yolu sistemleri, 16. yüzyılda kurulmuş, ama vagonlar 200 sene kadar hayvan gücüyle çekilmiş, 1804'te, Wales Bölgesi’nin (İngiltere) güney kesiminde, Richard Trevithick bir buharlı lokomotif geliştirmiştir. Bu lokomotif dökme demirden yapılma bazı maden ocağı raylarını kırmışsa da, vagonların çekilmesinde buhar gücünden yararlanılabileceğini, bacadan çıkan egzoz buharının ateşi canlandırmak için kullanılması yoluyla buhar üretiminin hızlandırılabileceğini ve düzgün yüzeyli raylar üstünde yer alan düzgün yüzeyli tekerleklerin tahrik gücünü iletebileceğini kanıtlamış, o tarihten sonra lokomotifler sürekli geliştirilmiştir.

### 🔎 Buharlı lokomotifler

Buharlı lokomotif, güçlü ve yalın bir makinedir. Bir silindire giren buhar, genleşerek, pistonu öbür uca iter. Silindirin dönüş hareketi sırasında bir kapak açılarak, genleşmiş buharın buradan dışarı çıkmasın Pistonun hareketi, mekanik bağlantılar aracılığı lokomotifin ana tahrik tekerleğini çevirir.

Trevithick lokomotifinin yapımını izleyen 25 sene içinde kömür taşınan demir yollarında sınırlı sayıda buharlı lokomotif başarıyla kullanıldı. Bunda, Napolyon Savaşları′nın sonlarına doğru, yem fiyatlarındaki bu yükselişin de önemli etkisi oldu. Dökme demirden yapılan levha yollar, buharlı lokomotifin ağırlığını çekecek güçte olmadıklarından, vagon tekerleklerini ne oturduğu "L" kesitli bu yolların yerini kısa bir süre sonra düz yüzeyli raylar ve flanşlı tekerlekler aldı.

### 🔎 Sınıflandırma

Buharlı lokomotifler, tekerleklerinin sayısına göre sınıflandırılır. Manevra istasyonlarında kullanılan küçük lokomotiflerin dışında, bütün modern buharlı lokomotiflerin ön tekerlekleri, bir mille, bojiye ya da vagon şasisine bağlanır. Bu tekerlekler, lokomotifin virajları almasını sağlar. Arkadaki tekerleklerse, ocağın ağırlığının taşınmasına yardım eder. ABD'de standart lokomotifler, yıllar boyu 4-4-0 tipindeydi; yani dört tane ön tekerlekleri ve dört tahrik tekerlekleri vardı; arka t yoktu. Ayrılık Savaşı'nda kullanılan General adlı ünlü lokomotif de bu türdendi. Daha sonra, Mikado tipi 2-8-2 sınıfından yük lokomotifi ortaya çıktı.

Avrupa'daysa, sınıflandırma yapmak için, tekerleklerin yerine, dingillerin sayısı belirtilir ve tahrik tekerleklere sayı yerine harf verilir. Böylece mesela ABD'de 2-6-2 sınıfından bir lokomotif, Almanya'da 1D1 diye sınıflandırılır.

**Maddenin ana başlıkları:** Buharlı lokomotifler · Sınıflandırma

**Komşu kavramlar:**

- [Buhar](https://tr.wikipedia.org/wiki/Buhar) — Buhar, bir maddenin, kritik noktasından düşük bir sıcaklıktaki gaz fazıdır.
- [Motor](https://tr.wikipedia.org/wiki/Motor) — Motor, herhangi bir enerji formunu (elektrik, kimyasal enerji, ısı vb.) alarak mekanik enerjiye, yani hareket enerjisine dönüştüren düzenektir.
- [Makine](https://tr.wikipedia.org/wiki/Makine) — Makine, bir iş yapmak için kuvvet uygulamak ve hareketi kontrol etmek için güç kullanan fiziksel bir sistemdir.
- [16. yüzyıl](https://tr.wikipedia.org/wiki/16._y%C3%BCzy%C4%B1l) — 16. yüzyıl, Jülyen takvimine göre 1501 yılıyla 1600 yılı arasındaki yüzyıldır.
- [İngiltere](https://tr.wikipedia.org/wiki/%C4%B0ngiltere) — İngiltere (İngilizce: England İngilizce telaffuz: [ˈɪŋɡlənd] ( dinle)), Birleşik Krallık'ı meydana getiren dört ülkeden biridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Lokomotif) · CC BY-SA 4.0 — Görsel: Richard Law · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_Flying_Scotsman_waits_to_run_the_last_service_of_the_day_-_geograph.org.uk_-_5133732.jpg)*

---

## 2. Boji

![Boji](../../assets/lessons/bogie.webp)

Boji, Demiryolu taşıtlarının bir bileşenidir. Görevi tekerleklerin hareketini sağlamak ve taşıtın geri kalan kısmını taşımaktır.

Bojinin esas kullanım amacı uzun olan demiryolu taşıtlarının kıvrımlı raylarda daha uyumlu geçişini sağlamak, rijid yapıya sahip olan sabit konumlu tren tekerlek dingilinde taşıtın vagon kısmında rayların pozisyonlarındaki düzensizliklerle olan bağını yok etmek amacı ile ikinci bir yay basamağı elde edebilmek ve böylece de sürüşteki konforu artırmaktır. Bojiler daha iyi sürüş özellikleri sağlamak, rayda daha az aşınmaya yol açmak ve daha az raydan çıkma tehlikesi sunmak ile yükümlü bileşendir. Bojideki dingil sayısı arttıkça ray kıvrımlarından geçişteki konumlanışları daha da önem kazanmaya başlar.

Bojinin gözlemleneceği sabit noktalar dingil kutularıdır. Dışarıdan konumlandırılmış yük vagonu bojileri için yatay genişlikleri; tekerlek dingilleri ve boji gövdesini uyumlu tutmak içindir ve UIC rayları için standart bir değer taşırlar. Dışarıdan konumlandırmadaki kasıt dingil yuvası ve boji gövdesinin parçalarının teker disklerinin dışında bulunmasıdır ki, içerden konumlandırılmış bojilerde tekerlerin arasında bulunurlar.

Yolcu vagonu ve lokomotif bojileri iki aşamalı yay sistemine sahipken, yük treni bojileri genelde tek aşamalı yaya sahiptirler. Teker dingil bileşenleri ile boji arasında birincil yay, boji ile vagon arasında ise ikincil yay yer alır.

Dingil yuvası üzerinde yer alan birincil yay tabaka, burma ya da lastik yaydır.

İkincil yay ise yolcu vagonlarında genelde burma ya da hava yaylarından, lokomotif bogîlerinde ise burma yaylardan oluşur

### 🔎 Anlamı

Bojinin esas kullanım amacı uzun olan demiryolu taşıtlarının kıvrımlı raylarda daha uyumlu geçişini sağlamak, rijid yapıya sahip olan sabit konumlu tren tekerlek dingilinde taşıtın vagon kısmında rayların pozisyonlarındaki düzensizliklerle olan bağını yok etmek amacı ile ikinci bir yay basamağı elde edebilmek ve böylece de sürüşteki konforu artırmaktır. Bojiler daha iyi sürüş özellikleri sağlamak, rayda daha az aşınmaya yol açmak ve daha az raydan çıkma tehlikesi sunmak ile yükümlü bileşendir. Bojideki dingil sayısı arttıkça ray kıvrımlarından geçişteki konumlanışları daha da önem kazanmaya başlar.

### 🔎 Temelleri

Bojinin gözlemleneceği sabit noktalar dingil kutularıdır. Dışarıdan konumlandırılmış yük vagonu bojileri için yatay genişlikleri; tekerlek dingilleri ve boji gövdesini uyumlu tutmak içindir ve UIC rayları için standart bir değer taşırlar. Dışarıdan konumlandırmadaki kasıt dingil yuvası ve boji gövdesinin parçalarının teker disklerinin dışında bulunmasıdır ki, içerden konumlandırılmış bojilerde tekerlerin arasında bulunurlar.

Yolcu vagonu ve lokomotif bojileri iki aşamalı yay sistemine sahipken, yük treni bojileri genelde tek aşamalı yaya sahiptirler. Teker dingil bileşenleri ile boji arasında birincil yay, boji ile vagon arasında ise ikincil yay yer alır.

Dingil yuvası üzerinde yer alan birincil yay tabaka, burma ya da lastik yaydır.

İkincil yay ise yolcu vagonlarında genelde burma ya da hava yaylarından, lokomotif bogîlerinde ise burma yaylardan oluşur

**Maddenin ana başlıkları:** Anlamı · Temelleri

**Komşu kavramlar:**

- [Demiryolu ulaşımı](https://tr.wikipedia.org/wiki/Demiryolu_ula%C5%9F%C4%B1m%C4%B1) — Bir yerden bir yere madeni bir yol üzerinde, mekanik bir güçle hareket ettirilen araçlar içinde, insan ve eşya taşımasını temin eden tesislerin hepsine birden demiryolu denir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Boji) · CC BY-SA 4.0 — Görsel: Ketamin at German Wikipedia · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Seitenkipper-Ua4201-Drehgestell.jpg)*

---

## 3. Railway brake

![Railway brake](../../assets/lessons/railway_brake.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A railway brake is a type of brake used on the cars of railway trains to enable deceleration, control acceleration (downhill) or to keep them immobile when parked. While the basic principle is similar to that on road vehicle usage, operational features are more complex because of the need to control multiple linked carriages and to be effective on vehicles left without a prime mover. Clasp brakes are one type of brakes historically used on trains.

In the earliest days of railways, braking technology was primitive. The first trains had brakes operative on the locomotive tender and on vehicles in the train, where "porters" or, in the United States brakemen, operated the brakes, traveling on the vehicle for that purpose. Some railways fitted a special deep-noted brake whistle to locomotives to indicate to the porters the necessity to apply the brakes. All the brakes at this stage of development were applied by operation of a screw and linkage to brake blocks applied to wheel treads, and these brakes could be used when vehicles were parked. In the earliest times, the porters travelled in crude shelters outside the vehicles, but "assistant guards" who travelled inside passenger vehicles, and who had access to a brake wheel at their posts, supplanted them. The braking effort achievable was limited and it was also unreliable, as the application of brakes by guards depended upon their hearing and responding quickly to a whistle for brakes.

An early development was the application of a steam brake to locomotives, where boiler pressure could be applied to brake blocks on the locomotive wheels.

### 🔎 Early developments

In the earliest days of railways, braking technology was primitive. The first trains had brakes operative on the locomotive tender and on vehicles in the train, where "porters" or, in the United States brakemen, operated the brakes, traveling on the vehicle for that purpose. Some railways fitted a special deep-noted brake whistle to locomotives to indicate to the porters the necessity to apply the brakes. All the brakes at this stage of development were applied by operation of a screw and linkage to brake blocks applied to wheel treads, and these brakes could be used when vehicles were parked. In the earliest times, the porters travelled in crude shelters outside the vehicles, but "assistant guards" who travelled inside passenger vehicles, and who had access to a brake wheel at their posts, supplanted them.

### 🔎 Continuous brakes

As train loads, gradients and speeds increased, braking became a more significant problem. In the late 19th century, significantly better continuous brakes started to appear. The earliest type of continuous brake was the chain brake

which used a chain, running the length of the train, to operate brakes on all vehicles simultaneously.

The chain brake was soon superseded by air-operated or vacuum operated brakes. These brakes used hoses connecting all the wagons of a train, so the operator could apply or release the brakes with a single valve in the locomotive.

These continuous brakes can be simple or automatic, the essential difference being what happens should the train break in two. With simple brakes, pressure is needed to apply the brakes, and all braking power is lost if the continuous hose is broken for any reason.

**Maddenin ana başlıkları:** Early developments · Continuous brakes · Types · Reversibility · Accidents with brakes

**Komşu kavramlar:**

- [Brake](https://en.wikipedia.org/wiki/Brake) — A brake is a mechanical device that inhibits motion by absorbing energy from a moving system.
- [Train](https://en.wikipedia.org/wiki/Train) — A train (from Old French trahiner, from Latin trahere, "to pull, to draw") is a series of connected vehicles that run along a railway track and transport people or freight.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Railway_brake) · CC BY-SA 4.0 — Görsel: MdE · CC BY-SA 3.0 de · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Klotzbremse_MaK_450_C.jpg)*

---

## 4. Dizel lokomotif

![Dizel lokomotif](../../assets/lessons/diesel_locomotive.webp)

Dizel lokomotif, dizel motorla çalışan bir demiryolu lokomotifidir. Temel olarak mekanik gücün tekerleklere iletilme şekli bakımından farklı olan birkaç tip dizel lokomotif geliştirilmiştir.

Erken içten yanmalı lokomotifler yakıt olarak gazyağı ve benzin kullanmaktaydı. Rudolf Diesel, 1898'de ilk dizel motorun patentini aldı. Tasarımındaki sürekli gelişmelerle boyutlarını küçüldü ve güç-ağırlık oranlarını lokomotife monte edilebilecek bir noktaya çıkardı. İçten yanmalı motorlar yalnızca sınırlı bir tork aralığında verimli bir şekilde çalışır ve düşük güçlü benzinli motorlar mekanik bir şanzımana bağlanabilirken, daha güçlü dizel motorlar yeni şanzıman biçimlerinin geliştirilmesini gerektirdi.

İlk başarılı dizel motorları dizel-elektrik şanzımanlarını kullanmaktaydılar ve 1925'te ABD'de az miktarda 600 bg (450 kW) gücünde dizel lokomotifler hizmete girdi. 1930'da Armstrong Whitworth, Arjantin'deki Buenos Aires Büyük Güney Demiryoluna Sulzer tasarımlı motorları kullanan iki adet 1,200 bg (890 kW) lokomotif teslim etti. 1933 yılında, Maybach tarafından geliştirilen dizel-elektrik teknolojisi, yüksek hızlı şehirlerarası iki araçlık bir set olan DRG Class SVT 877'yi itmek için kullanıldı ve 1935'ten başlayarak Almanya'daki diğer düzleştirilmiş araç setleriyle seri üretime girdi. 1934 yılının sonlarında, General Motors'un 1930–34'teki araştırma ve geliştirme çalışmaları ve Budd Company'nin hafif gövde tasarımındaki ilerlemeler ile elektrik itiş gücü yüksek hızlı ana hat yolcu hizmetine getirildi.

II. Dünya Savaşı'ndan sonra elde edilen ekonomik iyileşme sonucunda birçok ülkede dizel lokomotifler yaygın olarak benimsendi.

### 🔎 Tarihi

Erken içten yanmalı lokomotifler yakıt olarak gazyağı ve benzin kullanmaktaydı. Rudolf Diesel, 1898'de ilk dizel motorun patentini aldı. Tasarımındaki sürekli gelişmelerle boyutlarını küçüldü ve güç-ağırlık oranlarını lokomotife monte edilebilecek bir noktaya çıkardı. İçten yanmalı motorlar yalnızca sınırlı bir tork aralığında verimli bir şekilde çalışır ve düşük güçlü benzinli motorlar mekanik bir şanzımana bağlanabilirken, daha güçlü dizel motorlar yeni şanzıman biçimlerinin geliştirilmesini gerektirdi.

İlk başarılı dizel motorları dizel-elektrik şanzımanlarını kullanmaktaydılar ve 1925'te ABD'de az miktarda 600 bg (450 kW) gücünde dizel lokomotifler hizmete girdi. 1930'da Armstrong Whitworth, Arjantin'deki Buenos Aires Büyük Güney Demiryoluna Sulzer tasarımlı motorları kullanan iki adet 1,200 bg (890 kW) lokomotif teslim etti.

**Maddenin ana başlıkları:** Tarihi

**Komşu kavramlar:**

- [Lokomotif](https://tr.wikipedia.org/wiki/Lokomotif) — Lokomotif, raylar üstünde bir vagon dizisini çekmede kullanılan buharla ya da bir motorla çalışan makinedir.
- [Dizel motor](https://tr.wikipedia.org/wiki/Dizel_motor) — Dizel motor, içten yanmalı bir motor tipidir.
- [Demiryolu ulaşımı](https://tr.wikipedia.org/wiki/Demiryolu_ula%C5%9F%C4%B1m%C4%B1) — Bir yerden bir yere madeni bir yol üzerinde, mekanik bir güçle hareket ettirilen araçlar içinde, insan ve eşya taşımasını temin eden tesislerin hepsine birden demiryolu denir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dizel_lokomotif) · CC BY-SA 4.0 — Görsel: Andrey Kurmelyov · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%A7%D0%9C%D0%AD3-2908,_%D0%A3%D0%BA%D1%80%D0%B0%D0%B8%D0%BD%D0%B0,_%D0%94%D0%BD%D0%B5%D0%BF%D1%80%D0%BE%D0%BF%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D1%81%D0%BA%D0%B0%D1%8F_%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C,_%D0%BF%D0%B5%D1%80%D0%B5%D0%B3%D0%BE%D0%BD_%D0%92%D1%81%D1%82%D1%80%D0%B5%D1%87%D0%BD%D1%8B%D0%B9_-_%D0%94%D0%BD%D0%B5%D0%BF%D1%80%D0%BE%D0%BF%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D1%81%D0%BA-%D0%AE%D0%B6%D0%BD%D1%8B%D0%B9_(Trainpix_138895).jpg)*

---

## 📝 Çalışma Soruları

1. **Lokomotif** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Lokomotif** maddesinin «Buharlı lokomotifler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Lokomotif** ile **Buhar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Boji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Boji** maddesinin «Anlamı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Boji** ile **Demiryolu ulaşımı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Railway brake** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Railway brake** maddesinin «Early developments» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Railway brake** ile **Brake** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Dizel lokomotif** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Dizel lokomotif** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Dizel lokomotif** ile **Lokomotif** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Lokomotif**, **Boji**, **Railway brake**, **Dizel lokomotif** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Raylı Sistemler Makine Teknolojisi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Raylı Sistemler Makine Teknolojisi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Raylı Sistemler Makine Teknolojisi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Raylı Sistemler Makine Teknolojisi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Raylı Sistemler Makine Teknolojisi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Raylı Sistemler Makine Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Raylı Sistemler Makine Teknolojisi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
