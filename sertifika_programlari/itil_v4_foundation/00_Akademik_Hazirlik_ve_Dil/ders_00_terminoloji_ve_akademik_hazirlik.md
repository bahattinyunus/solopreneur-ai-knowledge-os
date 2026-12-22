[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🧭 ITIL v4 Foundation Terminolojisi ve Akademik Hazırlık Modülü
### *ITIL v4 Foundation · Kademe 00 Ders ve Uygulama Modülü*

> *“Ustalık, sınav günü değil; laboratuvarda defalarca kırıp onardığınız sistemlerin toplamıdır.” — **W. Edwards Deming***

Bu modül, **ITIL v4 Foundation** (ITIL v4 Foundation — BT Hizmet Yönetimi ve Değer Sistemi) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Sınav Mavi Kopyası** | Exam Blueprint | Resmi kurumun yayınladığı konu başlıkları ve ağırlık yüzdeleri. |
| **Yüksek Erişilebilirlik** | High Availability | Tek bileşen arızasında hizmetin kesintisiz sürme mimarisi. |
| **En Az Yetki** | Least Privilege | Kullanıcı veya servise yalnızca gereken minimum erişimi tanıma. |
| **RTO / RPO** | Disaster Recovery | Kurtarma süresi hedefi ve kabul edilebilir maksimum veri kaybı. |
| **Savunmada Derinlik** | Defense in Depth | Birbirinden bağımsız çok katmanlı güvenlik kontrolü. |
| **Hizmet Seviyesi (SLA/SLO)** | Service Level | Taahhüt edilen ve ölçülen performans/erişilebilirlik hedefleri. |
| **Süreç Olgunluğu** | Capability Maturity | Kurumun standart, ölçülebilir ve sürekli iyileşen süreç düzeyi. |
| **Risk Matrisi** | Risk Assessment | Olasılık × etki puanlaması ve azaltım/transfer stratejileri. |
| **Konfigürasyon Yönetimi** | CMDB / IaC | Altyapı ve varlık durumlarının sürüm kontrollü izlenmesi. |
| **Kök Neden Analizi** | RCA | Semptom yerine olayın asıl kaynağını ortadan kaldıran inceleme. |
| **Uyumluluk Denetimi** | Compliance Audit | Sistemlerin politika ve düzenleyici kurallarla doğrulanması. |
| **Performans Tabanlı Soru** | PBQ / Lab | Teorik şık yerine canlı senaryo yapılandırması isteyen sınav bölümü. |

<!-- uaos:gorsel -->
![Bilgi Teknolojisi Altyapı Kütüphanesi](../../../assets/lessons/itil.webp)

> **🔎 Kavram Odağı · Bilgi Teknolojisi Altyapı Kütüphanesi** — ITIL, Information Technology Infrastructure Library sözcüklerinin ilk harflerinde oluşmuş bir kısaltmadır ve Bilgi Teknolojisi Altyapı Kütüphanesi olarak adlandırılır. ITIL, BT servislerini eksiksiz ve en iyi kalitede yönetmek üzere geliştirilmiş servis yönetim metodolojisidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Bilgi_Teknolojisi_Altyap%C4%B1_K%C3%BCt%C3%BCphanesi)
>
> *Görsel: HBEL · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Management_du_cycle_de_vie_d%27ITIL.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Resmi Kaynak Önceliği:** Çalışmada her zaman ilgili kurumun güncel resmi dokümanı ve blueprint sürümü esas alınır.
- **Deneme Takibi:** Deneme sınavlarında sadece doğru/yanlış değil, yanlış gerekçesinin kök konusu kaydedilir.
- **Yenileme (CEU/CPE):** Sertifika geçerlilik süresi ve sürekli eğitim kredi (CPE/PDU) takvimi tutulur.
- **Etik Kod:** Sınav kuralları, gizlilik anlaşması (NDA) ve mesleki etik koduna kesin bağlılık.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *ITIL v4 Foundation* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Hedef Blueprint İndirme:** Güncel sınav kılavuzu ve yüzdelerinin incelenmesi.
- [ ] **Temel İngilizce:** Resmi doküman ve soru köklerini doğru yorumlama.
- [ ] **Düzenli Çalışma Bloğu:** Haftalık en az 8–12 saat kesintisiz odak.
- [ ] **Laboratuvar Disiplini:** Okunan her başlığı uygulamada deneme alışkanlığı.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Pratik & Lab:** `Docker`, `Terraform`, `Packet Tracer/GNS3`, `VirtualBox/WSL`
- **Hafıza & Not:** `Anki`, `Obsidian`, `Markdown`
- **Takip & Zaman:** `Pomodoro`, `Excel/Sheets (skor analizi)`
