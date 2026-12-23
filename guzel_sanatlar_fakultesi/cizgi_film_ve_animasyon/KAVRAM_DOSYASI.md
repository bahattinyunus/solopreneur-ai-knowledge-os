[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Çizgi Film ve Animasyon — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Animasyon** | Animation | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 105.435 |
| 2 | **Hikâye çizimi** | Storyboard | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 5.818 |
| 3 | **Stop motion** | Stop motion | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Zoetrop** | Zoetrope | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Çizgi Film ve Animasyon"])
    B --> K1["Animasyon"]
    K1 -.-> K1_1("Resim")
    K1 -.-> K1_2("Animatör")
    B --> K2["Hikâye çizimi"]
    K2 -.-> K2_1("Çizim")
    K2 -.-> K2_2("Animasyon")
    B --> K3["Stop motion"]
    K3 -.-> K3_1("3 boyutlu")
    K3 -.-> K3_2("Animasyon")
    B --> K4["Zoetrop"]
    K4 -.-> K4_1("Resim")
    K4 -.-> K4_2("Yunanca")
```

---

## 1. Animasyon

![Animasyon](../../assets/lessons/animation.webp)

Animasyon, birden çok resmin arka arkaya hızlı bir şekilde gösterilmesiyle elde edilen hareketli görüntüdür. İlk animasyonlar birkaç kâğıda istenen resimlerin çizilmesi, kâğıtların hızlıca geçirilmesi veya bir çemberin içine konup döndürülmesi ile yapılıyordu. Animasyon yapan kişilere animatör denir.

Geleneksel animasyonda görüntüler, fotoğraflanacak ve filmde sergilenecek şeffaf selüloit levhalar üzerine elle çizilir veya boyanır. Günümüzde çoğu animasyon, bilgisayar üretimli imgeleme (CGI) ile yapılır. Bilgisayar animasyonu çok detaylı 3B animasyon ve 2B bilgisayar animasyonuna ayrılır. Bunlar stilistik nedenlerle, düşük bant genişliği veya daha hızlı gerçek zamanlı bilgisayar grafikleri için kullanılabilir. Diğer yaygın animasyon yöntemleri, kuklalar veya kil animasyonu gibi iki ve üç boyutlu nesnelere bir stop motion tekniği uygular.

Günümüzde bilgisayar teknolojisi hem vektör hem de piksel tabanlı animasyonlar yapılmasına olanak sağlamaktadır. 2D animasyon tekniğinde saniyede 12 kare çizilir. Kısıtlı (limited) animasyon tekniğinde ise daha az kare çizilir. Bir animasyon filminin hazırlık sürecinde, klasik film yapım süreçlerine ek olarak karakter tasarımları, storyboard, pilot ses kayıtları ve en son layout yapılmaktadır. Profesyonel hedefleri olan bir animasyon filmine bu aşamalar tamamlanmadan başlanamaz. Animasyon film yapımı teknolojinin gelişmesine birebir bağımlıdır. Gelişen teknoloji, bilgisayarlarda daha az zamanda daha kaliteli içerik oluşturmayı mümkün kılmaktadır. Animasyon filmleri 3D, 2D, stop motion, cut-out (kâğıt kuklalar) gibi sık kullanılan tekniklere kategorize edilebilir.

### 🔎 Teknikler

3D animasyon, bilgisayar teknolojisi kullanılarak, özel yazılımlar ile 3 boyutlu vektörler kullanılarak oluşturulan görüntülerdir. Bu işlemleri yapan kişilere genel olarak animatör denmektedir. Süreç içerisinde, animatör ilk olarak 3 boyutlu vektörel çizgiler kullanarak bir 3 boyutlu model oluşturur. Bu işlem bir heykeltıraşın heykel yapmasına benzemektedir ve modelleme olarak adlandırılmaktadır. Daha sonra bu modele renk bilgisi işlenir ki buna dokulandırma denmektedir. Bir sonraki aşama hareketlendirilecek olan nesneye düzenek kurulmasıdır. Canlılarla ilgili 3D animasyonların yapımında genel olarak bu aşamada sanal bir iskelet sistemi oluşturulur. Bu yapı vektörlerin animatörün istediği biçimde yeniden konumlandırılmasını sağlamaktadır. Bu sayede sanal 3 boyutlu nesnelere hareket verilir.

**Maddenin ana başlıkları:** Teknikler · Animasyon türleri

**Komşu kavramlar:**

- [Resim](https://tr.wikipedia.org/wiki/Resim) — Resim, herhangi bir yüzey üzerine çizgi ve renklerle yapılan, günümüzde kavramsal bir boyutta ele alınması açısından hemen her tür malzemenin kullanılabildiği bir anlatım tekniğidir.
- [Animatör](https://tr.wikipedia.org/wiki/Animat%C3%B6r) — Animatör, canlandırıcı ya da canlandırmacı, hızlı şekilde gösterildiğinde animasyon olarak bilinen bir devinim yanılsaması oluşturan görseller yaratan sanatçıdır.
- [Geleneksel animasyon](https://tr.wikipedia.org/wiki/Geleneksel_animasyon) — Geleneksel animasyon veya cel animasyon, her karenin elle çizildiği bir animasyon tekniğidir.
- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Bilgisayar üretimli imgeleme](https://tr.wikipedia.org/wiki/Bilgisayar_%C3%BCretimli_imgeleme) — Bilgisayar üretimli imgeleme, kısaca CGI (İngilizce: Computer-generated imagery), görsel oluşturmayı sağlayan bir bilgisayar grafikleri uygulaması.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Animasyon) · CC BY-SA 4.0 — Görsel: Stansberry from Cali · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:World_of_Color_overview.jpg)*

---

## 2. Hikâye çizimi

![Hikâye çizimi](../../assets/lessons/storyboard.webp)

Hikâye çizimi, bir grafik çizim türüdür. Bir illüstrasyon, animasyon, hareketli grafik, resimlerden veya görüntülerden oluşur. Karikatür öykü, film, sinema, roman, tiyatro, etkileşimli medyada uygulanır. Bugün bilinen şekliyle hikâye oluşturma süreci, 1930'ların başlarında Walt Disney Animation Studios'ta geliştirildi. Daha sonra diğer animasyon stüdyolarında benzer işlemler uygulandı. En bilinen örneklerinden biri Japon çizgi romanları olan Manga'dır. Hikâye çizimi hareketli grafik kullanılarak genellikle kitap veya dergilerde basılmaktadır. Günümüzde birçok hikâye çizimi çizgi film ve sinemaya aktarılmaktadır.

**Komşu kavramlar:**

- [Çizim](https://tr.wikipedia.org/wiki/%C3%87izim) — Çizim ya da desen, pek çok farklı araçla çeşitli yüzeylerin üstüne yapılan iki boyutlu biçimlemeleri içeren görsel sanattır.
- [Animasyon](https://tr.wikipedia.org/wiki/Animasyon) — Animasyon, birden çok resmin arka arkaya hızlı bir şekilde gösterilmesiyle elde edilen hareketli görüntüdür.
- [Karikatür öykü](https://tr.wikipedia.org/wiki/Karikat%C3%BCr_%C3%B6yk%C3%BC) — Karikatür öykü bir dergi türüdür. Bireysel sahneleri temsil eden sıralı, yan yana oluşan paneller şeklinde çizgi roman sanatından oluşur.
- [Film](https://tr.wikipedia.org/wiki/Film) — Film, hareketli resimlerin seri şekilde gösterilmesi ile ortaya çıkan bir yapıttır.
- [Sinema](https://tr.wikipedia.org/wiki/Sinema) — Sinema veya Sinema sanatı, kamera aracılığı ile elde edilmiş görüntülerin bir ışık aracılığı ile beyaz renkte bir perdeye yansıtılarak film adı verilen sesli veya sessiz hareketli videolar elde edilmesi işidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hik%C3%A2ye_%C3%A7izimi) · CC BY-SA 4.0 — Görsel: https://www.flickr.com/photos/tmray02/ · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Storyboard_for_The_Radio_Adventures_of_Dr._Floyd.jpg)*

---

## 3. Stop motion

![Stop motion](../../assets/lessons/stop_motion.webp)

Stop motion veya Duraklı çekim, durağan 3 boyutlu objeleri hareket edermiş gibi gösteren bir animasyon türüdür. Kuklalar veya oyun hamuru ile yapılmış modeller kullanılır. Stop motion tekniği; kamerayı objeye karşı ayarlayıp tek kare çekip sonra objeyi biraz hareket ettirip yeni bir kare çekmek ve bunu tekrarlayarak animasyonu tamamlamaktır. Çekilen tek kare resimleri ardı ardına dizip (her saniye için 15-24 kare) oynatılması ile hareket elde edilir. Sahneler montajlanarak film tamamlanır. Bu işlemlerin çoğu çizgi film tekniği ile aynıdır.

Tim Burton ve Will Vinton gibi yönetmenler bu tekniği kullanmışlardır.

### 🔎 Tarihçe

1800'lü yılların başlangıcından sonlarına kadar geçen zaman diliminde sinemanın bulunuşuyla birlikte çizgi film ve stop motion teknikleri kullanılarak film yapma çalışmaları da ortaya çıkmaya başlamıştır. Model animasyonu veya 3 boyutlu animasyon olarak da anılan stop motion, Amerika'da ortaya çıkıp gelişen çizgi filmin aksine, gölge oyunları ve kukla geleneğine sahip Orta ve Güney Avrupa'da daha fazla kullanılmış ve geliştirilmiştir. Uzak Doğuda, özellikle Japonya'da çok kullanılmaktadır.

**Maddenin ana başlıkları:** Tarihçe · Stop motion filmler · Stop motion dizileri

**Komşu kavramlar:**

- [3 boyutlu](https://tr.wikipedia.org/wiki/3_boyutlu) — Üç boyutlu uzay (3D); en, boy ve derinlik algılarının hepsinin birden var olduğu ortam.
- [Animasyon](https://tr.wikipedia.org/wiki/Animasyon) — Animasyon, birden çok resmin arka arkaya hızlı bir şekilde gösterilmesiyle elde edilen hareketli görüntüdür.
- [Kukla](https://tr.wikipedia.org/wiki/Kukla) — Kukla, tek aktörlü, üç boyutlu, taklit ve söze, karşılıklı konuşmaya dayalı geleneksel seyirlik oyunu.
- [Oyun hamuru](https://tr.wikipedia.org/wiki/Oyun_hamuru) — Oyun hamuru (italyanca. plastilina, yunanca. πλαστός — sıva kalıplama) kil modelleme türüdür.
- [Film](https://tr.wikipedia.org/wiki/Film) — Film, hareketli resimlerin seri şekilde gösterilmesi ile ortaya çıkan bir yapıttır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Stop_motion) · CC BY-SA 4.0 — Görsel: User Janke on en.wikipedia · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Claychick.jpg)*

---

## 4. Zoetrop

![Zoetrop](../../assets/lessons/zoetrope.webp)

Zoetrop, durağan resimleri deviniyormuş gibi gösteren bir aygıttır. Zoetrop terimi Yunanca ζωή (canlı, etkin) ve τροπή (dönüş) sözcüklerinin birleşiminden meydana gelmektedir.

Yanlarında küçük delikler bulunan bir silindirden oluşur. İç kısmı resimlerle kaplı olan bu silindir döndürüldüğünde hareketli bir görüntü meydana gelir.

**Komşu kavramlar:**

- [Resim](https://tr.wikipedia.org/wiki/Resim) — Resim, herhangi bir yüzey üzerine çizgi ve renklerle yapılan, günümüzde kavramsal bir boyutta ele alınması açısından hemen her tür malzemenin kullanılabildiği bir anlatım tekniğidir.
- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [Silindir](https://tr.wikipedia.org/wiki/Silindir) — Silindir veya üstüvane (Antik Yunanca κύλινδρος, kúlindros); eğimli yüzeye sahip, üç boyutlu bir cisimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Zoetrop) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zoetrope.jpg)*

---

## 📝 Çalışma Soruları

1. **Animasyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Animasyon** maddesinin «Teknikler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Animasyon** ile **Resim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Hikâye çizimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Hikâye çizimi** ile **Çizim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Stop motion** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Stop motion** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Stop motion** ile **3 boyutlu** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Zoetrop** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Zoetrop** ile **Resim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Animasyon**, **Hikâye çizimi**, **Stop motion**, **Zoetrop** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Çizgi Film ve Animasyon Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Çizgi Film ve Animasyon: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çizgi Film ve Animasyon: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Çizgi Film ve Animasyon: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Çizgi Film ve Animasyon: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Çizgi Film ve Animasyon: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Çizgi Film ve Animasyon: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
