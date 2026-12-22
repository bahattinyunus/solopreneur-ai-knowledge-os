[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Nükleer Enerji Mühendisliği: Çekirdek Kuram ve Uygulama
### *Nükleer Enerji Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Doğadaki hiçbir şeyden korkulmaz; yalnızca anlaşılması gerekir.” — **Marie Curie***

Devre teorisi, yarıiletken elektroniği, sinyal işleme, elektromanyetik ve güç/kontrol sistemlerini ölçüm ve PCB pratiğiyle bütünleştirir. Bu modül, **Nükleer Enerji Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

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
![Nükleer fisyon](../../../assets/lessons/nuclear_fission.webp)

> **🔎 Kavram Odağı · Nükleer fisyon** — Fisyon, kütle numarası çok büyük bir atom çekirdeğinin parçalanarak kütle numarası küçük iki veya daha fazla çekirdeğe dönüşmesi olayıdır. Fisyon reaksiyonlarında radyoaktif elementler kullanılır ve tepkimeler için bir ilk enerjiye (aktiflenme enerjisi) ihtiyaç vardır. Reaksiyon sonucunda kararsız çekirdekler ve nötron oluşur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/N%C3%BCkleer_fisyon)
>
> *Görsel: Created by Fastfission in Illustrator. The SVG code is valid. This… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nuclear_fission.svg)*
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
