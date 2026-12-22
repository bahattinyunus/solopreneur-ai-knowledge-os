[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Yapay Zeka ve Veri Mühendisliğinin Matematiksel Aksiyomları ve İlk İlkeleri

### *Yapay Zeka ve Veri Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Olasılık kuramı, belirsizlik altındaki sağduyunun kalkülüse indirgenmiş hâlidir.”* — **Pierre-Simon Laplace**

---

## 1. İlk İlkeler (First-Principles) Çerçevesi

Modern yapay zeka sistemleri sihirli kara kutular değil; **doğrusal cebir**, **olasılık kuramı**, **bilgi kuramı** ve **dışbükey/dışbükey-olmayan optimizasyon** aksiyomlarının yüksek boyutlu uzaylarda birleştirilmesidir. Bu modül, bir öğrenme algoritmasını sıfırdan türetebilmek için gerekli üç kurucu sütunu formalize eder.

<!-- uaos:gorsel -->
![Makine öğrenimi](../../../assets/lessons/machine_learning.webp)

> **🔎 Kavram Odağı · Makine öğrenimi** — Makine öğrenimi (ML), veriden öğrenebilen ve görünmeyen verilere genelleştirebilen ve dolayısıyla açık talimatlar olmadan görevleri yerine getirebilen istatistiksel algoritmaların geliştirilmesi ve incelenmesiyle ilgilenen, yapay zekâda akademik bir disiplindir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Makine_%C3%B6%C4%9Frenimi)
>
> *Görsel: Original: Alisneaky Vector: Zirguezi · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kernel_Machine.svg)*
<!-- /uaos:gorsel -->

---

## 2. Kurucu Matematiksel Sütunlar

### 2.1 Doğrusal Cebir: Tekil Değer Ayrışımı (SVD)
Herhangi bir $\mathbf{A} \in \mathbb{R}^{m \times n}$ veri matrisi, dikey (ortogonal) dönüşümler ve ölçekleme matrisi cinsinden ayrıştırılabilir; bu yapı PCA, düşük dereceli yaklaşım (LoRA) ve öneri sistemlerinin temelidir:

$$\mathbf{A} = \mathbf{U} \boldsymbol{\Sigma} \mathbf{V}^\top, \qquad \mathbf{U}^\top \mathbf{U} = \mathbf{I}_m, \quad \mathbf{V}^\top \mathbf{V} = \mathbf{I}_n$$

Burada $\boldsymbol{\Sigma} = \operatorname{diag}(\sigma_1, \sigma_2, \dots, \sigma_r)$ tekil değerleri ($\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$) taşır.

### 2.2 Olasılık Kuramı: Bayes Teoremi ve En Büyük Olabilirlik (MLE)
Gözlemlenen $\mathcal{D}$ verisi ışığında model parametresi $\boldsymbol{\theta}$ üzerindeki inanç güncellemesi Bayes aksiyomu ile verilir:

$$p(\boldsymbol{\theta} \mid \mathcal{D}) = \frac{p(\mathcal{D} \mid \boldsymbol{\theta})\, p(\boldsymbol{\theta})}{p(\mathcal{D})} \propto p(\mathcal{D} \mid \boldsymbol{\theta})\, p(\boldsymbol{\theta})$$

Önsel dağılım $p(\boldsymbol{\theta})$ düzgün kabul edildiğinde sonsal maksimizasyon (MAP), En Büyük Olabilirlik Kestirimine (MLE) indirgenir: $\hat{\boldsymbol{\theta}}_{\text{MLE}} = \arg\max_{\boldsymbol{\theta}} \sum_{i=1}^{N} \log p(\mathbf{x}_i \mid \boldsymbol{\theta})$.

### 2.3 Bilgi Kuramı: Shannon Entropisi ve KL Iraksaması
Bir ayrık dağılımın belirsizliği Shannon entropisiyle, gerçek dağılım $P$ ile model dağılımı $Q$ arasındaki bilgi kaybı ise Kullback–Leibler (KL) ıraksamasıyla ölçülür:

$$H(P) = -\sum_{x} P(x) \log_2 P(x), \qquad D_{\text{KL}}(P \,\|\, Q) = \sum_{x} P(x) \log \frac{P(x)}{Q(x)} \ge 0$$

Çapraz entropi kaybı $H(P, Q) = H(P) + D_{\text{KL}}(P \,\|\, Q)$ olduğundan, sınıflandırmada çapraz entropiyi minimize etmek doğrudan KL ıraksamasını minimize etmekle eşdeğerdir.

---

## 3. Kavramsal Bağımlılık Diyagramı

```mermaid
flowchart LR
    LA["Doğrusal Cebir (Vektör Uzayları, SVD)"] --> OPT["Optimizasyon (Gradyan, Hessian)"]
    PR["Olasılık Kuramı (Bayes, MLE/MAP)"] --> IT["Bilgi Kuramı (Entropi, KL Iraksaması)"]
    IT --> LOSS["Kayıp Fonksiyonları (Çapraz Entropi, MSE)"]
    OPT --> LEARN["İstatistiksel Öğrenme ve Genelleme"]
    LOSS --> LEARN
```

---

## 4. Çözümlü Uygulama Problemi

**Problem:** İkili sınıflandırmada gerçek etiket dağılımı $P = (0.8, 0.2)$ ve modelin tahmin ettiği olasılık dağılımı $Q = (0.5, 0.5)$ olsun. $H(P)$, $H(P, Q)$ ve $D_{\text{KL}}(P \,\|\, Q)$ değerlerini bit cinsinden ($\log_2$) hesaplayınız.

**Çözüm:**
1. **Shannon Entropisi:**
   $$H(P) = -\left(0.8 \log_2 0.8 + 0.2 \log_2 0.2\right) \approx -\left(0.8(-0.3219) + 0.2(-2.3219)\right) \approx 0.7219\text{ bit}$$
2. **Çapraz Entropi:**
   $$H(P, Q) = -\left(0.8 \log_2 0.5 + 0.2 \log_2 0.5\right) = -(0.8 + 0.2)(-1) = 1.0000\text{ bit}$$
3. **KL Iraksaması:**
   $$D_{\text{KL}}(P \,\|\, Q) = H(P, Q) - H(P) = 1.0000 - 0.7219 = 0.2781\text{ bit}$$

**Yorum:** Model $Q$, gerçek dağılıma kıyasla örnek başına ortalama $0.2781$ bit ek kodlama maliyeti (bilgi kaybı) üretmektedir. Eğitim sırasında gradyan inişi bu ıraksamayı sıfıra yaklaştırmaya çalışır.

---

## 5. Temel Referans Kaynakları

1. **Gilbert Strang**, *Linear Algebra and Learning from Data*, Wellesley-Cambridge Press, 2019.
2. **Marc Peter Deisenroth, A. Aldo Faisal, Cheng Soon Ong**, *Mathematics for Machine Learning*, Cambridge University Press, 2020.
3. **Thomas M. Cover & Joy A. Thomas**, *Elements of Information Theory* (2nd Ed.), Wiley, 2006.
4. **Sheldon Ross**, *A First Course in Probability* (10th Ed.), Pearson, 2019.

---

## 6. Çözümlü Optimizasyon: Gradyan İnişinin Yakınsaması

Amaç fonksiyonu $f(w)=(w-3)^2$, başlangıç $w_0=0$ ve öğrenme oranı $\eta=0{,}1$ olsun. Türev $f'(w)=2(w-3)$ olduğundan güncelleme:

$$w_{k+1}=w_k-0{,}2(w_k-3)=0{,}8w_k+0{,}6$$

Her adım hatayı $0{,}8$ ile küçültür. Yirmi adım sonunda $w_{20}=3(1-0{,}8^{20})\approx2{,}9654$ ve kayıp yaklaşık $0{,}0012$ olur.

```python
w = 0.0
for _ in range(20):
    gradient = 2 * (w - 3)
    w -= 0.1 * gradient
loss = (w - 3)**2
print(f"w: {w:.4f} | Kayıp: {loss:.4f}")
```

**Beklenen çıktı:** `w: 2.9654 | Kayıp: 0.0012`.

Bu dışbükey örnekte $\eta<1$ yakınsama sağlar; $\eta=1$ tek adımda çözüme ulaşır, $\eta>1$ ise uzaklaşma üretebilir. Gerçek sinir ağlarında yüzey dışbükey değildir; ölçekleme, yığın boyutu, momentum ve zamanlamaya bağlı öğrenme oranı sonucu değiştirir. Kaybın azalması da genellemenin kanıtı değildir.

**Yaygın hata:** Kayıp eğrisindeki küçük bir artışı hemen durdurma nedeni saymak veya yalnızca son ağırlığı bildirmek. Başlangıç, adım sayısı, tohum ve doğrulama kaybı birlikte verilmelidir.

**Bağımsız görev:** $\eta\in\{0{,}01,0{,}5,1{,}1\}$ için 20 adımı karşılaştırın. Sonuçları hata büyüklüğü $|w_k-3|$ üzerinden açıklayın.

**Kaynak:** Goodfellow, Bengio ve Courville, *Deep Learning*, gradyan tabanlı optimizasyon.
