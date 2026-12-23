[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 AWS Certified Architect — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bulut bilişim** | Cloud computing | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 599.615 |
| 2 | **Amazon Web Services** | Amazon Web Services | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Veri merkezi** | Data center | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 39.809 |
| 4 | **Yük dengeleme** | Load balancing (computing) | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["AWS Certified Architect"])
    B --> K1["Bulut bilişim"]
    K1 -.-> K1_1("Bilişim")
    K1 -.-> K1_2("İngilizce")
    B --> K2["Amazon Web Services"]
    K2 -.-> K2_1("Bulut bilişim")
    K2 -.-> K2_2("Yan kuruluş")
    B --> K3["Veri merkezi"]
    K3 -.-> K3_1("Veri")
    K3 -.-> K3_2("İngilizce")
    B --> K4["Yük dengeleme"]
    K4 -.-> K4_1("DNS")
```

---

## 1. Bulut bilişim

![Bulut bilişim](../../assets/lessons/cloud_computing.webp)

Bulut bilişim (İngilizce: cloud computing), bilgisayarlar ve diğer cihazlar için, istendiği zaman kullanılabilen ve kullanıcılar arasında paylaşılan bilgisayar kaynakları sağlayan, internet tabanlı bilişim hizmetlerinin genel adıdır. Bulut bilişim bu yönüyle bir ürün değil, hizmettir; temel kaynaktaki yazılım ve bilgilerin paylaşımı sağlanarak, mevcut bilişim hizmetinin; bilgisayarlar ve diğer aygıtlardan elektrik dağıtıcılarına benzer bir biçimde bilişim ağı (tipik olarak İnternet'ten) üzerinden kullanılmasıdır.

Bulut sözcüğü dosyaların sağlandığı konumu işaret etmektedir. Klasik bir algı olarak işlemleme ve saklama konumlarının aynı aygıtta bulunması durumu klişeleşmiştir. Ancak saklama boyutu bulutlara yani saklama ve altyapı hizmeti barındıran hizmetlere doğru kaymaktadır. Bu gidişin ilk öncü uygulamaları, İnternet sağlayıcıları tarafından, yedekleme amacıyla sunulan bulutlardır. Örneğin, Türkiye'de hizmet veren bir İnternet sağlayıcısı olan TTNET; TTNET Bulutu adlı hizmetle Türkiye piyasasına girmiştir. Google gibi uluslararası bilişim şirketleri ise; Google Drive gibi çevrimiçi bilgi işleme özelliği sunan uygulamalar geliştirmiştir. Ayrıca; Microsoft ve Intel gibi büyük teknoloji firmaları da; bu teknolojiyi bilişim tüketicisine sunmuştur.

Bilgisayar kuramcıları tarafından İnternet'in geleceğinin bulut bilişimden geçtiği iddia edilmektedir. Buna göre gelecekte, bilgisayar hard disklerinin yerine çevrimiçi bulutların kullanılacağı ön görüsü hakimdir. Bu bilişim aygıtlarında herhangi bir altyapı hazırlamadan, tamamen çevrimiçi ağ vasıtasıyla işlevsel uygulamalara ulaşmak anlamına gelmektedir.

### 🔎 Genel değerlendirme

Bulut bilişim, kullanıcıların yerel konumlarında; herhangi bir işlem, yazılım, veri erişimi veya servis altyapısı gerekmeksizin; alınacak hizmetin sağlanabilmesini konu alan bilişim servisidir. Bu hizmetin kullanım kuramlaması elektrik dağıtıcılarıyla paralellik göstermekte, böylece kullanıcılar diledikleri hizmetten kendi aygıtlarında herhangi bir altyapı oluşturmadan yararlanabilmektedir.

Bu kuram bilişim teknolojilerindeki sürekli bir gerekliliğin yerini doldurmuştur. Bilişim ürünlerinin yazılım boyutlarındaki artışlar dikkate alınırsa: yeni altyapı ve yeni personel eğitimleri gibi faktörlerin ortadan kalkmasını sağlayan bu sistem, abonelik veya birim başı ödeme mantığıyla; İnternette gerçek zamanlı işlem yapabilme yeteneğinin sınırlarını genişletmiştir.

### 🔎 Tarihçe

Türkçe “bulut bilişim” olarak kullanılan “cloud computing” teriminin kaynağı tam olarak belli değildir, fakat bilişim ve iletişim sistemlerinin diyagramlarındaki ağları belirtmek için kullanılan bulutvari çizimlerden türetilmiş gibi gözükmektedir. Bulut sembolü 1994 yılına gelene kadar İnternet'i sembolize etmekteydi.

Bulut sözcüğü İnternet için kullanılan bir metafor idi, telefon şemalarında bir ağı belirtmekte olan bulutvari şeklin standartlaşmış kullanımını esas almıştı ve sonraları bilgisayar ağ diyagramlarında İnternet'e ait temel altyapının bir gösterimi olarak kullanıldı.

1990'larda önceden noktadan noktaya özel veri devreleri sağlayan telekomünikasyon şirketleri, artık daha iyi hizmet kalitesine ve daha az masrafa sahip olan Sanal Özel Ağ hizmetlerini sağlamaya başladılar.

**Maddenin ana başlıkları:** Genel değerlendirme · Tarihçe · Benzer sistemler ve kavramlar · Özellikler · Hizmet modelleri · Bulut istemcileri · Yerleştirme modelleri · Mimari

**Komşu kavramlar:**

- [Bilişim](https://tr.wikipedia.org/wiki/Bili%C5%9Fim) — Bilişim, bilişim bilimi ya da bilgisayar bilimi, bilgi ve hesaplamanın kuramsal temellerini ve bunların bilgisayar sistemlerinde uygulanabilmeleri sağlayan pratik teknikleri araştıran bir yapısal bilim dalıdır.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [İnternet](https://tr.wikipedia.org/wiki/%C4%B0nternet) — İnternet, bilgisayar sistemlerini birbirine bağlayan elektronik iletişim ağıdır.
- [Türkiye](https://tr.wikipedia.org/wiki/T%C3%BCrkiye) — Türkiye, resmî adıyla Türkiye Cumhuriyeti, topraklarının büyük bölümü Batı Asya'da Anadolu'da, diğer bir bölümü ise Güneydoğu Avrupa'nın uzantısı Doğu Trakya'da olan kıtalararası bir ülkedir.
- [TTNET](https://tr.wikipedia.org/wiki/TTNET) — TTNET, Türkiye'de internet sağlayıcısı iletişim ve teknoloji şirketi olarak 26 Nisan 2006 tarihinde Türk Telekom Grubunun bir üyesi olarak kurulmuştur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bulut_bili%C5%9Fim) · CC BY-SA 4.0 — Görsel: Sam Johnston · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cloud_computing.svg)*

---

## 2. Amazon Web Services

![Amazon Web Services](../../assets/lessons/amazon_web_services.webp)

Amazon Web Services (AWS), Amazon'un isteğe bağlı bulut bilişim platformları ve uygulama programlama arayüzleri sağlayan bir yan kuruluşudur. Temmuz 2002 tarihinde kurulmuş olup kullandıkça öde esasına göre kişilere, şirketlere ve hükûmetlere bulut bilişim web hizmetleri, çeşitli temel soyut teknik altyapı ve dağıtılmış bilgi işlem yapı taşları ve araçları sağlamaktadır. AWS'nin sanal bilgisayar sürümü, donanım merkezi işlem birimleri ve işleme için grafik işleme birimleri dahil olmak üzere gerçek bir bilgisayarın özniteliklerinin çoğunu taklit etmektedir.

AWS teknolojisi, dünya genelindeki sunucu çiftliklerinde uygulanır ve Amazon yan kuruluşu tarafından sürdürülür. Ücretler, abone tarafından seçilen kullanım, donanım, işletim sistemi, yazılım veya ağ özellikleri, gerekli kullanılabilirlik, yedeklilik, güvenlik ve hizmet seçeneklerinin bir kombinasyonuna dayanır. Aboneler tek bir sanal AWS bilgisayarı, özel bir fiziksel bilgisayar veya her ikisinin kümeleri için ödeme yapabilir. Abonelik sözleşmesinin bir parçası olarak Amazon, abonelerin sistemleri için güvenlik sağlar. AWS, 9'u Kuzey Amerika'daki dahil olmak üzere 38 küresel coğrafi bölgede 120 erişebilir alanı bulunmaktadır.

Amazon, AWS'yi abonelere gerçek bir fiziksel sunucu grubu oluşturmaktan daha hızlı ve daha ucuz bir şekilde büyük ölçekli bilgi işlem kapasitesi elde etmenin bir yolu olarak pazarlamaktadır. Tüm hizmetler kullanıma göre faturalandırılır, ancak her hizmet kullanımı çeşitli şekillerde ölçer. Synergy Group'a göre, 2025 yılının 2. çeyreği itibarıyla AWS tüm bulutların (IaaS, PaaS) %30'una sahipken, diğer iki rakibi olan Microsoft Azure, Google Cloud ve sırasıyla %20 ve %13'üne sahiptir.

**Komşu kavramlar:**

- [Bulut bilişim](https://tr.wikipedia.org/wiki/Bulut_bili%C5%9Fim) — Bulut bilişim (İngilizce: cloud computing), bilgisayarlar ve diğer cihazlar için, istendiği zaman kullanılabilen ve kullanıcılar arasında paylaşılan bilgisayar kaynakları sağlayan, internet tabanlı bilişim…
- [Yan kuruluş](https://tr.wikipedia.org/wiki/Yan_kurulu%C5%9F) — Alt şirket, başka bir şirkete ait veya bu şirket tarafından yönetilen bir şirket veya kuruluştur.
- [Kuzey Amerika](https://tr.wikipedia.org/wiki/Kuzey_Amerika) — Kuzey Amerika, kuzey yarım kürede bulunan, kuzeyde Arktik Okyanusu, doğuda Atlas Okyanusu, güneyde Karayip Denizi ve kuzeybatıda Büyük Okyanus ile çevrili olan kıtadır.
- [Microsoft Azure](https://tr.wikipedia.org/wiki/Microsoft_Azure) — Microsoft Azure (daha önce bilinen adıyla Windows Azure) hem açık çevre ortamlarından hem de İnternet'ten (kendisi açık çevre için hazır hâle getirilmeyen platform olsa da) tüketilebilen çok çeşitli İnternet hizmetini…
- [Google Cloud](https://tr.wikipedia.org/wiki/Google_Cloud) — Google Cloud, Google firmasının Google arama motoru ve Youtube gibi sitelerin de kullandığı sunucu altyapı hizmetlerini son kullanıcıya sunduğu bir bulut bilgi platformudur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Amazon_Web_Services) · CC BY-SA 4.0 — Görsel: Amazon.com, Inc. and Koto · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Amazon_Web_Services_2025.svg)*

---

## 3. Veri merkezi

![Veri merkezi](../../assets/lessons/data_center.webp)

Veri merkezi (İngilizce: data center), bilgisayar sistemleri ile telekomünikasyon ve veri ambarı sistemleri gibi ek sistemleri barındıran bir tesistir. Sunucu odası veya sistem odası olarak da adlandırılan bu tesisler işletmelere ait sunucu ve veri ambarlarının bulunduğu alanlardır. Veri merkezleri genel olarak iki kategoriye ayrılır:özel veri merkezleri ve İnternet veri merkezleri. Özel veri merkezleri sadece bir kuruluş tarafından kendi hizmetlerinde kullanılır. İnternet veri merkezleri ise üçüncü şahıslara hizmet verir.

Veri merkezlerinde işlenen ve saklanan verinin önem derecesine göre elektrik, mekanik, güvenlik sistemleri değişmektedir. Genel olarak düşünüldüğünde veri merkezleri; yedek güç kaynakları, yedek veri iletişim bağlantıları, merkez içerisinde bulunan sistemlerin soğutulması için kullanılan iklimlendirme sistemleri, yangın söndürme sistemleri ve dış ortamdan gelebilecek tehlikelere karşı verinin güvenlik derecesine göre güvenlik sistemlerini bulundururlar.

### 🔎 Tarihçe

Veri merkezinin geçmişi bilgisayar endüstrisinin ilk çağlarındaki büyük bilgisayar odalarına dayanmaktadır. Veri Merkezleri gibi ilk bilgisayar sistemlerinin işletimi ve bakımı oldukça zordu ve çalışması için özel bir ortam gerekiyordu. İlk bilgisayarlar birçok ekipmanın çok sayıda kablo ile birbirine bağlanması ile oluşmuştu. Çok sayıda ekipmanın birbirine bağlanması çeşitli prosedür ve yöntemleri mecbur kıldı. Örneğin veri merkezlerinde de kullanılan ekipmanların monte edildiği standart raflar, yükseltilmiş zemin, kablo tavaları ilk bilgisayar sistemlerinde de kullanılıyordu. Tek bir ana bilgisayar çok büyük miktarda güce gereksinim duyardı ve aşırı ısınmaması için soğutulması gerekirdi. Güvenlik çok önemliydi çünkü oldukça pahalı olan bu bilgisayarlar askeri amaçlı kullanılmaktaydı.

### 🔎 Veri Merkezi için Gereklilikler

Akredite olmuş profesyonel kuruluşlardan bir tanesi olan Telecommunucations Industry Association18 Ekim 2012 tarihinde Wayback Machine sitesinde arşivlendi. yayınladığı standartlar ile veri merkezi tasarımı için gereklilikleri belirlemiştir.

Veri merkezleri; kritik bilgi işleme kaynaklarının kontrol altında tutulan bir ortamda yönetmeyi sağlar. Günümüzün iş dünyasında süreklilik, yerel veritabanlarını merkezi veritabanında birleştirme ve kaynakların merkezi yönetimi büyük önem taşımaktadır. Bu özellikleri haiz veri merkezleri, günümüz iş dünyası için vazgeçilmez bir ihtiyaçtır.

Telecommunucations Industry Association yayınladığı TIA-942 Telecommunications Infrastructure Standard for Data Centers16 Mayıs 2012 tarihinde Wayback Machine sitesinde arşivlendi., veri merkezlerinin telekomünikasyon altyapısı ve sunucu odaları için minumum gereksinimleri belirlemiştir.

**Maddenin ana başlıkları:** Tarihçe · Veri Merkezi için Gereklilikler · Ağ Bağımsız Veri Merkezleri · Veri Merkezi Kullanılabilirlik Seviyeleri · Tasarımda Değerlendirilmesi Gereken Konular · Enerji Kullanımı · Ağ Altyapısı · Veri Merkezi Altyapı Yönetimi

**Komşu kavramlar:**

- [Veri](https://tr.wikipedia.org/wiki/Veri) — Veri (İng. ve Lat. datum; ç. data), ham (işlenmemiş) gerçek enformasyon parçacığına verilen addır.
- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Telekomünikasyon](https://tr.wikipedia.org/wiki/Telekom%C3%BCnikasyon) — Telekomünikasyon, birden fazla kişinin teknolojiyi kullanarak bilgi alışverişinde bulunmasına denir.
- [Veri ambarı](https://tr.wikipedia.org/wiki/Veri_ambar%C4%B1) — Veri ambarı, ilişkili verilerin sorgulandığı ve analizlerinin yapılabildiği bir depodur.
- [Sunucu odası](https://tr.wikipedia.org/wiki/Sunucu_odas%C4%B1) — Sunucu odası, bilgisayar sunucularının kesintisiz bir şekilde çalışması için ayrılmış ve genellikle klimalı olan bir odadır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Veri_merkezi) · CC BY-SA 4.0 — Görsel: Swilsonmc · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Utah_Data_Center_Panorama_(cropped).jpg)*

---

## 4. Yük dengeleme

![Yük dengeleme](../../assets/lessons/load_balancing_computing.webp)

Yük dengeleme; işi, iki ya da daha fazla bilgisayar, işlemci, sabit disk ya da diğer kaynaklar arasında paylaştırma teknolojisidir. Bu teknolojiyi kullanarak en iyi kaynak kullanımı, en yüksek işlem hacmi, en düşük cevap süresi sağlanabilir; oluşabilecek aşırı yüklemeden (overload) kurtulunabilir.

Tek bileşen kullanmak yerine, yük dengeleme ile birden fazla bileşen kullanımı yedekleme (redundancy) sayesinde güvenilirliği artırabilir.

Yük dengeleme genellikle adanmış bir yazılım ya da donanım aygıtı (DNS, Multilayer switch vb.) kullanılarak sağlanır.

Yük dengeleme genellikle bilgisayar grupları (computer cluster) arasındaki iç iletişimi sağlamak amacıyla kullanılır.

### 🔎 İnternet servisleri

Yük dengelemenin en genel kullanım alanı sunucu çiftliği olarak bilinen, birçok sunucu kullanarak bir tane internet servisi sağlamaktır. Bu internet servisi genellikle popüler web siteleri, yüksek bant genişliğine sahip dosya aktarım iletişim kuralı siteleri, NNTP sunucusu, DNS sunucusu, mali işlemler gibi çalışması kritik uygulamalardır.

Yük dengeleyici genellikle bir yazılımdır. İstemcilerle iletişime geçer ve gelen isteği cevap vermesi için herhangi bir zamanlama algoritması kullanarak seçtiği arka uç sunucusuna iletir. Sanal ip adrese (VIPs) sahiptir. Bu yöntemde istemciler arka uç sunucularla direkt iletişime geçmediği için ağ yapısı ve diğer portlar üzerinde koşan bağımsız servisler üzerine gelebilecek saldırılar engellenir.

**Maddenin ana başlıkları:** İnternet servisleri

**Komşu kavramlar:**

- [DNS](https://tr.wikipedia.org/wiki/DNS) — DNS (İngilizce: Domain Name System, Türkçe: Alan Adı Sistemi), internet uzayını bölümlemeye, bölümleri adlandırmaya ve bölümler arası iletişimi organize etmeye yarayan, bilgisayar, servis, internet veya özel bir ağa…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Y%C3%BCk_dengeleme) · CC BY-SA 4.0 — Görsel: ^demon · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Elasticsearch_Cluster_August_2014.png)*

---

## 📝 Çalışma Soruları

1. **Bulut bilişim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Bulut bilişim** maddesinin «Genel değerlendirme» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Bulut bilişim** ile **Bilişim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Amazon Web Services** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Amazon Web Services** ile **Bulut bilişim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Veri merkezi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Veri merkezi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Veri merkezi** ile **Veri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Yük dengeleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Yük dengeleme** maddesinin «İnternet servisleri» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Yük dengeleme** ile **DNS** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Bulut bilişim**, **Amazon Web Services**, **Veri merkezi**, **Yük dengeleme** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — AWS Bulut Terminolojisi, Well-Architected Dili ve Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — VPC Ağ Mimarisi, IAM Güvenlik Aksiyomları ve Dağıtık Güvenilirlik](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çok Bölgeli Mimari, Veri Katmanları ve Olay-Güdümlü Sistemler](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Terraform/CDK ile Kod Olarak Altyapı, FinOps ve Kaos Mühendisliği](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Çok Bölgeli Bulut Mimarisi, Dağıtık Konsensüs ve Kaos Mühendisliği](04_Arastirma_ve_Bitirme/arastirma_cok_bolgeli_bulut_mimarisi_ve_kaos_muhendisligi.md)
- [Lisansüstü ve Akademik Kariyer — Dağıtık Bulut Sistemleri Literatürü, Konsensüs ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — AWS Sertifikasyon Yol Haritası, Kurumsal Uyum ve Kariyer Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
