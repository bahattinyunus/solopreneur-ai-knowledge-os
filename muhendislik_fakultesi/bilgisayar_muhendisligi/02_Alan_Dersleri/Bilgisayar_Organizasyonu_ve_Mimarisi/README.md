# Bilgisayar Organizasyonu ve Mimarisi

Bu ders, buyruk kümesi mimarisi (ISA) seviyesinden mikroişlemci veri yolu tasarımına, boru hattı (pipelining) paralelliğine, önbellek hiyerarşisine ve çok çekirdekli performans analizine kadar donanım-yazılım arayüzünü inceler.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin yüksek seviyeli programların makine diline (RISC-V/MIPS) nasıl indirgendiğini anlamalarını, tek döngülü ve boru hatlı işlemci veri yolları tasarlamalarını, tehlike (hazard) giderme mekanizmalarını uygulamalarını ve bellek/önbellek hiyerarşisinin gerçek dünya performansına etkisini nicel olarak modellemelerini sağlamaktır.

**Önkoşullar:** Sayısal Tasarım / Lojik Devreler, Programlamaya Giriş.

**Öğrenme Çıktıları:**
1. İşlemci performansını CPI, saat frekansı, buyruk sayısı ve Amdahl Yasası ile analiz eder.
2. RISC-V/MIPS buyruk biçimlerini (R, I, S, B, U, J), adresleme modlarını ve yığın çerçevesi (calling convention) kurallarını yazar.
3. ALU ve kontrol birimi içeren tek döngülü işlemci veri yolunu oluşturur ve kritik yol gecikmesini hesaplar.
4. 5 aşamalı boru hattındaki yapısal, veri ve kontrol tehlikelerini tespit eder; yönlendirme (forwarding) ve dallanma öngörüsü uygular.
5. Önbellek eşleme yöntemlerini (doğrudan, küme ilişkili, tam ilişkili) ve AMAT değerini hesaplar.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Performans ve Soyutlama | CPU zamanı, MIPS/CPI, Amdahl Yasası, güç duvarı ($P \propto C V^2 f$) |
| 2 | Buyruk Kümesi Mimarisi (ISA) | RISC vs CISC, yazmaç kümesi, bellek hizalama, endianness |
| 3 | Assembly ve Prosedür Çağrıları | RISC-V/MIPS komutları, dallanma, `ra`/`sp`, çağıran/çağrılan kayıt sözleşmesi |
| 4 | Sayısal Aritmetik | İkiye tümleyen, taşma, CLA toplayıcı, Booth çarpma, IEEE 754 kayan nokta |
| 5 | Tek Döngülü İşlemci Veri Yolu | PC, buyruk belleği, ALU, kontrol sinyalleri, kritik yol analizi |
| 6 | Boru Hattı (Pipelining) Temelleri | IF/ID/EX/MEM/WB aşamaları, verim artışı, boru hattı yazmaçları |
| 7 | Veri ve Kontrol Tehlikeleri | RAW/WAR/WAW, forwarding, load-use stall, dallanma gecikmesi, dal öngörüsü |
| 8 | Ara Sınav Değerlendirmesi | ISA, performans denklemi, veri yolu ve hazard çözümü |
| 9 | Önbellek İlkeleri | Zamansal/uzamsal yerellik, doğrudan/küme ilişkili eşleme, yazma politikaları |
| 10 | Önbellek Performansı ve Sanal Bellek | AMAT, 3C kaçırmalar, çok düzeyli önbellekler, TLB etkileşimi |
| 11 | Giriş/Çıkış ve Veri Yolu | Polling, kesme güdümlü I/O, DMA, PCIe temelleri |
| 12 | Buyruk Düzeyinde Paralellik (ILP) | Süperskalar yürütme, sırasız (out-of-order) yürütme, Tomasulo fikri |
| 13 | Çok Çekirdek ve Önbellek Tutarlılığı | SMP, SIMD/vektör, yanlış paylaşım (false sharing), MESI protokolü |
| 14 | Modern Hızlandırıcılar ve GPU | SIMT mimarisi, bellek bant genişliği duvarı, çatı çizgisi (Roofline) modeli |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Temel Performans Denklemleri ve Amdahl Yasası

$$\text{CPU Zamanı} = \text{IC} \times \text{CPI} \times T_{\text{clk}} = \frac{\text{IC} \times \text{CPI}}{f_{\text{clk}}}$$

Bir programın $f$ kesri $s$ kat hızlandırıldığında toplam hızlanma (Amdahl Yasası):

$$S_{\text{toplam}} = \frac{1}{(1 - f) + \frac{f}{s}}$$

### 3.2 Ortalama Bellek Erişim Süresi (AMAT)

$$\text{AMAT} = t_{\text{isabet}} + r_{\text{kaçırma}} \times t_{\text{ceza}}$$

İki düzeyli (L1 + L2) önbellek hiyerarşisi için:

$$\text{AMAT} = t_{L1} + r_{L1}\left(t_{L2} + r_{L2} \cdot t_{\text{mem}}\right)$$

### 3.3 5 Aşamalı RISC Boru Hattı ve Yönlendirme (Forwarding)

```mermaid
flowchart LR
    IF["IF: Getir"] --> ID["ID: Çöz"]
    ID --> EX["EX: Yürüt (ALU)"]
    EX --> MEM["MEM: Bellek"]
    MEM --> WB["WB: Geri Yaz"]
    EX -. "EX/MEM -> EX" .-> EX
    MEM -. "MEM/WB -> EX" .-> EX
```

### 3.4 32-Bit Adres Bölümleme (Önbellek İndeksleme)

```text
+-----------------------+------------------+----------------+
|    Etiket (Tag)       |  Küme İndeksi    |   Blok Ofseti  |
+-----------------------+------------------+----------------+
 31                s+b   s+b-1           b   b-1          0
```

Blok boyutu $B = 2^b$ bayt ve küme sayısı $S = 2^s$ olduğunda toplam etiket genişliği $32 - s - b$ bittir.

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Boru Hattı Hızlanması ve Önbellek Etkili CPI

**Soru:** Bir işlemcinin ideal $\text{CPI}_{\text{taban}} = 1.0$'dır. Buyrukların %25'i bellek erişimidir (load/store). L1 buyruk önbelleği kaçırma oranı %2, L1 veri önbelleği kaçırma oranı %4 ve kaçırma cezası her iki durumda da 80 saat döngüsüdür. Gerçek CPI değerini ve Amdahl Yasası'na göre yalnızca bellek işlemlerini sonsuz hızlı yapsak bile elde edilecek üst hızlanma sınırını hesaplayınız.

**Çözüm:**
1. Buyruk başına ortalama L1-I duraklaması: $0.02 \times 80 = 1.60$ döngü.
2. Buyruk başına ortalama L1-D duraklaması: $0.25 \times 0.04 \times 80 = 0.80$ döngü.
3. Gerçek CPI:
   $$\text{CPI}_{\text{gerçek}} = 1.0 + 1.60 + 0.80 = 3.40$$
4. Toplam sürenin bellek duraklama kesri: $f = \frac{2.40}{3.40} \approx 0.706$.
5. Tüm bellek kaçırmaları tamamen sıfırlansa ($s \to \infty$) ulaşılabilecek en fazla hızlanma:
   $$S_{\max} = \frac{1}{1 - 0.706} = 3.40\times$$

### 4.2 Doğrulanmış Kısa RISC-V Assembly Örneği: Dizi Toplamı

```text
// a0: dizi taban adresi, a1: eleman sayisi (n), donus: a0 = toplam
sum_array:
    addi t0, x0, 0          // sum = 0
    addi t1, x0, 0          // i = 0
loop:
    bge  t1, a1, done       // i >= n ise cik
    slli t2, t1, 2          // ofset = i * 4
    add  t2, a0, t2         // &arr[i]
    lw   t3, 0(t2)          // arr[i] oku
    add  t0, t0, t3         // sum += arr[i]
    addi t1, t1, 1          // i++
    jal  x0, loop
done:
    add  a0, t0, x0
    jalr x0, 0(ra)
```

### 4.3 Laboratuvar Senaryosu: Önbellek Yerelliği Deneyi

Öğrenciler C dilinde büyük bir $N \times N$ matrisi önce satır-öncelikli (`a[i][j]`), ardından sütun-öncelikli (`a[j][i]`) gezip `perf stat -e cache-misses` veya Valgrind Cachegrind ile önbellek kaçırma oranlarını ve süreleri ölçer. Ek olarak Logisim/RARS üzerinde 5 aşamalı RISC-V veri yolunda load-use hazard stall sinyallerini doğrular.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Patterson, D. A., & Hennessy, J. L. (2020). *Computer Organization and Design: RISC-V Edition* (2. Baskı). Morgan Kaufmann.
- Hennessy, J. L., & Patterson, D. A. (2017). *Computer Architecture: A Quantitative Approach* (6. Baskı). Morgan Kaufmann.
- Harris, S. L., & Harris, D. (2021). *Digital Design and Computer Architecture: RISC-V Edition*. Morgan Kaufmann.
- Bryant, R. E., & O'Hallaron, D. R. (2015). *Computer Systems: A Programmer's Perspective* (3. Baskı). Pearson.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Bir 5 aşamalı boru hattında `lw x5, 0(x6)` komutunun hemen ardından gelen `add x7, x5, x8` komutunda forwarding tek başına neden yeterli olmaz?
2. Doğrudan eşlemeli önbellekten 4-yollu küme ilişkili önbelleğe geçildiğinde çatışma (conflict) kaçırmaları, etiket boyutu ve isabet gecikmesi nasıl değişir?
3. Yaz-geriye (write-back) ile yaz-geç (write-through) politikalarının bellek bant genişliği ve hata kurtarma açısından karşılaştırmasını yapınız.
4. Çok çekirdekli bir sistemde iki iş parçacığı farklı değişkenlere yazmasına rağmen aynı 64 baytlık önbellek satırını paylaşıyorsa (false sharing) performans neden düşer?
5. Bir programın %60'ı paralelleştirilebildiğinde 1, 4 ve 16 çekirdekte Amdahl Yasası'na göre elde edilecek hızlanmaları hesaplayınız.
