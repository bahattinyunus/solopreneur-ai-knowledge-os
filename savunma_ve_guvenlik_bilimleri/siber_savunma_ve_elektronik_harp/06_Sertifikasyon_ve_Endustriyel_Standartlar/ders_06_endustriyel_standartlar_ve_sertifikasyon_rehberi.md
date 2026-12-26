[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏅 Savunma Standartları, Askeri Akreditasyonlar ve Endüstriyel Sertifikasyon Rehberi

### *Siber Savunma ve Elektronik Harp · Kademe 06 Ders ve Uygulama Modülü*

> *“Kritik savunma sistemlerinde güvenilirlik bir özellik değil; sertifikasyonla kanıtlanmış mühendislik zorunluluğudur.”* — **Savunma Sistem Mühendisliği İlkesi**

---

## 🎯 Modülün Amacı

Kademe 06, savunma sanayii, NATO/ulusal güvenlik projeleri ve kritik altyapı siber savunma ekiplerinde görev alacak mühendislerin karşılaşacağı uluslararası askeri standartları, siber akreditasyonları, ortak kriter (Common Criteria) güvence düzeylerini ve teknik sertifikasyon yol haritasını sunar.

---

## 🌐 Endüstriyel ve Askeri Standart Çerçeveleri

| Standart / Sertifika | Kurum | Kapsam ve Teknik Odak | Kariyer Rolü |
| :--- | :--- | :--- | :--- |
| **MIL-STD-461G & TEMPEST** | ABD Savunma Bak. / NATO | Elektromanyetik uyumluluk (EMI/EMC) ve yan kanal sızıntı (EMSEC/SDIP-27) koruması | Donanım & RF Güvenlik Müh. |
| **MIL-STD-810H** | ABD Savunma Bak. | Şok, titreşim, sıcaklık, nem ve tuz sisi çevresel dayanıklılık kalifikasyonu | Platform & Mekanik Güvenilirlik Müh. |
| **DO-178C / DO-254** | RTCA / EUROCAE | Havacılık ve savunma platformlarında güvenlik-kritik yazılım/FPGA doğrulaması (DAL A–E) | Aviyonik Sistem Müh. |
| **ISO/IEC 15408 (Common Criteria)** | ISO / CCRA | Ürün güvenliği değerlendirme çerçevesi ve güvence düzeyleri (EAL1–EAL7) | Kripto & Güvenlik Onay Uzmanı |
| **ISO/IEC 27001 & NIST SP 800-171** | ISO / NIST | Savunma tedarik zincirinde CUI/gizli veri, RMF ve bilgi güvenliği yönetimi (CMMC 2.0) | Siber Uyum & Mimari Lideri |
| **IEC 62443 / GIAC GICSP & GRID** | IEC / SANS | Endüstriyel kontrol sistemleri (ICS/SCADA) ve kritik altyapı siber savunması | OT/ICS Güvenlik Uzmanı |
| **CISSP & OSCP / CRTO** | ISC2 / OffSec | Kurumsal güvenlik mimarisi, uygulamalı sızma testi ve kırmızı takım yetkinliği | Kıdemli Siber Savunma Müh. |

---

## ⚙️ Güvenlik-Kritik Tasarım ve Test Disiplinleri

1. **Tasarım Aşamasında Güvenlik (Secure-by-Design):** Kriptografik anahtar sıfırlama (*zeroization*), fiziksel müdahale (tamper) koruması, güvenli önyükleme (Secure Boot) ve donanım güvenlik modülleri (HSM) sistem mimarisinin ilk gününden itibaren kurgulanır.
2. **Çevresel ve Elektromanyetik Dayanıklılık:** MIL-STD-810H (şok, titreşim, sıcaklık) ve MIL-STD-461G (RE102/RS103 yayılan emisyon ve bağışıklık; CE102/CS114 iletilen testler) matrisleri ürün kalifikasyonunun önkoşuludur. Ayrıca NATO SDIP-27 (A/B/C bölgeleri) kapsamında elektromanyetik bilgi sızıntısı (TEMPEST) sınırları doğrulanır.
3. **Kriptografik Modül ve Yazılım Güvencesi:** FIPS 140-3 seviye 3/4 ve milli kripto onay kriterlerine uygun modüllerde bellek-güvenli kodlama (MISRA-C:2023, SPARK/Ada, Rust) ile statik analiz ve biçimsel doğrulama (formal verification) uygulanır.
4. **Kırmızı/Mor Takım ve CEMA Tatbikatları:** Gerçekçi tehdit emülasyonu ile hem siber ağ hem RF algılama sensörlerinin tespit süresi (MTTD) ve müdahale süresi (MTTR) ölçülür.

---

## 🧪 Çözümlü Vaka Analizi: Taktik SDR Platformu Sertifikasyon Boşluk (Gap) Analizi

**Senaryo:** Bir savunma şirketi, İHA üzerinde görev yapacak yazılım tanımlı bir radyo (SDR) tabanlı elektronik destek (ESM) alt sistemi geliştirmiştir. Sistem; şifreli görev verisini taktik ağa iletmekte ve yüksek güçlü düşman karıştırma (jamming) ortamında çalışmaktadır. Ön-kalifikasyon denetiminde üç bulgu ortaya çıkmıştır:
1. FPGA bit akışı (bitstream) imzalanmadan harici flash bellekten yüklenmektedir.
2. RS103 testi sırasında 2–4 GHz bandında $180\text{ V/m}$ alan şiddetinde cihaz kontrol arayüzü kilitlenmektedir.
3. Komut-kontrol yazılımı MISRA-C kural ihlalleri ve dinamik bellek tahsisi (`malloc`) içermektedir.

**Mühendislik Çözüm ve Standart Eşlemesi:**
- **Bulgu 1 (DO-254 / CC EAL4+ / FIPS 140-3):** Harici bellek değiştirme ve tersine mühendislik riskine karşı kök güven (Root of Trust) üzerinden ECDSA/PQC imzalı güvenli önyükleme, AES-GCM bit akışı şifreleme ve acil durum `zeroization` hattı eklenmelidir.
- **Bulgu 2 (MIL-STD-461G RS103 & MIL-STD-464):** Kilitlenme yüksek olasılıkla kablo demeti üzerinden ortak-mod kuplajı veya yetersiz Faraday kafesinden kaynaklanır. EMI contalama, çok katmanlı PCB toprak düzlemi izolasyonu, besleme hattına π-tipi filtre/TVS diyot eklenmesi ve watchdog kurtarma zamanlayıcısı uygulanıp yeniden test edilmelidir.
- **Bulgu 3 (DO-178C DAL B/C & MISRA-C):** Gerçek zamanlı uçuş/görev yazılımında determinizm için dinamik bellek tahsisi tamamen kaldırılmalı, statik bellek havuzu (pool) kullanılmalı, %100 gereksinim-test izlenebilirliği (RTM) ve DAL B seviyesinde MC/DC kod kapsaması (coverage) sağlanmalıdır.

---

## 📁 Profesyonel Savunma Portföy Kontrol Listesi

- [ ] **RF / Radar Simülasyon Portföyü:** Python/GNU Radio ile doğrulanmış radar, ESM veya anti-jamming (FHSS/DSSS) modelleri belgelendi.
- [ ] **Tehdit Modelleme ve Mimari Dosyası:** STRIDE / MITRE ATT&CK / ATT&CK for ICS tabanlı taktik sistem tehdit analizi hazırlandı.
- [ ] **Güvenli Gömülü Kod:** MISRA-C veya Rust ile bellek-güvenli gerçek zamanlı sürücü/protokol örneği üretildi.
- [ ] **Standart Uygunluk Matrisi:** İlgili alt sistem için DO-178C, ISO/IEC 15408 veya NIST SP 800-53 kontrol eşlemesi çıkarıldı.
- [ ] **EMI/EMC Test Planı:** İletilen/yayılan emisyon ve bağışıklık sınırlarını gösteren taslak test prosedürü (ATP) yazıldı.

---

## 🚀 Kariyer İlerleme Yol Haritası

```mermaid
flowchart LR
    B["Lisans Mezuniyeti\n(EE / CS / Savunma Tek.)"] --> E1["RF & Radar Sistem\nMühendisliği (EW)"]
    B --> E2["Taktik Siber Savunma &\nOT/ICS Güvenliği"]
    E1 --> S1["DRFM / Bilişsel EW\nBaş Mimarlığı"]
    E2 --> S2["Mor Takım & CEMA\nOperasyon Liderliği"]
    S1 & S2 --> L["Savunma Ar-Ge Direktörü /\nStratejik Sistem Mimarı"]
```

---

## 📚 Kaynakça

- U.S. Department of Defense. (2015). *MIL-STD-461G: Requirements for the Control of Electromagnetic Interference Characteristics of Subsystems and Equipment*.
- U.S. Department of Defense. (2019). *MIL-STD-810H: Environmental Engineering Considerations and Laboratory Tests*.
- RTCA. (2011). *DO-178C: Software Considerations in Airborne Systems and Equipment Certification*.
- ISO/IEC. (2022). *ISO/IEC 15408: Information Security, Cybersecurity and Privacy Protection — Evaluation Criteria for IT Security (Common Criteria)*.
- NIST. (2020). *NIST SP 800-171 Rev. 2 / SP 800-53 Rev. 5: Security and Privacy Controls for Information Systems and Organizations*.
- IEC. (2018–2024). *IEC 62443 Series: Industrial Communication Networks — Network and System Security*.

---

## 📝 Öz-Değerlendirme ve Sertifikasyon Hazırlık Soruları

1. MIL-STD-461G ile TEMPEST (SDIP-27) arasındaki temel mühendislik farkı nedir? Bir cihaz MIL-STD-461G'yi geçtiği halde neden TEMPEST testinde başarısız olabilir?
2. DO-178C kapsamında DAL A ve DAL B yazılımlarda aranan MC/DC (Modified Condition/Decision Coverage) kapsama ölçütünün teknik amacını bir örnekle açıklayın.
3. Kritik bir savunma laboratuvarının OT/SCADA ağı için IEC 62443 "Zone & Conduit" (Bölge ve Kanal) mimarisi nasıl tasarlanmalıdır?
4. Common Criteria (ISO/IEC 15408) değerlendirmesinde EAL4+ ile EAL7 arasındaki fark nedir? Neden her savunma ürününden EAL7 istenmez?
5. Bir gömülü kripto cihazda `zeroization` (anahtar sıfırlama) mekanizması hangi fiziksel ve mantıksal tetikleyicilere bağlanmalı ve nasıl doğrulanmalıdır?
