[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Yönetim Bilişim Sistemleri: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Yönetim Bilişim Sistemleri · Kademe 06 Ders ve Uygulama Modülü*

> *“Teknoloji strateji değildir; teknoloji, doğru yönetişim ve süreç mimarisiyle birleştiğinde sürdürülebilir rekabet avantajına dönüşür.”*

Bu modül, **Yönetim Bilişim Sistemleri (YBS / MIS)** akademik altyapısını BT yönetişimi ve hizmet yönetimi standartlarına (**COBIT 2019, ITIL 4, TOGAF 10**), bilgi güvenliği ve veri koruma düzenlemelerine (**ISO/IEC 27001, BDDK Bilgi Sistemleri Yön., KVKK, DORA**), çevik/ürün ve bulut mimarisi sertifikasyonlarına (**AWS, Azure, CISA, PMP, CBAP**) dönüştürmek üzere hazırlanmıştır. YBS uzmanı, iş hedefleri ile mühendislik/BT yatırımları arasındaki köprüyü kuran yönetişim mimarıdır.

---

## 1. Küresel ve Ulusal Standartlar ile Düzenleyici Çerçeve

| Kategori | Standart / Mevzuat | Kurum | Kapsam ve YBS Açısından Değer |
| :--- | :--- | :--- | :--- |
| **BT Yönetişimi & Denetim** | **COBIT 2019 / ITAF** | ISACA | Kurumsal hedeflerin BT hedeflerine hizalanması, risk optimizasyonu ve BT genel kontrolleri (ITGC). |
| **BT Hizmet Yönetimi (ITSM)** | **ITIL 4 / ISO/IEC 20000-1** | PeopleCert / ISO | Hizmet değer zinciri, olay/problem/değişiklik yönetimi, SLA/OLA ve sürekli hizmet iyileştirme. |
| **Kurumsal Mimari** | **TOGAF 10 / ArchiMate 3.2** | The Open Group | İş, veri, uygulama ve teknoloji mimarisi (ADM döngüsü) ile dijital dönüşüm yol haritası. |
| **Bilgi Güvenliği & İş Sürekliliği** | **ISO/IEC 27001:2022 / ISO 22301 / NIST CSF 2.0** | ISO / NIST | BGYS, erişim/varlık kontrolleri, RTO/RPO felaket kurtarma ve siber dayanıklılık. |
| **Veri & Yapay Zekâ Yönetişimi** | **DAMA-DMBOK 2 / ISO/IEC 42001 / KVKK (6698)** | DAMA / ISO / KVKK | Ana veri (MDM), veri kalitesi, veri kataloğu, sorumlu yapay zekâ ve kişisel veri uyumu. |
| **Finans / Kritik Altyapı BT** | **BDDK BSEHY / AB DORA / CBDDO BİG Rehberi** | BDDK / AB / CBDDO | Bankacılık ve kamu BT denetimleri, sızma testi, dış hizmet (bulut) riskleri ve olay bildirimi. |
| **İş Analizi & Proje** | **IIBA BABOK v3 / PMI PMBOK 7 / BPMN 2.0** | IIBA / PMI / OMG | Gereksinim mühendisliği, iş süreci modelleme, fayda yönetimi ve çevik/hibrit teslimat. |
| **ERP & Yazılım Kalitesi** | **SAP Activate / ISO/IEC 25010** | SAP / ISO | Kurumsal kaynak planlama (ERP) devreye alma metodolojisi ve yazılım kalite nitelikleri. |

### 1.1. Uluslararası YBS Sertifikasyon Karşılaştırması

| Sertifikasyon | Veren Kurum | Ön Koşul | Sınav Formatı & Süre | Yaklaşık Ücret | Yenileme |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **ITIL 4 Foundation** | PeopleCert | Yok | 40 soru, 60 dk (%65 başarı) | 350–450 USD | 3 yıl (CPD / yenileme) |
| **CISA (Certified Information Systems Auditor)** | ISACA | 5 yıl BT denetim deneyimi (eğitimle indirim) | 150 soru, 4 saat | 575–760 USD | 3 yıl (120 CPE) |
| **CISM / CRISC** | ISACA | 3–5 yıl güvenlik/risk deneyimi | 150 soru, 4 saat | 575–760 USD | 3 yıl (120 CPE) |
| **TOGAF Enterprise Architecture (Part 1+2)** | The Open Group | Yok | Part 1: 40 soru; Part 2: 8 vaka | 595–695 USD | Ömür boyu (sürüm bazlı) |
| **CBAP / ECBA (Business Analysis)** | IIBA | ECBA: yok; CBAP: 7.500 saat | ECBA: 50 soru; CBAP: 120 soru | 150–450 USD | ECBA: yok; CBAP: 3 yıl |
| **AWS Certified Solutions Architect – Assoc. / AZ-305** | AWS / Microsoft | Temel bulut bilgisi | 65 soru, 130 dk | 150–165 USD | 3 yıl (AWS) / 1 yıl (MS) |
| **CDMP (Data Management Professional)** | DAMA | Yok (seviye puan bazlı) | 100 soru, 90 dk | 311 USD | 3 yıl |
| **PMP / PSM I** | PMI / Scrum.org | PSM I: yok; PMP: 36 ay deneyim | 80–180 soru | 200–575 USD | PSM I: ömür boyu; PMP: 3 yıl |

---

## 2. Sertifikasyon ve Sınav Hazırlık Yol Haritası

| Dönem | Odak Modülü | Hedef Sertifika / Uygulama | Haftalık Tempo |
| :--- | :--- | :--- | :--- |
| **1–3. Ay** | İş analizi, BPMN 2.0 ve SQL/veri temelleri | **IIBA ECBA** veya **PSM I** + gereksinim/BPMN dosyası | 6–8 saat |
| **4–6. Ay** | BT hizmet yönetimi ve ITGC mantığı | **ITIL 4 Foundation** + SLA/değişiklik yönetimi akışı | 8–10 saat |
| **7–9. Ay** | Bulut mimarisi ve veri analitiği | **AWS SAA** veya **Microsoft PL-300 / AZ-900** | 10–12 saat |
| **10–12. Ay** | Bilgi güvenliği, BT denetimi veya mimari | **ISO 27001 / CISA** (Associate/aday) veya **COBIT 2019** | 10–12 saat |

### Sınav ve Uygulama Ağırlık Dağılımı

1. **BT Yönetişimi, Denetim ve Uyum (%25):** COBIT 2019 (EDM/APO/BAI/DSS/MEA), ITGC (erişim, değişiklik, yedekleme, iş sürekliliği), BDDK BSEHY ve KVKK.
2. **Hizmet, Süreç ve Proje Yönetimi (%25):** ITIL 4 olay/problem/değişiklik yönetimi, SLA/MTTR, BPMN 2.0 ve çevik/PMP hibrit teslimat.
3. **Kurumsal Mimari ve Bulut/ERP (%25):** TOGAF ADM, entegrasyon (API/ESB/ETL), bulut TCO ve ERP geçiş stratejileri (Big Bang vs Phased).
4. **Veri Yönetişimi ve Siber Dayanıklılık (%25):** DAMA veri kalitesi boyutları, ISO 27001 Ek-A, RTO/RPO ve ISO 42001 AI risk yönetimi.

---

## 3. Uygulamalı Vaka Çalışması: Kurumsal ERP + Bulut Geçişinde SLA, RTO/RPO ve TCO Analizi

**Senaryo:** Orta ölçekli bir perakende şirketi (180 mağaza), şirket içi (on-premise) eski ERP sunucularını bulut tabanlı modern bir ERP’ye taşımaktadır. CIO, 3 yıllık Toplam Sahip Olma Maliyeti (**TCO**), kesinti maliyeti ve ISO 22301/27001 iş sürekliliği hedeflerini onaylamadan önce analiz istemektedir.

### Adım 1: 3 Yıllık On-Premise vs Bulut TCO Karşılaştırması

| Maliyet Kalemi (3 Yıl Toplam) | Mevcut On-Premise (USD) | Hedef Bulut SaaS/IaaS (USD) |
| :--- | :---: | :---: |
| Donanım Yenileme & Sunucu Lisansı | 360.000 | 0 |
| Yıllık Bakım, Veri Merkezi, Enerji & Soğutma | 180.000 | 0 |
| Bulut Abonelik + Veritabanı + Depolama | 0 | 420.000 |
| Geçiş, Veri Temizleme & Entegrasyon (tek seferlik) | 0 | 110.000 |
| BT Operasyon Ekibi (kısmi adam-ay) | 240.000 | 120.000 |
| Yedekleme, DR & Güvenlik İzleme (SIEM) | 90.000 | 60.000 |
| **Toplam 3 Yıllık TCO** | **870.000 USD** | **710.000 USD** |

```text
3 Yıllık Net TCO Tasarrufu = 870.000 - 710.000 = 160.000 USD (%18,4 düşüş)
Yıllıklandırma (ilk geçiş hariç koşu oranı):
  On-Premise = 290.000 USD/yıl
  Bulut      = (710.000 - 110.000) / 3 = 200.000 USD/yıl  (yılda 90.000 USD OPEX avantajı)
Geçiş Yatırımı Geri Ödeme Süresi = 110.000 / 90.000 ≈ 1,22 yıl (14,7 ay)
```

### Adım 2: SLA, Erişilebilirlik ve Felaket Kurtarma (RTO/RPO) Hesabı

Hedeflenen aylık SLA: **%99,9** (30 gün = `43.200 dakika`).

```text
İzin Verilen Azami Planlanmamış Kesinti (Aylık):
  43.200 × (1 - 0,999) = 43,2 dakika / ay
  Yıllık (365 gün = 525.600 dk) ≈ 8,76 saat / yıl

Karşılaştırma (%99,99 SLA):
  Yıllık azami kesinti = 52,56 dakika / yıl

Eğer 1 saatlik POS/ERP kesintisinin satış kaybı 12.000 USD ise:
  RTO (Kurtarma Süresi Hedefi) = 30 dk  -> tek olay maliyeti ≤ 6.000 USD
  RPO (Kurtarma Noktası Hedefi) = 5 dk  -> azami 5 dakikalık fiş verisi replikasyonu gerekir (asenkron sürekli replikasyon).
```

### Adım 3: COBIT 2019 & ISO 27001 / KVKK Geçiş Kontrol Matrisi

| Kontrol Alanı | Standart / Mevzuat | Bulgu / Risk | Zorunlu Önlem |
| :--- | :--- | :--- | :--- |
| **Erişim ve Görev Ayrılığı (SoD)** | COBIT DSS05 / BDDK / CISA | Eski ERP’de 14 kullanıcıda hem satın alma hem ödeme onayı var | RBAC + SoD matrisi yeniden kurulur, PAM/MFA devreye alınır |
| **Değişiklik Yönetimi** | ITIL 4 / COBIT BAI06 | Doğrudan canlı ortama yama çıkışı | Dev → Test → UAT → Prod boru hattı ve CAB onayı zorunlu kılınır |
| **Kişisel Veri Yurt Dışı Aktarımı** | 6698 sayılı KVKK (Md. 9) | Bulut bölgesi AB’de seçilmiş | Standart sözleşme / yeterli koruma taahhütnamesi veya yerli bölge seçimi |
| **AI Talep Tahmin Modülü** | ISO/IEC 42001 | Kara kutu stok tahmini hatası | İnsan denetimli onay (human-in-the-loop) ve aylık sapma raporu |

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **İş Analizi ve Süreç Modeli:** Bir uçtan uca sürecin (siparişten tahsilata) BPMN 2.0 diyagramı, kullanıcı hikayeleri ve kabul kriterleri.
- [ ] **Kurumsal Mimari & TCO Dosyası:** TOGAF katmanlı basit mimari şema + 3 yıllık On-Prem vs Cloud TCO ve ROI tablosu.
- [ ] **ITGC & KVKK Uyum Kontrol Listesi:** Erişim yönetimi, SoD matrisi, yedekleme/RTO-RPO testi ve veri envanteri özeti.
- [ ] **BI ve Veri Yönetişimi Paneli:** SQL + Power BI/Tableau ile oluşturulmuş KPI raporu ve DAMA veri kalitesi kuralları.
- [ ] **ITIL 4 Hizmet Kataloğu:** Olay öncelik matrisi (Etki × Aciliyet), SLA hedefleri ve eskalasyon tablosu.

---

## 5. Yönetim Bilişim Sistemleri Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Standart Sahipliği |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | İş Analisti, BI/Veri Analisti, ERP/ITSM Uzman Yrd. | Gereksinim toplama, SQL raporlama, BPMN çizimi, olay/talep takibi. |
| **Kıdemli (L5)** | Kıdemli İş Analisti, BT Denetçisi, Bulut/SAP Danışmanı | UAT ve proje yönetimi, CISA/ITGC kontrolleri, API/veri entegrasyonu, SLA izleme. |
| **Yönetici (L6)** | BT Yönetişim Müdürü, Dijital Dönüşüm Müdürü, Kurumsal Mimar | COBIT/ISO 27001 uyumu, ERP bütçesi, tedarikçi/bulut SLA sözleşmeleri, TOGAF. |
| **Üst Düzey (L7+)** | CIO, CDO (Chief Digital/Data Officer), VP Enterprise Tech | Teknoloji stratejisi, siber dayanıklılık, veri/AI yönetişimi ve yönetim kurulu sunumları. |

---

## 6. Öz Değerlendirme ve Sınav Hazırlık Soruları

1. **RTO ile RPO arasındaki temel fark nedir?** *(Cevap anahtarı: RTO kesinti sonrası sistemin ne kadar sürede yeniden ayağa kalkacağını; RPO ise en fazla kaç dakikalık/saatlik veri kaybının kabul edilebileceğini tanımlar.)*
2. **Bir BT denetiminde "Görevler Ayrılığı" (Segregation of Duties — SoD) ihlali neden kritik bir bulgudur?** *(Cevap anahtarı: Tek bir kullanıcının bir işlemi hem başlatıp hem onaylayıp hem kaydedebilmesi hata ve suistimal/dolandırıcılık riskini doğrudan artırır.)*
3. **Aylık %99,9 erişilebilirlik SLA’sı olan bir sistem yılda yaklaşık kaç saat planlanmamış kesinti yaşayabilir?** *(Cevap anahtarı: $525.600 \times 0,001 = 525,6$ dakika $\approx 8,76$ saat.)*
4. **ITIL 4’te "Olay" (Incident) ile "Problem" arasındaki fark nedir?** *(Cevap anahtarı: Olay, hizmeti kesintiye uğratan veya kalitesini düşüren tekil durumdur —amaç hızlı geri döndürmedir—; Problem ise bir veya daha fazla olayın altında yatan kök nedendir.)*
5. **COBIT 2019’da "Yönetişim" (Governance — EDM) ile "Yönetim" (Management — APO/BAI/DSS/MEA) rolleri nasıl ayrılır?** *(Cevap anahtarı: Yönetişim paydaş ihtiyaçlarını değerlendirir, yönlendirir ve izler (Yönetim Kurulu sorumluluğu); Yönetim ise bu yönde planlar, inşa eder, çalıştırır ve izler.)*

---

## Kaynakça

1. Laudon, K. C., & Laudon, J. P. (2022). *Management Information Systems: Managing the Digital Firm* (17th ed.). Pearson.
2. ISACA. (2019). *COBIT 2019 Framework: Introduction and Methodology & Governance and Management Objectives*. ISACA.
3. AXELOS / PeopleCert. (2019). *ITIL Foundation: ITIL 4 Edition*. TSO.
4. The Open Group. (2022). *The TOGAF Standard, 10th Edition*.
5. IIBA. (2015). *A Guide to the Business Analysis Body of Knowledge (BABOK Guide v3)*.
6. DAMA International. (2017). *DAMA-DMBOK: Data Management Body of Knowledge* (2nd ed.).
7. ISO/IEC. (2022). *ISO/IEC 27001* & (2023) *ISO/IEC 42001*. ISO.
8. BDDK. *Bankaların Bilgi Sistemleri ve Elektronik Bankacılık Hizmetleri Hakkında Yönetmelik (BSEHY)* ve Cumhurbaşkanlığı Dijital Dönüşüm Ofisi *Bilgi ve İletişim Güvenliği Rehberi*.
