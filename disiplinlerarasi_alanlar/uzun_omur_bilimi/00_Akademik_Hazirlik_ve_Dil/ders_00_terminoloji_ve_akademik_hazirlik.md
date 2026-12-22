[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🧬 Uzun Ömür Bilimi (Longevity) Terminolojisi ve Akademik Hazırlık Modülü
### *Uzun Ömür Bilimi (Longevity) · Kademe 00 Ders ve Uygulama Modülü*

> *“Yaşam, moleküler bilginin termodinamik ve evrimsel zaman içinde ustaca orkestrasyonudur.” — **Francis Crick***

Bu modül, **Uzun Ömür Bilimi (Longevity)** (Moleküler Bilimler, Eczacılık ve Biyoteknoloji) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Farmakokinetik (ADME)** | Pharmacokinetics | Emilim, dağılım, metabolizma ve atılım süreçlerinin nicel analizi. |
| **Farmakodinamik** | Pharmacodynamics | İlacın hedef reseptör üzerindeki etki ve doz-yanıt mekanizması. |
| **Terapötik İndeks** | Therapeutic Index | Toksik doz ile etkin doz arasındaki güvenlik oranı ($LD_{50}/ED_{50}$). |
| **CRISPR-Cas9** | Gene Editing | Hedefli genom düzenleme sağlayan RNA güdümlü endonükleaz sistemi. |
| **qPCR / RT-PCR** | Quantitative PCR | Nükleik asit miktarını gerçek zamanlı amplifikasyonla ölçen yöntem. |
| **NGS** | Next-Generation Sequencing | Yüksek verimli DNA/RNA dizileme ve varyant keşif platformu. |
| **Protein Katlanması** | Protein Folding | Amino asit dizisinden üç boyutlu işlevsel konformasyonun oluşumu. |
| **Biyoyararlanım** | Bioavailability | Etken maddenin sistemik dolaşıma geçen aktif yüzdesi. |
| **Stabilite & Formülasyon** | Formulation | Etken maddenin raf ömrü ve biyoyararlanımını koruyan taşıyıcı tasarım. |
| **Biyogüvenlik (BSL)** | Biosafety Level | Biyolojik ajanların risk grubuna göre laboratuvar yalıtım standardı. |
| **Biyobelirteç** | Biomarker | Hastalık varlığı, seyri veya tedavi yanıtını yansıtan ölçülebilir gösterge. |
| **GLP / GMP** | Quality Standards | İyi laboratuvar ve iyi üretim uygulamaları düzenlemeleri. |

<!-- uaos:gorsel -->
![Hayatın uzatılması](../../../assets/lessons/life_extension.webp)

> **🔎 Kavram Odağı · Hayatın uzatılması** — Hayatın uzatılması bilimi, ayrıca yaşlanma karşıtı tıp, süresiz hayat uzatması, deneysel yaşlılık bilimi ve biyomedikal gerontoloji, hem azami hem de ortalama ömrü uzatmak için yaşlanma surecini yavaşlatma veya tersine çevirme çalışmasıdır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Hayat%C4%B1n_uzat%C4%B1lmas%C4%B1)
>
> *Görsel: LBM1948 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Manhattan,_N.Y.C._1997_51.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Gen ve Protein Notasyonu:** İnsan genleri *İTALİK BÜYÜK* (*BRCA1*), proteinleri düz büyük (BRCA1) yazılır.
- **Birim ve Konsantrasyon:** Çözelti ve doz hesaplarında molarite (M, mM, µM, nM) ve mg/kg kullanılır.
- **Sekans ve Veri Paylaşımı:** Dizileme verileri GenBank/NCBI/EBI accession numaralarıyla izlenebilir tutulur.
- **Kılavuz Uyumu:** İlaç geliştirme ve analizlerde ICH, EMA, FDA ve TİTCK kılavuzları esas alınır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Uzun Ömür Bilimi (Longevity)* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Genel Kimya ve Biyoloji:** Asit-baz dengesi, organik fonksiyonel gruplar ve hücre yapısı.
- [ ] **Laboratuvar Disiplini:** Steril çalışma, çözelti hazırlama ve laboratuvar defteri tutma.
- [ ] **Temel İstatistik:** Standart sapma, ANOVA ve regresyon doğrulaması.
- [ ] **Temel Betik Yazımı:** Veri işleme ve grafikleme için Python veya R.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Biyoinformatik:** `Biopython`, `Bioconductor (R)`, `BLAST`, `Scanpy`, `Nextflow`
- **Yapısal & Kimya:** `PyMOL`, `ChimeraX`, `RDKit`, `AutoDock Vina`, `AlphaFold DB`
- **Laboratuvar & İstatistik:** `GraphPad/R`, `ImageJ`, `Zotero`, `Benchling`
