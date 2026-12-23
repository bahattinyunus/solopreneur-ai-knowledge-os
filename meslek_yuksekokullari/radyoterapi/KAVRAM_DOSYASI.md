[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Radyoterapi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Radyoterapi** | Radiation therapy | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 736.805 |
| 2 | **Doğrusal parçacık hızlandırıcı** | Linear particle accelerator | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 63.516 |
| 3 | **Brakiterapi** | Brachytherapy | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 50.975 |
| 4 | **Medikal fizik** | Medical physics | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 893.741 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Radyoterapi"])
    B --> K1["Radyoterapi"]
    K1 -.-> K1_1("Kanser")
    K1 -.-> K1_2("Tümör")
    B --> K2["Doğrusal parçacık hızlandırıcı"]
    K2 -.-> K2_1("Parçacık hızlandırıcı")
    K2 -.-> K2_2("Atomaltı parçacık")
    B --> K3["Brakiterapi"]
    K3 -.-> K3_1("Radyoterapi")
    K3 -.-> K3_2("Yunanca")
    B --> K4["Medikal fizik"]
    K4 -.-> K4_1("Fizik")
    K4 -.-> K4_2("Sağlık")
```

---

## 1. Radyoterapi

![Radyoterapi](../../assets/lessons/radiation_therapy.webp)

Radyoterapi, iyonlaştırıcı ışın kullanarak kanser hastalığının tedavisidir. Hedef, tümör dokusunu komşu sağlıklı dokuları koruyarak yok edilmesidir. Bu konu ile ilgili anabilim dalına Radyasyon Onkolojisi adı verilir. İyonlaştırıcı ışınların biyolojik etkilerini Radyobiyoloji bilim dalı inceler. Radyoterapi kanser tedavisinde tek başına ya da cerrahi ve/veya kemoterapi ile birlikte kullanılabilir. Cerrahi tedavi ile benzer sonuçlar elde edilen hastalıklarda, organın koruyucu yaklaşım prensibi ile organ kaybı ve ilişkili fonksiyon kaybını önlediğinden tercih edilebilen tedavi yöntemidir.

Radyoterapide kanser hücrelerinin bölünmesini engellemek amacıyla iyonizan radyasyon (yüksek enerjili fotonlar ya da hızlandırılmış subatomik partiküller) kullanılır. Absorbe edilen radyasyonun birimi geçmişte 'rad' olarak tanımlanmaktaydı. Bu tanımlama yaklaşık son 30 yıldır gray (kısaltması Gy) olarak değiştirilmiştir. 1 Gy, 1 kg dokuda absorblanan 1 joule'lük enerji miktarıdır. Radyoterapi gören bir hasta tedavi süresine göre 40-70 Gy'lik radyasyon dozuna maruz kalacaktır. Karşılaştırma yapılacak olursa modern mamografi aygıtlarında film çekmek için maruz kalınan x-ışını miktarı-dozu yaklaşık olarak 0.1 ile 0.2 mili Gray arasındadır.

Radyoterapi esnasında, uygulanan bölgeye x veya gama ışınları veya hızlandırılmış subatomik partiküller ile belirli oranda bir enerji verilmektedir. Hedef; oluşturulacak iyonizasyonlarla hücrelerin genetik materyallerini -DNA- bozarak, bölünmelerini engelleyerek mitotik hücre ölümüne ya da Apoptozis yolu ile hücre ölümüne yol açmaktır.

### 🔎 Uygulama

Radyoterapide kanser hücrelerinin bölünmesini engellemek amacıyla iyonizan radyasyon (yüksek enerjili fotonlar ya da hızlandırılmış subatomik partiküller) kullanılır. Absorbe edilen radyasyonun birimi geçmişte 'rad' olarak tanımlanmaktaydı. Bu tanımlama yaklaşık son 30 yıldır gray (kısaltması Gy) olarak değiştirilmiştir. 1 Gy, 1 kg dokuda absorblanan 1 joule'lük enerji miktarıdır. Radyoterapi gören bir hasta tedavi süresine göre 40-70 Gy'lik radyasyon dozuna maruz kalacaktır. Karşılaştırma yapılacak olursa modern mamografi aygıtlarında film çekmek için maruz kalınan x-ışını miktarı-dozu yaklaşık olarak 0.1 ile 0.2 mili Gray arasındadır.

Radyoterapi esnasında, uygulanan bölgeye x veya gama ışınları veya hızlandırılmış subatomik partiküller ile belirli oranda bir enerji verilmektedir.

### 🔎 Gama Işını ve Kobalt Terapi Sistemleri

Gama ışınları da radyoterapide kullanılan bir foton türüdür. Gama ışınları radyum, uranyum ve kobalt 60 gibi elementler tarafından ayrışma esnasında ışıma olarak yayılmaktadır. X ve gama ışınları kanser hücrelerine aynı şekilde etki yapar. Kobalt Gama Sistemlerinin büyük bir bölümünün yerini günümüzde lineer hızlandırıcı sistemler almıştır. Kobalt sistemleri lineer hızlandırıcı sistemlerde olduğu gibi yüksek enerjili ışınlar uygulayamazlar bu yüzden kanserli hücreleri yok etmede fazla etkili değildirler. Ayrıca lineer hızlandırıcı sistemlerinde kaynak olmadığı ve enerjiyi kendi ürettiği için istenildiği takdirde kapatılıp açılabilir iken kobalt sistemlerinde ise doğal kaynak kullanılarak tedavi yapılır. Tedavi esnasında kaynak açığa çıkar.Bu cihaz başındaki kaynak çubuğundan görünür. Tedavi bitince kaynak gizlenir. Yani kaynak çubuğu içeri girer.

**Maddenin ana başlıkları:** Uygulama · Gama Işını ve Kobalt Terapi Sistemleri · Radyoterapi tedavisinin planlanması · Radyoterapi süresince yapılması gerekenler

**Komşu kavramlar:**

- [Kanser](https://tr.wikipedia.org/wiki/Kanser) — Kanserler (Habis tümörler, Malign tümörler), genellikle sürekli ve hızlı büyüyen tümörlerdir.
- [Tümör](https://tr.wikipedia.org/wiki/T%C3%BCm%C3%B6r) — Tümör (ur; neoplasm; tumor) tanımı önceleri vücuttaki herhangi bir şişlik ya da kitle için kullanılırdı (yangıda, ödem ve şişlik nedeniyle oluşan doku büyümesi için bile “tumor” nitelemesi yapılmıştı). Sonraları…
- [Doku](https://tr.wikipedia.org/wiki/Doku) — Doku, bitki, hayvan ve insan organlarını meydana getiren, şekil ve yapı bakımından benzer olup, aynı vazifeyi gören, birbirleriyle sıkı alâkaları olan aynı kökten gelen hücrelerin topluluğu.
- [Radyobiyoloji](https://tr.wikipedia.org/wiki/Radyobiyoloji) — Radyobiyoloji ya da radyasyon biyolojisi, radyasyonun canlı organizmalar üzerindeki etkilerini inceleyen bilim dalıdır.
- [Kemoterapi](https://tr.wikipedia.org/wiki/Kemoterapi) — Kemoterapi, "ilaçla (Sitotoksik) tedavi" anlamına gelmekle birlikte, daha çok kanser hücrelerini etkileyen kanser ilaçları kullanılarak yapılan tedavi için kullanılan terimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Radyoterapi) · CC BY-SA 4.0 — Görsel: Dina Wakulchik from Indianapolis, Indiana, USA · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radiation_therapy.jpg)*

---

## 2. Doğrusal parçacık hızlandırıcı

![Doğrusal parçacık hızlandırıcı](../../assets/lessons/linear_particle_accelerator.webp)

Doğrusal parçacık hızlandırıcı, yüklü atomaltı parçacıkları ya da iyonları, doğrusal bir ışın hattı boyunca uygulanan birtakım salınımlı elektrik potansiyelleriyle hızlandıran bir tür parçacık hızlandırıcıdır. Böyle bir aracın ilkelerine dair ilk fikirler 1924'te Gustav Ising tarafından ortaya atılmış, çalışan ilk doğrusal parçacık hızlandırıcı ise 1928'de Rolf Widerøe tarafından RWTH Aachen'de inşa edilmiştir. Radyoterapide gereken X ışınları ve yüksek enerjili elektronlar üretme, daha yüksek enerjili parçacık hızlandırıcılar için parçacık enjektörü olarak faaliyet gösterme ve görece hafif parçacıklar için en yüksek kinetik enerjiyi elde etme amaçlarıyla kullanılırlar.

**Komşu kavramlar:**

- [Parçacık hızlandırıcı](https://tr.wikipedia.org/wiki/Par%C3%A7ac%C4%B1k_h%C4%B1zland%C4%B1r%C4%B1c%C4%B1) — Parçacık hızlandırıcı, yüklü parçacıkları yüksek hızlara çıkarmak ve demet halinde bir arada tutmak için elektromanyetik alanları kullanan araçların genel adıdır.
- [Atomaltı parçacık](https://tr.wikipedia.org/wiki/Atomalt%C4%B1_par%C3%A7ac%C4%B1k) — Atomdan küçük, atomu da oluşturan maddeler. En çok bilinenleri, alt parçacıklardan (kuarklardan) oluşan proton ve nötron; lepton olan elektrondur.
- [Salınım](https://tr.wikipedia.org/wiki/Sal%C4%B1n%C4%B1m) — Salınım, merkezi bir değere (çoğunlukla bir denge noktasına) ilişkin veya iki veya daha fazla farklı durum arasındaki bazı ölçümlerin genellikle zamanla tekrarlayan veya periyodik değişimidir.
- [RWTH Aachen](https://tr.wikipedia.org/wiki/RWTH_Aachen) — RWTH Aachen Üniversitesi (Almanca: RWTH Aachen veya Rheinisch-Westfälische Technische Hochschule Aachen), Almanya'nın Kuzey Ren-Vestfalya eyaletinin Aachen kentinde bulunan bir üniversitedir.
- [Radyoterapi](https://tr.wikipedia.org/wiki/Radyoterapi) — Radyoterapi, iyonlaştırıcı ışın kullanarak kanser hastalığının tedavisidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Do%C4%9Frusal_par%C3%A7ac%C4%B1k_h%C4%B1zland%C4%B1r%C4%B1c%C4%B1) · CC BY-SA 4.0 — Görsel: jjron · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Aust.-Synchrotron,-Linac,-14.06.2007.jpg)*

---

## 3. Brakiterapi

![Brakiterapi](../../assets/lessons/brachytherapy.webp)

Brakiterapi, radyoterapinin bir tipi olup; radyoaktif kaynak, tedavi gerektiren bölgenin içine ya da yanına yerleştirilir. Brakiterapi kelimesi; "kısa" anlamına gelen, Yunancadaki "brachy" kelimesinden türetilmiştir.

Brakiterapi sıklıkla; lokalize prostat kanseri, serviks kanseri, baş ve boyun kanserlerini tedavi etmek amacıyla kullanılır.

**Komşu kavramlar:**

- [Radyoterapi](https://tr.wikipedia.org/wiki/Radyoterapi) — Radyoterapi, iyonlaştırıcı ışın kullanarak kanser hastalığının tedavisidir.
- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [Prostat kanseri](https://tr.wikipedia.org/wiki/Prostat_kanseri) — Prostat kanseri eril üreme sisteminde yer alan bir bez olan prostatta gelişen bir kanserdir.
- [Serviks kanseri](https://tr.wikipedia.org/wiki/Serviks_kanseri) — Serviks kanseri, servikal kanser ya da rahim ağzı kanseri, rahim ağzının (servikal alanın) malign (kötücül) kanseridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Brakiterapi) · CC BY-SA 4.0 — Görsel: James Heilman, MD · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brachytherapybeads.png)*

---

## 4. Medikal fizik

![Medikal fizik](../../assets/lessons/medical_physics.webp)

Medikal fizik ya da tıbbi fizik, genellikle fizik konu, teori ve yöntemlerinin, sağlık ve ilaç endüstrisinde kullanılmasına dayanır. Hastanelerde çalışan fizikçilere medikal fizikçi denmektedir. Medikal fizikçiler genellikle özel sağlık görevlerinde doktorların yeterli bilgisinin olmadığı, radyoloji, nükleer medikal, radyasyon onkolojisi alanlarında çalışırlar. Bu alanlarda doktor fizikçi ilişkisi esastır. Medikal fizikçilerin diğer çalıştıkları alan ise psikolojidir ve psikiyatri alanıdır. Bu alanda hastaların psikolojik verilerinin toplanması ve analizinin yapılmasından sorumludur. Birçok ülkede medikal fizikçiler sağlık sektöründe etkin bir rol oynamaktadırlar. Örneğin, Finlandiya'da nörolojik bilimlerde ve Hollanda'da odyoloji alanında bile çalışmaktadırlar.

Üniversitelerde medikal fizik iki ana başlık altında incelenmektedir. Bunlar hastanede çalışabilecek genel anlamda hastane ekipmanlarında uzman fizikçiler ve araştırmada bulunarak pratikte uygulanacak sistemleri hastaneler için geliştirmeye çalışan medikal fizikçiler olmak üzere ayrılır. Araştırmada çalışan fizikçiler genel olarak organik moleküller, mikroskopi nanomedikal tekniklerini kullanarak araştırmalarına devam etmektedirler.

### 🔎 Medikal fizikçilerin görevleri

Bu başlık altında medikal fizik alanının görev sorumlulukları ve bu sorumlulukların açıklamalarını takip edeceksiniz. Medikal fizikçilerin görevleri şu şekilde özetlenebilir: Medikal fizikçiler sağlık hizmetlerinin kalitesini artırmak, güvenliğinin ve etkisini artırmakla görevlilerdir. Doktorlardan farklı olarak hastaya hizmet edecek aletlerin gelişimi ve o aletlerin kullanımı doktorlarla işbirliği yaparak geliştirmektir. Ayrıca asıl görevlerinden bir tanesi de güvenliktir, doğrudan insan sağlığına zarar verebilecek x ışınları, elektromanyetik alan, lazer ışığı ve radyoloji ekipmanlarını hastalara en az zarar verecek iyileştirici sistemlerde kullanmaktır. Ayrıca bu tür sistemlerle çalışan ekipmanların uzun vadede ne gibi zararlar verebileceğinin araştırmasını yapmak ve bu araştırmaları yaparken doğrudan hasta verilerini kullanarak aletlerin insan sağlığına olan etkisin ortaya koymaktır.

### 🔎 Medikal Biyofizik ve Biyomedikal fizik

Bazı fizik bölümleri ya da bu bölümlere bağlı programlar medikal biyofizik ve biyomedikal fizik başlığı altında ikiye bölünmüşlerdir. Genel olarak bu iki program biyoloji ve fizik alanını ortak çatı altında birleştirmiştir. Bu tür bölümler lisans öğrencilerini medikal fizik, biyofizik ve tıp alanlarında yetiştirmektedirler.

**Maddenin ana başlıkları:** Medikal fizikçilerin görevleri · Medikal Biyofizik ve Biyomedikal fizik · Özel Alanlar · Eğitim · Kurumlar

**Komşu kavramlar:**

- [Fizik](https://tr.wikipedia.org/wiki/Fizik) — Fizik; maddeyi, maddenin uzayzaman içinde hareketini, enerji ve kuvvetleri inceleyen doğa bilimi.
- [Sağlık](https://tr.wikipedia.org/wiki/Sa%C4%9Fl%C4%B1k) — Yaygın kullanımda ve tıpta sağlık, Dünya Sağlık Örgütüne göre, "yalnızca hastalık ve sakatlığın olmaması değil, fiziksel, zihinsel ve sosyal açıdan tam bir iyilik halidir". Zaman içinde farklı amaçlar için çeşitli…
- [İlaç endüstrisi](https://tr.wikipedia.org/wiki/%C4%B0la%C3%A7_end%C3%BCstrisi) — İlaç endüstrisi, hastalıkları iyileştirmek, önlemek veya semptomları hafifletmek amacıyla hastalara uygulanacak ilaç olarak kullanılmak üzere farmasötik ilaçları keşfeden, geliştiren, üreten ve pazarlayan bir tıp…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Medikal_fizik) · CC BY-SA 4.0 — Görsel: Nightryder84 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2015_Medical_Physicist_salaries_in_US_(Persian).jpg)*

---

## 📝 Çalışma Soruları

1. **Radyoterapi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Radyoterapi** maddesinin «Uygulama» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Radyoterapi** ile **Kanser** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Doğrusal parçacık hızlandırıcı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Doğrusal parçacık hızlandırıcı** ile **Parçacık hızlandırıcı** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Brakiterapi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Brakiterapi** ile **Radyoterapi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Medikal fizik** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Medikal fizik** maddesinin «Medikal fizikçilerin görevleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Medikal fizik** ile **Fizik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Radyoterapi**, **Doğrusal parçacık hızlandırıcı**, **Brakiterapi**, **Medikal fizik** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Radyoterapi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Radyoterapi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Radyoterapi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Radyoterapi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Radyoterapi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Radyoterapi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Radyoterapi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
