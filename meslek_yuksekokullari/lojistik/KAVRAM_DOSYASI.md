[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Lojistik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Lojistik** | Logistics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Palet** | Pallet | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 11.053 |
| 3 | **Yarı römork kamyon** | Semi-trailer truck | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Depo** | Warehouse | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 28.511 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Lojistik"])
    B --> K1["Lojistik"]
    K1 -.-> K1_1("Nakliye")
    K1 -.-> K1_2("Envanter")
    B --> K2["Palet"]
    K2 -.-> K2_1("Palet")
    K2 -.-> K2_2("Ambalaj")
    B --> K3["Yarı römork kamyon"]
    K3 -.-> K3_1("Kamyon")
    K3 -.-> K3_2("Treyler")
    B --> K4["Depo"]
    K4 -.-> K4_1("Mal")
    K4 -.-> K4_2("Ürün")
```

---

## 1. Lojistik

![Lojistik](../../assets/lessons/logistics.webp)

Lojistik ya da nakliye; ürün, hizmet ve insan gibi kaynakların, ihtiyaç duyulan yerde ve istenen zamanda temin edilmesi için bir araç olarak tanımlanabilir. Herhangi bir pazarlama veya üretim organizasyonunun lojistik destek olmadan başarılması çok zordur. Lojistik; nakliye, envanter, depolama, malzeme idaresi ve ambalajlama bilgilerinin birleştirilmesini kapsar. Lojistik işletme sorumluluğu, ham maddenin coğrafi konumlanması, sürecin işletilmesi ve ihtiyaçların mümkün olan en düşük maliyetle karşılanarak işin bitirilmesidir. Lojistik yönetimi, tedarik zinciri yönetimi ve tedarik zinciri mühendisliği'nin bir parçasıdır.

Lojistik kelimesinin Türk Dil Kurumu sözlüğüne göre anlamı, "geri hizmet" olarak verilmiştir. TDK sözlüğünde "Kişilerin ihtiyaçlarını karşılamak üzere her türlü ürünün, hizmetin ve bilgi akışının çıkış noktasından varış noktasına kadar taşınmasının etkili ve verimli bir biçimde planlanması ve uygulanması." olarak tanımlanmıştır.

Lojistik, doğru zamanda doğru fiyatla, doğru miktara sahip olmak olarak tanımlanabilir. Lojistik bir proses bilimidir. Tüm endüstriyel sektörlerde, verimlilik, tedarik zinciri ve proje devreye alma sürelerinin istenen düzeyde olup olmadığı denetlenir. Lojistik, askerlerin ihtiyaçlarının kendileri tarafından karşılanması sürecinden doğmuş bir konsepttir ve bu temelden yola çıkarak çok daha ileriye gitmiştir. Antik Yunan, Roma ve Bizans uygarlıklarında ihtiyaçların dağıtımı ve finanse edilmesinden sorumlu Logistikas denen bölümler ve subaylar vardı. Oxford Üniversitesi, sözlüğünde lojistik kelimesi; ‘Askerlik biliminin personel, teçhizat, malzeme taşıma ve bakım ile ilgili bir dalı’ olarak tarif edilir.

### 🔎 Meslek eğitimi

Lojistik, özellikle akademik düzeyde endüstriyel ve ticari meslekler için ilginç bir meslek alanı haline gelmiştir. Dünya Bankası'nın yaptığı güncel bir çalışma olan 2014 Lojistik Performans Endeksi, lojistik uzmanlarının ve tedarik zinciri yönetimi uzmanlarının eğitimini küresel ekonominin işleyişi bakımından en önemli görevlerden biri olarak görmektedir.

Orta veya üst yönetim düzeyinde liderlik pozisyonları, hammadde tedarikçilerinden nihai tüketiciye kadar olan küresel tedarik zincirlerini kontrol ve optimize etmek amacıyla bugün akademik derecesine gerek duymaktadır. Lojistik ve tedarik zinciri yönetimi alanında uzmanlaşma sunan çok sayıda üniversite, lisans veya yüksek lisans programı bulunmaktadır.

Tedarik zinciri yönetimi ve lojistik konusunda araştırma ve eğitim üzerine yoğunlaşan dünyanın tek üniversitesi Hamburg'daki (Almanya) Kühne Lojistik Üniversitesi'dir.

### 🔎 (3PL) 3. parti lojistik

Günümüz ekonomik koşullarında şirketlerin asıl üretim (uzmanlık) alanlarının dışından çekilerek, maliyet azaltmayı hedeflemeleri nedeni ile bu sektör gelişimini hızlandırmıştır. 3.parti denmesinin nedeni aşağıdadır:

1. parti; Üretici, imalatçı, gönderici, toptancı vs. malın ve/veya hizmetin üreticisidir.

2. parti; Birinci partinin doğrudan müşterisi veya akışa göre tedarikçisi olan işletmedir.

3. parti; Dolayısıyla bu iki taraf arasındaki mal ve hizmet akışına giren şirkettir.

Kelime anlamıyla, lojistik hizmetlerinde dış kaynak kullanımı veya 3. Parti Lojistik tanımı geleneksel olarak halihazırda şirket bünyesindeki lojistik aktivitelerinin gerçekleştirmesi işinin 3. bir şirkete devredilmesidir. Bu bağlamda şirketler uluslararası nakliye, depolama, stok kontrolü, paketleme, etiketleme, sevkiyat, dağıtım vb.

**Maddenin ana başlıkları:** Meslek eğitimi · (3PL) 3. parti lojistik · Lojistiğin alanları

**Komşu kavramlar:**

- [Nakliye](https://tr.wikipedia.org/wiki/Nakliye) — Lojistik ya da nakliye; ürün, hizmet ve insan gibi kaynakların, ihtiyaç duyulan yerde ve istenen zamanda temin edilmesi için bir araç olarak tanımlanabilir.
- [Envanter](https://tr.wikipedia.org/wiki/Envanter) — Envanter, belirli bir tarihe ilişkin borç, alacak ve varlıkların miktarlarının ve değerlerinin, sayım, kontrol ve düzeltme yaparak saptanmasıdır.
- [Depolama](https://tr.wikipedia.org/wiki/Depolama) — Depolama; belirli nokta/noktalardan gelen ürünlerin/yüklerin teslim alınıp, belirli bir süre korunup, belirli nokta/noktalara gönderilmek üzere hazırlanmasıdır.
- [Ambalaj](https://tr.wikipedia.org/wiki/Ambalaj) — Ambalaj, ürünlerin, tüketiciye ulaştırılması aşamasında, taşınması, korunması, saklanması ve satışa sunulması için kullanılan herhangi bir malzemeden yapılmış ürünlerdir.
- [Ham madde](https://tr.wikipedia.org/wiki/Ham_madde) — Hammadde, endüstride bir ürün ya da yapının elde edilmesinde kullanılan gerekli bileşenlerin işlenip elde edilmesinden önceki durumudur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Lojistik) · CC BY-SA 4.0 — Görsel: Tomwsulcer · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Warehouse_in_New_Jersey_where_trucks_deliver_granite_slabs.jpg)*

---

## 2. Palet

![Palet](../../assets/lessons/pallet.webp)

Palet, dış ambalajın en önemli parçası olup, paketlenmiş ürünlerin forklift ya da transpalet aracılığı ile kolaylıkla taşınabilmesi için ahşap, plastik, metal veya bunların bileşiminden hazırlanmış malzemelerdir.

Genellikle ahşap malzemeden üretilen paletler, daha dayanıklı olması için nervürlü özel çivilerle birleştirilir. Dış ticaret ile artan palet dolaşımında, paletler zararlı böcek ve haşeratın bir diğer ülkeye ulaşıp o ülkenin bitki sağlığına zarar vermemesi için fumigasyon ya da ısıl işleme tabi tutularak zararlılardan temizlenmektedir. Bu konu ile ilgili uluslararası katı kurallar getirilmiştir.

### 🔎 Palet Standartları

Palet için verilen ilk ölçü uzunlamasına destek olarak konulan boyuna parçanın uzunluğunu, ikinci ölçü ise genişlik ölçüsünü verir. Kare ya da kareye yakın paletlerdeki yükün devrilmeye karşı direnci daha fazladır.

Evrensel olarak standartlaştırılmış bir palet ölçüsü yoktur, şirketler ve organizasyonlar kendi ihtiyaçlarına göre çeşitli ölçülerde paletler kullanmaktadırlar. Fakat bazı palet ölçüleri diğerlerine nazaran oldukça yaygın kullanılmaktadır.

ISO, yayımlamış olduğu 6780 nolu (ISO 6780: kıtalararası madde taşımacılığındaki düz paletler -- temel ölçüler ve töleranslar) standardıyla 6 çeşit palet ölçüsü standardize etmiştir.

Kuzey Amerika'da kullanılan paletlerin açık farkla çoğu ki bu rakam ABD'de üretilen ağaç paletlerin % 30'unu oluşturur, Süpermarketçiler Birliği denilebilecek (Grocery Manufacturers' Association GMA ) paletidir.

**Maddenin ana başlıkları:** Palet türleri · Palet Standartları

**Komşu kavramlar:**

- [Palet](https://tr.wikipedia.org/wiki/Palet) — Palet (ambalaj), ürünlerin dış ambalajlarında kullanılan ve taşımada kolaylık sağlayan araç
- [Ambalaj](https://tr.wikipedia.org/wiki/Ambalaj) — Ambalaj, ürünlerin, tüketiciye ulaştırılması aşamasında, taşınması, korunması, saklanması ve satışa sunulması için kullanılan herhangi bir malzemeden yapılmış ürünlerdir.
- [Forklift](https://tr.wikipedia.org/wiki/Forklift) — Forklift, kısa mesafelerde malzeme kaldırmak ve taşımak için kullanılan motorlu bir endüstriyel araçtır.
- [Transpalet](https://tr.wikipedia.org/wiki/Transpalet) — Transpalet, Palet-taşıyan veya Palet-taşıyıcı; insan kontrollü, yaya (manuel transpalet) veya motor (motorlu transpalet) gücüyle çalışan paletlere yüklenmiş yükleri hidrolik pompa gücüyle kaldırarak yatay olarak…
- [Ahşap](https://tr.wikipedia.org/wiki/Ah%C5%9Fap) — Ahşap, ağaçtan elde edilen doğal ve organik bir malzemedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Palet_%28ambalaj%29) · CC BY-SA 4.0 — Görsel: Dbenbenn · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wooden_pallet_with_glove.jpg)*

---

## 3. Yarı römork kamyon

![Yarı römork kamyon](../../assets/lessons/semi_trailer_truck.webp)

Yarı römork kamyon bir kamyon türüdür. Bir ya da daha fazla yük taşıma amaçlı bir yarı römorkun birleşimidir. Treyler veya yarı treyler, araca çeki demiri ve beşinci teker bağlantısı ile bağlanır.

**Komşu kavramlar:**

- [Kamyon](https://tr.wikipedia.org/wiki/Kamyon) — Kamyon, ağır yük taşımaya yarayan motorlu araçtır.
- [Treyler](https://tr.wikipedia.org/wiki/Treyler) — Treyler, römork veya dorse; motorlu bir taşıt tarafından çekilen ve taşıyacağı yükün özelliklerine has bir şekilde tasarlanıp imal edilen en az bir dingili ve çekildiği taşıta çeki oku, döner tabla, kanca v.b adlarla…
- [Yarı treyler](https://tr.wikipedia.org/wiki/Yar%C4%B1_treyler) — Yarı treyler veya yarı römork, aksı arkadan bulunan ve genellikle bir tır veya kamyon ile çekilen treylerdir.
- [Çeki demiri](https://tr.wikipedia.org/wiki/%C3%87eki_demiri) — Çeki demiri, çekme için bir aracın şasisine takılı bir alettir.
- [Beşinci teker bağlantısı](https://tr.wikipedia.org/wiki/Be%C5%9Finci_teker_ba%C4%9Flant%C4%B1s%C4%B1) — Beşinci tekerlek bağlantısı, yarı römork ile çekici kamyon, çekici ünite veya araba arasındaki bağlantıyı sağlar.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Yar%C4%B1_r%C3%B6mork_kamyon) · CC BY-SA 4.0 — Görsel: AlfvanBeem · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Peterbilt_359_Classic_(1977)_pic2.JPG)*

---

## 4. Depo

![Depo](../../assets/lessons/warehouse.webp)

Depo ya da ambar, Ticari değeri olan mal ve ürünlerin muhafazası amacıyla yapılmış özel yapılardır. Mamul mal üreticileri, ticari işletmeler, ithalat ve ihracat firmaları, toptan satıcılar, perakendeciler, nakliye firmaları gibi pek çok sektör tarafından kullanılmakta olan depolar, daha çok şehirlerin endüstriyel bölgelerinde yer almaktadır. Depo ayrıca Demiryolu, deniz taşımacılığı ve hava yolu taşımacılığı bünyesinde yükleme ve boşaltma mekanları olarak da kullanılabilmektedir. İçerisindeki mevcut mal sirkülasyonunun sağlanabilmesi amacıyla vinç, forklift gibi araçlar ve buna yardımcı palet adı verilen genellikle ağaç hammaddeli altlıkların kullanımı önemlidir.

**Maddenin ana başlıkları:** Depolama ve nakliye sistemleri

**Komşu kavramlar:**

- [Mal](https://tr.wikipedia.org/wiki/Mal) — Mal veya emtia, ekonomide insan gereksinimlerini ve isteklerini gidermek amacıyla alınıp satılan somut araçlar.
- [Ürün](https://tr.wikipedia.org/wiki/%C3%9Cr%C3%BCn) — Ürün, doğadan elde edilen, üretilen yararlı şey, emtia, mahsul.
- [Vinç](https://tr.wikipedia.org/wiki/Vin%C3%A7) — Vinç, genellikle bir halat, tel halat veya zincirlerle donatılmış, malzemeleri hem kaldırmak hem indirmek hem de yatay olarak hareket ettirmek için kullanılabilen bir makine türüdür.
- [Forklift](https://tr.wikipedia.org/wiki/Forklift) — Forklift, kısa mesafelerde malzeme kaldırmak ve taşımak için kullanılan motorlu bir endüstriyel araçtır.
- [Ağaç](https://tr.wikipedia.org/wiki/A%C4%9Fa%C3%A7) — Ağaç, genellikle odunsu bir gövdeye sahip, çok yıllık bir bitkidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Depo) · CC BY-SA 4.0 — Görsel: Tomwsulcer · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Warehouse_in_New_Jersey_where_trucks_deliver_granite_slabs.jpg)*

---

## 📝 Çalışma Soruları

1. **Lojistik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Lojistik** maddesinin «Meslek eğitimi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Lojistik** ile **Nakliye** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Palet** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Palet** maddesinin «Palet türleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Palet** ile **Palet** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Yarı römork kamyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Yarı römork kamyon** ile **Kamyon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Depo** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Depo** maddesinin «Depolama ve nakliye sistemleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Depo** ile **Mal** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Lojistik**, **Palet**, **Yarı römork kamyon**, **Depo** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Lojistik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Lojistik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Lojistik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Lojistik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Lojistik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Lojistik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Lojistik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
