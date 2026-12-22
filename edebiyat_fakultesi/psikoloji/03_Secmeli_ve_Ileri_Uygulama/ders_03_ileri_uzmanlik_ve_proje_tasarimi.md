[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Psikoloji: İleri Uzmanlık ve Proje Tasarımı
### *Psikoloji · Kademe 03 Ders ve Uygulama Modülü*

> *“Kendini tanımak ve toplumu anlamak, geçmişin hafızasıyla geleceğin muhakemesini birleştirir.” — **İbn-i Haldun***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Psikoloji** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Nitel / Arşiv ve Kültür Araştırmaları** | Derin saha çalışması, sözlü tarih ve arşiv çözümlemesi | Yayınlanabilir araştırma makalesi |
| **Nicel / Deneysel Sosyal Bilim** | Anket, psikometri, davranışsal deney ve istatistik | Veri seti ve analiz raporu |
| **Dijital Beşeri Bilimler & Miras** | 3B belgeleme, metin/ağ analizi ve dijital kürasyon | Etkileşimli dijital arşiv |
| **Kamu & Toplumsal Uygulama** | Sosyal politika, toplumsal müdahale ve eğitim tasarımı | Uygulamalı değerlendirme dosyası |

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Psikoloji** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

- **Kaynakça & Bilgi:** `Zotero`, `Obsidian`, `Tropy` (arşiv fotoğrafı)
- **Nitel & Nicel Analiz:** `Taguette/NVivo`, `Jamovi`, `R`, `Voyant Tools`
- **Mekansal & Ağ:** `QGIS`, `Gephi`, `TimelineJS`, `Python`

---

## 🧪 Çözümlü Hesap Laboratuvarı: Ölçek Güvenirliği: Cronbach Alfa

**Veri:** Dört maddelik bir ölçek altı katılımcıya uygulanmıştır (1–5 arası yanıtlar). İç tutarlılık katsayısı $\alpha = \frac{k}{k-1}\left(1 - \frac{\sum s_i^2}{s_T^2}\right)$ ile bulunur; burada $s_i^2$ madde varyansları, $s_T^2$ toplam puan varyansıdır.

```python
# UAOS-ornek: cronbach-alfa
from statistics import variance
yanitlar = [
    [4, 5, 4, 4],
    [2, 3, 2, 3],
    [5, 5, 4, 5],
    [3, 3, 3, 2],
    [1, 2, 2, 1],
    [4, 4, 5, 4],
]
k = len(yanitlar[0])
madde_var = sum(variance(sutun) for sutun in zip(*yanitlar))
toplam_var = variance([sum(satir) for satir in yanitlar])
alfa = k / (k - 1) * (1 - madde_var / toplam_var)
print(f"Madde varyansları toplamı: {madde_var:.2f} | Toplam varyans: {toplam_var:.2f} | Alfa: {alfa:.3f}")
```

**Beklenen çıktı:** `Madde varyansları toplamı: 7.27 | Toplam varyans: 25.87 | Alfa: 0.959`

### Sık yapılan hatalar

- Yüksek alfayı tek boyutluluk kanıtı saymak: alfa madde sayısıyla artar ve çok boyutlu ölçeklerde de yüksek çıkabilir.
- Güvenirliği geçerlikle karıştırmak: tutarlı ölçen bir araç yanlış yapıyı ölçüyor olabilir.
- Ters maddeleri çevirmeden hesaplamak: ters puanlanmamış maddeler alfayı yapay olarak düşürür.

### Uygulama görevi

Her madde çıkarıldığında alfanın nasıl değiştiğini hesaplayan bir döngü yazın. Projenizdeki ölçek için alfa yanında McDonald omega raporlamanın gerekçesini iki cümleyle açıklayın.

### Bu bölümün kaynakları

- Cronbach, L. J. (1951), “Coefficient alpha and the internal structure of tests”, *Psychometrika*, 16, 297–334.
- DeVellis, R. F., *Scale Development: Theory and Applications*.
