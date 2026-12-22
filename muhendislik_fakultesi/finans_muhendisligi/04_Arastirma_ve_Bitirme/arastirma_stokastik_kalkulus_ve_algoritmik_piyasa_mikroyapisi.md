# 📈 Stokastik Kalkülüs, Heston Volatilite Modelleri ve Yüksek Frekanslı Piyasa Mikroyapısı
### *Finans Mühendisliği, Kantitatif Finans ve Algoritmik Piyasa Dinamikleri Monografı (2026+)*

> **Odak Alanı:** Itô Kalkülüsü, Black–Scholes–Merton Kısmi Diferansiyel Denklemi, Heston Stokastik Volatilite Modeli, Almgren–Chriss Optimal İcra ve Limit Emir Defteri (LOB) Mikroyapısı

> *“Finansal piyasalar durağan bir Gauss dağılımı değil; sıçramalar, kümelenen oynaklık ve mikrosaniye ölçeğinde çarpışan limit emirlerinin oluşturduğu etkileşimli bir stokastik sistemdir.”*

---

## 1. Giriş: İdeal Piyasa Varsayımlarından Gerçek Mikroyapıya

Modern kantitatif finansın temeli, **Bachelier (1900)**, **Itô (1944)** ve **Black–Scholes–Merton (1973)** tarafından atılan sürekli zamanlı arbitrajsız fiyatlama teorisidir. Ancak 1987 piyasa çöküşü, 2008 küresel finans krizi ve 2010 "Flash Crash" olayı; sabit volatilite, sıfır işlem maliyeti ve sonsuz likidite varsayımlarının gerçek piyasalarda sistematik olarak ihlal edildiğini göstermiştir.

Bu monograf, finans mühendisliğinin üç çekirdek sütununu matematiksel titizlikle birleştirir: **Itô stokastik kalkülüsü ve risk-nötr fiyatlama**, **volatilite gülümsemesini (volatility smile) açıklayan Heston stokastik volatilite modeli** ve **limit emir defteri (LOB) dinamikleri ile Almgren–Chriss optimal icra teorisi**.

---

## 2. Itô Lemması ve Black–Scholes–Merton Çerçevesi

Bir olasılık uzayında $(\Omega, \mathcal{F}, \mathbb{P})$ standart Brownian hareketi $W_t$ ile sürülen geometrik Brownian süreç:

$$dS_t = \mu S_t\, dt + \sigma S_t\, dW_t$$

İki kez sürekli türevlenebilir $V(S_t, t)$ türev ürün fiyatı için **Itô Lemması** ikinci mertebe kuadratik varyasyon terimini ($(dW_t)^2 = dt$) ekler:

$$dV = \left(\frac{\partial V}{\partial t} + \mu S \frac{\partial V}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2}\right) dt + \sigma S \frac{\partial V}{\partial S}\, dW_t$$

Delta-nötr portföy $\Pi = V - \Delta S$ ($\Delta = \partial V / \partial S$) kurulduğunda rassal $dW_t$ terimi tamamen yok olur. Arbitrajsızlık gereği portföy risksiz faiz oranı $r$ kadar getiri sağlamalıdır; bu da ünlü **Black–Scholes–Merton Kısmi Diferansiyel Denklemini** verir:

$$\frac{\partial V}{\partial t} + r S \frac{\partial V}{\partial S} + \frac{1}{2}\sigma^2 S^2 \frac{\partial^2 V}{\partial S^2} - r V = 0$$

**Girsanov Teoremi** aracılığıyla risk-nötr ölçü $\mathbb{Q}$ altında herhangi bir Avrupa tipi opsiyonun bugünkü değeri, iskonto edilmiş beklenen getiridir: $V_0 = e^{-rT}\mathbb{E}^{\mathbb{Q}}[\Phi(S_T)]$.

---

## 3. Volatilite Gülümsemesi ve Heston Stokastik Volatilite Modeli

Gerçek opsiyon piyasalarında farklı kullanım fiyatlarından ($K$) tersine hesaplanan örtük volatilite (implied volatility) sabit değildir; özellikle hisse senedi endekslerinde aşağı yönlü çarpıklık (**volatility skew**) gözlenir. **Heston (1993)** modeli, varyansı ($v_t$) ortalamaya dönen bir Cox–Ingersoll–Ross (CIR) süreci olarak modeller:

$$dS_t = r S_t\, dt + \sqrt{v_t} S_t\, dW_t^S$$

$$dv_t = \kappa(\theta - v_t)\, dt + \xi \sqrt{v_t}\, dW_t^v, \qquad d\langle W^S, W^v \rangle_t = \rho\, dt$$

Burada $\kappa$ ortalamaya dönüş hızı, $\theta$ uzun dönem varyans ortalaması, $\xi$ volatilitenin volatilitesi (vol-of-vol) ve $\rho < 0$ kaldıraç etkisini (fiyat düşerken oynaklığın artması) yakalayan korelasyondur. Varyansın sıfırın altına inmemesi için **Feller Koşulu** sağlanmalıdır:

$$2\kappa\theta > \xi^2$$

Heston modeli, log-fiyatın karakteristik fonksiyonu $\varphi(u)$ için kapalı form çözüm sunduğundan, **Carr–Madan Hızlı Fourier Dönüşümü (FFT)** veya **COS Yöntemi** ile tüm opsiyon zinciri milisaniyeler içinde kalibre edilebilir.

| Fiyatlama Modeli | Volatilite Yapısı | Kuyruk Riski / Sıçrama | Kapalı / Yarı-Kapalı Form | Kalibrasyon Hızı |
| :--- | :--- | :---: | :---: | :---: |
| **Black–Scholes–Merton** | Sabit $\sigma$ | Zayıf (normal kuyruk) | Tam kapalı form | Çok Hızlı |
| **Dupire Yerel Volatilite** | Deterministik $\sigma(S, t)$ | Zayıf dinamik skew | PDE çözümü | Orta |
| **Heston Stokastik Vol.** | CIR süreci $v_t$ | Güçlü (negatif $\rho$) | Karakteristik fonk. (FFT/COS) | Hızlı |
| **Bates (SVJ)** | Heston + Poisson sıçrama | Çok Güçlü (kısa vade skew) | Karakteristik fonk. | Orta |
| **Rough Bergomi (rBergomi)** | Kesirli Brownian ($H \approx 0.1$) | Gerçekçi ultra-kısa vade | Monte Carlo / Nöral Yakınsama | Yavaş |

---

## 4. Piyasa Mikroyapısı, Limit Emir Defteri ve Optimal İcra

Kurumsal bir yatırımcı $X$ adet hisseyi $T$ süresi içinde satmak istediğinde, emrini tek seferde gönderirse büyük **piyasa etkisi (market impact)** maliyeti öder; çok yavaş satarsa fiyatın aleyhine hareket etmesi (**zamanlama / volatilite riski**) büyür.

### 4.1. Almgren–Chriss (2001) Optimal İcra Modeli

Kalan envanter $x_k$ ve ticaret hızı $n_k = x_{k-1} - x_k$ için fiyat dinamiği kalıcı etki ($\gamma$) ve geçici etki ($\eta$) içerir:

$$S_k = S_{k-1} + \sigma \tau^{1/2} \xi_k - \tau \gamma \frac{n_k}{\tau}, \qquad \tilde{S}_k = S_{k-1} - \eta \frac{n_k}{\tau}$$

Riskten kaçınma katsayısı $\lambda$ ile beklenen uygulama açığı (Implementation Shortfall) $\mathbb{E}[x] + \lambda \text{Var}(x)$ minimize edildiğinde, optimal envanter yörüngesi hiperbolik sinüs fonksiyonu olarak elde edilir:

$$x(t) = X \frac{\sinh\big(\kappa (T - t)\big)}{\sinh(\kappa T)}, \qquad \kappa = \sqrt{\frac{\lambda \sigma^2}{\eta}}$$

$\lambda \to 0$ (risk-nötr) durumunda yörünge doğrusal **TWAP (Time-Weighted Average Price)** stratejisine, $\lambda$ büyüdükçe ise başlangıçta hızlı satan dışbükey (front-loaded) stratejiye yakınsar.

### 4.2. Avellaneda–Stoikov Piyasa Yapıcılığı (Market Making)

Yüksek frekanslı piyasa yapıcılar, limit emir defterinin hem alış hem satış tarafına kotasyon vererek alış-satış makasını (bid-ask spread) toplar ancak envanter riski taşır. **Avellaneda–Stoikov (2008)** modelinde piyasa yapıcının envanter $q$ için içsel **rezervasyon fiyatı**:

$$r(s, q, t) = s - q \gamma \sigma^2 (T - t)$$

Envanter pozitif ($q > 0$) olduğunda rezervasyon fiyatı orta fiyatın ($s$) altına kayarak satışları teşvik eder ve envanteri sıfıra doğru dengeler.

```python
import numpy as np

def almgren_chriss_trajectory(total_shares: float, horizon: float, steps: int,
                              sigma: float, eta: float, risk_aversion: float) -> np.ndarray:
    """Almgren-Chriss optimal envanter yörüngesi x(t)."""
    t = np.linspace(0.0, horizon, steps + 1)
    if risk_aversion <= 1e-12:
        return total_shares * (1.0 - t / horizon)
    kappa = np.sqrt(risk_aversion * (sigma ** 2) / eta)
    return total_shares * np.sinh(kappa * (horizon - t)) / np.sinh(kappa * horizon)

if __name__ == "__main__":
    for lam in (0.0, 1e-6, 1e-5):
        traj = almgren_chriss_trajectory(100_000, 1.0, 5, sigma=0.02, eta=2.5e-6, risk_aversion=lam)
        print(f"lambda={lam:.0e} -> envanter:", np.round(traj, 0))
```

---

## 5. Açık Araştırma Problemleri

1. **Kaba Volatilite (Rough Volatility):** Yüksek frekanslı verilerin volatilitenin Hurst üssünün $H \approx 0.1$ ile pürüzlü bir kesirli Brownian hareketi izlediğini göstermesi; bu modellerin derin öğrenme ile hızlı kalibrasyonu.
2. **Derin Hedging (Deep Hedging):** İşlem maliyetleri, likidite kısıtları ve doğrusal olmayan risk ölçütleri altında model-bağımsız sinir ağı tabanlı türev ürün koruma (hedging) politikaları.

---

## 6. Kanonik Kaynakça

1. **Shreve, S. E. (2004):** *“Stochastic Calculus for Finance II: Continuous-Time Models”*, Springer.
2. **Black, F. & Scholes, M. (1973):** *“The pricing of options and corporate liabilities”*, Journal of Political Economy, 81(3), 637–654.
3. **Heston, S. L. (1993):** *“A closed-form solution for options with stochastic volatility with applications to bond and currency options”*, Review of Financial Studies, 6(2), 327–343.
4. **Almgren, R. & Chriss, N. (2001):** *“Optimal execution of portfolio transactions”*, Journal of Risk, 3, 5–40.
5. **Avellaneda, M. & Stoikov, S. (2008):** *“High-frequency trading in a limit order book”*, Quantitative Finance, 8(3), 217–224.
6. **Gatheral, J., Jaisson, T. & Rosenbaum, M. (2018):** *“Volatility is rough”*, Quantitative Finance, 18(6), 933–949.
7. **Buehler, H. et al. (2019):** *“Deep hedging”*, Quantitative Finance, 19(8), 1271–1291.
8. **Cartea, Á., Jaimungal, S. & Penalva, J. (2015):** *“Algorithmic and High-Frequency Trading”*, Cambridge University Press.
