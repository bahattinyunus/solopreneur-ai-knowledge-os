# 🕸️ Algoritmik Toplum, Sosyal Ağ Kutuplaşması ve Hesaplamalı Sosyal Bilimler
### *Sosyoloji, Ağ Kuramı ve Hesaplamalı Sosyal Bilimler Monografı (2026+)*

> **Odak Alanı:** Hesaplamalı Sosyal Bilimler (CSS), Homofili ve Yankı Odaları, DeGroot / Friedkin–Johnsen Görüş Dinamikleri, Gözetim Kapitalizmi ve Algoritmik Tabakalaşma

> *“Klasik sosyoloji sanayi toplumunu fabrikalar, sınıflar ve bürokrasi üzerinden çözümledi; yirmi birinci yüzyıl sosyolojisi ise toplumsal gerçekliğin öneri algoritmaları, dijital ağ topolojileri ve büyük ölçekli etkileşim verileri içinde nasıl yeniden üretildiğini anlamak zorundadır.”*

---

## 1. Giriş: Sosyolojide Hesaplamalı Dönüşüm

Yirminci yüzyılda sosyolojik araştırma ya küçük ölçekli derin etnografik gözlemlere ya da seyrek aralıklarla yapılan örneklemli anketlere dayanıyordu. Dijital iletişim ağlarının tüm toplumsal yaşamı kapsamasıyla birlikte **Lazer ve arkadaşları (2009)** tarafından tanımlanan **Hesaplamalı Sosyal Bilimler (Computational Social Science — CSS)** alanı doğmuştur. Bu paradigma; ağ bilimi (network science), etmen tabanlı modelleme (agent-based modeling — ABM), doğal dil işleme ve nedensel çıkarım (causal inference) yöntemlerini klasik sosyolojik kuramla (Durkheim, Weber, Bourdieu, Granovetter) birleştirir.

---

## 2. Sosyal Ağ Topolojisi, Zayıf Bağlar ve Toplumsal Sermaye

### 2.1. Zayıf Bağların Gücü ve Yapısal Boşluklar

**Mark Granovetter (1973)**, iş fırsatlarının ve yeni bilgilerin çoğu zaman sıkı aile/yakın arkadaş kümelerinden (**güçlü bağlar**) değil, farklı sosyal çevrelere köprü kuran **zayıf bağlardan** geldiğini göstermiştir. **Ronald Burt (1992)** bu yaklaşımı **Yapısal Boşluklar (Structural Holes)** teorisiyle derinleştirmiş; birbirinden kopuk kümeler arasında aracılık yapan düğümlerin yüksek **aradalık merkeziliğine (betweenness centrality)** ve bilgi avantajına sahip olduğunu ortaya koymuştur:

$$C_B(v) = \sum_{s \neq v \neq t} \frac{\sigma_{st}(v)}{\sigma_{st}}$$

Burada $\sigma_{st}$ ağdaki $s$ ve $t$ düğümleri arasındaki en kısa yolların toplam sayısı, $\sigma_{st}(v)$ ise $v$ düğümünden geçen en kısa yolların sayısıdır.

### 2.2. Homofili ve Schelling Ayrışma Dinamiği

“Benzerler birbirini çeker” ilkesi (**homofili**), sosyal ağların ideolojik, kültürel ve sosyoekonomik kümelere bölünmesinin temel motorudur. **Thomas Schelling'in (1971)** klasik ayrışma modeli, bireylerin komşularının yalnızca %30–35'inin kendilerine benzemesini tercih ettiği son derece ılımlı mikro-tercihlerin bile makro düzeyde neredeyse **%90'ı aşan keskin toplumsal ayrışma** ürettiğini kanıtlamıştır.

---

## 3. Matematiksel Görüş Dinamikleri ve Algoritmik Kutuplaşma

Bireylerin sosyal ağ içindeki etkileşimlerle görüşlerini nasıl güncellediği biçimsel modellerle analiz edilir.

### 3.1. Friedkin–Johnsen (FJ) Görüş Dinamiği Modeli

Klasik DeGroot modelinde bağlantılı bir ağda tüm bireyler zamanla tek bir fikir birliğine (consensus) yakınsar. Gerçek toplumlarda süregiden görüş ayrılığını açıklayan **Friedkin–Johnsen (1990)** modeli, her bireyin içsel başlangıç inancına ($x_i(0)$) olan bağlılığını ($\lambda_i \in [0, 1]$) denkleme katar:

$$\mathbf{x}(t+1) = (\mathbf{I} - \mathbf{\Lambda}) \mathbf{W} \mathbf{x}(t) + \mathbf{\Lambda} \mathbf{x}(0)$$

Burada $\mathbf{W}$ satır-stokastik sosyal etki matrisidir. Denge görüş vektörü $\mathbf{x}^* = (\mathbf{I} - (\mathbf{I} - \mathbf{\Lambda})\mathbf{W})^{-1} \mathbf{\Lambda} \mathbf{x}(0)$ olarak elde edilir.

### 3.2. Sınırlı Güven (Bounded Confidence) ve Öneri Algoritmalarının Etkisi

**Hegselmann–Krause** ve **Deffuant–Weisbuch** modellerinde bireyler yalnızca kendi görüşlerine belirli bir tolerans eşiği $\varepsilon$ kadar yakın ($|x_i - x_j| \le \varepsilon$) aktörlerden etkilenir. Sosyal medya öneri algoritmaları etkileşim süresini (engagement) maksimize etmek için yüksek duygusal uyarılma (özellikle ahlaki öfke — *moral outrage*) üreten içerikleri öne çıkardığında, etkili $\varepsilon$ eşiği daralır ve ağ **iki kutuplu yankı odalarına** bölünür.

| Toplumsal Dinamik Mekanizması | Mikro Düzey Davranış | Makro Düzey Ortaya Çıkan Olgu | Ölçüm Metriği |
| :--- | :--- | :--- | :--- |
| **Seçici Maruz Kalma & Homofili** | Benzer hesapları takip etme | Modüler yankı odaları | Newman Modülaritesi ($Q$) |
| **Etkileşim Odaklı Sıralama** | Öfke ve şaşkınlık içeren paylaşımlar | Duygusal kutuplaşma (Affective Pol.) | Karşı-grup duygu skoru farkı |
| **Karmaşık Bulaşma (Centola)** | Çoklu komşu onayıyla davranış benimseme | Norm değişimi veya komplo yayılımı | Eşik aktivasyon oranı |
| **Algoritmik Skorlama** | Kredi/işe alım/sigorta ML modelleri | Yeni dijital sınıf tabakalaşması | Demografik eşitsizlik (Disparate Impact) |

---

## 4. Algoritmik Tabakalaşma, Gözetim ve Bourdieu'nün Dijital Alanı

Pierre Bourdieu'nün **kültürel, sosyal ve ekonomik sermaye** üçlüsüne günümüzde dördüncü bir boyut eklenmiştir: **Algoritmik / Veri Sermayesi**. Kredi puanlama, otomatik CV eleme, dinamik fiyatlama ve öngörücü polislik sistemleri, tarihsel eşitsizlikleri içeren eğitim verileriyle beslendiğinde bu eşitsizlikleri "nesnel matematiksel skorlar" kisvesi altında meşrulaştırır ve yeniden üretir (**O'Neil, 2016**; **Zuboff, 2019**).

```python
import numpy as np

def friedkin_johnsen_equilibrium(W: np.ndarray, x0: np.ndarray, stubbornness: np.ndarray) -> np.ndarray:
    """Friedkin-Johnsen denge görüş vektörü ve kutuplaşma (varyans) hesabı."""
    n = len(x0)
    L = np.diag(stubbornness)
    A = np.eye(n) - (np.eye(n) - L) @ W
    return np.linalg.solve(A, L @ x0)

if __name__ == "__main__":
    # İki yarı-kopuk topluluktan oluşan 4 kişilik ağ
    W = np.array([
        [0.50, 0.45, 0.05, 0.00],
        [0.45, 0.50, 0.05, 0.00],
        [0.00, 0.05, 0.50, 0.45],
        [0.00, 0.05, 0.45, 0.50],
    ])
    x0 = np.array([-0.9, -0.7, 0.7, 0.9])
    for lam in (0.1, 0.5):
        eq = friedkin_johnsen_equilibrium(W, x0, np.full(4, lam))
        print(f"inatçılık={lam} -> denge={np.round(eq, 3)} | varyans={np.var(eq):.3f}")
```

---

## 5. Açık Araştırma Problemleri

1. **Üretken Yapay Zeka ve Epistemik Güven Krizi:** Sentetik metin, ses ve görüntülerin sıfır marjinal maliyetle üretilebildiği bir kamusal alanda toplumsal güven ve doğrulama kurumlarının yeniden tasarımı.
2. **Algoritmik Şeffaflık ve Çoğulcu Öneri Sistemleri:** Yalnızca tıklama/süre değil, **köprü kurucu içerikleri (bridging-based ranking)** ödüllendiren kamusal öneri algoritmalarının kutuplaşmayı azaltmadaki nedensel etkisi.

---

## 6. Kanonik Kaynakça

1. **Lazer, D. et al. (2009):** *“Computational Social Science”*, Science, 323(5915), 721–723.
2. **Granovetter, M. S. (1973):** *“The Strength of Weak Ties”*, American Journal of Sociology, 78(6), 1360–1380.
3. **Schelling, T. C. (1971):** *“Dynamic models of segregation”*, Journal of Mathematical Sociology, 1(2), 143–186.
4. **Friedkin, N. E. & Johnsen, E. C. (1990):** *“Social influence and opinions”*, Journal of Mathematical Sociology, 15(3–4), 193–206.
5. **Centola, D. (2018):** *“How Behavior Spreads: The Science of Complex Contagions”*, Princeton University Press.
6. **Zuboff, S. (2019):** *“The Age of Surveillance Capitalism”*, PublicAffairs.
7. **Salganik, M. J. (2018):** *“Bit by Bit: Social Research in the Digital Age”*, Princeton University Press.
8. **Bourdieu, P. (1986):** *“The Forms of Capital”*, Handbook of Theory and Research for the Sociology of Education.
9. **O'Neil, C. (2016):** *“Weapons of Math Destruction”*, Crown.
