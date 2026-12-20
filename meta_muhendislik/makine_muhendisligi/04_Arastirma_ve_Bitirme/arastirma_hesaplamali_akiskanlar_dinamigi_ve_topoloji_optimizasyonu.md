# ⚙️ Hesaplamalı Akışkanlar Dinamiği (CFD), Türbülans Modelleri ve Eklemeli İmalatta Topoloji Optimizasyonu
### *Makine Mühendisliği, Termo-Akışkanlar ve Hesaplamalı Mekanik Monografı (2026+)*

> **Odak Alanı:** Navier–Stokes Denklemleri, RANS / LES / DNS Türbülans Modellemesi, Sonlu Hacimler Yöntemi (FVM), SIMP Topoloji Optimizasyonu ve Metal Eklemeli İmalat (LPBF)

> *“Doğada hiçbir ağaç gereksiz odun, hiçbir kemik gereksiz kalsiyum taşımaz; hesaplamalı mekanik ve topoloji optimizasyonu, mühendisliği katı geometrik kalıplardan kurtarıp doğrudan fizik yasalarının dikte ettiği optimal formlara ulaştırır.”*

---

## 1. Giriş: Hesaplamalı Mühendisliğin İki Temel Sütunu

Modern makine mühendisliği; havacılık türbin kanatçıklarından hipersonik nozullara, elektrikli araç batarya soğutma plakalarından biyomedikal titanyum implantlara kadar her alanda iki hesaplamalı disiplinin birleşimine dayanır: **Hesaplamalı Akışkanlar Dinamiği (CFD)** ve **Yapısal Topoloji Optimizasyonu**. Geleneksel “tasarla–üret–test et” döngüsü, yerini fizik tabanlı dijital ikizlere ve türetken tasarıma (generative design) bırakmıştır.

Bu monograf; sıkıştırılamaz ve sıkıştırılabilir akışlarda **Navier–Stokes denklemlerinin sayısal çözümünü**, Kolmogorov enerji kaskadı çerçevesinde **RANS–LES–DNS türbülans hiyerarşisini**, **SIMP (Solid Isotropic Material with Penalization)** tabanlı yapısal optimizasyon formülasyonunu ve elde edilen organik geometrilerin **Lazer Toz Yatağı Ergime (LPBF)** ile üretilebilirlik kısıtlarını derinlemesine analiz etmektedir.

---

## 2. Akışkanlar Mekaniğinin Korunum Denklemleri ve Sonlu Hacimler (FVM)

Sürekli ortam hipotezi altında, Newtonyen bir akışkanın kütle, momentum ve enerji korunumu kısmi diferansiyel denklemler sistemiyle tanımlanır.

### 2.1. Navier–Stokes Denklemleri (Korunum Formu)

Süreklilik (kütle korunumu) ve momentum denklemleri:

$$\frac{\partial \rho}{\partial t} + \nabla \cdot (\rho \mathbf{u}) = 0$$

$$\frac{\partial (\rho \mathbf{u})}{\partial t} + \nabla \cdot (\rho \mathbf{u} \otimes \mathbf{u}) = -\nabla p + \nabla \cdot \boldsymbol{\tau} + \rho \mathbf{g}$$

Burada viskoz gerilme tensörü $\boldsymbol{\tau}$, dinamik viskozite $\mu$ ve Stokes hipotezi ($\lambda = -\frac{2}{3}\mu$) ile:

$$\boldsymbol{\tau} = \mu \left(\nabla \mathbf{u} + (\nabla \mathbf{u})^T\right) - \frac{2}{3}\mu (\nabla \cdot \mathbf{u})\mathbf{I}$$

Sıkıştırılamaz akışlarda ($\nabla \cdot \mathbf{u} = 0$) hız-basınç eşleşmesi (pressure-velocity coupling), **SIMPLE** (Semi-Implicit Method for Pressure-Linked Equations) veya geçici akışlarda **PISO / PIMPLE** algoritmalarıyla basınç Poisson denklemi üzerinden çözülür:

$$\nabla^2 p' = \frac{\rho}{\Delta t} \nabla \cdot \mathbf{u}^*$$

### 2.2. Sayısal Kararlılık ve Courant–Friedrichs–Lewy (CFL) Koşulu

Açık (explicit) zaman integrasyonunda sayısal dalga hızının fiziksel akış hızını yakalayabilmesi için **CFL sayısı** sınırlandırılmalıdır:

$$\text{Co} = \frac{|\mathbf{u}| \Delta t}{\Delta x} \le 1$$

Konveksiyon terimlerinin ayrıklaştırılmasında birinci mertebe yukarı akış (First-Order Upwind) şeması kararlı olmakla birlikte yüksek **sayısal difüzyon** üretir; bu nedenle mühendislik analizlerinde ikinci mertebe yukarı akış (SOU), QUICK veya akı sınırlayıcılı **TVD (Total Variation Diminishing)** şemaları tercih edilir.

---

## 3. Türbülans Fiziği ve RANS – LES – DNS Hiyerarşisi

Yüksek Reynolds sayılarında ($Re = \rho U L / \mu \gg 1$), akış kararsızlaşarak çok ölçekli, üç boyutlu ve kaotik girdap yapıları üretir. **Kolmogorov'un 1941 hipotezine (K41)** göre kinetik enerji büyük girdaplardan küçük girdaplara aktarılır ve en küçük ölçekte (Kolmogorov uzunluk ölçeği $\eta$) viskozite ile ısıya dönüşür:

$$\eta = \left(\frac{\nu^3}{\varepsilon}\right)^{1/4}, \qquad \frac{L}{\eta} \sim Re^{3/4}$$

Üç boyutlu bir akışta tüm ölçekleri doğrudan çözmek (**DNS — Direct Numerical Simulation**) için gereken ağ hücresi sayısı $N_{\text{DNS}} \propto Re^{9/4}$ ve toplam hesaplama maliyeti zaman adımlarıyla birlikte $Re^3$ ile ölçeklenir. Örneğin bir yolcu uçağı kanadında ($Re \approx 10^7$) DNS günümüz süperbilgisayarlarıyla dahi imkansızdır.

### 3.1. Reynolds Ortalamalı Navier–Stokes (RANS) ve Boussinesq Hipotezi

Hız alanı ortalama ve salınım bileşenlerine ayrılır: $u_i = \bar{u}_i + u_i'$. Ortalaması alınmış momentum denkleminde yeni bilinmeyen olarak **Reynolds gerilme tensörü** $-\rho \overline{u_i' u_j'}$ ortaya çıkar (**Kapanma Problemi**). Boussinesq hipotezi bu tensörü türbülans viskozitesi $\mu_t$ ile modeller:

$$-\rho \overline{u_i' u_j'} = \mu_t \left(\frac{\partial \bar{u}_i}{\partial x_j} + \frac{\partial \bar{u}_j}{\partial x_i}\right) - \frac{2}{3}\rho k \delta_{ij}$$

Endüstride en yaygın kullanılan **Menter $k\text{--}\omega$ SST (Shear Stress Transport)** modeli, sınır tabakada ($y^+ < 1$) $k\text{--}\omega$ modelinin hassasiyetini serbest akışta $k\text{--}\varepsilon$ modelinin kararlılığıyla birleştirir.

### 3.2. Büyük Girdap Benzetimi (LES) ve Alt-Ağ (SGS) Modelleri

LES, uzamsal bir filtre ile büyük enerji taşıyan girdapları doğrudan çözer, yalnızca izotropik küçük ölçekleri Smagorinsky veya dinamik Germano alt-ağ (SGS) modelleriyle yakınsar:

$$\nu_{\text{sgs}} = (C_s \Delta)^2 |\bar{S}|, \qquad |\bar{S}| = \sqrt{2 \bar{S}_{ij} \bar{S}_{ij}}$$

| Türbülans Yaklaşımı | Çözülen Ölçekler | Modellenen Ölçekler | Ağ Maliyeti ($Re$ Bağımlılığı) | Tipik Endüstriyel Kullanım |
| :--- | :--- | :--- | :---: | :--- |
| **RANS ($k\text{--}\omega$ SST)** | Yalnızca ortalama akış | Tüm türbülans spektrumu | $\sim Re^{0.2\text{--}0.5}$ | Kanat aerodinamiği, pompa, ısı eşanjörü |
| **DES / DDES (Hibrit)** | Ayrılmış bölgede büyük girdaplar | Sınır tabaka RANS, iz bölgesi SGS | $\sim Re^{1.2}$ | Araç aerodinamiği, iniş takımı gürültüsü |
| **LES (Wall-Resolved)** | Büyük ve atalet aralığı girdapları | Yalnızca küçük alt-ağ girdapları | $\sim Re^{1.8}$ | Yanma odaları, aeroakustik, türbin soğutma |
| **DNS** | Tüm ölçekler ($L \to \eta$) | Hiçbiri (tam çözüm) | $\sim Re^{9/4}$ | Temel türbülans fiziği ve model kalibrasyonu |

---

## 4. Yapısal Topoloji Optimizasyonu ve SIMP Formülasyonu

Topoloji optimizasyonu, belirli bir tasarım hacmi $\Omega$ içinde yükleme ve sınır koşulları altında en yüksek rijitliği (en düşük uyumluluk / minimum compliance) sağlayan malzeme dağılımını $\rho(\mathbf{x}) \in [0, 1]$ bulur.

### 4.1. Matematiksel Optimizasyon Problemi

Sonlu elemanlar (FEM) ayrıklaştırmasıyla **SIMP (Solid Isotropic Material with Penalization)** yöntemi, her elemanın elastisite modülünü ceza üssü $p \ge 3$ ile ara yoğunluklardan uzaklaştırır:

$$E_e(\rho_e) = E_{\min} + \rho_e^p (E_0 - E_{\min})$$

Minimum uyumluluk (maksimum rijitlik) problemi:

$$\min_{\boldsymbol{\rho}} \; c(\boldsymbol{\rho}) = \mathbf{U}^T \mathbf{K}(\boldsymbol{\rho}) \mathbf{U} = \sum_{e=1}^{N} E_e(\rho_e)\, \mathbf{u}_e^T \mathbf{k}_0 \mathbf{u}_e$$

Kısıtlar:
$$\mathbf{K}(\boldsymbol{\rho})\mathbf{U} = \mathbf{F}, \qquad \frac{V(\boldsymbol{\rho})}{V_0} \le f, \qquad 0 < \rho_{\min} \le \rho_e \le 1$$

### 4.2. Duyarlılık Analizi (Adjoint Sensitivity) ve Dama Tahtası Filtresi

Uyumluluk fonksiyonunun her eleman yoğunluğuna göre türevi (adjoint yöntemiyle ek denklem çözmeden):

$$\frac{\partial c}{\partial \rho_e} = -p \rho_e^{p-1} (E_0 - E_{\min})\, \mathbf{u}_e^T \mathbf{k}_0 \mathbf{u}_e$$

Sayısal kararsızlık olan **dama tahtası (checkerboard)** etkisini ve ağ bağımlılığını önlemek için yoğunluk veya duyarlılık koni filtresi uygulanır:

$$\widehat{\frac{\partial c}{\partial \rho_e}} = \frac{1}{\max(\gamma, \rho_e) \sum_{i \in N_e} H_{ei}} \sum_{i \in N_e} H_{ei} \rho_i \frac{\partial c}{\partial \rho_i}, \qquad H_{ei} = \max(0, r_{\min} - \text{dist}(e, i))$$

---

## 5. Metal Eklemeli İmalat (LPBF) ve Üretilebilirlik Kısıtları (DfAM)

Topoloji optimizasyonu ile elde edilen kafes ve organik geometriler geleneksel talaşlı imalatla üretilemez; **Lazer Toz Yatağı Ergime (LPBF / SLM)** teknolojisi ile katman katman üretilir. Ancak LPBF sürecinin kritik termomekanik kısıtları vardır:

1. **Çıkıntı Açısı (Overhang Constraint):** Destek yapısı olmadan basılabilecek kritik açı tipik olarak $\alpha_{\text{crit}} \approx 45^\circ$’dir. Destek yapılarının azaltılması için çıkıntı filtresi doğrudan topoloji optimizasyon döngüsüne eklenir.
2. **Artık Gerilme ve Çarpılma:** Lazerin $10^5\text{--}10^6\ \text{K/s}$ soğuma hızı yüksek termal gradyanlar ve artık çekme gerilmeleri oluşturur; üretim öncesi **içsel gerinim (inherent strain)** simülasyonu ile ön-telafi (pre-distortion) uygulanır.
3. **Yorulma Ömrü ve Gözeneklilik:** Anahtar deliği (keyhole) ve yetersiz ergime (lack-of-fusion) gözenekleri yorulma çatlağı başlatıcısıdır; kritik havacılık parçalarında **Sıcak İzostatik Presleme (HIP)** uygulanır.

```python
import numpy as np

def simp_sensitivity_step(densities: np.ndarray, elem_energies: np.ndarray,
                          vol_frac: float, p: float = 3.0, move: float = 0.2) -> np.ndarray:
    """Optimality Criteria (OC) tek adım yoğunluk güncellemesi."""
    dc = -p * (densities ** (p - 1.0)) * elem_energies
    l1, l2 = 0.0, 1e9
    x_new = densities.copy()
    while (l2 - l1) / (l1 + l2 + 1e-12) > 1e-4:
        lmid = 0.5 * (l1 + l2)
        cand = densities * np.sqrt(np.maximum(1e-12, -dc / lmid))
        x_new = np.clip(cand, np.maximum(1e-3, densities - move), np.minimum(1.0, densities + move))
        if x_new.mean() > vol_frac:
            l1 = lmid
        else:
            l2 = lmid
    return x_new
```

---

## 6. Açık Araştırma Problemleri

1. **Fizik Bilgili Sinir Ağları (PINNs) ve Nöral Operatörler (FNO):** Klasik FVM çözücülerinin saatler süren 3B türbülanslı akış çözümlerini Fourier Neural Operator (FNO) ve Graph Neural Networks (GNN) ile milisaniye seviyesinde yakınsamak.
2. **Çoklu Fizik (Termo-Akışkan-Yapısal) Topoloji Optimizasyonu:** Isı transferi, basınç düşüşü ve mekanik yükleri tek bir eşlenik optimizasyon probleminde çözen roket rejeneratif soğutma kanalları tasarımı.

---

## 7. Kanonik Kaynakça

1. **Pope, S. B. (2000):** *“Turbulent Flows”*, Cambridge University Press.
2. **Versteeg, H. K. & Malalasekera, W. (2007):** *“An Introduction to Computational Fluid Dynamics: The Finite Volume Method”*, Pearson.
3. **Menter, F. R. (1994):** *“Two-equation eddy-viscosity turbulence models for engineering applications”*, AIAA Journal, 32(8), 1598–1605.
4. **Bendsøe, M. P. & Sigmund, O. (2003):** *“Topology Optimization: Theory, Methods and Applications”*, Springer.
5. **Sigmund, O. (2001):** *“A 99 line topology optimization code written in Matlab”*, Structural and Multidisciplinary Optimization, 21(2), 120–127.
6. **DebRoy, T. et al. (2018):** *“Additive manufacturing of metallic components – Process, structure and properties”*, Progress in Materials Science, 92, 112–224.
7. **Li, Z. et al. (2021):** *“Fourier Neural Operator for Parametric Partial Differential Equations”*, ICLR.
8. **Ferziger, J. H., Perić, M. & Street, R. L. (2020):** *“Computational Methods for Fluid Dynamics”*, Springer.
