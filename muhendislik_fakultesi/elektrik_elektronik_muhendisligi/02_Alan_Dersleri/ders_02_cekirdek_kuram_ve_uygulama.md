[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Elektrik-Elektronik Mühendisliği: Çekirdek Kuram ve Uygulama
### *Elektrik-Elektronik Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Doğanın enerjisini anlamak ve onu insanlığın hizmetine dönüştürmek mühendisliğin en saf sanatlarındandır.” — **Nikola Tesla***

Devre teorisi, yarıiletken elektroniği, sinyal işleme, elektromanyetik ve güç/kontrol sistemlerini ölçüm ve PCB pratiğiyle bütünleştirir. Bu modül, **Elektrik-Elektronik Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Doğru ve Alternatif Akım Devre Analizi | Düğüm/çevre yöntemleri, Thévenin/Norton, geçici rejim | LTspice devre simülasyonu |
| 3–4 | Analog Elektronik ve Yarıiletkenler | Op-Amp, BJT/MOSFET yükselteçler, küçük sinyal analizi | PCB yükselteç prototipi |
| 5–6 | Sayısal Tasarım ve Mikrodenetleyiciler | Mantık sentezi, FSM, gömülü C ve haberleşme arayüzleri (SPI/I2C/UART) | FPGA veya MCU laboratuvarı |
| 7–8 | Sinyaller, Sistemler ve DSP | Konvolüsyon, Laplace, Z-dönüşümü ve sayısal filtre tasarımı | FIR/IIR filtre uygulaması |
| 9–10 | Elektromanyetik Alanlar ve RF | İletim hatları, Smith abakı, anten ve empedans eşleme | VNA / anten ölçüm raporu |
| 11–12 | Güç Sistemleri ve Güç Elektroniği | Dönüştürücüler (DC-DC, inverter), yük akışı ve koruma röleleri | PWM inverter analizi |
| 13–14 | Kontrol, Haberleşme ve EMC Uyumu | PID/durum-uzayı kontrolü, OFDM/QAM modülasyonu, PCB EMC | Bütünleşik sistem doğrulaması |

<!-- uaos:gorsel -->
![Baskılı devre kartı](../../../assets/lessons/printed_circuit_board.webp)

> **🔎 Kavram Odağı · Baskılı devre kartı** — Baskılı devre kartı (kısaca BDK, İngilizce kısaltması PCB), elektronik devre elemanlarını monte etmek için yüzeyinde iletken (örneğin bakır) yollar ve adalar, yüzeyler arasında ise içi lehim kaplı delikler içeren değişik yalıtkan materyallerden yapılmış plakalardır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Bask%C4%B1l%C4%B1_devre_kart%C4%B1)
>
> *Görsel: Raimond Spekking · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SEG_DVD_430_-_Printed_circuit_board-4276.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Fiziksel Model & Spesifikasyon"] --> B["Devre / RF / Güç Simülasyonu"]
    B --> C["Şematik & Çok Katmanlı PCB"]
    C --> D["Gömülü Yazılım & Kontrol"]
    D --> E["Osiloskop / VNA / EMC Testi"]
    E -->|"Revizyon"| B
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: RLC Rezonans ve Bant Genişliği Hesaplayıcı

```python
import math

def rlc_series_metrics(r_ohm: float, l_henry: float, c_farad: float) -> dict:
    w0 = 1.0 / math.sqrt(l_henry * c_farad)
    f0 = w0 / (2.0 * math.pi)
    q = (1.0 / r_ohm) * math.sqrt(l_henry / c_farad)
    bw = f0 / q
    return {"f0_hz": f0, "Q": q, "BW_hz": bw}

if __name__ == "__main__":
    m = rlc_series_metrics(r_ohm=10.0, l_henry=10e-3, c_farad=1e-6)
    print(f"Rezonans: {m['f0_hz']:.1f} Hz | Kalite Faktörü Q: {m['Q']:.2f} | Bant Genişliği: {m['BW_hz']:.1f} Hz")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Devre, Elektronik ve Yarıiletkenler (%30)** | — | KCL/KVL, Op-Amp, MOSFET ve analog tasarım ilkeleri. |
| **Sinyal, Sistem ve Haberleşme (%25)** | — | Spektral analiz, örnekleme, modülasyon ve filtreleme. |
| **Güç ve Enerji Sistemleri (%25)** | — | Trafo, motor, dönüştürücü verimliliği ve koruma. |
| **Standartlar, Test ve Güvenlik (%20)** | — | EMC/EMI, IEC kuralları ve ölçüm doğrulama. |

---

## 5. Kanonik Ders Kitapları

- **Adel S. Sedra & Kenneth C. Smith** — *Microelectronic Circuits*: Analog ve sayısal elektronik devre tasarımının temel kaynağı.
- **Alan V. Oppenheim & Alan S. Willsky** — *Signals and Systems*: Zaman-frekans analizi ve doğrusal sistem teorisi.
- **David K. Cheng / M. N. O. Sadiku** — *Field and Wave Electromagnetics*: Elektromanyetik alan ve dalga yayılım temelleri.
- **Muhammad H. Rashid** — *Power Electronics*: Anahtarlamalı güç dönüştürücüleri ve motor sürücüleri.

---

## 6. Çözümlü Örnek: Güç ve Örnekleme Sınırları

**Güç hesabı:** Sinüzoidal tek fazlı bir yükte Vrms = 230 V, Irms = 5 A ve cosφ = 0,8 olsun. Görünür güç **1.150 VA**, aktif güç **920 W**, reaktif güç **690 var** olur. Üç değer aynı şey değildir. Bozulmuş dalga biçimlerinde gerçek güç faktörü yalnızca faz açısının kosinüsü değildir.

```python
import math
v, current, pf = 230, 5, 0.8
s = v * current
p = s * pf
q = s * math.sqrt(1 - pf * pf)
print(f"S: {s:.0f} VA | P: {p:.0f} W | Q: {q:.0f} var")
```

**Beklenen çıktı:** `S: 1150 VA | P: 920 W | Q: 690 var`.

**Örnekleme hesabı:** 1 kHz ile bant sınırlı bir sinyal için ideal koşul fs > 2 kHz'dir. Tam 2 kHz'de örneklemek sınırdaki faz durumlarında sinyali kaybettirebilir. 8 kHz örnekleme seçimi, analog örtüşme önleyici filtreye geçiş bandı bırakır; filtre olmadan bant dışı içerik yine katlanır.

**Teslim:** 1 kHz sinyali 8 kHz ve 1,5 kHz örnekleyerek grafikle karşılaştır. İkinci durumda 500 Hz'e katlanma görülebileceğini hesapla. Bu yalnızca sayısal bir eğitim simülasyonudur; şebeke gerilimiyle deney yapılmaz.

**Kaynak:** Oppenheim ve Willsky, *Signals and Systems*, örnekleme; Alexander ve Sadiku, AC güç analizi.
