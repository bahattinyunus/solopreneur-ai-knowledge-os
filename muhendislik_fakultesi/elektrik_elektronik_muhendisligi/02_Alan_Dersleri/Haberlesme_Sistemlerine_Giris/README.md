# Haberleşme Sistemlerine Giriş

Bu ders, analog ve sayısal bilgi işaretlerinin fiziksel kanallar üzerinden güvenilir ve spektral açıdan verimli biçimde iletilmesini; modülasyon/demodülasyon tekniklerini, bant genişliği–güç–gürültü ödünleşimlerini, olasılık/gürültü modellemesini ve temel kanal kapasitesi kuramını (Shannon) kapsar.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin genlik (AM/DSB-SC/SSB/VSB) ve açı (FM/PM) modülasyon sistemlerini zaman ve frekans bölgesinde çözümlemelerini, PCM ve temel bant sayısal darbe şekillendirme (ISI/Nyquist kriteri) yapısını kavramalarını, AWGN kanalında işaret-gürültü oranı (SNR) ve bit hata olasılığı (BER) performanslarını karşılaştırmalarını sağlamaktır.

**Önkoşullar:** Sinyaller ve Sistemler, Mühendislik Olasılığı ve Rastgele Değişkenler.

**Öğrenme Çıktıları:**
1. Analog modülasyon sistemlerinde (AM, DSB-SC, SSB, FM) spektrum, bant genişliği (Carson kuralı) ve güç verimliliğini hesaplar.
2. Süperheterodin alıcı mimarisini, ara frekans (IF) ve görüntü (image) frekansı reddini analiz eder.
3. Örnekleme, nicemleme (kuantalama SNR) ve PCM bit hızını boyutlandırır.
4. Rastgele süreçlerde güç spektral yoğunluğu (PSD) ve AWGN gürültüsü altında analog/sayısal alıcı performansını değerlendirir.
5. Uyumlu filtre (matched filter) ve temel sayısal modülasyonlar (ASK, BPSK, QPSK, FSK) için hata olasılıklarını $Q$-fonksiyonuyla belirler.
6. Shannon kanal kapasitesi sınırını ($C = B\log_2(1 + \text{SNR})$) mühendislik link bütçelerine uygular.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Haberleşme Sistemi Mimarisi | Verici, kanal, gürültü, alıcı, temel bant ve geçirim bant |
| 2 | Genlik Modülasyonu (AM ve DSB-SC) | Zarf sezimi, modülasyon indeksi ($\mu$), aşırı modülasyon, güç verimi |
| 3 | SSB, VSB ve FDM | Hilbert dönüşümü, tek yan bant, frekans bölmeli çoklama |
| 4 | Açı Modülasyonu (PM ve FM) | Dar/geniş bant FM, Bessel fonksiyonları, Carson kuralı |
| 5 | FM Modülasyonu ve Demodülasyonu | VCO, ayrıştırıcı (discriminator), PLL, ön-vurgu/geri-vurgu |
| 6 | Süperheterodin Alıcılar | Karıştırıcı (mixer), yerel osilatör, görüntü frekansı, seçicilik |
| 7 | Rastgele Süreçler ve Gürültü | WSS, otokorelasyon, PSD, termal ve beyaz Gauss gürültüsü (AWGN) |
| 8 | Ara Sınav Değerlendirmesi | AM/SSB/FM spektrum, güç ve bant genişliği analizi |
| 9 | Analog Sistemlerde Gürültü | DSB/AM/SSB SNR, FM eşik etkisi ve yakalama iyileşmesi |
| 10 | Darbe Modülasyonu ve PCM | PAM, düzgün/$\mu$-yasası nicemleme, SQNR ($6.02N + 1.76\,\text{dB}$) |
| 11 | Temel Bant Sayısal İletim | Satır kodlama (NRZ, Manchester), ISI, yükseltilmiş kosinüs (Raised Cosine) |
| 12 | Uyumlu Filtre ve Karar Kuralları | SNR maksimizasyonu, maksimum olabilirlik (ML), BPSK BER |
| 13 | Geçirim Bant Sayısal Modülasyon | QPSK, $M$-PSK, $M$-QAM, takımyıldız diyagramları, $E_b/N_0$ |
| 14 | Bilgi Kuramı ve Kanal Kapasitesi | Entropi, kaynak kodlama (Huffman), Shannon-Hartley teoremi |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 AM Verimliliği, FM Carson Kuralı ve Shannon Kapasitesi

Genlik modülasyonunda $m(t)$ mesajı için modülasyon indeksi $\mu \le 1$ ve tek ton verimliliği:

$$\eta_{\text{AM}} = \frac{\mu^2}{2 + \mu^2} \quad (\mu = 1 \implies \%33.3)$$

FM bant genişliği (Carson kuralı, tepe frekans sapması $\Delta f = k_f \max|m(t)|$, mesaj bant genişliği $W$):

$$B_{\text{FM}} \approx 2(\Delta f + W) = 2(\beta + 1)W, \qquad \beta = \frac{\Delta f}{W}$$

AWGN kanalında Shannon-Hartley kanal kapasitesi ve $N$-bit düzgün nicemleme SQNR:

$$C = B\log_2\!\left(1 + \frac{S}{N_0 B}\right), \qquad \text{SQNR}_{\text{dB}} \approx 6.02\,N + 1.76\,\text{dB}$$

### 3.2 Uçtan Uca Sayısal Haberleşme Zinciri

```mermaid
flowchart LR
    SRC["Kaynak"] --> SC["Kaynak Kodlayıcı"]
    SC --> CC["Kanal Kodlayıcı"]
    CC --> MOD["Modülatör (PSK/QAM)"]
    MOD --> CH["Kanal + AWGN n(t)"]
    CH --> MF["Uyumlu Filtre / Demodülatör"]
    MF --> DEC["Kanal/Kaynak Çözücü"]
```

### 3.3 QPSK ve BPSK Takımyıldız (Constellation) Diyagramları

```text
   BPSK (1 bit/sembol)         QPSK (2 bit/sembol)
         Q                           Q
         |                     (-,+) * | * (+,+)
   ------+------ I             --------+-------- I
   *     |     *               (-,-) * | * (+,-)
 (-√Eb)     (+√Eb)
```

BPSK için AWGN kanalında bit hata olasılığı ($Q$-fonksiyonu cinsinden):

$$P_b = Q\!\left(\sqrt{\frac{2E_b}{N_0}}\right)$$

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: FM Bant Genişliği ve Shannon Sınırı

**Soru:** Maksimum frekansı $W = 15\,\text{kHz}$ olan bir ses sinyali $\Delta f = 75\,\text{kHz}$ tepe frekans sapmasıyla FM modüle edilmektedir. (a) Carson kuralına göre gerekli RF bant genişliğini hesaplayınız. (b) Bu $B$ bant genişliğinde $\text{SNR} = 20\,\text{dB}$ ise kanal üzerinden hatasız ulaşılabilecek teorik maksimum bit hızını bulunuz.

**Çözüm:**
1. Modülasyon indeksi: $\beta = \frac{\Delta f}{W} = \frac{75}{15} = 5$.
2. Carson kuralına göre FM bant genişliği:
   $$B_{\text{FM}} \approx 2(\Delta f + W) = 2(75 + 15) = 180\,\text{kHz}$$
   (Ticari FM yayınlarında komşu kanallar arası koruma bandıyla $200\,\text{kHz}$ ayrılır.)
3. Lineer SNR: $\text{SNR} = 10^{20/10} = 100$.
4. Shannon kanal kapasitesi:
   $$C = 180 \times 10^3 \cdot \log_2(1 + 100) \approx 180\,000 \times 6.658 \approx 1.198\,\text{Mbps}$$

### 4.2 Doğrulanmış Kısa Python Örneği: Teorik BPSK BER Hesabı

```python
import math

def q_func(x):
    return 0.5 * math.erfc(x / math.sqrt(2.0))

def bpsk_ber(eb_n0_db):
    lin = 10.0 ** (eb_n0_db / 10.0)
    return q_func(math.sqrt(2.0 * lin))

for snr in [0, 4, 8, 10]:
    print(f"Eb/N0 = {snr:2d} dB -> BER = {bpsk_ber(snr):.3e}")
```

`Eb/N0 = 10 dB` civarında BPSK hata oranı yaklaşık $3.87 \times 10^{-6}$ düzeyine iner.

### 4.3 Laboratuvar Senaryosu: GNU Radio / Python ile Modülasyon ve BER Simülasyonu

Öğrenciler Python/MATLAB veya GNU Radio kullanarak önce AM ve FM sinyallerinin zaman/spektrum grafiklerini inceler. İkinci aşamada AWGN kanalında BPSK ve 16-QAM için $E_b/N_0 = 0\text{–}12\,\text{dB}$ aralığında Monte Carlo BER eğrisini çizip teorik $Q$-fonksiyonu eğrileriyle doğrular.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Haykin, S., & Moher, M. (2013). *Communication Systems* (5. Baskı). Wiley.
- Lathi, B. P., & Ding, Z. (2018). *Modern Digital and Analog Communication Systems* (5. Baskı). Oxford University Press.
- Proakis, J. G., & Salehi, M. (2013). *Fundamentals of Communication Systems* (2. Baskı). Pearson.
- Sklar, B., & Harris, F. (2020). *Digital Communications: Fundamentals and Applications* (3. Baskı). Pearson.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. DSB-SC modülasyonunun güç verimliliği açısından standart AM'e üstün olmasına karşın ticari radyo yayınlarında neden AM tercih edilmiştir?
2. Geniş bant FM'in AM'e göre bant genişliği harcayarak nasıl daha yüksek çıkış SNR elde ettiğini açıklayınız.
3. Süperheterodin alıcıda $f_{LO} = f_c + f_{IF}$ kullanıldığında görüntü (image) frekansı nerededir ve neden RF ön seçim filtresi gereklidir?
4. Semboller arası girişimi (ISI) önlemek için yükseltilmiş kosinüs (raised cosine) filtresinin $\alpha$ yuvarlanma (roll-off) faktörü arttırıldığında bant genişliği ve zaman duyarlılığı nasıl değişir?
5. Bir haberleşme sisteminde $M$-QAM modülasyon derecesi 4'ten 64'e çıkarıldığında spektral verimlilik ve gerekli $E_b/N_0$ değeri nasıl değişir?
