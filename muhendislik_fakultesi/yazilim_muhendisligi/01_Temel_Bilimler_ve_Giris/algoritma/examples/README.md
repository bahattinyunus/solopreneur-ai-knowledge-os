# 📁 Algoritma Kod Örnekleri — Laboratuvar ve Uygulama Rehberi

Bu laboratuvar rehberi, **Algoritma** dersinde ele alınan temel sıralama, arama ve özyineleme (recursion) yaklaşımlarının Python 3 uygulamalarını; çalışma prensipleri, adım adım izleme tabloları, zaman–bellek karmaşıklığı analizleri, mühendislik kenar durumları ve uygulama ödevleriyle birlikte inceler.

---

## 1. Klasör İçeriği ve Fonksiyon Envanteri

Bu klasörde üç bağımsız ve çalıştırılabilir Python betiği yer almaktadır:

| Dosya | Tanımlı Fonksiyonlar | Problem Türü | En İyi / Ort. / En Kötü Zaman | Ek Bellek (Yardımcı Alan) |
| :--- | :--- | :--- | :--- | :--- |
| `bubble_sort.py` | `bubble_sort(arr)` | Karşılaştırma tabanlı sıralama | `O(n)` / `O(n²)` / `O(n²)` | `O(1)` (*in-place*) |
| `binary_search.py` | `binary_search(arr, target)`, `binary_search_recursive(arr, target, left=0, right=None)` | Sıralı dizide arama | `O(1)` / `O(log n)` / `O(log n)` | İteratif `O(1)` · Özyinelemeli `O(log n)` |
| `factorial.py` | `factorial_iterative(n)`, `factorial_recursive(n)` | Matematiksel hesap / Özyineleme | `O(n)` / `O(n)` / `O(n)` | İteratif `O(1)` · Özyinelemeli `O(n)` |

---

## 2. Çalıştırma ve Laboratuvar Ortamı

### Gereksinimler
- **Python 3.8+** (ek üçüncü taraf kütüphane gerekmez; tüm örnekler yalnızca Python standart kütüphanesiyle çalışır).

### Windows PowerShell ile Çalıştırma
```powershell
python --version
python .\bubble_sort.py
python .\binary_search.py
python .\factorial.py
```

### Linux / macOS / Git Bash ile Çalıştırma
```bash
python3 --version
python3 bubble_sort.py
python3 binary_search.py
python3 factorial.py
```

> **İpucu:** Dosyalar `if __name__ == "__main__":` bloğu içerdiği için hem doğrudan çalıştırılabilir hem de kendi test betiklerinize `from binary_search import binary_search` biçiminde modül olarak içe aktarılabilir.

---

## 3. Algoritma İncelemeleri ve Adım Adım İzleme (Trace)

### 3.1. `bubble_sort.py` — Kabarcık Sıralama

**Çekirdek Fikir:** Her dış döngü turunda komşu eleman çiftleri (`arr[j]` ve `arr[j + 1]`) karşılaştırılır ve sıralama bozuksa yer değiştirilir. Böylece her turun sonunda kalan en büyük eleman dizinin sonuna *"kabarcık gibi"* yükselir.

- **Erken Çıkış Optimizasyonu (`swapped` bayrağı):** İç döngüde hiç yer değiştirme yapılmadıysa dizi zaten sıralıdır ve döngü `break` ile sonlandırılır. Bu iyileştirme **en iyi durum** karmaşıklığını `O(n²)`’den **`O(n)`** düzeyine indirir.
- **Kararlılık (*Stability*):** Kod yalnızca katı büyüktür (`arr[j] > arr[j + 1]`) koşulunda yer değiştirdiği için eşit anahtarlı elemanların göreli sırası korunur; yani uygulama **kararlıdır**.
- **Kritik Mühendislik Notu (*In-place Mutation*):** `bubble_sort(arr)` fonksiyonu aldığı listeyi **yerinde (*in-place*) değiştirir** ve aynı referansı döndürür. Ana dosyadaki test bloğu orijinal listeyi korumak için özellikle `bubble_sort(numbers.copy())` çağrısını kullanır.

#### Örnek İzleme (`[64, 34, 25, 12, 22, 11, 90]`)
| Tur (`i`) | Tur Sonunda Dizi | Yer Değiştirme? | Sabitlenen Sağ Kuyruk |
| :---: | :--- | :---: | :--- |
| Başlangıç | `[64, 34, 25, 12, 22, 11, 90]` | — | `—` |
| `i = 0` | `[34, 25, 12, 22, 11, 64, 90]` | Evet | `[90]` |
| `i = 1` | `[25, 12, 22, 11, 34, 64, 90]` | Evet | `[64, 90]` |
| `i = 2` | `[12, 22, 11, 25, 34, 64, 90]` | Evet | `[34, 64, 90]` |
| `i = 3` | `[12, 11, 22, 25, 34, 64, 90]` | Evet | `[25, 34, 64, 90]` |
| `i = 4` | `[11, 12, 22, 25, 34, 64, 90]` | Evet | `[22, 25, 34, 64, 90]` |
| `i = 5` | `[11, 12, 22, 25, 34, 64, 90]` | **Hayır (`break`)** | Tümü sıralı |

---

### 3.2. `binary_search.py` — İkili Arama

**Çekirdek Fikir (*Böl ve Yönet*):** Arama aralığını her adımda tam ortadan ikiye bölerek hedef değerin bulunamayacağı yarıyı eler. Bu sayede `n` elemanlı bir listede en fazla `⌊log₂(n)⌋ + 1` karşılaştırma yapılır.

- **Ön Koşul:** `arr` listesi mutlaka **küçükten büyüğe sıralı** olmalıdır. Sırasız bir dizide çağrılırsa hata fırlatmaz ama **sessizce yanlış sonuç** (`-1` veya yanlış indeks) döndürür!
- **İki Uygulama Karşılaştırması:**
  - `binary_search(arr, target)`: `while left <= right` döngüsüyle çalışır; çağrı yığını kullanmadığı için **`O(1)`** ek bellek tüketir. Üretim kodlarında genellikle tercih edilir.
  - `binary_search_recursive(arr, target, left=0, right=None)`: Temel durum (*base case*) `left > right` olduğunda `-1` döndürür; çağrı yığını derinliği kadar **`O(log n)`** bellek kullanır.
- **Taşma (*Overflow*) Notu:** Python tam sayıları keyfi duyarlıklı (*arbitrary precision*) olduğundan `(left + right) // 2` güvenlidir; ancak C/C++/Java gibi sabit bit genişlikli dillerde taşmayı önlemek için `left + (right - left) // 2` biçimi kullanılır.

#### Örnek İzleme (`sorted_list = [2, 5, 8, 12, 16, 23, 38, 45, 67, 78, 99]`, `target = 23`)
| Adım | `left` | `right` | `mid` | `arr[mid]` | Karşılaştırma ve Eylem |
| :---: | :---: | :---: | :---: | :---: | :--- |
| 1 | 0 | 10 | 5 | 23 | `arr[5] == 23` → **`5` döndürülür** |

*(Örneğin `target = 16` olsaydı: `mid=5 (23>16) → right=4`; `mid=2 (8<16) → left=3`; `mid=3 (12<16) → left=4`; `mid=4 (16==16) → 4` döndürülürdü.)*

---

### 3.3. `factorial.py` — Faktöriyel Hesaplama (İteratif vs. Özyinelemeli)

**Tanım ve Rekürans:**
$$n! = \begin{cases} 1, & n = 0 \text{ veya } n = 1 \\ n \cdot (n - 1)!, & n > 1 \end{cases}$$

- **Negatif Girdi Kontrolü:** Her iki fonksiyon da `n < 0` durumunda `None` döndürür. Üretim yazılımlarında sessiz `None` yerine açıkça `ValueError` fırlatmak veya tip kontrolü eklemek (`isinstance(n, int)`) daha güvenli bir tasarım tercihidir.
- **Çağrı Yığını ve `RecursionError`:** Python’da varsayılan özyineleme sınırı yaklaşık `sys.getrecursionlimit()` (`1000`) kadardır. `factorial_recursive(1500)` çağrısı **`RecursionError`** üretirken, `factorial_iterative(1500)` sorunsuz hesaplar.
- **Büyük Sayı Çarpım Maliyeti:** Pratikte `n!` değerinin basamak sayısı $\Theta(n \log n)$ olarak büyüdüğünden, çok büyük `n` değerlerinde tek bir tamsayı çarpımı sabit `O(1)` zaman almaz; bu nedenle çok büyük `n` deneylerinde çalışma süresi doğrusal (`O(n)`) yerine süper-doğrusal artar.

---

## 4. Karmaşıklık ve Ölçeklenebilirlik Kıyaslaması

Aşağıdaki tablo teorik adım sayısının girdi boyutu `n` büyüdükçe nasıl patladığını gösterir:

| `n` (Eleman Sayısı) | `O(log₂ n)` (İkili Arama) | `O(n)` (İterasyon / Faktöriyel) | `O(n²)` (Kabarcık Sıralama) |
| ---: | ---: | ---: | ---: |
| 10 | ~4 | 10 | 100 |
| 1.000 | ~10 | 1.000 | 1.000.000 |
| 1.000.000 | ~20 | 1.000.000 | ~10¹² (pratikte kullanılamaz) |

---

## 5. Laboratuvar Uygulama Ödevleri ve Geliştirme Fikirleri

1. **Karşılaştırma ve Takas Sayacı:** `bubble_sort.py` içine `comparisons` ve `swaps` sayaçları ekleyerek *sıralı*, *ters sıralı* ve *rastgele* `n = 100, 500, 1000` boyutlu dizilerdeki gerçek adım sayılarını ölçüp grafikleştiriniz.
2. **İkili Aramada Sınır Arama (*Lower/Upper Bound*):** Yinelenen elemanlar içeren `[2, 5, 5, 5, 8, 12]` listesinde hedef değerin **ilk** ve **son** indeksini bulan `binary_search_first` ve `binary_search_last` fonksiyonlarını yazınız.
3. **Birim Testleri (`unittest`):** Üç dosya için boş liste `[]`, tek elemanlı liste `[42]`, bulunamayan hedef, negatif sayı (`factorial(-3)`), sıfır (`factorial(0)`) ve büyük sayı (`n = 50`) durumlarını doğrulayan test betiği hazırlayınız.
4. **Hızlı Sıralama Kıyaslaması:** Aynı diziler üzerinde `bubble_sort` ile Python’ın yerleşik `sorted()` (*Timsort*, `O(n log n)`) fonksiyonunu `time.perf_counter()` ile karşılaştırıp sonuçları raporlayınız.
5. **Özyineleme Optimizasyonu:** `factorial_recursive` için `functools.lru_cache` eklemenin çoklu çağrılardaki performansını ve bellek kullanımını yorumlayınız; ayrıca *Merge Sort* veya *Quick Sort* implementasyonu ekleyip kıyaslayınız.

---

## 6. Öz Değerlendirme Kontrol Listesi

- [ ] `bubble_sort` algoritmasının neden kararlı olduğunu ve `swapped` bayrağının ne kazandırdığını açıklayabiliyorum.
- [ ] `binary_search` öncesinde dizinin neden sıralı olması gerektiğini ve yanlış kullanımda ne olacağını gösterebiliyorum.
- [ ] İteratif ve özyinelemeli yaklaşımlar arasında bellek (`O(1)` vs `O(log n)` / `O(n)`) ve yığın taşması farkını analiz edebiliyorum.
- [ ] Her fonksiyonu uç durumlarla (boş liste, negatif girdi, sınır elemanlar) test ettim.

---

## 📚 Kaynakça

- Cormen, T. H., Leiserson, C. E., Rivest, R. L., & Stein, C. (2022). *Introduction to Algorithms* (4th ed.). MIT Press.
- Bhargava, A. Y. (2016). *Grokking Algorithms: An Illustrated Guide for Programmers and Other Curious People*. Manning Publications.
- Knuth, D. E. (1998). *The Art of Computer Programming, Vol. 3: Sorting and Searching* (2nd ed.). Addison-Wesley.
- Sedgewick, R., & Wayne, K. (2011). *Algorithms* (4th ed.). Addison-Wesley Professional.
- Python Software Foundation. (2024). *Python 3 Documentation — Built-in Functions, `sys.getrecursionlimit` ve `time.perf_counter`*.
