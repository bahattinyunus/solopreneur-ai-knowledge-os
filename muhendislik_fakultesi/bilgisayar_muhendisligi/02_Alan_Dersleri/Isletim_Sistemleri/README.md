# İşletim Sistemleri

Bu ders, bilgisayar donanımı ile uygulama yazılımları arasında soyutlama, kaynak yönetimi ve güvenli yürütme katmanı sağlayan işletim sistemlerinin mimarisini, çekirdek algoritmalarını ve eşzamanlılık mekanizmalarını derinlemesine inceler.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin süreç ve iş parçacığı yönetimini, işlemci çizelgeleme politikalarını, eşzamanlama ve kilitlenme (deadlock) çözüm tekniklerini, sanal bellek ve sayfalama mimarilerini, dosya sistemlerini ve giriş/çıkış alt sistemlerini hem kuramsal hem de POSIX/Linux uygulama düzeyinde kavramalarını sağlamaktır.

**Önkoşullar:** Veri Yapıları ve Algoritmalar, Bilgisayar Organizasyonu ve Mimarisi, C Programlama deneyimi.

**Öğrenme Çıktıları:**
1. Kullanıcı modu/çekirdek modu geçişlerini, sistem çağrılarını ve kesme (interrupt) mekanizmalarını analiz eder.
2. Süreç durum geçişlerini yönetir; FCFS, SJF, SRTF, Round-Robin ve Çok Düzeyli Geribildirim Kuyruğu (MLFQ) algoritmalarını nicel olarak karşılaştırır.
3. Mutex, semafor, koşul değişkeni ve monitör araçlarıyla yarış durumlarını (race condition) önler; klasik eşzamanlılık problemlerini çözer.
4. Kilitlenmenin dört gerekli koşulunu açıklar, Banker algoritması ve kaynak tahsis çizgesi ile önleme/kaçınma stratejileri uygular.
5. Çok düzeyli sayfa tablosu, TLB, sayfa değiştirme algoritmaları (LRU, Clock, Optimal) ve thrashing olayını performans hesaplarıyla modeller.
6. Dosya sistemi yapısını (inode, günlükleme, RAID) ve disk I/O çizelgelemesini değerlendirir.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | İşletim Sistemine Giriş ve Mimari | Çekirdek türleri (monolitik, mikroçekirdek, hibrit), çift mod, sistem çağrıları |
| 2 | Süreçler ve Yaşam Döngüsü | PCB, bağlam değişimi (context switch), `fork`/`exec`/`wait`, IPC (pipe, shared memory) |
| 3 | İş Parçacıkları (Threads) | Kullanıcı/çekirdek düzeyinde thread'ler, 1:1 ve M:N modelleri, POSIX Pthreads |
| 4 | İşlemci Çizelgeleme | FCFS, SJF, SRTF, Öncelik, Round-Robin, MLFQ, Linux CFS (vruntime) |
| 5 | Eşzamanlama Temelleri | Kritik bölge, yarış durumu, Peterson çözümü, donanımsal CAS/Test-and-Set |
| 6 | Senkronizasyon Araçları | Mutex kilitleri, semaforlar, monitörler, Üretici-Tüketici ve Okuyucu-Yazıcı |
| 7 | Kilitlenme (Deadlock) | Coffman koşulları, kaynak tahsis çizgesi, Banker algoritması, kurtarma yöntemleri |
| 8 | Ara Sınav Değerlendirmesi | Süreç yönetimi, çizelgeleme metrikleri ve senkronizasyon tasarımı |
| 9 | Ana Bellek Yönetimi | Adres bağlama, iç/dış parçalanma, bölütleme, sabit/değişken bölme |
| 10 | Sayfalama ve TLB | Sayfa tabloları, çok düzeyli sayfalama, ters sayfa tablosu, ETAT hesabı |
| 11 | Sanal Bellek ve Talep Üzerine Sayfalama | Sayfa hatası, Optimal, FIFO, LRU, Saat (Clock) algoritmaları, Belady anomalisi |
| 12 | Çalışma Kümesi ve Bellek Ayırma | Thrashing, çalışma kümesi modeli, buddy allocator, slab allocator |
| 13 | Dosya Sistemleri ve Kalıcı Depolama | VFS, inode, EXT4/NTFS, günlükleme (journaling), SSD/NVMe ve disk çizelgeleme |
| 14 | Güvenlik, Sanallaştırma ve Konteynerler | Erişim kontrol matrisi, cgroups, Linux namespaces, tip-1/tip-2 hipervizörler |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Süreç Durum Geçiş Diyagramı

```mermaid
stateDiagram-v2
    [*] --> Yeni
    Yeni --> Hazir : Kabul edildi
    Hazir --> Calisiyor : Çizelgeleyici seçti
    Calisiyor --> Hazir : Zaman dilimi bitti / Kesme
    Calisiyor --> Bekliyor : I/O veya olay bekleme
    Bekliyor --> Hazir : I/O tamamlandı
    Calisiyor --> Sonlandi : exit()
    Sonlandi --> [*]
```

### 3.2 Etkin Bellek Erişim Süresi (ETAT / EMAT)

TLB isabet oranı $\alpha$, TLB erişim süresi $t_{\text{TLB}}$ ve ana bellek erişim süresi $t_m$ olmak üzere tek düzeyli sayfa tablosu için etkin erişim süresi:

$$\text{EMAT} = \alpha (t_{\text{TLB}} + t_m) + (1 - \alpha)(t_{\text{TLB}} + 2t_m)$$

Sayfa hatası oranı $p$ ve sayfa hatası hizmet süresi $t_{\text{pf}}$ dahil edildiğinde sanal bellek etkin erişim süresi:

$$\text{EMAT}_{\text{vm}} = (1 - p)\,t_m + p\,t_{\text{pf}}$$

### 3.3 Sanal Adres Çevrim Mimarisi

```text
Sanal Adres:  [ Sayfa No (p) | Ofset (d) ]
                     |              |
              +------+------+       |
              |     TLB     |       |
              +------+------+       |
         İsabet /         \ Kaçırma |
               v           v        |
          Çerçeve (f)  Sayfa Tabl.  |
               \           /        |
                v         v         v
Fiziksel Adres: [ Çerçeve No (f) | Ofset (d) ]
```

### 3.4 Çizelgeleme Performans Metrikleri

Bir süreç kümesi için $t_{\text{var}}$ varış, $t_{\text{tamam}}$ tamamlanma ve $t_{\text{patlama}}$ işlemci patlama süresi ise:

$$T_{\text{dönüş}} = t_{\text{tamam}} - t_{\text{var}}, \qquad T_{\text{bekleme}} = T_{\text{dönüş}} - t_{\text{patlama}}$$

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: EMAT ve Sayfa Hatası Etkisi

**Soru:** Ana bellek erişim süresi $t_m = 100\,\text{ns}$, TLB erişim süresi $t_{\text{TLB}} = 10\,\text{ns}$ ve TLB isabet oranı $\alpha = 0.96$ olan bir sistemde etkin bellek erişim süresini bulunuz. Ardından TLB etkisini ihmal ederek %10'dan az performans kaybı için izin verilen en yüksek sayfa hatası oranını ($p_{\max}$) $t_{\text{pf}} = 8\,\text{ms}$ için hesaplayınız.

**Çözüm:**
1. TLB ile EMAT:
$$\text{EMAT} = 0.96 \times (10 + 100) + 0.04 \times (10 + 200) = 105.6 + 8.4 = 114\,\text{ns}$$
2. En fazla %10 kayıp sınırı $1.10 \times 100 = 110\,\text{ns}$'dir; $t_{\text{pf}} = 8 \times 10^6\,\text{ns}$ olduğundan:
$$(1 - p)(100) + p(8 \times 10^6) \le 110 \implies p(7\,999\,900) \le 10 \implies p \le 1.25 \times 10^{-6}$$
Yani yaklaşık her 800.000 bellek erişiminde en fazla 1 sayfa hatası tolere edilebilir.

### 4.2 Doğrulanmış Kısa C/POSIX Örneği: Sınırlı Tampon Senkronizasyonu

```c
#include <pthread.h>
#include <semaphore.h>

#define CAP 8
int buf[CAP], in_idx = 0, out_idx = 0;
sem_t empty_slots, full_slots;
pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

void produce(int item) {
    sem_wait(&empty_slots);
    pthread_mutex_lock(&lock);
    buf[in_idx] = item;
    in_idx = (in_idx + 1) % CAP;
    pthread_mutex_unlock(&lock);
    sem_post(&full_slots);
}

int consume(void) {
    sem_wait(&full_slots);
    pthread_mutex_lock(&lock);
    int item = buf[out_idx];
    out_idx = (out_idx + 1) % CAP;
    pthread_mutex_unlock(&lock);
    sem_post(&empty_slots);
    return item;
}
```

Burada `empty_slots` başlangıçta `CAP`, `full_slots` ise `0` olarak başlatılır. Semafor bekleme sırası mutex kilidinden önce olmalıdır; ters sıra kilitlenmeye yol açar.

### 4.3 Laboratuvar Senaryosu: Minimal Linux Kabuğu (Shell) ve Çoklu İş Parçacığı

Öğrenciler C dilinde `fork()`, `execvp()`, `waitpid()`, `pipe()` ve `dup2()` sistem çağrılarını kullanarak yönlendirme (`>`, `<`), boru hattı (`|`) ve arka plan (`&`) destekleyen basit bir kabuk geliştirir. Ayrıca `strace` ile sistem çağrısı izleme ve `perf` ile bağlam değişimi/TLB kaçırma ölçümleri raporlanır.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Silberschatz, A., Galvin, P. B., & Gagne, G. (2018). *Operating System Concepts* (10. Baskı). Wiley.
- Arpaci-Dusseau, R. H., & Arpaci-Dusseau, A. C. (2018). *Operating Systems: Three Easy Pieces*. Arpaci-Dusseau Books.
- Tanenbaum, A. S., & Bos, H. (2022). *Modern Operating Systems* (5. Baskı). Pearson.
- Love, R. (2010). *Linux Kernel Development* (3. Baskı). Addison-Wesley.
- Kerrisk, M. (2010). *The Linux Programming Interface*. No Starch Press.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Bir süreç bağlam değişiminin (process context switch) aynı süreç içindeki iş parçacığı değişiminden neden daha maliyetli olduğunu önbellek ve TLB etkileriyle açıklayınız.
2. Round-Robin algoritmasında zaman dilimi ($q$) çok büyük veya çok küçük seçildiğinde ortalama dönüş süresi ve bağlam değişimi maliyeti nasıl etkilenir?
3. Banker algoritması güvenli (safe) bir durum tespit edemediğinde sistem kesin olarak kilitlenmiş (deadlocked) midir? Gerekçelendiriniz.
4. Belady anomalisi nedir? LRU ve Optimal algoritmalarının neden yığın (stack) algoritması sınıfında yer alıp bu anomaliden etkilenmediğini ispatlayınız.
5. 64-bit sanal adres uzayında 4 KB sayfa boyutu ve 8 baytlık sayfa tablosu girdisi kullanıldığında tek düzeyli sayfa tablosu neden pratikte uygulanamaz? Çok düzeyli sayfalama bu sorunu nasıl çözer?
