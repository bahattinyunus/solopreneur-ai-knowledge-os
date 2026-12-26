[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Finansal Teknolojiler (FinTech): Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Finansal Teknolojiler (FinTech) · Kademe 06 Ders ve Uygulama Modülü*

> *“FinTech’te hız yalnızca rekabet avantajıdır; güven, ödeme güvenliği ve düzenleyici uyum ise lisanslı olarak piyasada kalabilmenin tek koşuludur.”*

Bu modül, **Finansal Teknolojiler (FinTech)** disiplinlerarasi birikimini küresel ödeme ve mesajlaşma standartlarına (**PCI-DSS v4.0, ISO 20022, EMV/3DS 2.x**), açık bankacılık ve dijital finans regülasyonlarına (**AB PSD2/PSD3, DORA, FIDA, Türkiye 6493 SK & TCMB/BDDK mevzuatı**), finansal suçlarla mücadele ve dijital kimlik çerçevelerine (**FATF, MASAK Uzaktan Kimlik Tespiti, KVKK**) ve sektörde yüksek talep gören sertifikasyonlara dönüştürmek üzere hazırlanmıştır.

---

## 1. Küresel ve Ulusal Standartlar ile Düzenleyici Çerçeve

| Kategori | Standart / Mevzuat | Kurum | Kapsam ve FinTech Açısından Değer |
| :--- | :--- | :--- | :--- |
| **Kartlı Ödeme Güvenliği** | **PCI-DSS v4.0.1 / 3DS 2.x / Tokenization** | PCI SSC / EMVCo | Kart verisi işleyen, saklayan veya ileten tüm ödeme kuruluşları için şifreleme, MFA, segmentasyon ve düzenli sızma testi. |
| **Ödeme Mesajlaşma Standardı** | **ISO 20022 / SEPA / FAST** | ISO / SWIFT / TCMB | Zengin yapılandırılmış XML ödeme mesajları (`pacs.008`, `camt.053`), mutabakat otomasyonu ve AML veri kalitesi. |
| **Ulusal Ödeme & E-Para** | **6493 Sayılı Kanun / TCMB Ödeme Hiz. Yön.** | TCMB | Ödeme kuruluşu/elektronik para lisansı, asgari özsermaye, teminat/koruma hesabı (safeguarding), BKM/FAST ve QR kod standardı. |
| **Açık Bankacılık & API** | **AB PSD2 (SCA) / PSD3 / TCMB ÖBHS** | EBA / TCMB | Ödeme emri başlatma (PIS/ÖBHS) ve hesap bilgisi sağlama (AIS/HBHS), güçlü müşteri doğrulaması (SCA) ve OAuth 2.0/FAPI güvenliği. |
| **Dijital Operasyonel Dayanıklılık** | **AB DORA / BDDK BSEHY / ISO 27001** | AB / BDDK / ISO | ICT risk yönetimi, üçüncü taraf bulut konsantrasyonu, siber olay bildirimi ve yıllık dayanıklılık testleri (TLPT). |
| **AML / KYC / Dolandırıcılık** | **FATF / 5549 SK / BDDK Uzaktan Kimlik** | FATF / MASAK / BDDK | Canlılık testi, NFC kimlik doğrulama, gerçek zamanlı işlem izleme, yaptırım taraması ve ŞİB bildirimi. |
| **Veri Koruma & AI Kredi Skorlama** | **6698 KVKK / GDPR / AB AI Act / SR 11-7** | KVKK / AB / FED | Alternatif kredi skorlamasında açıklanabilirlik, adillik, açık rıza ve otomatik kararlara itiraz hakkı. |
| **Dijital Bankacılık & Servis Modeli** | **BDDK Dijital Banka ve BaaS Yönetmeliği** | BDDK | Şubesiz dijital bankalar, servis modeli bankacılığı (Banking-as-a-Service) ve arayüz sağlayıcı sorumlulukları. |

### 1.1. Uluslararası FinTech, Ödeme ve RegTech Sertifikasyon Karşılaştırması

| Sertifikasyon | Veren Kurum | Ön Koşul | Sınav Formatı & Süre | Yaklaşık Ücret | Yenileme |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **CFTE / Oxford / NUS FinTech Sertifikası** | CFTE / Üniversiteler | Ön koşul yok | Modüler video + proje/sınav | 500–2.500 USD | Ömür boyu |
| **CAMS (Anti-Money Laundering Specialist)** | ACAMS | Kredi puanı (lisans + deneyim) | 120 soru, 210 dk | 1.795–2.295 USD | 3 yıl (60 kredi) |
| **CFE (Certified Fraud Examiner)** | ACFE | Lisans + deneyim puanı | 4 bölüm, 400 soru | ~1.000–1.500 USD | Yıllık 20 CPE |
| **PCI PCIP / QSA (Payment Security)** | PCI SSC | QSA için kurum + deneyim; PCIP genel | Eğitim + sınav | 1.800–3.500 USD | 3 yıl / yıllık |
| **CISA / CRISC (Finansal BT Risk)** | ISACA | 3–5 yıl BT denetim/risk deneyimi | 150 soru, 4 saat | 575–760 USD | 3 yıl (120 CPE) |
| **AWS Security / Solutions Architect** | AWS | Temel bulut bilgisi | 65 soru, 130–170 dk | 150–300 USD | 3 yıl |
| **SCR / FRM (Risk & Nicel Finans)** | GARP | FRM için 2 yıl deneyim | 80–100 soru | 650–1.600 USD | CPD / üyelik |

---

## 2. Sertifikasyon ve Sınav Hazırlık Yol Haritası

| Dönem | Odak Modülü | Hedef Sertifika / Uygulama | Haftalık Tempo |
| :--- | :--- | :--- | :--- |
| **1–3. Ay** | Ödeme rayları, FAST/BKM, ISO 20022 ve 6493 SK | **PCI-DSS v4.0** temelleri + API ödeme akış şeması | 8–10 saat |
| **4–6. Ay** | Açık bankacılık (PSD2/OAuth 2.0/FAPI) ve SCA | **Open Banking API sandbox** + JWT/mTLS güvenliği | 8–10 saat |
| **7–9. Ay** | AML/KYC, dolandırıcılık tespiti ve kredi skorlama | **CAMS** veya **CFE** modülleri + Python anomali modeli | 10–12 saat |
| **10–12. Ay** | Bulut dayanıklılığı, DORA ve ürün ekonomisi | **AWS SAA / Security** + FinTech birim ekonomi raporu | 10–12 saat |

### Sınav ve Uygulama Ağırlık Dağılımı

1. **Ödeme Sistemleri ve Altyapı (%30):** Kart yetkilendirme-takas-mutabakat (4-party model), ISO 20022 mesajları, PCI-DSS v4.0.1 ve 3DS 2.x/SCA.
2. **Regülasyon, Lisanslama ve Açık Bankacılık (%25):** 6493 SK, TCMB koruma hesapları, BaaS sözleşmeleri, PSD2/PSD3 ve DORA uyumu.
3. **Dolandırıcılık Önleme, AML ve Risk (%25):** Uzaktan KYC, gerçek zamanlı kural + ML skorlama, chargeback yönetimi ve MASAK/FATF.
4. **FinTech Birim Ekonomisi ve Veri/AI (%20):** Takas/komisyon (take rate), CAC/LTV, BNPL kredi kaybı (NPL) ve açıklanabilir skorlama (SHAP).

---

## 3. Uygulamalı Vaka Çalışması: Dijital Cüzdan & Ödeme Kuruluşu Birim Ekonomisi, Chargeback Eşiği ve PCI/KYC Atölyesi

**Senaryo:** 6493 sayılı Kanun kapsamında lisans başvurusu yapan *RotaPay E-Para A.Ş.*, KOBİ’lere sanal POS ve dijital cüzdan hizmeti sunmaktadır. Aylık toplam işlem hacmi (**TPV**) **100 milyon TL**’dir.

**Finansal Parametreler:**
- Ortalama üye işyeri komisyon oranı (MDR / Take Rate): **%2,20**
- Kart şeması + banka takas (interchange & scheme) maliyeti: **%1,45**
- Fraud/dolandırıcılık ve ters ibraz (chargeback) net kaybı: **%0,15**
- İşlem başı altyapı + 3DS/SMS/API maliyeti (ortalama sepet **1.000 TL**, yani aylık 100.000 işlem): **1,50 TL / işlem**
- Sabit aylık ekip, lisans, PCI-DSS denetim, SIEM ve ofis gideri: **350.000 TL / ay**

### Adım 1: Brüt Katkı Marjı, Net Take Rate ve Başabaş TPV

```text
Brüt İşlem Geliri (Aylık):
  100.000.000 × %2,20 = 2.200.000 TL

Değişken Doğrudan Maliyetler (Aylık):
  Takas & Şema (%1,45):      1.450.000 TL
  Fraud/Chargeback (%0,15):    150.000 TL
  API/3DS/Altyapı (100k×1,5):  150.000 TL
  Toplam Değişken Maliyet:   1.750.000 TL

Aylık Brüt Katkı (Contribution Margin):
  2.200.000 - 1.750.000 = 450.000 TL
  Net Take Rate (Ağırlıklı) = 450.000 / 100.000.000 = %0,45 (45 baz puan)

Aylık Faaliyet Kârı (EBITDA):
  450.000 - 350.000 = +100.000 TL / ay

Başabaş Aylık TPV:
  350.000 / 0,0045 ≈ 77.777.778 TL / ay (~77,8M TL TPV)
```

### Adım 2: Fraud/Chargeback Stres Testi ve Kart Şeması İzleme Eşiği

Visa/Mastercard programlarında yüksek ters ibraz oranı (genellikle **%0,9–%1,0** ve üzeri) para cezası ve üye işyeri feshi riski doğurur. Ayrıca 60 baz puanlık (%0,60) bir fraud sıçraması tüm kârlılığı sıfırlar (`%0,45` net katkı < `%0,60` ek kayıp).

### Adım 3: Lisanslama ve Güvenlik Uyum Matrisi

| Kontrol / Yükümlülük | Standart / Mevzuat | Bulgu / Risk | Zorunlu Mimari Aksiyon |
| :--- | :--- | :--- | :--- |
| **Müşteri Fonlarının Korunması** | 6493 SK / TCMB Yön. | E-para fonları işletme hesabıyla karışmış | Anlaşmalı bankada ayrı **koruma hesabı (safeguarding)** ve günlük mutabakat kurulur |
| **Kart Verisi Saklama** | PCI-DSS v4.0.1 | PAN (kart no) uygulama loglarına düz metin yazılmış | Tokenization + KMS/HSM şifreleme + log maskeleme ve yıllık QSA denetimi |
| **Güçlü Müşteri Doğrulaması** | PSD2 SCA / TCMB ÖBHS | Tek faktörlü şifreyle yüksek tutarlı transfer | İki bağımsız faktör (biyometrik/cihaz + OTP) ve dinamik bağlama (dynamic linking) |
| **İşlem İzleme & ŞİB** | 5549 SK / MASAK / FATF | Hızlı ardışık mikro transferler (smurfing) yakalanmıyor | Gerçek zamanlı hız kuralları (velocity rules) + anomali ML modeli + vaka ekranı |

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **FinTech Birim Ekonomi & TPV Modeli:** Take rate, interchange, fraud, altyapı ve CAC/LTV bazlı 24 aylık projeksiyon.
- [ ] **Ödeme Akış ve ISO 20022 Dokümanı:** Kartlı ödeme + FAST/açık bankacılık sekans diyagramı ve örnek `pacs.008` alan eşleştirmesi.
- [ ] **PCI-DSS & Tehdit Modeli Özeti:** Kart sahibi verisi ortamı (CDE) kapsam daraltma (tokenization) şeması ve güvenlik kontrol matrisi.
- [ ] **Fraud / AML Anomali Projesi:** Python ile dengesiz veri setinde (SMOTE / Precision-Recall AUC) kart dolandırıcılığı tespiti.
- [ ] **6493 SK / DORA Uyum Notu:** Koruma hesabı, üçüncü taraf bulut SLA ve siber olay bildirim (24 saat) prosedürü.

---

## 5. Finansal Teknolojiler Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Standart Sahipliği |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Ödeme Operasyon / Fraud / Ürün Analisti | Chargeback takibi, mutabakat, KYC incelemesi, API testleri ve KPI panoları. |
| **Kıdemli (L5)** | FinTech Ürün Yöneticisi, Uyum/AML Uzmanı, Çözüm Mimarı | Açık bankacılık API tasarımı, PCI-DSS kapsam yönetimi, take rate optimizasyonu. |
| **Yönetici (L6)** | Uyum Başkanı (MLRO), Ödeme Sistemleri Müdürü, Head of Risk | TCMB/BDDK lisans denetimleri, fraud motoru performansı, BaaS ortaklıkları. |
| **Üst Düzey (L7+)** | FinTech CEO / CPO / CRO / Chief Compliance Officer | Yeni ödeme rayı/lisans genişlemesi, çok ülkeli regülasyon ve sermaye turları. |

---

## 6. Öz Değerlendirme ve Sınav Hazırlık Soruları

1. **PSD2 kapsamında "Güçlü Müşteri Doğrulaması" (SCA) hangi üç kategoriden en az ikisinin bağımsız olarak doğrulanmasını gerektirir?** *(Cevap anahtarı: Bilgi —şifre/PIN—, Sahiplik —telefon/donanım jetonu— ve Biyometrik özellik —parmak izi/yüz.)*
2. **ISO 20022 standardının klasik MT mesajlarına (MT103 vb.) göre en büyük avantajı nedir?** *(Cevap anahtarı: Zengin, yapılandırılmış XML/JSON veri alanları sayesinde otomatik mutabakat, daha doğru AML/yaptırım taraması ve uçtan uca izlenebilirlik sağlamasıdır.)*
3. **E-para kuruluşlarında "safeguarding" (koruma hesabı) yükümlülüğünün amacı nedir?** *(Cevap anahtarı: Kuruluşun iflası veya likidite krizi durumunda müşterilerden toplanan e-para bakiyelerinin şirketin kendi ticari alacaklılarından yasal olarak ayrı tutularak korunmasıdır.)*
4. **Take rate %2,0, interchange+şema %1,3, fraud+API %0,3 ve sabit aylık gider 400.000 TL ise başabaş aylık TPV kaç TL’dir?** *(Cevap anahtarı: Net katkı oranı $= \%2,0 - \%1,6 = \%0,40$; Başabaş TPV $= 400.000 / 0,0040 = 100.000.000$ TL.)*
5. **PCI-DSS kapsamını daraltmak (descoping) için kullanılan en yaygın mimari teknik nedir?** *(Cevap anahtarı: Gerçek kart numarasının (PAN) anlamsız bir jetonla (token) değiştirildiği "tokenization" ve uçtan uca şifreleme —P2PE— teknikleridir.)*

---

## Kaynakça

1. Arner, D. W., Barberis, J., & Buckley, R. P. (2016). *The Evolution of FinTech: A New Post-Crisis Paradigm?*. Georgetown Journal of International Law.
2. Chishti, S., & Barberis, J. (2016). *The FinTech Book*. Wiley.
3. PCI Security Standards Council. (2024). *PCI Data Security Standard (PCI DSS) v4.0.1*.
4. ISO. *ISO 20022: Financial Services — Universal Financial Industry Message Scheme*.
5. European Union. *PSD2 (EU) 2015/2366*, *DORA (EU) 2022/2554* ve *PSD3/PSR Teklif Çerçevesi*.
6. T.C. Mevzuat. *6493 sayılı Ödeme ve Menkul Kıymet Mutabakat Sistemleri, Ödeme Hizmetleri ve Elektronik Para Kuruluşları Hakkında Kanun* ve TCMB *Ödeme Hizmetleri ve Elektronik Para İhracı Yönetmeliği*.
7. BDDK. *Dijital Bankaların Faaliyet Esasları ile Servis Modeli Bankacılığı Hakkında Yönetmelik* ve *Uzaktan Kimlik Tespiti Yönetmeliği*.
8. MASAK & FATF. *5549 sayılı Kanun* ve *FATF Recommendations*.
