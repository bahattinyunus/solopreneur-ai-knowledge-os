[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Ambalaj Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Ambalaj** | Packaging | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Oluklu mukavva** | Corrugated fiberboard | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 5.913 |
| 3 | **Blister paketi** | Blister pack | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Alüminyum kutu** | Aluminum can | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Ambalaj Mühendisliği"])
    B --> K1["Ambalaj"]
    K1 -.-> K1_1("Ürün")
    K1 -.-> K1_2("Tüketici")
    B --> K2["Oluklu mukavva"]
    K2 -.-> K2_1("Kâğıt")
    K2 -.-> K2_2("Karton")
    B --> K3["Blister paketi"]
    K3 -.-> K3_1("Ambalaj")
    K3 -.-> K3_2("Nem")
    B --> K4["Alüminyum kutu"]
    K4 -.-> K4_1("Konserve kutusu")
    K4 -.-> K4_2("Alüminyum")
```

---

## 1. Ambalaj

![Ambalaj](../../assets/lessons/packaging.webp)

Ambalaj, ürünlerin, tüketiciye ulaştırılması aşamasında, taşınması, korunması, saklanması ve satışa sunulması için kullanılan herhangi bir malzemeden yapılmış ürünlerdir. Paketleme aynı zamanda paket tasarlama, değerlendirme ve üretme sürecini de ifade eder. Paketleme, malları nakliye, depolama, lojistik, satış ve son kullanım için hazırlamanın koordineli bir sistemi olarak tanımlanabilir. Ambalaj ürünü içerir, korur, muhafaza eder, taşır, bilgilendirir ve satar. En yaygın kullanılan ambalajlar paket, kutu, teneke, poşet, çuval, şişe, kap, torba, kasa, kavanoz ve diğerleridir. Ambalaj üretiminde plastik, cam, metal, ahşap, kağıt, karton, lif gibi malzemeler kullanılır.

### 🔎 Ambalajın tarihi

İlk paketler o sırada mevcut olan doğal malzemelerle yapıldı: saz sepetler, şarap tulumları (bota çantalar), ahşap sandıklar, çanak çömlek vazolar, seramik amforalar, ahşap fıçılar, dokuma çantalar vb. işlenmiş malzemeler geliştirildikçe ambalajların yapımında kullanıldı: ilki cam ve bronz kaplardı. Eski ambalajların incelenmesi arkeolojinin önemli bir konusudur.

Kağıdın ambalajda ilk kullanımı, Çinliler tarafından MÖ birinci veya ikinci yüzyılda gıda sarmak için kullanılan işlenmiş dut kabuğu yapraklarıydı.

Avrupa'da kağıt benzeri malzemelerin kullanımı, Romalılar'ın tütsü paketlemede kötü kalite ve geri dönüştürülmüş papirüs kullandığı zamandı.

Kağıdın ambalajda en eski kayıtlı kullanımı ise Kahire'de Arap Mısır pazarlarını gezen Fars gezgininin müşterilere sebze, baharat ve donanım satıldıktan sonra kağıda sarıldığını not ettiği notlarıydı.

### 🔎 Paketleme makineleri

Paketleme makinesi seçimi, teknik yetenekler, işgücü gereksinimi, işçi güvenliği, sürdürülebilirlik, servis verilebilirlik, güvenilirlik, paketleme hattıyla birleştirilebilme özelliği, sermaye maliyeti, taban alanı, esneklik (değişim- fazla, malzeme, çoklu ürün vb.), enerji gereksinimleri, giden paketlerin kalite kontrolu, nitelikler (gıda, ilaç vb. için), iş hacmi, verimlilik, üretkenlik, ergonomi, yatırım getirisi vb. kapsar.

Paketleme makinesi şunlardan birisi olabilir:

standart, kullanıma hazır ekipman olarak satın alınan

özel yapım veya özel operasyonlara göre özel olarak satın alınan

şirket içi mühendisler ve bakım personeli tarafından üretilen veya değiştirilen

Paketleme hattındaki otomasyon çalışmalarında giderek daha çok programlanabilir mantık denetleyicisi ve robotik kullanılmaktadır.

**Maddenin ana başlıkları:** Ambalajın tarihi · Malzeme cinslerine göre ambalaj malzemeleri · Ambalaj ve paketlemede kullanılan semboller · Ambalaj türleri · Paketleme makineleri

**Komşu kavramlar:**

- [Ürün](https://tr.wikipedia.org/wiki/%C3%9Cr%C3%BCn) — Ürün, doğadan elde edilen, üretilen yararlı şey, emtia, mahsul.
- [Tüketici](https://tr.wikipedia.org/wiki/T%C3%BCketici) — Tüketici, iktisadi mal ve hizmetleri belirli bir bedel karşılığında satın alarak kullanan kişidir.
- [Paket](https://tr.wikipedia.org/wiki/Paket)
- [Kutu](https://tr.wikipedia.org/wiki/Kutu) — Kutu; çoğunlukla düz bir tabanı ve kapağı bulunan; genellikle küp veya dikdörtgenler prizması şeklinde üretilmiş kap.
- [Teneke](https://tr.wikipedia.org/wiki/Teneke) — Teneke, iki yüzü elektroliz yoluyla kaplanan sac malzemeye ve bu malzemeden yapılan 20 litrelik kaplara verilen isim.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ambalaj) · CC BY-SA 4.0 — Görsel: Astets · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:3_tubusu2_30x15.jpg)*

---

## 2. Oluklu mukavva

![Oluklu mukavva](../../assets/lessons/corrugated_fiberboard.webp)

Oluklu mukavva iki düz kâğıt kökenli plaka arasına yivle dalga verilmiş kâğıt kökenli malzeme konulması ile oluşturulan malzemedir. Genellikle kutu üretiminde kullanılmaktadır.

Oluklu mukavva, genellikle 0.25 mm kalınlığın üzerindeki kâğıt levhalardan oluşmaktadır. Oluklu mukavva bazen karton olarak anılsa da karton farklı bir malzemedir.

Oluklu mukavvanın temeli 19.Yüzyıl ortalarında şekillendirilmiş kâğıtların nazik malzemelerin nakliyesinde kullanılması ile başlar. Patenti ise 1856 yılında İngiltere'de alınır. Ancak şu an anladığımız anlamda kullanımı Albert Jones tarafından New York'ta gerçekleşir. Jones, ilk defa lamba camlarının korunması amacıyla silindir şeklinde oluklu mukavvalar geliştirir.

İlk makine ise 1874 yılında yüksek miktarlı oluklu mukavva üretmek amacıyla G. Smyth tarafından tasarlanır ve aynı yıl Oliver Long tarafından Jones'in geliştirdiği buluş paralelinde üretilir. Bugün bilinen oluklu mukavva üretimi tekniği de bu makineye dayanmaktadır.

1890 yılında İskoçya'da doğan Robert Gair ilk oluklu mukavva kutuyu keşfetti.Oluklu mukavva plakalarını yarı keserek kurmalı bir kutu yapan Gair, bir gün nakliye hasarına uğrayan daktiloların koruma amaçlı bir sipariş alınca fabrikasyon üretimine geçmiştir. Oluklu mukavva 20. Yüzyılda ahşap ambalajın yerine geçmiş kullanımı oldukça yaygınlaşmıştır.

Oluklu mukavvakutular ilk olarak cam ve porselen çanak gibi nakliye esnasında kolaylıkla kırılabilen malzemelerin paketlemesinde kullanılmış, daha sonra ise meyvelerin tüketiciye zedelenmeden ulaşmasını sağlamak amacıyla meyve sandığı olarak kullanılmaya başlamıştır. Günümüzde ise vazgeçilmez bir ambalaj malzemesi olarak yerini almıştır.

### 🔎 Tarihçe

Oluklu mukavvanın temeli 19.Yüzyıl ortalarında şekillendirilmiş kâğıtların nazik malzemelerin nakliyesinde kullanılması ile başlar. Patenti ise 1856 yılında İngiltere'de alınır. Ancak şu an anladığımız anlamda kullanımı Albert Jones tarafından New York'ta gerçekleşir. Jones, ilk defa lamba camlarının korunması amacıyla silindir şeklinde oluklu mukavvalar geliştirir.

İlk makine ise 1874 yılında yüksek miktarlı oluklu mukavva üretmek amacıyla G. Smyth tarafından tasarlanır ve aynı yıl Oliver Long tarafından Jones'in geliştirdiği buluş paralelinde üretilir. Bugün bilinen oluklu mukavva üretimi tekniği de bu makineye dayanmaktadır.

1890 yılında İskoçya'da doğan Robert Gair ilk oluklu mukavva kutuyu keşfetti.Oluklu mukavva plakalarını yarı keserek kurmalı bir kutu yapan Gair, bir gün nakliye hasarına uğrayan daktiloların koruma amaçlı bir sipariş alınca fabrikasyon üretimine geçmiştir.

### 🔎 Oluklu mukavva üretimi

Oluklu mukavvalar yüksek hassasiyet gerektiren makinalarda üretilirler. Bunlar dakikada 500 feet (157m/dak) ve üzeri hızda üretim yapan makinalardır ve eğrilme, deformasyon gibi bazı problemlerin oluşmaması için çok kompleks mekanizmalara sahiptirler.

Kâğıtlar, yüksek buhar basıncı ile nemlendirilirler. Nemlendirmenin amacı kâğıda istenilen özelliklerde dalga verebilmek ve tutkallamak için yumuşatmaktır. İşlem önemli miktarda su gerektirmektedir.

Kâğıt plakalar şekillendirdikten sonra neminden arındırılır. Yeni formunda 120-180 C'de kurutma işlemine tabi tutulurlar. Oluklu mukavva üretiminde oldukça yüksek enerji tüketilmektedir.

Selüloz ve bakır liflerinden elde edilen bu koli ham maddesi sağlamlığını bünyesindeki bakır birleşiminden almaktadır. Bu koli çeşidinin ön yüz kısmında lineer olarak tabir edilen kâğıt kullanılırken, iç kısmında ise fluting cinsi kâğıt kullanılır.

**Maddenin ana başlıkları:** Tarihçe · Oluklu mukavva üretimi

**Komşu kavramlar:**

- [Kâğıt](https://tr.wikipedia.org/wiki/K%C3%A2%C4%9F%C4%B1t) — Kâğıt, çoğunlukla yazma işlemlerinde kullanılan, üzerine baskı ya da çizim yapılabilen veya ambalaj amacıyla kullanılan ince malzemedir.
- [Karton](https://tr.wikipedia.org/wiki/Karton) — Bir karton, genellikle kağıt tahta ve bazen oluklu mukavvadan yapılmış bir kutu veya kaptır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Oluklu_mukavva) · CC BY-SA 4.0 — Görsel: Richard Wheeler (Zephyris) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Corrugated_Cardboard.JPG)*

---

## 3. Blister paketi

![Blister paketi](../../assets/lessons/blister_pack.webp)

Blister, tablet veya kapsüllerin korunmasını sağlayan bir ambalaj çeşididir. İçerisindeki ürünü nem, toz, mikroorganizma gibi dış etmenlerden uzun süre korur. Şeffaf olduğu gibi, saydam olmayan blisterler ürünü gün ışığından korumada etkilidir.

Blister Ambalajlarda PVC ve PET hammadde kullanılmaktadır. İlaç sektörü başta olmakla birlikte, Otomotiv sektöründe araç kaportası, ön konsol gibi birçok yerde kullanılır. Gıda ambalajlarında sos kaplarından paket serviste kullanılan birçok ürün blister ambalajdır. Ambalaj sektöründe ürünleri raflarda sergilenmesinde öne çıkmaktadır. Ürünleri mukavemetli bir şekilde muhafaza eder. Daha bunlar gibi aklınıza gelebilecek her üründe kullanılmaktadır. Seri bir üretim olarak üretildiğinden maliyeti oldukça uygundur.

Paketlenecek ürün, ısıyla şekil verilerek açılan yuvalara yerleştirilir. Sonra yine ısı yardımıyla arka kısmına alüminyum, kâğıt veya plastik bir yüzey yapıştırılır. Bu işlem için Blister / Termoform yapıştırma makinası kullanılır.

Üründe kullanılan hammadde türü ve kalınlığına göre ısı ayarı yapılır. Yapıştırmada ortalama 80 ile 100 derece kullanılır. Blister yapıştırma makinası için bakabilirsiniz.

Paketlenecek olan ürün çeşidine göre blister malzemesi şeffaf plastik, opak plastik, alüminyum veya karton olabilir.

**Komşu kavramlar:**

- [Ambalaj](https://tr.wikipedia.org/wiki/Ambalaj) — Ambalaj, ürünlerin, tüketiciye ulaştırılması aşamasında, taşınması, korunması, saklanması ve satışa sunulması için kullanılan herhangi bir malzemeden yapılmış ürünlerdir.
- [Nem](https://tr.wikipedia.org/wiki/Nem) — Nem ölçümlerinde; mutlak nem, bağıl nem ve spesifik nem gibi türler hesaplanır.
- [Mikroorganizma](https://tr.wikipedia.org/wiki/Mikroorganizma) — Bir mikroorganizma (Yunanca mikrós; "küçük" ve ὀργανισμός, organismós; canlı "organizma"'dan gelmektedir.) veya mikrop (genellikle çıplak gözle görülemeyecek kadar küçük anlamında) mikroskobik bir organizmadır.
- [PVC](https://tr.wikipedia.org/wiki/PVC) — Polivinil klorür, (genelde PVC olarak kısaltılır) oldukça geniş kullanım alanı olan bir plastik polimer.
- [İlaç](https://tr.wikipedia.org/wiki/%C4%B0la%C3%A7) — İlaç, canlı hücre üzerinde oluşturduğu etki ile bir hastalığın tanısını, iyileştirilmesi veya semptomlarının azaltılması amacıyla tedavisini veya bu hastalıktan korunmayı mümkün kılan, canlılara değişik uygulama…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Blister_paketi) · CC BY-SA 4.0 — Görsel: Michiel4 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pharmaceutical_Blister_Pack_b.png)*

---

## 4. Alüminyum kutu

![Alüminyum kutu](../../assets/lessons/aluminium_can.webp)

Bazen hatalı bir şekilde "konserve kutusu" olarak adlandırılan bir alüminyum teneke kutu, öncelikle alüminyumdan yapılan ambalajlar için bir kaptır. Genellikle süt ve çorba gibi yiyecek ve içeceklerde, ayrıca yağ, kimyasallar ve diğer sıvılar gibi ürünler için kullanılır. Küresel üretim yıllık 180 milyardır ve alüminyumun dünyadaki en büyük tek kullanım alanını oluşturmaktadır.

Kutularda alüminyum kullanımı 1957'de başlamıştır. Alüminyum daha fazla işlenebilirlik sunar ve üretim kolaylığı sağlar; bu, iki parçanın kabarmasına neden oldu; burada, tenekenin üst kısmı hariç, zahmetle iki parça çelikten imal edilmek yerine, tek bir alüminyum parçanın üzerine damgalandı. Bir etiket doğrudan kutunun yanına basılır veya eğri yüzeyinin dışına yapıştırılarak içeriği belirtilir.

Çoğu alüminyum kutu iki parçadan oluşur. Taban ve gövde, düz bir plaka veya sığ bir kaptan "çekilir" veya "çekilir ve ütülenir". Doldurduktan sonra, teneke kutu "son" teneke kutu üzerine kapatılır.

Alüminyumun çelik (teneke) kutularının avantajları;

kolay açılır alüminyum uçların kullanımı: konserve açacağı için gerek yok

İçecek kutuları için kolay açılır alüminyum uç, 1962'de Pittsburgh Brewing Company için Alcoa tarafından geliştirilmiştir ve şimdi konserve bira pazarının yaklaşık% 100'ünde kullanılmaktadır.

Alüminyum kutular genellikle geri dönüştürülmüş alüminyumdan - alüminyum atıklardan yapılır; standart bir Kuzey Amerika kutusunun yaklaşık% 68'i geri dönüştürülmüş alüminyumdur. 2012'de İsviçre'de satılan alüminyum içecek tenekelerinin% 92'si geri dönüştürüldü. Kutular, dünya çapında% 69 oranında en geri dönüşümlü içecek kabıdır.

### 🔎 Kullanım

Kutularda alüminyum kullanımı 1957'de başlamıştır. Alüminyum daha fazla işlenebilirlik sunar ve üretim kolaylığı sağlar; bu, iki parçanın kabarmasına neden oldu; burada, tenekenin üst kısmı hariç, zahmetle iki parça çelikten imal edilmek yerine, tek bir alüminyum parçanın üzerine damgalandı. Bir etiket doğrudan kutunun yanına basılır veya eğri yüzeyinin dışına yapıştırılarak içeriği belirtilir.

Çoğu alüminyum kutu iki parçadan oluşur. Taban ve gövde, düz bir plaka veya sığ bir kaptan "çekilir" veya "çekilir ve ütülenir". Doldurduktan sonra, teneke kutu "son" teneke kutu üzerine kapatılır.

Alüminyumun çelik (teneke) kutularının avantajları;

kolay açılır alüminyum uçların kullanımı: konserve açacağı için gerek yok

**Maddenin ana başlıkları:** Kullanım

**Komşu kavramlar:**

- [Konserve kutusu](https://tr.wikipedia.org/wiki/Konserve_kutusu) — Bir konserve bankası, teneke, teneke kutu, çelik teneke kutu, çelik ambalaj veya kutudur.
- [Alüminyum](https://tr.wikipedia.org/wiki/Al%C3%BCminyum) — Alüminyum, atom numarası 13 ve simgesi Al olan kimyasal element.
- [Teneke](https://tr.wikipedia.org/wiki/Teneke) — Teneke, iki yüzü elektroliz yoluyla kaplanan sac malzemeye ve bu malzemeden yapılan 20 litrelik kaplara verilen isim.
- [Ambalaj](https://tr.wikipedia.org/wiki/Ambalaj) — Ambalaj, ürünlerin, tüketiciye ulaştırılması aşamasında, taşınması, korunması, saklanması ve satışa sunulması için kullanılan herhangi bir malzemeden yapılmış ürünlerdir.
- [Süt](https://tr.wikipedia.org/wiki/S%C3%BCt) — Süt, memelilerin meme bezleri tarafından üretilen beyaz sıvı bir besindir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Al%C3%BCminyum_kutu) · CC BY-SA 4.0 — Görsel: Marcos André · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Drinking_can_ring-pull_tab.jpg)*

---

## 📝 Çalışma Soruları

1. **Ambalaj** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Ambalaj** maddesinin «Ambalajın tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Ambalaj** ile **Ürün** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Oluklu mukavva** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Oluklu mukavva** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Oluklu mukavva** ile **Kâğıt** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Blister paketi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Blister paketi** ile **Ambalaj** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Alüminyum kutu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Alüminyum kutu** maddesinin «Kullanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Alüminyum kutu** ile **Konserve kutusu** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Ambalaj**, **Oluklu mukavva**, **Blister paketi**, **Alüminyum kutu** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Ambalaj Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Ambalaj Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Ambalaj Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Ambalaj Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Ambalaj Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Ambalaj Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Ambalaj Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
