[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Askeri Havacılık ve Uzay — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Askerî havacılık** | Military aviation | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 2.442 |
| 2 | **Avcı uçağı** | Fighter aircraft | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Silahlı insansız hava aracı** | Unmanned combat aerial vehicle | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Casus uydu** | Reconnaissance satellite | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Askeri Havacılık ve Uzay"])
    B --> K1["Askerî havacılık"]
    K1 -.-> K1_1("Hava savaşı")
    K1 -.-> K1_2("Askerî uçak")
    B --> K2["Avcı uçağı"]
    K2 -.-> K2_1("Savaş uçağı")
    K2 -.-> K2_2("Aerobasi")
    B --> K3["Silahlı insansız hava aracı"]
    K3 -.-> K3_1("Bomba")
    K3 -.-> K3_2("Füze")
    B --> K4["Casus uydu"]
    K4 -.-> K4_1("Yer gözlem uydusu")
    K4 -.-> K4_2("Yapay uydu")
```

---

## 1. Askerî havacılık

![Askerî havacılık](../../assets/lessons/military_aviation.webp)

Askerî havacılık, bir alanda veya cephede konuşlu kuvvetlere lojistik tedarik sağlamak için ulusal hava ikmal (hava kargosu) kapasitesi de dahil olmak üzere hava savaşının yürütülmesi veya etkinleştirilmesi amacıyla askerî uçak ve diğer uçan makinelerin kullanılmasıdır. Kara havacılığı, deniz havacılığı, sivil havacılık türleri var. Hava gücü, ulaşım ve savaş gemilerinin kesişimi de dahil olmak üzere bu tür bir savaşı yürütmenin ulusal yollarını içermektedir. Askerî uçaklar arasında bombardıman uçakları, avcı uçakları, nakliye araçları, eğitim uçakları ve keşif uçakları yer almaktadır.

**Komşu kavramlar:**

- [Hava savaşı](https://tr.wikipedia.org/wiki/Hava_sava%C5%9F%C4%B1) — Hava savaşı, askerî saldırıların hava kuvvetleri ve/veya diğer kuvvetlere ait hava silahları kullanılarak gerçekleşen savaş türüdür.
- [Askerî uçak](https://tr.wikipedia.org/wiki/Asker%C3%AE_u%C3%A7ak) — Askerî uçak ve helikopterler, savaşlarda kara ve su üstündeki hedefleri bombalamak, diğer uçakları tahrip etmek, keşif yapmak, personel ve mühimmat taşımak gibi amaçlarla silahlı kuvvetler tarafından kullanılan hava…
- [Kara havacılığı](https://tr.wikipedia.org/wiki/Kara_havac%C4%B1l%C4%B1%C4%9F%C4%B1) — Kara havacılığı, bir ordunun kara kuvvetlerinin havacılık birimini oluşturan askeri sınıf.
- [Deniz havacılığı](https://tr.wikipedia.org/wiki/Deniz_havac%C4%B1l%C4%B1%C4%9F%C4%B1) — Deniz havacılığı, askerî branş türlerinden biridir.
- [Sivil havacılık](https://tr.wikipedia.org/wiki/Sivil_havac%C4%B1l%C4%B1k) — Sivil havacılık, havacılığın spor ya da ticari bir faaliyet olarak, askeri olmayan amaçlarla yürütülmesinin genel adıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Asker%C3%AE_havac%C4%B1l%C4%B1k) · CC BY-SA 4.0 — Görsel: U.S. Air Force photo taken by Master Sgt. Andy Dunaway · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Aviation_Military_aircraft_flock_aircraft_012524_.jpg)*

---

## 2. Avcı uçağı

![Avcı uçağı](../../assets/lessons/fighter_aircraft.webp)

Avcı uçağı veya av uçağı, öncelikli görevi diğer savaş uçaklarını avlamak olan savaş uçağı. Avcı uçakları genellikle küçük, hafif, hızlı ve manevra kabiliyeti yüksek uçaklardır. Pek çoğu aerobasi kabiliyetine sahiptir. Avcı uçakları, öncelikli görevi yer hedeflerini bombalamak olan bombardıman uçaklarına nazaran daha kısıtlı bombardıman kabiliyetine sahiptir.

I. Dünya Savaşı sırasında uçakların ve diğer hava araçlarının kullanılmaya başlaması üzerine keşif ve havadan yere taarruzlar başlamıştır. İlk avcı uçakları çoğunlukla hafif makineli tüfek taşıyan çift kanatlı ahşap modellerdi. Hava savaşının gelişmesiyle gökyüzünün kontrol altına alınması da gelişmeye başladı. II. Dünya Savaşı sırasında avcı uçakları baskın bir şekilde metal tek kanatlı ve kanatlara monte edilmiş toplar bulunacak şekilde gelişimine devam etti. Savaşın sonrasında ise pistonlu motorları tepkili jet motoru aldı ve toplara ek olarak füzeler eklendi. Tarihsel gelişimi içinde jet uçakları nesillere ayrılarak sınıflandırıldı. Nesil terminolojisi Rus savunma deyimi sonucu ortaya çıktı ve "beşinci" nesil F-35 Lightning II'e ulaştı. Modern avcı jet uçakları genellikle bir veya iki turbofan motoruna sahiptir, ağırlıklı olarak füzeler ile (en az iki- Su-27 Flanker veya F-15 Eagle gibi bazı gündüz avcılarında görüldüğü gibi 8-10 da olabilir), destek olarak bir top (tipik 20 mm veya 30 mm kalibrede) ve hedef taraması için radar ile donatılmıştır.

### 🔎 Pervaneli avcılar

Uçaklar arasında çatışma I. Dünya Savaşının başlangıcına, keşif uçaklarının karşılaşmasına kadar dayanır. Başlangıçta keşif uçakları silahsız olduğu için, barışçıl pilotların birbirlerinin yanından geçerken mendil salladıkları, savaşçı pilotların ise kanca, tabanca, el bombası gibi silahlar kullandığı söylenir. Askeri otoritelerin balon ve uçak kullanarak keşif yapmanın önemini anladıkları zaman, silahlandırılmış uçakların karşı tarafın keşif araçlarına zarar vermenin de mümkün olduğunu fark ettiler. İlk çözümler arka koltuk için döner bir makineli tüfek veya üst kanatın orta arkasına pervaneyi kurtaracak şekilde yerleştirilmiş bir makineli tüfek şeklindeydi. Vickers F.B.5 Gunbus gibi 1915'lerin pervanenin kokpitin arka tarafında olduğu durumlarda makineli tüfek engellenmemiş bir açıya sahipti.

### 🔎 Jet motorlu avcı uçakları

Birinci nesil, çok yüksek hız sağlayan(pistonlu motorları olan modeller transsonik hızda dayanıklılığı düşürüyordu) turbojet motoru uygulamalarının ilk örneklerini sunar. ilk jetlerin birçoğu değişik yollarla, piston yataklı motorların parçalarının benzeriydi. Birçoğu toplarla silahlandırılmış "düz-kanatlıydı" ve radar özel gece avcıları hariç henüz genel kullanımda değildi.

İlk jet uçakları II. Dünya Savaşı sırasında geliştirildi ve son yılında savaşta kullanıldı. Messerschmitt ilk kullanılan jet motorlu avcı uçağını Me 262'yi geliştirdi. piston motorlu uçaklarda fazlasıyla hızlıydı ve yetenekli bir pilotun elinde hemen hemen dokunulmazdı. Alman yakıt eksikliği nedeniyle çok az kullanıldı. Bununla birlikte piston motorlu uçakların demode olduğunu belirtti.

**Maddenin ana başlıkları:** Pervaneli avcılar · Jet motorlu avcı uçakları

**Komşu kavramlar:**

- [Savaş uçağı](https://tr.wikipedia.org/wiki/Sava%C5%9F_u%C3%A7a%C4%9F%C4%B1) — Askerî uçak ve helikopterler, savaşlarda kara ve su üstündeki hedefleri bombalamak, diğer uçakları tahrip etmek, keşif yapmak, personel ve mühimmat taşımak gibi amaçlarla silahlı kuvvetler tarafından kullanılan hava…
- [Aerobasi](https://tr.wikipedia.org/wiki/Aerobasi) — Aerobasi ya da hava akrobasisi, bir hava taşıtını sıra dışı durumlara sokarak; loop, roll (tono), viril gibi normal uçuşta kullanılmayan manevralarla yapılan hassas uçuş.
- [I. Dünya Savaşı](https://tr.wikipedia.org/wiki/I._D%C3%BCnya_Sava%C5%9F%C4%B1) — I. Dünya Savaşı, 28 Temmuz 1914 tarihinde başlayıp 11 Kasım 1918 tarihinde sona eren Avrupa merkezli küresel bir savaştır.
- [II. Dünya Savaşı](https://tr.wikipedia.org/wiki/II._D%C3%BCnya_Sava%C5%9F%C4%B1) — II. Dünya Savaşı, 1939'dan 1945'e kadar süren küresel savaştır.
- [Jet motoru](https://tr.wikipedia.org/wiki/Jet_motoru) — Jet motoru veya diğer adıyla tepkili motor, atmosferden aldığı havayı sıkıştırıp jet yakıtıyla yakarak ısıtan havacılık motorudur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Avc%C4%B1_u%C3%A7a%C4%9F%C4%B1) · CC BY-SA 4.0 — Görsel: U.S. Air Force photo by J.M. Eddins Jr · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Formation_of_a_Legacy,_Heritage_flight_merges_aviation_past_and_present_86-16-51-22.jpg)*

---

## 3. Silahlı insansız hava aracı

![Silahlı insansız hava aracı](../../assets/lessons/unmanned_combat_aerial_vehicle.webp)

SİHA olarak da bilinen silahlı insansız hava aracı, genellikle bomba, füze ve/veya ATGM gibi uçak mühimmatlarını taşıyan ve drone saldırıları için kullanılan bir insansız hava aracı (İHA) türüdür. Bu araçlar genellikle gerçek zamanlı insan kontrolü altındadırlar ve farklı özerklik seviyeleri vardır.

Bu tip uçakların yerleşik bir insan pilotu yoktur. Operatör aracı uzaktaki bir terminalden çalıştırdığından, bir insan pilot için gerekli ekipmana ihtiyaç duyulmaz, bu da insanlı bir uçaktan daha düşük bir ağırlık ve daha küçük bir boyuta neden olur. Birçok ülke operasyonel yerli insansız hava muharebe aracına sahiptir ve daha birçok insansız hava muharebe aracı ithal edilmekte veya geliştirme programları devam etmektedir.

**Maddenin ana başlıkları:** Mevcut Modeller

**Komşu kavramlar:**

- [Bomba](https://tr.wikipedia.org/wiki/Bomba) — Bomba, içi patlayıcı ve yanıcı maddeyle dolu, bir ateşleme düzeneğiyle donatılmış, çeşitli şekillerde bulunan yok edici zarara uğratan patlayıcı silah.
- [Füze](https://tr.wikipedia.org/wiki/F%C3%BCze) — Füze, genellikle bir sevk maddesi, jet motoru veya roket motoruyla desteklenen, kendi kendine hareket edebilen, havada giden menzilli bir silahtır.
- [İnsansız hava aracı](https://tr.wikipedia.org/wiki/%C4%B0nsans%C4%B1z_hava_arac%C4%B1) — İnsansız hava aracı (İHA) veya dron (bazen orijinal İngilizce kökenli ismiyle drone, Türkçe telaffuz: [dˑɯron]), fiziksel olarak içinde insan bulunmayan bir tür uçan araçtır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Silahl%C4%B1_insans%C4%B1z_hava_arac%C4%B1) · CC BY-SA 4.0 — Görsel: POA(Phot) Tam McDonald · OGL v1.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Reaper_UAV_Takes_to_the_Skies_of_Southern_Afghanistan_MOD_45151418.jpg)*

---

## 4. Casus uydu

![Casus uydu](../../assets/lessons/reconnaissance_satellite.webp)

Casus uydu veya diğer adıyla keşif uydusu, yer gözlem uydusu veya iletişim uydusu gibi geliştirilmiş ve askerî ve/veya istihbarat donanım ve uygulamaları içeren bir yapay uydu türüdür. Esasen uzay teleskopları gibi fakat farklı bir görüntü mekanizmasıyla uzaya doğru değil yeryüzüne doğru görüş alanına sahiptir. İlk nesil casus uyduları uzay yarışı ile 60'ların teknolojisiyle geliştirilen, sadece fotoğraf çekebilen (Amerikan Corona ve Rus Zenit fotografik keşif uyduları gibi) uydulardı. Fotografik film malzemesi yeryüzüne indirilerek keşif görüntüleri elde edilmişti.

Paraşütle süzülerek yeryüzüne inen kapsüllerinden bilgilerin havada alınarak elde edildiği uydular yerlerini daha sonraları bir tür uzay aracı olarak da tanımlanabilecek (yeri değiştirilebilen uydular) sayısal görüntüleme yapan ve verilerini şifreleyerek radyo linkleri ile aktarabilen gelişmiş uydulara bırakmıştır.

Kullanılabilir bilgilerin bir kısmı 1972'ye kadar ABD'nin var olan programları ile ilgiliydi. O dönem öncesi programların bazı bilgileri hala gizliliğe sahiptir ama küçük bir sızma ile daha sonraki görevleri hakkında bilgiler mevcuttur. Gizliliklerinin kaldırılmasıyla veya bilgilerin sızdırılması yoluyla keşif uydu görüntülerinden birkaçı hakkında Ağustos 1984'te Jane's Defence Weekly yayınından KH-11 uydusu fotoğrafları gibi bilgiler edinilmiştir.

### 🔎 Kökeni

16 Mart 1955'te ABD Hava Kuvvetleri olası bir düşmanın savaş yapma yeteneğinin durumunu belirlemek için ilgili birimlerden gelişmiş bir keşif uydusu sipariş etti. Ekim 1957'de Sovyetler Birliği dünya yörüngesine ilk yapay nesne olan Sputnik 1 peykinin yerleştirilmesinde başarılı oldu.

Soğuk Savaş döneminde, 1950'li yıllarda, bir Sovyet bombardıman uçağı bir aldatmaca ile sahte Amerikan korkularına yol açmıştı. Amerika Birleşik Devletleri'nde uydu fotoğrafları kazanımından sonra kendi istihbarat örgütleri 1968'de "...geçen yıl SSCB yeni bir kıtalararası balistik füze üretim tesisi kurmuştur, bilgi elde etmede bununla başardık" demişlerdir.

### 🔎 Türleri

Keşif uydularının birkaç ana türü vardır.

Balistik füze fırlatmalarını tespit ederek bir saldırıda uyarı sağlar. Bilinen en eski Füze Savunma Alarm Sistemi bulunmaktadır.

Uzayda nükleer patlamaları nitelendirmekte ve tanımlamaktadır.

Uzaydan yeryüzünün görüntülenmesini sağlar. Görüntüler bir araştırma ya da telefoto yakını görür olabilir. Corona (uydu) bilinen en erken görüntü gözetim uydusu olmaktadır.

Sinyal istihbaratı, rastgele yakaladığı radyo dalgaları ile istihbarat yapar. Samos-F bilinen en erken elektronik-keşif uydusu olmaktadır.

Çoğu uzay tabanlı radarlar yapay açıklıklı radar kullanır. Geceleri veya bulut örtüsü üzerinden de kullanılabilir. Bilinen en eskisi US-A serisidir.

**Maddenin ana başlıkları:** Kökeni · Türleri · Popüler kurguya yansımaları

**Komşu kavramlar:**

- [Yer gözlem uydusu](https://tr.wikipedia.org/wiki/Yer_g%C3%B6zlem_uydusu) — Yer gözlem uydusu Dünya yörüngesinden gözlem yapmak için özel olarak tasarlanmış casus uydu benzeri ancak çevresel izleme, meteoroloji, harita hazırlama gibi askeri olmayan kullanımlar için tasarlanmış bir yapay uydu…
- [Yapay uydu](https://tr.wikipedia.org/wiki/Yapay_uydu) — Yapay uydular, insanoğlunun geliştirip Dünya'nın veya başka gezegenlerin yörüngesine yerleştirdiği uydulardır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Casus_uydu) · CC BY-SA 4.0 — Görsel: Giuseppe De Chiara 1968 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:U.S._RecSat_Big_Picture.jpg)*

---

## 📝 Çalışma Soruları

1. **Askerî havacılık** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Askerî havacılık** ile **Hava savaşı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Avcı uçağı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Avcı uçağı** maddesinin «Pervaneli avcılar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Avcı uçağı** ile **Savaş uçağı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Silahlı insansız hava aracı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Silahlı insansız hava aracı** maddesinin «Mevcut Modeller» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Silahlı insansız hava aracı** ile **Bomba** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Casus uydu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Casus uydu** maddesinin «Kökeni» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Casus uydu** ile **Yer gözlem uydusu** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Askerî havacılık**, **Avcı uçağı**, **Silahlı insansız hava aracı**, **Casus uydu** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Askeri Havacılık ve Uzay Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Askeri Havacılık ve Uzay: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Askeri Havacılık ve Uzay: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Askeri Havacılık ve Uzay: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Askeri Havacılık ve Uzay: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Askeri Havacılık ve Uzay: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Askeri Havacılık ve Uzay: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
