[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 İşletme Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *İşletme Mühendisliği · Kademe 06 Ders ve Uygulama Modülü*

> *“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming***

Bu modül, **İşletme Mühendisliği** akademik birikimini mühendislik analitiği ile kurumsal yönetim, finans, bilgi sistemleri, risk ve sürdürülebilirlik yönetişiminin kesişiminde yer alan uluslararası standartlara ve doğrulanabilir mesleki sertifikasyonlara dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Kurumsal Risk Yönetimi** | **ISO 31000 · COSO ERM** | ISO / COSO | Risk tanımlama, iç kontrol, denetim ve stratejik risk iştahı çerçevesi |
| **Kalite ve Süreç Yönetimi** | **ISO 9001:2015 · ASQ CSSGB/CSSBB** | ISO / ASQ | Süreç tabanlı KYS, DMAIC, hizmet ve üretimde varyasyon azaltma |
| **Bilgi Teknolojileri Yönetişimi** | **ISO/IEC 27001 · COBIT 2019 · ITIL 4** | ISO / ISACA / Axelos | Bilgi güvenliği, BT-iş stratejisi uyumu ve hizmet yönetimi (ITSM) |
| **İş Sürekliliği** | **ISO 22301** | ISO | Kriz, tedarik kesintisi ve siber olaylarda RTO/RPO ve iş sürekliliği planı (BCP) |
| **Proje & İş Analitiği** | **PMI PMP · IIBA CBAP · PSM I** | PMI / IIBA / Scrum.org | Şelale/çevik proje yönetimi, gereksinim mühendisliği ve ürün sahipliği |
| **Sürdürülebilirlik Raporlaması** | **GRI · ESRS / TSRS · ISO 14064** | GRI / EFRAG / KGK | ESG uyumu, Kapsam 1-2-3 karbon envanteri ve çift önemlilik analizi |
| **Kurumsal Yazılım (ERP)** | **SAP S/4HANA Associate · BPMN 2.0** | SAP / OMG | Uçtan uca FI/CO/MM/SD/PP entegrasyonu ve standart iş süreci modelleme |

---

## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı (PMP + CBAP + ISO 31000 Odaklı)

1. **Stratejik Yönetim, Finans ve Yatırım Analizi (%30):** NPV/IRR, başabaş analizi, sermaye maliyeti (WACC), dengeli skor kartı (BSC) ve birim ekonomi.
2. **Süreç Yönetimi ve Operasyonel Mükemmeliyet (%25):** BPMN 2.0, yalın yönetim, değer akış haritalama, SLA/KPI tasarımı ve Altı Sigma.
3. **Proje, Risk ve Kurumsal Yönetişim (%25):** PMBOK/PMP bilgi alanları, risk matrisi, COSO iç kontrol ve sözleşme yönetimi.
4. **ERP, Veri Analitiği ve Dijital Dönüşüm (%20):** İş zekâsı (Power BI/SQL), tahminleme, CRM/ERP mimarisi ve ISO 27001 uyumu.

---

## 3. Çözümlü Mühendislik Uygulaması (Yatırım Fizibilitesi ve Karar Analizi)

**Senaryo:** Bir imalat işletmesi, ERP + otomasyon dönüşüm projesi için başlangıçta $I_0 = 1.000.000\text{ TL}$ yatırım yapmayı planlamaktadır. Projenin 4 yıllık ekonomik ömrü boyunca sağlayacağı beklenen net nakit girişleri sırasıyla $CF_1 = 350.000\text{ TL}$, $CF_2 = 400.000\text{ TL}$, $CF_3 = 420.000\text{ TL}$ ve $CF_4 = 380.000\text{ TL}$'dir. Şirketin ağırlıklı ortalama sermaye maliyeti (WACC) $r = \%15$ olduğuna göre **NPV**, **PI**, **IRR**, **statik** ve **dinamik geri ödeme sürelerini** hesaplayarak yatırım kararı veriniz.

**Çözüm:**

1. **İskonto Edilmiş Nakit Akışları Tablosu ($r = \%15$):**

   | Yıl ($t$) | Nakit Akışı ($CF_t$) | İskonto Faktörü $(1.15)^{-t}$ | Bugünkü Değer ($PV_t$) | Kümülatif $PV$ |
   | :---: | :---: | :---: | :---: | :---: |
   | 0 | $-1.000.000$ | $1.0000$ | $-1.000.000$ | $-1.000.000$ |
   | 1 | $+350.000$ | $0.8696$ | $+304.348$ | $-695.652$ |
   | 2 | $+400.000$ | $0.7561$ | $+302.457$ | $-393.195$ |
   | 3 | $+420.000$ | $0.6575$ | $+276.157$ | $-117.038$ |
   | 4 | $+380.000$ | $0.5718$ | $+217.266$ | **$+100.228$** |

2. **Net Bugünkü Değer (NPV) ve Kârlılık Endeksi (PI):**
   $$NPV = 1.100.228 - 1.000.000 = \mathbf{+100.228\text{ TL}} > 0$$
   $$PI = \frac{\sum PV_t}{I_0} = \frac{1.100.228}{1.000.000} = \mathbf{1.100} > 1$$

3. **İç Verim Oranı (IRR):**
   $r = \%20$ denendiğinde $\sum PV_t = \frac{350}{1.2} + \frac{400}{1.44} + \frac{420}{1.728} + \frac{380}{2.0736} = 995.770\text{ TL}$ ($NPV_{20\%} = -4.230\text{ TL}$).
   Doğrusal interpolasyonla:
   $$IRR \approx 15\% + \frac{100.228}{100.228 + 4.230} \times (20\% - 15\%) = \mathbf{\%19.80} > WACC\ (\%15)$$

4. **Geri Ödeme Süresi (Statik ve Dinamik):**
   - *Statik:* $2 + \frac{1.000.000 - 750.000}{420.000} = \mathbf{2.60\text{ yıl}}$
   - *İskonto Edilmiş (Dinamik):* $3 + \frac{117.038}{217.266} = \mathbf{3.54\text{ yıl}}$

**Karar:** Pozitif NPV, $PI = 1.10$ ve WACC'yi 4.80 puan aşan IRR (%19.80) nedeniyle yatırım finansal açıdan uygundur. Ancak dinamik geri ödeme süresinin 4 yıllık proje ömrüne yakın olması ($3.54$ yıl) sebebiyle uygulama öncesinde **±%15 nakit akışı duyarlılık analizi** ve aşamalı devreye alma risk planı zorunludur.

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **İş Planı & Fizibilite Dosyası:** Gelir/maliyet projeksiyonu, NPV/IRR, başabaş ve duyarlılık (tornado) grafiği.
- [ ] **BPMN 2.0 Süreç ve ERP Entegrasyon Şeması:** Siparişten tahsilata (*Order-to-Cash*) mevcut/hedef iş akışı.
- [ ] **Kurumsal Risk ve BCP Özeti:** ISO 31000 risk kütüğü ve kritik süreçler için RTO/RPO matrisi.
- [ ] **KPI Dashboard (BI):** Finansal, operasyonel ve müşteri metriklerini içeren etkileşimli yönetim paneli.

---

## 5. İşletme Mühendisliği Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | İş Analisti / Süreç Geliştirme / ERP Uzmanı | İş gereksinimi toplama, raporlama, maliyet ve KPI takibi |
| **Kıdemli (L5)** | Senior Business Analyst / Management Consultant | İş modeli dönüşümü, yatırım fizibilitesi ve proje teslimi |
| **Kurmay (L6)** | Strategy / PMO / Digital Transformation Manager | Kurumsal program yönetimi, ESG/risk yönetişimi ve bütçe sahipliği |
| **Üst Düzey (L7+)** | COO / CFO / Chief Transformation Officer | Kurum stratejisi, M&A entegrasyonu ve çok uluslu operasyon liderliği |

---

## 6. Kaynakça

- Brealey, R. A., Myers, S. C. ve Allen, F., *Principles of Corporate Finance*, McGraw-Hill.
- Project Management Institute (PMI), *A Guide to the Project Management Body of Knowledge (PMBOK Guide)*.
- ISO 31000:2018, *Risk management — Guidelines* ve ISO/IEC 27001:2022, *Information security*.
- IIBA, *A Guide to the Business Analysis Body of Knowledge (BABOK Guide)*.
- Kaplan, R. S. ve Norton, D. P., *The Balanced Scorecard*, Harvard Business School Press.

---

## 7. Öz-Değerlendirme Soruları

1. Aynı projeyi değerlendirirken **NPV** ile **IRR** yöntemlerinin çeliştiği (birbirini dışlayan projeler) durumda neden NPV üstün kabul edilir?
2. İşletmelerde **ITIL 4** hizmet yönetimi ile **ISO 22301** iş sürekliliği standardı bir siber kesinti senaryosunda nasıl birlikte çalışır?
3. Statik geri ödeme süresinin tek başına yatırım kararı almak için kullanılmasının iki temel eksikliğini açıklayınız.
4. Sürdürülebilirlik raporlamasında (TSRS/ESRS) "çift önemlilik" (*double materiality*) kavramı klasik finansal önemlilikten nasıl ayrılır?
