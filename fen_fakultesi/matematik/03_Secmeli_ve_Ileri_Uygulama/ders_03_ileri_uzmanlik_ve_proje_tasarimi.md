[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🔭 İleri Matematik Uzmanlıkları ve Araştırma Projesi Tasarımı

### *Matematik · Kademe 03 Ders ve Uygulama Modülü*

> *“Matematikte mesele yalnızca karmaşık hesaplar yapmak değil, doğru soyutlamayı bularak zor bir problemi şeffaf hale getirmektir.”* — **Alexander Grothendieck (parafraz)**

---

## 1. İleri Uzmanlık İzlekleri (Specialization Tracks)

Kademe 03, çekirdek lisans altyapısını tamamlayan öğrenciyi modern araştırma alanlarına yönlendirir. Dört ana uzmanlık izleği aşağıdaki karşılaştırmalı tabloda özetlenmiştir:

| Uzmanlık İzleği | Kuramsal Çekirdek | Önkoşul Dersler | Başlıca Uygulama ve Araştırma Alanları |
| :--- | :--- | :--- | :--- |
| **Cebirsel Geometri ve Sayılar Kuramı** | Demetler (sheaves), şemalar, kohomoloji, eliptik eğriler | Değişmeli Cebir, Topoloji, Karmaşık Analiz | Langlands Programı, Eliptik Eğri Kriptografisi (ECC), Kodlama Kuramı |
| **Stokastik Kısmi Türevli Denklemler (SPDE)** | Itô hesabı, Brownian hareketi, Sobolev uzayları, dağılımlar | Ölçü Kuramı (Lebesgue), Fonksiyonel Analiz | Kantitatif Finans (Black–Scholes–Merton), Türbülans, İstatistiksel Mekanik |
| **Diferansiyel Geometri ve Riemann Manifoldları** | Tensör alanları, Levi-Civita bağlantısı, eğrilik tensörleri | Çok Değişkenli Analiz, Topoloji, Lineer Cebir | Genel Görelilik, Ricci Akışı, Geometrik Derin Öğrenme |
| **Biçimsel Doğrulama ve Kategori Kuramı** | Bağımlı tip kuramı (Martin-Löf), funktorlar, topoi | Soyut Cebir, Matematiksel Mantık | Lean 4 / Coq ile Teorem İspatı, Güvenli Yazılım Doğrulama |

<!-- uaos:gorsel -->
![Öklid'in Elementleri](../../../assets/lessons/euclid_s_elements.webp)

> **🔎 Kavram Odağı · Öklid'in Elementleri** — Öklid'in Elementleri (bazen: Elementler, Yunanca: Stoicheia) İskenderiyeli Antik Yunan Öklid'e (MÖ. 325–MÖ. 265) atfedilmiş 13 geometri kitabı bütünüdür. Öklid'in Elementler'i, tanımlar, aksiyomlar, önermeler ve bu önermelerin ispatlarından oluşur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C3%96klid%27in_Elementleri)
>
> *Görsel: University of Pennsylvania Museum of Archaeology and Anthropology · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:P.Penn._Museum_inv._E02748_Euclid%27s_Elements_2.5.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Örnek İleri Kuramsal Yapı: Itô Lemması ve Sobolev Uzayları

Stokastik analizde $dX_t = \mu_t \, dt + \sigma_t \, dW_t$ biçimindeki bir Itô süreci için $C^{1,2}$ sınıfından $f(t, X_t)$ fonksiyonunun diferansiyeli, klasik zincir kuralından ikinci mertebe kuadratik varyasyon terimiyle ayrılır:

$$df(t, X_t) = \left(\frac{\partial f}{\partial t} + \mu_t \frac{\partial f}{\partial x} + \frac{1}{2}\sigma_t^2 \frac{\partial^2 f}{\partial x^2}\right) dt + \sigma_t \frac{\partial f}{\partial x} \, dW_t$$

Kısmi türevli denklemlerin zayıf çözümlerinin yaşadığı Sobolev uzayı $W^{k,p}(\Omega)$ ise şu normla donatılır:

$$\|u\|_{W^{k,p}(\Omega)} = \left(\sum_{|\alpha| \le k} \int_{\Omega} |D^{\alpha} u(x)|^p \, dx\right)^{1/p}$$

---

## 3. Bitirme / İleri Uzmanlık Proje Mimarisi

Öğrenciler Kademe 03 sonunda aşağıdaki **iki modelden biriyle** özgün bir araştırma veya biçimsel doğrulama projesi teslim eder:

1. **Model A — Biçimsel İspat Mühendisliği (Lean 4 / Mathlib):** Klasik bir lisansüstü teoremin (örneğin *Brouwer Sabit Nokta Teoremi'nin 1B/2B hali* veya *Sylow Teoremleri'nin alternatif bir uygulaması*) Lean 4 dilinde sıfır `sorry` ile makine-doğrulanmış ispatının yazılması ve belgelenmesi.
2. **Model B — Hesaplamalı ve Analitik PDE/SPDE Çalışması:** Bir doğrusal olmayan PDE'nin (örneğin *Burgers* veya *Black–Scholes* denklemi) zayıf çözüm varlığının teorik olarak gösterilmesi, ardından Python/Julia ile Sonlu Elemanlar (FEM) veya Monte Carlo yakınsama hızının ($O(h^p)$) deneysel olarak kanıtlanması.

### Proje Değerlendirme Rubriği (100 Puan)

| Değerlendirme Ölçütü | Ağırlık | Mükemmel Düzey (90–100%) |
| :--- | :---: | :--- |
| **Matematiksel Titizlik ve İspat Doğruluğu** | %35 | Tüm hipotezler açıkça belirtilmiş, boşluksuz mantıksal akış veya sıfır `sorry` Lean derlemesi |
| **Literatür Bağlamı ve Özgünlük** | %20 | En az 5 hakemli makale/monografiye doğru atıf ve açık araştırma sorusu |
| **Hesaplamalı / Biçimsel Doğrulama Kodu** | %25 | Tekrarlanabilir, test edilmiş, yakınsama hatası veya tip kontrolü doğrulanmış kod deposu |
| **Akademik Sunum ve $\LaTeX$ Dizgisi** | %20 | Dergi kalitesinde $\LaTeX$ makale formatı, temiz diyagramlar ve 15 dakikalık savunma |

---

## 4. İleri Okuma Önerileri

- **Robin Hartshorne**, *Algebraic Geometry* (Springer GTM 52) — Şema kuramının klasik zirvesi.
- **Lawrence C. Evans**, *Partial Differential Equations* (AMS) — Zayıf çözümler, Sobolev uzayları ve enerji yöntemleri.
- **Bernt Øksendal**, *Stochastic Differential Equations* (Springer) — Itô hesabı ve uygulamalarına erişilebilir giriş.
- **Jeremy Avigad et al.**, *Mathematics in Lean* (Açık erişimli) — Lean 4 ile biçimsel matematik geliştirme rehberi.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Kuvvet Yinelemesi ile Baskın Özdeğer

**Problem:** $A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ simetrik matrisinin baskın özdeğerini kuvvet yinelemesiyle bulun ve karakteristik polinomdan elde edilen kesin değerle ($\lambda = (5 + \sqrt{5})/2$) karşılaştırın. Yöntem, bir vektörü tekrar tekrar $A$ ile çarpıp normalleyerek baskın özvektöre yaklaşır; özdeğer Rayleigh oranından okunur.

```python
# UAOS-ornek: kuvvet-yinelemesi
A = [[2, 1], [1, 3]]
v = [1.0, 1.0]
for _ in range(30):
    w = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]]
    norm = (w[0] ** 2 + w[1] ** 2) ** 0.5
    v = [w[0] / norm, w[1] / norm]
Av = [A[0][0] * v[0] + A[0][1] * v[1], A[1][0] * v[0] + A[1][1] * v[1]]
rayleigh = Av[0] * v[0] + Av[1] * v[1]
kesin = (5 + 5 ** 0.5) / 2
print(f"Yaklaşık: {rayleigh:.6f} | Kesin: {kesin:.6f} | Özvektör: ({v[0]:.4f}, {v[1]:.4f})")
```

**Beklenen çıktı:** `Yaklaşık: 3.618034 | Kesin: 3.618034 | Özvektör: (0.5257, 0.8507)`

### Sık yapılan hatalar

- Her matriste yakınsama beklemek: baskın özdeğer mutlak değerce tek olmalı ve başlangıç vektörünün baskın özvektör yönünde bileşeni bulunmalıdır.
- Yakınsama hızını unutmak: hata her adımda yaklaşık $|\lambda_2 / \lambda_1|$ oranıyla küçülür; özdeğerler birbirine yakınsa yöntem yavaşlar.
- Normallemeyi atlamak: vektör bileşenleri üstel büyür ve kayan noktalı aritmetikte taşar.

### Uygulama görevi

Bu matris için $|\lambda_2 / \lambda_1|$ oranını hesaplayın ve altı basamak doğruluk için gereken adım sayısını önceden kestirin. Sonra ters yineleme ile en küçük özdeğeri bulun.

### Bu bölümün kaynakları

- Trefethen, L. N. & Bau, D., *Numerical Linear Algebra*.
- Golub, G. H. & Van Loan, C. F., *Matrix Computations*.
