[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Bilgisayar Mühendisliği Çekirdek Kuram ve Sistem Uygulaması
### *Bilgisayar Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Kötü programcılar kod hakkında endişelenir. İyi programcılar ise veri yapıları ve bunların ilişkileri hakkında endişelenir.”* — **Linus Torvalds**

Bu modül, bilgisayar mühendisliğinin dört ana çekirdek sütununu — **Algoritmalar & Veri Yapıları**, **Bilgisayar Mimarisi**, **İşletim Sistemleri** ve **Bilgisayar Ağları / Veri Tabanları** — bütünleşik bir 14 haftalık müfredat ve laboratuvar yapısıyla birleştirir.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Mekanizmalar | Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Asimptotik Analiz ve Özyineleme | $\mathcal{O}/\Theta/\Omega$, Master Teoremi, amortize analiz | Dinamik dizi ve yığın (heap) kıyaslaması |
| 3–4 | Dengeli Ağaçlar ve Karma Tablolar | AVL, Red-Black, B+ Ağacı, açık adresleme / zincirleme | Disk blok uyumlu B+ Ağacı prototipi |
| 5–6 | Çizge Algoritmaları ve Dinamik Programlama | BFS/DFS, Dijkstra, Bellman-Ford, MST, optimal alt yapı | En kısa yol ve akış yönlendirme çözücüsü |
| 7–8 | İşlemci Boru Hattı ve Bellek Hiyerarşisi | 5 aşamalı RISC-V boru hattı, veri/kontrol tehlikeleri, L1/L2 önbellek | Önbellek isabet/ıska (hit/miss) simülatörü |
| 9–10 | Süreçler, İş Parçacıkları ve Zamanlama | PCB, MLFQ, CFS, mutex, semafor, koşul değişkenleri | Çok iş parçacıklı üretici-tüketici havuzu |
| 11–12 | Sanal Bellek ve Dosya Sistemleri | Çok seviyeli sayfa tablosu, TLB, sayfa değişimi (LRU/Clock), inode | Sayfa değişim politikası kıyaslama aracı |
| 13–14 | Ağ Protokol Yığını ve Veri Depolama | TCP tıkanıklık kontrolü (AIMD/CUBIC), ACID, WAL, MVCC | Soket tabanlı güvenilir aktarım mini protokolü |

<!-- uaos:gorsel -->
![Anakart](../../../assets/lessons/motherboard.webp)

> **🔎 Kavram Odağı · Anakart** — Anakart (İngilizce: mainboard, motherboard, baseboard, system board veya planar board), çağdaş bir bilgisayar gibi karmaşık bir elektronik sistemin birincil ve en merkezî baskılı devre kartıdır. Apple bilgisayarlarda aynı karta logic board (mantık kartı) denir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Anakart)
>
> *Görsel: jnftech · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Xbox_360E_Winchester_Top_View.png)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Sistem Mimarisi Diyagramı

```mermaid
flowchart LR
    subgraph UserSpace["Kullanıcı Uzayı (User Space)"]
        APP["Uygulama Süreci"]
        LIBC["Standart Kütüphane (libc)"]
    end
    subgraph KernelSpace["Çekirdek Uzayı (Kernel Space)"]
        SYSCALL["Sistem Çağrısı Arayüzü"]
        SCHED["CPU Zamanlayıcı (CFS/MLFQ)"]
        VMM["Sanal Bellek & Sayfa Tablosu"]
        VFS["Sanal Dosya Sistemi (VFS)"]
        NET["TCP/IP Ağ Yığını"]
    end
    subgraph Hardware["Donanım Katmanı"]
        CPU["Çok Çekirdekli CPU + TLB/Cache"]
        RAM["Fiziksel Bellek (DRAM)"]
        IO["NVMe Disk & NIC"]
    end
    APP --> LIBC --> SYSCALL
    SYSCALL --> SCHED & VMM & VFS & NET
    SCHED --> CPU
    VMM --> RAM
    VFS & NET --> IO
```

---

## 3. Biçimsel Modeller ve Performans Metrikleri

- **CPU Yürütme Süresi Denklemi:** Bir programın donanım üzerindeki yürütme süresi, komut sayısı ($IC$), komut başına çevrim ($CPI$) ve saat periyodu ($T_{\text{clk}}$) çarpımıdır:
  $$T_{\text{CPU}} = IC \times CPI \times T_{\text{clk}} = \frac{IC \times CPI}{f_{\text{clk}}}$$
- **Ortalama Bellek Erişim Süresi (AMAT):**
  $$\text{AMAT} = T_{\text{hit}} + R_{\text{miss}} \times P_{\text{miss}}$$
- **Dijkstra En Kısa Yol Değişmezi:** Negatif ağırlıklı kenar içermeyen $G=(V,E,w)$ çizgesinde öncelik kuyruğu (ikili yığın) ile karmaşıklık $\mathcal{O}((|V| + |E|)\log |V|)$ düzeyindedir.

---

## 4. Çalıştırılabilir Python Laboratuvarı: LRU Önbellek Simülatörü

Aşağıdaki laboratuvar kodu, $\mathcal{O}(1)$ erişim ve güncelleme süresine sahip bir **En Uzun Süredir Kullanılmayan (LRU)** önbellek mekanizmasını ve isabet oranını simüle eder:

```python
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache: OrderedDict[int, str] = OrderedDict()
        self.hits = 0
        self.misses = 0

    def get(self, key: int) -> str | None:
        if key not in self.cache:
            self.misses += 1
            return None
        self.hits += 1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: str) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)

    def hit_rate(self) -> float:
        total = self.hits + self.misses
        return (self.hits / total) if total else 0.0

if __name__ == "__main__":
    lru = LRUCache(capacity=3)
    trace = [1, 2, 3, 1, 4, 2, 1, 5, 2, 1]
    for page in trace:
        if lru.get(page) is None:
            lru.put(page, f"frame_{page}")
    print(f"İsabet: {lru.hits}, Iska: {lru.misses}, İsabet Oranı: {lru.hit_rate():.2%}")
```

---

## 5. Kanonik Ders Kitapları

- **Thomas H. Cormen et al.** — *Introduction to Algorithms (CLRS, 4th Ed.)*
- **David A. Patterson & John L. Hennessy** — *Computer Organization and Design: RISC-V Edition*
- **Remzi H. Arpaci-Dusseau & Andrea C. Arpaci-Dusseau** — *Operating Systems: Three Easy Pieces (OSTEP)*
- **James F. Kurose & Keith W. Ross** — *Computer Networking: A Top-Down Approach*
- **Abraham Silberschatz, Henry F. Korth, S. Sudarshan** — *Database System Concepts*

---

## 6. Çözümlü Örnek: Önbellek ve Gecikme Bütçesi

**Problem:** İsabet süresi 1 ns, ıska oranı %5 ve ıska cezası 80 ns. Ortalama bellek erişim süresi nedir?

**Çözüm:** AMAT = 1 + 0,05 × 80 = **5 ns**. Iska cezası, isabet süresine ek gecikme olarak tanımlanmıştır. 80 ns toplam ıska süresi olsaydı ağırlıklı ortalama farklı kurulurdu. Iska oranı %2'ye inerse AMAT 2,6 ns olur; kazanç 5 / 2,6 ≈ 1,92 kattır.

```python
hit_ns, penalty_ns = 1, 80
before = hit_ns + 0.05 * penalty_ns
after = hit_ns + 0.02 * penalty_ns
print(f"AMAT: {before:.1f} ns | Yeni: {after:.1f} ns | Kazanç: {before / after:.2f}")
```

**Beklenen çıktı:** `AMAT: 5.0 ns | Yeni: 2.6 ns | Kazanç: 1.92`.

**LRU kontrolü:** Kapasitesi iki olan boş önbellekte erişim dizisi `1, 2, 1, 3` ise son iki anahtar `1, 3` olur. İkinci 1 erişimi onun güncelliğini yeniler; 3 geldiğinde 2 çıkarılır. Sonuçları mevcut LRU simülatörüyle doğrula.

**Model sınırı:** Bu tek seviyeli model eşzamanlı kaçırmaları, ön getirmeyi ve çok çekirdekli tutarlılık trafiğini içermez. Laboratuvarda veri boyutunu artırarak modelin nerede yetersiz kaldığını raporla.

**Kaynak:** Patterson ve Hennessy, *Computer Organization and Design*, bellek hiyerarşisi.
