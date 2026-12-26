[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 ITIL v4 Foundation: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *ITIL v4 Foundation · Kademe 06 Ders ve Uygulama Modülü*

> *“Müşteri teknolojiyi değil, teknolojiyle birlikte yaratılan güvenilir ve ölçülebilir değeri satın alır.” — **ITIL 4 Hizmet İlkesi***

Bu modül, **ITIL v4 Foundation** birikimini küresel BT hizmet yönetimi (ITSM) sertifikasyon yol haritasına (`Foundation` → `Managing Professional` / `Strategic Leader` / `Practice Manager`), ilişkili kurumsal standartlara (`ISO/IEC 20000-1`, `COBIT 2019`, `DevOps`, `SRE`) ve uygulanabilir hizmet yönetimi pratiklerine dönüştürmek için hazırlanmıştır.

---

## 1. ITIL 4 Sertifikasyon Ekosistemi ve İlişkili Standartlar Matrisi

| Kategori | Sertifika / Standart | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Giriş Seviyesi** | **ITIL 4 Foundation** | PeopleCert / Axelos | 40 soru / 60 dk (geçme %65 = 26/40); SVS, SVC, 4 Boyut, 7 Rehber İlke ve 15 temel pratik |
| **Yönetici / Uygulayıcı** | **ITIL 4 Managing Professional (MP)** | PeopleCert | *CDS, DSV, HVIT, DPI* modülleri; akış, değer akışı, yüksek hızlı BT ve sürekli iyileştirme |
| **Stratejik Liderlik** | **ITIL 4 Strategic Leader (SL)** | PeopleCert | *DPI* ve *DITS* modülleri; dijital strateji ve BT-iş uyumu |
| **Pratik Odaklı** | **ITIL 4 Practice Manager (PM)** | PeopleCert | Olay, Değişiklik, Problem, Hizmet Masası ve İzleme pratiklerinde uygulamalı uzmanlık |
| **Denetlenebilir ITSM** | **ISO/IEC 20000-1:2018** | ISO/IEC | Kurumsal BT hizmet yönetim sisteminin bağımsız denetim ve belgelendirme standardı |
| **BT Yönetişimi** | **COBIT 2019** | ISACA | Kurumsal hedefler, risk optimizasyonu ve düzenleyici uyum yönetişimi |
| **Çevik & Teslimat** | **DevOps / SRE / VeriSM** | Açık Ekosistem | CI/CD, gözlemlenebilirlik, hata bütçeleri ve otomatik değişiklik yetkilendirme |
| **Güvenlik Entegrasyonu** | **ISO/IEC 27001:2022** | ISO/IEC | Bilgi güvenliği yönetimiyle olay/değişiklik pratiklerinin entegrasyonu |

### PeopleCert Sertifika Yenileme Notu

PeopleCert'in güncel **Continuing Professional Development (CPD)** kuralı uyarınca, ITIL 4 sertifikalarının aktif statüsünü korumak için **3 yılda bir** yeniden sınav, üst modül tamamlama veya CPD puanı biriktirme planı takip edilmelidir.

---

## 2. ITIL 4 Çekirdek Mimarisi: Sınav ve Saha Haritası

1. **Hizmet Yönetiminin 4 Boyutu:**
   - *Kuruluşlar ve İnsanlar* (roller, kültür, yetkinlik)
   - *Bilgi ve Teknoloji* (bilgi tabanı, otomasyon, ITSM araçları, CMDB)
   - *Ortaklar ve Tedarikçiler* (bulut sağlayıcıları, dış kaynak SLA'leri)
   - *Değer Akışları ve Süreçler* (uçtan uca değer üretim adımları)
2. **Hizmet Değer Sistemi (SVS) Bileşenleri:** Rehber İlkeler, Yönetişim, Hizmet Değer Zinciri (*SVC*: Plan, Improve, Engage, Design & Transition, Obtain/Build, Deliver & Support), 34 Yönetim Pratiği ve Sürekli İyileştirme.
3. **7 Rehber İlke:** *Değere odaklan · Bulunduğun yerden başla · Geri bildirimle aşamalı ilerle · İşbirliği yap ve görünürlüğü artır · Bütüncül düşün ve çalış · Basit ve pratik tut · Optimize et ve otomatikleştir.*
4. **Sınavda En Çok Karıştırılan Pratikler:**
   - **Olay Yönetimi (*Incident*)** vs. **Problem Yönetimi (*Problem*):** Olay hizmeti *en hızlı şekilde geri getirir*; Problem *kök nedeni bulur* ve tekrarını önler.
   - **Hizmet İsteği (*Service Request*)** vs. **Değişiklik Etkinleştirme (*Change Enablement*):** Standart parola sıfırlama/erişim talebi hizmet isteğidir; risk taşıyan üretim güncellemesi değişikliktir.
   - **SLA** (müşteri-sağlayıcı taahhüdü) vs. **Hizmet Seviyesi Yönetimi** (tüm hizmet deneyiminin düzenli değerlendirilmesi ve *watermelon effect* önleme).

---

## 3. Uygulamalı Atölye / Vaka Senaryosu: Tekrarlayan ERP Kesintisi ve Değişiklik Krizi

**Senaryo:** Bir üretim şirketinde ERP sistemi son 3 ayda 5 kez Plansız Kesinti (*Major Incident*) yaşamıştır. İncelemede kesintilerin 4'ünün Cuma akşamları onaylanmamış acil yamalar (*emergency change*) sonrasında gerçekleştiği, Hizmet Masası'nın her seferinde aynı geçici yeniden başlatmayı (*workaround*) uyguladığı ancak kök nedenin kayıt altına alınmadığı tespit edilmiştir. Ayrıca `SLA` tablosu yeşil görünmesine rağmen üretim planlama birimi yüksek memnuniyetsizlik bildirmektedir.

**ITIL 4 Çözüm Adımları:**
1. **Pratik Ayrıştırması:** Tekrarlayan kesintileri tekil *Olay* olarak kapatmayı bırakıp *Bilinen Hata (Known Error)* kaydıyla bir **Problem Yönetimi** dosyası açın.
2. **Değişiklik Etkinleştirme:** Değişiklikleri *Standart* (düşük riskli, önceden onaylı, otomatik), *Normal* (risk değerlendirmeli) ve *Acil* (kriz onayı + geri alma planlı) olarak sınıflandırın. Cuma akşamı *"normal değişiklik dondurma"* kuralı getirin.
3. **Bilgi Yönetimi ve Değer:** Geçici çözüm adımlarını Hizmet Masası bilgi tabanına (`KEDB`) ekleyip birinci seviye çözüm oranını artırın.
4. **SLA Revizyonu (*Watermelon Effect*):** Yalnızca *"sunucu açık kalma yüzdesi"* ölçmek yerine iş etkisini yansıtan **XLA** (deneyim göstergesi: *sipariş kesinti süresi, ay sonu kapanış gecikmesi*) ekleyin.
5. **Sürekli İyileştirme (7 Adımlı Model):** *Vizyon → Neredeyiz → Nerede olmak istiyoruz → Nasıl ulaşırız → Eylem al → Oraya ulaştık mı → İvmeyi nasıl koruruz?* adımlarıyla 60 günlük takip planı oluşturun.

---

## 4. Örnek Sınav Hazırlık Planı (Foundation Blueprint)

1. **Temel Kavramlar & 4 Boyut (%25):** Değer birlikte yaratımı (*co-creation*), çıktı vs. sonuç (*output vs. outcome*), fayda/garanti (*utility vs. warranty*), risk ve maliyet.
2. **7 Rehber İlke & SVS/SVC (%25):** Her ilkenin gerçek operasyon kararlarında nasıl uygulanacağını senaryo sorularıyla ayırt etme.
3. **Temel Yönetim Pratikleri (%35):** Olay, Problem, Değişiklik Etkinleştirme, Hizmet İsteği, Hizmet Masası, Hizmet Seviyesi ve Sürekli İyileştirme (özellikle tanım ve amaç cümleleri!).
4. **Sürekli İyileştirme & Deneme Sınavları (%15):** Zaman tutmalı 3 tam deneme sınavı (hedef `%82+`), kavram tuzaklarını not etme.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **ITIL 4 Terim & Pratik Özeti:** 7 temel pratiğin amaç, anahtar girdi/çıktı ve KPI tablosu.
- [ ] **Vaka Analizi Dosyası:** Bir *Major Incident → Problem → Normal Change → KEDB* yaşam döngüsü belgesi.
- [ ] **SLA + XLA Şablonu:** İş çıktısını ölçen örnek hizmet seviyesi sözleşmesi taslağı.
- [ ] **Sürekli İyileştirme Kaydı (CIR):** 3 maddelik önceliklendirilmiş iyileştirme yol haritası.
- [ ] **Sertifika & CPD Takvimi:** `Foundation` sınav tarihi ve 3 yıllık yenileme / `MP` modül planı.

---

## 6. ITIL v4 Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş / Foundation** | Hizmet Masası Analisti / ITSM Destek | Olay ve hizmet isteği yönetimi, `KEDB` kullanımı ve müşteri iletişimi |
| **Profesyonel (`MP`)** | Change / Problem / Service Delivery Manager | Değer akışı tasarımı, `CAB` yönetişimi, `SLA` ve tedarikçi koordinasyonu |
| **Stratejik Lider (`SL`)** | Head of IT Operations / ITSM Consultant | `ISO/IEC 20000-1` ve `COBIT` uyumu, dijital hizmet stratejisi |
| **Üst Düzey** | CIO / VP of Service Excellence | Kurumsal değer sistemi mimarisi ve DevOps–ITIL dönüşüm liderliği |

---

## 7. Değerlendirme ve Öz-Sınama Soruları

1. ITIL 4'te *Utility* (fayda) ve *Warranty* (garanti) arasındaki farkı bir e-bankacılık mobil uygulaması üzerinden örneklendirin.
2. Bir kuruluşta `SLA` metriklerinin tamamı yeşil görünürken iş birimlerinin şikâyet etmesi (*watermelon effect*) hangi ölçüm hatasından kaynaklanır?
3. *"Hizmetin en kısa sürede geri getirilmesi"* ile *"kök nedenin bulunup tekrarının önlenmesi"* sırasıyla hangi iki pratiğin amacıdır? Bu iki pratik aynı ekip tarafından mı yürütülmelidir?
4. *DevOps* hızlı dağıtım kültürü ile *ITIL 4 Değişiklik Etkinleştirme* pratiği nasıl çatışmak yerine birbirini güçlendirebilir?
5. Bir `ISO/IEC 20000-1` belgelendirmesi ile bireysel `ITIL 4 Foundation` sertifikası arasındaki kurumsal ve yasal farkı açıklayın.

---

## 8. Kaynakça

- AXELOS. (2019). *ITIL Foundation: ITIL 4 Edition*. TSO (The Stationery Office).
- AXELOS. (2020). *ITIL 4: Create, Deliver and Support* & *Direct, Plan and Improve*. TSO.
- International Organization for Standardization. (2018). *ISO/IEC 20000-1:2018 — Information technology — Service management — Part 1: Service management system requirements*. ISO/IEC.
- ISACA. (2018). *COBIT 2019 Framework: Governance and Management Objectives*. ISACA.
- PeopleCert. (2024). *ITIL 4 Foundation Examination Syllabus & CPD Guidelines*. https://www.peoplecert.org/
- Forsgren, N., Humble, J., & Kim, G. (2018). *Accelerate: The Science of Lean Software and DevOps*. IT Revolution Press.
- Beyer, B., et al. (2016). *Site Reliability Engineering*. O'Reilly Media.
- Agutter, C. (2019). *ITIL 4 Essentials: Your Essential Guide for the ITIL 4 Foundation Exam*. IT Governance Publishing.
