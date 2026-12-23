[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Lojistik Yönetimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Lojistik** | Logistics | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Depo** | Warehouse | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 28.511 |
| 3 | **Forklift** | Forklift | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Dağıtım merkezi** | Distribution center | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 3.596 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Lojistik Yönetimi"])
    B --> K1["Lojistik"]
    K1 -.-> K1_1("Nakliye")
    K1 -.-> K1_2("Envanter")
    B --> K2["Depo"]
    K2 -.-> K2_1("Mal")
    K2 -.-> K2_2("Ürün")
    B --> K3["Forklift"]
    B --> K4["Dağıtım merkezi"]
    K4 -.-> K4_1("Ürün")
    K4 -.-> K4_2("Depo")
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

## 2. Depo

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

## 3. Forklift

![Forklift](../../assets/lessons/forklift.webp)

Forklift, kısa mesafelerde malzeme kaldırmak ve taşımak için kullanılan motorlu bir endüstriyel araçtır. 20. yüzyılın başlarında, şanzıman üreten Clark ve vinç üreten Yale & Towne Manufacturing gibi çeşitli şirketler tarafından geliştirilmiştir.

İkinci Dünya Savaşı'ndan bu yana forkliftlerin gelişimi ve kullanımı dünya genelinde büyük ölçüde artmıştır. Forkliftler, üretim ve depolama alanlarında vazgeçilmez ekipmanlar haline gelmiştir. 2013 yılında, dünya çapındaki en büyük 20 üretici toplam 30,4 milyar dolar satış hacmine ulaşmış ve 944.405 adet makine satılmıştır.

Modern forkliftlerin öncüleri, yükleri kaldırmak için elle çalışan vinç sistemleriydi. 1906 yılında Pennsylvania Railroad firması Altoona, Pensilvanya istasyonunda bagaj taşımak amacıyla batarya ile çalışan platformlu taşıma araçlarını kullanıma sundu.

Birinci Dünya Savaşı sırasında, İngiltere'de Ransomes, Sims & Jefferies (Ipswich) firması tarafından çeşitli malzeme taşıma ekipmanları geliştirildi. Bu gelişmeler, savaşın neden olduğu iş gücü eksikliğinden kaynaklanıyordu. 1917 yılında, Amerika Birleşik Devletleri’nde Clark firması kendi fabrikalarında motorlu ve kaldırma özellikli traktörler geliştirmeye ve kullanmaya başladı. 1919’da Towmotor Company ve 1920’de Yale & Towne Manufacturing, ABD’de kaldırma aracı pazarına girdi. 1920’ler ve 1930’lar boyunca forkliftlerin geliştirilmesi ve yaygınlaşması devam etti. Hidrolik sistemlerin kullanılmaya başlanması, ilk elektrikli forkliftlerin geliştirilmesi ve 1930’ların sonlarında standart paletlerin kullanılmaya başlanması, forkliftlerin popülerliğini büyük ölçüde artırdı.

### 🔎 Tarihi

Modern forkliftlerin öncüleri, yükleri kaldırmak için elle çalışan vinç sistemleriydi. 1906 yılında Pennsylvania Railroad firması Altoona, Pensilvanya istasyonunda bagaj taşımak amacıyla batarya ile çalışan platformlu taşıma araçlarını kullanıma sundu.

Birinci Dünya Savaşı sırasında, İngiltere'de Ransomes, Sims & Jefferies (Ipswich) firması tarafından çeşitli malzeme taşıma ekipmanları geliştirildi. Bu gelişmeler, savaşın neden olduğu iş gücü eksikliğinden kaynaklanıyordu. 1917 yılında, Amerika Birleşik Devletleri’nde Clark firması kendi fabrikalarında motorlu ve kaldırma özellikli traktörler geliştirmeye ve kullanmaya başladı. 1919’da Towmotor Company ve 1920’de Yale & Towne Manufacturing, ABD’de kaldırma aracı pazarına girdi. 1920’ler ve 1930’lar boyunca forkliftlerin geliştirilmesi ve yaygınlaşması devam etti.

### 🔎 Tasarım

Tipik bir denge ağırlıklı forklift aşağıdaki ana bileşenlerden oluşur:

Şasi – Mast, akslar, tekerlekler, denge ağırlığı, üst koruma kafesi ve güç kaynağının monte edildiği makinenin temel yapısıdır. Bazı forkliftlerde yakıt ve hidrolik sıvı depoları, şasiye entegre bir şekilde tasarlanmıştır.

Denge ağırlığı – Forkliftin arka kısmına yerleştirilmiş kütledir. Amacı, kaldırılan yükü dengelemektir. Elektrikli forkliftlerde büyük batarya, denge ağırlığının bir parçası olarak görev görebilir.

Kabin – Operatörün oturduğu alan olup, kontrol pedalları, direksiyon, kollar, anahtarlar ve göstergeleri içeren bir kontrol paneli barındırır. Kabin açık veya kapalı olabilir; her iki durumda da üst koruma kafesiyle çevrilidir. Kapalı kabinlerde, soğuk iklimlerde ısıtıcı; sıcak ortamlarda ise fan veya klima sistemi bulunabilir.

**Maddenin ana başlıkları:** Tarihi · Tasarım · Kullanım · Forklift Çeşitleri · Güvenlik · Mevzuatlar

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Forklift) · CC BY-SA 4.0 — Görsel: ForkliftTruck-blank.svg: Ewan ar Born derivative work: //Sertiontc · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Forklift_Truck-no_lines.svg)*

---

## 4. Dağıtım merkezi

![Dağıtım merkezi](../../assets/lessons/distribution_center.webp)

Dağıtım merkezi, ürünlerin nihai tüketicilere ulaştırılmadan önce depolandığı ve idare edildiği lojistik merkezidir. Ambar, depo, antrepo türünde olabilir. Dağıtım merkezleri; mal kabulünden depolamaya, sipariş işleme ve sevkiyata kadar bütün lojistik faaliyetlerini içermektedir. Dağıtım merkezleri, üreticiler, imalatçılar, ithalatçılar, ihracatçılar, toptancılar, perakendeciler, nakliye işletmeleri vb. tarafından kullanılır. Hammadde, mamul mal, ara mal, yedek parça, yardımcı malzeme, diğer stok ve rezervler dağıtım merkezlerinde bulunabilir.

**Komşu kavramlar:**

- [Ürün](https://tr.wikipedia.org/wiki/%C3%9Cr%C3%BCn) — Ürün, doğadan elde edilen, üretilen yararlı şey, emtia, mahsul.
- [Depo](https://tr.wikipedia.org/wiki/Depo) — Depo ya da ambar, Ticari değeri olan mal ve ürünlerin muhafazası amacıyla yapılmış özel yapılardır.
- [Lojistik](https://tr.wikipedia.org/wiki/Lojistik) — Lojistik ya da nakliye; ürün, hizmet ve insan gibi kaynakların, ihtiyaç duyulan yerde ve istenen zamanda temin edilmesi için bir araç olarak tanımlanabilir.
- [Ambar](https://tr.wikipedia.org/wiki/Ambar) — Bir ambar (Ulahça: ambare, Bulgarca: хамбар, romanlaştırılmış: hambar, Macarca: hombár, Rumence: pătul, Rusça: амбар, romanlaştırılmış: ambar, Sırpça: амбар veya чардак, romanlaştırılmış: ambar veya čardak) bir mısır…
- [Antrepo](https://tr.wikipedia.org/wiki/Antrepo) — Antrepo ya da ardiye, gümrük vergisine konu olup da henüz vergi ve resimleri ödenmemiş envanter ve diğer malların korunduğu, gerekiyorsa küçük tamamlayıcı işlemlerin yapıldığı gümrük binalarına yakın olan bir tür…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Da%C4%9F%C4%B1t%C4%B1m_merkezi) · CC BY-SA 4.0 — Görsel: Nick Saltmarsh · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Distribution_centre_(J_Sainsbury%27s).jpg)*

---

## 📝 Çalışma Soruları

1. **Lojistik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Lojistik** maddesinin «Meslek eğitimi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Lojistik** ile **Nakliye** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Depo** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Depo** maddesinin «Depolama ve nakliye sistemleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Depo** ile **Mal** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Forklift** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Forklift** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Dağıtım merkezi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Dağıtım merkezi** ile **Ürün** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Lojistik**, **Depo**, **Forklift**, **Dağıtım merkezi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Lojistik Yönetimi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Lojistik Yönetimi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Lojistik Yönetimi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Lojistik Yönetimi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Lojistik Yönetimi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Lojistik Yönetimi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Lojistik Yönetimi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
