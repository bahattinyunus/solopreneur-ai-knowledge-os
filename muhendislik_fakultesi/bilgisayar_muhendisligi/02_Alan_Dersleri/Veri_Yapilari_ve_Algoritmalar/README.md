# Veri Yapıları ve Algoritmalar

Bu ders, verilerin bellekte verimli organizasyonu için temel soyut veri tiplerini, algoritma tasarım paradigmalarını ve asimptotik karmaşıklık analizini kapsamlı biçimde işler.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin bir problemin zaman ve bellek kısıtlarına en uygun veri yapısını seçmelerini, özyineleme bağıntılarını (Master Teoremi vb.) çözmelerini, dengeli ağaçlar, yığınlar, özet tablolar ve çizge algoritmalarını doğruluk ispatlarıyla birlikte uygulayabilmelerini sağlamaktır.

**Önkoşullar:** Programlamaya Giriş, Nesne Yönelimli Programlama, Ayrık Matematik.

**Öğrenme Çıktıları:**
1. Big-$O$, Big-$\Omega$ ve Big-$\Theta$ notasyonlarıyla en kötü, ortalama ve amortize edilmiş karmaşıklık analizi yapar.
2. Dizi, bağlı liste, yığın, kuyruk ve dinamik dizi yapılarını karşılaştırır ve uygular.
3. Böl-ve-yönet sıralama algoritmaları ile yığın sıralaması ve doğrusal zamanlı sıralama yöntemlerini analiz eder.
4. İkili arama ağaçları (BST), AVL/Kırmızı-Siyah ağaçlar, B-ağaçları ve özet tablolarını (hash tables) tasarlar.
5. Çizge algoritmalarını (BFS, DFS, topolojik sıralama, Dijkstra, Bellman-Ford, Prim, Kruskal) gerçek problemler üzerinde uygular.
6. Açgözlü (greedy) ve dinamik programlama stratejilerini kurar; alt problem örtüşmesi ve optimal alt yapı özelliklerini doğrular.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Asimptotik Analiz ve Matematiksel Temeller | $O, \Omega, \Theta$ tanımları, döngü analizi, amortize analiz (potansiyel/agrega) |
| 2 | Özyineleme ve Bağıntılar | Yerine koyma, özyineleme ağacı, Master Teoremi |
| 3 | Doğrusal Veri Yapıları | Dinamik dizi, tek/çift bağlı liste, yığın, kuyruk, dairesel tampon |
| 4 | Karşılaştırmalı Sıralama | Insertion, Merge, Quick (rastgeleleştirilmiş), Heap Sort, $\Omega(n \log n)$ alt sınırı |
| 5 | Doğrusal Sıralama ve Öncelik Kuyrukları | Counting, Radix, Bucket Sort, ikili yığın (binary heap), `build_heap` $O(n)$ |
| 6 | Özet Tabloları (Hash Tables) | Evrensel hashing, zincirleme, açık adresleme (lineer/karesel/çift), yük faktörü |
| 7 | İkili Arama Ağaçları (BST) | Gezinimler, ekleme/silme, başarı/başarısızlık yol uzunluğu |
| 8 | Ara Sınav Değerlendirmesi | Karmaşıklık analizi, doğrusal yapılar, sıralama ve özet tabloları |
| 9 | Dengeli Arama Ağaçları | AVL rotasyonları, Kırmızı-Siyah ağaç kuralları, B/B+ ağaçlarına giriş |
| 10 | Ayrık Küme (Union-Find) ve Trie | Yol sıkıştırma, dereceye göre birleştirme ($O(\alpha(n))$), önek ağaçları |
| 11 | Çizge Gösterimleri ve Gezinme | Komşuluk matrisi/listesi, BFS, DFS, bağlantılı bileşenler, topolojik sıralama |
| 12 | En Kısa Yol Algoritmaları | Dijkstra ($O((V+E)\log V)$), Bellman-Ford, Floyd-Warshall |
| 13 | Asgari Yayılan Ağaç (MST) | Kesme özelliği, Kruskal, Prim, Union-Find entegrasyonu |
| 14 | Dinamik Programlama ve Açgözlü Yaklaşım | Sırt çantası (0/1 vs kesirli), LCS, Huffman kodlama, $\mathcal{NP}$ farkındalığı |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Master Teoremi

$a \ge 1$, $b > 1$ ve $f(n)$ asimptotik olarak pozitif olmak üzere $T(n) = aT(n/b) + f(n)$ bağıntısı için $c_{\text{crit}} = \log_b a$ tanımlanırsa:

1. $f(n) = O(n^{c_{\text{crit}} - \varepsilon})$ ($\varepsilon > 0$) ise $T(n) = \Theta(n^{\log_b a})$.
2. $f(n) = \Theta(n^{c_{\text{crit}}} \log^k n)$ ($k \ge 0$) ise $T(n) = \Theta(n^{\log_b a} \log^{k+1} n)$.
3. $f(n) = \Omega(n^{c_{\text{crit}} + \varepsilon})$ ($\varepsilon > 0$) ve düzenlilik koşulu sağlanıyorsa $T(n) = \Theta(f(n))$.

### 3.2 AVL Sol-Sağ (LR) Rotasyonu

```text
      z (denge=-2)             z                 y
     /                        /                 / \
    x (denge=+1)  --sol-->   y    --sağ-->     x   z
     \                      /
      y                    x
```

Her düğüm için denge faktörü $BF(u) = h(u.\text{sol}) - h(u.\text{sağ}) \in \{-1, 0, +1\}$ korunarak ağaç yüksekliği $h = O(\log n)$ sınırında tutulur.

### 3.3 Temel Veri Yapıları Karşılaştırması

| Veri Yapısı | Erişim | Arama | Ekleme | Silme | Ek Bellek |
| :--- | :---: | :---: | :---: | :---: | :---: |
| Dizi | $O(1)$ | $O(n)$ | $O(n)$ | $O(n)$ | $O(1)$ |
| Bağlı Liste | $O(n)$ | $O(n)$ | $O(1)^*$ | $O(1)^*$ | $O(n)$ |
| Hash Tablosu (ort.) | — | $O(1)$ | $O(1)$ | $O(1)$ | $O(n)$ |
| AVL Ağacı | — | $O(\log n)$ | $O(\log n)$ | $O(\log n)$ | $O(n)$ |
| İkili Yığın | — | $O(n)$ | $O(\log n)$ | $O(\log n)$ | $O(1)$ |

*(İşaretçi bilindiğinde)*

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Özyineleme Bağıntısı ve Master Teoremi

**Soru:** $T(n) = 4T(n/2) + n^2 \log n$ ve $S(n) = 2S(n/2) + n$ bağıntılarının sıkı asimptotik sınırlarını bulunuz.

**Çözüm:**
1. $T(n)$ için $a = 4$, $b = 2 \implies c_{\text{crit}} = \log_2 4 = 2$. $f(n) = n^2 \log^1 n = \Theta(n^{c_{\text{crit}}} \log^k n)$ ($k = 1$). Durum 2 uygulanır:
   $$T(n) = \Theta(n^2 \log^2 n)$$
2. $S(n)$ için $a = 2$, $b = 2 \implies c_{\text{crit}} = 1$. $f(n) = n = \Theta(n^1 \log^0 n)$ ($k = 0$). Durum 2 uygulanır:
   $$S(n) = \Theta(n \log n)$$

### 4.2 Doğrulanmış Kısa Python Uygulaması: Dijkstra En Kısa Yol

```python
import heapq

def dijkstra(graph, start):
    dist = {node: float("inf") for node in graph}
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        cur_d, u = heapq.heappop(pq)
        if cur_d > dist[u]:
            continue
        for v, weight in graph[u]:
            cand = cur_d + weight
            if cand < dist[v]:
                dist[v] = cand
                heapq.heappush(pq, (cand, v))
    return dist
```

Negatif olmayan kenar ağırlıkları ($w(u,v) \ge 0$) varsayımı altında algoritma ikili yığınla $O((|V| + |E|)\log |V|)$ zamanda çalışır.

### 4.3 Laboratuvar Senaryosu: Şehir İçi Ulaşım Rota Planlayıcısı

Öğrenciler gerçek bir metro/karayolu ağını komşuluk listesi olarak yükler; BFS (en az aktarma), Dijkstra (en kısa süre) ve A* (Öklid/Haversine sezgisel fonksiyonlu) algoritmalarının ziyaret edilen düğüm sayılarını ve çalışma sürelerini deneysel grafiklerle karşılaştırır.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4. Baskı). MIT Press.
- Sedgewick, R., & Wayne, K. (2011). *Algorithms* (4. Baskı). Addison-Wesley.
- Kleinberg, J., & Tardos, É. (2005). *Algorithm Design*. Pearson.
- Weiss, M. A. (2014). *Data Structures and Algorithm Analysis in C++* (4. Baskı). Pearson.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Bir dinamik dizi dolduğunda kapasitesini iki katına çıkarmak yerine sabit bir $k$ değeri kadar artırırsak $n$ adet ekleme işleminin amortize maliyeti nasıl değişir? İspatlayınız.
2. QuickSort'un en kötü durum karmaşıklığını $O(n^2)$'den beklenen $O(n \log n)$'e indiren stratejiler nelerdir?
3. Negatif kenar ağırlığı içeren bir çizgede Dijkstra algoritması neden hatalı sonuç verebilir? Karşıt örnek çiziniz.
4. Kırmızı-Siyah ağaçlarda siyah yüksekliği $bh(x)$ olan bir alt ağacın en az $2^{bh(x)} - 1$ iç düğüm içerdiğini tümevarımla gösteriniz.
5. 0/1 Sırt Çantası problemi için açgözlü yaklaşımın neden optimal çözüm üretmediğini ve dinamik programlama geçiş bağıntısını yazınız.
