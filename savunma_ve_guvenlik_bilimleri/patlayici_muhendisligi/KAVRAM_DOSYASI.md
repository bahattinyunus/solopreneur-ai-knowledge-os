[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Patlayıcı Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Patlayıcı madde** | Explosive | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Dinamit** | Dynamite | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 3.059 |
| 3 | **Alfred Nobel** | Alfred Nobel | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Delme ve patlatma** | Drilling and blasting | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Patlayıcı Mühendisliği"])
    B --> K1["Patlayıcı madde"]
    K1 -.-> K1_1("Gaz")
    K1 -.-> K1_2("Katı")
    B --> K2["Dinamit"]
    K2 -.-> K2_1("Nitrogliserin")
    K2 -.-> K2_2("Diatomit")
    B --> K3["Alfred Nobel"]
    K3 -.-> K3_1("Stokholm")
    K3 -.-> K3_2("İsveç")
    B --> K4["Delme ve patlatma"]
    K4 -.-> K4_1("Patlayıcı madde")
    K4 -.-> K4_2("Yeraltı madenciliği")
```

---

## 1. Patlayıcı madde

![Patlayıcı madde](../../assets/lessons/explosive.webp)

Patlayıcı madde, hararet veya şok tesiri ile kimyasal değişikliğe uğrayan, yüksek derecede ısı, çok hacimde gaz meydana getiren, katı, sıvı veya gaz hâlindeki kimyasal maddelerdir.

Kuvvetli patlayıcıların pek çoğu, kapalı bir sistemde olmadıkları veya bir şok tesirine maruz kalmayıp tutuşturuldukları zaman patlamak yerine sadece yanarlar.

Patlayıcı maddeler, kararsız hâldeki kimyasal madde veya madde karışımları olup, darbe veya kıvılcım gibi bir etkiye maruz kalması sonucu kendi kendine ilerleyen son derece hızlı kimyasal reaksiyonlarla kararlı bileşiklere dönüşürken yüksek ısı, ses, darbe etkisi ve gazlar ortaya çıkarırlar. Yanma süresi çok hızlı olduğundan yanma için gerekli oksijen havadan sağlanamaz. Bu nedenle patlayıcı madde yapısında oksitleyiciler bulunması gerekir.

Patlayıcı maddeler şoka maruz kaldığında patlayabilir. Depolanması, saklanması ve taşınması risk taşır. Özellikle Cıva(II) Fülminat kendi ağırlığında bile patlayabilir. TNT, ANFO, Dinamit, C-4, Karabarut, Dumansız barut vb. gibi patlayıcılar depolanması en kolay patlayıcılar arasındadır. Amonyum Nitrat, Potasyum klorat gibi oksitleyici bileşikler tek başına patlayıcı değildir ancak bazı maddelerle homojen veya heterojen hâline getirilmesiyle güçlü patlayıcı madde hâline dönüşür. Örneğin bir tür patlayıcı olan ANFO'nun yapımında kullanılan Fuel oil yanıcı, Amonyum nitrat ise yanıcı olmayan maddedir. Bu iki karışım bir araya geldiğinde Amonyum Nitrat, Fuel Oil'de oksitleyici rol oynar. C-4 patlayıcı şoka karşı çok hassas olan Aseton Peroksit ve RDX karışımlarından oluşur. Ancak özel işlemlerden geçen C-4 aleve maruz kaldığında (fünye ile şok uygulanmadığı sürece) sadece yanar.

**Komşu kavramlar:**

- [Gaz](https://tr.wikipedia.org/wiki/Gaz) — Gaz, maddenin 4 temel hâlinden biridir. Bu haldeyken maddenin yoğunluğu çok az, akışkanlığı son derece fazladır.
- [Katı](https://tr.wikipedia.org/wiki/Kat%C4%B1) — Katı, maddenin atomları arasındaki boşluğun en az olduğu halidir. "Katı" olarak adlandırılan bu haldeki maddelerin kütlesi, hacmi ve şekli belirlidir.
- [Sıvı](https://tr.wikipedia.org/wiki/S%C4%B1v%C4%B1) — Sıvı, maddenin ana hâllerinden biridir. Sıvılar, belli bir şekli olmayan maddelerdir; içine konuldukları kabın şeklini alır, akışkandırlar.
- [ANFO](https://tr.wikipedia.org/wiki/ANFO) — ANFO (Amonyum Nitrat-Fuel Oil), madencilik ile inşaat sektöründe yaygın ve sıklıkla kullanılan, karışım halinde hazırlanan amonyum nitrat tabanlı bir patlayıcı türüdür.
- [Dinamit](https://tr.wikipedia.org/wiki/Dinamit) — Dinamit, nitrogliserinin diatomite soğurulmasıyla üretilen bir patlayıcı türüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Patlay%C4%B1c%C4%B1_madde) · CC BY-SA 4.0 — Görsel: Petrovskyz · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:17._%D0%95%D0%BA%D1%81%D0%BF%D0%BB%D0%BE%D0%B7%D0%B8%D0%B2%D0%BD%D0%B8_%D1%81%D0%B2%D0%BE%D1%98%D1%81%D1%82%D0%B2%D0%B0_%D0%BD%D0%B0_%D1%82%D1%80%D0%B8_%D1%80%D0%B0%D0%B7%D0%BB%D0%B8%D1%87%D0%BD%D0%B8_%D1%82%D0%B8%D0%BF%D0%BE%D0%B2%D0%B8_%D0%B5%D0%BA%D1%81%D0%BF%D0%BB%D0%BE%D0%B7%D0%B8%D0%B2%D0%B8.webm)*

---

## 2. Dinamit

![Dinamit](../../assets/lessons/dynamite.webp)

Dinamit, nitrogliserinin diatomite soğurulmasıyla üretilen bir patlayıcı türüdür. İsveçli kimyager Alfred Nobel tarafından 1866'da keşfedilmiş ve 1867 yılında patenti alınmıştır. Genellikle 20 cm uzunluğunda ve 2,5 cm çapında çomaklar halinde satılır ancak başka boyları da mevcuttur.

Dinamitin ana kullanım alanları inşaat, madencilik ve yıkımdı ama son yıllarda daha üstün özelliklere sahip patlayıcıların piyasaya sürülmesiyle kullanımı azalmıştır. Şu anda, su altı yıkımlarında asıl patlayıcı ve diğer alanlarda da ek patlayıcı olarak kullanılmaktadır.

Dinamit bazı silahlı güçler tarafından, düşmanı yavaşlatmak üzere yol ve köprülerin imha edilmesinde de kullanılmıştır.

Yaygın inanışın aksine kasalar gibi korumalı eşya ve odaların patlatılmasında dinamit değil, dinamitin kaynatılıp oluşan sıvının üzerindeki nitrogliserin kaymağının alınmasıyla elde edilen nitrogliserin kullanılmaktaydı.

Dinamit, 3 ölçü nitrogliserin, 1 ölçü diatomit ve küçük bir miktar sodyum karbonatın karıştırılmasıyla elde edilir. Hamur halinde olan karışım klasik çomak şekline getirilir ve kağıda sarılır.

Nitrogliserin kendi başına çok kuvvetli bir patlayıcıdır ve saf hali şoka duyarlıdır. Yani ani hareketler patlamasına sebep olabilir. Nitrogliserin, üretimi üzerinden zaman geçtikçe daha da kararsız maddelere dönüşür ve taşınmasındaki tehlike artar. Diatomite adsorbe edildiği zaman nitrogliserinden doğan tehlike azaltılmış olur.

Dinamit, karabaruttan daha güçlü ve güvenle kullanılabilecek ilk patlayıcıydı. Keşfinin patentini Ekim 1867'de alan Nobel, buluşunu ilk defa Nobel'in Güvenli Patlayıcı Tozu adıyla satmıştır.

### 🔎 Kullanım alanları

Dinamitin ana kullanım alanları inşaat, madencilik ve yıkımdı ama son yıllarda daha üstün özelliklere sahip patlayıcıların piyasaya sürülmesiyle kullanımı azalmıştır. Şu anda, su altı yıkımlarında asıl patlayıcı ve diğer alanlarda da ek patlayıcı olarak kullanılmaktadır.

Dinamit bazı silahlı güçler tarafından, düşmanı yavaşlatmak üzere yol ve köprülerin imha edilmesinde de kullanılmıştır.

Yaygın inanışın aksine kasalar gibi korumalı eşya ve odaların patlatılmasında dinamit değil, dinamitin kaynatılıp oluşan sıvının üzerindeki nitrogliserin kaymağının alınmasıyla elde edilen nitrogliserin kullanılmaktaydı.

### 🔎 İçindekiler

Dinamit, 3 ölçü nitrogliserin, 1 ölçü diatomit ve küçük bir miktar sodyum karbonatın karıştırılmasıyla elde edilir. Hamur halinde olan karışım klasik çomak şekline getirilir ve kağıda sarılır.

Nitrogliserin kendi başına çok kuvvetli bir patlayıcıdır ve saf hali şoka duyarlıdır. Yani ani hareketler patlamasına sebep olabilir. Nitrogliserin, üretimi üzerinden zaman geçtikçe daha da kararsız maddelere dönüşür ve taşınmasındaki tehlike artar. Diatomite adsorbe edildiği zaman nitrogliserinden doğan tehlike azaltılmış olur.

**Maddenin ana başlıkları:** Kullanım alanları · İçindekiler · Tarihçe

**Komşu kavramlar:**

- [Nitrogliserin](https://tr.wikipedia.org/wiki/Nitrogliserin) — Nitrogliserin (NG, trinitrogliserin, TNG, nitro, gliseril trinitrat, 1,2,3-trinitroksipropan) nitrik asit esterinin oluşumuna uygun koşullar altında, en çok beyaz dumanlı nitrik asit ile gliserinin nitrolanmasıyla…
- [Diatomit](https://tr.wikipedia.org/wiki/Diatomit) — Diatomit, mikroskobik boyutlardaki bir alg türünün fosilleşmesi sonucu meydana gelir.
- [Patlayıcı](https://tr.wikipedia.org/wiki/Patlay%C4%B1c%C4%B1) — Patlayıcı madde, hararet veya şok tesiri ile kimyasal değişikliğe uğrayan, yüksek derecede ısı, çok hacimde gaz meydana getiren, katı, sıvı veya gaz hâlindeki kimyasal maddelerdir.
- [İsveç](https://tr.wikipedia.org/wiki/%C4%B0sve%C3%A7) — İsveç (İsveççe: Sverige), resmî adıyla İsveç Krallığı (İsveççe: Konungariket Sverige), Kuzey Avrupa'da İskandinav Yarımadası'nda yer alan bir İskandinav ülkesidir.
- [Alfred Nobel](https://tr.wikipedia.org/wiki/Alfred_Nobel) — Alfred Bernhard Nobel (21 Ekim 1833; Stokholm, İsveç – 10 Aralık 1896; San Remo, İtalya), İsveçli kimyager ve mühendistir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Dinamit) · CC BY-SA 4.0 — Görsel: Alfred T. Palmer · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Inserting_dynamite_into_hole.jpg)*

---

## 3. Alfred Nobel

![Alfred Nobel](../../assets/lessons/alfred_nobel.webp)

Alfred Bernhard Nobel (21 Ekim 1833; Stokholm, İsveç – 10 Aralık 1896; San Remo, İtalya), İsveçli kimyager ve mühendistir. Dinamitin mucididir. Vasiyetiyle Nobel Ödülleri'ni başlatmıştır.

Sentetik element nobelyuma onun adı verilmiştir.

1833'te varlıklı bir aileden gelen anne Andriette Ahlsell ile mühendis baba Immanuel Nobel'in üçüncü oğlu olarak Stokholm'de dünyaya geldi. Alfred doğduğunda babası iflas etmişti, dolayısıyla ailesinin maddi durumu iyi değildi. Nobel ailesi 1837'de Finlandiya'ya, 1842 yılında ise Sankt-Peterburg'a taşındı. St. Petersburg'da babası Immanuel Nobel bir atölye açtı, annesi ise bir bakkal dükkânı işletti. Baba Nobel, Sankt-Peterburg'da büyük başarı kazandı ve Rus ordusu için silah üretmeye başladı.

Alfred Nobel, özel öğretmenler tarafından eğitildi. Doğa bilimleri, dil ve edebiyat alanlarına yoğunlaştı. 17 yaşına geldiğinde İsveççe, Rusça, Fransızca, İngilizce ve Almancayı akıcı bir şekilde konuşmaya başladı. Fizik ve kimyanın yanı sıra, onun bir mühendis olmasını isteyen babasının pek hoşuna gitmese de Alfred İngiliz edebiyatına ve şiire de ilgi duyuyordu.

Babası onu kimya mühendisliği eğitimi görmesi için yurtdışına gönderdi. İki yıllık süre içinde İsveç, Almanya, Fransa ve ABD'de bulundu. Paris'te bulunduğu süre zarfında dönemin ünlü kimyageri T. J. Pelouze'nin laboratuvarında çalıştı. Burada ayrıca güçlü bir patlayıcı sıvı olan nitrogliserini keşfeden İtalyan kimyager Ascanio Sobrero ile tanıştı. Alfred Nobel de nitrogliserin ile ilgilendi. Nitrogliserin, baruttan daha güçlü olmasına karşın, basınç ve sıcaklığın etkisiyle kolayca patlamaktadır. Nobel'e göre bu durum nitrogliserinin pratik kullanımını sınırlandırmaktadır.

### 🔎 Hayatı

1833'te varlıklı bir aileden gelen anne Andriette Ahlsell ile mühendis baba Immanuel Nobel'in üçüncü oğlu olarak Stokholm'de dünyaya geldi. Alfred doğduğunda babası iflas etmişti, dolayısıyla ailesinin maddi durumu iyi değildi. Nobel ailesi 1837'de Finlandiya'ya, 1842 yılında ise Sankt-Peterburg'a taşındı. St. Petersburg'da babası Immanuel Nobel bir atölye açtı, annesi ise bir bakkal dükkânı işletti. Baba Nobel, Sankt-Peterburg'da büyük başarı kazandı ve Rus ordusu için silah üretmeye başladı.

Alfred Nobel, özel öğretmenler tarafından eğitildi. Doğa bilimleri, dil ve edebiyat alanlarına yoğunlaştı. 17 yaşına geldiğinde İsveççe, Rusça, Fransızca, İngilizce ve Almancayı akıcı bir şekilde konuşmaya başladı. Fizik ve kimyanın yanı sıra, onun bir mühendis olmasını isteyen babasının pek hoşuna gitmese de Alfred İngiliz edebiyatına ve şiire de ilgi duyuyordu.

**Maddenin ana başlıkları:** Hayatı

**Komşu kavramlar:**

- [Stokholm](https://tr.wikipedia.org/wiki/Stokholm) — Stockholm, İsveç'in başkenti ve en kalabalık şehridir ve aynı zamanda İskandinav ülkelerindeki en büyük kentsel alandır.
- [İsveç](https://tr.wikipedia.org/wiki/%C4%B0sve%C3%A7) — İsveç (İsveççe: Sverige), resmî adıyla İsveç Krallığı (İsveççe: Konungariket Sverige), Kuzey Avrupa'da İskandinav Yarımadası'nda yer alan bir İskandinav ülkesidir.
- [San Remo](https://tr.wikipedia.org/wiki/San_Remo) — Sanremo veya San Remo (Liguryaca: Sanrœmu), kuzey İtalya'nın Ligurya bölgesinde Imperia iline bağlı Ligurya Denizi sahilinde bir yerleşim merkezi ve bir komündür.
- [İtalya](https://tr.wikipedia.org/wiki/%C4%B0talya) — İtalya (İtalyanca: Italia), resmî adıyla İtalyan Cumhuriyeti (İtalyanca: Repubblica Italiana), Güney Avrupa'da, büyük ölçüde İtalya Yarımadası üzerinde yer alan bir ülke.
- [Dinamit](https://tr.wikipedia.org/wiki/Dinamit) — Dinamit, nitrogliserinin diatomite soğurulmasıyla üretilen bir patlayıcı türüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Alfred_Nobel) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Alfred_Nobel3.jpg)*

---

## 4. Delme ve patlatma

![Delme ve patlatma](../../assets/lessons/drilling_and_blasting.webp)

Delme ve patlatma kayayı parçalayıp kazmak için delinen deliklerin patlayıcı maddeler ile doldurulup patlatılması sürecine verilen addır. En sık açık ocak ve yeraltı madenciliği ve baraj, tünel veya yol yapımı gibi inşaat uygulamalarında kullanılmaktadır.

Madencilikte patlayıcı kullanımı, ilk kez Macaristan'daki Banská Štiavnica (şimdiki Slovakya) kasabasındaki mekanik aletler yerine barutun kullanıldığı 1627 yılına dayanmaktadır. Yenilik, Avrupa ve Amerika'da hızla yayıldı.

Kayaların patlatılması için standart yöntem, bir deliği belli bir derinliğe kadar delmek ve deliğin içerisine barut yüklemesi yapmak ve daha sonra deliğin geri kalanını kil veya iyice sıkıştırılmış başka bir yumuşak mineral madde ile doldurmaktı.

### 🔎 Tarihçe

Madencilikte patlayıcı kullanımı, ilk kez Macaristan'daki Banská Štiavnica (şimdiki Slovakya) kasabasındaki mekanik aletler yerine barutun kullanıldığı 1627 yılına dayanmaktadır. Yenilik, Avrupa ve Amerika'da hızla yayıldı.

Kayaların patlatılması için standart yöntem, bir deliği belli bir derinliğe kadar delmek ve deliğin içerisine barut yüklemesi yapmak ve daha sonra deliğin geri kalanını kil veya iyice sıkıştırılmış başka bir yumuşak mineral madde ile doldurmaktı.

**Maddenin ana başlıkları:** Tarihçe

**Komşu kavramlar:**

- [Patlayıcı madde](https://tr.wikipedia.org/wiki/Patlay%C4%B1c%C4%B1_madde) — Patlayıcı madde, hararet veya şok tesiri ile kimyasal değişikliğe uğrayan, yüksek derecede ısı, çok hacimde gaz meydana getiren, katı, sıvı veya gaz hâlindeki kimyasal maddelerdir.
- [Yeraltı madenciliği](https://tr.wikipedia.org/wiki/Yeralt%C4%B1_madencili%C4%9Fi) — Madencilik, yeraltındaki maden cevherlerinin araştırılması, çıkarılması ve işletilmesiyle ilgili teknik ve yöntemlerin bütünüdür.
- [Baraj](https://tr.wikipedia.org/wiki/Baraj) — Baraj, eski zamanlardan beri insanlığın su ihtiyacını karşılamak ve tarımsal alanların sulanması amacıyla inşa edilen su yapılarıdır.
- [Tünel](https://tr.wikipedia.org/wiki/T%C3%BCnel) — Tünel, uluslararası literatürde anlaşma sağlanmış bir tanımı olmamakla birlikte; genel anlamıyla yer altından kazı yapılarak oluşturulan geçitlerdir.
- [Açık ocak madenciliği](https://tr.wikipedia.org/wiki/A%C3%A7%C4%B1k_ocak_madencili%C4%9Fi) — Açık ocak madenciliği; yer altında bulunduğu saptanmış ya da mostra vermiş madenin ekonomik olarak, yer altına inilmeden üzerindeki örtü tabakasının kaldırılarak kazanılması işlemini anlatan madencilik yöntemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Delme_ve_patlatma) · CC BY-SA 4.0 — Görsel: Halen · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blasting_honkanummi_4-6.jpg)*

---

## 📝 Çalışma Soruları

1. **Patlayıcı madde** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Patlayıcı madde** ile **Gaz** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Dinamit** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Dinamit** maddesinin «Kullanım alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Dinamit** ile **Nitrogliserin** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Alfred Nobel** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Alfred Nobel** maddesinin «Hayatı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Alfred Nobel** ile **Stokholm** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Delme ve patlatma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Delme ve patlatma** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Delme ve patlatma** ile **Patlayıcı madde** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Patlayıcı madde**, **Dinamit**, **Alfred Nobel**, **Delme ve patlatma** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Patlayıcı Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Patlayıcı Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Patlayıcı Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Patlayıcı Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Patlayıcı Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Patlayıcı Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Patlayıcı Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
