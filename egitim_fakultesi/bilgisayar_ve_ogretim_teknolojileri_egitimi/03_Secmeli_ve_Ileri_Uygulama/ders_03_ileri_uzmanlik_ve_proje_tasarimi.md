[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Uyarlamalı Öğrenme Sistemleri, AI Pedagojik Ajanlar ve Capstone Tasarımı

### *Bilgisayar ve Öğretim Teknolojileri Eğitimi · Kademe 03 Ders ve Uygulama Modülü*

> *“Yapay zekâ destekli bir öğrenme ortamının gerçek sınavı, öğrenciye cevabı ne kadar hızlı verdiği değil; öğrencinin kendi cevabını bulmasını sağlayan Sokratik soruyu ne zaman sorduğudur.”* — **Akıllı Öğretim Sistemleri İlkesi**

---

## 1. İleri Uzmanlaşma Odakları

| Uzmanlaşma Alanı | Problem Uzayı | Teknoloji Yığını | Beklenen Çıktı |
| :--- | :--- | :--- | :--- |
| **Akıllı Öğretim Sistemleri (ITS)** | Öğrenci hatasına göre adım adım Sokratik ipucu ve iskele (*scaffolding*) üretimi | `Python`, `BKT/IRT`, `LLM + RAG`, `FastAPI` | Kişiselleştirilmiş mikro-öğretmen ajanı |
| **Oyunlaştırılmış Sanal Laboratuvar** | Fizik, kimya veya ağ topolojisi için etkileşimli Web simülasyonu | `HTML5 Canvas`, `Three.js`, `PhET` stili | Tarayıcı tabanlı deneysel simülasyon |
| **Eğitim Veri Madenciliği (EDM)** | LMS loglarından erken dönem bırakma (*dropout*) risk tahmini | `pandas`, `scikit-learn`, `SHAP` | Açıklanabilir erken uyarı panosu |
| **Erişilebilir Mobil Öğrenme** | Düşük bant genişliğinde çalışan, ekran okuyucu uyumlu çevrimdışı PWA | `PWA`, `IndexedDB`, `WCAG 2.2 AA` | Çevrimdışı erişilebilir öğrenme modülü |

<!-- uaos:gorsel -->
![Bilgisayar laboratuvarı](../../../assets/lessons/computer_lab.webp)

> **🔎 Kavram Odağı · Bilgisayar laboratuvarı** — Bilgisayar laboratuvarı, kütüphaneler, okullar, hükümet binaları, fen laboratuvarları, toplum merkezleri gibi kamuya açık alanlarda yer alan bir odanın internete bağlı bilgisayarlarla dekore edilerek, kişilerin bilgisayar üzerinden çalışma ve işlem yapmalarını sağlayan odalardır. Bu odalar İnternet kafelerden farklıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Bilgisayar_laboratuvar%C4%B1)
>
> *Görsel: PurchY0 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Contemporary_Computer_Lab.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Açık Kaynak Eğitim Teknolojisi Araç Yığını

- **LMS & İçerik:** `Moodle`, `Canvas LMS`, `H5P`, `Adapt Learning`, `JupyterHub / nbgrader`
- **Standartlar & Telemetri:** `xAPI (Tin Can)`, `Learning Locker (LRS)`, `LTI 1.3`
- **Ölçme & Analitik:** `Python (pyBKT, girth)`, `R (mirt, ltm)`, `SHAP`

---

## 3. Bitirme Projesi: Uyarlamalı Ölçme (CAT) ve xAPI Öğrenme Analitiği Platformu

Öğrenci; belirli bir STEM veya dil alanında, soruları öğrenci düzeyine ($\theta$) göre dinamik seçen, etkileşimleri `xAPI` formatında kaydeden ve öğretmen/öğrenciye görsel yetkinlik haritası sunan bir platform geliştirir:

```mermaid
flowchart LR
    UI["Erişilebilir Web Arayüzü\n(WCAG 2.2 AA)"] --> CAT["Uyarlamalı Seçim Motoru\n(2PL IRT / Maks. Bilgi)"]
    CAT --> FB["Sokratik Geri Bildirim &\nHata Tanı Modülü"]
    UI --> LRS["xAPI Etkinlik Günlüğü\n(JSON Statements)"]
    LRS --> DASH["Öğrenme Analitiği Panosu\n(Ustalık Haritası & Risk)"]
```

### Değerlendirme Rubriği
1. **Psikometrik Doğruluk:** Seçim algoritması simüle edilmiş 100 sanal öğrencide $\theta$ kestirim hatasını (`RMSE < 0.35`) yakalamalıdır.
2. **Erişilebilirlik (WCAG 2.2):** Klavye ile tam gezilebilirlik, WCAG AA kontrast ($\ge 4.5:1$) ve semantik ARIA etiketleri.
3. **Pedagojik Geçerlilik:** İçerik uzmanından alınmış hedefler–kazanımlar–ölçme uyum tablosu.
