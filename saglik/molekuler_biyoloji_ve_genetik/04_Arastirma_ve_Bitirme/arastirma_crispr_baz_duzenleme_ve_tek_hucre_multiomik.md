# 🧬 CRISPR Baz ve Prime Düzenleme Mimarileri, Epigenetik Yeniden Programlama ve Tek Hücre Multi-Omik Analizi
### *Moleküler Biyoloji, Genetik Mühendisliği ve Fonksiyonel Genomik Monografı (2026+)*

> **Odak Alanı:** CRISPR-Cas9 Çift Zincir Kırıkları, Sitozin/Adenin Baz Düzenleyiciler (CBE/ABE), Prime Editing (pegRNA), Epigenetik Düzenleme (dCas9) ve Tek Hücre Multi-Omik (scRNA-seq / scATAC-seq)

> *“Genom artık yalnızca okunabilen bir tarih kitabı değildir; baz düzenleyiciler, prime editing ve tek hücreli multi-omik haritalar sayesinde yaşamın kaynak kodu tek bir nükleotid hassasiyetinde, çift zincir kırığı dahi oluşturmadan yeniden yazılabilmektedir.”*

---

## 1. Giriş: DNA Makasından Moleküler Kelime İşlemciye

İlk nesil **CRISPR-Cas9** sistemleri (Jinek, Doudna & Charpentier, 2012), hedef DNA dizisinde çift zincir kırığı (DSB — Double-Strand Break) oluşturarak hücrenin onarım mekanizmalarını tetikler. Ancak memeli hücrelerinde DSB onarımı çoğunlukla hataya açık **Homolog Olmayan Uç Birleştirme (NHEJ)** yoluyla gerçekleşir ve istenmeyen ekleme/silmeler (indels), büyük kromozomal delesyonlar veya kromotripsise yol açabilir.

İnsan patojenik genetik varyantlarının yaklaşık **%58'i tek baz nokta mutasyonlarından** oluşur. Bu gerçek, DNA'yı kesmeden doğrudan kimyasal baz dönüşümü yapan **Baz Düzenleme (Base Editing)** ve 12 olası baz değişiminin tamamını gerçekleştirebilen **Prime Editing** mimarilerinin doğuşuna yol açmıştır.

---

## 2. Genom Düzenleme Mimarilerinin Karşılaştırmalı Analizi

### 2.1. Baz Düzenleyiciler (CBE ve ABE)

Baz düzenleyiciler, katalitik olarak tek zincir kesen bir **Cas9 nikaz (nCas9-D10A)** ile tek zincirli DNA'ya etki eden bir deaminaz enziminin füzyonundan oluşur:
- **Sitozin Baz Düzenleyici (CBE):** Sitozini ($C$) urasile ($U$) deamine ederek $\text{C}\cdot\text{G} \to \text{T}\cdot\text{A}$ dönüşümü yapar (UGI — Urasil Glikozilaz İnhibitörü ile baz eksizyon onarımı baskılanır).
- **Adenin Baz Düzenleyici (ABE):** Evrimleştirilmiş TadA deaminazı ile adenini ($A$) inozine ($I$) dönüştürerek $\text{A}\cdot\text{T} \to \text{G}\cdot\text{C}$ geçişini sağlar.

### 2.2. Prime Editing (Arama ve Değiştirme / Search-and-Replace)

**Anzalone ve David Liu (2019)** tarafından geliştirilen Prime Editing, **nCas9(H840A)** ile mühendislik ürünü bir **Ters Transkriptaz (M-MLV RT)** enzimini birleştirir. Özel tasarlanan **pegRNA (Prime Editing Guide RNA)** hem hedef diziyi bulur hem de istenen yeni DNA dizisini şablon (RT template) olarak taşır. DNA çift zincirini hiç kırmadan doğrudan hedef zincire yeni diziyi sentezler.

| Düzenleme Teknolojisi | Çift Zincir Kırığı (DSB) | Mümkün Düzenleme Türleri | Yan Ürün (Indel) Oranı | Klinik / Terapötik Avantaj |
| :--- | :---: | :--- | :---: | :--- |
| **Klasik SpCas9 Nükleaz** | Evet | Gen nakavtı (NHEJ), HDR (bölünen hücre) | Yüksek (%20–80) | Basit, güçlü gen susturma (örn. *BCL11A* — Casgevy) |
| **Baz Düzenleyici (CBE / ABE)** | Hayır (Tek çentik) | 4 geçiş mutasyonu ($\text{C}\to\text{T}, \text{A}\to\text{G}$) | Çok Düşük (< %1) | Bölünmeyen hücrelerde (nöron, kardiyomiyosit) yüksek verim |
| **Prime Editing (PE5 / PE7)** | Hayır (Tek çentik) | Tüm 12 baz değişimi + küçük indel | Çok Düşük (< %1–2) | Çift yönlü hassasiyet, *bystander* mutasyon yok |
| **Epigenetik (CRISPRoff / on)** | Hayır (dCas9) | DNA metilasyonu & histon modifikasyonu | Sıfır | DNA dizisini değiştirmeden kalıcı ve geri döndürülebilir kontrol |

---

## 3. Hedef Dışı (Off-Target) Risk Modellemesi ve Dağıtım Sistemleri

Klinik gen terapisinde iki kritik engel **hedef dışı kesim/deaminasyon riski** ve **in vivo doku dağıtımıdır**. Bir rehber RNA ($g$) ile aday genomik lokus ($l$) arasındaki eşleşme skoru (CFD / Elevation tabanlı), konum-ağırlıklı uyumsuzluk cezalarının çarpımıyla modellenir:

$$S(g, l) = \prod_{k \in \mathcal{M}(g,l)} w_k\big(g_k \to l_k\big) \cdot p_{\text{PAM}}(l)$$

Burada $\mathcal{M}(g,l)$ uyumsuz baz konumları kümesi, $w_k \in [0, 1]$ özellikle PAM'e komşu **tohum bölgesinde (seed region, 1–12. bazlar)** çok sertleşen konum ağırlığıdır.

### 3.1. İn Vivo Taşıyıcı Vektörler
- **Lipid Nanopartiküller (LNP):** mRNA + sgRNA yükünü hepatositlere (karaciğer) yüksek verimle ve geçici ekspresyonla taşır (örn. *PCSK9* ve *TTR* klinik denemeleri).
- **Adeno-İlişkili Virüsler (AAV) ve Mühendislik Kapsidleri:** Kargo kapasitesi (~4.7 kb) büyük prime editörler için çift-AAV (split-intein) stratejisi gerektirir; yeni nesil **eVLP (Engineered Virus-Like Particles)** sistemleri ise DNA yerine doğrudan ribonükleoprotein (RNP) taşıyarak entegrasyon riskini sıfırlar.

---

## 4. Tek Hücre Multi-Omik (scRNA-seq + scATAC-seq) ve Hücre Kaderi Dinamikleri

Klasik yığın (bulk) RNA dizilemesi milyonlarca hücrenin ortalamasını aldığından nadir kök hücre alt popülasyonlarını ve tümör heterojenliğini gizler. **Tek Hücre Multi-Omik** teknolojileri aynı tekil hücrede hem transkriptomu (**scRNA-seq**) hem kromatin erişilebilirliğini (**scATAC-seq**) eşzamanlı ölçer.

### 4.1. RNA Hızı (RNA Velocity) ve Transkripsiyonel Kinetik

**La Manno et al. (2018)** tarafından geliştirilen RNA Velocity, her gen için kesilmemiş (unspliced, $u$) ve kesilmiş (spliced, $s$) mRNA miktarlarından hücrenin gelecekteki transkripsiyonel durum vektörünü çıkarır:

$$\frac{du}{dt} = \alpha(t) - \beta u(t), \qquad \frac{ds}{dt} = \beta u(t) - \gamma s(t)$$

Burada $\alpha$ transkripsiyon hızı, $\beta$ kesim (splicing) hızı ve $\gamma$ mRNA yıkım hızıdır. Denge durumunun ($ds/dt = 0$) üzerindeki pozitif artıklar ($\beta u - \gamma s > 0$) genin indüklendiğini, negatif artıklar ise baskılandığını göstererek kök hücre farklılaşma yörüngelerini yönlü bir vektör alanı olarak haritalar.

### 4.2. Negatif Binom Dağılımı ve Varyasyonel Otokodlayıcılar (scVI)

Tek hücre UMI sayım matrisleri aşırı dağılımlı (overdispersed) ve seyrek (zero-inflated) olduğundan, her hücre $n$ ve gen $g$ için sayım $x_{ng}$ **Sıfır-Şişirilmiş Negatif Binom (ZINB)** veya Negatif Binom dağılımıyla modellenir:

$$x_{ng} \sim \text{NB}\!\left(\ell_n \rho_{ng},\; \theta_g\right), \qquad \text{Var}(x_{ng}) = \mu_{ng} + \frac{\mu_{ng}^2}{\theta_g}$$

---

## 5. Açık Araştırma Problemleri

1. **Karaciğer Dışı Hedefli LNP Dağıtımı:** Beyin (kan-beyin bariyeri), kemik iliği hematopoietik kök hücreleri ve kalp kasına in vivo yüksek seçicilikle gen düzenleyici iletimi.
2. **Büyük DNA Parçalarının (Kilobaz Ölçeği) Hassas Entegrasyonu:** Köprü RNA (Bridge RNA) ve PASTE (Prime Editing + Serin İntegraz) sistemleriyle tek bir mutasyon yerine tüm bozuk genlerin güvenli biçimde değiştirilmesi.
3. **Sanal Hücre (Virtual Cell) Temel Modelleri:** Milyonlarca tek hücreli pertürbasyon (Perturb-seq) verisiyle eğitilerek bir gen susturulduğunda hücrenin vereceği transkripsiyonel tepkiyi deney yapmadan öngören temel modeller.

---

## 6. Kanonik Kaynakça

1. **Jinek, M. et al. (2012):** *“A programmable dual-RNA–guided DNA endonuclease in adaptive bacterial immunity”*, Science, 337(6096), 816–821.
2. **Komor, A. C. et al. (2016):** *“Programmable editing of a target base in genomic DNA without double-stranded DNA cleavage”*, Nature, 533, 420–424.
3. **Gaudelli, N. M. et al. (2017):** *“Programmable base editing of A·T to G·C in genomic DNA without DNA cleavage”*, Nature, 551, 464–471.
4. **Anzalone, A. V. et al. (2019):** *“Search-and-replace genome editing without double-strand breaks or donor DNA”*, Nature, 576, 149–157.
5. **Nuñez, J. K. et al. (2021):** *“Genome-wide programmable transcriptional memory by CRISPR-based epigenome editing”*, Cell, 184(9), 2503–2519.
6. **La Manno, G. et al. (2018):** *“RNA velocity of single cells”*, Nature, 560, 494–498.
7. **Lopez, R. et al. (2018):** *“Deep generative modeling for single-cell transcriptomics (scVI)”*, Nature Methods, 15, 1053–1058.
8. **Doudna, J. A. (2020):** *“The promise and challenge of therapeutic genome editing”*, Nature, 578, 229–236.
