[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏅 Linux, Bulut ve Geliştirici Sertifikasyonları ile Profesyonel Kariyer Rehberi

### *Bilgisayar Programcılığı · Kademe 06 Ders ve Uygulama Modülü*

> *“Bana kodunu gösterme; testlerini, commit geçmişini ve yayında çalışan projeni göster.”* — **Teknoloji İşe Alım İlkesi**

---

## 🎯 Modülün Amacı

Kademe 06, Bilgisayar Programcılığı ön lisans mezunlarının yazılım geliştirme, sistem yönetimi, DevOps ve bulut desteği rollerine geçişte uluslararası düzeyde tanınan sertifikaları, yazılım kalite ve güvenlik standartlarını, doğrulanabilir mühendislik portföyü beklentilerini ve uygulamalı saha disipliniyle kariyer planlamasını bütünleşik bir çerçevede sunar. Teorik bilgi, yalnızca tekrarlanabilir otomasyon, test edilebilir kod, sürüm kontrol hijyeni ve ölçülebilir güvenlik kontrolleriyle birleştiğinde endüstriyel değer üretir.

---

## 🌐 Endüstriyel Sertifikalar ve Uluslararası Standartlar

| Sertifika / Standart | Kurum | Kapsam ve Teknik Odak | Kariyer Rolü |
| :--- | :--- | :--- | :--- |
| **LPIC-1 / Linux Foundation LFCS** | LPI / Linux Foundation | Sistem başlatma, `systemd`, kullanıcı-izin yönetimi, dosya sistemleri, ağ yapılandırması, kabuk betikleri (`bash`) | Linux Sistem / DevOps Geliştirici |
| **CompTIA A+ / Network+** | CompTIA | Donanım arıza tespiti, işletim sistemi desteği, TCP/IP, DNS/DHCP, VLAN, temel ağ güvenliği | BT Destek & Altyapı Teknisyeni |
| **CKAD (Kubernetes Application Developer)** | CNCF / Linux Foundation | Konteyner tasarımı, Pod/Deployment/Service kaynakları, ConfigMap/Secret, sağlık yoklamaları ve log gözlemlenebilirliği | Bulut-Yerel Geliştirici |
| **AWS Cloud Practitioner (CLF-C02) / Azure AZ-900** | AWS / Microsoft | Paylaşımlı sorumluluk modeli, IAM temelleri, temel hesaplama-depolama-ağ servisleri ve maliyet yönetimi | Bulut Destek Geliştirici |
| **OWASP Top 10 & ASVS** | OWASP | Enjeksiyon, bozuk erişim denetimi, kimlik doğrulama zafiyetleri, kriptografik hatalar ve SSRF önlemleri | Güvenli Yazılım Geliştirici |
| **ISO/IEC 25010** | ISO/IEC | Yazılım ürün kalite modeli: işlevsel uygunluk, performans verimliliği, güvenlik, güvenilirlik ve sürdürülebilirlik | Yazılım Kalite / QA Mühendisi |
| **ISO/IEC 27001 (Ek A - Güvenli Geliştirme)** | ISO/IEC | Güvenli SDLC, erişim kontrolü, değişiklik yönetimi, sır (secret) koruması ve zafiyet giderme süreçleri | Kurumsal Uygulama Geliştirici |

### Sertifika Seçim Stratejisi ve Sınav Hazırlık Dağılımı

Ön lisans mezunları için tüm sertifikaları aynı anda hedeflemek yerine birincil rol ekseninde aşamalı planlama yapılması verimlidir:

1. **Altyapı ve Sistem Yolu (0–6 Ay):** `LPIC-1` (101-500 ve 102-500) veya performansa dayalı `LFCS` sınavına hazırlanırken yerel sanal makineler üzerinde `systemd`, `cron`, `ssh`, `ufw`/`nftables` ve `journalctl` günlük alıştırmaları yapılmalıdır.
2. **Backend ve Bulut-Yerel Yolu (6–12 Ay):** `AWS CLF-C02` veya `AZ-900` ile temel bulut ekonomisi ve kimlik modeli kavrandıktan sonra Docker, Kubernetes ve CI/CD (GitHub Actions / GitLab CI) pratikleriyle `CKAD` hedeflenebilir.
3. **Güvenlik ve Kalite Disiplini (Sürekli):** Her projede `OWASP Top 10` kontrol listesi ve `ISO/IEC 25010` kalite ölçütleri uygulanarak statik kod analizi (`ruff`, `eslint`, `semgrep`) ve bağımlılık taraması (`pip-audit`, `npm audit`, `trivy`) otomatikleştirilmelidir.

---

## ⚙️ Profesyonel Yazılım Geliştirme ve Kalite Pratikleri

1. **Kod İncelemesi (Code Review) Kültürü:** Her değişiklik küçük, atomik ve tek sorumluluklu pull request (PR) olarak açılır; incelemede yalnızca sözdizimi değil, sınır durumları, hata yönetimi, güvenlik etkileri, test kapsamı ve okunabilirlik değerlendirilir.
2. **Güvenli Kodlama (OWASP Top 10):** Parametreli SQL sorguları, çıktı kodlama, güvenli parola özetleme (`Argon2id`/`bcrypt`), en az ayrıcalık (least privilege) ilkesi ve kaynak kod deposunda kesinlikle anahtar/parola saklamama (`.env` ve ortam değişkenleri veya gizli kasa servisleri) zorunludur.
3. **Otomatik Test Piramidi:** Hızlı birim testleri (`pytest`, `vitest`, `JUnit`) çekirdek iş mantığını doğrular; entegrasyon testleri veritabanı ve API sözleşmelerini denetler; uçtan uca (E2E) testler kritik kullanıcı akışlarını güvence altına alır.
4. **Sürdürülebilir Dokümantasyon:** Kurulum ve çalıştırma adımlarını içeren net `README.md`, `OpenAPI/Swagger` şemaları, değişiklik günlüğü (`CHANGELOG.md`) ve kritik tercihlerin gerekçesini belgeleyen Mimari Karar Kayıtları (ADR).
5. **Gözlemlenebilirlik ve Operasyon Hazırlığı:** Yapılandırılmış JSON loglama, `/health` ve `/ready` uç noktaları, anlamlı HTTP durum kodları ve temel metrikler (yanıt süresi, hata oranı, doygunluk).

---

## 🧪 Uygulamalı Atölye / Vaka Senaryosu: Kurumsal API'nin Üretime Hazırlık Denetimi

**Senaryo:** Bir ön lisans geliştirme ekibi, küçük ölçekli bir kütüphane ve öğrenci ekipman ödünç takip sistemi için REST API geliştirmiştir. Uygulama yerel ortamda çalışmaktadır ancak canlıya alınmadan önce **ISO/IEC 25010** ve **OWASP Top 10** ölçütleriyle teknik kabul denetiminden geçmesi istenmektedir.

**Denetim Bulguları:**
- SQL sorguları string birleştirme ile oluşturulmakta ve kullanıcı girdileri doğrulanmamaktadır.
- `docker-compose.yml` içinde veritabanı parolası açık metin olarak sürüm kontrolüne gönderilmiştir.
- API'nin birim testi yoktur; hata oluştuğunda ham yığın izi (*stack trace*) istemciye dönmektedir.
- `/api/admin/users` uç noktası yalnızca istemci tarafında gizlenmiş, sunucu tarafında rol kontrolü yapılmamıştır.

**Görev Adımları:**
1. Her bulguyu ilgili `OWASP Top 10 (2021)` kategorisi ve `ISO/IEC 25010` kalite özelliğiyle eşleştirin (örn. SQL enjeksiyonu → A03: Injection / Güvenlik-Bütünlük; rol kontrolü eksikliği → A01: Broken Access Control).
2. Parametreli sorgu ve girdi şeması doğrulamasına geçerek en az 3 negatif güvenlik testi (hatalı tip, enjeksiyon denemesi, yetkisiz rol) yazın.
3. Sır yönetimini ortam değişkenlerine ve `.env.example` şablonuna taşıyın; sızdırılmış parolanın derhal döndürülmesi (*rotation*) gerektiğini belgeleyin.
4. GitHub Actions iş akışına test çalıştırma, linter ve bağımlılık güvenlik taraması adımlarını ekleyerek başarısız kontrolde birleştirmeyi engelleyen bir PR kapısı oluşturun.
5. `docs/adr/001-auth-and-secrets.md` biçiminde kısa bir mimari karar kaydı yazın ve üretime geçiş kontrol listesini imzalanabilir formatta raporlayın.

---

## 📁 Junior Geliştirici Portföy Kontrol Listesi

- [ ] **GitHub Profili:** En az 3 düzenli, kurulum adımlı `README.md`, lisans, CI hattı ve otomatik test içeren proje.
- [ ] **Canlı Uygulama:** Ücretsiz veya düşük maliyetli bir platformda yayında çalışan, hata izlemeli web/mobil veya API projesi.
- [ ] **Linux ve Konteyner Kanıtı:** `Dockerfile`, `docker-compose.yml` ve temel `bash` otomasyon betiği içeren en az 1 depo.
- [ ] **Algoritma ve Problem Çözme:** Veri yapıları ve zaman/bellek karmaşıklığı notlarıyla desteklenmiş en az 100 çözülmüş problem.
- [ ] **Güvenlik ve Kalite Kanıtı:** Bir projede `OWASP Top 10` öz-denetim tablosu ve `OpenAPI` sözleşmesi.
- [ ] **Sertifika Hedefi:** `LPIC-1`, `LFCS`, `AWS CLF-C02` veya `AZ-900` sertifikalarından en az birine yönelik tarihli çalışma takvimi.

---

## 🚀 Kariyer İlerleme Yol Haritası

```mermaid
flowchart LR
    O["Ön Lisans Mezuniyeti\n(Bilgisayar Programcılığı)"] --> J["Junior Geliştirici /\nBT Destek Teknisyeni"]
    O --> D["DGS ile Lisans\n(Bilgisayar / Yazılım Müh.)"]
    J --> M["Mid-Level Geliştirici\n(Backend / Mobil / DevOps)"]
    D --> M
    M --> S["Senior Geliştirici /\nTeknik Lider"]
```

---

## 📝 Değerlendirme ve Öz-Sınama Soruları

1. `ISO/IEC 25010` kalite modelinde "güvenilirlik" ile "sürdürülebilirlik" arasındaki farkı bir REST API projesi üzerinden nasıl ölçersiniz?
2. `LPIC-1` / `LFCS` yetkinlikleri bir Backend geliştiricinin Docker konteyner sorun giderme hızına somut olarak nasıl katkı sağlar?
3. Açık metin halinde Git geçmişine gönderilmiş bir API anahtarını yalnızca son commit'te silmek neden yeterli değildir? Doğru düzeltme adımlarını sıralayın.
4. `OWASP Top 10` kapsamında "Broken Access Control" (A01) açığını önlemek için sunucu tarafında hangi mimari kontroller uygulanmalıdır?
5. Bir teknik mülakatta portföy projenizi anlatırken ADR (Mimari Karar Kaydı) kullanmanın değerlendirici açısından sağladığı avantaj nedir?

---

## 📚 Kaynakça

- International Organization for Standardization. (2023). *ISO/IEC 25010:2023 — Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model*. ISO.
- International Organization for Standardization. (2022). *ISO/IEC 27001:2022 — Information security, cybersecurity and privacy protection — Information security management systems*. ISO.
- OWASP Foundation. (2021). *OWASP Top 10:2021 — The Ten Most Critical Web Application Security Risks*. https://owasp.org/www-project-top-ten/
- Linux Professional Institute. (2024). *LPIC-1 System Administrator Exam Objectives (Exams 101-500 and 102-500)*. LPI.
- Cloud Native Computing Foundation (CNCF). (2024). *Certified Kubernetes Application Developer (CKAD) Curriculum*. Linux Foundation.
- Amazon Web Services. (2024). *AWS Certified Cloud Practitioner (CLF-C02) Exam Guide*. AWS.
- Martin, R. C. (2017). *Clean Architecture: A Craftsman's Guide to Software Structure and Design*. Prentice Hall.
- Kim, G., Humble, J., Debois, P., Willis, J., & Forsgren, N. (2021). *The DevOps Handbook* (2nd ed.). IT Revolution Press.
