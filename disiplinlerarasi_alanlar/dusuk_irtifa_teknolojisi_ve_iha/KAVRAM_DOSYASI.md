[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Düşük İrtifa Teknolojisi ve İHA — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **İnsansız hava aracı** | Unmanned aerial vehicle | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Kuadkopter** | Quadcopter | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 8.210 |
| 3 | **Teslimat dronu** | Delivery drone | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **EVTOL** | EVTOL | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Düşük İrtifa Teknolojisi ve İHA"])
    B --> K1["İnsansız hava aracı"]
    K1 -.-> K1_1("İngilizce")
    K1 -.-> K1_2("Uçak")
    B --> K2["Kuadkopter"]
    K2 -.-> K2_1("Helikopter")
    K2 -.-> K2_2("Multicopter")
    B --> K3["Teslimat dronu"]
    K3 -.-> K3_1("COVID-19 pandemisi")
    K3 -.-> K3_2("Posta")
    B --> K4["EVTOL"]
    K4 -.-> K4_1("VTOL")
    K4 -.-> K4_2("Uçak")
```

---

## 1. İnsansız hava aracı

![İnsansız hava aracı](../../assets/lessons/unmanned_aerial_vehicle.webp)

İnsansız hava aracı (İHA) veya dron (bazen orijinal İngilizce kökenli ismiyle drone, Türkçe telaffuz: [dˑɯron]), fiziksel olarak içinde insan bulunmayan bir tür uçan araçtır. Bazen helikopter anlamındaki dikuçar sözcüğünün insansız hava aracı anlamında kullanıldığı da görülmektedir. İHA'ların en önemli ve olmazsa olmaz bileşeni, yer tabanlı bir kontrolör ile uçak arasında bir iletişim sistemdir.

İHA'lar iki sınıfa ayrılırlar: uzaktan kumanda edilerek uçanlar, kendiliğinden belli bir uçuş planı üzerinden otomatik olarak hareket edebilenler. Keşif amaçlı üretilen İHA'lar günümüzde birçok saldırı görevinde de kullanılmaktadır. Militanlara karşı birçok başarılı saldırı gerçekleştiren bu hava araçları çoğu zaman sivil hedefleri de vurarak insan ölümlerine neden olmaktadır. Bunun yanında İHA'lar, son zamanlarda yangın söndürme amaçlı da kullanılmıştır.

Günümüzde çok farklı şekil, ebat, konfigürasyon ve karakterde araçlar üretilmektedir. Tarihsel olarak bakıldığında basitçe İHA'lar birer "drone"dur. Ancak bağımsız kumanda sistemleri çok geliştirilmiştir. Bu maddenin amacı İHA'lar ile güdümlü füzelerin farklarını ortaya çıkartmaktır. Öncelikle İHA'lar tekrar kullanılabilir. Mürettebatsız olarak kontrol edilerek durmadan belli bir irtifada uçabilir.

Ayrıca bu araçlar jet motoru veya iki zamanlı motor yardımıyla uçar. Bunun yanında seyir füzeleri her ne kadar insansız ve uzaktan kumanda ile yönetiliyor olsalar bile İHA olarak sınıflandırılmazlar. İHA kısaltması bazı durumlarda İHAS (insansız hava araçları sistemleri) olarak genişletilmiştir. Amerikan Federal Havacılık Dairesi ise insansız uçuş sistemleri (İUS) adıyla genel bir sınıf belirlemiştir.

### 🔎 Tarihi

İlk İHA'lar A. M. Low tarafından 1916 yılında geliştirilmiştir. Takip eden yıllarda ise sınırlı sayıda üretilen Hewitt-Sperry otomatik uçak I. Dünya Savaşı sırasında kullanılmıştır. 1935 yılında ise film yıldızı ve model uçak tasarımcısı Reginald Denny ilk ölçekli RPV (İngilizce Remote Piloted Vehicle Türkçesi Uzaktan Komutalı Araç) modelini geliştirmiştir. II. Dünya Savaşı süresince çok fazla miktarda uçak üretilmiş, bunlar trenleri korumak amacıyla uçaksavar ve saldırı görevlerinde kullanılmıştır. Jet motoru bulunan ilk model 1951 yılında Teledyne Ryan firması tarafından geliştirilen Firebee I'dir. 1955 yılında ise başka bir firma Beechcraft ABD Deniz Kuvvetleri için Model 1001 modelini üretmiştir. Bununla beraber bu araçlar Vietnam Savaşı süresince birer uzaktan kumandalı uçak olmaktan daha ileriye gidemediler.

### 🔎 İHA sınıflandırması

İHA'lar çalışma prensiplerine göre döner kanat İHA, sabit kanat İHA, çırpan kanat İHA, VTOL İHA şeklinde isimlendirilir.

İHA'ları altı farklı başlık altında sınıflandırabiliriz: (bunun yanında bazı araçlar birkaç farklı özelliği bünyesinde barındırabilir):

Hedef ve yem – düşman hava savunma veya savaş uçaklarına karşı yem olarak kullanılarak hedef belirlemede yardımcı olan araçlar

Keşif ve gözetleme – düşmana ait cephe bilgilerini toplayan araçlar

Çatışma – yüksek riskli görevlerde kullanılan saldırı kapasitesine sahip araçlar (bakınız İnsansız hava çatışma aracı)

Lojistik – kargo ve lojistik destek amaçlı araçlar

araştırma ve geliştirme – gelecekte kullanılmak amacıyla farklı İHA teknolojilerinin denendiği araçlar

Sivil ve ticari – sivil ve ticari amaçlar için kullanılan araçlar

**Maddenin ana başlıkları:** Tarihi · İHA sınıflandırması · İHA görevleri · Tasarım ve geliştirme konuları · Sivil ölümler · Kullanımdaki İHA'lar · Diğer bilgiler

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Uçak](https://tr.wikipedia.org/wiki/U%C3%A7ak) — Uçak veya tayyare; hava akımının başta kanatlar olmak üzere kanat profilli parçaların alt ve üst yüzeyleri arasında basınç farkı oluşturması sayesinde havada tutunarak yükselebilen, uçma özellikli motorlu bir hava…
- [Sivil](https://tr.wikipedia.org/wiki/Sivil) — Sivil, uluslararası hukukta herhangi bir ülkenin silahlı kuvvetlerine veya diğer silahlı gruplara mensup olmayan kişi.
- [Yangın söndürme](https://tr.wikipedia.org/wiki/Yang%C4%B1n_s%C3%B6nd%C3%BCrme) — Yangın musluğu, yangın anında itfaiye tarafından hortum bağlanarak kullanılmak amacıyla yerleşim yerlerinin ve binaların değişik yerlerine yerleştirilmiş bir çeşit su vanasıdır.
- [Jet motoru](https://tr.wikipedia.org/wiki/Jet_motoru) — Jet motoru veya diğer adıyla tepkili motor, atmosferden aldığı havayı sıkıştırıp jet yakıtıyla yakarak ısıtan havacılık motorudur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0nsans%C4%B1z_hava_arac%C4%B1) · CC BY-SA 4.0 — Görsel: Lt. Col. Leslie Pratt · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MQ-9_Reaper_UAV_(cropped).jpg)*

---

## 2. Kuadkopter

![Kuadkopter](../../assets/lessons/quadcopter.webp)

Kuadkopter veya kuadrotor, dört pervaneye sahip bir helikopter veya multicopterdir.

Her ne kadar dört rotorlu helikopterler ve dönebilir kanatlı uçaklar uzun süredir deneysel olarak uçurulsa da, konfigürasyonu, modern insansız hava aracı veya insansız hava aracının gelişine kadar bir merak konusu olarak kaldı. Dronların küçük boyutu ve düşük ataleti, özellikle basit bir uçuş kontrol sisteminin kullanılmasına olanak tanır ve bu da, bu uygulamada küçük kuadrotorun pratikliğini büyük ölçüde artırmıştır.

**Komşu kavramlar:**

- [Helikopter](https://tr.wikipedia.org/wiki/Helikopter) — Helikopter, dikey kalkış ve iniş yapabilen döner kanatlı bir hava taşıtıdır.
- [Multicopter](https://tr.wikipedia.org/wiki/Multicopter) — Multicopter ya da multirotor en az iki motoru olan helikopter türüdür.
- [İnsansız hava aracı](https://tr.wikipedia.org/wiki/%C4%B0nsans%C4%B1z_hava_arac%C4%B1) — İnsansız hava aracı (İHA) veya dron (bazen orijinal İngilizce kökenli ismiyle drone, Türkçe telaffuz: [dˑɯron]), fiziksel olarak içinde insan bulunmayan bir tür uçan araçtır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kuadkopter) · CC BY-SA 4.0 — Görsel: Josh Sorenson · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Quadcopter_camera_drone_in_flight.jpg)*

---

## 3. Teslimat dronu

![Teslimat dronu](../../assets/lessons/delivery_drone.webp)

Teslimat dronu, teslimat amacıyla kullanılan insansız hava aracıdır. Teslimat dronları tipik olarak otonom ve elektriklidir. COVID-19 pandemisi zamanında teslimat dronları yaygın olarak posta, yemek teslimi ve paket teslimi'nde, ayrıca kan ürünleri, aşılar, ilaçlar, tıbbi numuneler ve tıbbi ürünleri taşımak için kullanıldı.

**Komşu kavramlar:**

- [COVID-19 pandemisi](https://tr.wikipedia.org/wiki/COVID-19_pandemisi) — COVID-19 pandemisi veya Koronavirüs pandemisi, 17 Kasım 2019 tarihinde Çin'in Hubei bölgesinin başkenti olan Vuhan'da ortaya çıkan virüs salgınıdır.
- [Posta](https://tr.wikipedia.org/wiki/Posta) — Posta, bir yere gelen veya bir yere gönderilen mektup, kargo, zarf, paket, dosya vb. emanetlerin tümüdür.
- [Yemek teslimi](https://tr.wikipedia.org/wiki/Yemek_teslimi) — Yemek teslimatı, bir kurye hizmeti ve yemek dağıtım hizmetidir.
- [Paket teslimi](https://tr.wikipedia.org/wiki/Paket_teslimi) — Paket teslimatı veya kargo teslimatı, kargo ve paketlerin, yüksek değerli postaların tek gönderi olarak teslim edilmesidir.
- [İnsansız hava aracı](https://tr.wikipedia.org/wiki/%C4%B0nsans%C4%B1z_hava_arac%C4%B1) — İnsansız hava aracı (İHA) veya dron (bazen orijinal İngilizce kökenli ismiyle drone, Türkçe telaffuz: [dˑɯron]), fiziksel olarak içinde insan bulunmayan bir tür uçan araçtır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Teslimat_dronu) · CC BY-SA 4.0 — Görsel: Roksenhorn · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zipline-package-drop.jpg)*

---

## 4. EVTOL

![EVTOL](../../assets/lessons/evtol.webp)

eVTOL, çeşitli VTOL (dikey kalkış ve iniş) uçaklarıdır. İlk eVTOL uçağı konsepti, 2009 yılında NASA Puffin konseptinin videosunun yayınlanmasıyla ortaya çıktı.

Orijinal eVTOL uçak tasarımları, Airbus, Boeing, Embraer, Honda, Hyundai ve Toyota gibi eski üreticileri içeren orijinal ekipman üreticileri (OEM'ler) tarafından geliştiriliyor. Archer Aviation, EHang, Joby Aviation, Overair ve Volocopter gibi girişim şirketleri de eVTOL geliştirir.

**Komşu kavramlar:**

- [VTOL](https://tr.wikipedia.org/wiki/VTOL) — VTOL, Dikey Kalkış ve İniş (İngilizce: Vertical Take-Off and Landing) sözcüklerinin kısaltmasıdır.
- [Uçak](https://tr.wikipedia.org/wiki/U%C3%A7ak) — Uçak veya tayyare; hava akımının başta kanatlar olmak üzere kanat profilli parçaların alt ve üst yüzeyleri arasında basınç farkı oluşturması sayesinde havada tutunarak yükselebilen, uçma özellikli motorlu bir hava…
- [Airbus](https://tr.wikipedia.org/wiki/Airbus) — Airbus SE, Avrupa merkezli çok uluslu bir havacılık şirketidir.
- [Boeing](https://tr.wikipedia.org/wiki/Boeing) — The Boeing Company ya da kısaca Boeing (/ˈboʊɪŋ/ BO-ing), uçak, helikopter, roket, uydu ve füze tasarlayan, üreten ve satan bir Amerikan çok uluslu şirketidir.
- [Embraer](https://tr.wikipedia.org/wiki/Embraer) — Embraer SA (Portekizce telaffuzu: [ẽmbɾaˈɛɾ]) ticari, askeri, idari ve tarımsal üretim amaçlı kullanılan uçakları üreten ve havacılık hizmetleri sunan Brezilya merkezli bir havacılık konglomeratıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/EVTOL) · CC BY-SA 4.0 — Görsel: Harlan Huntington · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Emerging_Technologies_Integrated_Test_Force_Takes_Delivery_of_First_eVTOL_Aircraft_(2003314784).jpg)*

---

## 📝 Çalışma Soruları

1. **İnsansız hava aracı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **İnsansız hava aracı** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **İnsansız hava aracı** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kuadkopter** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kuadkopter** ile **Helikopter** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Teslimat dronu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Teslimat dronu** ile **COVID-19 pandemisi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **EVTOL** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **EVTOL** ile **VTOL** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **İnsansız hava aracı**, **Kuadkopter**, **Teslimat dronu**, **EVTOL** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Düşük İrtifa Teknolojisi ve İHA Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Düşük İrtifa Teknolojisi ve İHA: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Düşük İrtifa Teknolojisi ve İHA: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Düşük İrtifa Teknolojisi ve İHA: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Düşük İrtifa Teknolojisi ve İHA: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Düşük İrtifa Teknolojisi ve İHA: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Düşük İrtifa Teknolojisi ve İHA: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
