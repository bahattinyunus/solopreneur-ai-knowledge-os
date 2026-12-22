[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🧱 Bilgisayar Mühendisliğinin Temel Aksiyomları ve İlk İlkeler Girişi
### *Bilgisayar Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Bilgisayar bilimi, yalnızca program yazmak değil; neyin hesaplanabilir olduğunu ve ne kadar kaynakla hesaplanabileceğini keşfetmektir.”* — **Alan M. Turing** (yorum)

Bu modül, **Bilgisayar Mühendisliği** disiplininin ilk ilkelerini (first principles) kurar: Boole cebiriyle mantıksal sentez, bilgi kuramı ve ikili kodlama, saklı programlı (von Neumann) mimari modeli ve algoritmik büyüme hızlarının matematiksel temelleri.

---

## 1. İlk İlkeler ve Temel Aksiyomlar

1. **Boole İkililiği ve Kapı Evrenselliği Aksiyomu:** Herhangi bir sonlu kombinasyonel mantık fonksiyonu $f: \{0,1\}^n \to \{0,1\}$, yalnızca `NAND` (veya yalnızca `NOR`) kapılarından oluşan bir devreyle eşdeğer biçimde gerçekleştirilebilir.
2. **İki'ye Tümleyen (Two's Complement) Temsili:** $w$ bitlik işaretli bir tamsayının değeri, tek bir sıfır temsili ve toplama-çıkarma birleşik devresi sağlamak üzere şu biçimde tanımlanır:
   $$B2T_w(\vec{x}) = -x_{w-1} 2^{w-1} + \sum_{i=0}^{w-2} x_i 2^i, \quad x_i \in \{0, 1\}$$
3. **Saklı Program (von Neumann) İlkesi:** Hem makine komutları hem de veriler aynı adreslenebilir doğrusal bellek uzayında bit dizileri olarak saklanır; işlemci **Getir–Çöz–Yürüt (Fetch–Decode–Execute)** döngüsünü işletir.
4. **Asimptotik Hakimiyet ve Ana Teorem (Master Theorem):** Böl-ve-yönet algoritmalarının yineleme bağıntısı $T(n) = a T(n/b) + f(n)$ ($a \ge 1, b > 1$) için karmaşıklık, $n^{\log_b a}$ ile $f(n)$ arasındaki asimptotik baskınlıkla belirlenir.
5. **Amdahl Yasası (Paralelleştirme Sınırı):** Bir programın paralelleştirilebilir oranı $p \in [0,1]$ ve işlemci sayısı $N$ iken ulaşılabilecek azami hızlanma:
   $$S(N) = \frac{1}{(1 - p) + \frac{p}{N}}, \qquad \lim_{N \to \infty} S(N) = \frac{1}{1 - p}$$

<!-- uaos:gorsel -->
![Mikroişlemci](../../../assets/lessons/microprocessor.webp)

> **🔎 Kavram Odağı · Mikroişlemci** — Mikroişlemci (genellikle kısaltma olarak µP kullanılır), bir merkezî işlem biriminin (CPU) tüm mantıksal ve aritmetik işlevlerini tek bir yarı iletken tümleşik devrede (entegre devre / IC) toplayan programlanabilir sayısal bir elektronik bileşendir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Mikroi%C5%9Flemci)
>
> *Görsel: Peter1912 at German Wikipedia · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:C4004_two_lines.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Soyutlama Hiyerarşisi Kavram Diyagramı

```mermaid
flowchart TD
    A["Ayrık Matematik & Boole Cebiri"] --> B["Sayısal Mantık Kapıları (NAND/NOR/Flip-Flop)"]
    B --> C["Mikromimari (ALU, Yazmaç Dosyası, Boru Hattı)"]
    C --> D["Komut Kümesi Mimarisi (RISC-V / x86-64 ISA)"]
    D --> E["Düşük Seviye Sistem Yazılımı (C, Derleyici, İşletim Sistemi)"]
    E --> F["Algoritmalar, Veri Yapıları ve Uygulamalar"]
```

---

## 3. Çözümlü Temel Problem: Amdahl Yasası ve İkili Kodlama Analizi

**Problem:** Bir görüntü işleme çekirdeğinin çalışma süresinin $\%80$'i tamamen paralelleştirilebilir döngülerden, kalan $\%20$'si ise seri bellek hazırlama ve I/O aşamasından oluşmaktadır.
1. Sistem 16 çekirdekli bir işlemciye taşındığında teorik hızlanma $S(16)$ kaç olur?
2. Sonsuz çekirdek varsayımı altında erişilebilecek üst sınır nedir?
3. 8 bitlik iki'ye tümleyen sistemde `-45` sayısının ikilik ve onaltılık gösterimini bulunuz.

**Çözüm:**
1. $p = 0.80$, $1 - p = 0.20$ ve $N = 16$ değerleri Amdahl formülüne yerleştirilir:
   $$S(16) = \frac{1}{0.20 + \frac{0.80}{16}} = \frac{1}{0.20 + 0.05} = \frac{1}{0.25} = 4.0\times$$
   Çekirdek sayısı $16\times$ artmasına karşın hızlanma yalnızca $4\times$ olmuştur; çünkü seri kısım darboğaz oluşturmaktadır.
2. Sonsuz çekirdek sınırında:
   $$S_{\max} = \frac{1}{1 - 0.80} = 5.0\times$$
3. $+45_{10} = 32 + 8 + 4 + 1 = \texttt{0010\,1101}_2$. Bitlerin tümleyeni alınır (`1101 0010`) ve 1 eklenir:
   $$-45_{10} = \texttt{1101\,0011}_2 = \texttt{0xD3}$$
   Doğrulama: $-128 + 64 + 16 + 2 + 1 = -45$.

---

## 4. Çekirdek Başvuru Kaynakları

- **Kenneth H. Rosen** — *Discrete Mathematics and Its Applications*: Mantık, ispat yöntemleri, çizgeler ve kombinatorik.
- **Randal E. Bryant & David R. O'Hallaron** — *Computer Systems: A Programmer's Perspective (CS:APP)*: Bit temsili, bellek hiyerarşisi ve makine düzeyi programlama.
- **M. Morris Mano & Michael D. Ciletti** — *Digital Design*: Kombinasyonel ve ardışıl sayısal devre tasarımı.
- **Brian W. Kernighan & Dennis M. Ritchie** — *The C Programming Language (K&R)*: İşaretçiler, bellek modeli ve düşük seviye sistem programlama disiplini.

---

## 5. Çözümlü Örnek: Hızlanmanın Ekonomisi

**Problem:** Bir işin %80'lik kısmı dört kat hızlandırılıyor; kalan %20 aynı kalıyor. Eski toplam süre 100 saniye ise yeni süre ve hızlanma nedir?

**Çözüm:** Seri bölüm 20 saniye, hızlanan bölüm 80 / 4 = 20 saniyedir. Toplam **40 saniye**, hızlanma **100 / 40 = 2,5 kat** olur. Donanım dört kat hızlansa da bütün program dört kat hızlanmaz. Model iletişim, zamanlama ve veri aktarım ek yüklerini ihmal eder; gerçek sonuç daha düşük olabilir.

```python
serial_fraction = 0.20
accelerated_fraction = 0.80
speed = 4
new_time = 100 * (serial_fraction + accelerated_fraction / speed)
print(f"Yeni süre: {new_time:.1f} s | Hızlanma: {100 / new_time:.1f}")
```

**Beklenen çıktı:** `Yeni süre: 40.0 s | Hızlanma: 2.5`.

**Bağımsız görev:** Hızlanan kısmın oranını %90 yapıp dört ve sekiz kat hızlanmayı karşılaştır. Kazancı yalnızca çekirdek sayısıyla açıklamak yerine seri bölümün etkisini göster. Maliyet iki kat artıyorsa saniye başına maliyetle karar ver.

**Kaynak:** Patterson ve Hennessy, *Computer Organization and Design*, performans ve Amdahl ilkesi.
