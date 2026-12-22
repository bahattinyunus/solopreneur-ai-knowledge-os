[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 İleri Uzmanlaşma Alanları ve Mimari Proje Tasarımı
### *Yazılım Mühendisliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Yazılım mimarisindeki her şey bir ödünleşimdir; ödünleşimi bulamadığınızı sanıyorsanız, henüz yeterince derin bakmamışsınızdır.”* — **Neal Ford & Mark Richards**

Bu modül, çekirdek yazılım mühendisliği temellerini ileri düzey dağıtık mimari, biçimsel doğrulama, DevSecOps ve program analizi uzmanlaşma kulvarlarına taşır; mimari ödünleşimleri sistematik olarak değerlendirmeyi ve üretim kalitesinde bir bitirme projesi teslim etmeyi hedefler.

---

## 1. İleri Uzmanlaşma Kulvarları (Specialization Tracks)

1. **Dağıtık Mimari ve Olay Güdümlü Sistemler:** Mikroservis sınırlandırması, Transactional Outbox, Saga orkestrasyon/koreografi desenleri, CQRS, Event Sourcing ve idempotent mesaj işleme.
2. **Biçimsel Yöntemler ve Görev-Kritik Doğrulama:** TLA+ / PlusCal ile eşzamanlı protokol model kontrolü, Alloy ile ilişkisel veri modeli analizi ve Z3 SMT çözücüsüyle kısıt doğrulaması.
3. **DevSecOps, Platform Mühendisliği ve Kaos Testi:** GitOps (ArgoCD), yazılım tedarik zinciri güvenliği (SLSA/SBOM), aşamalı teslimat (canary/blue-green), kaos enjeksiyonu ve hata bütçesi yönetimi.
4. **Program Analizi ve Otomatik Kalite Mühendisliği:** Soyut sözdizimi ağacı (AST) tabanlı özel statik analiz kuralları (Semgrep/CodeQL), mutasyon testi (mutation testing) ve kapsam güdümlü fuzzing.

<!-- uaos:gorsel -->
![Git](../../../assets/lessons/git.webp)

> **🔎 Kavram Odağı · Git** — Git, yazılım geliştirme süreçlerinde kullanılan, hız odaklı, dağıtık çalışan bir sürüm kontrol ve kaynak kod yönetim sistemidir. İlk sürümü Linux çekirdeğinin geliştirilmesinde kullanılmak üzere 2005 yılında bizzat Linus Torvalds tarafından tasarlanıp geliştirilmiştir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Git_%28yaz%C4%B1l%C4%B1m%29)
>
> *Görsel: Git Open Source · GPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Git_gui.png)*
<!-- /uaos:gorsel -->

---

## 2. Mimari Ödünleşim (Trade-Off) Karşılaştırma Matrisi

| Mimari Boyut | Seçenek A | Seçenek B | Ödünleşim Analizi ve Kullanım Koşulu |
| :--- | :--- | :--- | :--- |
| **Sistem Topolojisi** | **Modüler Monolit** | **Mikroservisler** | Modüler monolit düşük operasyonel karmaşıklık ve ACID işlem kolaylığı sağlar; mikroservisler bağımsız dağıtım ve takım ölçeklenmesi sunar ancak ağ gecikmesi ile dağıtık hata modları ekler. |
| **Servis İletişimi** | **Senkron (REST / gRPC)** | **Asenkron (Olay / Kuyruk)** | Senkron iletişim basit akış ve anlık yanıt verir fakat geçici bağımlılık (temporal coupling) doğurur; asenkron iletişim dayanıklılık ve geri basınç (backpressure) yönetimi sağlar ama nihai tutarlılık gerektirir. |
| **Dağıtık İşlem** | **İki Aşamalı Onay (2PC)** | **Saga Deseni (Telafi)** | 2PC güçlü atomiklik sunar ancak koordinatör kilitlenmesiyle erişilebilirliği düşürür; Saga yüksek erişilebilirlik sağlar fakat telafi edici işlemlerin (compensating actions) idempotent tasarlanmasını zorunlu kılar. |
| **Veri Modeli** | **CRUD (Güncel Durum)** | **Event Sourcing + CQRS** | CRUD basittir ve hızlı geliştirilir; Event Sourcing tam denetim izi (audit trail) ve zamansal sorgulama sunar ancak şema evrimi ve anlık görüntü (snapshot) maliyeti getirir. |

---

## 3. Uçtan Uca Bitirme / PoC Proje Mimarisi Blueprint'i

Her aday, gerçekçi bir iş alanına (ör. finansal defter-i kebir, sağlık kayıt akışı veya çok kiracılı SaaS platformu) yönelik aşağıdaki 4 bileşeni eksiksiz teslim eder:

1. **Mimari Karar Kayıtları ve C4 Paketi:** En az 5 adet ADR dokümanı, C4 Bağlam/Kapsayıcı/Bileşen diyagramları ve en az 3 otomatikleştirilmiş *mimari uygunluk fonksiyonu* (fitness function).
2. **Dayanıklılık ve Sözleşme Katmanı:** Outbox/Saga akışı veya TLA+ ile doğrulanmış kritik durum makinesi; servisler arası Pact/OpenAPI sözleşme testleri.
3. **Kaos ve Özellik Tabanlı Doğrulama:** Rastgele olay sıralaması, yinelenen mesaj (duplicate delivery) ve bağımlılık zaman aşımı altında sistem değişmezlerinin bozulmadığının kanıtlanması.
4. **Gözlemlenebilirlik ve GitOps Teslimatı:** OpenTelemetry dağıtık izleme, Prometheus SLI/SLO panosu ve tek komutla çalışan CI/CD + kapsayıcı dağıtım paketi.

---

## 4. Değerlendirme Rubriği (100 Puan)

| Ölçüt | Ağırlık | Üstün Başarı Standardı |
| :--- | :---: | :--- |
| **Mimari Sınırlar ve ADR Gerekçeleri** | %25 | Bağlam sınırları temiz; her kritik tasarım kararı alternatifler ve ölçülebilir ödünleşimlerle belgelenmiş. |
| **Doğrulama Derinliği ve Güvenilirlik** | %30 | Birim, sözleşme ve özellik tabanlı testler + hata enjeksiyonu altında veri tutarlılığı korunuyor; mutasyon skoru yüksek. |
| **Evrimsel Tasarım ve Kod Kalitesi** | %25 | Statik analiz (SAST/linter) sıfır kritik bulgu; düşük döngüsel karmaşıklık ve yüksek modül iç bağlılığı. |
| **Operasyonel Hazırlık ve Sunum** | %20 | Çalışan gözlemlenebilirlik panosu, net C4 diyagramları ve tekrarlanabilir kurulum/demo paketi. |

---

## 5. Çözümlü Operasyon Vakası: Hata Bütçesi ve Yayın Kararı

30 günlük dönemde %99,9 erişilebilirlik hedefi için toplam hata bütçesi:

$$30\times24\times60\times(1-0{,}999)=43{,}2\ \text{dakika}$$

Dönem içinde 18 dakika tüketildiyse 25,2 dakika kalır. Son bir saatte 6 dakikalık kesinti gözlendiyse bu pencerede izin verilen süre $60\times0{,}001=0{,}06$ dakika olduğundan kısa dönem yakma oranı 100'dür.

```python
window_minutes = 30 * 24 * 60
budget = window_minutes * (1 - 0.999)
remaining = budget - 18
hourly_burn = 6 / (60 * (1 - 0.999))
print(f"Bütçe: {budget:.1f} dk | Kalan: {remaining:.1f} dk | Yakma: {hourly_burn:.0f}x")
```

**Beklenen çıktı:** `Bütçe: 43.2 dk | Kalan: 25.2 dk | Yakma: 100x`.

Bu hesap tek başına “yayını durdur” komutu değildir. Önceden yazılmış politika; yüksek yakma oranında olay müdahalesini, düşük oranda ise daha sıkı canary ve ek gözlem süresini tetikleyebilir. Hata bütçesi müşteri etkisini ölçen geçerli başarısız isteklerle tanımlanmalı; yalnızca sunucu çalışma süresi kullanılmamalıdır.

**Proje görevi:** İki SLI, bir SLO ve uzun/kısa pencereli alarm tanımlayın. Canary sırasında bağımlılık zaman aşımı enjekte edin; otomatik geri alma, iz korelasyonu ve olay sonrası raporu teslim edin. Geri almanın veri şemasını bozmayacağını ayrıca doğrulayın.

**Kaynak:** Beyer ve diğerleri, *Site Reliability Engineering*, hizmet düzeyi hedefleri ve hata bütçeleri.
