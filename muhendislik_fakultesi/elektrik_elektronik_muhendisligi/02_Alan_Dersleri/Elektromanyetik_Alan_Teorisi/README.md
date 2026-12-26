# Elektromanyetik Alan Teorisi

Bu ders, vektör analizini kullanarak elektrostatik, magnetostatik ve zamanla değişen elektromanyetik alanları, Maxwell denklemlerini, elektromanyetik dalga yayılımını, sınır koşullarını ve iletim hattı temellerini birinci ilkelerden itibaren kurar.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin Kartezyen, silindirik ve küresel koordinat sistemlerinde gradyan, diverjans ve rotasyonel operatörlerini uygulamalarını; Gauss, Coulomb, Biot-Savart, Ampère ve Faraday yasalarından tam Maxwell denklemlerine ulaşmalarını; düzlem dalgaların yansıma/geçişini, Poynting vektörünü ve iletim hattı empedans uyumunu çözmelerini sağlamaktır.

**Önkoşullar:** Kalkülüs III (Çok Değişkenli), Diferansiyel Denklemler, Fizik II (Elektrik ve Manyetizma).

**Öğrenme Çıktıları:**
1. Diverjans ve Stokes teoremlerini kullanarak integral ve diferansiyel alan yasaları arasında geçiş yapar.
2. Yük dağılımlarından elektrik alan ve potansiyeli, sınır değer problemleri (Laplace/Poisson) ile kapasitansı hesaplar.
3. Akım dağılımlarından manyetik alanı ($\mathbf{B}, \mathbf{H}$), endüktansı ve madde içindeki manyetik sınır koşullarını belirler.
4. Yer değiştirme akımını ($J_d = \partial \mathbf{D}/\partial t$) yorumlayıp zamanla değişen Maxwell denklemlerinden dalga denklemini türetir.
5. Kayıplı/kayıpsız ortamda düzlem dalga yayılımını, deri derinliğini ($\delta$), dik/eğik yansımayı ve Smith abakıyla iletim hattı uyumlamasını çözer.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Vektör Analizi ve Koordinatlar | Kartezyen/silindirik/küresel, $\nabla f$, $\nabla\cdot\mathbf{A}$, $\nabla\times\mathbf{A}$ |
| 2 | İntegral Teoremleri | Çizgi/yüzey/hacim integralleri, Diverjans ve Stokes teoremleri |
| 3 | Elektrostatik Alanlar | Coulomb ve Gauss yasaları, elektrik potansiyel $V$, dipol |
| 4 | Maddede Elektrik Alan ve Kapasitans | Kutuplanma, $\mathbf{D}=\varepsilon\mathbf{E}$, sınır koşulları, görüntü yöntemi |
| 5 | Laplace ve Poisson Denklemleri | Teklik teoremi, değişkenlere ayırma, elektrostatik enerji |
| 6 | Kararlı Akım ve Magnetostatik | Süreklilik denklemi, Biot-Savart, Ampère yasası, vektör potansiyel $\mathbf{A}$ |
| 7 | Manyetik Kuvvet ve Endüktans | Lorentz kuvveti, mıknatıslanma, $\mathbf{B}=\mu\mathbf{H}$, sınır koşulları |
| 8 | Ara Sınav Değerlendirmesi | Elektrostatik, sınır değer problemleri ve magnetostatik |
| 9 | Zamanla Değişen Alanlar | Faraday indüksiyon yasası, Lenz, yer değiştirme akımı |
| 10 | Maxwell Denklemleri ve Dalga Denklemi | Zaman-harmonik (fazör) form, Helmholtz denklemi |
| 11 | Düzlem Dalga Yayılımı | Öz empedans $\eta$, kayıplı ortam, zayıflama ($\alpha$), faz sabiti ($\beta$), deri derinliği |
| 12 | Poynting Teoremi ve Polarizasyon | Elektromanyetik güç akışı, doğrusal/dairesel/eliptik polarizasyon |
| 13 | Yansıma ve Kırılma | Dik/eğik geliş, Fresnel katsayıları, Snell yasası, Brewster açısı |
| 14 | İletim Hatları ve Dalga Kılavuzlarına Giriş | Telgrafçı denklemleri, VSWR, $\Gamma$, Smith abağı özeti |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Diferansiyel Formda Maxwell Denklemleri

$$\nabla \cdot \mathbf{D} = \rho_v \qquad \text{(Gauss Elektrik)}$$
$$\nabla \cdot \mathbf{B} = 0 \qquad \text{(Gauss Manyetik)}$$
$$\nabla \times \mathbf{E} = -\frac{\partial \mathbf{B}}{\partial t} \qquad \text{(Faraday)}$$
$$\nabla \times \mathbf{H} = \mathbf{J} + \frac{\partial \mathbf{D}}{\partial t} \qquad \text{(Ampère-Maxwell)}$$

Doğrusal, izotropik ve homojen ortamda bünye bağıntıları: $\mathbf{D} = \varepsilon\mathbf{E}$, $\mathbf{B} = \mu\mathbf{H}$, $\mathbf{J} = \sigma\mathbf{E}$.

### 3.2 İyi İletkende Deri Derinliği ve Poynting Vektörü

İyi iletken ($\sigma \gg \omega\varepsilon$) için deri derinliği ve ortalama güç yoğunluğu:

$$\delta = \frac{1}{\sqrt{\pi f \mu \sigma}}, \qquad \mathbf{S}_{\text{ort}} = \frac{1}{2}\,\text{Re}\left(\mathbf{E}_s \times \mathbf{H}_s^*\right)$$

### 3.3 İki Ortam Arası Sınır Koşulları

```text
Ortam 1 (ε1, μ1)        E1t = E2t   |   H1t - H2t = Js
------------------------+---------------------------------  (n̂ normal)
Ortam 2 (ε2, μ2)        D1n - D2n = ρs  |   B1n = B2n
```

### 3.4 Düzlem Dalga Dik Geliş Akışı

```mermaid
flowchart LR
    I["Gelen Dalga (Ei, Hi)"] --> B["Sınır (z = 0): η1 -> η2"]
    B --> R["Yansıyan Dalga (Er = Γ·Ei)"]
    B --> T["Geçen Dalga (Et = τ·Ei)"]
```

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Deri Derinliği ve Dielektrik Sınırda Yansıma

**Soru:** (a) $f = 2.4\,\text{GHz}$ frekansta bakır ($\sigma = 5.8 \times 10^7\,\text{S/m}$, $\mu_r = 1$) için deri derinliğini hesaplayınız. (b) Havadan ($\eta_1 = 377\,\Omega$) bağıl geçirgenliği $\varepsilon_r = 4$, $\mu_r = 1$ olan kayıpsız bir dielektrik plakaya dik gelen dalganın yansıma katsayısını ($\Gamma$) ve aktarılan güç yüzdesini bulunuz.

**Çözüm:**
1. Deri derinliği ($\mu = 4\pi \times 10^{-7}\,\text{H/m}$):
   $$\delta = \frac{1}{\sqrt{\pi (2.4 \times 10^9)(4\pi \times 10^{-7})(5.8 \times 10^7)}} \approx 1.35\,\mu\text{m}$$
   GHz frekanslarda akım yalnızca iletken yüzeyinin ilk birkaç mikrometrelik kabuğunda akar.
2. İkinci ortamın öz empedansı:
   $$\eta_2 = \frac{\eta_0}{\sqrt{\varepsilon_r}} = \frac{377}{\sqrt{4}} = 188.5\,\Omega$$
3. Yansıma katsayısı ve güç oranları:
   $$\Gamma = \frac{\eta_2 - \eta_1}{\eta_2 + \eta_1} = \frac{188.5 - 377}{188.5 + 377} = -\frac{1}{3} \approx -0.333$$
   Yansıyan güç oranı $|\Gamma|^2 = \frac{1}{9} \approx \%11.1$, dielektriğe geçen güç oranı $1 - |\Gamma|^2 = \frac{8}{9} \approx \%88.9$'dur.

### 4.2 Doğrulanmış Kısa Python Örneği: VSWR ve Yansıma Hesabı

```python
def line_metrics(z_load, z0=50.0):
    gamma = (z_load - z0) / (z_load + z0)
    mag = abs(gamma)
    vswr = float("inf") if mag >= 1.0 else (1.0 + mag) / (1.0 - mag)
    return gamma, vswr, (1.0 - mag**2) * 100.0

g, vswr, pct = line_metrics(75.0 - 25.0j, 50.0)
print(f"|Gamma|={abs(g):.3f}, VSWR={vswr:.2f}, Aktarilan=%{pct:.1f}")
```

### 4.3 Laboratuvar Senaryosu: Koaksiyel Hat ve SWR Ölçümü

Öğrenciler bir vektör ağ analizörü (VNA) veya simülasyon aracıyla (CST/HFSS/Python) $50\,\Omega$ koaksiyel hatta açık devre, kısa devre ve reaktif yükler bağlayarak geri dönüş kaybını ($S_{11}$), duran dalga oranını (VSWR) ve çeyrek dalga empedans dönüştürücü tasarımını doğrular.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Ulaby, F. T., & Ravaioli, U. (2015). *Fundamentals of Applied Electromagnetics* (7. Baskı). Pearson.
- Cheng, D. K. (1989). *Field and Wave Electromagnetics* (2. Baskı). Addison-Wesley.
- Sadiku, M. N. O. (2018). *Elements of Electromagnetics* (7. Baskı). Oxford University Press.
- Pozar, D. M. (2011). *Microwave Engineering* (4. Baskı). Wiley.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Maxwell'in Ampère yasasına eklediği yer değiştirme akımı ($\partial \mathbf{D}/\partial t$) teriminin paralel plakalı bir kondansatörün AC devresinde yük sürekliliğini nasıl kurtardığını gösteriniz.
2. Dik gelen bir düzlem dalganın mükemmel bir iletken yüzeye çarpması halinde toplam elektrik alanın neden duran dalga (standing wave) oluşturduğunu ve ilk düğüm/karın konumlarını belirtiniz.
3. Brewster açısı nedir? Paralel polarizasyonda yansımanın sıfırlanma koşulunu $\varepsilon_1, \varepsilon_2$ cinsinden yazınız.
4. Bir koaksiyel kablonun karakteristik empedansının iç ($a$) ve dış ($b$) yarıçaplara göre değişimini açıklayınız.
5. Faz hızı ($v_p$) ile grup hızı ($v_g$) arasındaki farkı dispersiyonlu bir ortam veya dalga kılavuzu üzerinden yorumlayınız.
