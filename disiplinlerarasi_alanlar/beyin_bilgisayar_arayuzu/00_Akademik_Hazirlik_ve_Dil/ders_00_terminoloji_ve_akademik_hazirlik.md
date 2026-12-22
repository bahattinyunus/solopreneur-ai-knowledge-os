[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🔬 Beyin-Bilgisayar Arayüzü (BCI) Terminolojisi ve Akademik Hazırlık Modülü
### *Beyin-Bilgisayar Arayüzü (BCI) · Kademe 00 Ders ve Uygulama Modülü*

> *“Geleceği tahmin etmenin en güvenilir yolu, onu ilk ilkelerden başlayarak inşa etmektir.” — **Alan Kay***

Bu modül, **Beyin-Bilgisayar Arayüzü (BCI)** (Sınır Teknolojiler, Derin Hesaplama ve İleri Araştırma) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Durum Uzayı / Manifold** | State Space | Karmaşık sistemin tüm olası yapılandırmalarını temsil eden yüksek boyutlu uzay. |
| **Bağlam Penceresi** | Context Window | Bir modelin tek çıkarım adımında işleyebildiği bilgi kapsamı. |
| **Ölçekleme Yasası** | Scaling Law | Hesaplama, veri ve parametre artışının başarıma güç yasası etkisi. |
| **Hizalama / Güvenlik** | Alignment & Safety | Otonom sistem davranışlarının insan niyeti ve etik sınırlarla uyumu. |
| **Gecikme–Doğruluk Ödünleşimi** | Pareto Frontier | Hız, maliyet, enerji ve kalite arasındaki optimal sınır. |
| **Geri Beslemeli Değerlendirme** | Eval Harness | Yetenek, sağlamlık ve halüsinasyon ölçümü için otomatik test seti. |
| **Sıfır Bilgi İspatı** | Zero-Knowledge Proof | Bilgiyi açıklamadan doğruluğunu kriptografik olarak kanıtlama. |
| **Siber-Fiziksel Entegrasyon** | CPS | Algılama, hesaplama ve fiziksel eyleyicilerin gerçek zamanlı kapalı döngüsü. |
| **Dolaşıklık / Süperpozisyon** | Quantum State | Klasik bitlerin ötesinde bilgi kodlamasını sağlayan fiziksel özellikler. |
| **Veri Kalitesi ve Sentez** | Data Curation | Eğitim/analiz performansını belirleyen filtreleme ve dengeleme süreci. |
| **Ablasyon Çalışması** | Ablation | Her bileşenin toplam başarıma gerçek katkısını ölçen deney. |
| **Çoklu Ajan Koordinasyonu** | Multi-Agent | Uzmanlaşmış otonom bileşenlerin ortak hedefe yönlendirilmesi. |

<!-- uaos:gorsel -->
![Beyin-bilgisayar arayüzü](../../../assets/lessons/braincomputer_interface.webp)

> **🔎 Kavram Odağı · Beyin-bilgisayar arayüzü** — Beyin-bilgisayar arayüzü veya zihin-makine arayüzü veya beyin-makine arayüzü, beyin ile dış bir cihaz arasındaki doğrudan iletişim yoludur. Beyin-bilgisayar arayüzü genellikle insanoğlunun bilişsel veya duyusal motor fonksiyonlarına yardımcı olmak veya onları tamir etmek için kullanılır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Beyin-bilgisayar_aray%C3%BCz%C3%BC)
>
> *Görsel: Mike Cai Chen · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Photograph-by-mikeCaiChen.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Deney Takibi:** Her deney sürüm kontrollü konfigürasyon, rastgele tohum ve metrik günlüğüyle kaydedilir.
- **Değerlendirme Disiplini:** Eğitim ve test verisi sızıntısı (data leakage) kesinlikle önlenir; güven aralığı verilir.
- **Açık Kaynak ve Lisans:** Model ağırlıkları, veri ve kod lisansları açıkça belgelenir.
- **Risk Bildirimi:** Sınır araştırmalarda olası kötüye kullanım ve kısıtlar (limitations) açıkça yazılır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Beyin-Bilgisayar Arayüzü (BCI)* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Matematiksel Olgunluk:** Lineer cebir, olasılık ve temel kalkülüs.
- [ ] **Programlama:** Python ile deneysel kod geliştirme ve sürüm kontrolü.
- [ ] **Birincil Makale Okuma:** arXiv ve hakemli bildirileri eleştirel değerlendirme.
- [ ] **Bilimsel Dürüstlük:** Olumsuz sonuçları da şeffaf raporlama disiplini.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Hesaplama & ML:** `Python`, `PyTorch`, `JAX`, `Jupyter`, `Git`
- **Eval & Takip:** `Weights & Biases/MLflow`, `pytest`, `Docker`, `DVC`
- **Literatür:** `arXiv`, `Semantic Scholar`, `Zotero`, `LaTeX`
