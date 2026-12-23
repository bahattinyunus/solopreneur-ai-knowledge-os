[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Kamu Güvenliği Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kamu güvenliği** | Public security | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 32.419 |
| 2 | **Acil telefon numarası** | Emergency telephone number | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Kapalı devre televizyon** | Closed-circuit television | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Crowd control** | Crowd control | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Kamu Güvenliği Mühendisliği"])
    B --> K1["Kamu güvenliği"]
    K1 -.-> K1_1("Polis")
    K1 -.-> K1_2("Acil servis")
    B --> K2["Acil telefon numarası"]
    B --> K3["Kapalı devre televizyon"]
    K3 -.-> K3_1("Televizyon")
    K3 -.-> K3_2("İngilizce")
    B --> K4["Crowd control"]
    K4 -.-> K4_1("Crowd")
    K4 -.-> K4_2("Public security")
```

---

## 1. Kamu güvenliği

![Kamu güvenliği](../../assets/lessons/public_security.webp)

Kamu güvenliği, vatandaşların, örgütlerin ve kurumların refahını tehditlere karşı korunmasını sağlayan bir hükûmet işlevidir. Kamu güvenliğini sağlayan başlıca kurumlar arasında polis, itfaiye ve acil servis bulunmaktadır.

**Komşu kavramlar:**

- [Polis](https://tr.wikipedia.org/wiki/Polis) — Polis, halkın emniyetini sağlamak, ülkenin ve milletin bölünmez bütünlüğüne, Anayasal düzenine ve genel güvenliğine dair önleyici ve koruyucu tedbirler almak üzere görev yapan kamusal hizmet birimi.
- [Acil servis](https://tr.wikipedia.org/wiki/Acil_servis) — Acil servis, hastaneye acil durumlara başvurulması gereken hallerde müdahale etmekle ile görevli özelleşmiş birimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kamu_g%C3%BCvenli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Ex13 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Republican_Guard_%C3%89lys%C3%A9e_Palace_1.JPG)*

---

## 2. Acil telefon numarası

![Acil telefon numarası](../../assets/lessons/emergency_telephone_number.webp)

Acil telefon numarası ani gelişen ciddi bir durumda çabuk yardım gerektiğinde telefonla aranması gereken, bu amaçla cevap verebilecek birilerinin başında bulunduğu telefon numarasıdır. Acil telefon numarası birçok ülkede yerel acil servislere ulaşmak için bulunan numaralardır. Acil telefon numarası ülkeden ülkeye değişir. Hızlı bir şekilde kolayca hatırlanıp aranabilmesi için genellikle üç basamaklı bir sayıdan oluşur. Bazı ülkelerin farklı acil servisleri için farklı bir acil durum numarası vardır. Bunlar genellikle son basamağa göre değişir. Bkz. Acil telefon numaraları listesi.

Genel acil numara cep telefonu birçok cep telefonunda şifreyle kilitliyken (yani telefon sahibinin yardımı gerekmeden) veya telefon SIM kartı takılı değilken (yani cep telefon hizmeti veren ağa abone olunduğunun ispatı gerekmeden) bile aranabilir.

### 🔎 Türkiye

112, Türkiye ve Avrupa Birliği'nde genel acil durum telefon numarası olarak kullanılır. Bu numara üzerinden Türkiye'de acil sağlık, itfaiye, polis, jandarma, orman yangını, sahil güvenlik, afet arama kurtarma ve trafik polisi hizmetlerine tek yerden ulaşılabilir. Ayrıca Türkiye'de bunların dışındaki farklı kurumlara ulaşabilmek ve ihbarda bulunmak için farklı özel numaralar da bulunmaktadır.

Batı ülkelerinde, emniyet, sağlık ve yangın gibi acil yardım hizmetleri tek merkezden koordine edilmekte olup, Avrupa Birliği'ne üye ülkelerde 112, Amerika'da 911 numarası acil yardım hattı olarak kullanılmaktadır. Avrupa Birliği, 29 Temmuz 1991 tarihli kararı ile birlik çatısı altındaki tüm ülkelerde 112 hattının “Tek Avrupa Acil Çağrı Numarası-Single European Emergency Call Number” olarak kullanımını öngörmüştür.

### 🔎 Amerika Birleşik Devletleri

911 Amerika'nın genel amaçlı acil numarasıdır; Amerikan filmlerinde 911'in acil servis numarası olarak kullanılmasını görenlerin yanlış öğrenip onun yerine 112 kullanılan ülkelerde kullanıcıların sorun yaşamamaları için birçok modern telefon 911'i 112'ye yönlendirir.

**Maddenin ana başlıkları:** Türkiye · Amerika Birleşik Devletleri · Birleşik Krallık

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Acil_telefon_numaras%C4%B1) · CC BY-SA 4.0 — Görsel: The RedBurn · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Emergency_telephone_numbers_in_the_world.svg)*

---

## 3. Kapalı devre televizyon

![Kapalı devre televizyon](../../assets/lessons/closed_circuit_television.webp)

Kapalı devre televizyon (İngilizce: Closed-Circuit Television, CCTV), kameraların görüntü sinyallerini belirli bir konuma ilettikleri sistemdir. Televizyondan en önemli farkı sinyalin herkese açık bir biçimde taşınmamasıdır. Kısaca CCTV çalışmakta olduğu banka, şirket, havaalanı gibi tesislerin kullanımına mahsus bir televizyon sistemidir. Belirli bir alanın görüntüsünün belirli monitörlere verildiği görüntüleme sistemi olarak da düşünülebilir. CCTV'nin önceleri deneysel kullanım alanları bulunsa da günümüzde genellikle güvenlik amacıyla kurulur.

Bir CCTV sistemi CCTV kameralar, lensler, dijital kayıt cihazı ve monitörlerden oluşur. CCTV sisteminin en büyük özelliği görüntülerin zamana doğru orantılı olarak kaydedilmesidir.

### 🔎 Tarihçe

İlk ticari CCTV sistemi Amerika Birleşik Devletleri'nde Vericon tarafından 1949 yılında duyurulmuştur. İlk kapalı devre televizyonların en büyük problemi video görüntülerinin kayıt edilebilme imkânının olmamasıydı. Bu da monitörlerin sürekli bir operatör tarafından izlenmesini gerektiriyordu. Video kaydı ancak 1970'lerde video kaset kaydediciler (VCR) çıktıktan sonra mümkün olabildi. 90'ların sonunda dijital kayıt cihazlarının duyurulmasıyla birlikte de artık video kasetler yerine sabit disklere (HDD) kayıt dönemi başlamış oldu. Günümüzde de CCTV kayıt cihazlarında sabit diskler kullanılmaktadır.

### 🔎 Kullanım alanları

CCTV günümüzde elektronik güvenlik endüstrisinin bir parçası hâline gelmiştir. Türkiye'de 2007'den beri kurulmaya başlanan MOBESE (MOBil Elektronik Sistem Entegrasyonu) ile İstanbul'da suç ve suçla mücadele amacıyla 1206 noktada toplam 4212 kameralı coğrafî açıdan geniş bir alana yayılan CCTV sistemi oluşturulmuştur. Günümüzde özel şirketlerin de hemen hepsi CCTV sistemine sahiptirler. Çok yaygın olmasa da ev kullanımına uygun CCTV sistemleri de yavaş yavaş bakıcı izleme, evcil hayvan kontrolü ve benzeri amaçlarla güvenlik için kullanılmaktadır.

Gelişen teknoloji ile birlikte trafik kurallarını ihlal eden araçların tespit edilmesi amacına yönelik olarak İstanbul'da ve Türkiye'nin çeşitli illerinde EDS (Elektronik Denetleme Sistemi) adıyla bilinen CCTV sistemleri kurulmuştur.

**Maddenin ana başlıkları:** Tarihçe · Kullanım alanları

**Komşu kavramlar:**

- [Televizyon](https://tr.wikipedia.org/wiki/Televizyon) — Televizyon veya kısaca TV, bir vericiden elektromanyetik dalga hâlinde yayımlanan görüntü ve seslerin, ekranlı ve hoparlörlü elektronik alıcılar sayesinde yeniden görüntü ve sese çevrilmesini sağlayan haberleşme…
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Kamera](https://tr.wikipedia.org/wiki/Kamera) — Kamera video veya film olarak gösterilmek üzere hareketli görüntü yakalayan optik bir araçtır.
- [Dijital Kayıt Cihazı](https://tr.wikipedia.org/wiki/Dijital_Kay%C4%B1t_Cihaz%C4%B1) — Dijital Kayıt Cihazı, DVR (digital video recorder) olarak da bilinen, analog video sinyallerini önce sayısala dönüştüren ve sabit disk (HDD) içerisinde depolayan bir tür kayıt cihazı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kapal%C4%B1_devre_televizyon) · CC BY-SA 4.0 — Görsel: Hustvedt · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Three_Surveillance_cameras.jpg)*

---

## 4. Crowd control

![Crowd control](../../assets/lessons/crowd_control.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Crowd control is a public security practice in which large crowds are managed in order to prevent the outbreak of crowd crushes, affray, fights involving drunk and disorderly people or riots. Crowd crushes in particular can cause many hundreds of fatalities. Effective crowd management is about managing expected and unexpected crowd occurrences. Crowd control can involve privately hired security guards as well as police officers. Crowd control is often used at large, public gatherings like street fairs, music festivals, stadiums and public demonstrations. At some events, security guards and police use metal detectors and sniffer dogs to prevent weapons and drugs being brought into a venue.

### 🔎 Equipment

Materials such as stanchions, crowd control barriers, fences and decals painted on the ground can be used to direct a crowd. A common method of crowd control is to use high visibility fencing to divert and corral pedestrian traffic to safety when there is any potential threat for danger. Keeping the crowd comfortable and relaxed is also essential, so things like awnings, cooling fans (in hot weather), and entertainment are sometimes used as well. Thus, restrictive measures and the application of force can actually make crowding more dangerous, for instance during the Hillsborough disaster. For controlling riots and demonstrations, see riot control.

### 🔎 History

The earliest form of crowd control was the riot line. This was the standard procedure from the 1920s to the 1940s, before the existence of dedicated crowd control police units. The formation consisted of ten to twenty officers in a line, typically armed with blunt weapons and wearing minimal protection. There were typically three to four lines, spaced twenty to thirty feet apart. The goal of these lines was to push back and possibly disperse the crowd. This usually resulted in fighting once the crowd contacted the riot line, and officer injuries often occurred.

Later in the 1950s, the first actual riot control teams armed with riot shields and batons appeared; the goal was for the riot shield officers to hold up the lines. When they came to actual contact with the crowd, the officers with the batons were supposed to help the riot shield officers.

**Maddenin ana başlıkları:** Equipment · History

**Komşu kavramlar:**

- [Crowd](https://en.wikipedia.org/wiki/Crowd) — A crowd is a group of people that have gathered for a common purpose or intent.
- [Public security](https://en.wikipedia.org/wiki/Public_security) — Public security or public safety is the prevention of and protection from events that could endanger the safety and security of the public through significant injury or property damage.
- [Crowd crush](https://en.wikipedia.org/wiki/Crowd_crush) — Crowd collapses and crowd crushes are catastrophic incidents that occur when a body of people becomes dangerously overcrowded.
- [Affray](https://en.wikipedia.org/wiki/Affray) — In many legal jurisdictions related to English common law, affray is a public order offence consisting of the fighting of one or more persons in a public place to the terror (in French: à l'effroi) of ordinary people.
- [Street fair](https://en.wikipedia.org/wiki/Street_fair) — A street fair celebrates the character of a neighborhood.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Crowd_control) · CC BY-SA 4.0 — Görsel: Katie Chan · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:London_Marathon_2014_-_First_aiders_(03).jpg)*

---

## 📝 Çalışma Soruları

1. **Kamu güvenliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kamu güvenliği** ile **Polis** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Acil telefon numarası** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Acil telefon numarası** maddesinin «Türkiye» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Kapalı devre televizyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Kapalı devre televizyon** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
7. **Kapalı devre televizyon** ile **Televizyon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Crowd control** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Crowd control** maddesinin «Equipment» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Crowd control** ile **Crowd** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Kamu güvenliği**, **Acil telefon numarası**, **Kapalı devre televizyon**, **Crowd control** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Kamu Güvenliği Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Kamu Güvenliği Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Kamu Güvenliği Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Kamu Güvenliği Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Kamu Güvenliği Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Kamu Güvenliği Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Kamu Güvenliği Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
