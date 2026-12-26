# Veri Madenciliği (Data Mining)

*Yapay Zeka ve Veri Mühendisliği Bölümü · Çekirdek Alan Dersi*

## 1. Dersin Kapsamı, Önkoşulları ve Öğrenme Çıktıları

Veri Madenciliği dersi, büyük ölçekli, gürültülü ve heterojen veri depolarından geçerli, yeni, potansiyel olarak faydalı ve anlaşılabilir örüntülerin algoritmik olarak çıkarılmasını konu alır. Ders, CRISP-DM yaşam döngüsü çerçevesinde veri ön işleme, sık öğe kümesi ve birliktelik kuralı madenciliği, yoğunluk/hiyerarşi tabanlı kümeleme, aykırı değer (anomali) tespiti, çizge/ağ analizi ve akış (stream) verisi özetleme algoritmalarını birleştirir.

- **Önkoşullar:** Veri Yapıları ve Algoritmalar, Veritabanı Yönetim Sistemleri, Olasılık ve İstatistik, SQL ve Python.
- **Öğrenme Çıktıları:**
  1. Ham kurumsal veriyi eksik değer, aykırı kayıt, gürültü ve boyut laneti (curse of dimensionality) açısından temizleyip dönüştürebilir.
  2. Apriori ve FP-Growth algoritmalarıyla birliktelik kuralları çıkarıp destek, güven ve lift metrikleriyle istatistiksel anlamlılığı değerlendirebilir.
  3. Yüksek boyutlu ve küresel olmayan verilerde DBSCAN, OPTICS, hiyerarşik kümeleme ve Isolation Forest uygulayabilir.
  4. Büyük veri akışlarında bellek-kısıtlı özetleme (Bloom Filter, HyperLogLog, Count-Min Sketch) yöntemlerini tasarlayabilir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Kuramsal Odak | Uygulama / Lab |
| :---: | :--- | :--- | :--- |
| 1 | KDD Süreci ve CRISP-DM | İş hedefi, veri keşfi, doğrulama döngüsü | Keşifçi veri analizi (EDA) raporu |
| 2 | Veri Kalitesi ve Ön İşleme | Eksik veri mekanizmaları (MCAR/MAR/MNAR), normalizasyon | Çoklu doldurma ve RobustScaler analizi |
| 3 | Benzerlik, Uzaklık ve Özellik Mühendisliği | Minkowski, kosinüs, Jaccard, Mahalanobis | Yüksek boyutta uzaklık yoğunlaşması deneyi |
| 4 | Sık Öğe Kümesi Madenciliği: Apriori | Aşağı-kapalılık (anti-monotone) özelliği, aday üretimi | Market sepeti verisinde Apriori kodlama |
| 5 | FP-Growth ve Ardışık Örüntüler | Önek ağacı (FP-Tree), PrefixSpan | Apriori vs. FP-Growth hız/bellek kıyası |
| 6 | Birliktelik Kuralı Değerlendirme | Support, confidence, lift, conviction, Simpson paradoksu | Yanıltıcı kural eleme deneyi |
| 7 | Kümeleme I: Bölümlendirme ve Hiyerarşik | K-Means++, K-Medoids, tek/tam/Ward bağlantı | Dendrogram kesimi ve siluet analizi |
| 8 | Ara Sınav ve Örüntü Keşfi Değerlendirmesi | Kuram, el hesabı ve karmaşıklık | Ara proje veri sözlüğü ve EDA sunumu |
| 9 | Kümeleme II: Yoğunluk ve Alt-uzay | DBSCAN, OPTICS, HDBSCAN, CLIQUE | Değişken yoğunluklu veri kümeleme |
| 10 | Anomali ve Aykırı Değer Tespiti | LOF, Isolation Forest, Mahalanobis, tek-sınıflı SVM | Ağ trafiği / kredi işlem anomali analizi |
| 11 | Yüksek Boyutta Arama: MinHash ve LSH | Jaccard tahmini, bantlama tekniği | Yakın-kopya doküman tekilleştirme |
| 12 | Veri Akışı Madenciliği (Streaming) | Bloom Filter, Count-Min Sketch, HyperLogLog | Sabit bellekte eşsiz öğe/frekans kestirimi |
| 13 | Çizge Madenciliği ve Bağlantı Analizi | PageRank, HITS, topluluk tespiti (Louvain) | Atıf ve sosyal ağ merkeziyet analizi |
| 14 | Etik, Gizlilik ve Dönem Projesi | k-anonimlik, l-çeşitlilik, diferansiyel gizlilik | Uçtan uca veri madenciliği sunumu |

---

## 3. Çekirdek Matematiksel Temeller

### 3.1 Birliktelik Kuralı Ölçütleri

$N$ işlemden oluşan bir veritabanında $A \Rightarrow B$ ($A \cap B = \emptyset$) kuralı için:

$$\mathrm{support}(A \Rightarrow B) = P(A \cup B) = \frac{|\{t : A \cup B \subseteq t\}|}{N}$$

$$\mathrm{confidence}(A \Rightarrow B) = P(B \mid A) = \frac{\mathrm{support}(A \cup B)}{\mathrm{support}(A)}$$

$$\mathrm{lift}(A \Rightarrow B) = \frac{P(A \cup B)}{P(A) P(B)} = \frac{\mathrm{confidence}(A \Rightarrow B)}{\mathrm{support}(B)}$$

$\mathrm{lift} = 1$ bağımsızlığı, $\mathrm{lift} > 1$ pozitif birlikteliği, $\mathrm{lift} < 1$ negatif ilişkiyi gösterir. Apriori'nin temel budama ilkesi: $\forall X \subseteq Y, \; \mathrm{support}(X) \ge \mathrm{support}(Y)$.

### 3.2 Yerel Aykırı Değer Faktörü (LOF) ve Isolation Forest

Bir nokta $p$'nin $k$-erişim yoğunluğu ($\mathrm{lrd}_k(p)$) komşularına olan ortalama erişim uzaklığının tersidir. LOF oranı:

$$\mathrm{LOF}_k(p) = \frac{\frac{1}{|N_k(p)|}\sum_{o \in N_k(p)} \mathrm{lrd}_k(o)}{\mathrm{lrd}_k(p)}$$

$\mathrm{LOF}_k(p) \approx 1$ normal yoğunluklu bölgeyi, $\mathrm{LOF}_k(p) \gg 1$ ise yerel anomaliyi işaret eder. Isolation Forest ise $n$ örnekli ağaçta beklenen ortalama yol uzunluğu $c(n)$ üzerinden anomali skorunu şöyle hesaplar:

$$s(x, n) = 2^{-\frac{\mathbb{E}[h(x)]}{c(n)}}$$

### 3.3 Jaccard Benzerliği ve MinHash Özelliği

İki küme $S_1, S_2$ için rastgele bir permütasyon $\pi$ altında en küçük indekslerin eşit çıkma olasılığı doğrudan Jaccard benzerliğine eşittir:

$$\Pr\!\left[\min(\pi(S_1)) = \min(\pi(S_2))\right] = \frac{|S_1 \cap S_2|}{|S_1 \cup S_2|} = J(S_1, S_2)$$

---

## 4. Büyük Ölçekli Veri Madenciliği Tasarım Tablosu

| Algoritma / Yapı | Zaman / Bellek Özelliği | Kritik Parametreler | Tipik Kullanım |
| :--- | :--- | :--- | :--- |
| **FP-Growth** | Tek/iki veritabanı taraması, kompakt ağaç | `min_support`, `min_confidence` | E-ticaret çapraz satış |
| **DBSCAN / HDBSCAN** | Rastgele şekilli küme + gürültü etiketi | $\varepsilon$, `min_samples` | Mekânsal/sensör kümeleme |
| **Isolation Forest** | $O(t \psi \log \psi)$, boyutlara dayanıklı | Ağaç sayısı $t$, alt-örnek $\psi$ | Dolandırıcılık, arıza tespiti |
| **Bloom Filter** | $O(k)$ sorgu, yanlış negatif = 0 | Bit sayısı $m$, hash sayısı $k$ | Önbellek / URL kontrolü |
| **HyperLogLog** | $\sim 1.5\text{ KB}$ ile %2 altı hata | Kayıt sayısı $2^p$ | Tekil kullanıcı sayımı |

---

## 5. Çözümlü Problem ve Uygulama Kodu

**Problem:** $N = 1000$ işlem içeren bir e-ticaret veri setinde: `kahve` $400$ sepette, `süt` $600$ sepette, `{kahve, süt}` ise $240$ sepette birlikte geçmektedir. `kahve => süt` kuralının support, confidence ve lift değerlerini hesaplayın ve yorumlayın.

**Çözüm:**
- $\mathrm{support}(\text{kahve} \Rightarrow \text{süt}) = \frac{240}{1000} = 0.24$.
- $\mathrm{confidence}(\text{kahve} \Rightarrow \text{süt}) = \frac{240}{400} = 0.60$.
- $\mathrm{support}(\text{süt}) = \frac{600}{1000} = 0.60$.
- $\mathrm{lift}(\text{kahve} \Rightarrow \text{süt}) = \frac{0.60}{0.60} = 1.00$.
- **Yorum:** Güven oranı %60 gibi yüksek görünse de `süt` zaten tüm sepetlerin %60'ında yer almaktadır. Lift değeri $1.00$ olduğundan iki ürün istatistiksel olarak bağımsızdır; bu kural gerçek bir çapraz satış fırsatı sunmaz.

```python
from itertools import combinations

def mine_rules(transactions: list[set[str]], min_sup: float, min_conf: float) -> list[dict]:
    n = len(transactions)
    item_counts: dict[str, int] = {}
    pair_counts: dict[tuple[str, str], int] = {}
    for t in transactions:
        for item in t:
            item_counts[item] = item_counts.get(item, 0) + 1
        for a, b in combinations(sorted(t), 2):
            pair_counts[(a, b)] = pair_counts.get((a, b), 0) + 1

    rules: list[dict] = []
    for (a, b), cnt in pair_counts.items():
        sup = cnt / n
        if sup < min_sup:
            continue
        for ant, cons in ((a, b), (b, a)):
            conf = cnt / item_counts[ant]
            lift = conf / (item_counts[cons] / n)
            if conf >= min_conf:
                rules.append({
                    "rule": f"{ant} => {cons}",
                    "support": round(sup, 3),
                    "confidence": round(conf, 3),
                    "lift": round(lift, 3),
                })
    return sorted(rules, key=lambda r: r["lift"], reverse=True)

def main() -> None:
    tx = [
        {"ekmek", "süt", "yumurta"},
        {"ekmek", "tereyağı"},
        {"süt", "kahve", "şeker"},
        {"ekmek", "süt", "tereyağı"},
        {"kahve", "şeker"},
        {"ekmek", "süt", "kahve", "şeker"},
    ]
    for r in mine_rules(tx, min_sup=0.30, min_conf=0.60):
        print(r)

if __name__ == "__main__":
    main()
```

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Tan, P.-N., Steinbach, M., Karpatne, A., & Kumar, V. (2019). *Introduction to Data Mining* (2nd ed.). Pearson.
- Han, J., Pei, J., & Tong, H. (2022). *Data Mining: Concepts and Techniques* (4th ed.). Morgan Kaufmann.
- Leskovec, J., Rajaraman, A., & Ullman, J. D. (2020). *Mining of Massive Datasets* (3rd ed.). Cambridge University Press.
- Ester, M., Kriegel, H.-P., Sander, J., & Xu, X. (1996). A density-based algorithm for discovering clusters (DBSCAN). *KDD*.
- Liu, F. T., Ting, K. M., & Zhou, Z.-H. (2008). Isolation forest. *ICDM*.

---

## 7. Öz-Değerlendirme Soruları

1. Yüksek güven (confidence = 0.85) değerine sahip bir birliktelik kuralının neden yanıltıcı olabileceğini bir karşıt örnekle gösterin ve lift metriğinin bu sorunu nasıl çözdüğünü açıklayın.
2. Apriori algoritmasının FP-Growth karşısında özellikle düşük `min_support` eşiklerinde neden darboğaza girdiğini açıklayın.
3. Küresel olmayan ve farklı yoğunluklara sahip kümelerde K-Means neden başarısız olur? HDBSCAN bu sorunu nasıl ele alır?
4. Bloom Filter'da bit dizisi boyutu $m$ sabitken eklenen eleman sayısı $n$ arttıkça yanlış pozitif olasılığı nasıl değişir? Yanlış negatif neden imkânsızdır?
5. Bir tablonun yalnızca doğrudan tanımlayıcılarını (ad, T.C. no) silmek neden gizliliği garanti etmez? $k$-anonimlik ve yeniden kimliklendirme saldırısı üzerinden tartışın.
