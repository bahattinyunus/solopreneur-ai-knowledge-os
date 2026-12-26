# Sinyaller ve Sistemler

Bu ders, sürekli zamanlı (CT) ve ayrık zamanlı (DT) sinyallerin zaman ve frekans bölgesindeki gösterimlerini, doğrusal zamanla değişmeyen (LTI) sistemlerin konvolüsyon ve dönüşüm analizlerini (Fourier, Laplace, Z-dönüşümü) ve örnekleme teoremini matematiksel derinlikle ele alır.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin fiziksel sinyalleri sınıflandırmalarını, LTI sistem çıkışlarını konvolüsyon integrali/toplamı ile hesaplamalarını, Fourier serileri ve Fourier/Laplace/Z dönüşümleri arasında geçiş yapmalarını, kararlılık ve nedenselliği yakınsama bölgesi (ROC) üzerinden yorumlamalarını ve Nyquist-Shannon örnekleme teoremini mühendislik tasarımına uygulamalarını sağlamaktır.

**Önkoşullar:** Kalkülüs II, Diferansiyel Denklemler, Doğrusal Cebir, karmaşık sayılar.

**Öğrenme Çıktıları:**
1. Enerji/güç, periyodiklik, çift/tek simetri ve birim dürtü/basamak sinyalleri üzerinde zaman ölçekleme ve kaydırma işlemleri yapar.
2. Doğrusallık, zamanla değişmezlik, nedensellik, bellek ve BIBO kararlılık özelliklerini test eder.
3. Sürekli ve ayrık konvolüsyon hesaplarını analitik ve grafiksel olarak yürütür.
4. Fourier serileri, CTFT ve DTFT spektrumlarını hesaplar; Parseval enerjisi ve modülasyon/konvolüsyon özelliklerini uygular.
5. Laplace ve Z-dönüşümleriyle ROC analizi yaparak diferansiyel/fark denklemlerini çözer.
6. Örnekleme ve örtüşme (aliasing) sınırlarını hesaplar.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Sinyallerin Temel Özellikleri | CT/DT sinyaller, enerji/güç, periyodiklik, $\delta(t), u(t), \delta[n]$ |
| 2 | Sistem Özellikleri | Doğrusallık, TI, nedensellik, kararlılık, tersinirlik |
| 3 | LTI Sistemler ve Konvolüsyon | Dürtü yanıtı $h(t), h[n]$, konvolüsyon toplamı/integrali |
| 4 | Diferansiyel ve Fark Denklemleri | Sıfır-giriş ve sıfır-durum yanıtı, blok diyagramları |
| 5 | Sürekli Zamanlı Fourier Serisi (CTFS) | Üstel/trigonometrik seri, özfonksiyon özelliği, Gibbs olayı |
| 6 | Sürekli Zamanlı Fourier Dönüşümü (CTFT) | Spektrum, genlik/faz, Parseval, modülasyon, duality |
| 7 | Ayrık Zamanlı Fourier Dönüşümü (DTFT) | $2\pi$ periyodiklik, pencereleme, frekans yanıtı $H(e^{j\omega})$ |
| 8 | Ara Sınav Değerlendirmesi | Sistem analizi, konvolüsyon ve Fourier serileri/dönüşümleri |
| 9 | Örnekleme Teoremi | Dürtü treni örnekleme, Nyquist oranı, aliasing, sinc yeniden yapılandırma |
| 10 | Filtreleme ve Grup Gecikmesi | İdeal/gerçek alçak geçiren filtre, doğrusal faz, distorsiyonsuz iletim |
| 11 | Laplace Dönüşümü | Yakınsama bölgesi (ROC), kutup-sıfır diyagramı, özellikler |
| 12 | Laplace ile LTI Analizi | Transfer fonksiyonu $H(s)$, nedensellik ve kararlılık ROC koşulları |
| 13 | Z-Dönüşümü ve DT Sistemler | Z-düzlemi, birim çember, ROC kuralları, ters Z (kısmi kesirler) |
| 14 | DFT ve FFT'ye Giriş | Ayrık Fourier dönüşümü, spektral sızıntı, Cooley-Tukey $O(N\log N)$ fikri |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Konvolüsyon ve Özfonksiyon İlişkisi

$$y(t) = (x * h)(t) = \int_{-\infty}^{\infty} x(\tau)\,h(t - \tau)\,d\tau, \qquad y[n] = (x * h)[n] = \sum_{k=-\infty}^{\infty} x[k]\,h[n - k]$$

Bir LTI sisteme $x(t) = e^{st}$ verildiğinde çıkış $y(t) = H(s)e^{st}$ olur; burada sistem transfer fonksiyonu:

$$H(s) = \int_{-\infty}^{\infty} h(t)\,e^{-st}\,dt, \qquad H(z) = \sum_{n=-\infty}^{\infty} h[n]\,z^{-n}$$

### 3.2 Nyquist-Shannon Örnekleme Teoremi

Bant sınırlı ($X(j\omega) = 0$, $|\omega| > \omega_M$) bir sürekli zamanlı sinyal, örtüşme (aliasing) olmaksızın eksiksiz geri kazanılabilmek için:

$$\omega_s > 2\omega_M \quad \Longleftrightarrow \quad f_s > 2f_M$$

koşulunu sağlayan bir $f_s$ frekansında örneklenmelidir.

### 3.3 Dönüşüm Aileleri Arasındaki İlişki

```mermaid
flowchart LR
    T["Zaman Bölgesi: x(t) / x[n]"] --> L["Laplace: H(s) (s = σ + jω)"]
    T --> Z["Z-Dönüşümü: H(z) (z = r·e^jΩ)"]
    L -- "σ = 0 (jω ekseni)" --> CTFT["CTFT: H(jω)"]
    Z -- "r = 1 (birim çember)" --> DTFT["DTFT: H(e^jΩ)"]
```

### 3.4 Z-Düzlemi ve Kararlılık Sınırı

```text
          Im(z)
            ^
        . - ~ - .
      /   x       \   Birim Çember |z| = 1
     |      +------|> Re(z)
      \   x   1   /
        ' - _ - '
```

Nedensel bir ayrık LTI sistemin BIBO kararlı olması için tüm kutuplarının kesin olarak birim çemberin içinde ($|p_i| < 1$) bulunması gerekir.

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Örtüşme (Aliasing) ve Konvolüsyon

**Soru:** $x(t) = \cos(2\pi \cdot 300 t) + 0.5\cos(2\pi \cdot 700 t)$ sinyali $f_s = 1000\,\text{Hz}$ ile örneklenip ardından kesim frekansı $f_c = 500\,\text{Hz}$ olan ideal bir alçak geçiren yeniden yapılandırma filtresinden geçirilmektedir. Filtre çıkışındaki sürekli zamanlı sinyali ($x_r(t)$) bulunuz.

**Çözüm:**
1. Nyquist frekansı $f_s / 2 = 500\,\text{Hz}$'dir.
2. İlk bileşen $f_1 = 300\,\text{Hz} < 500\,\text{Hz}$ olduğundan örtüşmez ve korunur.
3. İkinci bileşen $f_2 = 700\,\text{Hz} > 500\,\text{Hz}$ olduğundan $f_s$ katlarıyla katlanır:
   $$f_{2,\text{alias}} = |f_2 - f_s| = |700 - 1000| = 300\,\text{Hz}$$
4. $\cos(2\pi \cdot 700t)$ ile $\cos(2\pi \cdot 300t)$ aynı fazda üst üste biner:
   $$x_r(t) = (1 + 0.5)\cos(2\pi \cdot 300t) = 1.5\cos(2\pi \cdot 300t)$$

### 4.2 Doğrulanmış Kısa Python/NumPy Uygulaması: Doğrusal Konvolüsyon

```python
def conv1d(x, h):
    y = [0.0] * (len(x) + len(h) - 1)
    for n in range(len(y)):
        for k in range(len(x)):
            if 0 <= n - k < len(h):
                y[n] += x[k] * h[n - k]
    return y

print(conv1d([1, 2, 3], [1, -1]))
```

Çıktı `[1.0, 1.0, 1.0, -3.0]` olur ve bir ayrık fark filtresinin `[1, 2, 3]` girişine verdiği yanıtı doğrular.

### 4.3 Laboratuvar Senaryosu: Ses Sinyalinde FFT Spektrum ve Filtre Tasarımı

Öğrenciler 50 Hz şebeke uğultusu ve yüksek frekans gürültüsü eklenmiş bir ses dosyasını Python/MATLAB ortamında okur, FFT spektrumunu çizdirir, pencereleme (Hamming/Hann) ile spektral sızıntıyı karşılaştırır ve bir çentik (notch) + alçak geçiren filtre tasarlayarak SNR iyileşmesini hesaplar.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Oppenheim, A. V., Willsky, A. S., & Nawab, S. H. (1997). *Signals and Systems* (2. Baskı). Prentice Hall.
- Lathi, B. P., & Green, R. A. (2017). *Linear Systems and Signals* (3. Baskı). Oxford University Press.
- Haykin, S., & Van Veen, B. (2002). *Signals and Systems* (2. Baskı). Wiley.
- Proakis, J. G., & Manolakis, D. G. (2006). *Digital Signal Processing* (4. Baskı). Pearson.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. $y(t) = x(t^2)$ ve $y(t) = t\,x(t)$ sistemlerinin doğrusallık, zamanla değişmezlik, nedensellik ve kararlılık özelliklerini tek tek test ediniz.
2. Sürekli zamanlı Fourier serisinde süreksizlik noktalarında oluşan Gibbs olayının neden harmonik sayısı sonsuza gitse de yok olmadığını açıklayınız.
3. İki taraflı Laplace dönüşümü $X(s) = \frac{1}{(s+1)(s-2)}$ için kaç farklı yakınsama bölgesi (ROC) tanımlanabilir? Hangisi hem kararlı hem nedensel olmayan sisteme karşılık gelir?
4. Ayrık zamanlı bir sinyalde zaman bölgesinde sıfır ekleme (zero-padding) yapmanın DFT spektrumuna etkisini gerçek frekans çözünürlüğü açısından tartışınız.
5. Örneklemeden önce neden mutlaka analog bir *anti-aliasing* alçak geçiren filtre kullanılması gerektiğini açıklayınız.
