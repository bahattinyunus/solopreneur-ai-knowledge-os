[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Diyaliz — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Dialysis** | Dialysis (chemistry) | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Hemodiyaliz** | Hemodialysis | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 183.218 |
| 3 | **Kidney** | Kidney | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Diyaliz** | Kidney dialysis | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Diyaliz"])
    B --> K1["Dialysis"]
    K1 -.-> K1_1("Chemistry")
    K1 -.-> K1_2("Molecule")
    B --> K2["Hemodiyaliz"]
    K2 -.-> K2_1("Tıp")
    K2 -.-> K2_2("Fistül")
    B --> K3["Kidney"]
    K3 -.-> K3_1("Mammalian kidney")
    K3 -.-> K3_2("Retroperitoneal space")
    B --> K4["Diyaliz"]
    K4 -.-> K4_1("Böbrek")
    K4 -.-> K4_2("Grekçe")
```

---

## 1. Dialysis

![Dialysis](../../assets/lessons/dialysis_chemistry.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

In chemistry, dialysis is the process of separating molecules in solution by the difference in their rates of diffusion through a semipermeable membrane, such as dialysis tubing.

Dialysis is a common laboratory technique that operates on the same principle as medical dialysis. In the context of life science research, the most common application of dialysis is for the removal of unwanted small molecules such as salts, reducing agents, or dyes from larger macromolecules such as proteins, DNA, or polysaccharides. Dialysis is also commonly used for buffer exchange and drug binding studies.

The concept of dialysis was introduced in 1861 by the Scottish chemist Thomas Graham. He used this technique to separate sucrose (small molecule) and gum Arabic solutes (large molecule) in aqueous solution. He called the diffusible solutes crystalloids and those that would not pass the membrane colloids.

From this concept dialysis can be defined as a spontaneous separation process of suspended colloidal particles from dissolved ions or molecules of small dimensions through a semi permeable membrane. Most common dialysis membrane are made of cellulose, modified cellulose or synthetic polymer (cellulose acetate or nitrocellulose).

### 🔎 Principles

Dialysis is the process used to change the matrix of molecules in a sample by differentiating molecules by the classification of size. It relies on diffusion, which is the random, thermal movement of molecules in solution (Brownian motion) that leads to the net movement of molecules from an area of higher concentration to a lower concentration until equilibrium is reached. Due to the pore size of the membrane, large molecules in the sample cannot pass through the membrane, thereby restricting their diffusion from the sample chamber. By contrast, small molecules will freely diffuse across the membrane and obtain equilibrium across the entire solution volume, thereby changing the overall concentration of these molecules in the sample and dialysate (see dialysis figure at right).

### 🔎 Types

Diffusion dialysis is a spontaneous separation process where the driving force which produces the separation is the concentration gradient. It has an increase in entropy and decrease in Gibbs free energy which means that it is thermodynamically favorable. Diffusion dialysis uses anion exchange membranes (AEM) or cation exchange membranes (CEM) depending on the compounds to separate. AEM allows the passage of anions while it obstructs the passage of cations due to the co-ion rejection and preservation of electrical neutrality. The opposite happens with cation exchange membranes.

Electrodialysis is a process of separation which uses ion-exchange membranes and an electrical potential as a driving force. It is mainly used to remove ions from aqueous solutions.

**Maddenin ana başlıkları:** Etymology · Principles · Types · Procedure · Dialysis membranes and MWCO · Laboratory dialysis formats · Applications · Advantages and disadvantages

**Komşu kavramlar:**

- [Chemistry](https://en.wikipedia.org/wiki/Chemistry) — Chemistry is the scientific study of the properties and behavior of matter.
- [Molecule](https://en.wikipedia.org/wiki/Molecule) — A molecule is a group of two or more atoms that are held together by attractive forces known as chemical bonds; depending on context, the term may or may not include ions that satisfy this criterion.
- [Diffusion](https://en.wikipedia.org/wiki/Diffusion) — Diffusion is the net movement of anything (for example, atoms, ions, molecules, energy) generally from a region of higher concentration to a region of lower concentration.
- [Dialysis tubing](https://en.wikipedia.org/wiki/Dialysis_tubing) — Dialysis tubing, also known as Visking tubing, is an artificial semi-permeable membrane tubing used in separation techniques, that facilitates the flow of tiny molecules in solution based on differential diffusion.
- [Protein](https://en.wikipedia.org/wiki/Protein) — Proteins are large biomolecules and macromolecules that comprise one or more long chains of amino acid residues.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Dialysis_%28chemistry%29) · CC BY-SA 4.0 — Görsel: Potcherboy · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dialysis_Figure.png)*

---

## 2. Hemodiyaliz

![Hemodiyaliz](../../assets/lessons/hemodialysis.webp)

Tıpta, hemodiyaliz, fistül, greft ya da kateter adı verilen uygun bir vasküler giriş yolu kullanılarak hastadan alınan kanın, bir makine ve pompa yardımıyla diyalizör adı verilen bir süzgeçten (yapay böbrek) geçirilirken sıvı ve solüt içeriğini düzenleyerek hastaya geri verilmesine verilen addır. Genelde haftada 3 kez 4 saat süren seanslar şeklinde uygulanır.

Tansiyon ve karın kramplarının daha iyi kontrolü

Günlük hemodiyaliz için daha iyi erir madde temizleme etkisi: daha sık diyaliz ile daha iyi tolerans ve daha az komplikasyon.

Seyahat özgürlüğünü kısıtlar. Hemodiyalize giren kişiler diyaliz merkezi ayarlamadan seyahat edemezler.

Daha fazla kaynak gerektirir yüksek kaliteli su ve elektrik gibi

Güvenilir teknolojide diyaliz makinelerine ihtiyaç duyar.

Hemodiyaliz aşaması karmaşık olduğundan uygulayanların iyi yetiştirilmiş olmaları gerekmektedir.

Kurulum ve temizlik için belirli bir süre gereklidir. Makineler ile makineyi işletmek pahalıdır.

Hemodiyaliz prensibi diğer diyaliz yöntemleriyle aynıdır; yarı geçirgen bir zardan çözünenlerin difüzyonunu içerir. Hemodiyaliz, ekstrakorporeal devrede diyalizatın kan akışı ile ters yönde aktığı karşı akım akışını kullanır. Karşı akım akışı, membran içinden geçen konsantrasyon gradyanını maksimumda tutar ve diyalizin verimliliğini arttırır.

Sıvı uzaklaştırma (ultrafiltrasyonu), diyalizat bölmesinin hidrostatik basıncı değiştirilerek, serbest su ve bazı çözünmüş maddelerin oluşturulan basınç gradyanı boyunca membran içinden geçmesiyle sağlanır.

### 🔎 Avantajları ve dezavantajları

Tansiyon ve karın kramplarının daha iyi kontrolü

Günlük hemodiyaliz için daha iyi erir madde temizleme etkisi: daha sık diyaliz ile daha iyi tolerans ve daha az komplikasyon.

Seyahat özgürlüğünü kısıtlar. Hemodiyalize giren kişiler diyaliz merkezi ayarlamadan seyahat edemezler.

Daha fazla kaynak gerektirir yüksek kaliteli su ve elektrik gibi

Güvenilir teknolojide diyaliz makinelerine ihtiyaç duyar.

Hemodiyaliz aşaması karmaşık olduğundan uygulayanların iyi yetiştirilmiş olmaları gerekmektedir.

Kurulum ve temizlik için belirli bir süre gereklidir. Makineler ile makineyi işletmek pahalıdır.

### 🔎 Mekanizma ve teknik

Hemodiyaliz prensibi diğer diyaliz yöntemleriyle aynıdır; yarı geçirgen bir zardan çözünenlerin difüzyonunu içerir. Hemodiyaliz, ekstrakorporeal devrede diyalizatın kan akışı ile ters yönde aktığı karşı akım akışını kullanır. Karşı akım akışı, membran içinden geçen konsantrasyon gradyanını maksimumda tutar ve diyalizin verimliliğini arttırır.

Sıvı uzaklaştırma (ultrafiltrasyonu), diyalizat bölmesinin hidrostatik basıncı değiştirilerek, serbest su ve bazı çözünmüş maddelerin oluşturulan basınç gradyanı boyunca membran içinden geçmesiyle sağlanır.

Kullanılan diyaliz solüsyonu, mineral iyonlarının sterilize edilmiş bir solüsyonu olabilir ve diyalizat denilir. Üre, potasyum ve fosfat dahil olmak üzere diğer atık ürünler diyaliz solüsyonuna yayılır. Ancak sodyum ve klorür konsantrasyonları, kaybı önlemek için normal plazma ile benzerdir.

**Maddenin ana başlıkları:** Avantajları ve dezavantajları · Mekanizma ve teknik · Türleri · Ekipman

**Komşu kavramlar:**

- [Tıp](https://tr.wikipedia.org/wiki/T%C4%B1p) — Tıp, bir hastaya bakma, teşhis, prognoz, önleme, tedavi, yaralanma veya hastalıklarının palyasyonunu yönetme ve sağlığını geliştirme bilimi ve uygulamasıdır.
- [Fistül](https://tr.wikipedia.org/wiki/Fist%C3%BCl) — Anatomide fistül (Latince: fistula, "tüp, boru"), kan damarları, bağırsaklar veya diğer içi boş organlar gibi iki içi boş alan (teknik olarak iki epitelize yüzey) arasındaki anormal bir bağlantıdır.
- [Kateter](https://tr.wikipedia.org/wiki/Kateter) — Tıpta kateter, bir vücut boşluğuna, damarına veya kanalına sokulabilen bir tüptür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Hemodiyaliz) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hemodialysismachine.jpg)*

---

## 3. Kidney

![Kidney](../../assets/lessons/kidney.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The human kidneys are two reddish-brown bean-shaped blood-filtering organs that are a multilobar, multipapillary form of mammalian kidneys, usually without signs of external lobulation. They are located on the left and right in the retroperitoneal space, and in adult humans are about 12 centimetres (4+1⁄2 inches) in length. They receive blood from the paired renal arteries; blood exits into the paired renal veins. Each kidney is attached to a ureter, a tube that carries excreted urine to the bladder.

The kidney participates in the control of the volume of various body fluids, fluid osmolality, acid–base balance, various electrolyte concentrations, and removal of toxins. Filtration occurs in the glomerulus: one-fifth of the blood volume that enters the kidneys is filtered. Examples of substances reabsorbed are solute-free water, sodium, bicarbonate, glucose, and amino acids. Examples of substances secreted are hydrogen, ammonium, potassium and uric acid. The nephron is the structural and functional unit of the kidney. Each adult human kidney contains around 1 million nephrons, while a mouse kidney contains only about 12,500 nephrons. The kidneys also carry out functions independent of the nephrons. For example, they convert a precursor of vitamin D to its active form, calcitriol; and synthesize the hormones erythropoietin and renin.

Chronic kidney disease (CKD) has been recognized as a leading public health problem worldwide. The global estimated prevalence of CKD is 13.4%, and patients with kidney failure needing renal replacement therapy are estimated between 5 and 7 million.

### 🔎 Structure

The human kidneys are located high in the abdominal cavity, one on each side of the spine, and lie in a retroperitoneal position at a slightly oblique angle. The asymmetry within the abdominal cavity, caused by the position of the liver, typically results in the right kidney being slightly lower and smaller than the left, and being placed slightly more to the middle than the left kidney. The left kidney is approximately at the vertebral level T12 to L3, and the right is slightly lower. The right kidney sits just below the diaphragm and posterior to the liver. The left kidney sits below the diaphragm and posterior to the spleen. On top of each kidney is an adrenal gland. The upper parts of the kidneys are partially protected by the 11th and 12th ribs.

### 🔎 Gene and protein expression

In humans, about 20,000 protein coding genes are expressed in human cells and almost 70% of these genes are expressed in normal, adult kidneys. Just over 300 genes are more specifically expressed in the kidney, with only some 50 genes being highly specific for the kidney. Many of the corresponding kidney specific proteins are expressed in the cell membrane and function as transporter proteins. The highest expressed kidney specific protein is uromodulin, the most abundant protein in urine with functions that prevent calcification and growth of bacteria. Specific proteins are expressed in the different compartments of the kidney with podocin and nephrin expressed in glomeruli, Solute carrier family protein SLC22A8 expressed in proximal tubules, calbindin expressed in distal tubules and aquaporin 2 expressed in the collecting duct cells.

**Maddenin ana başlıkları:** Structure · Gene and protein expression · Development · Function · Clinical significance · Other animals · Society and culture · History

**Komşu kavramlar:**

- [Mammalian kidney](https://en.wikipedia.org/wiki/Mammalian_kidney) — The mammalian kidneys are a pair of excretory organs of the urinary system of mammals, being functioning kidneys in postnatal-to-adult individuals (i.e. metanephric kidneys). The kidneys in mammals are usually…
- [Retroperitoneal space](https://en.wikipedia.org/wiki/Retroperitoneal_space) — The retroperitoneal space (retroperitoneum) is the anatomical space (sometimes a potential space) behind (retro) the peritoneum.
- [Renal vein](https://en.wikipedia.org/wiki/Renal_vein) — The renal veins in the renal circulation, are large-calibre veins that drain blood filtered by the kidneys into the inferior vena cava.
- [Vein](https://en.wikipedia.org/wiki/Vein) — A vein  is a blood vessel in the circulatory system of humans and most other animals that carries blood towards the heart.
- [Ureter](https://en.wikipedia.org/wiki/Ureter) — The ureters are tubes composed of smooth muscle that transports urine from the kidneys to the urinary bladder.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Kidney) · CC BY-SA 4.0 — Görsel: BruceBlaus. When using this image in external sources it can be cited… · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blausen_0592_KidneyAnatomy_01.png)*

---

## 4. Diyaliz

![Diyaliz](../../assets/lessons/kidney_dialysis.webp)

Böbrek diyalizi (Grekçe: διάλυσις, Grekçe: diyaliz, 'çözünme'; Grekçe: διά, Grekçe: dia, 'içinden' ve Yunanca: λύσις, Yunanca: lizis, 'gevşetme veya bölme') böbrekleri artık bu işlevleri doğal olarak yapamayan kişilerde fazla su, çözünen maddeler ve toksinlerin kandan uzaklaştırılması işlemidir. İlk başarılı diyaliz 1943 yılında gerçekleştirilmiştir.

Akut böbrek hasarı (önceden akut böbrek yetmezliği denirdi) olarak bilinen böbrek işlevinde ani ve hızlı bir kayıp olduğunda veya böbrek işlevinde kademeli bir düşüş olan kronik böbrek yetmezliği 5. evreye ulaştığında diyalize başlanması gerekebilir. 5. Evre kronik Glomerüler filtrasyon hızı normalin %15'inden az olduğunda, kreatinin klirensi dakikada 10 mL'den az olduğunda ve üremi mevcut olduğunda böbrek yetmezliğine ulaşılır.

Diyaliz, akut böbrek hasarında veya böbrek nakli bekleyenlerde geçici bir önlem olarak ve naklin endikasyonu veya mümkün olmadığı kişilerde kalıcı önlem olarak kullanılır.

Batı Avrupa ülkeleri, Avustralya, Kanada, Birleşik Krallık ve Amerika Birleşik Devletleri'nde, uygun durumdaki kişilerin diyaliz masrafları hükûmet tarafından karşılanmaktadır.

Diyaliz, böbrek yetmezliği olan kişilerde, vücutta biriken fazla sıvı ve atık maddelerin yarı geçirgen bir membran (zar) aracılığıyla temizlenmesi işlemidir.

Diyaliz tedavisinin iki farklı türü vardır;

Diyaliz teknolojisinde sağlanan gelişmeler diyalize girenlerde öncelikle yaşam süresini uzatmış daha sonra da yaşam kalitesinin artması sağlanmıştır. Türkiye'de de 2005 sonu istatistiklerine göre yaklaşık 35.000 kişi yaşamlarını diyaliz tedavisiyle sürdürmektedir.

### 🔎 Arka plan

Böbreklerin sağlığın korunmasında önemli bir rolü vardır. Kişi sağlıklı olduğunda böbrekler vücudun su ve minerallerden (sodyum, potasyum, klorür, kalsiyum, fosfor, magnezyum, sülfat) oluşan iç dengesini korur. Vücudun solunumla kurtulamadığı asidik metabolizma son ürünler de böbrekler yoluyla dışarı atılır. Böbrekler ayrıca endokrin sistemin bir parçası olarak da işlev görür ve eritropoetin, kalsitriol ve renin üretir. Eritropoietin kırmızı kan hücrelerinin üretiminde rol oynar ve kalsitriol kemik oluşumunda rol oynar. Diyaliz, böbreğin bozulmuş endokrin fonksiyonlarını düzeltmediği için böbrek fonksiyonunun yerini alacak kusurlu bir tedavidir. Diyaliz tedavileri, difüzyon (atıkların uzaklaştırılması) ve ultrafiltrasyon (sıvı uzaklaştırılması) yoluyla bu işlevlerden bazılarının yerini alır. Diyalizde yüksek oranda saflaştırılmış ("ultra saf" olarak da bilinir) su kullanılır.

### 🔎 Prensip

Diyaliz, çözünen maddelerin difüzyonu ve sıvının yarı geçirgen zarında ultrafiltrasyonu prensiplerine göre çalışır. Difüzyon sudaki maddelerin bir özelliğidir; sudaki maddeler yüksek konsantrasyonlu bir alandan düşük konsantrasyonlu bir alana doğru hareket eder. Kan, yarı geçirgen bir zarın bir tarafından akar ve diyalizat veya özel diyaliz sıvısı diğer taraftan akar. Yarı geçirgen zar, çeşitli boyutlarda delikler veya gözenekler içeren ince bir malzeme tabakasıdır. Küçük çözünen maddeler ve sıvılar zardan geçer, ancak zar daha büyük maddelerin (örneğin kırmızı kan hücreleri ve büyük proteinler) geçişini engeller. Bu, kan böbreklere girdiğinde böbreklerde gerçekleşen filtreleme işleminin aynısını yapar ve glomerulusta büyük maddeler küçük maddelerden ayrılır.

**Maddenin ana başlıkları:** Arka plan · Prensip · Diyaliz makinesi

**Komşu kavramlar:**

- [Böbrek](https://tr.wikipedia.org/wiki/B%C3%B6brek) — Böbrekler, omurgalılarda bulunan fasulye biçiminde boşaltım organlarıdır.
- [Grekçe](https://tr.wikipedia.org/wiki/Grek%C3%A7e) — Grekçe veya Antik Yunanca (Ἑλληνική, Hellēnikḗ), MÖ 1500 ila MÖ 300 yılları arasında antik Yunanistan ve antik dünyada konuşulan Yunanca dilinin biçimleri.
- [Yunanca](https://tr.wikipedia.org/wiki/Yunanca) — Yunanca (ελληνικά elliniká veya ελληνική γλώσσα ellinikí glóssa Yunanca, dünyada çoğunluğu Yunanistan'da olmakla beraber Avustralya, Almanya ve Amerika Birleşik Devletleri'nde yaşayan yaklaşık 13 milyon kişinin…
- [Su](https://tr.wikipedia.org/wiki/Su) — Su, Dünya üzerinde bol miktarda bulunan ve tüm canlıların yaşaması için vazgeçilmez olan, kokusuz ve tatsız bir kimyasal bileşiktir.
- [Toksin](https://tr.wikipedia.org/wiki/Toksin) — Toksinler ya da ağılar, mikroorganizmaların salgıladıkları birtakım zehirli maddelerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Diyaliz) · CC BY-SA 4.0 — Görsel: Anna Frodesiak · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Patient_receiving_dialysis_03.jpg)*

---

## 📝 Çalışma Soruları

1. **Dialysis** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Dialysis** maddesinin «Etymology» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Dialysis** ile **Chemistry** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Hemodiyaliz** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Hemodiyaliz** maddesinin «Avantajları ve dezavantajları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Hemodiyaliz** ile **Tıp** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Kidney** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Kidney** maddesinin «Structure» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Kidney** ile **Mammalian kidney** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Diyaliz** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Diyaliz** maddesinin «Arka plan» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Diyaliz** ile **Böbrek** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Dialysis**, **Hemodiyaliz**, **Kidney**, **Diyaliz** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Diyaliz Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Diyaliz: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Diyaliz: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Diyaliz: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Diyaliz: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Diyaliz: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Diyaliz: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
