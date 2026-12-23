[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Moleküler Biyoloji ve Genetik — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Moleküler biyoloji** | Molecular biology | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 3.432.766 |
| 2 | **Polimeraz zincir reaksiyonu** | Polymerase chain reaction | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 306.426 |
| 3 | **Kromozom** | Chromosome | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 343.283 |
| 4 | **CRISPR** | CRISPR | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 64.788 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Moleküler Biyoloji ve Genetik"])
    B --> K1["Moleküler biyoloji"]
    K1 -.-> K1_1("Biyoloji")
    K1 -.-> K1_2("Ökaryot")
    B --> K2["Polimeraz zincir reaksiyonu"]
    K2 -.-> K2_1("Tepkime")
    K2 -.-> K2_2("DNA")
    B --> K3["Kromozom"]
    K3 -.-> K3_1("Yunanca")
    K3 -.-> K3_2("DNA")
    B --> K4["CRISPR"]
```

---

## 1. Moleküler biyoloji

![Moleküler biyoloji](../../assets/lessons/molecular_biology.webp)

Moleküler biyoloji, canlılardaki olayları moleküler seviyede inceleyen biyoloji dalıdır. Moleküler biyoloji, prokaryotik ve ökaryotik hücre yapılarını ile işlevlerini ve hücreler arasındaki etkileşimi moleküler seviyede laboratuvarda inceleyerek ortaya çıkaran bir bilim dalıdır. Bu bağlamda, canlı sistemlerdeki evrensel makromoleküller olan DNA, RNA ve proteinlerin hedef alınarak incelendiği bir bilim dalı olarak öne çıkmış ve son yıllarda genetik mühendisliği ile geliştirilen pek çok yeni teknikle işlev kazanarak, biyolojinin genetik, biyokimya, mikrobiyoloji, botanik, zooloji, ekoloji, hücre biyolojisi ve biyofizik gibi pek çok anabilim dalında moleküler seviyede ilerleme sağlanmasına neden olmuştur. Biyolojik bilimleri bütünleştirici özelliğe sahiptir. Moleküler biyolojinin bu bağlayıcı özelliği, temel ilgi alanı olarak canlı organizmalarda hayati önemleri olan nükleik asitler, proteinler ve enzimlerin yapılarının tamamen aydınlatılması üzerine odaklanmasından kaynaklanır.

Moleküler biyoloji son yıllarda önem kazanan genetik, biyokimya, hücre biyolojisi ve biyofizik gibi dalların gelişmesiyle ortaya çıktı. Canlı organizmada hayati önemleri oldukça fazla olan nükleik asitler, proteinler ve enzimlerin yapılarının tamamen aydınlatılması moleküler biyolojinin ilgi alanıdır. Bu maksatla X ışınları difraksiyonu ve elektron mikroskobu gibi ileri tekniklerden faydalanılırdı. İnsan ve diğer canlıların genomlari aydınlanmaya başladıktan sonra moleküler biyolojinin genel ilgi alanı canlılardaki proteinleri ve onlarin üstlendikleri görevleri ve birbirleriyle olan etkileşimleri anlamaya yönlenmiştir.

**Komşu kavramlar:**

- [Biyoloji](https://tr.wikipedia.org/wiki/Biyoloji) — Biyoloji ya da dirim bilimi, yaşamın bilimsel olarak incelenmesidir.
- [Ökaryot](https://tr.wikipedia.org/wiki/%C3%96karyot) — Ökaryotlar (Latince: Eukaryota), hücrelerinde bir çekirdek ve genellikle de organeller içeren bir canlılar grubu olup bilimsel sınıflandırmada arkeler ve bakterilerle beraber tüm canlıları kapsayan üç ana gruptan…
- [Yapı](https://tr.wikipedia.org/wiki/Yap%C4%B1) — Yapı, maddi bir nesne veya sistemdeki birbiriyle ilişkili unsurların düzenlenmesi ve organizasyonu veya bu şekilde organize edilmiş nesne veya sistemdir.
- [Makromolekül](https://tr.wikipedia.org/wiki/Makromolek%C3%BCl) — Makromolekül, küçük yapıtaşlarının yani monomerlerin polimerleşmesiyle (kovalent bağ ile bağlanmasıyla) oluşmuş çok büyük moleküler yapılardır.Örneğin amino asitlerin polimerleşmesiyle proteinler; şeker, fosfat asidi…
- [DNA](https://tr.wikipedia.org/wiki/DNA) — Deoksiribonükleik asit veya kısaca DNA, tüm organizmaların ve bazı virüslerin canlılık işlevleri ve biyolojik gelişmeleri için gerekli olan genetik talimatları taşıyan bir nükleik asittir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Molek%C3%BCler_biyoloji) · CC BY-SA 4.0 — Görsel: David S. Goodsell & Keren Lasker · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Caulobacter-polar-microdomain.tif)*

---

## 2. Polimeraz zincir reaksiyonu

![Polimeraz zincir reaksiyonu](../../assets/lessons/polymerase_chain_reaction.webp)

Polimeraz zincirleme tepkimesi (polymerase chain reaction - PCR), DNA içerisinde yer alan, dizisi bilinen iki segment arasındaki özgün bir bölgeyi enzimatik olarak çoğaltmak için uygulanan tepkimelere verilen ortak bir isimdir.

Metot basitçe tüp içerisinde nükleik asitlerin uygun koşullarda çoğaltılması esasına dayanır. Bir çeşit "in vitro klonlama" olarak da tanımlanan PCR; 94 °C-98 °C aralığında gerçekleştirilen denatürasyon, kullanılan başlatıcı diziye bağlı olarak 55 °C-72 °C aralığında gerçekleştirilen tavlama (İng. annealing) ve 72 °C'de gerçekleştirilen sıcaklığa dirençli bir DNA polimeraz olan Taq polimerazın kullanıldığı uzama aşamalarından oluşur ve bu döngülerin belirli sayıda tekrarlanmasına dayanır. Dr. Kary B. Mullis 1980'li yıllarda yaptığı PCR çalışmaları ile 1993 yılında Kimya alanında Nobel Ödülü almıştır.

PCR yaygın olarak tıbbi ve biyolojik araştırma laboratuvarlarında kalıtsal hastalıkların teşhisi, genetik parmak izlerinin tanımlanması, bulaşıcı hastalıkların teşhisi, genlerin klonlanması, babalık testi ve DNA hesaplaması gibi değişik konularda yaygın bir şekilde kullanılmaktadır.

PCR yöntemine dayalı olarak birçok primer olarak adlandırılan başlatıcı DNA dizileri geliştirilmiştir. Bu başlatıcı DNA'lar belli dizilere sahip ve sentetik olarak üretilebilen moleküllerdir. Günümüzde başlatıcı diziler çoğaltılacak olan DNA dizisi için özellikle tasarlanır. PCR'a dayalı ARMS, RAPD, AFLP, SSR ve ISSR gibi çeşitli moleküler teknikler geliştirilmiştir. Bu teknikler birçok bitki ve hayvanda genetik akrabalığın teşhisinde tür içi ve türler arasında kullanılmaktadır.

**Maddenin ana başlıkları:** Aşamalar · Çeşitler

**Komşu kavramlar:**

- [Tepkime](https://tr.wikipedia.org/wiki/Tepkime) — Kimyasal tepkime ya da kimyasal reaksiyon, iki veya daha fazla maddenin birbiri ile etkileşmesi sonucu kendi özelliklerini kaybederek yeni özellikte maddeler oluşturmasıdır.
- [DNA](https://tr.wikipedia.org/wiki/DNA) — Deoksiribonükleik asit veya kısaca DNA, tüm organizmaların ve bazı virüslerin canlılık işlevleri ve biyolojik gelişmeleri için gerekli olan genetik talimatları taşıyan bir nükleik asittir.
- [Enzim](https://tr.wikipedia.org/wiki/Enzim) — Enzimler, kataliz yapan (yani kimyasal tepkimelerin hızını artıran) biyomoleküllerdir.
- [Nükleik asit](https://tr.wikipedia.org/wiki/N%C3%BCkleik_asit) — Nükleik asitler, bütün canlı hücrelerde ve virüslerde bulunan, nükleotid birimlerden oluşmuş polimerlerdir.
- [Denatürasyon](https://tr.wikipedia.org/wiki/Denat%C3%BCrasyon) — Denatürasyon, protein veya nükleik asitlerin doğal yapısında mevcut olan sekonder, tersiyer ve kuaterner yapılarının bazı fiziksel (yüksek sıcaklık, radyasyon) ve kimyasal (kuvvetli asit veya baz, organik çözücüler…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Polimeraz_zincir_reaksiyonu) · CC BY-SA 4.0 — Görsel: explorebiology · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:XBio_illustration_%E2%80%93_Polymerase_Chain_Reaction.png)*

---

## 3. Kromozom

![Kromozom](../../assets/lessons/chromosome.webp)

Kromozom (Yunanca: chromos (renk), soma (vücut)); DNA'nın "histon" proteinleri etrafına sarılmasıyla, yoğunlaşarak oluşturduğu, canlılarda kalıtımı sağlayan genetik birimlerdir. Kromozomlar mikrometre boyutunda olup hücre bölünmesinin metafaz aşamasında ışık mikroskobu ile görüntülenebilmektedirler.

Hücre, bitkisel ya da hayvansal her türlü yaşam biçiminin en küçük birimidir. Her hücre bir sitoplazma ve çekirdekten meydana gelir. (Prokaryot canlılar hariç) Kromozomlar hücre çekirdeği içinde bulunurlar ve ipliksi yapıdadırlar. Kromozomlar, molekül yapıları çok iyi bilinen DNA (deoksiribo nükleik asit) zinciri ile histon denilen protein zincirinden oluşur. DNA zincirleri de özgül proteinleri sentezlemekle görevli gen adı verilen birimlerden oluşur.

**Maddenin ana başlıkları:** Oluşum · İnsan Kromozomları

**Komşu kavramlar:**

- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [DNA](https://tr.wikipedia.org/wiki/DNA) — Deoksiribonükleik asit veya kısaca DNA, tüm organizmaların ve bazı virüslerin canlılık işlevleri ve biyolojik gelişmeleri için gerekli olan genetik talimatları taşıyan bir nükleik asittir.
- [Histon](https://tr.wikipedia.org/wiki/Histon) — Histonlar, çoğunlukla ökaryotik hücrelerde bulunan, küçük molekül ağırlıklı, bazik proteinlerdir.
- [Protein](https://tr.wikipedia.org/wiki/Protein) — Proteinler, bir veya daha fazla uzun amino asit artık zincirini içeren büyük biyomoleküller ve makromolekül'lerdir.
- [Kalıtım](https://tr.wikipedia.org/wiki/Kal%C4%B1t%C4%B1m) — Kalıtım (soyaçekim veya irsiyet olarak da adlandırılır), fenotipik özelliklerin ebeveynlerden yavrulara aktarılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kromozom) · CC BY-SA 4.0 — Görsel: Thomas Shafee · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Chromosome_DNA_Gene_unannotated.svg)*

---

## 4. CRISPR

![CRISPR](../../assets/lessons/crispr.webp)

CRISPR (Clustered Regularly Interspaced Short Palindromic Repeats), DNA dizilimleri kümesidir.

Düzenli aralıklarla bölünmüş palindromik tekrar kümeleri (CRISPR), kısa tekrarı baz dizileri içeren prokaryot DNA segmentleridir. Her tekrarı daha önce maruz kalınan bakteriyofaj veya plazmid kaynaklı kısa "aralayıcı DNA" segmentleri takip etmektedir.

CRISPR, bakterilerin kendilerini virüslerden kaynaklanan saldırılara karşı korumak için kullandıkları bir savunma sistemi olarak işlev görmektedir.

CRISPR gen teknolojisi insan geleceği için önemli olsa da bazı ülkeler karşı çıkmıştır.

CRISPR gen teknolojisi tarım alanında büyük ölçüde katkıda bulunmaktadır.

**Maddenin ana başlıkları:** Tarihçe · Çalışma mekanizması · CRISPR ve evrim · Kullanım alanları · Biyoteknoloji endüstrisine etkileri · Etik, hukuki ve sosyal boyutları · Tartışmalar

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/CRISPR) · CC BY-SA 4.0 — Görsel: Boghog · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:4QYZ.png)*

---

## 📝 Çalışma Soruları

1. **Moleküler biyoloji** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Moleküler biyoloji** ile **Biyoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Polimeraz zincir reaksiyonu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Polimeraz zincir reaksiyonu** maddesinin «Aşamalar» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Polimeraz zincir reaksiyonu** ile **Tepkime** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Kromozom** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Kromozom** maddesinin «Oluşum» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Kromozom** ile **Yunanca** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **CRISPR** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **CRISPR** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Moleküler biyoloji**, **Polimeraz zincir reaksiyonu**, **Kromozom**, **CRISPR** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Moleküler Biyoloji ve Genetik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Moleküler Biyoloji ve Genetik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Moleküler Biyoloji ve Genetik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Moleküler Biyoloji ve Genetik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — CRISPR Baz ve Prime Düzenleme Mimarileri, Epigenetik Yeniden Programlama ve Tek Hücre Multi-Omik Analizi](04_Arastirma_ve_Bitirme/arastirma_crispr_baz_duzenleme_ve_tek_hucre_multiomik.md)
- [Lisansüstü ve Akademik Kariyer — Moleküler Biyoloji ve Genetik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Moleküler Biyoloji ve Genetik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
