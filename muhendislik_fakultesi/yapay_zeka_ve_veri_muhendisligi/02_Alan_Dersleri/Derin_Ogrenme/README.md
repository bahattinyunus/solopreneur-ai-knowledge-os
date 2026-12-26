# Derin Öğrenme (Deep Learning)

*Yapay Zeka ve Veri Mühendisliği Bölümü · Çekirdek Alan Dersi*

## 1. Dersin Kapsamı, Önkoşulları ve Öğrenme Çıktıları

Derin Öğrenme dersi, çok katmanlı parametrik fonksiyon yaklaştırıcıların kuramsal temellerini, gradyan tabanlı optimizasyon dinamiklerini ve modern mimari ailelerinin (MLP, CNN, RNN/LSTM, Transformer, Difüzyon) tasarım ilkelerini kapsar. Ders, yalnızca hazır kütüphane çağrıları yerine hesaplamalı grafiklerin türevlenmesini, normalizasyon ve düzenlileştirme mekanizmalarının matematiksel gerekçelerini ve donanım-duyarlı eğitim stratejilerini (karma hassasiyet, gradyan biriktirme, dağıtık eğitim) öğretmeyi hedefler.

- **Önkoşullar:** Doğrusal Cebir, Çok Değişkenli Analiz, Olasılık ve İstatistik, Makine Öğrenmesi Temelleri, Python ve NumPy programlama.
- **Öğrenme Çıktıları:**
  1. İleri yayılım ve ters yayılım (backpropagation) algoritmalarını hesaplamalı grafik üzerinde matris-vektör formunda türetebilir.
  2. Kaybolan/patlayan gradyan olgusunu teşhis edip başlatma (He/Xavier), artık bağlantı ve normalizasyon teknikleriyle çözebilir.
  3. Görev türüne göre (görüntü, dizi, çizge, üretken modelleme) uygun mimariyi seçip ablasyon çalışması yürütebilir.
  4. Genelleme hatasını, aşırı uyumu ve kalibrasyonu sistematik deneylerle ölçüp raporlayabilir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Kuramsal Odak | Uygulama / Lab |
| :---: | :--- | :--- | :--- |
| 1 | Biyolojik ve Yapay Nöron, Algılayıcı (Perceptron) | Doğrusal ayrılabilirlik, XOR kısıtı, evrensel yaklaştırma | NumPy ile tek katmanlı algılayıcı |
| 2 | Çok Katmanlı Algılayıcılar ve İleri Yayılım | Aktivasyon fonksiyonları (ReLU, GELU, SiLU, SwiGLU) | MLP ileri yayılım ve kayıp yüzeyi analizi |
| 3 | Ters Yayılım ve Otomatik Türevleme | Zincir kuralı, VJP/JVP, hesaplamalı grafikler | Sıfırdan skaler ve tensör autograd motoru |
| 4 | Optimizasyon Algoritmaları | SGD, Momentum, Nesterov, RMSProp, Adam, AdamW | Kayıp vadilerinde yörünge karşılaştırması |
| 5 | Düzenlileştirme ve Başlatma Stratejileri | $L_2$/weight decay, Dropout, Label Smoothing, Xavier/He | Varyans koruma deneyi ve aşırı uyum kontrolü |
| 6 | Normalizasyon Katmanları | BatchNorm, LayerNorm, RMSNorm, GroupNorm | Eğitim kararlılığı ve öğrenme oranı taraması |
| 7 | Evrişimli Sinir Ağları (CNN) | Alıcı alan (receptive field), derinlik-ayrılabilir evrişim | ResNet blok tasarımı ve CIFAR-10 ablasyonu |
| 8 | Ara Sınav ve Mimari Tasarım Değerlendirmesi | Kuram, türevleme ve hata analizi | Kod incelemesi ve ara proje sunumu |
| 9 | Dizisel Modeller: RNN, LSTM ve GRU | BPTT, kapılama mekanizmaları, gradyan kırpma | Karakter düzeyinde dil modelleme |
| 10 | Dikkat Mekanizması ve Transformer | Ölçeklenmiş nokta çarpım, çok başlı dikkat, RoPE | Mini-Transformer kodlama |
| 11 | Öz-Denetimli Öğrenme (SSL) | Kontrastif öğrenme (InfoNCE), maskeli otomatik kodlayıcı | Düşük etiketli rejimde temsillerin aktarımı |
| 12 | Üretken Modeller: VAE, GAN ve Difüzyon | ELBO, f-ıraksaklık, skor eşleştirme ve DDPM | Küçük ölçekli koşullu VAE / DDPM |
| 13 | Ölçekleme, Kuantalama ve Dağıtık Eğitim | AMP (FP16/BF16), DDP, LoRA, bilgi damıtma | Gecikme-doğruluk (Pareto) optimizasyonu |
| 14 | Yorumlanabilirlik, Sağlamlık ve Proje Sunumu | Grad-CAM, hasım saldırılar (PGD), kalibrasyon (ECE) | Dönem sonu araştırma raporu |

---

## 3. Çekirdek Matematiksel Temeller

### 3.1 Çok Katmanlı İleri Yayılım ve Ters Yayılım

$L$ katmanlı bir ileri beslemeli ağda $\ell$-inci katman için doğrusal dönüşüm ve doğrusal olmayan aktivasyon şu şekilde tanımlanır:

$$z^{(\ell)} = W^{(\ell)} a^{(\ell-1)} + b^{(\ell)}, \qquad a^{(\ell)} = \phi\!\left(z^{(\ell)}\right), \qquad a^{(0)} = x$$

Kayıp fonksiyonu $\mathcal{L}\!\left(a^{(L)}, y\right)$ verildiğinde, her katman için hata sinyali $\delta^{(\ell)} = \frac{\partial \mathcal{L}}{\partial z^{(\ell)}}$ ters zincir kuralı ile hesaplanır:

$$\delta^{(L)} = \nabla_{a^{(L)}} \mathcal{L} \odot \phi'\!\left(z^{(L)}\right), \qquad \delta^{(\ell)} = \left(W^{(\ell+1)\top} \delta^{(\ell+1)}\right) \odot \phi'\!\left(z^{(\ell)}\right)$$

Parametre gradyanları doğrudan bu hata sinyallerinden elde edilir:

$$\frac{\partial \mathcal{L}}{\partial W^{(\ell)}} = \delta^{(\ell)} a^{(\ell-1)\top}, \qquad \frac{\partial \mathcal{L}}{\partial b^{(\ell)}} = \delta^{(\ell)}$$

Derin ağlarda $\prod_{k=\ell+1}^{L} W^{(k)\top} \operatorname{diag}\!\left(\phi'(z^{(k)})\right)$ çarpımının spektral normu 1'den sistematik biçimde küçükse gradyanlar üstel olarak kaybolur; 1'den büyükse patlar. Artık bağlantılar $a^{(\ell+1)} = a^{(\ell)} + F(a^{(\ell)})$ ile Jakobiyen matrisine birim matris ($I$) terimini ekleyerek gradyan akışını korur.

### 3.2 Varyans Koruyucu Başlatma (He) ve AdamW Güncellemesi

ReLU aktivasyonu ($\phi(u) = \max(0, u)$) negatif yarı ekseni sıfırladığı için ileri yayılım varyansını sabit tutmak amacıyla $W_{ij} \sim \mathcal{N}\!\left(0, \frac{2}{n_{\text{in}}}\right)$ dağılımı kullanılır. Optimizasyonda AdamW, ağırlık azalımını adaptif momentumdan ayırarak şu güncellemeyi uygular:

$$m_t = \beta_1 m_{t-1} + (1-\beta_1) g_t, \qquad v_t = \beta_2 v_{t-1} + (1-\beta_2) g_t^2$$

$$\hat{m}_t = \frac{m_t}{1-\beta_1^t}, \qquad \hat{v}_t = \frac{v_t}{1-\beta_2^t}, \qquad \theta_{t+1} = \theta_t - \eta \left(\frac{\hat{m}_t}{\sqrt{\hat{v}_t} + \epsilon} + \lambda \theta_t\right)$$

### 3.3 Varyasyonel Alt Sınır (ELBO)

Üretken modellerde gözlemlenen verinin marjinal log-olabilirliği, yakınsak sonsal dağılım $q_\phi(z \mid x)$ kullanılarak alt sınırlanır:

$$\log p_\theta(x) \ge \mathbb{E}_{q_\phi(z \mid x)}\!\left[\log p_\theta(x \mid z)\right] - D_{\mathrm{KL}}\!\left(q_\phi(z \mid x) \,\|\, p(z)\right)$$

---

## 4. Temel Algoritmalar ve Mimari Karşılaştırması

| Mimari Ailesi | Endüktif Önyargı | Zaman/Bellek Karmaşıklığı | Tipik Uygulama |
| :--- | :--- | :--- | :--- |
| **MLP / ResMLP** | Simetri varsayımı yok | $O(d^2)$ | Tablosal veri, gömme projeksiyonları |
| **CNN (ResNet / ConvNeXt)** | Öteleme eşdeğerliği ve yerellik | $O(k^2 C_{\text{in}} C_{\text{out}} HW)$ | Görüntü tanıma, medikal segmentasyon |
| **LSTM / GRU** | Nedensel zamansal süreklilik | $O(T d^2)$ (sıralı) | Düşük gecikmeli sensör akışları |
| **Transformer** | İçerik tabanlı global etkileşim | $O(T^2 d + T d^2)$ | LLM, çok kipli (VLM) sistemler |
| **DDPM / Flow Matching** | Sürekli olasılık akışı | Örnekleme adımı $S$ ile ölçeklenir | Yüksek çözünürlüklü sentez |

**Mühendislik İlkeleri:** (i) Her mimari değişikliği önce aynı veri bölmesi ve sabit tohumda (seed) temel modelle (baseline) kıyaslanmalıdır. (ii) Eğitim ve doğrulama eğrileri birlikte incelenmeli; doğrulama kaybı artarken eğitim kaybı düşüyorsa kapasite/düzenlileştirme dengesizliği vardır. (iii) Yalnızca doğruluk (accuracy) değil, beklenen kalibrasyon hatası (ECE) ve sınıf bazlı F1 skorları raporlanmalıdır.

---

## 5. Çözümlü Problem ve Uygulama Kodu

**Problem:** İki sınıflı bir sınıflandırıcıda son katman logitleri $z = [2.0, 0.5]$ ve gerçek sınıf etiketi $y = 0$ (tek-sıcak vektör $[1, 0]$) olsun. (a) Softmax olasılıklarını ve çapraz entropi kaybını hesaplayın. (b) Kaybın logitlere göre gradyanı $\frac{\partial \mathcal{L}}{\partial z}$ değerini bulun.

**Çözüm:**
1. Sayısal kararlılık için $m = \max(z) = 2.0$ çıkarılır: $z - m = [0, -1.5]$.
2. Üstel değerler: $e^0 = 1.0000$, $e^{-1.5} \approx 0.2231$; toplam $Z = 1.2231$.
3. Olasılıklar: $p_0 = 1 / 1.2231 \approx 0.8176$, $p_1 = 0.2231 / 1.2231 \approx 0.1824$.
4. Çapraz entropi kaybı: $\mathcal{L} = -\ln(0.8176) \approx 0.2014$.
5. Gradyan kimliği $\frac{\partial \mathcal{L}}{\partial z} = p - y = [0.8176 - 1, \; 0.1824 - 0] = [-0.1824, \; 0.1824]$. Doğru sınıf logitini artıracak, yanlış sınıf logitini azaltacak yönde zıt işaretli ve toplamı sıfır olan bir düzeltme sinyali oluşur.

```python
import numpy as np

def softmax_ce_backward(logits: np.ndarray, target_idx: int) -> tuple[float, np.ndarray]:
    shifted = logits - np.max(logits)
    exp_vals = np.exp(shifted)
    probs = exp_vals / np.sum(exp_vals)
    loss = float(-np.log(np.clip(probs[target_idx], 1e-12, 1.0)))
    grad = probs.copy()
    grad[target_idx] -= 1.0
    return loss, grad

def numerical_grad_check(logits: np.ndarray, target_idx: int, eps: float = 1e-6) -> float:
    _, analytic = softmax_ce_backward(logits, target_idx)
    numeric = np.zeros_like(logits)
    for i in range(logits.size):
        e = np.zeros_like(logits)
        e[i] = eps
        l_plus, _ = softmax_ce_backward(logits + e, target_idx)
        l_minus, _ = softmax_ce_backward(logits - e, target_idx)
        numeric[i] = (l_plus - l_minus) / (2.0 * eps)
    return float(np.max(np.abs(analytic - numeric)))

def main() -> None:
    z = np.array([2.0, 0.5], dtype=np.float64)
    loss, grad = softmax_ce_backward(z, target_idx=0)
    err = numerical_grad_check(z, target_idx=0)
    print(f"Kayip: {loss:.4f} | Gradyan: {np.round(grad, 4)} | Sonlu fark hatasi: {err:.2e}")

if __name__ == "__main__":
    main()
```

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Goodfellow, I., Bengio, Y., & Courville, A. (2016). *Deep Learning*. MIT Press.
- Prince, S. J. D. (2023). *Understanding Deep Learning*. MIT Press.
- Bishop, C. M., & Bishop, H. (2024). *Deep Learning: Foundations and Concepts*. Springer.
- He, K., Zhang, X., Ren, S., & Sun, J. (2016). Deep residual learning for image recognition. *CVPR*.
- Vaswani, A., et al. (2017). Attention is all you need. *NeurIPS*.
- Loshchilov, I., & Hutter, F. (2019). Decoupled weight decay regularization. *ICLR*.

---

## 7. Öz-Değerlendirme Soruları

1. Sigmoid yerine ReLU kullanıldığında gradyan akışı hangi koşullarda iyileşir ve "ölü ReLU" (dying ReLU) problemi nasıl ortaya çıkar?
2. `BatchNorm` katmanının eğitim ve çıkarım (inference) aşamalarındaki farkı nedir? Küçük yığın boyutlarında (batch size = 2) neden `GroupNorm` veya `LayerNorm` tercih edilir?
3. Standart $L_2$ düzenlileştirme ile AdamW içindeki ayrıştırılmış ağırlık azalımı (decoupled weight decay) matematiksel olarak neden eşdeğer değildir?
4. $H \times W$ boyutlu bir girdi üzerinde ardışık üç adet $3 \times 3$ evrişim (adım=1) uygulamanın etkin alıcı alanı nedir ve tek bir $7 \times 7$ evrişime göre parametre avantajını hesaplayın.
5. Bir modelin doğrulama kaybı plato çizmişken eğitim kaybı sıfıra yaklaşıyorsa, uygulayacağınız üç deneysel müdahaleyi öncelik sırasıyla gerekçelendirin.
