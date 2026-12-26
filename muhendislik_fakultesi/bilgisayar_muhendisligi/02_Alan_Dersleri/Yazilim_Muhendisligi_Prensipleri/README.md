# Yazılım Mühendisliği Prensipleri

Bu ders, ölçeklenebilir, güvenilir ve bakımı kolay yazılım sistemlerinin sistematik olarak geliştirilmesi için gereksinim mühendisliği, mimari tasarım, süreç modelleri, doğrulama/geçerleme, sürüm kontrolü ve proje yönetimi disiplinlerini bütünleştirir.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin bireysel kod yazmanın ötesine geçerek çok kişili bir ekipte mühendislik standartlarına uygun yazılım geliştirme yaşam döngüsünü (SDLC) yürütmelerini, mimari ödünleşimleri değerlendirmelerini, test ve kalite güvence metriklerini yönetmelerini ve CI/CD boru hatlarıyla sürdürülebilir teslimat yapmalarını sağlamaktır.

**Önkoşullar:** Nesne Yönelimli Programlama, Veri Yapıları ve Algoritmalar.

**Öğrenme Çıktıları:**
1. Proje risk ve belirsizlik profiline göre Şelale, Spiralli, V-Model ve Çevik (Scrum/Kanban) süreç modellerini seçer.
2. Ölçülebilir ve test edilebilir işlevsel/işlevsel olmayan gereksinimler (SRS) ve kullanıcı hikâyeleri oluşturur.
3. Katmanlı, mikroservis, olay güdümlü ve altıgen (hexagonal) mimari tarzları kalite özniteliklerine göre karşılaştırır.
4. Sınır değer analizi, denklik bölünmesi, dal/yol kapsamı ve regresyon test stratejileriyle sistematik test senaryoları üretir.
5. Git dal stratejileri, kod inceleme (code review), statik analiz, CI/CD ve teknik borç yönetimini uygular.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Yazılım Mühendisliğine Giriş | Yazılım krizi, etik kod (ACM/IEEE), mühendislik ilkeleri |
| 2 | Yazılım Yaşam Döngüsü Modelleri | Şelale, V-Model, Artımlı, Spiral (risk güdümlü) |
| 3 | Çevik Metodolojiler | Agile Manifestosu, Scrum rolleri/seremonileri, Kanban, WIP limitleri |
| 4 | Gereksinim Mühendisliği | Çıkarma, analiz, IEEE 830 SRS, kullanıcı hikâyeleri, izlenebilirlik matrisi |
| 5 | Sistem Modelleme ve Tasarım | C4 modeli, bağlam/bileşen/sıralama diyagramları, mimari karar kayıtları (ADR) |
| 6 | Yazılım Mimarisi Tarzları | Katmanlı, olay güdümlü, mikroservisler, modüler monolit, kalite öznitelikleri |
| 7 | Yazılım Efor Kestirimi ve Planlama | COCOMO II, işlev puanı (FPA), hikâye puanı, kritik yol (CPM) |
| 8 | Ara Sınav Değerlendirmesi | Süreç modelleri, gereksinim analizi ve mimari tasarım vaka soruları |
| 9 | Yazılım Doğrulama ve Test Temelleri | Test piramidi, kara kutu (eşdeğerlik/sınır değer), beyaz kutu (CFG/MC-DC) |
| 10 | Otomatik Test ve TDD | Birim/entegrasyon/E2E testleri, test dublörleri (stub/mock/fake), mutasyon testi |
| 11 | Konfigürasyon Yönetimi ve CI/CD | Git Flow / Trunk-Based, sürümleme (SemVer), otomatik derleme ve dağıtım |
| 12 | Yazılım Kalitesi ve Metrikler | Döngüsel karmaşıklık (McCabe), CK metrikleri, ISO/IEC 25010 kalite modeli |
| 13 | Bakım, Evrim ve Teknik Borç | Düzeltici/uyarlayıcı/mükemmelleştirici bakım, yeniden yapılandırma, gözlemlenebilirlik |
| 14 | Güvenilirlik, Güvenlik ve DevSecOps | Tehdit modelleme (STRIDE), SAST/DAST, SLO/SLI/SLA ve olay yönetimi |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 McCabe Döngüsel Karmaşıklığı ve Efor Kestirimi

Bir kontrol akış çizgesinde (CFG) $E$ kenar, $N$ düğüm ve $P$ bağlı bileşen (tek fonksiyon için $P = 1$) olmak üzere döngüsel karmaşıklık:

$$V(G) = E - N + 2P$$

$V(G)$ sayısı, tam dal kapsamını elde etmek için gereken en küçük bağımsız yürütme yolu kümesinin üst sınırını verir. Temel COCOMO modelinde $KLOC$ (bin satır kod) cinsinden efor ($E$, kişi-ay) ve süre ($D$, ay):

$$E = a_b \cdot (\text{KLOC})^{b_b}, \qquad D = c_b \cdot E^{d_b}$$

(Organik projeler için tipik olarak $a_b = 2.4, b_b = 1.05, c_b = 2.5, d_b = 0.38$).

### 3.2 Sürekli Teslimat (CI/CD) ve Kalite Kapısı Akışı

```mermaid
flowchart LR
    A["Kod & PR"] --> B["Statik Analiz & Lint"]
    B --> C["Birim & Entegrasyon Testleri"]
    C --> D["Güvenlik Taraması (SAST/SCA)"]
    D --> E["Derleme & Konteyner İmzalama"]
    E --> F["Hazırlık Ortamı & Duman Testi"]
    F --> G["Üretime Aşamalı Dağıtım (Canary)"]
```

### 3.3 Test Piramidi

```text
          /\
         /E2E\         Az sayıda, yavaş, kritik kullanıcı akışları
        /------\
       /Entegr. \      Servis/veritabanı/API sözleşme testleri
      /----------\
     /   Birim    \    Çok sayıda, hızlı, yalıtılmış mantık testleri
    /--------------\
```

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Döngüsel Karmaşıklık ve Bağımsız Yollar

**Soru:** Aşağıdaki kargo ücreti fonksiyonunun kontrol akış çizgesini analiz ederek McCabe döngüsel karmaşıklığını ve asgari bağımsız test yolu kümesini belirleyiniz.

```python
def shipping_fee(weight, is_member, express):
    if weight <= 0:
        raise ValueError("Geçersiz ağırlık")
    base = 20 if weight <= 5 else 45
    if is_member and not express:
        return 0
    if express:
        base += 30
    return base
```

**Çözüm:**
1. Karar noktaları (`predicate nodes`): `weight <= 0`, `weight <= 5`, `is_member`, `not express` (kısa devre `and` iki karar noktası üretir) ve `express`. Toplam $D = 5$ karar noktası vardır.
2. Düzlemsel çizgede $V(G) = D + 1 = 5 + 1 = 6$.
3. Bağımsız test girdileri:
   - Yol 1: `(0, False, False)` → `ValueError`
   - Yol 2: `(3, True, False)` → `0`
   - Yol 3: `(3, False, False)` → `20`
   - Yol 4: `(3, True, True)` → `50`
   - Yol 5: `(8, False, False)` → `45`
   - Yol 6: `(8, False, True)` → `75`

### 4.2 Laboratuvar Senaryosu: Ekip Tabanlı Çevik Sprint ve CI Hattı

4 kişilik ekipler iki haftalık sprintlerle bir kampüs görev takip sistemi geliştirir. Zorunlu çıktılar: ADR belgeleri, izlenebilir kullanıcı hikâyeleri, korumalı `main` dalı, çekme isteği (PR) inceleme kayıtları ve GitHub Actions üzerinde çalışan otomatik test + kod kapsamı (%80+) + linter iş akışıdır.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Sommerville, I. (2015). *Software Engineering* (10. Baskı). Pearson.
- Pressman, R. S., & Maxim, B. R. (2019). *Software Engineering: A Practitioner's Approach* (9. Baskı). McGraw-Hill.
- Bass, L., Clements, P., & Kazman, R. (2021). *Software Architecture in Practice* (4. Baskı). Addison-Wesley.
- Humble, J., & Farley, D. (2010). *Continuous Delivery*. Addison-Wesley.
- Winters, T., Manshreck, T., & Wright, H. (2020). *Software Engineering at Google*. O'Reilly.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. Bir yazılım sisteminde işlevsel olmayan gereksinimlerin (ör. "sistem hızlı olmalı") neden ölçülebilir kalite senaryolarıyla (yanıt süresi yüzdelikleri, eşzamanlı kullanıcı sayısı) yeniden yazılması gerektiğini açıklayınız.
2. Modüler monolit ile mikroservis mimarisini ekip büyüklüğü, dağıtım karmaşıklığı ve veri tutarlılığı açısından karşılaştırınız.
3. Döngüsel karmaşıklığın yüksek olduğu bir modülde yüksek satır kapsamı (%95) elde edilmiş olsa bile neden kritik mantık hataları kaçırılabilir?
4. Teknik borcun "bilinçli ve ölçülü" alınması ile kontrolsüz birikimi arasındaki farkı ve refactoring'in zamanlamasını tartışınız.
5. Trunk-Based Development modelinin özellik bayrakları (feature flags) ile birlikte kullanıldığında uzun ömürlü dallara göre ne tür entegrasyon avantajları sunduğunu anlatınız.
