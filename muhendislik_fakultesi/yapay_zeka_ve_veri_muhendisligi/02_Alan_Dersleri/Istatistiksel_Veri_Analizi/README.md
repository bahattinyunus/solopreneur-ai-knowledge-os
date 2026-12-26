# İstatistiksel Veri Analizi (Statistical Data Analysis)

*Yapay Zeka ve Veri Mühendisliği Bölümü · Çekirdek Alan Dersi*

## 1. Dersin Kapsamı, Önkoşulları ve Öğrenme Çıktıları

İstatistiksel Veri Analizi dersi, veriden belirsizlik altında güvenilir bilimsel çıkarım (inference) yapmanın matematiksel omurgasını kurar. Ders; örnekleme dağılımları, nokta ve aralık kestirimi, parametrik ve parametrik olmayan hipotez testleri, çoklu karşılaştırma düzeltmeleri, deney tasarımı (A/B testi, ANOVA), doğrusal ve genelleştirilmiş doğrusal modeller (GLM), hayatta kalma (survival) analizi ve Bayesçi çıkarım temellerini kapsar.

- **Önkoşullar:** Analiz I–II, Doğrusal Cebir, Olasılık Teorisi, Python veya R programlama.
- **Öğrenme Çıktıları:**
  1. Verinin dağılımsal varsayımlarını kontrol edip uygun nokta kestirimi (MLE/MoM) ve güven aralığı (analitik veya bootstrap) kurabilir.
  2. İstatistiksel güç (power) analizi ile örneklem büyüklüğü belirleyebilir ve Tip-I/Tip-II hata ile etki büyüklüğünü doğru yorumlayabilir.
  3. Çoklu hipotez testlerinde aile-bazlı hata (FWER) ve yanlış keşif oranını (FDR) kontrol edebilir.
  4. Doğrusal regresyon varsayımlarını artık (residual) analiziyle sınayıp nedensel çıkarım ile korelasyon arasındaki sınırı koruyabilir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Kuramsal Odak | Uygulama / Lab |
| :---: | :--- | :--- | :--- |
| 1 | Betimleyici İstatistik ve Sağlam Ölçütler | Konum/yayılım, IQR, çarpıklık, Q-Q grafiği | Aykırı değer altında ortalama vs. medyan |
| 2 | Örnekleme Dağılımları ve Limit Teoremleri | LLN, Merkezi Limit Teoremi, $\chi^2, t, F$ | Monte Carlo ile CLT yakınsama deneyi |
| 3 | Nokta Kestirimi | Yanlılık, tutarlılık, MSE, MLE, Fisher bilgisi | Poisson/Normal MLE türetimi |
| 4 | Aralık Kestirimi ve Bootstrap | Pivotal nicelik, parametrik olmayan bootstrap | %95 güven aralığı kapsama simülasyonu |
| 5 | Hipotez Testi Mantığı | $p$-değeri, Tip-I ($\alpha$), Tip-II ($\beta$), güç ($1-\beta$) | $p$-değeri yanılgıları ve simülasyon |
| 6 | İki Örneklem ve Parametrik Olmayan Testler | Welch $t$, Mann-Whitney U, Wilcoxon, Ki-kare | Varsayım ihlalinde test gücü kıyası |
| 7 | Çoklu Test Düzeltmeleri ve A/B Testi | Bonferroni, Holm, Benjamini-Hochberg (FDR) | Ürün deneyinde ardışık bakma tuzağı |
| 8 | Ara Sınav ve Deney Tasarımı | Güç hesabı, çıkarım yorumu | Gerçek veri setinde çıkarım raporu |
| 9 | Varyans Analizi (ANOVA) | Tek/iki yönlü ANOVA, $F$-istatistiği, Tukey HSD | Çoklu grup karşılaştırması |
| 10 | Çoklu Doğrusal Regresyon ve Tanı | Gauss-Markov, VIF, Cook uzaklığı, heteroskedastisite | Artık tanı ve dönüşüm (Box-Cox) |
| 11 | Genelleştirilmiş Doğrusal Modeller (GLM) | Üstel aile, bağ fonksiyonu, Poisson/Lojistik | Sayım verisi ve aşırı yayılım (overdispersion) |
| 12 | Bayesçi Çıkarım Temelleri | Önsel-sonsal güncelleme, eşlenik dağılımlar, HDI | Beta-Binom A/B test modeli |
| 13 | Hayatta Kalma ve Nedensel Analize Giriş | Kaplan-Meier, Cox, Simpson paradoksu, DiD | Sansürlü veri ve karıştırıcı analizi |
| 14 | Tekrarlanabilir Bilim ve Dönem Projesi | Ön-kayıt, duyarlılık analizi, raporlama | Uçtan uca istatistiksel analiz sunumu |

---

## 3. Çekirdek Matematiksel Temeller

### 3.1 Maksimum Olabilirlik Kestirimi (MLE) ve Cramér-Rao Alt Sınırı

Bağımsız ve özdeş dağılımlı (i.i.d.) örneklem $x_1, \ldots, x_n$ için olabilirlik ve log-olabilirlik:

$$\ell(\theta) = \sum_{i=1}^{n} \log f(x_i \mid \theta), \qquad \hat{\theta}_{\mathrm{MLE}} = \arg\max_{\theta} \ell(\theta)$$

Yansız herhangi bir kestiricinin varyansı Fisher bilgisi $I(\theta) = -\mathbb{E}\!\left[\frac{\partial^2}{\partial \theta^2} \log f(X \mid \theta)\right]$ ile alt sınırlanır:

$$\operatorname{Var}(\hat{\theta}) \ge \frac{1}{n I(\theta)}$$

### 3.2 İki Örneklem Welch $t$-Testi ve Cohen's $d$ Etki Büyüklüğü

Varyansların eşit olduğu varsayılmadan:

$$t = \frac{\bar{x}_1 - \bar{x}_2}{\sqrt{\frac{s_1^2}{n_1} + \frac{s_2^2}{n_2}}}, \qquad d = \frac{\bar{x}_1 - \bar{x}_2}{s_p}, \qquad s_p = \sqrt{\frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1 + n_2 - 2}}$$

### 3.3 Benjamini-Hochberg (FDR) Prosedürü

$m$ adet hipotez testinin sıralanmış $p$-değerleri $p_{(1)} \le p_{(2)} \le \cdots \le p_{(m)}$ ve hedef yanlış keşif oranı $q$ için, $p_{(k)} \le \frac{k}{m} q$ koşulunu sağlayan en büyük $k$ bulunur ve $H_{(1)}, \ldots, H_{(k)}$ reddedilir.

### 3.4 Bayes Güncellemesi (Beta-Binom Eşleniği)

Başarı olasılığı $\theta \sim \operatorname{Beta}(\alpha, \beta)$ önseli altında $n$ denemede $k$ başarı gözlendiğinde sonsal dağılım:

$$\theta \mid (k, n) \sim \operatorname{Beta}(\alpha + k, \; \beta + n - k)$$

---

## 4. Test Seçim Rehberi

| Veri / Soru Yapısı | Normal / Büyük $n$ | Çarpık / Aykırı / Sıralı |
| :--- | :--- | :--- |
| İki bağımsız grubun konumu | Welch $t$-testi | Mann-Whitney U |
| İki eşleştirilmiş ölçüm | Eşleştirilmiş $t$-testi | Wilcoxon işaretli-sıra |
| 3+ bağımsız grup | Tek yönlü ANOVA / Welch ANOVA | Kruskal-Wallis |
| İki kategorik değişken | Ki-kare bağımsızlık | Fisher kesin testi |
| Sürekli ilişki | Pearson korelasyon $r$ | Spearman sıra korelasyonu $\rho$ |

**Önemli İlke:** Çok büyük örneklemlerde ($n > 10^5$) önemsiz derecede küçük farklar bile $p < 0.001$ üretir. Bu nedenle her zaman $p$-değeri ile birlikte **%95 güven aralığı** ve **etki büyüklüğü** (Cohen's $d$, oran farkı veya odds oranı) raporlanmalıdır.

---

## 5. Çözümlü Problem ve Uygulama Kodu

**Problem:** Bir web A/B testinde kontrol grubunda $n_1 = 2000$ kullanıcıdan $200$'ü ($\hat{p}_1 = 0.10$), deney grubunda $n_2 = 2000$ kullanıcıdan $240$'ı ($\hat{p}_2 = 0.12$) dönüşüm yapmıştır. (a) İki oran farkı için yaklaşık %95 güven aralığını hesaplayın. (b) $\alpha = 0.05$ düzeyinde fark istatistiksel olarak anlamlı mıdır?

**Çözüm:**
- Fark: $\Delta = \hat{p}_2 - \hat{p}_1 = 0.12 - 0.10 = 0.02$ (2 yüzde puanı).
- Standart hata: $\mathrm{SE} = \sqrt{\frac{0.10 \times 0.90}{2000} + \frac{0.12 \times 0.88}{2000}} = \sqrt{0.000045 + 0.0000528} \approx 0.00989$.
- %95 GA: $0.02 \pm 1.96 \times 0.00989 = [0.0006, \; 0.0394]$.
- Havuzlanmış oranla $z$-testi: $\bar{p} = 440 / 4000 = 0.11$, $\mathrm{SE}_0 = \sqrt{0.11 \times 0.89 \times (2/2000)} \approx 0.00989$, $z = 0.02 / 0.00989 \approx 2.02 > 1.96$ ($p \approx 0.043$).
- **Yorum:** Fark istatistiksel olarak anlamlıdır ($p < 0.05$), ancak güven aralığının alt sınırı $+0.06$ yüzde puanına kadar indiği için pratik (iş) değerini doğrulamak adına daha yüksek güçlü takip veya süre analizi önerilir.

```python
import math
import numpy as np

def two_prop_ab_test(k1: int, n1: int, k2: int, n2: int) -> dict[str, float]:
    p1, p2 = k1 / n1, k2 / n2
    diff = p2 - p1
    se_unpooled = math.sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2)
    ci_low, ci_high = diff - 1.96 * se_unpooled, diff + 1.96 * se_unpooled
    p_pool = (k1 + k2) / (n1 + n2)
    se_pool = math.sqrt(p_pool * (1 - p_pool) * (1 / n1 + 1 / n2))
    z_stat = diff / se_pool
    p_val = math.erfc(abs(z_stat) / math.sqrt(2.0))
    return {
        "diff": round(diff, 4),
        "ci_95_low": round(ci_low, 4),
        "ci_95_high": round(ci_high, 4),
        "z_stat": round(z_stat, 3),
        "p_value": round(p_val, 4),
    }

def main() -> None:
    print("A/B Test Sonucu:", two_prop_ab_test(200, 2000, 240, 2000))
    rng = np.random.default_rng(42)
    post_ctrl = rng.beta(1 + 200, 1 + 1800, size=50000)
    post_trt = rng.beta(1 + 240, 1 + 1760, size=50000)
    print(f"Bayes P(p_deney > p_kontrol) = {np.mean(post_trt > post_ctrl):.4f}")

if __name__ == "__main__":
    main()
```

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Wasserman, L. (2004). *All of Statistics: A Concise Course in Statistical Inference*. Springer.
- Casella, G., & Berger, R. L. (2002). *Statistical Inference* (2nd ed.). Duxbury.
- Gelman, A., et al. (2013). *Bayesian Data Analysis* (3rd ed.). CRC Press.
- James, G., Witten, D., Hastie, T., Tibshirani, R., & Taylor, J. (2023). *An Introduction to Statistical Learning (Python)*. Springer.
- Wasserstein, R. L., & Lazar, N. A. (2016). The ASA statement on p-values. *The American Statistician*, 70(2), 129–133.

---

## 7. Öz-Değerlendirme Soruları

1. Bir hipotez testinde elde edilen $p = 0.03$ değeri neden "$H_0$ hipotezinin doğru olma olasılığı %3'tür" şeklinde yorumlanamaz? Doğru tanımı yazın.
2. Bir A/B testine her gün bakıp $p < 0.05$ gördüğünüz anda deneyi durdurmak (peeking) yanlış pozitif oranını neden %5'in çok üzerine çıkarır?
3. $20$ farklı özelliği tek bir deneyde $\alpha = 0.05$ ile test ederken hiçbir gerçek etki olmasa bile en az bir yanlış pozitif bulma olasılığını hesaplayın.
4. Regresyon artıklarında varyansın tahmin edilen değerlerle huniyi andıracak şekilde büyümesi (heteroskedastisite) hangi çıkarımları bozar ve nasıl düzeltilir?
5. Bir hastanede A tedavisi hem hafif hem ağır hastalarda B'den daha yüksek iyileşme oranı sağladığı halde, birleştirilmiş tabloda B'nin daha başarılı görünmesini (Simpson paradoksu) açıklayın.
