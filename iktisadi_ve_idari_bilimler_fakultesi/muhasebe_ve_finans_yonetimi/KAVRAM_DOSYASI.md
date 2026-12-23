[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Muhasebe ve Finans Yönetimi — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Muhasebe** | Accounting | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.920.275 |
| 2 | **Luca Pacioli** | Luca Pacioli | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Bilanço** | Balance sheet | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 49.583 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Muhasebe ve Finans Yönetimi"])
    B --> K1["Muhasebe"]
    K1 -.-> K1_1("Denetim")
    K1 -.-> K1_2("Bütçe")
    B --> K2["Luca Pacioli"]
    K2 -.-> K2_1("İtalya")
    K2 -.-> K2_2("Venedik")
    B --> K3["Bilanço"]
    K3 -.-> K3_1("İtalyanca")
    K3 -.-> K3_2("Latince")
```

---

## 1. Muhasebe

![Muhasebe](../../assets/lessons/accounting.webp)

Muhasebe, bir işletmenin varlıkları ve kaynakları üzerindeki mali nitelikteki bilgileri kayıt, sınıflandırma, özetleme, analiz etme ve yorumlama gibi fonksiyonlar ile takip eden bilimsel bir sistemdir.

En yaygın muhasebe türleri denetim muhasebesi, bütçe, maliyet muhasebesi, adli muhasebe, çevresel muhasebe, finansal muhasebe, fon muhasebesi, devlet muhasebesi, yönetim muhasebesi, sosyal muhasebe, vergi muhasebesi'dir.

Yazının Mezopotamya'da icadı ile toplanan vergilerin kaydedilmesi yan yana gitmiştir. İran, Mısır, Babil ve Roma döneminden kalma muhasebe kayıtları bulunmuştur.

Ticari hesapların parmak ya da abaküs ile yapılmasından vazgeçilip, cebir ile ve her aşamasının yazılı kayıt altına alınması batıda Fibonaccinin büyük eseri Liber Abaci kitabı ve onun daha kısa ve daha popüler versiyonunda, tüccar babasıyla arap şehirlerine yaptığı gezilerde görüp öğrendiği, kâğıt üzerinde hint-arap rakamlarıyla yazılı yapılan aritmetik işlemlerini anlatmasıyla başlamıştır. Bunun İtalya'da kabul buluşunun ticari sebebi hesap yapanla kayıt edenin aynı kişi olması sayesinde daha az adam çalıştırma ve hesapların sonradan da kontrol olanağı sayesinde daha çok çalışan idare edebilme idi.

Daha sonra bu kayıtlarla ilgili sanat ve onun kuralları geliştirildi. Bankacılık ve sigortacılık mesleklerinin ortaya çıkışı bu döneme rastlar. Çift kalem muhasebe tekniği Orta Çağ'da önce Orta doğuda sonra Avrupa'da kullanılır oldu.

Türkiye'de muhasebe cumhuriyetin ilanından sonra 1932 yılında kanunlara girmiş, uzun yıllar ve uğraşlar sonucunda AB standartları kalitesine getirilmiştir.

Muhasebeye neden gerek duyulduğu, hangi ihtiyaçlara çözüm olarak getirildiği ve kimlere hitap ettiği şöyle sıralanabilir:

### 🔎 Tarihi

Yazının Mezopotamya'da icadı ile toplanan vergilerin kaydedilmesi yan yana gitmiştir. İran, Mısır, Babil ve Roma döneminden kalma muhasebe kayıtları bulunmuştur.

Ticari hesapların parmak ya da abaküs ile yapılmasından vazgeçilip, cebir ile ve her aşamasının yazılı kayıt altına alınması batıda Fibonaccinin büyük eseri Liber Abaci kitabı ve onun daha kısa ve daha popüler versiyonunda, tüccar babasıyla arap şehirlerine yaptığı gezilerde görüp öğrendiği, kâğıt üzerinde hint-arap rakamlarıyla yazılı yapılan aritmetik işlemlerini anlatmasıyla başlamıştır. Bunun İtalya'da kabul buluşunun ticari sebebi hesap yapanla kayıt edenin aynı kişi olması sayesinde daha az adam çalıştırma ve hesapların sonradan da kontrol olanağı sayesinde daha çok çalışan idare edebilme idi.

### 🔎 Muhasebenin amacı, yararları ve ilgilenenleri

Muhasebeye neden gerek duyulduğu, hangi ihtiyaçlara çözüm olarak getirildiği ve kimlere hitap ettiği şöyle sıralanabilir:

DEVLET: Kanun şart koşar, çünkü devletin ticaret yapılabilmesi için sağladığı huzur, altyapı (örn. yol, para, şirket tüzel kişilik altyapısı) ve ticareti düzenleyen kanunlar, anlaşmazlıklarda hâkimlik gibi hizmetleri sürdürmek için gerekli geliri vergi olarak alırken adaletli davranabilmesine yarar.

İDARECİLER: İş karmaşık ise, başkalarını çalıştırmak gerekiyorsa iş sahibi, ortakları ve diğer yöneticilerce istenir, çünkü çalışanların yaptıklarını kontrol etmeye, hangi yapılanın daha kârlı hangisinin zarara sebep olduğunu anlamaya, daha da güzel sonuçlar yönünde daha hesaplı düzeltmeler yapmaya olanak verir. Günlük telaş içinde fark edilmesi mümkün olmayan ama uzun süreyi kapsayan yüksek sayıda veriye (bkz. büyük veri) örn.

**Maddenin ana başlıkları:** Tarihi · Muhasebenin amacı, yararları ve ilgilenenleri · Muhasebenin temel kavramları · Muhasebenin İşlevleri

**Komşu kavramlar:**

- [Denetim](https://tr.wikipedia.org/wiki/Denetim) — Bağımsız denetim, herhangi bir işletmenin finansal bilgilerinin, kitaplarının, menkul kıymet hesaplarının, yasal kayıtlarının, belgelerinin ve kuponlarının sistematik ve bağımsız bir incelemesidir.
- [Bütçe](https://tr.wikipedia.org/wiki/B%C3%BCt%C3%A7e) — Bütçe (eski Fransızca: bougette sözcüğünden), devletin, bir kuruluşun, bir aile veya bir kimsenin gelecekteki belirli bir süre için tasarladığı gelir ve giderlerinin tümüdür.
- [Maliyet muhasebesi](https://tr.wikipedia.org/wiki/Maliyet_muhasebesi) — Maliyet muhasebesi, "ticari malların üretimi ve hizmetlerin gerçekleştirilmesi için yapılan maliyet ölçümlerinin kayıt altına alınması ve raporlanması için sistematik bir prosedür dizisi olarak tanımlanır.
- [Çevresel muhasebe](https://tr.wikipedia.org/wiki/%C3%87evresel_muhasebe) — Çevresel muhasebe bir muhasebe alt kümesidir, hedefi ekonomik ve çevresel bilgiyi birleştirmektir.
- [Finansal muhasebe](https://tr.wikipedia.org/wiki/Finansal_muhasebe) — Finansal muhasebe, bir işletme ile ilgili finansal işlemlerin özeti, analizi ve raporlanması ile ilgili muhasebe alanıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Muhasebe) · CC BY-SA 4.0 — Görsel: Jacopo de' Barbari · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Jacopo_de_Barbari_(attributed)_-_Portrait_of_Fra_Luca_Pacioli.png)*

---

## 2. Luca Pacioli

![Luca Pacioli](../../assets/lessons/luca_pacioli.webp)

Fra Luca Bartolomeo de Pacioli (bazen Paccioli veya Paciolo; d. y. 1447 – ö. 19 Haziran 1517), İtalyan matematikçi ve Fransisken rahip.

Pacioli, çocukluğundan beri her şeyi merak ediyor, özellikle sayılar ve şekiller dünyası matematikle büyüleniyordu. Karar verme yaşına gelince, geçim derdine düşmeden matematiği öğreneceği yerin manastırlar olduğunu görerek din adamlığını seçiyordu.

Papaz arkadaşları evlere kolayca girip çıkabildikleri ve saygınlık gördükleri için sözlerini dinletebiliyorlardı. Onların ana ve babalara önerileriyle Luca, evlerde ders veren bir matematik öğretmeni oluyordu. Pacioli'nin matematiğe olan bu sevgisi sevilerek yapılan her iş gibi, konuyu iyi öğrenmesini sağlıyor, Venedik, Minorit, Perugia, Napoli, Milano ve Floransa kentlerinde matematik profesörlüğü yapıyordu. Bunlardan Floransa'da Leonardo Da Vinci ile tanışıyor, yapıtlarını matematik ilkelere göre düzenleyen sanatçıyla ortak yönleri, ömürlü bir dostluk kurulmasını sağlıyordu.

Arkadaşı Da Vinci'nin yapıtlarıyla tanındığını ve böylece ölmezler arasına gireceğini gördüğü için önce " Summa de Arithmetica, Geometria, Proportioni et Proportionalita " kitabını yazıyor özellikle " Altın Oran " üzerinde duruyordu. Daha sonra yazdığı " Da Divina Proportione " adlı kitabının resimlerini de Da Vinci çiziyordu.

Hint matematikçisi Bhaskara'nın aritmetiğini çeviriyor, o günlerde başlayan ve bugün genelleşen rakamları, kazığa bağlanıp yakılma korkusu duymadan kullanıyordu. Bunu büyük günah ve kiliseye hakaret olarak görebilecek çevreleri yatıştırmak için Egeli ve Mısırlı matematikçilerden de söz ediyor, özellikle Theon'un unutulmuş karekök alma işlemini gösteriyordu.

**Komşu kavramlar:**

- [İtalya](https://tr.wikipedia.org/wiki/%C4%B0talya) — İtalya (İtalyanca: Italia), resmî adıyla İtalyan Cumhuriyeti (İtalyanca: Repubblica Italiana), Güney Avrupa'da, büyük ölçüde İtalya Yarımadası üzerinde yer alan bir ülke.
- [Venedik](https://tr.wikipedia.org/wiki/Venedik) — Venedik (İtalyanca: Venezia [veˈnɛttsia], Venedikçe: Venexia [veˈnɛsja]), kuzeydoğu İtalya'da bir şehir ve Veneto bölgesinin başkentidir.
- [Perugia](https://tr.wikipedia.org/wiki/Perugia) — Perugia (okunuşu: Peruca), merkezi İtalya'da Umbria bölgesinin merkezi ve aynı ismi taşıyan Perugia ilinin merkezidir.
- [Napoli](https://tr.wikipedia.org/wiki/Napoli) — Napoli (Napolice: Napule), İtalya'nın Campania bölgesinin başkentidir.
- [Milano](https://tr.wikipedia.org/wiki/Milano) — Milano, Kuzey İtalya'da bulunan Lombardiya bölgesinde kendi ismini taşıyan Milano ilinde bulunan bir şehir ve bir komündür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Luca_Pacioli) · CC BY-SA 4.0 — Görsel: Attributed to Jacopo de' Barbari · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pacioli.jpg)*

---

## 3. Bilanço

![Bilanço](../../assets/lessons/balance_sheet.webp)

Bilanço (İtalyanca'dan bilancia, terazi; Latince bilanx); bir şirketin dönemsel faaliyetleri sonucu, dönem sonunda hazırladıkları ve yayımladıkları tablolardır. Dönem kârı ya da zararı bu tablodan anlaşılır. Bilanço ile gelir tablosu, yıl sonu finansal tablolarını oluşturur.

Bilanço, envanterde bulunan iktisadi kıymetlerin tasnifli bir şekilde ve karşılıklı olarak değerleri itibarıyla düzenlenmiş özetidir. Bilançoda iki tablo bulunur: aktifler tablosu ve pasifler tablosu. Aktif tablosunda mevcutlar ve alacaklar (ve varsa zarar) gösterilirken, pasif tablosunda borçlar yer alır.

Bilanço eşitliği genel olarak Varlıklar = Borçlar + Özkaynaklar şeklinde ifade edilir. Bir kuruluşun varlıklarını ve bu varlıkların kaynaklarını belirli bir tarih itibarıyla gösteren hesap özetidir.

Bilançoda aktifler ile borçlar arasındaki fark öz sermayeyi oluşturur, öz sermaye bu şekilde tespit edildikten sonra pasife yazılır ve böylece aktif-pasif denkliği sağlanmış olur. Esasında öz sermaye gerçek anlamda bir borç değildir ve pasifte yer almamalıdır; ancak bu kısım işletmenin kendi kendine olan borcu olarak nitelendirilerek pasife aktarılır ve aktifler ve pasifler toplamı her zaman birbirine eşit olur.

Varlıklar kolonu ile Kaynaklar kolonunun dip toplamları her zaman birbirine eşittir. Bu eşitliğin nedeni varlığın elde edilme kaynağının özkaynak mı yoksa borç mu sorusuna yanıt vermesinden kaynaklanır. Özkaynaklar =Varlıklar-Borçlar şeklinde hesaplanır. İtalyan matematikçi Luca Pacioli, çift taraflı kayıt sisteminin gelişiminde önemli isimlerden biri olarak kabul edilir.

Tekdüzen Hesap Planı bilanço hesaplarını beş grupta toplamıştır.

### 🔎 Bilanço eşitliği

Bilanço eşitliği genel olarak Varlıklar = Borçlar + Özkaynaklar şeklinde ifade edilir. Bir kuruluşun varlıklarını ve bu varlıkların kaynaklarını belirli bir tarih itibarıyla gösteren hesap özetidir.

Bilançoda aktifler ile borçlar arasındaki fark öz sermayeyi oluşturur, öz sermaye bu şekilde tespit edildikten sonra pasife yazılır ve böylece aktif-pasif denkliği sağlanmış olur. Esasında öz sermaye gerçek anlamda bir borç değildir ve pasifte yer almamalıdır; ancak bu kısım işletmenin kendi kendine olan borcu olarak nitelendirilerek pasife aktarılır ve aktifler ve pasifler toplamı her zaman birbirine eşit olur.

Varlıklar kolonu ile Kaynaklar kolonunun dip toplamları her zaman birbirine eşittir. Bu eşitliğin nedeni varlığın elde edilme kaynağının özkaynak mı yoksa borç mu sorusuna yanıt vermesinden kaynaklanır. Özkaynaklar =Varlıklar-Borçlar şeklinde hesaplanır.

### 🔎 Mali Bilanço

Vergi yasalarına göre hazırlanan bilanço, mali bilanço (ya da vergi bilançosu) dur. Ticaret hukuku ile vergi hukuku kurallarının birbirinden farklılaştığı noktalar vardır: bunların başında değerleme hükümleri gelir. Ayrıca gelirden indirilebilecek ve indirilemeyecek olan unsurlar da birbirinden farklıdır (örnek.yedek akçe). Amortisman hükümleri ile vergi avantajları olan istisna ve muafiyetlerin göz önünde bulundurulması gibi farklılıklar iki farklı bilançonun ortaya çıkmasına sebep olmaktadır. Ticari bilançodan ayrılarak vergi yasalarının hükümlerine uyulmasıyla mali bilanço ortaya çıkar. Ancak ticari bilanço hazırlanırken vergi yasalarına uyulmuşsa tek bilanço yapılır.

Bankalar, kredi taleplerini incelerken mali bilançoya bakarak karar verirler.

**Maddenin ana başlıkları:** Bilanço eşitliği · Mali Bilanço

**Komşu kavramlar:**

- [İtalyanca](https://tr.wikipedia.org/wiki/%C4%B0talyanca) — İtalyanca (italiano ya da lingua italiana), çoğunluğu İtalya ve İsviçre'nin güneyindeki Ticino kantonunda yaşayan 61 milyon kişi tarafından konuşulan Hint-Avrupa dil ailesine mensup bir Latin dilidir.
- [Latince](https://tr.wikipedia.org/wiki/Latince) — Latince (lingua Latina veya Latinum), Hint-Avrupa dillerinin İtalik koluna ait klasik bir dildir.
- [Şirket](https://tr.wikipedia.org/wiki/%C5%9Eirket) — Şirket veya firma, Türkiye yasalarına göre iki veya daha fazla gerçek veya tüzel kişinin bir araya gelerek emek veya mallarını müşterek (ortak) bir amaçla bir sözleşme ile birleştirmeleri sonucu ortaya çıkan ticari…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bilan%C3%A7o) · CC BY-SA 4.0 — Görsel: Минфин РФ · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%91%D1%83%D1%85%D0%B3%D0%B0%D0%BB%D1%82%D0%B5%D1%80%D1%81%D0%BA%D0%B8%D0%B9_%D0%B1%D0%B0%D0%BB%D0%B0%D0%BD%D1%81_%D0%BB%D0%B8%D1%81%D1%82_1.png)*

---

## 📝 Çalışma Soruları

1. **Muhasebe** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Muhasebe** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Muhasebe** ile **Denetim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Luca Pacioli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Luca Pacioli** ile **İtalya** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Bilanço** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Bilanço** maddesinin «Bilanço eşitliği» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Bilanço** ile **İtalyanca** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Muhasebe**, **Luca Pacioli**, **Bilanço** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Muhasebe ve Finans Yönetimi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Muhasebe ve Finans Yönetimi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Muhasebe ve Finans Yönetimi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Muhasebe ve Finans Yönetimi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Muhasebe ve Finans Yönetimi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Muhasebe ve Finans Yönetimi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Muhasebe ve Finans Yönetimi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
