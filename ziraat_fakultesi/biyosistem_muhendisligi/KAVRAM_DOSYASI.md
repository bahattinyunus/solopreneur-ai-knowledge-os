[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Biyosistem Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Ziraat mühendisliği** | Agricultural engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Sulama** | Irrigation | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 307.176 |
| 3 | **Hassas tarım** | Precision agriculture | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 53.019 |
| 4 | **Drip irrigation** | Drip irrigation | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 24.076 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Biyosistem Mühendisliği"])
    B --> K1["Ziraat mühendisliği"]
    K1 -.-> K1_1("Zootekni")
    K1 -.-> K1_2("Arıcılık")
    B --> K2["Sulama"]
    K2 -.-> K2_1("Çimen")
    K2 -.-> K2_2("Tarım")
    B --> K3["Hassas tarım"]
    K3 -.-> K3_1("Karar destek sistemi")
    K3 -.-> K3_2("Jeomorfoloji")
    B --> K4["Drip irrigation"]
    K4 -.-> K4_1("Micro-irrigation")
    K4 -.-> K4_2("Valve")
```

---

## 1. Ziraat mühendisliği

![Ziraat mühendisliği](../../assets/lessons/agricultural_engineering.webp)

Ziraat mühendisliği, bitkisel üretim (tarla bitkileri, bahçe bitkileri) ve zootekni (büyükbaş ve küçükbaş hayvan yetiştirme ve ıslahı, kümes hayvanları, arıcılık, yemler ve hayvan besleme, biyometri ve genetik) yanında süt teknolojisi, tarımsal biyoteknoloji, tarım makineleri, tarımsal enerji sistemleri, tarımsal yapılar (kültür-teknik), arazi ve su kaynakları, toprak bilimi ve bitki besleme, tarım ekonomisi, tarım ürünleri teknolojisi, bitki koruma, peyzaj mimarlığı, biyoyakıt ve biyogaz enerji üretimi alanlarında uğraş veren mühendislik dalıdır.

Kaliteli tahıl, sebze, meyve ile endüstri ve süs bitkilerinin bilimsel ve ekonomik yöntemlerle yetiştirilmesi alanında bilgi ve beceriye sahip nitelikli kişidir.

Tarım alanlarının belirlenmesi, erozyondan korunması, sulanması, tarımda kullanılan her türlü yapının, makine ve enerji türünün belirlenmesi ve üretimin projelendirilmesi alanında bilgi ve beceriye sahip nitelikli kişidir.

Bulunduğu yörenin toprak analizini yapmak,

Toprağın verimini artırıcı önlemler almak,

Çeşitli bitkilerin yetiştirilmesi için uygun toprağı belirlemek,

Tohumların ekilmesi, fidelerin ve fidanların dikilmesi, gübrelenmesi, ilaçlanması, ürünün toplanması ile ilgili zamanı ve yöntemleri belirlemek,

Toplanan ürünün sınıflandırılması, korunması, depolanması, ambalajlanması ve pazarlanması ile ilgili yöntemler geliştirmek,

Bitkilerin hastalıklardan ve zararlılardan korunması ve türlerinin iyileştirilmesi, kalite ve verimliliğinin artırılması için araştırmalar yapmak,

Yukarıda belirtilen konularda çiftçileri eğitmek vb. görev ve işlemleri yerine getirir.

**Maddenin ana başlıkları:** Bitkisel üretim · Tarım teknolojisi · Görevleri · Çalışma ortamları · Etkinlik alanları

**Komşu kavramlar:**

- [Zootekni](https://tr.wikipedia.org/wiki/Zootekni) — Zootekni, hayvanların ıslahı, üretilmesi, bakımı, beslenmesi, hayvan refahı gibi konular da dahil olmak üzere evcil, tutsak veya laboratuvar hayvanlarını yönetme sanatıdır.
- [Arıcılık](https://tr.wikipedia.org/wiki/Ar%C4%B1c%C4%B1l%C4%B1k) — Arıcılık, bal arısı kolonilerinin beslenmesi ve bakımı ile arı ürünleri elde edilerek zirai kazanç sağlanan meslektir.
- [Biyoteknoloji](https://tr.wikipedia.org/wiki/Biyoteknoloji) — Biyoteknoloji; hücre ve doku biyolojisi kültürü, moleküler biyoloji, mikrobiyoloji, genetik, fizyoloji ve biyokimya gibi doğa bilimlerinin yanı sıra makine mühendisliği, elektrik-elektronik mühendisliği ve bilgisayar…
- [Peyzaj mimarlığı](https://tr.wikipedia.org/wiki/Peyzaj_mimarl%C4%B1%C4%9F%C4%B1) — Peyzaj mimarlığı, doğal ve kültürel kaynakları ve fiziksel çevreyi insan yararı, mutluluğu, güvenliği, sağlığı ve konforu için estetik ve bilimsel ilkeler çerçevesinde ele alan, mekan ve yaşam ortamı oluşturan,…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ziraat_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: U.S. Navy photo by Javier Chagoya · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:US_Navy_060427-N-1825C-001_Combat_Systems_Sciences_and_Technology_Program_Naval_Postgraduate_student_Ensign_Tom_Dunbar,_works_with_an_autonomous_robot_originally_designed_to_maneuver_in_agricultural_settings.jpg)*

---

## 2. Sulama

![Sulama](../../assets/lessons/irrigation.webp)

Sulama, mahsullerin, peyzaj bitkilerinin ve çimenlerin büyümesine yardımcı olmak için toprağa kontrollü olarak su verilmesidir. Sulama, 5.000 yılı aşkın bir süredir tarımın ana özelliklerinden biri olmuştur ve dünya çapında birçok kültür tarafından geliştirilmiştir. Sulama, kuru alanlarda ve ortalamanın altında yağış alınan zamanlarda mahsullerin yetiştirilmesine, peyzajın korunmasına ve bozulmuş toprakların yeniden yeşillendirilmesine yardımcı olur. Bu kullanımlara ek olarak sulama, mahsulleri dondan korumak, tahıl tarlalarında yabani ot büyümesini engellemek ve toprak konsolidasyonunu önlemek için de kullanılır. Ayrıca hayvanları serinletmek, tozu azaltmak, kanalizasyon suyunu bertaraf etmek ve madencilik faaliyetlerini desteklemek için de kullanılır. Yüzey ve yüzey altı sularının belirli bir yerden uzaklaştırılmasını sağlayan drenaj ise genellikle sulama ile birlikte incelenir.

Bitkilere suyun nasıl verildiğine göre farklılık gösteren çeşitli sulama yöntemleri vardır. Yerçekimli sulama olarak da bilinen yüzey sulama, en eski sulama şeklidir ve binlerce yıldır kullanılmaktadır. Fıskiyeli sulamada su, tarla içinde bir veya daha fazla merkezi noktaya borularla iletilir ve yüksek basınçlı fıskiyelerle dağıtılır. Mikro sulama, suyu düşük basınç altında borulu bir ağ üzerinden dağıtan ve her bitkiye küçük miktarda su deşarj eden bir sistemdir. Mikro sulama, fıskiyeli sulamaya göre daha az basınç ve su akışı kullanır. Damla sulama, suyu doğrudan bitkilerin kök bölgesine iletir. Toprak altı sulama, uzun yıllardır yüksek su tablalarına sahip bölgelerde tarla bitkilerinde kullanılmaktadır.

**Maddenin ana başlıkları:** Tarih · Günümüz Uyarlaması · Sulamanın Avantajları · Sulama türleri · Su Kaynakları · Verim · Teknik zorluklar · Toplum üzerindeki etkisi

**Komşu kavramlar:**

- [Çimen](https://tr.wikipedia.org/wiki/%C3%87imen) — Çimen, üzerinde otların büyüdüğü ve ziraat amaçlı kullanılmayan bir alandır.
- [Tarım](https://tr.wikipedia.org/wiki/Tar%C4%B1m) — Tarım veya ziraat, bitkisel ve hayvansal ürünlerin üretilmesi, bunların kalite ve verimlerinin yükseltilmesi, bu ürünlerin uygun koşullarda muhafazası, işlenip değerlendirilmesi ve pazarlanmasını ele alan bilim dalıdır.
- [Yabani ot](https://tr.wikipedia.org/wiki/Yabani_ot) — Yabani ot veya esrar, belirli bir durumda istenmeyen kabul edilen; insanların tercihleri, ihtiyaçları ya da amaçlarıyla çatışacak şekilde yetişen bitkidir.
- [Kanal](https://tr.wikipedia.org/wiki/Kanal) — Kanal veya Ark, insan eliyle yapılmış, sulama ya da ulaşım amacı ile kullanılan su yoludur.
- [Kanalizasyon](https://tr.wikipedia.org/wiki/Kanalizasyon) — Kanalizasyon ya da lağım döşemi, pis ve atık suların özel kanallar aracılığıyla toplanıp atılmasını sağlayan altyapı sistemidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sulama) · CC BY-SA 4.0 — Görsel: kallerna · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Fields_SW_from_Sevilla.jpg)*

---

## 3. Hassas tarım

![Hassas tarım](../../assets/lessons/precision_agriculture.webp)

Hassas tarım, tarımsal üretimin sürdürülebilirliğini artırmak için zamansal ve mekansal değişkenlikleri gözlemlemeye, ölçmeye ve buna yanıt vermeye dayalı bir tarım yönetimi stratejisidir. Hem bitkisel hem de hayvansal üretimde kullanılmaktadır. Hassas tarım genellikle tarımsal operasyonları otomatikleştirmek, teşhis, karar verme veya performanslarını iyileştirmek için teknolojiler kullanmaktadır. Hassas tarım araştırmalarının amacı, kaynakları korurken girdilerden elde edilen verimleri optimize etmek için tüm çiftlik yönetimi için bir karar destek sistemi oluşturmaktır.

Bu birçok yaklaşımdan biri olan fitojeomorfolojik yaklaşım, çok yıllı bitki büyüme özelliklerini topolojik arazi özellikleriyle ilişkilendiren bir metodolojiyi ifade etmektedir. Fitojeomorfolojik yaklaşıma olan ilgi, jeomorfoloji bileşeninin genellikle çiftlik alanının hidrolojisini belirlediği gerçeğinden kaynaklanmaktadır.

Hassas tarım uygulamaları, GPS (Küresel Konum Belirleme Sistemi) ve GNSS (Küresel Uydu Seyrüsefer Sistemi) teknolojilerinin ortaya çıkmasıyla mümkün hale gelmiştir. Çiftçiler ve araştırmacılar, tarla içindeki kesin konumlarını belirleyebildikleri için, ölçülebilir birçok değişkenin mekansal değişkenliğinin haritalarını oluşturabilmektedirler. Benzer veriler, GPS donanımlı biçerdöverlere monte edilen sensör dizileri tarafından da toplanmaktadır. Bu diziler, multispektral görüntülerle birlikte klorofil seviyelerinden bitki su durumuna kadar her şeyi ölçen gerçek zamanlı sensörlerden oluşmaktadır.

Hassas tarım, nispeten ucuz olan ve acemi pilotlar tarafından kullanılabilen insansız hava araçları sayesinde de mümkün olmuştur.

**Komşu kavramlar:**

- [Karar destek sistemi](https://tr.wikipedia.org/wiki/Karar_destek_sistemi) — Karar destek sistemi, iş veya kurumsal karar verme faaliyetlerini destekleyen, genellikle sıralama, sıralama veya alternatifler arasından seçim yapmaya dayanan bir bilgisayara dayalı bilgi sistemidir.
- [Jeomorfoloji](https://tr.wikipedia.org/wiki/Jeomorfoloji) — Jeomorfoloji veya yüzey bilimi, anabilim dalı yer bilimi olan ve yerin yüzey şekillerinin tanımlanmasını ve oluşum süreçlerinin açıklanmasını konu edinen bilim dalıdır.
- [GPS](https://tr.wikipedia.org/wiki/GPS) — Global Positioning System (kısaca GPS veya Türkçe karşılığıyla Küresel Konumlama Sistemi), ABD hükümetine ait ve ABD Uzay Kuvvetleri tarafından yönetilen uydu tabanlı radyonavigasyon sistemidir.
- [Küresel uydu seyrüsefer sistemi](https://tr.wikipedia.org/wiki/K%C3%BCresel_uydu_seyr%C3%BCsefer_sistemi) — Küresel Konum Belirleme Sistemi (KKBS, İng.: Global Navigation Satellite Systems - GNSS), uydu konum belirleme sistemleri için kullanılan bir terimdir.
- [Biçerdöver](https://tr.wikipedia.org/wiki/Bi%C3%A7erd%C3%B6ver) — Biçerdöver, tahıl hasadında kullanılan ve hasat ve harman işlerini aynı anda yapan bir tarım makinesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hassas_tar%C4%B1m) · CC BY-SA 4.0 — Görsel: Susan Moran, Landsat 7 Science Team and USDA Agricultural Research… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Daedelus_comparison,_remote_sensing_in_precision_farming.jpg)*

---

## 4. Drip irrigation

![Drip irrigation](../../assets/lessons/drip_irrigation.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Drip irrigation or trickle irrigation is a type of micro-irrigation system that has the potential to save water and nutrients by allowing water to drip slowly to the roots of plants, either from above the soil surface or buried below the surface. The goal is to place water directly into the root zone and minimize evaporation. Drip irrigation systems distribute water through a network of valves, pipes, tubing, and emitters. Depending on how well designed, installed, maintained, and operated it is, a drip irrigation system can be more efficient than other types of irrigation systems, such as surface irrigation or sprinkler irrigation. While ancient examples of reduced-evaporation farming have been documented in China, the system that farmers and scientists use today was invented in Israel.

As of 2023, 3% of the world's farmers use drip irrigation, mostly for row crops, greenhouses, and vineyards.

**Maddenin ana başlıkları:** History · Significance · Current developments · Global reach and market leaders · Components and operation · Advantages and disadvantages · Drip tape · Uses

**Komşu kavramlar:**

- [Micro-irrigation](https://en.wikipedia.org/wiki/Micro-irrigation) — Micro-irrigation, also called Micro-spray,localized, low-volume, low-flow, or trickle irrigation, is an irrigation method with lower water pressure and flow than a traditional sprinkler system.
- [Valve](https://en.wikipedia.org/wiki/Valve) — A valve is a device or natural object that regulates, directs or controls the flow of a fluid (gases, liquids, fluidized solids, or slurries) by opening, closing, or partially obstructing various passageways.
- [Surface irrigation](https://en.wikipedia.org/wiki/Surface_irrigation) — Surface irrigation is where water is applied and distributed over the soil surface by gravity.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Drip_irrigation) · CC BY-SA 4.0 — Görsel: Borisshin · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Button_dripper.JPG)*

---

## 📝 Çalışma Soruları

1. **Ziraat mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Ziraat mühendisliği** maddesinin «Bitkisel üretim» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Ziraat mühendisliği** ile **Zootekni** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Sulama** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Sulama** maddesinin «Tarih» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Sulama** ile **Çimen** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Hassas tarım** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Hassas tarım** ile **Karar destek sistemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Drip irrigation** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Drip irrigation** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Drip irrigation** ile **Micro-irrigation** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Ziraat mühendisliği**, **Sulama**, **Hassas tarım**, **Drip irrigation** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Biyosistem Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Biyosistem Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Biyosistem Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Biyosistem Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Biyosistem Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Biyosistem Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Biyosistem Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
