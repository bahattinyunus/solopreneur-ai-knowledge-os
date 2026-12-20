# 💊 Yapay Zeka Destekli Moleküler İlaç Keşfi, Protein Katlanması ve PBPK Farmakokinetik Modelleme
### *Eczacılık, Farmasötik Kimya ve Hesaplamalı Farmakoloji Monografı (2026+)*

> **Odak Alanı:** AlphaFold3 / Difüzyon Tabanlı De Novo Molekül Tasarımı, Serbest Bağlanma Enerjisi (FEP), ADMET Tahmini ve Fizyoloji Tabanlı Farmakokinetik (PBPK) Modelleme

> *“İlaç keşfi, yaklaşık $10^{60}$ olası küçük organik molekül içeren kimyasal uzayda hem hedef proteine pikomolar afiniteyle bağlanan hem de insan organizmasında toksik olmadan hedefine ulaşan tek bir anahtarı bulma sanatıdır.”*

---

## 1. Giriş: Eroom Yasası'nı Kırmak

İlaç geliştirme endüstrisi on yıllardır **Eroom Yasası** (Moore Yasası'nın tersi) ile yüzleşmektedir: her yeni ilacın Ar-Ge maliyeti ortalama 2–2.6 milyar dolara, geliştirme süresi 10–15 yıla çıkmış; Faz I klinik deneylere giren adayların yaklaşık **%90'ı** etkinlik yetersizliği veya öngörülemeyen toksisite nedeniyle başarısız olmuştur.

Yapısal biyoloji, geometrik derin öğrenme (SE(3)-eşdeğişken graf ağları ve difüzyon modelleri) ile **Fizyoloji Tabanlı Farmakokinetik (PBPK)** simülasyonlarının birleşimi; aday molekül keşfini deneme-yanılma taramasından rasyonel, çok amaçlı *in silico* mühendisliğe dönüştürmektedir.

---

## 2. Yapısal Biyoloji, Bağlanma Termodinamiği ve De Novo Tasarım

Bir ligandın ($L$) hedef proteine ($P$) bağlanma dengesi $P + L \rightleftharpoons PL$, ayrışma sabiti $K_d$ ve **Gibbs serbest bağlanma enerjisi** $\Delta G_{\text{bind}}$ ile nicelenir:

$$\Delta G_{\text{bind}} = RT \ln K_d = \Delta H_{\text{bind}} - T\Delta S_{\text{bind}}$$

Oda sıcaklığında ($T = 298\ \text{K}$) $1.36\ \text{kcal/mol}$’lük bir $\Delta G$ iyileşmesi bağlanma afinitesinde ($K_d$) **10 kat** artışa karşılık gelir. İlaç tasarımında **entalpi-entropi telafisi** (bir hidrojen bağı eklenirken konformasyonel entropinin kaybedilmesi) optimizasyonu zorlaştıran temel fizikokimyasal olgudur.

### 2.1. Serbest Enerji Pertürbasyonu (FEP) ve Alkimyasal Döngü

İki benzer ligand ($A$ ve $B$) arasındaki bağıl bağlanma serbest enerjisi $\Delta\Delta G_{A \to B}$, Zwanzig denklemi ve moleküler dinamik (MD) simülasyonları üzerinden **FEP** ile $1\ \text{kcal/mol}$ doğruluğuna yakın hesaplanabilir:

$$\Delta G_{A \to B} = -k_B T \ln \left\langle \exp\left(-\frac{U_B(\mathbf{r}) - U_A(\mathbf{r})}{k_B T}\right) \right\rangle_A$$

### 2.2. Geometrik Derin Öğrenme ve Üretken Molekül Modelleri

- **AlphaFold3 & RoseTTAFold All-Atom:** Yalnızca tekil protein zincirlerini değil; protein–ligand, protein–DNA/RNA ve antikor–antijen komplekslerini tek bir difüzyon mimarisiyle atomik çözünürlükte tahmin eder.
- **SE(3)-Eşdeğişken Difüzyon Modelleri:** Hedef proteinin 3B bağlanma cebini koşullandırma bilgisi olarak alarak, doğrudan cep geometrisine uyumlu yeni molekül iskeletleri (*de novo* scaffold) üretir.

---

## 3. Farmakokinetik (PK), ADMET ve Çok Bölmeli PBPK Modelleme

Yüksek bağlanma afinitesi tek başına bir molekülü ilaç yapmaz. Bir adayın oral biyoyararlanımı ve güvenlik profili **ADMET** (Emilim, Dağılım, Metabolizma, Atılım, Toksisite) ve **Lipinski Beş Kuralı** ($\text{MW} \le 500$, $\log P \le 5$, $\text{HBD} \le 5$, $\text{HBA} \le 10$) ile değerlendirilir.

### 3.1. Klasik Kompartman ve Michaelis–Menten Eliminasyonu

Tek kompartmanlı doğrusal modelde plazma ilaç konsantrasyonu $C(t)$, dağılım hacmi $V_d$ ve klirens $CL$ cinsinden $C(t) = \frac{D}{V_d} e^{-(CL/V_d)t}$ izler. Ancak sitokrom P450 (CYP3A4, CYP2D6) karaciğer enzimleri doygunluğa ulaştığında eliminasyon doğrusal olmayan **Michaelis–Menten kinetiğine** geçer:

$$\frac{dC}{dt} = -\frac{V_{\max} C}{K_m + C}$$

### 3.2. Fizyoloji Tabanlı Farmakokinetik (PBPK) Denklem Sistemi

PBPK modelleri insan vücudunu gerçek anatomik organ hacimleri ($V_i$) ve kan akış hızlarıyla ($Q_i$) temsil eder. Perfüzyon sınırlı (perfusion-limited) her organ $i$ için kütle dengesi:

$$V_i \frac{dC_i}{dt} = Q_i \left(C_{\text{art}} - \frac{C_i}{K_{p,i}}\right) - CL_{\text{int},i} f_{u,i} \frac{C_i}{K_{p,i}}$$

Burada $K_{p,i}$ doku/plazma dağılım katsayısı, $f_{u,i}$ serbest (proteine bağlanmamış) ilaç kesri ve $CL_{\text{int},i}$ intrinsik metabolik klirens hızıdır. FDA ve EMA, pediatrik doz tahmini ve ilaç-ilaç etkileşimi (DDI) değerlendirmelerinde PBPK simülasyonlarını resmi düzenleyici kanıt olarak kabul etmektedir.

| Değerlendirme Aşaması | Geleneksel Yaklaşım | Hesaplamalı / AI Yaklaşımı | Tipik Süre Kazancı |
| :--- | :--- | :--- | :---: |
| **Hedef Yapı Belirleme** | X-Işını Kristalografi / Cryo-EM (6–18 ay) | AlphaFold3 / DiffDock (dakika–saat) | > 100× |
| **Öncü Molekül Keşfi** | Yüksek Verimli Tarama (HTS, 1M bileşik) | SE(3) Difüzyon + Aktif Öğrenme | 5–10× |
| **Afinite Optimizasyonu** | Yüzlerce analog sentezi | FEP+ / Alkimyasal MD | 3–5× |
| **İlk İnsan Dozu (FIH)** | Hayvan allometrik ölçekleme | Çoklu Organ PBPK + QSP | Klinik riskte %30–40 azalma |

---

## 4. Sayısal Simülasyon: İki Kompartmanlı Oral İlaç Plazma Profili

```python
import numpy as np

def simulate_oral_pk(dose_mg: float, ka: float, ke: float, vd_l: float,
                     f_bio: float = 0.85, hours: int = 24) -> tuple[np.ndarray, np.ndarray]:
    """Bateman fonksiyonu ile oral doz sonrası plazma konsantrasyonu (mg/L)."""
    t = np.linspace(0.0, hours, 241)
    c = (f_bio * dose_mg * ka) / (vd_l * (ka - ke)) * (np.exp(-ke * t) - np.exp(-ka * t))
    return t, c

if __name__ == "__main__":
    t, c = simulate_oral_pk(dose_mg=500, ka=1.2, ke=0.14, vd_l=35.0)
    idx_max = int(np.argmax(c))
    auc = float(np.trapezoid(c, t))
    print(f"Cmax={c[idx_max]:.2f} mg/L @ Tmax={t[idx_max]:.2f} saat | AUC_0-24={auc:.2f} mg·saat/L")
```

---

## 5. Açık Araştırma Problemleri

1. **İlaçlanamaz (Undruggable) Hedefler ve PROTAC'lar:** Düz yüzeyli protein-protein etkileşimlerini ve intrinsik olarak düzensiz proteinleri (IDP) hedefleyen bifonksiyonel protein yıkıcıların (PROTAC / moleküler yapıştırıcılar) *in silico* tasarımı.
2. **İdiyosenkratik İlaç Kaynaklı Karaciğer Hasarı (DILI):** Klinik Faz III'te bile ortaya çıkabilen immün aracılı toksisitelerin çoklu-omik + organoid verisiyle erken tahmini.

---

## 6. Kanonik Kaynakça

1. **Abramson, J. et al. (2024):** *“Accurate structure prediction of biomolecular interactions with AlphaFold 3”*, Nature, 630, 493–500.
2. **Lipinski, C. A. et al. (2001):** *“Experimental and computational approaches to estimate solubility and permeability in drug discovery and development settings”*, Advanced Drug Delivery Reviews, 46, 3–26.
3. **Wang, L. et al. (2015):** *“Accurate and reliable prediction of relative ligand binding potency in prospective drug discovery by way of a modern free-energy calculation protocol”*, JACS, 137(7), 2695–2703.
4. **Rowland, M. & Tozer, T. N. (2011):** *“Clinical Pharmacokinetics and Pharmacodynamics: Concepts and Applications”*, Lippincott Williams & Wilkins.
5. **Jones, H. M. & Rowland-Yeo, K. (2013):** *“Basic concepts in physiologically based pharmacokinetic modeling in drug discovery and development”*, CPT: Pharmacometrics & Systems Pharmacology, 2(8), e63.
6. **Stokes, J. M. et al. (2020):** *“A deep learning approach to antibiotic discovery”*, Cell, 180(4), 688–702.
7. **Scannell, J. W. et al. (2012):** *“Diagnosing the decline in pharmaceutical R&D efficiency”*, Nature Reviews Drug Discovery, 11, 191–200.
8. **Békés, M., Langley, D. R. & Crews, C. M. (2022):** *“PROTAC targeted protein degraders: the past is prologue”*, Nature Reviews Drug Discovery, 21, 181–200.
