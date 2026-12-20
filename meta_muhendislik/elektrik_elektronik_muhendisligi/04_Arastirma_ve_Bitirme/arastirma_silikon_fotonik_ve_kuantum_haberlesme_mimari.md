# ⚡ Silikon Fotonik Entegre Devreler, Kuantum Anahtar Dağıtımı (QKD) ve 6G Terahertz Haberleşme Mimarisi
### *Elektrik-Elektronik Mühendisliği, Fotonik ve Yeni Nesil Haberleşme Sistemleri Monografı (2026+)*

> **Odak Alanı:** Silikon Fotonik (SiPh), Mach–Zehnder Modülatörleri, Kuantum Anahtar Dağıtımı (BB84 / CV-QKD), 6G Terahertz (THz) Kanal Modellemesi ve Yeniden Yapılandırılabilir Akıllı Yüzeyler (RIS)

> *“Bakır iletkenlerin termal ve kapasitif sınırına dayanan modern bilgi işlem ve haberleşme altyapısı, elektronların yerini fotonların aldığı ve güvenliğin hesaplama zorluğundan değil kuantum mekaniğinin doğa yasalarından beslendiği yeni bir mimariye evrilmektedir.”*

---

## 1. Giriş: Elektronik Darboğazdan Fotonik ve Kuantum Çağına

Yarım yüzyılı aşkın süredir mikroelektronik endüstrisine yön veren Moore Yasası, transistör boyutlarının 2 nm düğümlerinin altına inmesiyle fiziksel sınırlarına ulaşmıştır. Ancak veri merkezleri ve yapay zeka kümeleri (AI clusters) için asıl darboğaz artık yalnızca transistör yoğunluğu değil, **ara bağlantı (interconnect) enerji tüketimi ve bant genişliği yoğunluğu**dur. Bakır hatlarda yüksek frekanslarda artan deri etkisi (skin effect) ve dielektrik kayıplar, bit başına harcanan enerjiyi pikojul (pJ/bit) ölçeğinin üzerine itmektedir.

Buna paralel olarak küresel kablosuz haberleşme altyapısı 5G milimetre dalga (mmWave, 24–100 GHz) bandından **6G Terahertz (0.1–10 THz)** bandına doğru genişlemekte; aynı zamanda ölçeklenebilir kuantum bilgisayarların Shor algoritması ile RSA ve eliptik eğri (ECC) şifrelemelerini tehdit etmesi, fiziksel katmanda koşulsuz güvenlik sunan **Kuantum Anahtar Dağıtımı (QKD)** protokollerini kritik altyapı zorunluluğu haline getirmektedir.

Bu monograf, elektrik-elektronik mühendisliğinin üç ileri araştırma eksenini — **Silikon Fotonik Entegre Devreler (PIC)**, **Kuantum Haberleşme (QKD)** ve **6G Terahertz & RIS Mimarisi** — birinci ilkelerden başlayarak matematiksel modeller, donanım mimarileri, karşılaştırmalı performans tabloları ve sayısal simülasyonlarla incelemektedir.

---

## 2. Silikon Fotonik (SiPh) ve Optik Dalga Kılavuzu Fiziği

Silikon fotonik, mevcut CMOS yarı iletken üretim hatlarını (SOI — Silicon-on-Insulator plakaları) kullanarak optik bileşenleri (dalga kılavuzları, modülatörler, çoklayıcılar ve fotodedektörler) doğrudan silikon yonga üzerine entegre etme disiplinidir. Silikonun $1550\ \text{nm}$ telekomünikasyon dalga boyundaki kırılma indisi ($n_{\text{Si}} \approx 3.48$) ile çevreleyen silisyum dioksitin kırılma indisi ($n_{\text{SiO}_2} \approx 1.44$) arasındaki yüksek kontrast ($\Delta n > 2$), ışığın mikrometre altı kesitlerde ($450\ \text{nm} \times 220\ \text{nm}$) sıkıca hapsedilmesine ve $5\ \mu\text{m}$ gibi ultra küçük bükülme yarıçaplarına olanak tanır.

### 2.1. Maxwell Denklemlerinden Dalga Kılavuzu Özmodlarına

Kaynak içermeyen, homojen olmayan dielektrik bir ortamda elektrik alan vektörü $\mathbf{E}(\mathbf{r}, t) = \mathbf{E}(x,y)e^{j(\omega t - \beta z)}$ için Helmholtz vektör dalga denklemi:

$$\nabla_t^2 \mathbf{E}_t + \left(k_0^2 n^2(x,y) - \beta^2\right)\mathbf{E}_t = -\nabla_t \left(\mathbf{E}_t \cdot \frac{\nabla_t n^2}{n^2}\right)$$

Burada $k_0 = 2\pi / \lambda_0$ boş uzay dalga sayısı, $\beta = k_0 n_{\text{eff}}$ yayılım sabiti ve $n_{\text{eff}}$ etkin kırılma indisidir. Tek modlu (single-mode) çalışma koşulu, dalga kılavuzu çekirdek kalınlığı $d$ için normalize frekans parametresi $V$ üzerinden tanımlanır:

$$V = \frac{2\pi d}{\lambda_0}\sqrt{n_{\text{core}}^2 - n_{\text{clad}}^2} < \pi$$

Yüksek hızlı veri iletiminde kromatik dağılım (chromatic dispersion) ve grup indisi $n_g$, darbe genişlemesini belirleyen temel parametrelerdir:

$$n_g(\lambda) = n_{\text{eff}}(\lambda) - \lambda \frac{dn_{\text{eff}}}{d\lambda}, \qquad D(\lambda) = -\frac{\lambda}{c}\frac{d^2 n_{\text{eff}}}{d\lambda^2}$$

### 2.2. Plazma Dağılım Etkisi ve Mach–Zehnder Modülatörü (MZM)

Silikon merkezsimetrik (centrosymmetric) bir kristal yapıya sahip olduğundan doğrusal elektro-optik (Pockels) etki göstermez. Bu nedenle silikon fotonik modülatörlerde kırılma indisi modülasyonu, serbest taşıyıcı yoğunluğunun ($\Delta N_e, \Delta N_h$) değiştirilmesiyle oluşan **Soref–Bennett plazma dağılım etkisi** ile sağlanır ($\lambda = 1550\ \text{nm}$):

$$\Delta n = -\left[8.8 \times 10^{-22} \Delta N_e + 8.5 \times 10^{-18} (\Delta N_h)^{0.8}\right]$$

$$\Delta \alpha = 8.5 \times 10^{-18} \Delta N_e + 6.0 \times 10^{-18} \Delta N_h \quad [\text{cm}^{-1}]$$

Bir ters beslemeli PN eklemi içeren yürüyen dalga Mach–Zehnder Modülatörünün (TW-MZM) çıkış optik gücü, faz farkı $\Delta \phi(V) = \pi V / V_\pi$ cinsinden transfer fonksiyonu ile ifade edilir:

$$P_{\text{out}}(V) = \frac{P_{\text{in}}}{2}\left[1 + \cos\left(\frac{\pi V}{V_\pi} + \phi_0\right)\right] e^{-\alpha L}$$

Burada $V_\pi L$ (genellikle $1.2\text{--}2.5\ \text{V}\cdot\text{cm}$) modülatör verimliliğinin temel kalite ölçütüdür (Figure of Merit). Yeni nesil **İnce Film Lityum Niyobat (TFLN) hibrit silikon** platformları ise Pockels etkisini CMOS ölçeğine taşıyarak $100\ \text{GHz}$ üzeri elektro-optik bant genişliğine ve $V_\pi < 1.5\ \text{V}$ sürücü gerilimlerine ulaşmaktadır.

| Fotonik Platform | Modülasyon Mekanizması | Tipik $V_\pi L$ ($\text{V}\cdot\text{cm}$) | 3-dB Bant Genişliği | İletim Kaybı (dB/cm) | CMOS Uyumluluğu |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **SOI Silikon (SiPh)** | Serbest Taşıyıcı Plazma Dağılımı | 1.5 – 2.5 | 40 – 65 GHz | 0.5 – 1.5 | Çok Yüksek (Tam CMOS) |
| **Silisyum Nitrür ($\text{Si}_3\text{N}_4$)** | Termo-optik / Hibrit PZT | — | < 1 MHz (pasif güçlü) | 0.01 – 0.1 | Yüksek |
| **İnce Film $\text{LiNbO}_3$ (TFLN)** | Doğrusal Pockels Etkisi | 1.8 – 2.8 | > 100 GHz | 0.03 – 0.2 | Orta (Hibrit Bağlama) |
| **İndiyum Fosfür (InP)** | Kuantum Sınırlı Stark (QCSE) | 0.4 – 0.9 | 60 – 80 GHz | 1.5 – 3.0 | Düşük (III-V Monolitik) |

---

## 3. Kuantum Anahtar Dağıtımı (QKD) ve Fiziksel Katman Güvenliği

Klasik açık anahtarlı kriptografi, ayrık logaritma veya büyük tam sayıların çarpanlarına ayrılması gibi problemlerin hesaplama karmaşıklığına dayanır. Buna karşın **Kuantum Anahtar Dağıtımı (QKD)**, bilginin kuantum durumları (tek foton polarizasyonu veya sürekli değişkenli kuadratür fazları) üzerine kodlanması ve **Klonlanamazlık Teoremi (No-Cloning Theorem)** uyarınca bir dinleyicinin (Eve) kuantum kanalını ölçmeden kopyalayamaması ilkesine dayanır.

### 3.1. BB84 Protokolü ve Bilgi-Kuramsal Gizli Anahtar Hızı

Alice rastgele seçtiği iki ortogonal bazdan ($Z = \{|0\rangle, |1\rangle\}$ ve $X = \{|+\rangle, |-\rangle\}$) tek foton durumları hazırlar. Dinleyici Eve yanlış bazda ölçüm yaptığında, durum çökmesi nedeniyle Bob'un ölçümünde %25 oranında **Kuantum Bit Hata Oranı (QBER, $Q$)** oluşur.

Shor–Preskill ve Gottesman–Lo–Lütkenhaus–Preskill (GLLP) güvenlik analizine göre, asimptotik gizli anahtar üretim oranı (Secret Key Rate per pulse):

$$R \ge q \left[ 1 - f(Q)\, h_2(Q) - h_2(Q) \right]$$

Burada $q = 1/2$ baz eşleşme faktörü, $f(Q) \ge 1$ klasik hata düzeltme (LDPC / Cascade) verimlilik katsayısı ve $h_2(x)$ ikili Shannon entropisidir:

$$h_2(x) = -x\log_2 x - (1-x)\log_2(1-x)$$

İdeal hata düzeltme ($f = 1$) varsayımıyla $R > 0$ koşulu $h_2(Q) < 0.5$, yani **$Q < 11\%$** kritik güvenlik eşiğini verir. QBER bu eşiğin üzerine çıktığında kanalda dinleme veya aşırı gürültü olduğu kesinleşir ve anahtar üretimi otomatik olarak sonlandırılır.

### 3.2. Tuzak Durumu (Decoy-State) ve Sürekli Değişkenli (CV-QKD) Mimariler

Gerçek dünya lazerleri ideal tek foton kaynağı değil, Poisson dağılımlı zayıf koherent darbeler (WCP) üretir:

$$P(n|\mu) = e^{-\mu}\frac{\mu^n}{n!}$$

Çok fotonlu darbeler ($n \ge 2$) **Foton Sayısı Bölme (PNS)** saldırısına açıktır. **Decoy-State QKD** protokolü, Alice'in darbe yoğunluğunu rastgele seviyelerde ($\mu, \nu_1, \nu_2$) modüle ederek tek foton verimini ($Y_1$) ve tek foton hata oranını ($e_1$) sıkı biçimde sınırlamasını sağlar. **CV-QKD** ise tek foton dedektörleri (SNSPD) yerine standart silikon fotonik **koherent homodin/heterodin alıcılar** kullandığından mevcut telekom fiber ağlarına çok daha düşük maliyetle entegre edilebilmektedir.

```mermaid
graph LR
    A["Alice: Silikon Fotonik QKD Verici<br/>Lazer + MZM + Decoy Modülatör"] -->|"Kuantum Kanalı (Fiber / Uydu FSO)"| B["Bob: Koherent / SNSPD Alıcı<br/>Rastgele Baz Seçimi"]
    B -->|"Klasik Doğrulanmış Kanal"| C["Eleme (Sifting) & QBER Tahmini"]
    C -->|"QBER < %11"| D["Hata Düzeltme (LDPC) &<br/>Gizlilik Güçlendirme (Toeplitz Hash)"]
    D --> E["Koşulsuz Güvenli Simetrik Anahtar (AES-256 / OTP)"]
```

---

## 4. 6G Terahertz (THz) Kanal Modellemesi ve Akıllı Yüzeyler (RIS)

6G kablosuz sistemler, $1\ \text{Tbps}$ tepe veri hızı, $0.1\ \text{ms}$ altı gecikme ve santimetre altı konumlandırma doğruluğu hedefleriyle **0.1–3 THz** spektrumuna yönelmektedir. Ancak Terahertz dalgaları mikrodalga bantlarına kıyasla iki zorlu fiziksel olguyla karşılaşır: yüksek serbest uzay yayılım kaybı ve atmosferik su buharı ($\text{H}_2\text{O}$) kaynaklı **moleküler soğurma (molecular absorption)**.

### 4.1. Terahertz Yol Kaybı ve Moleküler Soğurma Modeli

Frekans $f$ ve mesafe $d$ için toplam Terahertz yol kaybı, yayılım kaybı ($L_{\text{spread}}$) ve HITRAN spektroskopi veritabanından türetilen moleküler soğurma katsayısı $k_{\text{abs}}(f)$ çarpımıyla verilir:

$$L_{\text{THz}}(f, d) = \left(\frac{4\pi f d}{c}\right)^2 e^{k_{\text{abs}}(f)\, d}$$

Moleküler soğurma yalnızca sinyali zayıflatmakla kalmaz, aynı zamanda ortam moleküllerinin yeniden ışıması yoluyla frekansa bağlı **moleküler gürültü sıcaklığı** oluşturur:

$$T_{\text{mol}}(f, d) = T_0 \left(1 - e^{-k_{\text{abs}}(f)\, d}\right)$$

### 4.2. Yeniden Yapılandırılabilir Akıllı Yüzeyler (RIS) ve Shannon Kapasitesi

THz sinyalleri binalar ve insan bedeni tarafından kolayca engellendiğinden (blokaj), görüş hattı olmayan (NLoS) bağlantıları sürdürmek için $N$ adet pasif metamalzeme elemanından oluşan **Yeniden Yapılandırılabilir Akıllı Yüzeyler (RIS)** kullanılır. Verici-RIS kanalı $\mathbf{h}_1 \in \mathbb{C}^{N \times 1}$, RIS-alıcı kanalı $\mathbf{h}_2 \in \mathbb{C}^{N \times 1}$ ve RIS faz kaydırma matrisi $\mathbf{\Theta} = \text{diag}(\beta_1 e^{j\theta_1}, \dots, \beta_N e^{j\theta_N})$ olmak üzere alınan SNR:

$$\text{SNR}_{\text{RIS}} = \frac{P_t}{\sigma_n^2} \left| \mathbf{h}_2^H \mathbf{\Theta} \mathbf{h}_1 \right|^2$$

Optimal faz hizalaması $\theta_n^* = -\arg(h_{2,n}^* h_{1,n})$ seçildiğinde alınan güç eleman sayısının **karesiyle ($N^2$)** ölçeklenir. Bu özellik, 6G'de enerji tüketimini artırmadan kapsama alanını katlayarak genişletir.

---

## 5. Sayısal Analiz: BB84 Gizli Anahtar Hızı ve THz Yol Kaybı Simülasyonu

Aşağıdaki Python kodu, hem fiber mesafesine bağlı BB84 QKD gizli anahtar hızını hem de 300 GHz bandındaki Terahertz yol kaybını analitik olarak hesaplar:

```python
import math

def binary_entropy(p: float) -> float:
    if p <= 0.0 or p >= 1.0:
        return 0.0
    return -p * math.log2(p) - (1.0 - p) * math.log2(1.0 - p)

def bb84_secret_key_rate(qber: float, ec_eff: float = 1.16) -> float:
    """GLLP asimptotik gizli anahtar oranı (bit/elenmiş darbe)."""
    r = 1.0 - ec_eff * binary_entropy(qber) - binary_entropy(qber)
    return max(0.0, 0.5 * r)

def thz_path_loss_db(freq_ghz: float, dist_m: float, k_abs: float = 0.003) -> float:
    """Terahertz serbest uzay + moleküler soğurma yol kaybı (dB)."""
    c = 3e8
    f = freq_ghz * 1e9
    fspl = (4.0 * math.pi * f * dist_m / c) ** 2
    absorption = math.exp(k_abs * dist_m)
    return 10.0 * math.log10(fspl * absorption)

if __name__ == "__main__":
    print("=== BB84 QBER vs Gizli Anahtar Oranı ===")
    for q in (0.01, 0.03, 0.05, 0.08, 0.10, 0.11):
        print(f"QBER={q*100:4.1f}% -> R={bb84_secret_key_rate(q):.4f} bit/darbe")

    print("\n=== 300 GHz THz Yol Kaybı ===")
    for d in (10, 50, 100, 250):
        print(f"d={d:3d} m -> L={thz_path_loss_db(300.0, d):.2f} dB")
```

---

## 6. Açık Araştırma Problemleri (2026–2035 Ufku)

1. **Monolitik Lazer Entegrasyonu:** Silikon dolaylı bant aralığına sahip olduğundan ışık yayamaz; III-V/Si heterojen bağlama ve kuantum nokta (Quantum Dot) lazerlerin doğrudan 300 mm CMOS plakaları üzerinde düşük maliyetle büyütülmesi halen en kritik üretim problemidir.
2. **Kuantum Tekrarlayıcılar (Quantum Repeaters):** Fiber kayıpları nedeniyle karasal QKD mesafesi ~400–600 km ile sınırlıdır. Kuantum dolanıklık takası (entanglement swapping) ve oda sıcaklığında çalışabilen uzun ömürlü kuantum bellekler küresel Kuantum İnternet için zorunludur.
3. **Yakın Alan (Near-Field) THz Hüzme Odaklama:** 6G ultra büyük anten dizilerinde (XL-MIMO) Fraunhofer mesafesi ($d_F = 2D^2/\lambda$) onlarca metreye çıktığından, klasik düzlemsel dalga varsayımı çökmekte ve küresel dalga tabanlı **hüzme odaklama (beamfocusing)** algoritmaları gerekmektedir.

---

## 7. Kanonik Kaynakça

1. **Chrostowski, L. & Hochberg, M. (2015):** *“Silicon Photonics Design: From Devices to Systems”*, Cambridge University Press.
2. **Soref, R. A. & Bennett, B. R. (1987):** *“Electrooptical effects in silicon”*, IEEE Journal of Quantum Electronics, 23(1), 123–129.
3. **Wang, C. et al. (2018):** *“Integrated lithium niobate electro-optic modulators operating at CMOS-compatible voltages”*, Nature, 562, 101–104.
4. **Bennett, C. H. & Brassard, G. (1984):** *“Quantum cryptography: Public key distribution and coin tossing”*, IEEE International Conference on Computers, Systems and Signal Processing.
5. **Shor, P. W. & Preskill, J. (2000):** *“Simple proof of security of the BB84 quantum key distribution protocol”*, Physical Review Letters, 85(2), 441–444.
6. **Pirandola, S. et al. (2020):** *“Advances in quantum cryptography”*, Advances in Optics and Photonics, 12(4), 1012–1236.
7. **Jornet, J. M. & Akyildiz, I. F. (2011):** *“Channel modeling and capacity analysis for electromagnetic wireless nanonetworks in the terahertz band”*, IEEE Transactions on Wireless Communications, 10(10), 3211–3221.
8. **Di Renzo, M. et al. (2020):** *“Smart radio environments empowered by reconfigurable intelligent surfaces”*, IEEE Journal on Selected Areas in Communications, 38(11), 2450–2525.
9. **Rappaport, T. S. et al. (2019):** *“Wireless communications and applications above 100 GHz: Opportunities and challenges for 6G and beyond”*, IEEE Access, 7, 78729–78757.
