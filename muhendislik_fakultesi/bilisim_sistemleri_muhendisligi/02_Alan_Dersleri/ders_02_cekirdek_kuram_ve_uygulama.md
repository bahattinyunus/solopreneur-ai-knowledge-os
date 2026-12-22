[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Bilişim Sistemleri Mühendisliği: Çekirdek Kuram ve Uygulama
### *Bilişim Sistemleri Mühendisliği · Kademe 02 Ders ve Uygulama Modülü*

> *“Basitlik ve güvenilirlik, mühendislik zarafetinin ayrılmaz iki yüzüdür.” — **Edsger W. Dijkstra***

Hesaplamalı kuram, sistem mimarisi, veri mühendisliği ve güvenli uygulama geliştirme sütunlarını 14 haftalık uygulamalı müfredatta birleştirir. Bu modül, **Bilişim Sistemleri Mühendisliği** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Matematiksel ve Algoritmik Temeller | Ayrık yapılar, asimptotik analiz, olasılık ve modelleme | Karmaşıklık analizi raporu |
| 3–4 | Veri Yapıları ve Sistem Mimarisi | Ağaçlar, çizgeler, bellek hiyerarşisi ve çekirdek arayüzleri | Performans kıyaslama deneyi |
| 5–6 | Yazılım ve Altyapı Tasarımı | Modüler mimari, tasarım kalıpları, CI/CD ve test otomasyonu | Mimari karar kaydı (ADR) |
| 7–8 | Ağlar ve Güvenli İletişim | TCP/IP, TLS, yönlendirme, erişim kontrolü ve kimlik yönetimi | Paket ve protokol analizi |
| 9–10 | Veri Mühendisliği ve Analitik | İlişkisel/NoSQL modelleme, indeksleme, istatistiksel çıkarım | Veri hattı prototipi |
| 11–12 | Ölçeklenebilir ve Dağıtık Sistemler | Replikasyon, önbellekleme, mesaj kuyrukları ve hata toleransı | Yük testi ve arıza senaryosu |
| 13–14 | Gözlemlenebilirlik ve Siber Dayanıklılık | Telemetri, tehdit analizi, SLO/SLI hata bütçeleri | Bütünleşik sistem teslimi |

<!-- uaos:gorsel -->
![Sunucu](../../../assets/lessons/server_computing.webp)

> **🔎 Kavram Odağı · Sunucu** — Sunucu (İngilizce: server), bilişim alanında "istemci" denilen diğer program ve cihazlara çeşitli işlevler sunan bilgisayar donanımları veya yazılımlarıdır. Bu mimariye istemci-sunucu modeli denir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Sunucu_%28bili%C5%9Fim%29)
>
> *Görsel: Gnome-fs-client.svg: David Vignoni Gnome-fs-server.svg: David Vignoni… · LGPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Client-server-model.svg)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Gereksinim & Tehdit Analizi"] --> B["Sistem Mimarisi & Veri Modeli"]
    B --> C["Çekirdek Uygulama & Otomasyon"]
    C --> D["Test, Doğrulama & Kıyaslama"]
    D --> E["Üretim Dağıtımı & Gözlemlenebilirlik"]
    E -->|"Geri Bildirim & SLO"| A
```

---

## 3. Çalıştırılabilir Python Laboratuvarı: Kuyruk Gecikmesi ve Amdahl Hızlanma Analizi

```python
def amdahl_speedup(serial_fraction: float, cores: int) -> float:
    return 1.0 / (serial_fraction + (1.0 - serial_fraction) / cores)

def mm1_wait_time(arrival_rate: float, service_rate: float) -> float:
    if arrival_rate >= service_rate:
        return float("inf")
    rho = arrival_rate / service_rate
    return rho / (service_rate - arrival_rate)

if __name__ == "__main__":
    for p in [1, 4, 8, 16, 64]:
        print(f"P={p:>2} çekirdek | %10 seri hızlanma: {amdahl_speedup(0.10, p):.2f}x")
    print(f"M/M/1 ortalama bekleme (λ=80, μ=100 req/s): {mm1_wait_time(80, 100)*1000:.2f} ms")
```

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Temel Mimari ve Ağ (%30)** | — | Protokol katmanları, yalıtım, yük dengeleme ve yüksek erişilebilirlik. |
| **Uygulama ve Veri Güvenliği (%25)** | — | Kimlik doğrulama, şifreleme, şema tasarımı ve en az yetki. |
| **Otomasyon ve Gözlemlenebilirlik (%25)** | — | CI/CD hatları, IaC, metrik/iz toplama ve olay müdahale. |
| **Sorun Giderme ve Performans (%20)** | — | Kök neden analizi, profil çıkarma ve kapasite planlama. |

---

## 5. Kanonik Ders Kitapları

- **Martin Kleppmann** — *Designing Data-Intensive Applications*: Dağıtık veri sistemleri, replikasyon ve güvenilirlik mimarisi.
- **Thomas H. Cormen et al.** — *Introduction to Algorithms (CLRS)*: Algoritmik analiz ve temel veri yapıları kanonu.
- **Ian Sommerville / R. Pressman** — *Software Engineering*: Süreç modelleri, gereksinim ve kalite güvence temelleri.
- **James F. Kurose & Keith W. Ross** — *Computer Networking: A Top-Down Approach*: Uygulamadan fiziksel katmana ağ mimarisi.
