[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 İstatistik Terminolojisi ve Akademik Hazırlık Modülü
### *İstatistik · Kademe 00 Ders ve Uygulama Modülü*

> *“Matematik, doğanın yazıldığı evrensel dildir; kesinlik onun grameridir.” — **Galileo Galilei***

Bu modül, **İstatistik** (Matematik, İstatistik, Olasılık ve Aktüerya Bilimleri) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Doğrudan / Çelişkiyle İspat** | Proof Techniques | Önermenin aksiyomlardan dedüksiyon veya olumsuzun çürütülmesiyle gösterilmesi. |
| **Özdeğer ve Özvektör** | Eigenvalues & Eigenvectors | Doğrusal dönüşüm altında yalnızca ölçeklenen yön ve katsayıları ($Av = \lambda v$). |
| **Yakınsama** | Convergence | Dizi, seri veya olasılık değişkeninin limit davranışının kesin tanımı. |
| **Büyük Sayılar Yasası** | LLN | Örneklem ortalamasının beklenen değere yakınsamasını garanti eden teorem. |
| **Merkezi Limit Teoremi** | CLT | Bağımsız özdeş dağılımlı toplamların normalize edilmiş limitinin normal dağılıma gitmesi. |
| **Maksimum Olabilirlik** | MLE | Gözlenen verinin olasılığını en yüksek kılan parametre kestirimi. |
| **Bayes Teoremi** | Bayes' Theorem | Önsel inancın yeni veri ışığında sonsal olasılığa güncellenmesi. |
| **Kompaktlık** | Compactness | Kapalı ve sınırlı olma özelliğinin topolojik/analitik genellemesi. |
| **Hipotez Testi & Güç** | Hypothesis Testing | Tip I ($\alpha$) ve Tip II ($\beta$) hata dengesi altında karar kuralı. |
| **Martingal** | Martingale | Geçmiş bilgiye koşullu beklenen gelecek değeri bugünkü değere eşit süreç. |
| **Kuyruk Riski (VaR/CVaR)** | Tail Risk | Ekstrem kayıp olasılıklarını ölçen aktüeryal ve finansal risk metrikleri. |
| **İzomorfi** | Isomorphism | İki cebirsel veya topolojik yapının tüm işlemlerini koruyan birebir eşleşme. |

<!-- uaos:gorsel -->
![İstatistik](../../../assets/lessons/statistics.webp)

> **🔎 Kavram Odağı · İstatistik** — İstatistik veya sayım bilimi, belirli bir amaç için veri toplama, tablo ve grafiklerle özetleme, sonuçları yorumlama, sonuçların güven derecelerini açıklama, örneklerden elde edilen sonuçları kitle için genelleme, özellikler arasındaki ilişkiyi araştırma, çeşitli konularda geleceğe ilişkin tahmin yapma, deney düzenleme ve… [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C4%B0statistik)
>
> *Görsel: Д.Ильин: vectorization · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Standard_Normal_Distribution-en.svg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **İspat Yapısı:** Tanım → Lemma → Teorem → İspat ($\square$) → Sonuç hiyerarşisi izlenir.
- **Niceleyiciler:** Evrensel ($\forall$), varoluşsal ($\exists$), gerektirme ($\Rightarrow$) ve ancak ve ancak ($\Leftrightarrow$) titizlikle kullanılır.
- **İstatistiksel Raporlama:** Tahminlerde nokta değeri, standart hata, %95 güven aralığı ve etki büyüklüğü birlikte sunulur.
- **Dizgi:** Tüm sembolik ifadeler LaTeX/KaTeX standartlarında (amsmath/amssymb) yazılır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *İstatistik* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Temel Cebir ve Fonksiyonlar:** Eşitsizlikler, diziler, trigonometri ve grafik okuma.
- [ ] **İspat Okuryazarlığı:** Mantıksal çıkarım ve karşı örnek arayışı.
- [ ] **Betik Yazımı:** Python veya R ile vektörleştirilmiş hesaplama.
- [ ] **Akademik Dizgi:** Temel Markdown ve LaTeX matematik notasyonu.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Hesaplama & İstatistik:** `Python (NumPy/SciPy/SymPy/PyMC)`, `R (tidyverse/Stan)`, `Julia`
- **Dizgi & Notasyon:** `LaTeX`, `Quarto`, `JupyterLab`, `Typst`
- **Biçimsel & Sayısal:** `SageMath`, `Lean 4`, `Octave`, `SQL`
