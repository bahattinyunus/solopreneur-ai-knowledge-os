[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏅 Tıpta Lisanslama, Uluslararası Sınavlar ve Endüstriyel Standartlar

### *Tıp · Kademe 06 Ders ve Uygulama Modülü*

> *“Klinik mükemmellik bir eylem değil, uluslararası standartlarla sürekli doğrulanan bir alışkanlıktır.”* — **Atul Gawande**

---

## 🎯 Modülün Amacı

Kademe 06, tıp mezunlarının ulusal ve uluslararası hekimlik lisanslama süreçlerini, klinik araştırma kalite standartlarını, tıbbi cihaz regülasyonlarını ve sağlık bilişimi protokollerini stratejik bir kariyer haritası içinde ele alır. Türkiye'de uzmanlık (**TUS**), ABD (**USMLE / ECFMG Pathways**), Birleşik Krallık (**PLAB/UKMLA**), Almanya (**FSP/KP**) ile ilaç/dijital sağlık sektörlerinde geçerli **ICH-GCP E6(R3)**, **HL7 FHIR**, **ICD-11**, **SNOMED CT**, **ISO 13485** ve **AB MDR** standartlarının teknik mimarisini sunar.

---

## 🌐 Ulusal ve Uluslararası Hekimlik Lisanslama Sınavları

| Sınav / Yetkinlik | Geçerlilik Alanı | Yapı ve Aşamalar | Stratejik Hazırlık Odağı |
| :--- | :--- | :--- | :--- |
| **TUS** (*Tıpta Uzmanlık Sınavı*) | Türkiye (ÖSYM) | Temel Tıp Bilimleri (100 soru) + Klinik Tıp Bilimleri (100 soru) + Yabancı Dil barajı | Yüksek verimli tekrar, güncel kılavuz spotları, vaka entegrasyonu |
| **USMLE** (*Step 1, 2 CK, 3*) | ABD (ECFMG / NBME) | Step 1 (Pass/Fail), Step 2 CK (sayısal skor, klinik yönetim), Step 3 (bağımsız hekimlik) | UWorld, NBME denemeleri, First Aid, ECFMG Pathways + OET, USCE |
| **PLAB / UKMLA** | Birleşik Krallık (GMC) | Bölüm 1 (AKT: 180–200 ÇSS) + Bölüm 2 (CPSA/OSCE: 16 klinik istasyon) | NICE kılavuzları, iletişim becerileri, NHS etik ve hasta güvenliği |
| **FSP & Kenntnisprüfung** | Almanya (Approbation) | Tıbbi Almanca (Fachsprachprüfung C1) + klinik denklik sözlü/pratik sınavı | Hasta anamnezi, epikriz (*Arztbrief*), iç hastalıkları, cerrahi & farmakoloji |
| **MCCQE1 / NAC OSCE** | Kanada (MCC) | Çoktan seçmeli + klinik karar verme (CDM) + yapılandırılmış OSCE | Canadian Task Force kılavuzları, aile hekimliği ve etik |

> **ECFMG 2024+ Akreditasyon Notu:** ABD'de USMLE başvurusu için mezunun tıp fakültesinin **WFME** (Dünya Tıp Eğitimi Federasyonu) tarafından tanınan bir akreditasyon kurumunca (Türkiye'de **TEPDAD**) akredite edilmiş olması gerekir.

---

## ⚙️ Klinik Araştırma ve Sağlık Bilişimi Endüstriyel Standartları

Modern hekimlik yalnızca hastane içi pratikle sınırlı değildir; ilaç geliştirme, tıbbi cihaz ve dijital sağlık ekosisteminde şu uluslararası standartlar belirleyicidir:

1. **ICH-GCP E6(R2/R3 — Good Clinical Practice):** İnsan üzerinde yürütülen klinik ilaç ve cihaz araştırmalarında katılımcı haklarını (Helsinki Bildirgesi), veri bütünlüğünü (**ALCOA+** ilkeleri: *Attributable, Legible, Contemporaneous, Original, Accurate + Complete, Consistent, Enduring, Available*) ve sponsor/araştırmacı sorumluluklarını düzenleyen küresel kalite standardıdır.
2. **HL7 FHIR (Fast Healthcare Interoperability Resources):** Elektronik sağlık kayıtlarının (EHR) hastaneler, laboratuvarlar ve klinik yapay zekâ uygulamaları arasında RESTful API ve JSON/XML formatında güvenli paylaşımını sağlayan modern birlikte çalışabilirlik standardıdır (`Patient`, `Observation`, `Condition`, `MedicationRequest` kaynakları).
3. **ICD-11, LOINC & SNOMED CT:** Hastalık sınıflaması (DSÖ **ICD-11**), laboratuvar ölçüm kodlaması (**LOINC**) ve yapılandırılmış klinik terminoloji (**SNOMED CT**); hem geri ödeme sistemlerinin hem de çok merkezli klinik yapay zekâ epidemiyolojisinin omurgasını oluşturur.
4. **ISO 13485 & AB MDR (2017/745) — SaMD:** Tıbbi cihazlar ve tıbbi cihaz niteliğindeki yazılımlar (*Software as a Medical Device*, ör. klinik karar destek / radyoloji AI) için kalite yönetim sistemi, risk yönetimi (**ISO 14971**) ve klinik değerlendirme uyumluluğu gerektirir.
5. **KVKK & GDPR (Sağlık Verisi Gizliliği):** Özel nitelikli kişisel sağlık verilerinin anonimizasyonu, psödönimizasyonu ve açık rıza/etik kurul dayanaklı işlenmesi.

---

## 🧩 Çözümlü Uygulama Senaryosu: Klinik Araştırma & Yapay Zekâ (SaMD) Uyum İş Akışı

**Senaryo:** Bir üniversite hastanesi kardiyoloji kliniği, 12 derivasyonlu EKG görüntülerinden **erken atriyal fibrilasyon ve düşük EF taraması** yapan bir yapay zekâ yazılımını (*SaMD*) 600 hastalı prospektif bir klinik doğrulama çalışmasında değerlendirmeyi planlıyor.

**Adım Adım Standart ve Regülasyon Uyum Akışı:**

1. **Etik Kurul ve Aydınlatılmış Onam (ICH-GCP / Helsinki):** Çalışma protokolü, hasta bilgilendirme ve gönüllü onam formu (BGOF), veri saklama süresi ve yan etki/yanlış pozitif risk analizi ile **Klinik Araştırmalar Etik Kurulu** ve gerekirse **TİTCK** onayı alınır.
2. **Risk Sınıfı Belirleme (AB MDR 2017/745 Kural 11):** Yazılım çıktısı ciddi kardiyovasküler tanı/tedavi kararlarını etkilediğinden genellikle **Sınıf IIa veya IIb** tıbbi cihaz yazılımı olarak sınıflandırılır; üreticinin **ISO 13485** KYS ve **ISO 14971** risk dosyasına sahip olması gerekir.
3. **Veri Mimarisi ve Birlikte Çalışabilirlik:** Hastane EHR'sinden EKG ve ekokardiyografi etiketleri **HL7 FHIR** (`Observation`, `DiagnosticReport`) ve **LOINC/SNOMED CT** kodlarıyla çekilir; kimlik bilgileri **KVKK/GDPR** uyumlu biçimde psödönimize edilir.
4. **ALCOA+ ve Advers Olay Yönetimi:** Araştırmacı değişiklikleri *audit trail* ile kayıt altına alınır; yapay zekâ çıktısının yol açtığı her hatalı müdahale veya ciddi cihaz olayı (**SADE**) 24 saat içinde sponsora ve otoriteye raporlanır.
5. **Klinik Doğrulama Metrikleri:** Duyarlılık, özgüllük, ROC-AUC, pozitif/negatif prediktif değer ve alt grup adalet analizleri (yaş, cinsiyet, cihaz üreticisi) raporlanarak **CE işaretleme / klinik değerlendirme raporu (CER)** tamamlanır.

---

## 📁 Klinik ve Akademik Portföy Kontrol Listesi

- [ ] **Klinik Yetkinlik Kayıt Defteri (Logbook):** Staj ve intörnlük döneminde uygulanan temel girişimsel işlemler (damar yolu, EKG çekimi, sütür, CPR, arter kan gazı) belgelendi.
- [ ] **Temel ve İleri Yaşam Desteği (BLS / ACLS):** Amerikan Kalp Derneği (AHA) veya Avrupa Resüsitasyon Konseyi (ERC) onaylı güncel sertifika alındı.
- [ ] **ICH-GCP Sertifikasyonu:** NIDA veya TransCelerate uyumlu *Good Clinical Practice* eğitimi tamamlandı.
- [ ] **Akademik CV ve ORCID:** En az bir vaka sunumu, poster veya hakemli makale çalışması ORCID profiline işlendi.
- [ ] **Dil Yetkinliği:** Hedef ülkeye göre OET Medicine (B düzeyi), IELTS Academic (7.0+), Goethe/telc Medizin C1 veya YDS/YÖKDİL Sağlık skoru edinildi.

---

## 🚀 Kariyer İlerleme Yol Haritası

```mermaid
flowchart LR
    M["Tıp Fakültesi Mezuniyeti\n(MD)"] --> A["Klinik Uzmanlık Yolu\n(TUS / USMLE / PLAB / FSP)"]
    M --> B["Akademik & Translasyonel Yol\n(MD-PhD / Klinik Araştırmacı)"]
    M --> C["Medikal Endüstri & Sağlık Teknolojisi\n(Medical Advisor / Klinik AI / Regülasyon)"]
    A --> A1["Yan Dal Uzmanlığı & Klinik Liderlik"]
    B --> B1["Baş Araştırmacı (PI) & Öğretim Üyeliği"]
    C --> C1["Medikal Direktörlük / Dijital Sağlık Mimarisi"]
```

---

## 📝 Öz-Değerlendirme Soruları

1. **ICH-GCP E6(R3)** kapsamında **ALCOA+** ilkelerini klinik bir hasta dosyasında yaşanabilecek somut bir veri bütünlüğü ihlali örneğiyle açıklayınız.
2. **HL7 FHIR** standardı ile **ICD-11**, **SNOMED CT** ve **LOINC** kodlama sistemleri arasındaki tamamlayıcı iş bölümü nedir?
3. Bir yapay zekâ destekli klinik karar destek yazılımının **AB MDR 2017/745** kapsamında "tıbbi cihaz (SaMD)" sayılması için hangi kriter belirleyicidir?
4. **USMLE Step 1** sınavının *Pass/Fail* formatına geçmesiyle birlikte uluslararası tıp mezunlarının (IMG) eşleşme (*Match*) sürecinde **Step 2 CK**, araştırma üretimi ve **USCE**'nin ağırlığı nasıl değişmiştir?
5. Bir klinik araştırmada **gönüllü aydınlatılmış onamının** geçerli sayılabilmesi için bulunması gereken zorunlu etik ve yasal unsurları sıralayınız.

---

## 📚 Kaynakça

- International Council for Harmonisation (ICH). *E6(R3) Good Clinical Practice Guideline*. https://www.ich.org
- HL7 International. *FHIR R4 / R5 Specification*. https://hl7.org/fhir/
- European Union. *Regulation (EU) 2017/745 on Medical Devices (MDR)* & MDCG 2019-11 (*Qualification and Classification of Software*).
- World Health Organization (WHO). *ICD-11 for Mortality and Morbidity Statistics* & SNOMED International (*SNOMED CT*).
- World Medical Association (WMA). *Declaration of Helsinki — Ethical Principles for Medical Research Involving Human Subjects*.
- ECFMG / FSMB / NBME. *USMLE Bulletin of Information* & *ECFMG Pathways* Güncel Kılavuzu.
- General Medical Council (GMC). *UKMLA / PLAB Content Map* & ÖSYM *TUS Kılavuzu*.
