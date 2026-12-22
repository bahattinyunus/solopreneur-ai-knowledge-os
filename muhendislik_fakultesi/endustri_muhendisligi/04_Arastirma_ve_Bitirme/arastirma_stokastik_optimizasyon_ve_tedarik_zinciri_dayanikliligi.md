# 📊 Stokastik Programlama, Sağlam Optimizasyon ve Küresel Tedarik Zinciri Dayanıklılığı
### *Endüstri Mühendisliği, Yöneylem Araştırması ve Sistem Optimizasyonu Monografı (2026+)*

> **Odak Alanı:** İki Aşamalı Stokastik Programlama, Benders Ayrıştırması, Sağlam (Robust) ve Dağılımsal Sağlam Optimizasyon (DRO), Koşullu Riske Maruz Değer (CVaR) ve Tedarik Zinciri Dalgalanma Etkisi (Ripple Effect)

> *“Deterministik ortalamalar için optimize edilmiş bir tedarik ağı, normal günlerde en ucuz sistemdir; ancak tek bir jeopolitik veya iklim şokunda tamamen kırılır. Hakiki mühendislik, belirsizliğin kendisini karar modelinin merkezine yerleştirmektir.”*

---

## 1. Giriş: Verimlilikten Dayanıklılığa (Just-in-Time'dan Just-in-Case'e)

Yirminci yüzyılın son çeyreğinde Toyota Üretim Sistemi ve Yalın Üretim (Lean Manufacturing) ile zirveye ulaşan **Tam Zamanında (Just-in-Time)** tedarik zinciri paradigması, stok maliyetlerini minimize ederken küresel ağları yüksek kırılganlığa sürüklemiştir. Pandemiler, Süveyş Kanalı tıkanmaları, yarı iletken kıtlıkları ve bölgesel çatışmalar; tek bir alt kademe (Tier-2 / Tier-3) tedarikçideki aksamanın tüm ağı çökerten **Dalgalanma Etkisini (Ripple Effect)** doğurduğunu göstermiştir.

Modern endüstri mühendisliği ve yöneylem araştırması (Operations Research), belirsiz talep, rassal teslim süreleri ve tedarik kesintileri altında optimal karar verebilmek için üç ana matematiksel çerçeve geliştirmiştir: **Stokastik Programlama (SP)**, **Sağlam Optimizasyon (RO)** ve **Dağılımsal Sağlam Optimizasyon (DRO)**.

---

## 2. İki Aşamalı Stokastik Programlama ve Risk Ölçütleri

Belirsizliğin olasılık dağılımı $\mathbb{P}$ bilinen bir rassal vektör $\boldsymbol{\xi}$ ile temsil edildiğinde, kararlar iki zamansal aşamaya ayrılır: belirsizlik gerçekleşmeden önce alınan **birinci aşama (here-and-now)** kararları $\mathbf{x}$ (tesis açma, kapasite yatırımı, ön stok) ve belirsizlik ortaya çıktıktan sonra alınan **ikinci aşama (recourse)** kararları $\mathbf{y}(\boldsymbol{\xi})$ (acil sevkiyat, fason üretim, karşılanmayan talep).

### 2.1. Kanonik Formülasyon

$$\min_{\mathbf{x} \in \mathcal{X}} \; \mathbf{c}^T \mathbf{x} + \mathbb{E}_{\boldsymbol{\xi}}\left[ Q(\mathbf{x}, \boldsymbol{\xi}) \right]$$

Burada ikinci aşama değer fonksiyonu:

$$Q(\mathbf{x}, \boldsymbol{\xi}) = \min_{\mathbf{y} \ge 0} \left\{ \mathbf{q}(\boldsymbol{\xi})^T \mathbf{y} \;\middle|\; \mathbf{W}(\boldsymbol{\xi})\mathbf{y} = \mathbf{h}(\boldsymbol{\xi}) - \mathbf{T}(\boldsymbol{\xi})\mathbf{x} \right\}$$

Büyük ölçekli senaryo ağaçlarında ($\omega \in \Omega$) deterministik eşdeğer problem milyonlarca değişkene ulaşır. Bu problemler **L-Shaped Method (Stokastik Benders Ayrıştırması)** ile ana problem (Master Problem) ve bağımsız senaryo alt problemlerine bölünerek çözülür; her iterasyonda optimalite ve yapılabilirlik kesimleri (cuts) ana probleme eklenir.

### 2.2. Riskten Kaçınan Optimizasyon: Koşullu Riske Maruz Değer (CVaR)

Beklenen maliyet minimizasyonu düşük olasılıklı ancak yıkıcı kuyruk risklerini (tail risks) göz ardı eder. **Rockafellar ve Uryasev (2000)** tarafından dışbükey (convex) doğrusal program olarak formüle edilen $\text{CVaR}_\alpha$, en kötü $(1-\alpha)$ senaryolarının beklenen kaybını sınırlar:

$$\text{CVaR}_\alpha(Z) = \min_{\eta \in \mathbb{R}} \left\{ \eta + \frac{1}{1-\alpha} \mathbb{E}\left[ \max(Z - \eta, 0) \right] \right\}$$

Risk-nötr ve risk-duyarlı amaç fonksiyonunun dışbükey kombinasyonu $\min \; (1-\lambda)\mathbb{E}[Z] + \lambda \text{CVaR}_\alpha(Z)$, karar vericiye maliyet–dayanıklılık Pareto sınırını (efficient frontier) doğrudan çizme imkanı tanır.

---

## 3. Sağlam (Robust) ve Dağılımsal Sağlam Optimizasyon (DRO)

Gerçek tedarik zincirlerinde kesin olasılık dağılımı çoğu zaman bilinmez. **Bertsimas ve Sim (2004)** tarafından geliştirilen **Bütçelenmiş Belirsizlik Kümesi ($\Gamma$-Robustness)**, her parametrenin en kötü durumunu eşzamanlı varsayan aşırı muhafazakar Soyster modelini aşarak en fazla $\Gamma$ adet parametrenin aynı anda sapmasına izin verir:

$$\mathcal{U}_\Gamma = \left\{ \tilde{a}_{ij} = \bar{a}_{ij} + \hat{a}_{ij} z_{ij} \;\middle|\; |z_{ij}| \le 1, \; \sum_{j} |z_{ij}| \le \Gamma_i \right\}$$

**Dağılımsal Sağlam Optimizasyon (DRO)** ise Stokastik Programlama ile Sağlam Optimizasyon arasında bir köprü kurar: deneysel dağılım $\hat{\mathbb{P}}_N$ etrafında **Wasserstein metriği** ile tanımlanan bir belirsizlik topu $\mathcal{B}_\epsilon(\hat{\mathbb{P}}_N)$ içindeki en kötü olasılık dağılımına karşı beklenen maliyeti minimize eder:

$$\min_{\mathbf{x} \in \mathcal{X}} \; \sup_{\mathbb{Q} \in \mathcal{B}_\epsilon(\hat{\mathbb{P}}_N)} \mathbb{E}_{\mathbb{Q}}\left[ f(\mathbf{x}, \boldsymbol{\xi}) \right]$$

| Optimizasyon Paradigması | Belirsizlik Temsili | Veri Gereksinimi | Muhafazakarlık Düzeyi | Hesaplama Karmaşıklığı |
| :--- | :--- | :--- | :---: | :--- |
| **Deterministik LP / MILP** | Nokta tahmini (ortalama) | Düşük | Yok (kırılgan) | Düşük |
| **Stokastik Programlama (SP)** | Bilinen dağılım / senaryo ağacı | Yüksek | Dengeli (beklenen değer) | Yüksek (senaryo sayısına bağlı) |
| **Sağlam Optimizasyon (RO)** | Geometrik belirsizlik kümesi ($\mathcal{U}_\Gamma$) | Düşük (sınırlar) | Yüksek (en kötü durum) | Orta (eşdeğer LP/SOCP) |
| **Wasserstein DRO** | Dağılımlar ailesi ($\mathcal{B}_\epsilon(\hat{\mathbb{P}}_N)$) | Orta (tarihsel örneklem) | Ayarlanabilir ($\epsilon$ yarıçapı) | Orta–Yüksek (dışbükey reformülasyon) |

---

## 4. Tedarik Zinciri Dinamikleri: Kamçı Etkisi ve Dalgalanma Etkisi

### 4.1. Kamçı Etkisi (Bullwhip Effect)

**Lee, Padmanabhan ve Whang (1997)** tarafından kanıtlandığı üzere, son tüketici talebindeki küçük varyanslar tedarik zincirinde yukarı doğru (perakende $\to$ toptancı $\to$ üretici $\to$ hammadde) üstel olarak büyür. $L$ teslim süresi ve $p$ hareketli ortalama penceresi için sipariş varyansının talep varyansına oranı alt sınırı:

$$\frac{\text{Var}(Q)}{\text{Var}(D)} \ge 1 + \frac{2L}{p} + \frac{2L^2}{p^2}$$

### 4.2. Dayanıklılık Metrikleri ve Çok Kaynaklı Ağ Tasarımı

Tedarik ağı dayanıklılığı üç nicel göstergeyle ölçülür:
- **Hayatta Kalma Süresi (Time-to-Survive — TTS):** Belirli bir düğüm kesildiğinde mevcut stok ve alternatif kaynaklarla talebin karşılanabileceği maksimum süre.
- **İyileşme Süresi (Time-to-Recover — TTR):** Kesintiye uğrayan tesisin tam kapasiteye dönme süresi.
- **Dayanıklılık Koşulu:** Ağın sıfır müşteri kaybı yaşaması için her kritik düğümde $\text{TTS} \ge \text{TTR}$ sağlanmalıdır.

```python
import numpy as np

def newsvendor_cvar_solution(demands: np.ndarray, price: float, cost: float,
                             salvage: float, alpha: float = 0.90) -> dict:
    """Deneysel talep dağılımı için Risk-Nötr ve CVaR-Optimum sipariş miktarı."""
    cu = price - cost        # Eksik stok maliyeti (underage)
    co = cost - salvage      # Fazla stok maliyeti (overage)
    crit_ratio = cu / (cu + co)
    q_neutral = float(np.quantile(demands, crit_ratio))

    # Riskten kaçınan CVaR optimum kantili (Gotoh & Takano, 2007)
    cvar_ratio = (1.0 - alpha) * crit_ratio
    q_cvar = float(np.quantile(demands, cvar_ratio))
    return {"critical_ratio": round(crit_ratio, 4), "Q_risk_neutral": round(q_neutral, 2), "Q_cvar": round(q_cvar, 2)}

if __name__ == "__main__":
    rng = np.random.default_rng(42)
    sample_d = rng.normal(loc=1000, scale=220, size=10000).clip(min=0)
    print(newsvendor_cvar_solution(sample_d, price=120, cost=70, salvage=20, alpha=0.90))
```

---

## 5. Açık Araştırma Problemleri

1. **Çoklu Ajan Pekiştirmeli Öğrenme (MARL) ile Dinamik Envanter Kontrolü:** Merkezi olmayan tedarik ağlarında her düğümün yerel gözlemlerle kamçı etkisini sönümleyen politikalar öğrenmesi.
2. **Karbon Kısıtlı ve Döngüsel Tedarik Zinciri Optimizasyonu:** Scope-3 emisyon fiyatlaması altında tersine lojistik ve yeniden üretim ağlarının eşzamanlı tasarımı.

---

## 6. Kanonik Kaynakça

1. **Birge, J. R. & Louveaux, F. (2011):** *“Introduction to Stochastic Programming”*, 2nd ed., Springer.
2. **Bertsimas, D. & Sim, M. (2004):** *“The Price of Robustness”*, Operations Research, 52(1), 35–53.
3. **Rockafellar, R. T. & Uryasev, S. (2000):** *“Optimization of Conditional Value-at-Risk”*, Journal of Risk, 2(3), 21–41.
4. **Mohajerin Esfahani, P. & Kuhn, D. (2018):** *“Data-driven distributionally robust optimization using the Wasserstein metric”*, Mathematical Programming, 171, 115–166.
5. **Lee, H. L., Padmanabhan, V. & Whang, S. (1997):** *“Information distortion in a supply chain: The bullwhip effect”*, Management Science, 43(4), 546–558.
6. **Simchi-Levi, D., Schmidt, W. & Wei, Y. (2014):** *“From superstorms to factory fires: Managing unpredictable supply-chain disruptions”*, Harvard Business Review.
7. **Ivanov, D. (2020):** *“Viable supply chain model: integrating agility, resilience and sustainability perspectives”*, Annals of Operations Research, 319, 1411–1431.
8. **Shapiro, A., Dentcheva, D. & Ruszczyński, A. (2021):** *“Lectures on Stochastic Programming: Modeling and Theory”*, SIAM.
