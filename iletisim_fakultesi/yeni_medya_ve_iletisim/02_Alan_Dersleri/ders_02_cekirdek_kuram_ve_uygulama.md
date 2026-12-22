[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📊 Veri Gazeteciliği, Algoritmik Öneri Sistemleri ve Dijital Hikâye Anlatımı

### *Yeni Medya ve İletişim · Kademe 02 Ders ve Uygulama Modülü*

> *“İyi bir veri gazetecisi veriye işkence edip istediği manşeti çıkarmaz; veriyi sorgulayıp toplumun göremediği yapısal örüntüyü açığa çıkarır.”* — **Alberto Cairo**

---

## 1. Haftalık Çekirdek Müfredat Planı (14 Hafta)

| Hafta | Alan | İşlenecek Çekirdek Konular | Uygulama / Çıktı |
| :---: | :--- | :--- | :--- |
| **1–2** | Dijital Anlatı & Transmedya | Çok platformlu hikâye evreni, podcast/kısa video/interaktif yazı kurgusu | Transmedya dosya taslağı |
| **3–4** | Veri Gazeteciliği I | Kamusal açık veri kazıma, temizleme, anket/örnekleme tuzakları | Kamu ihale/bütçe veri temizliği |
| **5–6** | Veri Görselleştirme | Tufte veri-mürekkep oranı, yanıltıcı eksenlerden kaçınma, haritalama | Etkileşimli SVG/Datawrapper haberi |
| **7–8** | Sosyal Ağ Analizi (SNA) | Derece, arasındalık (*betweenness*), yankı odası modülerliği | Gephi/NetworkX etkileşim grafı |
| **9–10** | Öneri Algoritmaları & SEO | İşbirlikçi filtreleme, arama motoru mimarisi, dikkat metrikleri | İçerik keşif deneyi & SEO denetimi |
| **11–12** | OSINT & Doğrulama Laboratuvarı | Tersine görsel arama, uydu kronolojisi, bot/koordineli ağ tespiti | Çok kaynaklı olay doğrulama raporu |
| **13–14** | Medya Etiği & Hukuku | Kişisel veriler (KVKK/GDPR), telif, algoritmik şeffaflık | Haber odası AI kullanım politikası |

<!-- uaos:gorsel -->
![Podcast](../../../assets/lessons/podcast.webp)

> **🔎 Kavram Odağı · Podcast** — Podcasting, çoğunlukla dizi hâlindeki sayısal ses ve dijital medya ürünlerinin (radyo programları, videolar vs.) internet üzerinden -genellikle bildirim yoluyla- bilgisayar ve taşınabilir cihazlara (cep telefonu, akıllı telefon, tablet vs.) indirilebilecek şekilde yayınlanması. Bu şekilde indirilmiş dosyalara ise podcast denir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Podcast)
>
> *Görsel: Casey Fiesler from Atlanta · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Serial_Podcast.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Kuramsal Yapı: Ağ Kutuplaşması ve Hawkes Nokta Süreçleri

### 2.1 Yankı Odası ve Kutuplaşma Ölçümü (Modülerlik $Q$)
Bir tartışma ağında kullanıcıların iki ideolojik kümeye ($A$ ve $B$) ne ölçüde kapandığını ölçen Newman modülerliği:

$$Q = \frac{1}{2m} \sum_{i,j} \left[ A_{ij} - \frac{k_i k_j}{2m} \right] \delta(c_i, c_j)$$

$Q \to 1$ küme içi iletişimin yüksek, kümeler arası diyaloğun ise neredeyse sıfır olduğu yankı odası yapısını gösterir.

```mermaid
flowchart LR
    EVT["Ham Olay / Kamusal Veri"] --> VER["OSINT & İstatistiksel\nDoğrulama"]
    VER --> STORY["Anlatı Mimarisi\n(Metin + Veri Görseli + Ses)"]
    STORY --> DIST["Çok Kanallı Dağıtım\n(Web, Bülten, Sosyal Ağ)"]
    DIST --> TELE["Okur Etkileşim\nTelemetrisi & Geri Bildirim"]
```

---

## 3. İletişim Analitiği Laboratuvarı: Python ile Kutuplaşma ve Kaskad Simülasyonu

Aşağıdaki Python betiği; iki grup arasındaki retweet/alıntı kenar matrisinden **Ağ Ayrışma Endeksini (E-I Index)** hesaplayarak tartışmanın sağlıklı bir kamusal müzakere mi yoksa kapalı yankı odası mı olduğunu ölçer:

```python
# Krackhardt & Stern E-I Index: (External - Internal) / (External + Internal)
# -1: Tam kapalı yankı odası; +1: Tam karşı-grup diyaloğu
kullanicilar = {"u1": "A", "u2": "A", "u3": "A", "u4": "B", "u5": "B", "u6": "B"}
etkilesimler = [
    ("u1", "u2"), ("u2", "u3"), ("u1", "u3"), ("u3", "u1"),  # A içi
    ("u4", "u5"), ("u5", "u6"), ("u4", "u6"),                # B içi
    ("u2", "u4"),                                            # Gruplar arası köprü
]

ic_bag = sum(1 for s, t in etkilesimler if kullanicilar[s] == kullanicilar[t])
dis_bag = sum(1 for s, t in etkilesimler if kullanicilar[s] != kullanicilar[t])
ei_index = (dis_bag - ic_bag) / (dis_bag + ic_bag)

print(f"Grup içi etkileşim: {ic_bag}, Gruplar arası köprü: {dis_bag}")
print(f"E-I İndeksi: {ei_index:.3f} (Negatif değer yankı odası eğilimini gösterir)")
```

---

## 4. Kanonik Ders Kitapları

- **Alberto Cairo**, *The Truthful Art: Data, Charts, and Maps for Communication* (New Riders).
- **Matthew Salganik**, *Bit by Bit: Social Research in the Digital Age* (Princeton University Press).
- **Shoshana Zuboff**, *The Age of Surveillance Capitalism* — Platform ekonomisinin yapısal eleştirisi.

---

## 🧪 Çözümlü Hesap Laboratuvarı: A/B Testinde İki Oranın Karşılaştırılması

**Olay:** Bir haber sitesinde iki başlık rastgele atanan 5.000'er ziyaretçiye gösterilmiştir. A başlığı 200, B başlığı 250 tıklama almıştır. İki oran arasındaki farkın tesadüfle açıklanıp açıklanamayacağı, birleştirilmiş oranla kurulan z testiyle sınanır.

```python
# UAOS-ornek: ab-testi
from statistics import NormalDist
na, xa, nb, xb = 5000, 200, 5000, 250
pa, pb = xa / na, xb / nb
ortak = (xa + xb) / (na + nb)
z = (pb - pa) / (ortak * (1 - ortak) * (1 / na + 1 / nb)) ** 0.5
p = 2 * (1 - NormalDist().cdf(abs(z)))
print(f"A: %{pa * 100:.1f} | B: %{pb * 100:.1f} | z: {z:.2f} | p: {p:.3f}")
```

**Beklenen çıktı:** `A: %4.0 | B: %5.0 | z: 2.41 | p: 0.016`

### Sık yapılan hatalar

- Sonuca bakıp testi erken durdurmak: örneklem büyüklüğü baştan belirlenmezse yanlış pozitif olasılığı belirgin biçimde artar.
- Tıklamayı tek başarı ölçütü yapmak: tıklama tuzağı başlıklar tıklamayı artırıp okuma süresini ve güveni düşürebilir; ikincil ölçütler izlenir.

### Uygulama görevi

Fark için %95 güven aralığını hesaplayın. Bir puanlık farkı %80 güçle saptamak için grup başına gereken örneklem büyüklüğünü bulun ve test süresini günlük trafiğe göre planlayın.

### Bu bölümün kaynakları

- Kohavi, R., Tang, D. & Xu, Y., *Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing*.
- Field, A., *Discovering Statistics*.
