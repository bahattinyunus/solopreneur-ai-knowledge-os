[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Elektrik-Elektronik Mühendisliği: İleri Uzmanlık ve Proje Tasarımı
### *Elektrik-Elektronik Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Doğanın enerjisini anlamak ve onu insanlığın hizmetine dönüştürmek mühendisliğin en saf sanatlarındandır.” — **Nikola Tesla***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Elektrik-Elektronik Mühendisliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Analog / RF / Tümleşik Devre** | CMOS IC, MMIC, yüksek hızlı veri yolları ve anten dizileri | Bant genişliği doğrulanmış RF/IC tasarımı |
| **Güç Sistemleri ve Akıllı Şebekeler** | HVDC, yenilenebilir entegrasyon, batarya yönetim (BMS) | Yük akışı ve koruma koordinasyonu raporu |
| **Haberleşme ve Sinyal İşleme** | 5G/6G, MIMO, radar sinyal işleme ve gömülü DSP | SDR tabanlı alıcı-verici prototipi |
| **Kontrol ve Gömülü Otomasyon** | Gerçek zamanlı denetleyiciler, servo sürücüler ve endüstriyel IoT | Kapalı çevrim motor/sistem kontrolü |

<!-- uaos:gorsel -->
![Elektrik motoru](../../../assets/lessons/electric_motor.webp)

> **🔎 Kavram Odağı · Elektrik motoru** — Elektrik motoru, elektrik enerjisini mekanik enerjiye dönüştüren aygıttır. Her elektrik motoru biri sabit (stator) ve diğeri kendi çevresinde dönen (rotor ya da endüvi) iki ana parçadan oluşur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Elektrik_motoru)
>
> *Görsel: VEM motors GmbH · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:VEM_motor_Wernigerode.png)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Elektrik-Elektronik Mühendisliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

| Boyut | Temel Soru | Doğrulama Yöntemi |
| :--- | :--- | :--- |
| **Performans / Etki** | Hedeflenen ölçüt ölçülebilir düzeyde karşılanıyor mu? | Kıyaslama, test verisi veya pilot uygulama |
| **Güvenilirlik / Risk** | Kenar durumlar ve olası arıza modları yönetiliyor mu? | Stres testi, FMEA veya duyarlılık analizi |
| **Maliyet / Kaynak** | Zaman, bütçe, enerji veya iş gücü sınırı korunuyor mu? | Bütçe/maliyet tablosu ve alternatif analizi |
| **Etik / Sürdürülebilirlik** | Yasal, çevresel ve toplumsal etki kabul edilebilir mi? | Mevzuat, gizlilik ve yaşam döngüsü kontrolü |

---

## 3. Uygulamalı Proje Geliştirme Aşamaları

1. **Kapsam ve Kısıt Belgesi (Hafta 1–2):** Problem tanımı, ölçülebilir başarı kriterleri ve kapsam dışı maddeler netleştirilir.
2. **Alternatif Tasarım İncelemesi (Hafta 3–5):** En az iki yaklaşım avantaj/dezavantaj matrisiyle karşılaştırılır ve gerekçeli seçim yapılır.
3. **Prototip ve Doğrulama (Hafta 6–11):** Çalışan model, analiz, vaka dosyası veya tasarım iterasyonlarla test edilerek revize edilir.
4. **Final Teslim ve Savunma (Hafta 12–14):** Rapor, yeniden üretilebilir dosyalar ve yönetici özeti akran/jüri değerlendirmesine sunulur.

---

## 4. Önerilen İleri Araç Yığını

- **Devre & PCB EDA:** `KiCad`, `LTspice`, `ngspice`, `Altium Designer`, `EasyEDA`
- **Simülasyon & Kontrol:** `MATLAB/Simulink`, `GNU Octave`, `Python (scipy.signal, control)`
- **Gömülü & RF:** `STM32Cube`, `Yosys/Verilator`, `GNU Radio`, `OpenEMS`, `Sigrok`

---

## 5. Atölye: Sensör Ön Ucu İçin Tasarım Kararı

**Senaryo:** 0–1 V çıkışlı, 100 Hz'e kadar anlamlı içerik taşıyan bir sensörü 3,3 V referanslı 12 bit ADC ile okuyacaksın. Yalnızca simülasyonda bir kazanç ve filtre tasarımı oluştur.

**Nicel başlangıç:** ADC ideal adımı 3,3 / 4096 ≈ **0,806 mV**'dır. Kazanç 3 seçilirse sensör girişine indirgenmiş adım yaklaşık **0,269 mV** olur; çıkışın 3 V'a ulaşması 0,3 V pay bırakır. Bu pay gerçek yükseltecin çıkış salınımı ve ofseti için tek başına yeterli olduğunu kanıtlamaz.

| Karar | Kanıt |
| :--- | :--- |
| Kazanç | Tam ölçek, ofset ve doyum hesabı |
| Filtre | Geçiş bandı ve durdurma bandı eğrisi |
| Örnekleme | Örtüşme önleme için gerekçeli frekans |
| Gürültü | Girişe indirgenmiş hata bütçesi |

**Doğrulama:** DC ofset, en yüksek giriş ve bant dışı bir bozucu sinyal uygula. Nominal değerlerin yanında bileşen toleranslarını tara. İdeal ADC çözünürlüğünü etkin bit sayısı (ENOB) ile eşitleme; gürültü ve doğrusal olmama etkin doğruluğu düşürür.

**Teslim:** Şema, frekans yanıtı, üç sınır durumunun çıktısı ve daha düşük kazançlı alternatifle karşılaştırma. Prototip yapmadan önce cihaz veri sayfalarını ve güvenlik şartlarını incele.

**Kaynak:** Sedra ve Smith, *Microelectronic Circuits*, işlemsel yükselteçler ve filtreler.
