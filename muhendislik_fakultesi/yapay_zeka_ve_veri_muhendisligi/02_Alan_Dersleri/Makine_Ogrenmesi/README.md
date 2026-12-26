# Makine Öğrenmesi (Machine Learning)

*Yapay Zeka ve Veri Mühendisliği Bölümü · Çekirdek Alan Dersi*

## 1. Dersin Kapsamı, Önkoşulları ve Öğrenme Çıktıları

Makine Öğrenmesi dersi, veriden genelleme yapabilen istatistiksel ve algoritmik modellerin matematiksel kuramını, yanlılık-varyans dengesini, optimizasyon yöntemlerini ve deneysel doğrulama disiplinini kapsar. Denetimli (regresyon, sınıflandırma), denetimsiz (kümeleme, boyut indirgeme) ve pekiştirmeli öğrenmenin temelleri; veri sızıntısından arındırılmış üretim düzeyinde modelleme hattıyla (pipeline) birlikte işlenir.

- **Önkoşullar:** Doğrusal Cebir, Olasılık ve İstatistik, Çok Değişkenli Analiz, Programlama Temelleri (Python).
- **Öğrenme Çıktıları:**
  1. Ampirik risk minimizasyonu, düzenlileştirme ve genelleme sınırları çerçevesinde model karmaşıklığını analiz edebilir.
  2. Doğrusal modeller, çekirdek yöntemleri (SVM), ağaç toplulukları (Random Forest, Gradient Boosting) ve kümeleme algoritmalarını ilk ilkelerden kurabilir.
  3. Çapraz doğrulama, hiperparametre optimizasyonu ve dengesiz sınıf metrikleriyle sağlam kıyaslama deneyleri tasarlayabilir.
  4. Gerçek dünya verilerinde kovaryat kayması (covariate shift), hedef sızıntısı ve kalibrasyon sorunlarını teşhis edebilir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Kuramsal Odak | Uygulama / Lab |
| :---: | :--- | :--- | :--- |
| 1 | Öğrenme Paradigmaları ve İstatistiksel Karar | Risk minimizasyonu, Bayes optimal sınıflandırıcı | Veri bölme stratejileri ve sızıntı denetimi |
| 2 | Doğrusal Regresyon ve En Küçük Kareler | Normal denklem, Gauss-Markov teoremi | Kapalı form ve gradyan inişi karşılaştırması |
| 3 | Yanlılık-Varyans Ayrışımı ve Düzenlileştirme | Ridge ($L_2$), Lasso ($L_1$), Elastic Net | Düzenlileştirme yolu (path) ve özellik seçimi |
| 4 | Olasılıksal Sınıflandırma | Lojistik regresyon, MLE, MAP, Naive Bayes | Kalibrasyon eğrisi ve eşik optimizasyonu |
| 5 | Destek Vektör Makineleri (SVM) | Marj maksimizasyonu, ikil (dual) form, KKT | Çekirdek hilesi (RBF/polinom) karar sınırları |
| 6 | Karar Ağaçları | Bilgi kazancı, entropi, Gini safsızlığı, budama | Sıfırdan CART regresyon/sınıflandırma ağacı |
| 7 | Topluluk Öğrenmesi (Ensemble) | Bagging, Random Forest, AdaBoost, GBDT | Tablosal veride XGBoost/LightGBM ablasyonu |
| 8 | Ara Sınav ve Deneysel Metodoloji | Kuramsal türetme ve vaka analizi | Ara proje kod ve rapor incelemesi |
| 9 | Boyut İndirgeme | PCA (özdeğer/SVD), kernel PCA, t-SNE, UMAP | Varyans koruma ve gömme analizi |
| 10 | Kümeleme Algoritmaları | K-Means, GMM (EM algoritması), DBSCAN | Siluet skoru ve anomali kümeleme |
| 11 | Olasılıksal Grafik Modeller ve Bayes Çıkarımı | Eşlenik önsel, Markov zincirleri, Naive-dışı ağlar | Bayesçi doğrusal regresyon ve belirsizlik |
| 12 | Model Seçimi ve Hiperparametre Optimizasyonu | İç içe (nested) CV, zaman serisi bölmesi, Optuna | Sınıf dengesizliğinde maliyet-duyarlı öğrenme |
| 13 | Açıklanabilirlik (XAI) | Permütasyon önemi, PDP, Shapley / SHAP | Lokal ve global karar açıklamaları |
| 14 | Dağıtım ve İzleme (MLOps Temelleri) | Veri kayması (PSI/KS), izleme, dönem projesi | Uçtan uca model hattı sunumu |

---

## 3. Çekirdek Matematiksel Temeller

### 3.1 Yanlılık-Varyans Ayrışımı

Gerçek veri üretme süreci $y = f(x) + \varepsilon$ ($\mathbb{E}[\varepsilon]=0$, $\operatorname{Var}(\varepsilon)=\sigma^2$) olduğunda, bir tahmincinin $\hat{f}(x)$ beklenen karesel hatası üç bileşene ayrılır:

$$\mathbb{E}\!\left[(y - \hat{f}(x))^2\right] = \underbrace{\left(\mathbb{E}[\hat{f}(x)] - f(x)\right)^2}_{\text{Yanlılık}^2} + \underbrace{\operatorname{Var}(\hat{f}(x))}_{\text{Varyans}} + \underbrace{\sigma^2}_{\text{İndirgenemez Gürültü}}$$

### 3.2 Ridge ($L_2$) Regresyonunun Kapalı Form Çözümü

Tasarım matrisi $X \in \mathbb{R}^{n \times d}$, hedef vektörü $y \in \mathbb{R}^n$ ve düzenlileştirme katsayısı $\lambda > 0$ için amaç fonksiyonu ve tekil çözümü:

$$\mathcal{J}(w) = \|y - Xw\|_2^2 + \lambda \|w\|_2^2 \implies \hat{w}_{\text{ridge}} = \left(X^\top X + \lambda I\right)^{-1} X^\top y$$

$\lambda I$ terimi, $X^\top X$ matrisinin özdeğerlerini $\lambda$ kadar yukarı kaydırarak koşul sayısını düşürür ve çoklu doğrusal bağlantı altında sayısal kararlılık sağlar.

### 3.3 Lojistik Regresyon Kaybı ve SVM İkil Formu

İkili sınıflandırmada $y_i \in \{0, 1\}$ ve $p_i = \sigma(w^\top x_i + b)$ için negatif log-olabilirlik dışbükey (convex) bir fonksiyondur:

$$\mathcal{L}(w, b) = -\frac{1}{n} \sum_{i=1}^{n} \left[y_i \log p_i + (1 - y_i)\log(1 - p_i)\right]$$

Yumuşak marjlı SVM'de ise $y_i \in \{-1, +1\}$ için Lagrange çarpanları $\alpha_i \in [0, C]$ üzerinden ikil problem:

$$\max_{\alpha} \sum_{i=1}^{n} \alpha_i - \frac{1}{2} \sum_{i,j=1}^{n} \alpha_i \alpha_j y_i y_j K(x_i, x_j) \qquad \text{kısıtlar: } \sum_{i=1}^{n} \alpha_i y_i = 0, \; 0 \le \alpha_i \le C$$

---

## 4. Algoritma Seçim Rehberi ve Yaygın Hatalar

| Algoritma | Güçlü Yönü | Zayıf Yönü / Varsayım | Ölçekleme Gereksinimi |
| :--- | :--- | :--- | :--- |
| **Ridge / Lasso** | Yorumlanabilir, hızlı, yüksek boyutta kararlı | Doğrusal sınır varsayımı | Zorunlu |
| **SVM (RBF)** | Küçük/orta veride güçlü marj | $O(n^2$–$n^3)$ eğitim maliyeti | Zorunlu |
| **Random Forest** | Düşük varyans, aykırı değer direnci | Büyük bellek, ekstrapolasyon yok | Gerekmez |
| **Gradient Boosting** | Tablosal veride en yüksek doğruluk | Hiperparametre/aşırı uyum hassas | Gerekmez |
| **K-Means / GMM** | Hızlı ve yorumsal kümeleme | Küresel/Gauss küme varsayımı | Zorunlu |

**Kritik Mühendislik Disiplini:** Ölçekleyici (`StandardScaler`), doldurucu (`Imputer`) ve özellik seçiciler asla tüm veri üzerinde eğitilip sonra bölünmemelidir; bu eylem test bilgisini eğitime sızdırır. Tüm ön işleme adımları çapraz doğrulama katmanlarının *içinde* fit edilmelidir.

---

## 5. Çözümlü Problem ve Uygulama Kodu

**Problem:** Bir karar ağacı düğümünde $10$ örnek bulunmaktadır: $6$'sı pozitif, $4$'ü negatif. Bir aday bölünme düğümü iki çocuğa ayırıyor: Sol çocukta $(5+, 1-)$, sağ çocukta $(1+, 3-)$. Gini safsızlığı azalışını ($\Delta G$) hesaplayın.

**Çözüm:**
- Ebeveyn Gini: $G(\text{ana}) = 1 - \left(0.6^2 + 0.4^2\right) = 1 - 0.52 = 0.4800$.
- Sol çocuk ($6$ örnek): $G(\text{sol}) = 1 - \left((5/6)^2 + (1/6)^2\right) = 1 - 26/36 \approx 0.2778$.
- Sağ çocuk ($4$ örnek): $G(\text{sağ}) = 1 - \left((1/4)^2 + (3/4)^2\right) = 1 - 10/16 = 0.3750$.
- Ağırlıklı çocuk Gini: $G_{\text{çocuk}} = 0.6 \times 0.2778 + 0.4 \times 0.3750 = 0.1667 + 0.1500 = 0.3167$.
- Kazanç: $\Delta G = 0.4800 - 0.3167 = 0.1633$.

```python
import numpy as np

def gini_impurity(counts: np.ndarray) -> float:
    total = np.sum(counts)
    if total == 0:
        return 0.0
    probs = counts / total
    return float(1.0 - np.sum(probs ** 2))

def gini_gain(parent: np.ndarray, left: np.ndarray, right: np.ndarray) -> float:
    n_tot = float(np.sum(parent))
    w_left = float(np.sum(left)) / n_tot
    w_right = float(np.sum(right)) / n_tot
    return gini_impurity(parent) - (w_left * gini_impurity(left) + w_right * gini_impurity(right))

def ridge_fit(X: np.ndarray, y: np.ndarray, lam: float) -> np.ndarray:
    d = X.shape[1]
    reg = lam * np.eye(d)
    reg[0, 0] = 0.0
    return np.linalg.solve(X.T @ X + reg, X.T @ y)

def main() -> None:
    parent = np.array([6, 4])
    left = np.array([5, 1])
    right = np.array([1, 3])
    print(f"Gini kazanci: {gini_gain(parent, left, right):.4f}")

    rng = np.random.default_rng(42)
    x = rng.uniform(-2, 2, size=80)
    X_design = np.column_stack([np.ones_like(x), x, x ** 2])
    y = 1.5 - 2.0 * x + 0.8 * (x ** 2) + rng.normal(0, 0.2, size=80)
    w = ridge_fit(X_design, y, lam=1.0)
    print(f"Ridge katsayilari: {np.round(w, 3)}")

if __name__ == "__main__":
    main()
```

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Hastie, T., Tibshirani, R., & Friedman, J. (2009). *The Elements of Statistical Learning* (2nd ed.). Springer.
- Murphy, K. P. (2022). *Probabilistic Machine Learning: An Introduction*. MIT Press.
- Bishop, C. M. (2006). *Pattern Recognition and Machine Learning*. Springer.
- Shalev-Shwartz, S., & Ben-David, S. (2014). *Understanding Machine Learning: From Theory to Algorithms*. Cambridge University Press.
- Chen, T., & Guestrin, C. (2016). XGBoost: A scalable tree boosting system. *KDD*.
- Breiman, L. (2001). Random forests. *Machine Learning*, 45(1), 5–32.

---

## 7. Öz-Değerlendirme Soruları

1. Ridge ($L_2$) ve Lasso ($L_1$) geometrik kısıt bölgelerini karşılaştırarak neden yalnızca Lasso'nun tam sıfır katsayılar (seyreklik) ürettiğini kanıtlayın.
2. Pozitif sınıf oranının %0.5 olduğu bir dolandırıcılık tespiti probleminde doğruluk (accuracy) yerine neden PR-AUC ve beklenen maliyet metriği kullanılmalıdır?
3. PCA uygulanmadan önce özelliklerin standartlaştırılması hangi durumlarda zorunludur, hangi durumlarda bilgi kaybına yol açabilir?
4. Random Forest ve Gradient Boosting algoritmalarının yanlılık-varyans profilleri nasıl farklılaşır? Hangi durumlarda aşırı uyum daha olasıdır?
5. İç içe çapraz doğrulama (nested CV) kullanılmadığında raporlanan test skoru neden iyimser yanlı (optimistically biased) çıkar?
