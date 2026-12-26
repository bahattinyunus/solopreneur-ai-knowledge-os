# 📁 Fizik Hesaplamaları Laboratuvar ve Kod Rehberi

Bu klasörde **Temel Fizik (Fizik I–II)** dersinde işlenen mekanik, elektrik, termodinamik, dalga-optik ve modern fizik bağıntılarının saf Python (harici kütüphane gerektirmeyen) uygulamaları `fizik_hesaplamalari.py` dosyasında yer almaktadır.

---

## 🎯 Laboratuvarın Öğrenme Çıktıları

Bu betiği kullanarak ve genişleterek aşağıdaki becerileri pekiştirirsiniz:

1. Fiziksel formüllerin **SI birim sistemi** (`m`, `kg`, `s`, `A`, `K`, `N`, `V`, `Ω`, `W`, `J`, `Hz`) ile tutarlı yazılım fonksiyonlarına nasıl dönüştürüldüğünü kavramak.
2. Varsayılan fiziksel sabitlerin (`g = 9.81 m/s²`, `c = 3×10⁸ m/s`) hassasiyet ve yerel değişim etkilerini analiz etmek.
3. Sıfıra bölme, negatif kütle/direnç ve birim dönüşümü hatalarının sayısal hesaplamalarda nasıl önleneceğini görmek.
4. Parametre taramalarıyla teorik modelleri doğrulamak ve mühendislik problemleri için grafiksel duyarlılık analizine temel oluşturmak.

---

## ⚙️ Ön Koşullar ve Çalıştırma

`fizik_hesaplamalari.py` yalnızca Python standart kütüphanesini kullanır (`import math` dışında ek paket gerekmez).

```bash
python fizik_hesaplamalari.py
```

Betik doğrudan çalıştırıldığında beş fizik başlığının tamamından yerleşik doğrulama örneklerini terminale yazdırır. Örnek doğrulama çıktıları:

| Alan | Örnek Çağrı | Beklenen Sonuç |
| :--- | :--- | :--- |
| Mekanik | `hiz_hesapla(100, 10)` | `10.00 m/s` |
| Mekanik | `serbest_dusme_yukseklik(2)` | `19.62 m` |
| Elektrik | `ohm_kanunu(12, 4)` | `3.00 A` |
| Elektrik | `elektrik_enerjisi(36, 3600) / 1000` | `129.60 kJ` |
| Termodinamik | `isi_enerjisi(1, 4186, 50) / 1000` | `209.30 kJ` |
| Dalgalar | `dalga_boyu(100e6)` | `3.00 m` |
| Modern Fizik | `einstein_enerji_kutle(1)` | `9.00 × 10¹⁶ J` |

---

## 📚 Fonksiyon ve Formül Referansı

### 1. Mekanik — Kinematik ve Dinamik

| Fonksiyon | Parametreler & Birimler | Formül | Dönüş Değeri |
| :--- | :--- | :--- | :--- |
| `hiz_hesapla(mesafe, zaman)` | `m`, `s` | `v = s / t` | Ortalama hız (`m/s`) |
| `ivme_hesapla(ilk_hiz, son_hiz, zaman)` | `m/s`, `m/s`, `s` | `a = (v - v₀) / t` | Sabit ivme (`m/s²`) |
| `newton_ikinci_yasa(kuvvet, kutle)` | `N`, `kg` | `a = F / m` | İvme (`m/s²`) |
| `serbest_dusme_yukseklik(zaman, g=9.81)` | `s`, `m/s²` | `h = 0.5 × g × t²` | Düşülen yükseklik (`m`) |

> **Birim ve Varsayım Notu:** `serbest_dusme_yukseklik` hava direncini ve ilk hızı ihmal eder; Ay (`g ≈ 1.62`) veya Mars (`g ≈ 3.72`) gibi ortamlar için `g` parametresi açıkça değiştirilebilir.

### 2. Elektrik ve Manyetizma

| Fonksiyon | Parametreler & Birimler | Formül | Dönüş Değeri |
| :--- | :--- | :--- | :--- |
| `ohm_kanunu(gerilim, direnc)` | `V`, `Ω` | `I = V / R` | Akım (`A`) |
| `elektrik_gucu(gerilim, akim)` | `V`, `A` | `P = V × I` | Anlık/DC güç (`W`) |
| `elektrik_enerjisi(guc, zaman)` | `W`, `s` | `E = P × t` | Enerji (`J`) |

> **Mühendislik Notu:** Ev faturalandırmasında enerji `kWh` cinsindendir (`1 kWh = 3.6 × 10⁶ J`). `elektrik_enerjisi` saniye ve Watt ile Joule döndürdüğünden `kWh` için sonucu `3_600_000` değerine bölün.

### 3. Termodinamik

| Fonksiyon | Parametreler & Birimler | Formül | Dönüş Değeri |
| :--- | :--- | :--- | :--- |
| `celsius_to_kelvin(celsius)` | `°C` | `K = °C + 273.15` | Mutlak sıcaklık (`K`) |
| `fahrenheit_to_celsius(fahrenheit)` | `°F` | `°C = (°F - 32) × 5/9` | Sıcaklık (`°C`) |
| `isi_enerjisi(kutle, oz_isi, sicaklik_farki)` | `kg`, `J/(kg·K)`, `K` veya `°C` | `Q = m × c × ΔT` | Isı enerjisi (`J`) |

> **Sıcaklık Farkı Notu:** `ΔT` bir fark olduğu için `1 °C` artış `1 K` artışa eşittir; ancak mutlak sıcaklık isteyen gaz yasalarında daima `celsius_to_kelvin` kullanılmalıdır.

### 4. Dalgalar ve Optik

| Fonksiyon | Parametreler & Birimler | Formül | Dönüş Değeri |
| :--- | :--- | :--- | :--- |
| `dalga_boyu(frekans, hiz=3e8)` | `Hz`, `m/s` | `λ = c / f` | Dalga boyu (`m`) |
| `frekans_hesapla(dalga_boyu, hiz=3e8)` | `m`, `m/s` | `f = c / λ` | Frekans (`Hz`) |

> **Ortam Notu:** Varsayılan `hiz=3e8 m/s` boşluktaki ışık hızının yaklaşık değeridir (kesin değer `299_792_458 m/s`). Ses dalgaları için havada yaklaşık `hiz=343` değeri girilmelidir.

### 5. Modern Fizik

| Fonksiyon | Parametreler & Birimler | Formül | Dönüş Değeri |
| :--- | :--- | :--- | :--- |
| `einstein_enerji_kutle(kutle, isik_hizi=3e8)` | `kg`, `m/s` | `E = m × c²` | Durgun kütle enerjisi (`J`) |

---

## 💻 İçe Aktarma ve Birleşik Problem Örneği

```python
from fizik_hesaplamalari import (
    ohm_kanunu,
    elektrik_gucu,
    elektrik_enerjisi,
    isi_enerjisi,
    dalga_boyu,
    einstein_enerji_kutle,
)

# Örnek 1: 220V şebekede 20Ω'luk bir ısıtıcının 10 dk'da ürettiği ısı ve su sıcaklığı artışı
akim = ohm_kanunu(220, 20)                  # 11 A
guc = elektrik_gucu(220, akim)              # 2420 W
enerji = elektrik_enerjisi(guc, 600)        # 1.452.000 J
delta_t = enerji / (2 * 4186)               # 2 kg su için yaklaşık sıcaklık artışı (°C)
print(f"Akım: {akim:.2f} A, Güç: {guc:.0f} W, ΔT: {delta_t:.2f} °C")

# Örnek 2: 2.4 GHz Wi-Fi sinyalinin boşluktaki dalga boyu
print(f"Wi-Fi λ: {dalga_boyu(2.4e9) * 100:.2f} cm")

# Örnek 3: 1 gram kütle eşdeğeri (c = 299792458 m/s)
print(f"E(1 g): {einstein_enerji_kutle(1e-3, isik_hizi=299_792_458):.3e} J")
```

---

## 🔬 Önerilen Laboratuvar Alıştırmaları

1. **Hata ve Sınır Kontrolü:** Tüm bölme içeren fonksiyonlara (`hiz_hesapla`, `ivme_hesapla`, `newton_ikinci_yasa`, `ohm_kanunu`, `dalga_boyu`, `frekans_hesapla`) `ValueError` üreten sıfır/negatif girdi korumaları ekleyin.
2. **Sabit Hassasiyet Analizi:** `c = 3e8` ile kesin değer `c = 299_792_458` arasındaki bağıl yüzde hatayı `dalga_boyu` ve `einstein_enerji_kutle` için hesaplayın.
3. **Eğim ve Grafik (`matplotlib`):** `t = 0..10 s` aralığında Dünya (`9.81`), Ay (`1.62`) ve Mars (`3.72`) için `serbest_dusme_yukseklik` eğrilerini tek grafikte çizip yorumlayın.
4. **Hava Direnci Karşılaştırması:** Sayısal Euler adımıyla serbest düşmeye kuadratik hava sürüklemesi ekleyerek limit hıza (*terminal velocity*) ulaşma süresini ideal modelle kıyaslayın.
5. **Birim Test Paketi (`pytest`):** Her fonksiyon için bilinen analitik sonuçlara göre en az 2 `assert` / `math.isclose` testi yazın.

---

## ⚠️ Bilinen Sınırlamalar

- Fonksiyonlar şu an `zaman == 0`, `direnc == 0` veya `kutle == 0` durumunda doğrudan `ZeroDivisionError` üretir; eğitim amaçlı yalın tutulmuştur.
- Tüm denklemler klasik, tek boyutlu ve ideal koşulları (sürtünmesiz ortam, omik direnç, sabit özgül ısı, faz değişimsiz ısınma) varsayar.
- `einstein_enerji_kutle` yalnızca durgun kütle enerjisini (`E₀ = mc²`) verir; yüksek hızlarda göreli enerji için Lorentz faktörü (`γ`) gerekir.

---

## 📚 Kaynakça

- Young, H. D., & Freedman, R. A. (2020). *University Physics with Modern Physics* (15th ed.). Pearson.
- Halliday, D., Resnick, R., & Walker, J. (2018). *Fundamentals of Physics* (11th ed.). Wiley.
- BIPM. (2019). *The International System of Units (SI)* (9th ed.). Bureau International des Poids et Mesures.
- Newman, M. (2012). *Computational Physics*. CreateSpace.
