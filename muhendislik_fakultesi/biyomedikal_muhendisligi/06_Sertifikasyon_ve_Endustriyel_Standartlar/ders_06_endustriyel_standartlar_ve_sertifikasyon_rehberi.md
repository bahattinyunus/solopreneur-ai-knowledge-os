[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Biyomedikal Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Biyomedikal Mühendisliği · Kademe 06 Ders ve Uygulama Modülü*

> *“Mühendislik, tıbbın gözünü ve elini hassasiyetle güçlendirmektir.” — **Willem Einthoven***

Bu modül, **Biyomedikal Mühendisliği** akademik birikimini tıbbi cihaz ve sağlık teknolojileri sektöründe küresel ölçekte zorunlu olan kalite, risk, elektriksel güvenlik, yazılım yaşam döngüsü, biyouyumluluk ve ruhsatlandırma standartlarına dönüştürmek için hazırlanmıştır. İçerik **AB MDR (2017/745)**, **FDA** ve **TİTCK** düzenleyici ekosistemlerine doğrudan karşılık gelecek şekilde yapılandırılmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Tıbbi Cihaz KYS** | **ISO 13485:2016** | ISO | Tasarımdan satış sonrası gözetime (PMS) kadar tıbbi cihaz kalite yönetim sistemi |
| **Risk Yönetimi** | **ISO 14971:2019** | ISO | Tehlike tanımlama, olasılık-şiddet matrisi, risk azaltma ve artık risk değerlendirmesi |
| **Elektriksel Güvenlik & EMC** | **IEC 60601-1 / 60601-1-2** | IEC | Tıbbi elektrikli cihazlarda kaçak akım, yalıtım, termal güvenlik ve elektromanyetik uyumluluk |
| **Tıbbi Cihaz Yazılımı** | **IEC 62304** | IEC | Gömülü yazılım ve SaMD için Sınıf A/B/C yaşam döngüsü, doğrulama ve izlenebilirlik |
| **Kullanılabilirlik** | **IEC 62366-1** | IEC | Klinik kullanım hatalarını önlemeye yönelik insan faktörleri mühendisliği (HFE) |
| **Biyouyumluluk** | **ISO 10993 Serisi** | ISO | Sitotoksisite, sensitizasyon, tahriş, sistemik toksisite ve kan uyumluluğu testleri |
| **Pazara Arz / Mevzuat** | **AB MDR 2017/745 · IVDR · FDA 510(k)/PMA** | AB / FDA / TİTCK | Risk sınıfı (I, IIa, IIb, III), klinik değerlendirme raporu (CER), ÜTS ve UDI izlenebilirliği |
| **Mesleki Sertifikalar** | **RAPS RAC · ASQ CSQP · AAMI CBET/CCE** | RAPS / ASQ / AAMI | Düzenleyici işler, tıbbi kalite ve klinik mühendislik yetkinlik belgeleri |

---

## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Düzenleyici Strateji ve Sınıflandırma (%30):** AB MDR Kural 1–22, FDA ürün kodları, eşdeğer cihaz (*predicate*) analizi, teknik dosya (Annex II/III) ve UDI gereklilikleri.
2. **Risk ve Kalite Yönetim Sistemi (%25):** ISO 13485 Tasarım Kontrolleri (DHF/DMR/DHR), CAPA, ISO 14971 risk dosyası ve iç/dış denetim yönetimi.
3. **Teknik Güvenlik ve Test (%25):** IEC 60601-1 (Tip B/BF/CF kaçak akım sınırları, MOPP/MOOP), IEC 62304 yazılım sınıflaması ve ISO 10993 biyolojik değerlendirme matrisi.
4. **Klinik Değerlendirme ve PMS (%20):** ISO 14155 klinik araştırma tasarımı, biyoetik kurul süreçleri, vijilans/olay bildirimi ve periyodik güvenlik güncelleme raporu (PSUR).

---

## 3. Çözümlü Mühendislik Uygulaması (IEC 60601-1 + ISO 14971 Vakası)

**Senaryo:** Hastanın vücuduna yüzeysel elektrotlarla bağlanan **Tip BF** sınıfı taşınabilir bir EKG/biyosinyal izleme cihazı $230\text{ V}_{\text{AC}}$, $50\text{ Hz}$ şebekeden Sınıf II adaptörle beslenmektedir. Elektriksel güvenlik test laboratuvarında yapılan ölçümde hasta bağlantı parçalarındaki kaçak akım **normal durumda (NC)** $I_{NC} = 42\text{ }\mu\text{A}$, koruyucu bağlantının/bir yalıtımın bozulduğu **tek hata durumunda (SFC)** ise $I_{SFC} = 285\text{ }\mu\text{A}$ bulunmuştur.

1. **IEC 60601-1 Uygunluk Tahkiki (Tip BF, AC Hasta Kaçak Akımı):**
   - Standart limitler: Normal durum $I_{NC,\max} = 100\text{ }\mu\text{A}$, tek hata durumu $I_{SFC,\max} = 500\text{ }\mu\text{A}$ (Tip CF kalbe doğrudan temas için sırasıyla $10\text{ }\mu\text{A}$ ve $50\text{ }\mu\text{A}$).
   - **Güvenlik marjı hesabı:**
     $$\text{Marj}_{NC} = \frac{100 - 42}{100} \times 100 = \mathbf{\%58.0}, \qquad \text{Marj}_{SFC} = \frac{500 - 285}{500} \times 100 = \mathbf{\%43.0}$$
   - **Karar:** Cihaz **Tip BF** için uygundur. Ancak tasarım gelecekte doğrudan kalp kateterine bağlanacak bir **Tip CF** versiyona dönüştürülürse her iki ölçüm de limitin üstünde kalır ve çift hasta koruma aracı (**2 × MOPP** — ≥ 8 mm sızma mesafesi ve 4000 V$_{AC}$ dielektrik dayanım) zorunlu hâle gelir.

2. **ISO 14971 Risk Azaltma Doğrulaması:**
   - *Tehlike:* İzolasyon bariyerinde nem kaynaklı kaçak akım artışı $\to$ *Zarar:* Mikroşok / ventriküler fibrilasyon.
   - *Başlangıç Riski:* Olasılık $P = 3$ (ara sıra), Şiddet $S = 4$ (kritik) $\implies R = 12$ (kabul edilemez bölge).
   - *Risk Kontrol Önlemi (tasarım içi güvenlik, 1. öncelik):* 5 kV izole DC/DC dönüştürücü + yüksek gerilim optokuplör bariyeri ve kaçak akım izleme uyarısı.
   - *Artık Risk:* $P = 1$ (ihmal edilebilir), $S = 4$ $\implies R = 4$ (kabul edilebilir; fayda-risk oranı belgelenerek Risk Yönetim Raporu'na işlenir).

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Tasarım Geçmiş Dosyası (DHF) Özeti:** Kullanıcı ihtiyaçları $\to$ tasarım girdisi $\to$ doğrulama (V&V) $\to$ geçerli kılma izlenebilirlik matrisi.
- [ ] **ISO 14971 Risk Yönetim Dosyası:** Örnek FMEA/FTA tablosu ve risk kontrol etkinlik doğrulaması.
- [ ] **IEC 62304 Yazılım Mimarisi Notu:** Birim/entegrasyon testi kapsamı, SOUP (bilinmeyen kökenli yazılım) listesi ve siber güvenlik tehdit modeli.
- [ ] **Biyouyumluluk Değerlendirme Planı (BEP):** Temas türü ve süresine göre ISO 10993-1 seçim matrisi.

---

## 5. Biyomedikal Mühendisliği Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Biyomedikal / Kalite / Klinik Destek Mühendisi | Cihaz kalibrasyonu, IEC test hazırlığı, servis ve veri doğrulama |
| **Kıdemli (L5)** | Senior R&D / V&V / Reliability Engineer | Donanım-yazılım doğrulama, prototip risk analizi ve tasarım transferi |
| **Kurmay (L6)** | QA/RA Manager / Clinical Affairs Lead | AB MDR teknik dosya, onaylanmış kuruluş denetimleri ve ruhsat liderliği |
| **Üst Düzey (L7+)** | Principal Engineer / VP of Regulatory & Quality | Küresel ürün portföyü, klinik strateji ve düzenleyici uyum mimarisi |

---

## 6. Kaynakça

- ISO 13485:2016, *Medical devices — Quality management systems*.
- ISO 14971:2019, *Medical devices — Application of risk management to medical devices*.
- IEC 60601-1:2005+A2:2020, *Medical electrical equipment — Part 1: General requirements for basic safety and essential performance*.
- IEC 62304:2006+A1:2015, *Medical device software — Software life cycle processes*.
- Avrupa Parlamentosu ve Konseyi, *Tıbbi Cihaz Tüzüğü (AB) 2017/745 (MDR)*.
- Fries, R. C., *Reliable Design of Medical Devices*, 3. Baskı, CRC Press.

---

## 7. Öz-Değerlendirme Soruları

1. ISO 14971 kapsamında risk kontrol önlemlerinin tercih sırası (doğası gereği güvenli tasarım, koruyucu önlemler, güvenlik bilgisi/etiket) neden katı biçimde uygulanır?
2. Tip BF ve Tip CF hasta bağlantı parçaları arasındaki temel izolasyon ve kaçak akım farkını açıklayınız.
3. IEC 62304'e göre bir insülin pompası dozaj algoritması neden Sınıf A yerine Sınıf C yazılım olarak değerlendirilir?
4. Doğrulama (*Verification*) ile geçerli kılma (*Validation*) arasındaki farkı bir EKG cihazı örneği üzerinden açıklayınız.
