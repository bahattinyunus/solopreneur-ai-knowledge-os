[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏛️ Matematiksel Aksiyomatik Temeller: ZFC, Peano ve Analize Giriş

### *Matematik · Kademe 01 Ders ve Uygulama Modülü*

> *“Tanrı doğal sayıları yarattı; geri kalan her şey insan eseridir.”* — **Leopold Kronecker**

---

## 1. Birinci İlkeler (First-Principles) Aksiyomatik Mimari

Modern matematik, sezgisel tanımların yol açtığı paradoksları (örneğin Russell Paradoksu: $R = \{x \mid x \notin x\}$) bertaraf etmek için **aksiyomatik sistemler** üzerine inşa edilir. Lisans birinci sınıfın çekirdeğini üç temel kurucu yapı oluşturur:

### 1.1 Zermelo–Fraenkel Küme Kuramı ve Seçim Aksiyomu (ZFC)
Tüm matematiksel nesneler (sayılar, fonksiyonlar, topolojik uzaylar) kümeler olarak kodlanabilir. ZFC'nin kritik ilkeleri arasında **Kaplam Aksiyomu** (iki küme aynı elemanlara sahipse eşittir), **Güç Kümesi Aksiyomu**, **Sonsuzluk Aksiyomu** ve **Seçim Aksiyomu (AC)** yer alır. Seçim Aksiyomu, Zorn Lemması ve İyi Sıralama Teoremi ile mantıksal olarak eşdeğerdir.

### 1.2 Peano Aritmetiği (PA)
Doğal sayılar kümesi $\mathbb{N}$, bir başlangıç elemanı $0$ ve bir ardıl fonksiyonu $S: \mathbb{N} \to \mathbb{N}$ ile tanımlanır:
1. $0 \in \mathbb{N}$ ve hiçbir $n \in \mathbb{N}$ için $S(n) = 0$ değildir.
2. $S$ birebirdir: $S(m) = S(n) \implies m = n$.
3. **Tümevarım Aksiyomu:** $0 \in K$ ve $\forall n (n \in K \Rightarrow S(n) \in K)$ ise $K = \mathbb{N}$.

### 1.3 Gerçel Sayıların Tamlık Aksiyomu ve $\varepsilon$–$\delta$ Limit Tanımı
Rasyonel sayılar $\mathbb{Q}$ sıralı bir cisimdir ancak boşlukludur ($\sqrt{2} \notin \mathbb{Q}$). Gerçel sayılar $\mathbb{R}$, **En Küçük Üst Sınır (Supremum) Özelliğini** sağlayan tek (izomorfizmaya kadar) sıralı tam cisimdir. Analizin kalbi olan Cauchy–Weierstrass limit tanımı:

$$\lim_{x \to c} f(x) = L \iff \forall \varepsilon > 0, \; \exists \delta > 0 \text{ öyle ki } \forall x \in D, \; \left(0 < |x - c| < \delta \implies |f(x) - L| < \varepsilon\right)$$

<!-- uaos:gorsel -->
![Mandelbrot kümesi](../../../assets/lessons/mandelbrot_set.webp)

> **🔎 Kavram Odağı · Mandelbrot kümesi** — Mandelbrot kümesi, Benoit Mandelbrot'un ikinci derece kompleks değişkenli polinomların dinamiklerini açıklamak için geliştirdiği ve incelediği kümedir. Mandelbrot kümesi, karmaşık düzlemin bir fraktal altkümesidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Mandelbrot_k%C3%BCmesi)
>
> *Görsel: Created by Wolfgang Beyer with the program Ultra Fractal 3. · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mandel_zoom_00_mandelbrot_set.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Kavramsal İnşa Akışı (Mermaid Diyagramı)

```mermaid
flowchart TD
    A["ZFC Küme Kuramı<br/>(Aksiyomatik Temel)"] --> B["Peano Aritmetiği (ℕ)<br/>Tümevarım & Ardıl"]
    B --> C["Tam Sayılar (ℤ)<br/>Denklik Sınıfları"]
    C --> D["Rasyonel Sayılar (ℚ)<br/>Kesir Cismi"]
    D --> E["Gerçel Sayılar (ℝ)<br/>Dedekind Kesimleri / Cauchy Dizileri"]
    E --> F["Analiz: ε-δ Limit, Süreklilik,<br/>Türev & Riemann İntegrali"]
    E --> G["Lineer Cebir: ℝⁿ Vektör Uzayları<br/>ve Lineer Dönüşümler"]
```

---

## 3. Çözümlü İspat: $\mathbb{R}$'nin Arşimet Özelliği ve $\varepsilon$–$\delta$ Süreklilik

### Teorem (Arşimet Özelliği)
Her $x \in \mathbb{R}$ için $n > x$ koşulunu sağlayan bir $n \in \mathbb{N}$ vardır.

**İspat (Çelişkiyle ve Tamlık Aksiyomuyla):**
Varsayalım ki öyle bir $x \in \mathbb{R}$ vardır ki her $n \in \mathbb{N}$ için $n \le x$ olsun. Bu durumda $\mathbb{N}$ boş olmayan ve üstten sınırlı bir gerçel alt kümedir. $\mathbb{R}$'nin **Tamlık Aksiyomu** gereği $\alpha = \sup \mathbb{N} \in \mathbb{R}$ mevcuttur.

$\alpha - 1 < \alpha$ olduğundan, $\alpha - 1$ sayısı $\mathbb{N}$ için bir üst sınır olamaz. Dolayısıyla $\alpha - 1 < m$ sağlayan en az bir $m \in \mathbb{N}$ bulunmalıdır. Eşitsizliğin her iki yanına $1$ eklersek:

$$\alpha < m + 1$$

Ancak $m \in \mathbb{N} \implies m + 1 \in \mathbb{N}$ olduğundan, $\alpha$'nın $\mathbb{N}$ için üst sınır olmasıyla çelişki elde edilir. O halde varsayım yanlıştır ve Arşimet Özelliği doğrudur. $\blacksquare$

### Uygulama: $f(x) = x^2$ Fonksiyonunun $c = 3$ Noktasında Sürekliliği
Keyfi $\varepsilon > 0$ verilsin. $|x^2 - 9| = |x - 3|\cdot|x + 3| < \varepsilon$ olmasını istiyoruz. Önce $\delta \le 1$ seçelim; böylece $|x - 3| < 1 \implies 2 < x < 4 \implies |x + 3| < 7$ olur. Şimdi $\delta = \min\left(1, \frac{\varepsilon}{7}\right)$ seçersek:

$$|x - 3| < \delta \implies |x^2 - 9| = |x - 3|\cdot|x + 3| < \frac{\varepsilon}{7} \cdot 7 = \varepsilon$$

Böylece $\lim_{x \to 3} x^2 = 9$ ispatlanmış olur. $\blacksquare$

---

## 4. Çekirdek Başvuru Kaynakları

- **Terence Tao**, *Analysis I* (Texts and Readings in Mathematics, Springer) — Peano aksiyomlarından başlayarak $\mathbb{R}$'nin sıfırdan inşası.
- **Michael Spivak**, *Calculus* (Publish or Perish) — $\varepsilon$–$\delta$ analizine geçiş için klasik ve derinlikli lisans kaynağı.
- **Sheldon Axler**, *Linear Algebra Done Right* (Springer) — Determinantsız, saf vektör uzayı ve lineer dönüşüm perspektifi.
- **Paul R. Halmos**, *Naive Set Theory* (Springer) — ZFC aksiyomlarının sezgisel ama titiz özeti.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Genişletilmiş Öklid Algoritması ve Bézout Özdeşliği

**Problem:** $\gcd(240, 46)$ değerini ve $240x + 46y = \gcd(240, 46)$ eşitliğini sağlayan tam sayıları bulun. Ardından aynı algoritmayla 17'nin 3120 modundaki çarpımsal tersini hesaplayın. Bézout özdeşliği, en büyük ortak bölenin iki sayının tam sayı katsayılı doğrusal bileşimi olarak yazılabildiğini söyler; algoritma bu katsayıları kalanlarla birlikte taşır.

```python
# UAOS-ornek: genisletilmis-oklid
def genisletilmis_oklid(a, b):
    x0, y0, x1, y1 = 1, 0, 0, 1
    while b:
        q = a // b
        a, b = b, a - q * b
        x0, x1 = x1, x0 - q * x1
        y0, y1 = y1, y0 - q * y1
    return a, x0, y0
g, x, y = genisletilmis_oklid(240, 46)
_, ters, _ = genisletilmis_oklid(17, 3120)
print(f"ebob: {g} | 240·({x}) + 46·({y}) = {240 * x + 46 * y} | 17⁻¹ mod 3120: {ters % 3120}")
```

**Beklenen çıktı:** `ebob: 2 | 240·(-9) + 46·(47) = 2 | 17⁻¹ mod 3120: 2753`

### Sık yapılan hatalar

- Katsayıların tek olduğunu sanmak: $(x, y)$ bir çözümse $(x + 46k/g,\; y - 240k/g)$ de çözümdür.
- Ters elemanın her zaman var olduğunu varsaymak: $a$'nın $n$ modunda tersi ancak $\gcd(a, n) = 1$ ise vardır.
- Algoritmanın sonlandığını kanıtlamadan kullanmak: kalanlar kesin azalan negatif olmayan tam sayılardır; sonlanma iyi sıralama ilkesinden gelir.

### Uygulama görevi

Döngü değişmezini yazın ($a_0 x_0 + b_0 y_0 = a$ her adımda korunur) ve tümevarımla kanıtlayın. Sonra $240x + 46y = 10$ denkleminin tüm tam sayı çözümlerini parametrik olarak verin.

### Bu bölümün kaynakları

- Burton, D. M., *Elementary Number Theory*.
- Knuth, D. E., *The Art of Computer Programming, Vol. 2: Seminumerical Algorithms*, bölüm 4.5.2.
