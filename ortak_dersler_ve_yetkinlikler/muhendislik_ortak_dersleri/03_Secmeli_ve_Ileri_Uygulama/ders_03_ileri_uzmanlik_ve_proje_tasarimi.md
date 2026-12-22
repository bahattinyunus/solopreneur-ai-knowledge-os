[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Mühendislik Ortak Dersleri: İleri Uzmanlık ve Proje Tasarımı
### *Mühendislik Ortak Dersleri · Kademe 03 Ders ve Uygulama Modülü*

> *“Geleceği tahmin etmenin en güvenilir yolu, onu ilk ilkelerden başlayarak inşa etmektir.” — **Alan Kay***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Mühendislik Ortak Dersleri** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Çekirdek Kuram & Algoritma** | Yeni mimariler, verimlilik ve matematiksel sınırlar | Kuramsal/deneysel makale taslağı |
| **Sistem & Uçtan Uca Prototip** | Donanım-yazılım eş-tasarımı ve ölçekleme | Açık kaynak çalışan demo |
| **Ölçüm, Eval & Güvenilirlik** | Otomatik değerlendirme ve sağlamlık kıyaslaması | Açık benchmark paketi |
| **Yönetişim, Politika & Strateji** | Standart, düzenleme ve toplumsal etki analizi | Politika ve risk çerçevesi |

<!-- uaos:gorsel -->
![Sürgülü hesap cetveli](../../../assets/lessons/slide_rule.webp)

> **🔎 Kavram Odağı · Sürgülü hesap cetveli** — Sürgülü hesap cetveli, bilimsel hesap makinesinin yaygınlaşması ile 1976'da üretimi sonlanan, logaritma temeline dayanarak üretilmiş bir çeşit elle hesap yapma aracıdır.log⁡(x×y)=log⁡(x)+log⁡(y) log⁡(x/y)=log⁡(x)−log⁡(y)Bu iki temel logaritma formülünden hareketle icat edilmiştir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/S%C3%BCrg%C3%BCl%C3%BC_hesap_cetveli)
>
> *Görsel: ArnoldReinhold · CC BY 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sliderule.PickettN902T.agr.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Mühendislik Ortak Dersleri** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

| Boyut | Temel Soru | Doğrulama Yöntemi |
| :--- | :--- | :--- |
| **Performans / Etki** | Hedeflenen ölçüt ölçülebilir düzeyde karşılanıyor mu? | Kıyaslama, test verisi veya pilot uygulama |
| **Güvenilirlik / Risk** | Kenar durumlar ve olası arıza modları yönetiliyor mu? | Stres testi, FMEA veya duyarlılık analizi |
| **Maliyet / Kaynak** | Zaman, bütçe, enerji veya iş gücü sınırı korunuyor mu? | Bütçe/maliyet tablosu ve alternatif analizi |
| **Etik / Sürdürülebilirlik** | Yasal, çevresel ve toplumsal etki kabul edilebilir mi? | Mevzuat, gizlilik ve yaşam döngüsü kontrolü |

---

## 3. Uygulamalı Proje Geliştirme Aşamaları

1. **Kapsam ve Kısıt Belgesi (Hafta 1–2):** Problem tanımı, ölçülebilir başarı kriterleri ve kapsam dışı maddeler netleştirilir.
2. **Alternatif Tasarım İncelemesi (Hafta 3–5):** En az iki yaklaşım avantaj/dezavantaj matrisiyle karşılaştırılır ve gerekçeli seçim yapılır.
3. **Prototip ve Doğrulama (Hafta 6–11):** Çalışan model, analiz, vaka dosyası veya tasarım iterasyonlarla test edilerek revize edilir.
4. **Final Teslim ve Savunma (Hafta 12–14):** Rapor, yeniden üretilebilir dosyalar ve yönetici özeti akran/jüri değerlendirmesine sunulur.

---

## 4. Önerilen İleri Araç Yığını

- **Hesaplama & ML:** `Python`, `PyTorch`, `JAX`, `Jupyter`, `Git`
- **Eval & Takip:** `Weights & Biases/MLflow`, `pytest`, `Docker`, `DVC`
- **Literatür:** `arXiv`, `Semantic Scholar`, `Zotero`, `LaTeX`
