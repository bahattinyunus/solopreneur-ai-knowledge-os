[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏅 AWS Sertifikasyon Yol Haritası, Kurumsal Uyum ve Kariyer Rehberi

### *AWS Certified Architect · Kademe 06 Ders ve Uygulama Modülü*

> *“Sertifika sınavı tek başına bir varış noktası değil; mimari kararların arkasındaki ödünleşimleri (trade-off) savunabilme disiplininin belgesidir.”* — **Bulut Mimarlığı İlkesi**

---

## 🎯 Modülün Amacı

Kademe 06; AWS sertifikasyon basamaklarını (`SAA-C03` → `SAP-C02` → Uzmanlıklar), **AWS Well-Architected Framework** altı sütununu, kurumsal güvenlik ve uyum denetim çerçevelerini (`SOC 2`, `ISO/IEC 27001`, `PCI-DSS v4.0`, `KVKK`, `GDPR`) ve kıdemli bulut mimarı portföy/mülakat hazırlığını tek rehberde birleştirir.

---

## 🌐 AWS Sertifikasyon Matrisi ve Sınav Mimarisi

| Sertifika Kodu | Düzey | Sınav Yapısı ve Ağırlıklı Alanlar | Stratejik Hazırlık Odağı |
| :--- | :--- | :--- | :--- |
| **SAA-C03** (*Solutions Architect – Associate*) | Associate | 65 soru / 130 dk (geçme 720/1000): Güvenli (%30), Dayanıklı (%26), Yüksek Performanslı (%24), Maliyet-Optimize (%20) | VPC, IAM, S3, RDS/Aurora, DynamoDB, SQS/SNS/EventBridge, CloudFront |
| **SAP-C02** (*Solutions Architect – Professional*) | Professional | 75 uzun senaryo / 180 dk (geçme 750/1000): Organizasyonel karmaşıklık (%26), Yeni çözümler (%29), Sürekli iyileştirme (%25), Göç (%20) | Organizations/SCP, Control Tower, Transit Gateway, Direct Connect, DR (RPO/RTO) |
| **SCS-C02** (*Security – Specialty*) | Specialty | 65 soru / 170 dk; Tehdit tespiti, olay müdahalesi, IAM/KMS ve veri koruması | KMS Key Policies & Grants, GuardDuty, Security Hub, Macie, CloudTrail bütünlüğü |
| **ANS-C01** (*Advanced Networking – Specialty*) | Specialty | 65 soru / 170 dk; BGP yönlendirme, hibrit DNS, çok bölgeli ağ ve otomasyon | BGP AS Path, Route 53 Resolver, PrivateLink, AWS Network Firewall, TGW |
| **DEA-C01 / MLA-C01** (*Data / ML Engineer*) | Associate | Veri gölü, ETL, akış işleme ve ML üretim hattı mimarisi | Glue, Athena, Redshift, Kinesis, Lake Formation, SageMaker |

### Sınav Hazırlık ve Laboratuvar Stratejisi

- **Soru Kökü Disiplini:** AWS senaryolarında *"en az operasyonel yük"* (serverless/managed tercih), *"en düşük maliyet"* (Spot/S3 Intelligent-Tiering/Graviton) ve *"en yüksek güvenlik"* (en az ayrıcalık/özel alt ağ) belirteçleri karar önceliğini değiştirir.
- **Hands-On Kuralı:** `SAA-C03` için en az 40 saat, `SAP-C02` için en az 80 saat canlı hesapta `Terraform` veya `AWS CDK` ile kurulum–yıkım (`destroy`) pratiği yapılmalıdır.
- **Yenileme ve Geçerlilik:** AWS sertifikaları **3 yıl** geçerlidir; bir üst düzey sınav (ör. `SAP-C02`) kazanıldığında ilgili alt düzey sertifika (`SAA-C03`) otomatik yenilenir.

---

## ⚙️ Kurumsal Bulut Yönetişimi, Well-Architected ve Uyum Standartları

1. **AWS Organizations & Multi-Account (Landing Zone):** `AWS Control Tower` ile *Management*, *Security Tooling*, *Log Archive*, *Network*, *Prod* ve *Non-Prod* hesaplarının ayrıştırılması; `SCP` (Service Control Policies) ile bölge kısıtlama ve kök kullanıcı koruma korkulukları (*guardrails*).
2. **Şifreleme ve Anahtar Yönetimi:** Aktarımda `TLS 1.3` (ACM + CloudFront/ALB), durgun veride müşteri yönetimli `AWS KMS` anahtarları (CMK), yıllık otomatik rotasyon ve çapraz hesap erişiminde ayrık anahtar politikaları.
3. **Sürekli Uyum Denetimi:** `AWS Artifact` (SOC 2, ISO 27001, PCI-DSS raporları), `AWS Config Conformance Packs`, `AWS Audit Manager` ve `Security Hub` (CIS AWS Foundations Benchmark / FSBP) ile otomatik uyum skoru izleme.
4. **Veri Egemenliği ve KVKK/GDPR:** Kişisel verilerin belirlenen bölgede (*region pinning*) tutulması, `S3 Object Lock` ile değiştirilemez denetim günlüğü (*WORM*), `Macie` ile hassas veri keşfi ve `IAM Identity Center` (SSO + MFA) zorunluluğu.
5. **FinOps ve Maliyet Yönetişimi:** Etiketleme stratejisi (`CostCenter`, `Env`, `Owner`), `AWS Budgets` sapma alarmları, `Compute Optimizer`, `Savings Plans` / `Reserved Instances` ve `Graviton` işlemci geçişi.

---

## 🧪 Uygulamalı Atölye / Vaka Senaryosu: Çok Hesaplı Ödeme ve E-Ticaret Mimarisi Tasarımı

**Senaryo:** Hızlı büyüyen bir Türkiye merkezli ödeme/e-ticaret platformu, tek bir AWS hesabında çalışan monolitik `EC2 + RDS` yapısından **PCI-DSS v4.0** ve **KVKK** uyumlu, çoklu hesaplı ve yüksek erişilebilirlikli (`SLA ≥ %99,95`) bir mimariye geçmek istemektedir. Hedef kurtarma noktası `RPO ≤ 5 dk` ve kurtarma süresi `RTO ≤ 30 dk`'dır.

**Mimari Görev Adımları:**
1. **Hesap İzolasyonu:** `Cardholder Data Environment (CDE)` iş yüklerini ayrı bir `Prod-Payments` hesabına alın; diğer hesaplarla iletişimi yalnızca `PrivateLink` ve dar `Security Group` kurallarıyla sınırlandırın.
2. **Dayanıklılık ve DR Stratejisi:** Çoklu AZ (`Multi-AZ`) `Aurora PostgreSQL` kümesi ve ikincil bölgede *Warm Standby* (veya `Aurora Global Database`) kurgulayarak `RPO ≤ 5 dk` / `RTO ≤ 30 dk` hedefini doğrulayın.
3. **Kimlik ve Şifreleme:** Tüm insan erişimlerini `IAM Identity Center` üzerinden geçici rollerle sınırlandırın; ödeme kayıtları için ayrı bir `KMS CMK` oluşturup `CloudTrail` doğrulamasını `Log Archive` hesabına kilitleyin.
4. **Maliyet ve Performans Karşılaştırması:** `EC2` vs. `ECS Fargate (Graviton)` için aylık tahmini maliyeti ve operasyonel yükü karşılaştıran bir ADR yazın.
5. **Well-Architected İncelemesi:** Çözümü 6 sütunda (*Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability*) yüksek/orta risk bulgularıyla puanlayın.

---

## 📁 Bulut Mimarı Profesyonel Portföy Kontrol Listesi

- [ ] **GitHub IaC Deposu:** En az 2 uçtan uca `Terraform` / `AWS CDK` referans mimarisi (VPC + Fargate/Lambda + Veritabanı + CI/CD + gözlemlenebilirlik).
- [ ] **Mimari Karar Kayıtları (ADR):** Aurora vs. DynamoDB, Fargate vs. EKS, NAT Gateway vs. VPC Endpoints gibi kararların gerekçelerini belgeleyen en az 4 ADR.
- [ ] **FinOps Vaka Çalışması:** Somut bir iş yükünde `%25+` maliyet azaltma (Right-sizing, Spot, Graviton, S3 Lifecycle) analizi.
- [ ] **DR ve Güvenlik Kanıtı:** `SCP` örnek JSON politikaları, `Config` uyum kuralları ve felaket kurtarma (*failover*) tatbikat raporu.
- [ ] **Aktif Sertifikasyon:** AWS `SAA-C03` (başlangıç) ve hedef olarak `SAP-C02` veya `SCS-C02` akreditasyonu.

---

## 🚀 Kariyer İlerleme Yol Haritası

```mermaid
flowchart LR
    A["SAA-C03\n(Temel Mimari Hakimiyet)"] --> B["Uygulamalı IaC &\nProduction Deneyimi"]
    B --> C["SAP-C02\n(Kurumsal Çoklu-Hesap Mimarisi)"]
    B --> D["SCS-C02 / ANS-C01\n(Güvenlik / İleri Ağ Uzmanlığı)"]
    C --> E["Principal Cloud Architect /\nHead of Platform Engineering"]
    D --> E
```

---

## 📝 Değerlendirme ve Öz-Sınama Soruları

1. Bir `AWS Organizations` yapısında `SCP` (Service Control Policy) neden bir kullanıcıya veya role doğrudan *izin vermez*? `IAM` politikalarıyla kesişim mantığını açıklayın.
2. `RPO ≤ 5 dk` ve `RTO ≤ 30 dk` gereksinimi olan bir sistemde *Backup & Restore*, *Pilot Light* ve *Warm Standby* stratejilerini maliyet ve operasyonel karmaşıklık açısından kıyaslayın.
3. Çok sayıda mikroservisin yoğun biçimde `S3` ve `DynamoDB` eriştiği bir özel alt ağda **Gateway VPC Endpoint** kullanmak hem güvenlik hem de `NAT Gateway` maliyeti açısından ne sağlar?
4. `PCI-DSS` denetiminde `Log Archive` hesabındaki `CloudTrail` kayıtlarının değiştirilemezliğini garanti altına almak için hangi iki AWS kontrolünü birlikte uygularsınız?
5. Bir mülakatta *"Neden EKS yerine ECS Fargate seçtiniz?"* sorusunu *Well-Architected* sütunları ve ekip olgunluğu üzerinden nasıl savunursunuz?

---

## 📚 Kaynakça

- Amazon Web Services. (2024). *AWS Well-Architected Framework*. https://docs.aws.amazon.com/wellarchitected/
- Amazon Web Services. (2024). *AWS Certified Solutions Architect – Associate (SAA-C03) & Professional (SAP-C02) Exam Guides*. AWS.
- Amazon Web Services. (2024). *Security Reference Architecture (AWS SRA)*. AWS Prescriptive Guidance.
- PCI Security Standards Council. (2024). *PCI Data Security Standard (PCI-DSS) v4.0.1*.
- International Organization for Standardization. (2022). *ISO/IEC 27001:2022 — Information security management systems*. ISO.
- FinOps Foundation. (2024). *FinOps Framework*. https://www.finops.org/framework/
- Piper, B., & Clinton, D. (2022). *AWS Certified Solutions Architect Study Guide* (4th ed.). Sybex.
- Newman, S. (2021). *Building Microservices* (2nd ed.). O'Reilly Media.
