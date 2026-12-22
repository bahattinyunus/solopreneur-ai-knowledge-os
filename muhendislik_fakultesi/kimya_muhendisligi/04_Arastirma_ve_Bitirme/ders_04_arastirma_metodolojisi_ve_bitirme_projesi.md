[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🔬 Kimya Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi
### *Kimya Mühendisliği · Kademe 04 Ders ve Uygulama Modülü*

> *“Doğada hiçbir şey yoktan var olmaz, var olan da yok olmaz; yalnızca biçim değiştirir.” — **Antoine Lavoisier***

Bu modül, **Kimya Mühendisliği** alanında lisans bitirme projesi veya uygulamalı araştırma çalışması yürütecek öğrenciye soru formülasyonu, metodoloji seçimi, doğrulama, etik uyum ve tez savunması için uçtan uca bir yol haritası sunar.

---

## 1. Bitirme Araştırma Tasarımı ve Yöntemler

| Yöntem / Yaklaşım | Kapsam ve Uygulama Amacı |
| :--- | :--- |
| **Deneysel Karakterizasyon** | XRD, SEM/TEM, DSC/TGA, çekme ve sertlik testleri. |
| **Proses Simülasyonu ve Optimizasyon** | Termodinamik paket seçimiyle kütle-enerji ve duyarlılık analizi. |
| **İstatistiksel Deney Tasarımı** | Yanıt yüzeyi yöntemiyle (RSM) verim ve kalite optimizasyonu. |

---

## 2. Güncel Açık Problemler ve Bitirme Konu Havuzu

1. **Düşük enerjili karbon yakalama ve yeşil hidrojen katalizörlerinin geliştirilmesi**
2. **Geri dönüştürülebilir biyopolimerlerin mekanik ve bariyer özelliklerinin iyileştirilmesi**
3. **Yapay zeka destekli yüksek verimli malzeme keşfi (in-silico screening)**

---

## 3. 14 Haftalık Bitirme Projesi Takvimi

| Faz | Hafta | Ana Kilometre Taşı | Teslimat |
| :--- | :---: | :--- | :--- |
| **I. Keşif & Soru** | 1–3 | Literatür taraması, araştırma boşluğu ve hipotez tanımı | Öneri formu (Proposal) |
| **II. Tasarım & Etik** | 4–5 | Veri/örneklem/araç seçimi ve etik/güvenlik onayı | Yöntem bölümü taslağı |
| **III. Uygulama** | 6–10 | Deney, saha, simülasyon, analiz veya vaka yürütme | Ara rapor ve ham bulgular |
| **IV. Doğrulama** | 11–12 | Hata/duyarlılık analizi, sınırlılıklar ve karşılaştırma | Bulgular & tartışma bölümü |
| **V. Yazım & Savunma** | 13–14 | Redaksiyon, kaynakça denetimi ve jüri sunumu | Nihai tez/rapor & savunma |

---

## 4. Kalite, Tekrarlanabilirlik ve Savunma Kontrol Listesi

- [ ] **Açık Araştırma Sorusu:** Ölçülebilir, daraltılmış ve literatürdeki bir boşluğa bağlanmış soru.
- [ ] **Kanıt ve Veri Bütünlüğü:** Ham veriler, kaynaklar veya hesap adımları bağımsız doğrulamaya hazır.
- [ ] **Sınırlılıkların Bildirimi:** Çalışmanın geçerli olduğu sınırlar ve olası yanlılıklar şeffafça tartışıldı.
- [ ] **Etik ve Atıf Uyumu:** İntihal taraması, gizlilik/KVKK kontrolü ve tutarlı kaynakça biçimi tamamlandı.
- [ ] **Temiz Sunum:** 10–15 dakikalık akıcı savunma sunumu ve olası jüri sorularına yedek ekler hazır.

---

## 5. Temel Referanslar ve Yazım Araçları

- **W. D. Callister & D. G. Rethwisch** — *Materials Science and Engineering*: Malzeme biliminin temel ansiklopedisi.
- **R. B. Bird, W. E. Stewart, E. N. Lightfoot** — *Transport Phenomena*: Taşınım olayları klasiği.
- **H. Scott Fogler** — *Elements of Chemical Reaction Engineering*: Kinetik ve reaktör tasarımı.
- **Araçlar:** `Zotero`, `LaTeX / Markdown`, `Git`, `Python / R / Jamovi`

---

## 6. Faktöriyel Deney ve Kinetik Parametre Çıkarma

A sıcaklık (60/80 °C), B katalizör (%1/%3) olsun. Dönüşüm sonuçları (A−B−)=52, (A+B−)=68, (A−B+)=60, (A+B+)=88 yüzde puan.

A etkisi [(68+88)−(52+60)]/2=22; B etkisi 14; AB etkileşimi [(52+88)−(68+60)]/2=6. Katalizör etkisi düşük sıcaklıkta 8, yüksekte 20 puandır; tek değişkenli denemeler bu etkileşimi kaçırır. Tekrarlar olmadan anlamlılık kararı verilmez.

Arrhenius doğrusu ln k = ln A−Ea/(RT):

```python
import numpy as np
T=np.array([313.15,323.15,333.15,343.15])
k=np.array([0.011,0.021,0.038,0.066])
slope,intercept=np.polyfit(1/T,np.log(k),1)
print(round(-slope*8.314/1000,1)) # 53.3 kJ/mol
```

**Ölçek büyütme:** benzer geometrilerde alan/hacim∝1/D. Çap 20 kat büyürse birim hacim başına soğutma alanı 20 kat azalır. Laboratuvarda güvenli tepkime üretimde termal kaçak riski yaratabilir; ısı üretimi ve uzaklaştırılması birlikte incelenir.

**Görev:** veri aralığının dışına yapılan sıcaklık tahminini ayrı işaretleyin; kinetiğin değişmesi veya kütle transferi sınırının sonucu neden bozabileceğini tartışın.

**Kaynak:** Montgomery, *Design and Analysis of Experiments*; Zlokarnik, *Scale-up in Chemical Engineering*.
