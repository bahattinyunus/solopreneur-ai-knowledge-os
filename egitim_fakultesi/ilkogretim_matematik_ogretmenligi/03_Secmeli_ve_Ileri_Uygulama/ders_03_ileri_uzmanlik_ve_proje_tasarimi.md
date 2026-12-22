[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 İlköğretim Matematik Öğretmenliği: İleri Uzmanlık ve Proje Tasarımı
### *İlköğretim Matematik Öğretmenliği · Kademe 03 Ders ve Uygulama Modülü*

> *“Eğitim, bilgi aktarmaktan ibaret değil; öğrenenin düşünme kapasitesini özgürleştirmektir.” — **John Dewey***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **İlköğretim Matematik Öğretmenliği** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Öğretim Tasarımı & EdTech** | Çevrimiçi öğrenme, oyunlaştırma ve adaptif sistemler | SCORM/etkileşimli ders modülü |
| **Ölçme, Değerlendirme & Analitik** | Sınav geliştirme, psikometri ve öğrenme analitiği | Belirtke ve madde analizi raporu |
| **Kapsayıcı Eğitim & Rehberlik** | UDL, bireyselleştirilmiş eğitim planı (BEP) ve destek | Kapsayıcı müdahale dosyası |
| **Program Geliştirme & Liderlik** | Kurumsal müfredat değerlendirme ve öğretmen eğitimi | Kurum gelişim yol haritası |

<!-- uaos:gorsel -->
![Kesir](../../../assets/lessons/fraction.webp)

> **🔎 Kavram Odağı · Kesir** — Kesir, bir birimin bölündüğü parçalardan birinin veya birkaçının bütüne oranını ifade eden sayı. Kesir kavramı, ondalık sayılardan ve yüzdelerden ayırmak amacıyla sıklıkla sadece "bayağı kesirleri" tanımlamak için kullanılır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Kesir)
>
> *Görsel: R. S. Shaw · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cake_quarters.svg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **İlköğretim Matematik Öğretmenliği** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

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

- **İçerik & Etkileşim:** `H5P`, `Moodle/Canvas`, `Anki`, `GeoGebra`, `PhET`
- **Değerlendirme:** `Google Forms`, `Quizizz`, `Rubistar`, `Jamovi`
- **Tasarım & Araştırma:** `Canva/Excalidraw`, `Obsidian`, `Zotero`

---

## 🧪 Çözümlü Hesap Laboratuvarı: Öğretim Etkisini Ölçmek: Normalleştirilmiş Kazanç

**Olay:** Aynı kavram testi iki şubeye ön test ve son test olarak uygulanmıştır (100 üzerinden sınıf ortalamaları). A şubesi 40'tan 70'e, B şubesi 60'tan 80'e çıkmıştır. Ham artış başlangıç düzeyine bağlıdır; normalleştirilmiş kazanç $g = (\text{son} - \text{ön}) / (100 - \text{ön})$, kazanılabilecek puanın ne kadarının kazanıldığını gösterir.

```python
# UAOS-ornek: normallestirilmis-kazanc
subeler = {"A": (40, 70), "B": (60, 80)}
sonuc = {ad: (son - on, (son - on) / (100 - on)) for ad, (on, son) in subeler.items()}
print(" | ".join(f"{ad}: artış {artis}, g = {g:.2f}" for ad, (artis, g) in sonuc.items()))
```

**Beklenen çıktı:** `A: artış 30, g = 0.50 | B: artış 20, g = 0.50`

### Sık yapılan hatalar

- Ham artışları doğrudan karşılaştırmak: yüksek başlayan sınıfın kazanabileceği puan daha azdır (tavan etkisi).
- Sınıf ortalamasından hesaplanan $g$ ile öğrenci bazlı $g$ değerlerinin ortalamasını eş saymak: ikisi farklı sonuç verebilir; hangisinin raporlandığı belirtilmelidir.
- Kazancı yalnızca öğretim yöntemine bağlamak: kontrol grubu, ön test etkisi ve olgunlaşma gibi iç geçerlik tehditleri tartışılmadan nedensel sonuç çıkarılamaz.

### Uygulama görevi

Projenizdeki müdahale için ön test–son test kontrol gruplu bir desen tasarlayın. Normalleştirilmiş kazancın yanında Cohen d etki büyüklüğünü ve güven aralığını raporlayacak bir analiz planı yazın.

### Bu bölümün kaynakları

- Hake, R. R. (1998), “Interactive-engagement versus traditional methods”, *American Journal of Physics*, 66(1), 64–74.
- Fraenkel, J. R., Wallen, N. E. & Hyun, H. H., *How to Design and Evaluate Research in Education*.
