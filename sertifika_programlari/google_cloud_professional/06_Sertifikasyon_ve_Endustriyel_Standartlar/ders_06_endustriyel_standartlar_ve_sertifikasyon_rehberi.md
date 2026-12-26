[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Google Cloud Professional: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Google Cloud Professional · Kademe 06 Ders ve Uygulama Modülü*

> *“Ustalık, sınav günü değil; laboratuvarda defalarca kırıp onardığınız sistemlerin toplamıdır.” — **W. Edwards Deming***

Bu modül, **Google Cloud Professional** birikimini küresel ölçekte geçerli Google Cloud sertifikalarına (`ACE` → `PCA` → Uzmanlıklar), **Google Cloud Architecture Framework** ilkelerine, kurumsal güvenlik ve uyum standartlarına (`ISO/IEC 27001`, `SOC 2`, `PCI-DSS`, `GDPR/KVKK`) ve doğrulanabilir bir bulut mimarı portfolyosuna dönüştürmek için hazırlanmıştır.

---

## 1. Google Cloud Sertifikasyon Matrisi ve Sınav Mimarisi

| Sertifika | Düzey | Sınav Odağı ve Öne Çıkan Servisler | Kariyer Rolü |
| :--- | :--- | :--- | :--- |
| **Associate Cloud Engineer (ACE)** | Associate | 2 saat / 50–60 soru; Proje/IAM kurulumu, `gcloud` CLI, GCE, GKE, Cloud Run, VPC, faturalandırma | Bulut Mühendisi / DevOps |
| **Professional Cloud Architect (PCA)** | Professional | 2 saat / 50 soru (resmi vaka çalışmaları dahil!); Çok bölgeli mimari, güvenlik, uyum, göç ve SRE | Çözüm Mimarı / Platform Lideri |
| **Professional Cloud Security Engineer (PCSE)** | Professional | 2 saat; IAM, `Organization Policies`, `VPC Service Controls`, Cloud KMS, SCC, DLP, Binary Authorization | Bulut Güvenlik Mühendisi |
| **Professional Data Engineer (PDE)** | Professional | 2 saat; BigQuery, Dataflow, Pub/Sub, Dataproc, Cloud Storage, veri yönetişimi ve ML hatları | Veri Mühendisi / Analitik Mimarı |
| **Professional Cloud Network Engineer (PCNE)** | Professional | 2 saat; Shared VPC, Cloud Interconnect, Cloud VPN, BGP/Cloud Router, Cloud Armor ve yük dengeleme | Ağ & Hibrit Bulut Mimarı |
| **Professional Cloud DevOps Engineer** | Professional | 2 saat; SRE (SLI/SLO/Error Budget), Cloud Build, Artifact Registry, Cloud Monitoring/Logging | SRE / Platform Mühendisi |

### Geçerlilik ve Sınav Stratejisi

- Google Cloud **Associate** sertifikaları **3 yıl**, **Professional** sertifikaları **2 yıl** geçerlidir.
- `PCA` sınavında resmi vaka çalışmaları (*Mountkirk Games, EHR Healthcare, Helicopter Racing League, TerramEarth* gibi) sorulardan önce mutlaka analiz edilmeli; iş gereksinimleri (hız, maliyet, regülasyon, `RPO/RTO`) teknik kısıtlarla (mevcut Kubernetes/hibrit yapı) eşleştirilmelidir.
- **Google Tercihi Kuralı:** Sınavlarda operasyonel yükü azaltan yönetilen servisler (`Cloud Run`, `GKE Autopilot`, `BigQuery`, `Cloud Spanner`, `Pub/Sub`, `Secret Manager`) özel kurulumlara göre önceliklendirilir.

---

## 2. Google Cloud Architecture Framework ve Kurumsal Uyum Standartları

| Alan / Standart | Kurum | GCP Karşılığı ve Uygulama İlkesi |
| :--- | :--- | :--- |
| **Kaynak Hiyerarşisi & Yönetişim** | Google Cloud | `Organization → Folder → Project → Resource`; en az ayrıcalıklı `IAM` ve miras alınan *Organization Policies* |
| **Sıfır Güven & Veri Sızdırma Önleme** | NIST SP 800-207 / Google BeyondCorp | `IAP` (Identity-Aware Proxy), `VPC Service Controls` (servis çevresi) ve `Workload Identity Federation` |
| **Güvenlik ve Gizlilik Uyumları** | **ISO/IEC 27001 / 27017 / 27018 / SOC 2** | `Compliance Reports Manager`, `Security Command Center (SCC)`, `Assured Workloads` ve `Cloud Audit Logs` |
| **Ödeme ve Sağlık Regülasyonları** | **PCI-DSS v4.0 / HIPAA / KVKK** | `Sensitive Data Protection (Cloud DLP)`, `CMEK` (Cloud KMS), `Access Transparency` ve bölge kısıtlama (`gcp.resourceLocations`) |
| **Site Reliability Engineering (SRE)** | Google SRE Standardı | `SLI` (ölçüm), `SLO` (hedef), `Error Budget` (değişiklik hızı sınırı) ve suçlamasız (*blameless*) olay sonrası inceleme |

---

## 3. Uygulamalı Atölye / Vaka Senaryosu: Çok Bölgeli Sağlık Analitiği ve Hasta Portalı Mimarisi

**Senaryo:** Çok şubeli bir özel hastane grubu, eski şirket içi veri merkezindeki hasta randevu portalını ve radyoloji/laboratuvar rapor arşivini Google Cloud'a taşımayı planlamaktadır. Sistem **KVKK**, **ISO/IEC 27001** ve yüksek erişilebilirlik (`SLO ≥ %99,9`) şartlarına uymalı; kurum içi veri analitiği ekibi kimliksizleştirilmiş veriler üzerinde hızlı SQL sorguları çalıştırabilmelidir.

**Mimari Tasarım Adımları:**
1. **Landing Zone ve Ağ Tasarımı:** `prod`, `non-prod`, `security` ve `analytics` klasörlerini ayırın. `Shared VPC` ile merkezi ağ yönetimini kurun; şirket içi hastane bağlantısını yedekli `HA VPN` veya `Dedicated Interconnect` üzerinden yönlendirin.
2. **Kimlik ve Sınır Güvenliği:** Hizmet hesaplarında uzun ömürlü JSON anahtar oluşturmayı `Organization Policy` ile engelleyin; `Workload Identity` ve `Cloud Armor` (WAF/DDoS koruması) devreye alın.
3. **Veri Gizliliği ve Analitik Hattı:** Ham kayıtları `Cloud Storage` (`CMEK` şifreli) kovasına aktarın; `Pub/Sub → Dataflow` hattında `Cloud DLP` ile kişisel tanımlayıcıları maskeleyip yalnızca anonimleştirilmiş veriyi `BigQuery` veri ambarına yükleyin.
4. **Hizmet Çevresi:** `VPC Service Controls` ile `BigQuery` ve hassas kovaların dış ağa yetkisiz veri dışa aktarımını (*exfiltration*) bloke edin.
5. **SRE ve Maliyet Kontrolü:** `Cloud Run` ölçekleme sınırlarını belirleyin, `Cloud Billing` bütçe alarmları kurun ve portal için `p95 < 300 ms` `SLI/SLO` panosu tasarlayın.

---

## 4. Sınav Hazırlık Planı (Blueprint Ağırlık Dağılımı)

1. **Çözüm Mimarisi Tasarımı ve Güvenlik (%35):** Gereksinim analizi, `IAM`, `VPC-SC`, `CMEK` ve uyum çerçeveleri.
2. **Altyapı Yönetimi ve Sağlama (%25):** `Terraform`, `GKE` / `Cloud Run`, `Shared VPC`, hibrit ağ ve `gcloud` otomasyonu.
3. **Veri, Depolama ve Performans (%20):** `Cloud SQL` / `AlloyDB` / `Spanner` / `Bigtable` / `Firestore` / `BigQuery` seçim matrisi.
4. **Güvenilirlik, SRE ve Maliyet Optimizasyonu (%20):** `SLI/SLO`, `Cloud Monitoring`, DR senaryoları, `Committed Use Discounts (CUD)` ve *FinOps*.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Blueprint Uyumlu Özet Defteri:** Her `PCA` / `ACE` sınav alt başlığı ve veritabanı seçim ağacı için tek sayfalık referans.
- [ ] **Terraform & `gcloud` Deposu:** `Shared VPC`, `GKE Autopilot` veya `Cloud Run` + `Cloud SQL` + `Cloud Armor` kuran modüler IaC projesi.
- [ ] **Vaka Analizi Dosyası:** En az 2 resmi `PCA` vaka çalışmasının mimari diyagramı ve ödünleşim tablosu.
- [ ] **Deneme Skor & Hata Günlüğü:** Zayıf alanları (özellikle `Interconnect`, `VPC-SC`, `Bigtable` şeması) belgeleyen hata takip çizelgesi.
- [ ] **Kariyer / Yenileme Takvimi:** 2 yıllık Professional geçerlilik ve yeniden sertifikasyon planı.

---

## 6. Google Cloud Professional Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş / Associate** | Cloud Engineer (`ACE`) | Proje/IAM kurulumu, `gcloud`/`Terraform` otomasyonu ve günlük operasyon |
| **Profesyonel** | Cloud Architect (`PCA`) / Data / Security Engineer | Uçtan uca üretim mimarisi, güvenlik çevresi ve veri hattı tasarımı |
| **Uzman / Lider** | Principal Cloud Architect / Staff SRE | Çoklu bulut/hibrit strateji, `SLO` yönetişimi ve FinOps optimizasyonu |
| **Üst Düzey** | Head of Cloud Platform / Kurumsal Danışman | Kurumsal bulut dönüşümü, regülasyon stratejisi ve ekip yetkilendirme |

---

## 7. Değerlendirme ve Öz-Sınama Soruları

1. Bir kurumsal GCP ortamında neden proje düzeyinde manuel `Owner` rolü vermek yerine `Folder` düzeyinde `IAM` grupları ve *Organization Policies* tercih edilmelidir?
2. `Cloud SQL`, `Cloud Spanner`, `Firestore` ve `Bigtable` servislerini işlem (*OLTP*), yatay ölçeklenme ve gecikme profili açısından karşılaştırın.
3. `VPC Service Controls` ile geleneksel güvenlik duvarı (*firewall*) kuralları arasındaki temel fark nedir? Hangi saldırı sınıfını engeller?
4. `SRE` yaklaşımında `%100` erişilebilirlik hedefi neden genellikle verimsiz ve gereksiz maliyetli kabul edilir? *Hata bütçesi* kavramıyla açıklayın.
5. `Service Account JSON Key` kullanımını yasaklamak neden bulut güvenliğinde kritik bir ilkedir? `Workload Identity` bu ihtiyacı nasıl çözer?

---

## 8. Kaynakça

- Google Cloud. (2024). *Google Cloud Architecture Framework*. https://cloud.google.com/architecture/framework
- Google Cloud. (2024). *Professional Cloud Architect & Associate Cloud Engineer Exam Guides*. Google.
- Google Cloud. (2024). *Enterprise Foundations Blueprint*. Google Cloud Security.
- Beyer, B., Jones, C., Petoff, J., & Murphy, N. R. (2016). *Site Reliability Engineering: How Google Runs Production Systems*. O'Reilly Media.
- International Organization for Standardization. (2022). *ISO/IEC 27001:2022* & *ISO/IEC 27017:2015 (Cloud security controls)*. ISO.
- Sullivan, D. (2022). *Official Google Cloud Certified Professional Cloud Architect Study Guide* (2nd ed.). Sybex.
- FinOps Foundation. (2024). *FinOps on Google Cloud*. FinOps Framework.
- NIST. (2020). *SP 800-207: Zero Trust Architecture*. National Institute of Standards and Technology.
