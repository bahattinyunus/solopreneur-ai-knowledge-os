[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 💻 Adli Bilişim Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Adli Bilişim Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Basitlik ve güvenilirlik, mühendislik zarafetinin ayrılmaz iki yüzüdür.” — **Edsger W. Dijkstra***

Bu modül, **Adli Bilişim Mühendisliği** (Bilişim ve Hesaplamalı Sistemler) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Algoritmik Karmaşıklık** | Algorithmic Complexity | Girdi boyutu $n \to \infty$ iken zaman veya bellek tüketiminin asimptotik büyüme oranı. |
| **Eşzamanlılık** | Concurrency | Birden fazla görev akışının çakışan zaman aralıklarında güvenli biçimde koordine edilmesi. |
| **Veri Bütünlüğü** | Data Integrity | Verinin yaşam döngüsü boyunca doğruluk, tutarlılık ve yetkisiz değişimlere karşı korunması. |
| **Dağıtık Tutarlılık** | Distributed Consistency | Çok düğümlü sistemlerde çoğaltılmış durumun ağ bölünmeleri altında senkron kalma düzeyi. |
| **Gözlemlenebilirlik** | Observability | Günlükler (logs), metrikler ve dağıtık izler (traces) üzerinden sistem iç durumunun çıkarılması. |
| **Tehdit Modelleme** | Threat Modeling | Saldırı yüzeyi, aktör yetkinliği ve güvenlik açıklarının yapılandırılmış analizi. |
| **Sürüm Kontrolü** | Version Control | Kaynak kodu ve konfigürasyon değişikliklerinin izlenebilir dallanma grafiğiyle yönetimi. |
| **Konteynerleştirme** | Containerization | Uygulama ve bağımlılıkların yalıtılmış ad alanları içinde taşınabilir paketlenmesi. |
| **Yük Dengeleme** | Load Balancing | Gelen istek trafiğinin sağlığı doğrulanan servis düğümlerine optimal dağıtılması. |
| **İdempotensi** | Idempotency | Aynı işlemin birden fazla yürütülmesinde sistem durumunun tek yürütmeyle özdeş kalması. |
| **Önbellek Yerelliği** | Cache Locality | Zamansal ve uzamsal erişim yakınlığından yararlanarak bellek gecikmesini düşürme. |
| **Sıfır Güven Mimarisi** | Zero Trust Architecture | Ağ konumundan bağımsız olarak her istekte sürekli kimlik doğrulama ve yetkilendirme ilkesi. |

<!-- uaos:gorsel -->
![Adli bilişim](../../../assets/lessons/digital_forensics.webp)

> **🔎 Kavram Odağı · Adli bilişim** — Adli bilişim, elektromanyetik ve elektrooptik ortamlarda muhafaza edilen veya bu ortamlarca iletilen ses, görüntü, veri, bilgi veya bunların birleşiminden oluşan her türlü bilişim nesnesinin, mahkemede sayısal delil niteliği taşıyacak şekilde tanımlanması, elde edilmesi, saklanması, incelenmesi ve mahkemeye sunulması… [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Adli_bili%C5%9Fim)
>
> *Görsel: Privateinvestigatorgreensboro · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Deleted_data_recovery.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Asimptotik Notasyon:** Üst sınır $\mathcal{O}(f(n))$, alt sınır $\Omega(f(n))$, sıkı sınır $\Theta(f(n))$ ile gösterilir.
- **Birim Standardı:** Bellek hesaplarında SI (`KB`, `MB`) yerine IEC ikilik birimleri (`KiB`, `MiB`, `GiB`) esas alınır.
- **API ve Veri Şemaları:** Arayüz sözleşmeleri OpenAPI/JSON Schema veya Protocol Buffers ile sürüm kontrollü tanımlanır.
- **Kaynak Atfı:** Akademik bildirilerde IEEE veya ACM kaynakça biçimi; RFC referanslarında numara ve yıl kullanılır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Adli Bilişim Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Linux ve Komut Satırı:** Temel dosya/süreç yönetimi, kabuk betikleri ve ağ tanılama komutları.
- [ ] **Sürüm Kontrolü (Git):** Dallanma, birleştirme, kod inceleme ve temiz commit geçmişi.
- [ ] **Programlama Disiplini:** Python veya C/C++ ile modüler kod yazımı, hata ayıklama ve birim testleri.
- [ ] **Teknik İngilizce:** Birincil dokümantasyon, RFC ve akademik makaleleri okuyup özetleme.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Geliştirme & Otomasyon:** `Git`, `Linux/POSIX`, `Docker`, `Python`, `Go/Rust`, `GitHub Actions`
- **Veri & Gözlemlenebilirlik:** `PostgreSQL`, `Redis`, `Prometheus`, `Grafana`, `OpenTelemetry`
- **Güvenlik & Doğrulama:** `Wireshark`, `pytest`, `k6`, `OWASP ZAP`, `Trivy`, `Terraform`
