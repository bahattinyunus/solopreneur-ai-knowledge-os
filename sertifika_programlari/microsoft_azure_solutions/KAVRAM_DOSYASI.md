[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Microsoft Azure Solutions — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Bulut bilişim** | Cloud computing | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 599.615 |
| 2 | **Sanallaştırma** | Virtualization | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 44.878 |
| 3 | **Sunucu çiftliği** | Server farm | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 3.346 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Microsoft Azure Solutions"])
    B --> K1["Bulut bilişim"]
    K1 -.-> K1_1("Bilişim")
    K1 -.-> K1_2("İngilizce")
    B --> K2["Sanallaştırma"]
    K2 -.-> K2_1("Bilgisayar")
    K2 -.-> K2_2("Sanal makine")
    B --> K3["Sunucu çiftliği"]
    K3 -.-> K3_1("Yönlendirici")
    K3 -.-> K3_2("Veri merkezi")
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

## 2. Sanallaştırma

![Sanallaştırma](../../assets/lessons/virtualization.webp)

Sanallaştırma (İngilizce: Virtualization) bilgisayar kaynaklarının (İngilizce: resource) kullanıcılardan soyutlanması işlemine verilen isimdir. Bunu yapmak için kullanılan metodlar bilgisayar kaynaklarının paylaştırılmasını veya birleştirilmesini sağlar. Sanallaştırmanın ilk hedefi kullanıcıya bir soyutlama tabakası sunarak kullanıcıyı kaynaklardan soyutlamak. Böylece kullanıcı ve kaynaklar arasına bir mantıki katman eklenmiş oluyor. Bir hiper yönetici veya sanal makine monitörü (VMM), sanal makineleri oluşturan ve çalıştıran bilgisayar yazılımı, bellenim veya donanımdır. Bir hipervizörün bir veya daha fazla sanal makineyi çalıştırdığı bir bilgisayara ana makine adı verilir ve her sanal makineye konuk makinesi adı verilir. Hiper yönetici, konuk işletim sistemlerini sanal bir işletim platformuyla sunar ve konuk işletim sistemlerinin yürütülmesini yönetir. Çeşitli işletim sistemlerine sahip birden fazla aygıt, sanallaştırılmış donanım kaynaklarını paylaşabilir. Örneğin; Linux, Windows ve macOS işletim sistemlerinin tümü, tek bir fiziksel x86 makinede çalışabilir. Konuk işletim sistemleri aynı çekirdeğe sahip farklı Linux dağıtımları gibi kullanıcı alanında farklılık gösterebilse de, bu, tüm örneklerin (genellikle kapsayıcılar olarak adlandırılır) tek bir çekirdeği paylaşması gereken işletim sistemi düzeyinde sanallaştırma ile çelişir.

### 🔎 Yazılım bazlı sanallaştırma

Yazılım bazlı sanallaştırma çok çeşitli ve farklı amaçlarla kullanılabilir. Mesela bir işletim sistemini (İS) veya bir kullanıcı yazılımını taklit (simulation) etmek için.

Bu sanallaştırma türünde bir yazılıma kendisine ait bir kapalı bir konteyner ('jail') içinde eksiksiz (sanal) bir çalıştırma ortamı (İngilizce runtime environment) oluşturulur. Bu işlemde ayriyetten bir İşletim Sistemi daha çalıştırılmaz ve bundan dolayı da ev sahibi (host) işletim sistemi haricinde bir işletim sistemi de çalıştırmak mümkün değildir. İşletim sistemi konteynerleri ev sahibi işletim sistemlerinin bir altkümesidirler. Bu yaklaşımın artısı misafir sistemin ev sahibi ile iyi bütünleşmesidir. Eksisi de konteynerlerin kendisidir, yani bu konteynerlerden bir sürücü veya çekirdek modülü yüklemek mümkün değildir.

### 🔎 Anabilgisayar kökenleri

Tam sanallaştırma sağlayan ilk hipervizörler, Ocak 1967'de üretime başlayan ve IBM'in CP/CMS işletim sisteminin ilk versiyonu olan test aracı SIMMON ve IBM'in araştırma sistemi CP-40 idi. CP-40, sanallaştırmaya izin veren önemli bir özellik olan Dynamic Address Translation'ı desteklemek için IBM Cambridge Scientific Center'da değiştirilmiş bir S/360-40 üzerinde çalıştı. Bu süreden önce, bilgisayar donanımı yalnızca birden fazla kullanıcı uygulamasının aynı anda çalışmasına izin verecek kadar sanallaştırılmıştı (bkz. CTSS ve IBM M44/44X). CP-40 ile donanımın denetleyici durumu da sanallaştırılarak birden fazla işletim sisteminin aynı anda ayrı sanal makine bağlamlarında çalışmasına izin verildi.

**Maddenin ana başlıkları:** Yazılım bazlı sanallaştırma · Donanım bazlı sanallaştırma · Anabilgisayar kökenleri · x86 sistemleri · Güvenlik uygulamaları · Dış bağlanlatılar

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Sanal makine](https://tr.wikipedia.org/wiki/Sanal_makine) — Sanal makine, bilgisayar biliminde programları gerçek bir bilgisayar sistemindeki gibi çalıştıran mekanizmaların yazılım uyarlamasıdır.
- [Yazılım](https://tr.wikipedia.org/wiki/Yaz%C4%B1l%C4%B1m) — Yazılım, değişik ve çeşitli görevler yapma amaçlı tasarlanmış elektronik aygıtların birbirleriyle haberleşebilmesini ve uyumunu sağlayarak görevlerini ya da kullanılabilirliklerini geliştirmeye yarayan makine…
- [Bellenim](https://tr.wikipedia.org/wiki/Bellenim) — Donanım yazılımı (İngilizce: firmware), bir elektronik aygıtın donanımını en alt düzeyde denetleyen ve aygıtın kalıcı belleğinde saklanan yazılımdır.
- [Donanım](https://tr.wikipedia.org/wiki/Donan%C4%B1m) — Ağ donanımı: Bilgisayar ağının elemanları arasında iletişim için gerekli aygıtlar.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sanalla%C5%9Ft%C4%B1rma_%28bili%C5%9Fim%29) · CC BY-SA 4.0 — Görsel: Software: The OpenIndiana Project, KDE developers, MATE developers,… · CDDL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:QEMU_6.2_screenshot.png)*

---

## 3. Sunucu çiftliği

![Sunucu çiftliği](../../assets/lessons/server_farm.webp)

Sunucu çiftliği, genellikle tek bir makinenin kapasitesinin çok ötesinde sunucu işlevselliği sağlamak için bir kuruluş tarafından tutulan bir bilgisayar sunucuları koleksiyonudur. Sunucu çiftlikleri genellikle çalıştırmak ve serin tutmak için büyük miktarda güç gerektiren binlerce bilgisayardan oluşur. Optimum performans düzeyinde, bir sunucu çiftliğinin kendisiyle ilişkili çok büyük maliyetlere sahiptir. Sunucu çiftliklerinde genellikle, birincil sunucu arızası durumunda birincil sunucuların işlevini devralabilen yedekleme sunucuları bulunur. Sunucu çiftlikleri genellikle, kümenin farklı bölümleri ile kümenin kullanıcıları arasında iletişimi sağlayan ağ anahtarları veya yönlendiricilerle aynı yerde bulunur. Sunucu çiftlikleri, genellikle bilgisayarları, yönlendiricileri, güç kaynaklarını ve ilgili elektronik cihazları bir sunucu odası veya veri merkezindeki 19 inç raflara monte edilir.

**Komşu kavramlar:**

- [Yönlendirici](https://tr.wikipedia.org/wiki/Y%C3%B6nlendirici) — Yönlendirici (İngilizce: router), aynı ağ iletişim kurallarını kullanan iki bilgisayar ağı arasında veri çerçevelerinin iletimini sağlayan ağ donanımıdır.
- [Veri merkezi](https://tr.wikipedia.org/wiki/Veri_merkezi) — Veri merkezi (İngilizce: data center), bilgisayar sistemleri ile telekomünikasyon ve veri ambarı sistemleri gibi ek sistemleri barındıran bir tesistir.
- [19 inç raf](https://tr.wikipedia.org/wiki/19_in%C3%A7_raf) — 19 inç raf, birden çok elektronik ekipman modülünün montajı için standartlaştırılmış bir çerçeve veya raftır.
- [Ağ anahtarı](https://tr.wikipedia.org/wiki/A%C4%9F_anahtar%C4%B1) — Dağıtıcı (İngilizce: switch), bilgisayarların ve diğer ağ öğelerinin birbirlerine bağlanmasına olanak veren ağ donanımlarından biridir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sunucu_%C3%A7iftli%C4%9Fi) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wikimedia-servers-Sept04.jpg)*

---

## 📝 Çalışma Soruları

1. **Bulut bilişim** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Bulut bilişim** maddesinin «Genel değerlendirme» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Bulut bilişim** ile **Bilişim** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Sanallaştırma** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Sanallaştırma** maddesinin «Yazılım bazlı sanallaştırma» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Sanallaştırma** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Sunucu çiftliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Sunucu çiftliği** ile **Yönlendirici** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Bulut bilişim**, **Sanallaştırma**, **Sunucu çiftliği** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Microsoft Azure Solutions Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Microsoft Azure Solutions: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Microsoft Azure Solutions: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Microsoft Azure Solutions: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Microsoft Azure Solutions: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Microsoft Azure Solutions: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Microsoft Azure Solutions: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
