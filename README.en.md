<div align="center">

![UAOS Banner](assets/uaos_hero_banner.png)

# 🌌 UNIVERSITY COURSES (UC)
### *Universal Academic Operating System & Solopreneur Knowledge Architecture* 🌐🧬🏗️

🇬🇧 **English** · [🇹🇷 Türkçe (Ana Sürüm)](./readme.md) · [🚀 Live Site](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/) · [Fallback](./docs/index.html)

[![Live Portal](https://img.shields.io/badge/LIVE_SITE-UAOS-12b8c4?style=for-the-badge&logo=githubpages&logoColor=white)](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/)
[![Integrity and Tests](https://github.com/bahattinyunus/solopreneur-ai-knowledge-os/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/bahattinyunus/solopreneur-ai-knowledge-os/actions/workflows/validate.yml)
[![Version](https://img.shields.io/badge/CORE-v5.5--POLYMATH-00A9E0?style=for-the-badge&logo=target)](./)
[![Architect](https://img.shields.io/badge/ARCHITECT-Bahattin_Yunus_%C3%87etin-D4AF37?style=for-the-badge&logo=codeforces&logoColor=white)](https://github.com/bahattinyunus)
[![Repository](https://img.shields.io/badge/REPO-solopreneur--ai--knowledge--os-black?style=for-the-badge&logo=github)](https://github.com/bahattinyunus/solopreneur-ai-knowledge-os)
[![Scope](https://img.shields.io/badge/SCOPE-374_Disciplines-18453B?style=for-the-badge&logo=rocket)](./SUMMARY.md)
[![Modules](https://img.shields.io/badge/TIERS-2618_Tiers-6f42c1?style=for-the-badge&logo=diagram)](./SUMMARY.md)
[![Course Modules](https://img.shields.io/badge/COURSE_MODULES-2558_Modules-0e7490?style=for-the-badge&logo=bookstack&logoColor=white)](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/)
[![Monographs](https://img.shields.io/badge/MONOGRAPHS-60_Research_Papers-ff69b4?style=for-the-badge&logo=googlescholar&logoColor=white)](./assets/curriculum_index.json)
[![License](https://img.shields.io/badge/LICENSE-MIT-2ea44f?style=for-the-badge&logo=open-source-initiative&logoColor=white)](./LICENSE)

<br/>

| 🏛️ Faculty Containers | 📚 Academic Disciplines | ⚙️ Modular Tiers | 📘 Course Modules | 🔬 Research Monographs |
| :---: | :---: | :---: | :---: | :---: |
| **`21` Containers** | **`374` Disciplines** | **`2618` Tiers (`00-06`)** | **`2558` Modules (`21/21`)** | **`60` Master Monographs** |

</div>

---

## ✨ Latest Improvements & Quickstart

The repository is both a readable knowledge base and a working learning website. The latest development round connects its content, practice, and quality tooling:

| Improvement | What you get |
| :--- | :--- |
| **🧭 Guided learning routes** | [Six interdisciplinary routes](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/rotalar/) with ordered department stops and a synthesis project for each route. |
| **✅ Explained self-assessments** | Four-question knowledge checks in the `02` tier of computer, electrical/electronics, and industrial engineering. Answers include explanations; results stay temporary and no certificate is issued. |
| **🧪 Worked examples and workshops** | Twelve `00–03` lessons across the same three engineering departments now connect theory to step-by-step calculations, design decisions, and practice. |
| **🛡️ Quality automation** | [`audit_content.py`](./scripts/audit_content.py) checks lesson structure and reports editorial suggestions. Repository tests, web tests, and generated-document checks run in GitHub Actions. |

**Read without installing anything:** open the [live site](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/), choose a [faculty](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/fakulteler/), or start with a [learning route](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/rotalar/).

For local development, Python 3.11+ and Bun are sufficient for the core tools and website:

```bash
git clone https://github.com/bahattinyunus/solopreneur-ai-knowledge-os.git
cd solopreneur-ai-knowledge-os

# Scientific example test dependency, repository integrity, and content audit
python -m pip install numpy==2.2.6
python -m unittest discover -s tests -v
python scripts/audit_content.py --strict --department bilgisayar_muhendisligi

# Website development server
cd web
bun install
bun run dev

# Run website tests from web/ in another terminal
bun run test --maxWorkers=2
```

Regenerate all indexes and both READMEs with `python scripts/manage_repo.py --build-all` from the repository root. See [`CONTRIBUTING.md`](./CONTRIBUTING.md) and [`scripts/README.md`](./scripts/README.md) before editing generated content.

---

## 📜 Manifesto & Architecture Overview

**University Courses (UC)** is not a passive folder of lecture notes. It is an open-source **Universal Academic Operating System (UAOS)** and **Solopreneur Knowledge Architecture** designed for independent researchers, engineers, and modern polymaths.

Conventional higher education locks learners into narrow vertical silos. UAOS unifies the polymathic spirit of the Classical & Islamic Golden Age, the synthesis of the Renaissance, and modern computational rigor behind a single deterministic directory protocol.

> [!IMPORTANT]
> **Why an Academic Operating System?**  
> Every one of the **374 academic disciplines** across all **21 faculty containers** implements the exact same **7-Tier Standardized Protocol (`00–06`)**. A software engineer can cross into bioinformatics or AI law, and a physician can transition into machine learning or systems engineering, with zero structural friction.

### ⚙️ The Standardized 7-Tier Protocol (`00–06`)

| Tier | Standard Prefix | Curriculum Role |
| :---: | :--- | :--- |
| **`00`** | `00_Akademik_Hazirlik_ve_Dil` | Academic terminology, foundational prerequisites, and bilingual scientific literacy |
| **`01`** | `01_Temel_Bilimler_*` | Core mathematical, physical, philosophical, and methodological axioms |
| **`02`** | `02_Alan_Dersleri*` | Domain-specific core courses, laboratory work, and engineering practice |
| **`03`** | `03_Secmeli_ve_Ileri_Uygulama` | Niche electives, frontier toolchains, and applied system design |
| **`04`** | `04_Arastirma_ve_Bitirme` | Capstone projects and deep research monographs (`arastirma_*.md`) |
| **`05`** | `05_Lisansustu_ve_Akademik_Kariyer` | Graduate research tracks, peer-review preparation, and scholarly synthesis |
| **`06`** | `06_Sertifikasyon_ve_Endustriyel_Standartlar` | Global industry certifications, regulatory standards, and production readiness |

### 🧠 Key Architectural Pillars

* **Zero-Dependency Core Python CLI:** Indexing, generation, search, and content-audit tools in [`scripts/`](./scripts/) use the Python standard library. The scientific example tests additionally use NumPy, installed by the quickstart and CI workflow.
* **Obsidian & PKM Ready:** 100% plain-text Markdown (`.md`) with relative links, LaTeX math, and Mermaid architecture diagrams, ready to be opened directly as an **Obsidian Vault** for Graph View exploration and Zettelkasten synthesis.
* **Automated Integrity & CI/CD:** Every container, department, tier, relative link, monograph threshold, and generated artifact is continuously verified by [`scripts/final_sanity_check.py`](./scripts/final_sanity_check.py) and [`tests/test_integrity.py`](./tests/test_integrity.py).

---

## 🌐 Live Site & CLI Quickstart

<div align="center">
  <a href="https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/">
    <img src="assets/uaos_portal_hero_v7.png" alt="UAOS v5.5 Live Site" width="100%" />
  </a>
  <sub><i>Live on GitHub Pages: ready lesson pages, instant search, KaTeX math and Mermaid diagrams.</i></sub>
</div>

Explore all **21 containers**, **374 disciplines**, **2618 tiers**, **2558 course modules**, and **60 research monographs** online or directly from your terminal:

* **Live Site:** [https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/), mirrored at [https://bahattinyunus.github.io/university-courses/](https://bahattinyunus.github.io/university-courses/). Browse [Faculties](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/fakulteler/), [Monographs](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/monograflar/), [Pantheon](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/panteon/) and [Methodology](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/metodoloji/).
* **Web App (`web/`):** TanStack Start + React; rebuilt by [deploy-pages.yml](./.github/workflows/deploy-pages.yml) on every push to `main`. Lessons come from the repository Markdown. `Ctrl K` searches lesson titles; progress is kept on the visitor's device. See [web/README.md](./web/README.md) and the [fallback entry](./docs/index.html).
* **Guided Learning Routes:** [Six interdisciplinary routes](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/rotalar/) link department stops with synthesis projects. Core lessons in computer, electrical/electronics and industrial engineering include four-question self-assessments with explanations; scores are temporary and do not grant certificates.
* **Master Navigation Index:** Browse [`SUMMARY.md`](./SUMMARY.md) or query [`assets/curriculum_index.json`](./assets/curriculum_index.json).
* **Full Turkish Encyclopedia:** Read the primary Turkish edition at [`readme.md`](./readme.md).

```bash
# Regenerate hubs, curriculum index, SUMMARY.md, Knowledge Explorer, both READMEs, and verify integrity
python scripts/manage_repo.py --build-all

# Launch the interactive zero-dependency CLI curriculum & monograph navigator
python scripts/search_curriculum.py --interactive

# List all 7/7 full-tier flagship portals and search course modules
python scripts/search_curriculum.py --flagships
python scripts/search_curriculum.py --modules --tier 02

# Run the complete repository integrity test suite
python -m unittest discover -s tests -v
```

---

## 🏛️ 21 Faculty Containers Overview

Each container below links to its dedicated faculty hub (`<container>/README.md`) with curated scholar quotes, department tables, and localized research monographs:

| # | Faculty Container | Focus & Scope | Disciplines | Course Modules | Monographs |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **01** | [⚔️ Defense Industry, Military Doctrine & Strategy](./askeri_bilimler_ve_savunma_teknolojileri/README.md) | War doctrine, electronic warfare, cyber defense, intelligence analysis, and strategic command & control | **6** | **41** | **1** |
| **02** | [📚 Philology, Linguistics & World Literature](./edebiyat_ve_diller/README.md) | World languages, comparative literature, classical philology, translation studies, and linguistic analysis | **17** | **117** | **2** |
| **03** | [👁️ Epistemic Vision & Philosophy of Knowledge](./epistemik/README.md) | Knowledge ontology, philosophical inquiry, mind architecture, and Personal Knowledge Management (PKM) | **3** | **20** | **1** |
| **04** | [📂 General Methodology, Archive & Shared Foundations](./genel/README.md) | Disaster management, international academic exchange, and professional transition methodology | **3** | **20** | **1** |
| **05** | [🖼️ Fine Arts, Aesthetics & Visual Culture](./guzel_sanatlar/README.md) | Philosophy of aesthetics, visual arts, traditional crafts, photography, and digital performing arts | **8** | **54** | **2** |
| **06** | [⚖️ Justice, Legal Theory & Regulatory Architecture](./hukuk_bilimi/README.md) | Constitutional, public, and private law, maritime law, AI regulation, and algorithmic liability | **2** | **13** | **1** |
| **07** | [📚 Theology, History of Religions & Comparative Philosophy](./ilahiyat_ve_din/README.md) | Comparative religion, kalam, philosophical theology, and classical wisdom traditions | **1** | **6** | **1** |
| **08** | [📡 Communication, Media Ecology & Digital Narrative](./iletisim/README.md) | Media ecology, journalism, digital storytelling, public relations, and audiovisual broadcasting | **4** | **27** | **1** |
| **09** | [🚀 Career, Portfolio, Standards & Certifications](./kariyer_ve_sertifikasyonlar/README.md) | Cloud architecture (AWS/Azure/GCP), cybersecurity, finance (CFA), project management (PMP), and language credentials | **12** | **82** | **2** |
| **10** | [🛠️ Engineering & Advanced Technology Sciences](./meta_muhendislik/README.md) | Computer science, AI, aerospace, nuclear, biomedical, mechatronics, and frontier engineering disciplines | **64** | **434** | **14** |
| **11** | [🧠 Meta-Mind, Autonomous Will & Cognitive Discipline](./meta_yetkinlikler_ve_gelisim/README.md) | Stoicism, Monk Mode discipline, accelerated learning, financial literacy, and strategic negotiation | **8** | **54** | **2** |
| **12** | [🏛️ Architecture, Design & Spatial Urbanism](./mimarlik_ve_tasarim/README.md) | Spatial design, urban planning, industrial design, visual communication, and computational architecture | **15** | **103** | **2** |
| **13** | [🎓 Faculty of Education, Pedagogy & Didactics](./ogretmenlik/README.md) | Pedagogy, educational technology, didactics, special education, and psychological counseling | **16** | **110** | **2** |
| **14** | [📋 Vocational College & Applied Technical Disciplines](./on_lisans_programlari/README.md) | Applied technical specialization, clinical technology, industrial production, and field engineering skills | **72** | **502** | **2** |
| **15** | [🔬 Special Research, Fusion & Frontier Disciplines](./ozel_arastirma_alanlari/README.md) | Quantum engineering, BCI, longevity, Web3/zk-SNARKs, fintech AI, space mining, and climate tech | **39** | **265** | **8** |
| **16** | [🩺 Health Sciences, Clinical Medicine & Life Sciences](./saglik/README.md) | Clinical medicine, pharmacy, molecular genetics, biomedical safety, rehabilitation, and precision medicine | **30** | **207** | **3** |
| **17** | [⚖️ Social, Human, Administrative & Behavioral Sciences](./sosyal_ve_beseri_bilimler/README.md) | Economics, psychology, sociology, history, philosophy, international relations, and MIS | **39** | **268** | **5** |
| **18** | [🏅 Sports Sciences, Kinetics & Physical Performance](./spor_bilimleri/README.md) | Kinetic performance, training science, biomechanics, recreation, and sports management | **8** | **54** | **2** |
| **19** | [🌱 Agriculture, Agronomy, Biosystems & Natural Sciences](./tarim_ve_ziraat_bilimleri/README.md) | Soil science, plant protection, biological breeding, animal science, and sustainable agro-ecosystems | **8** | **54** | **2** |
| **20** | [🧪 Fundamental Natural Sciences (Physics, Chemistry, Mathematics)](./temel_bilimler/README.md) | Mathematics, theoretical physics, quantum chemistry, structural biology, astronomy, and statistics | **12** | **79** | **5** |
| **21** | [🏨 Tourism, Hospitality & Culinary Arts](./turizm_ve_gastronomi/README.md) | Culinary science, coffee engineering, hospitality management, and international tourism strategy | **7** | **48** | **1** |

---

## 🔬 60 Master Research Monographs

Every one of the **60 research monographs** (`arastirma_*.md`) covers frontier mathematical, algorithmic, and theoretical foundations with LaTeX equations, Mermaid architecture diagrams, canonical bibliographies, and reference implementations:

| No | Research Monograph | Discipline & Container | Focus & Key Models |
| :---: | :--- | :--- | :--- |
| **01** | [Elektronik Harp (EW), Bilişsel Radar Karıştırıcılar ve Sayısal RF Bellek (DRFM) Mimarisi](./askeri_bilimler_ve_savunma_teknolojileri/siber_savunma_ve_elektronik_harp/04_Arastirma_ve_Bitirme/arastirma_elektronik_harp_ve_bilissel_radar_karistiricilar.md) | Siber Savunma ve Elektronik Harp (⚔️ Defense) | DRFM, Sayısal RF Bellek, Bilişsel Jamming, ESM/ECM |
| **02** | [Çivi Yazısı Epigrafisi, 3B Kil Tablet Taraması ve Derin Öğrenme ile Deşifrasyon](./edebiyat_ve_diller/sumeroloji/04_Arastirma_ve_Bitirme/arastirma_civi_yazisi_epigrafisi_ve_derin_ogrenme_ile_desifrasyon.md) | Sümeroloji (📚 Philology & Languages) | Çivi Yazısı Epigrafisi, Nöral İşaret Tanıma, Bayesçi Dizi Hizalama, Çizge Tabanlı Kırık Tamamlama |
| **03** | [Hesaplamalı Türkoloji, Artzamanlı Derlem Dilbilimi ve Stilometrik Yazarlık Analizi](./edebiyat_ve_diller/turk_dili_ve_edebiyati/04_Arastirma_ve_Bitirme/arastirma_hesaplamali_turkoloji_ve_stilometrik_analiz.md) | Türk Dili ve Edebiyatı (📚 Philology & Languages) | Hesaplamalı Türkoloji, Burrows Delta Stilometrisi, Jensen-Shannon Iraksaması, Morfolojik Ağırlıklı N-Gram Modelleri |
| **04** | [Polimatik Bilişsel Mimari, İkinci Beyin (PKM) ve Yüksek Kaldıraçlı Zihin Sistemleri](./epistemik/zihin_mimarisi/04_Arastirma_ve_Bitirme/arastirma_polimatik_bilissel_mimari_ve_ikinci_beyin.md) | Zihin Mimarisi (👁️ Epistemic) | PKM, Zettelkasten, Bilişsel Sentez, Solopreneur Kaldıraç |
| **05** | [Erken Uyarı Sistemleri ve Stokastik Afet Lojistiği Optimizasyonu](./genel/afet_yonetimi_ve_acil_durum_teknolojileri/04_Arastirma_ve_Bitirme/arastirma_erken_uyari_sistemleri_ve_afet_lojistigi_optimizasyonu.md) | Afet Yönetimi ve Acil Durum Teknolojileri (📂 General) | Deprem Erken Uyarı (EEW), İki Aşamalı Stokastik Programlama, İnsani Yardım Rotalama (VRP), CVaR Adalet Kısıtları |
| **06** | [Üretken Sahne Sanatları, Gerçek Zamanlı Mekansal Etkileşim ve Dijital Tiyatro Mimarisi](./guzel_sanatlar/dijital_tiyatro/04_Arastirma_ve_Bitirme/arastirma_uretken_sahne_sanatlari_ve_mekansal_etkilesim_mimarisi.md) | Dijital Tiyatro (🖼️ Fine Arts) | Üretken Sahne Sanatları, Kinematik Durum Uzayı, Mekansal Ses (Ambisonics), Düşük Gecikmeli OSC/DMX Kontrolü |
| **07** | [Hesaplamalı Fotoğrafçılık, Işık Alanı Görüntüleme ve Nöral Işınım Alanları](./guzel_sanatlar/fotograf/04_Arastirma_ve_Bitirme/arastirma_hesaplamali_fotografcilik_ve_isik_alani_goruntuleme.md) | Fotoğraf (🖼️ Fine Arts) | Plenoptik Fonksiyon, Işık Alanı Sentezi, Nöral Işınım Alanları (NeRF), 3D Gaussian Splatting, Diferansiyellenebilir İşleme |
| **08** | [Yapay Zeka Hukuku, Algoritmik Sorumluluk ve Otonom Sistemlerin Hukuki Statüsü](./hukuk_bilimi/hukuk/04_Arastirma_ve_Bitirme/arastirma_yapay_zeka_hukuku_ve_algoritmik_sorumluluk.md) | Hukuk (⚖️ Law & Jurisprudence) | Otonom Ajan Sorumluluğu, AB AI Act, Kusursuz Sorumluluk |
| **09** | [İslam Felsefesi, Kelam Epistemolojisi ve Biçimsel Modal Mantık Modelleri](./ilahiyat_ve_din/ilahiyat/04_Arastirma_ve_Bitirme/arastirma_islam_felsefesi_kelam_epistemolojisi_ve_mantik_modelleri.md) | İlahiyat (📚 Theology) | Kelam Epistemolojisi, Zamansal-Kiplik Mantık, Bayesçi İstidlal, Müteahhirin Mantık Biçimselleştirmesi |
| **10** | [Algoritmik Kamusal Alan, Bilgi Kaskadları ve Dezenformasyon Dinamikleri](./iletisim/yeni_medya_ve_iletisim/04_Arastirma_ve_Bitirme/arastirma_algoritmik_kamusal_alan_bilgi_kaskadlari_ve_dezenformasyon.md) | Yeni Medya ve İletişim (📡 Communication) | Bilgi Kaskadları, Hawkes Nokta Süreçleri, SIR Salgın Ağları, Algoritmik Kutuplaşma |
| **11** | [Çok Bölgeli Bulut Mimarisi, Dağıtık Konsensüs ve Kaos Mühendisliği](./kariyer_ve_sertifikasyonlar/aws_certified_architect/04_Arastirma_ve_Bitirme/arastirma_cok_bolgeli_bulut_mimarisi_ve_kaos_muhendisligi.md) | AWS Certified Architect (🚀 Career & Certs) | Aktif-Aktif Çok Bölgeli Mimari, RPO/RTO Markov Modelleri, Quorum Tutarlılığı, Hücresel İzolasyon (Cell-Based), Kaos Mühendisliği |
| **12** | [Kantitatif Portföy Optimizasyonu, Faktör Modelleri ve Risk Ayrıştırması](./kariyer_ve_sertifikasyonlar/cfa_chartered_financial_analyst/04_Arastirma_ve_Bitirme/arastirma_kantitatif_portfoy_optimizasyonu_ve_faktor_modelleri.md) | CFA (Chartered Financial Analyst) (🚀 Career & Certs) | Black-Litterman Modeli, Fama-French Çoklu Faktör, Ledoit-Wolf Kovaryans Daraltma, Risk Eşitliği, RMT |
| **13** | [Dağıtık Sistemler, Konsensüs Protokolleri (Paxos, Raft, BFT) ve CAP Teoremi Mimarisi](./meta_muhendislik/bilgisayar_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_dagitik_sistemler_ve_konsensus_protokolleri.md) | Bilgisayar Mühendisliği (🛠️ Engineering) | Paxos, Raft, Byzantine Fault Tolerance (BFT), CAP Teoremi |
| **14** | [Organ-on-a-Chip Teknolojileri, Mikroakışkan Doku Mühendisliği ve Biyo-Uyumlu Nöral İmplantlar](./meta_muhendislik/biyomedikal_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_organ_on_a_chip_ve_biyo_hibrit_implantlar.md) | Biyomedikal Mühendisliği (🛠️ Engineering) | Mikroakışkan Stokes Akışı, TEER Empedansı, Nöral Arayüzler |
| **15** | [Silikon Fotonik Entegre Devreler, Kuantum Anahtar Dağıtımı (QKD) ve 6G Terahertz Haberleşme Mimarisi](./meta_muhendislik/elektrik_elektronik_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_silikon_fotonik_ve_kuantum_haberlesme_mimari.md) | Elektrik-Elektronik Mühendisliği (🛠️ Engineering) | Silikon Fotonik (SiPh), Mach–Zehnder Modülatörleri, Kuantum Anahtar Dağıtımı (BB84 / CV-QKD), 6G Terahertz (THz) Kanal Modellemesi ve Yeniden Yapılandırılabilir Akıllı Yüzeyler (RIS) |
| **16** | [Stokastik Programlama, Sağlam Optimizasyon ve Küresel Tedarik Zinciri Dayanıklılığı](./meta_muhendislik/endustri_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_stokastik_optimizasyon_ve_tedarik_zinciri_dayanikliligi.md) | Endüstri Mühendisliği (🛠️ Engineering) | İki Aşamalı Stokastik Programlama, Benders Ayrıştırması, Sağlam (Robust) ve Dağılımsal Sağlam Optimizasyon (DRO), Koşullu Riske Maruz Değer (CVaR) ve Tedarik Zinciri Dalgalanma Etkisi (Ripple Effect) |
| **17** | [Küçük Modüler Reaktörler (SMR), Katı Hal Bataryaları ve Şebeke Ölçekli Enerji Depolama Mimarisi](./meta_muhendislik/enerji_sistemleri_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_yeni_nesil_nukleer_smr_ve_sebeke_olcekli_enerji_depolama.md) | Enerji Sistemleri Mühendisliği (🛠️ Engineering) | IV. Nesil Küçük Modüler Reaktörler (SMR), Pasif Güvenlik ve Doğal Sirkülasyon, Katı Hal Lityum-Metal Bataryalar, Uzun Süreli Enerji Depolama (LDES) ve Yüksek Yenilenebilir Paylı Şebeke Ataleti |
| **18** | [Stokastik Kalkülüs, Heston Volatilite Modelleri ve Yüksek Frekanslı Piyasa Mikroyapısı](./meta_muhendislik/finans_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_stokastik_kalkulus_ve_algoritmik_piyasa_mikroyapisi.md) | Finans Mühendisliği (🛠️ Engineering) | Itô Kalkülüsü, Black–Scholes–Merton Kısmi Diferansiyel Denklemi, Heston Stokastik Volatilite Modeli, Almgren–Chriss Optimal İcra ve Limit Emir Defteri (LOB) Mikroyapısı |
| **19** | [Hipersonik İtki Sistemleri, Scramjet Termodinamiği ve Yörünge Mekaniği](./meta_muhendislik/havacilik_ve_uzay_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_hipersonik_itki_ve_orbital_mekanik.md) | Havacılık ve Uzay Mühendisliği (🛠️ Engineering) | Scramjet Termodinamiği, Rayleigh Akışı, Hohmann Transferi |
| **20** | [Otonom Sürü Robotiği, Dağıtık Konsensüs ve Gerçek Zamanlı SLAM Navigasyonu](./meta_muhendislik/kontrol_ve_otomasyon_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_otonom_suru_robotigi_ve_slam_navigasyonu.md) | Kontrol ve Otomasyon Mühendisliği (🛠️ Engineering) | Graf Laplasyen Konsensüsü, SE(3) Faktör Grafları, LiDAR SLAM |
| **21** | [Hesaplamalı Akışkanlar Dinamiği (CFD), Türbülans Modelleri ve Eklemeli İmalatta Topoloji Optimizasyonu](./meta_muhendislik/makine_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_hesaplamali_akiskanlar_dinamigi_ve_topoloji_optimizasyonu.md) | Makine Mühendisliği (🛠️ Engineering) | Navier–Stokes Denklemleri, RANS / LES / DNS Türbülans Modellemesi, Sonlu Hacimler Yöntemi (FVM), SIMP Topoloji Optimizasyonu ve Metal Eklemeli İmalat (LPBF) |
| **22** | [İnsansı Robotik, Bütünsel Vücut Kontrolü (WBC) ve Sıfır Moment Noktası (ZMP) Dinamiği](./meta_muhendislik/mekatronik_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_insansi_robotik_ve_dinamik_denge_kontrolu.md) | Mekatronik Mühendisliği (🛠️ Engineering) | ZMP, Lineer Ters Sarkaç (LIPM), DCM Yakalama, WBC |
| **23** | [Manyetik Sınırlamalı Nükleer Füzyon, Tokamak & Stellarator Plazma Dinamiği ve Lawson Kriteri](./meta_muhendislik/nukleer_enerji_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_manyetik_sinirlamali_fuzyon_ve_tokamak_termodinamigi.md) | Nükleer Enerji Mühendisliği (🛠️ Engineering) | Grad-Shafranov Plazma Dengesi, Lawson Kriteri, HTS/REBCO |
| **24** | [Post-Kuantum Kriptografi (PQC), Sıfır Güven Mimarisi (Zero Trust) ve Çekirdek Güvenliği (eBPF)](./meta_muhendislik/siber_guvenlik_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_post_kuantum_kriptografi_ve_sifir_guven.md) | Siber Güvenlik Mühendisliği (🛠️ Engineering) | ML-KEM/Kyber Kafes Kriptosu, eBPF Çekirdek Koruması |
| **25** | [Modern Büyük Dil Modelleri (LLM), Akıl Yürütme Mimarileri ve Otonom Ajan Sistemleri](./meta_muhendislik/yapay_zeka_ve_veri_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_modern_llm_mimarileri_ve_akil_yurutme.md) | Yapay Zeka ve Veri Mühendisliği (🛠️ Engineering) | RoPE, FlashAttention-3, Mixture-of-Experts, Test-Time Compute |
| **26** | [Formal Doğrulama (Formal Verification), TLA+, Model Checking ve Görev-Kritik Dağıtık Yazılım Güvenilirliği](./meta_muhendislik/yazilim_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_formal_dogrulama_ve_guvenilir_sistem_mimarisi.md) | Yazılım Mühendisliği (🛠️ Engineering) | TLA+, LTL/CTL Model Checking, Hoare Mantığı, seL4 Mikroçekirdek |
| **27** | [Aralıklı Tekrar Algoritmaları, FSRS ve İnsan Belleği Dinamiği](./meta_yetkinlikler_ve_gelisim/hizli_ogrenme_teknikleri/04_Arastirma_ve_Bitirme/arastirma_aralikli_tekrar_algoritmalari_fsrs_ve_bellek_dinamigi.md) | Hızlı Öğrenme Teknikleri (🧠 Meta-Mind) | FSRS-5, DSR Bellek Modeli, Güç Yasası Unutma Eğrisi, Stokastik Optimal Kontrol, Bilişsel Çizelgeleme |
| **28** | [Stoik Bilişsel Mimari, Otonom Düzenleme ve Stres Altında Karar Alma](./meta_yetkinlikler_ve_gelisim/stoisizm_ve_mental_dayaniklilik/04_Arastirma_ve_Bitirme/arastirma_stoik_bilissel_mimari_ve_stres_altinda_karar_alma.md) | Stoisizm ve Mental Dayanıklılık (🧠 Meta-Mind) | Kontrol Dikotomisi (Prohairesis), Sınırlı Rasyonellik MDP, CVaR Risk Yönetimi, Kalp Hızı Değişkenliği (HRV) Biyo-Geribildirimi |
| **29** | [Hesaplamalı Tasarım (Computational Design), Topolojik Optimizasyon ve Biyomimetik Mimarlık](./mimarlik_ve_tasarim/mimarlik/04_Arastirma_ve_Bitirme/arastirma_hesaplamali_tasarim_ve_biyomimetik_mimari.md) | Mimarlık (🏛️ Architecture & Design) | Topolojik Optimizasyon (SIMP), Parametrik Voronoi Ağları |
| **30** | [İklim Dirençli Akıllı Kentler, Kentsel Isı Adası Dinamikleri ve 15 Dakikalık Şehir Morfolojisi](./mimarlik_ve_tasarim/sehir_ve_bolge_planlama/04_Arastirma_ve_Bitirme/arastirma_iklim_direncli_akilli_kentler_ve_kentsel_morfoloji.md) | Şehir ve Bölge Planlama (🏛️ Architecture & Design) | Kentsel Isı Adası (UHI) Enerji Dengesi, Sünger Şehir (Sponge City) Hidrolojisi, 15 Dakikalık Şehir Erişilebilirlik Metrikleri, Mekan Dizimi (Space Syntax) ve Kentsel Ölçekleme Yasaları |
| **31** | [Uyarlanabilir Öğrenme Sistemleri, Bilgi İzleme ve Bilişsel Tanı Modelleri](./ogretmenlik/bilgisayar_ve_ogretim_teknolojileri_egitimi/04_Arastirma_ve_Bitirme/arastirma_uyarlanabilir_ogrenme_sistemleri_ve_bilgi_izleme_modelleri.md) | Bilgisayar ve Öğretim Teknolojileri Eğitimi (🎓 Education) | Bayesyen Bilgi İzleme (BKT), Derin Bilgi İzleme (DKT), Madde Tepki Kuramı (IRT), Bilgisayarlı Uyarlamalı Test (CAT) |
| **32** | [Nöroçeşitlilik, Yardımcı Teknolojiler ve Evrensel Öğrenme Tasarımı (UDL)](./ogretmenlik/ozel_egitim_ogretmenligi/04_Arastirma_ve_Bitirme/arastirma_norocesitlilik_yardimci_teknolojiler_ve_evrensel_ogrenme_tasarimi.md) | Özel Eğitim Öğretmenliği (🎓 Education) | Evrensel Öğrenme Tasarımı (UDL), Çok Modlu AAC Çözümleme, Uyarlamalı Fitts Yasası, Bilişsel Yük Optimizasyonu |
| **33** | [Yüksek Verimli Sistem Programlama, Bellek Güvenliği ve Donanım Uyumlu Mimariler](./on_lisans_programlari/bilgisayar_programciligi/04_Arastirma_ve_Bitirme/arastirma_yuksek_verimli_sistem_programlama_ve_bellek_guvenligi.md) | Bilgisayar Programcılığı (📋 Associate Programs) | Afin Sahiplik (Ownership), Ömür Analizi, Kilitsiz (Lock-Free) Yapılar, Önbellek Hizalaması, io_uring |
| **34** | [Endüstriyel PLC Gerçek Zamanlı Kontrol, Deterministik Ağlar ve Kestirimci Bakım](./on_lisans_programlari/mekatronik_onlisans/04_Arastirma_ve_Bitirme/arastirma_endustriyel_plc_gercek_zamanli_kontrol_ve_kestirimci_bakim.md) | Mekatronik Ön Lisans (📋 Associate Programs) | Ayrık Zamanlı PID, Tarama Çevrimi Jitter Analizi, EtherCAT/PROFINET IRT, FFT Titreşim Analizi, Weibull RUL |
| **35** | [Beyin-Bilgisayar Arayüzleri (BCI): Nöral Kod Çözümleme, Elektrofizyoloji ve Nöromorfik Sinyal İşleme](./ozel_arastirma_alanlari/bci/04_Arastirma_ve_Bitirme/arastirma_bci_sinyal_isleme_ve_noroteknoloji.md) | Beyin-Bilgisayar Arayüzleri (BCI) (🔬 Frontier Research) | EEG Spektral Analizi, CSP Filtreleme, Nöromorfik Sinyal İşleme |
| **36** | [Hücresel Yaşlanma Biyolojisi, Epigenetik Saatler ve Longevity (Uzun Ömür) Tıbbı](./ozel_arastirma_alanlari/bio_hacking_ve_longevity/04_Arastirma_ve_Bitirme/arastirma_hucresel_yaslanma_ve_longevity_biyolojisi.md) | Bio-Hacking ve Longevity (🔬 Frontier Research) | Horvath Epigenetik Saati, AMPK/mTOR Yolu, Senolitikler |
| **37** | [Sentetik Genomik, Minimal Hücre Tasarımı ve Genetik Devre Mühendisliği](./ozel_arastirma_alanlari/biyoinformatik/04_Arastirma_ve_Bitirme/arastirma_sentetik_genomik_ve_metabolik_muhendislik.md) | Biyoinformatik (🔬 Frontier Research) | Hill Kinetiği, Repressilatör, Flux Balance Analysis (FBA) |
| **38** | [Sıfır Bilgi İspatları (zk-SNARKs & zk-STARKs), PLONK Mimarisi ve zk-Rollup Ölçeklemesi](./ozel_arastirma_alanlari/blokzincir_ve_web3/04_Arastirma_ve_Bitirme/arastirma_sifir_bilgi_ispatlari_zk_snark_ve_rolluplar.md) | Blokzincir ve Web3 (🔬 Frontier Research) | PLONK, KZG Polinom Taahhütleri, zk-EVM Ölçeklemesi |
| **39** | [Doğrudan Hava Yakalama (DAC), Jeolojik Mineralizasyon ve Yeşil Hidrojen Termodinamiği](./ozel_arastirma_alanlari/climate_tech_ve_karbon_yakalama/04_Arastirma_ve_Bitirme/arastirma_dogrudan_hava_yakalama_ve_temiz_enerji.md) | Climate Tech ve Karbon Yakalama (🔬 Frontier Research) | Termodinamik Ayırma İşi, Katı Amin Sorpsiyonu, Mineralizasyon |
| **40** | [Algoritmik Piyasa Yapıcılığı (Market Making), Limit Emir Defteri Dinamiği ve Yüksek Frekanslı İşlemler (HFT)](./ozel_arastirma_alanlari/fintek_ai/04_Arastirma_ve_Bitirme/arastirma_algoritmik_piyasa_yapiciligi_ve_yuksek_frekansli_hft.md) | Fintek AI (🔬 Frontier Research) | Avellaneda-Stoikov HJB Çözümü, LOB Mikroyapısı, FPGA/Bypass |
| **41** | [Kuantum Hesaplama, Süperiletken Kübit Mimarileri ve Kuantum Hata Düzeltme (QEC)](./ozel_arastirma_alanlari/kuantum_muhendisligi/04_Arastirma_ve_Bitirme/arastirma_kuantum_hesaplama_ve_kubit_mimarileri.md) | Kuantum Mühendisliği (🔬 Frontier Research) | Transmon Hamiltonyeni, Yüzey Kodları (Surface Code), QEC |
| **42** | [Asteroit Madenciliği, Yerinde Kaynak Kullanımı (ISRU) ve Yörüngesel Yakıt Depoları](./ozel_arastirma_alanlari/uzay_madenciligi_ve_lojistigi/04_Arastirma_ve_Bitirme/arastirma_asteroit_madenciligi_ve_in_situ_kaynak_kullanimi.md) | Uzay Madenciliği ve Lojistiği (🔬 Frontier Research) | Tsiolkovsky Roket Denklemi, Güneş Termal Ayrıştırma, Lojistik |
| **43** | [Yapay Zeka Destekli Moleküler İlaç Keşfi, Protein Katlanması ve PBPK Farmakokinetik Modelleme](./saglik/eczacilik/04_Arastirma_ve_Bitirme/arastirma_yapay_zeka_destekli_ilac_kesfi_ve_farmakokinetik.md) | Eczacılık (🩺 Health Sciences) | AlphaFold3 / Difüzyon Tabanlı De Novo Molekül Tasarımı, Serbest Bağlanma Enerjisi (FEP), ADMET Tahmini ve Fizyoloji Tabanlı Farmakokinetik (PBPK) Modelleme |
| **44** | [CRISPR Baz ve Prime Düzenleme Mimarileri, Epigenetik Yeniden Programlama ve Tek Hücre Multi-Omik Analizi](./saglik/molekuler_biyoloji_ve_genetik/04_Arastirma_ve_Bitirme/arastirma_crispr_baz_duzenleme_ve_tek_hucre_multiomik.md) | Moleküler Biyoloji ve Genetik (🩺 Health Sciences) | CRISPR-Cas9 Çift Zincir Kırıkları, Sitozin/Adenin Baz Düzenleyiciler (CBE/ABE), Prime Editing (pegRNA), Epigenetik Düzenleme (dCas9) ve Tek Hücre Multi-Omik (scRNA-seq / scATAC-seq) |
| **45** | [Hassas Tıp (Precision Medicine), CRISPR-Cas9 Gen Düzenleme ve mRNA Terapötikleri](./saglik/tip/04_Arastirma_ve_Bitirme/arastirma_hassas_tip_ve_mrna_gen_tedavileri.md) | Tıp (🩺 Health Sciences) | CRISPR-Cas9 DSB Mekanizması, LNP Taşınımı, Hedefe Yönelik Tedavi |
| **46** | [Bilinç Felsefesi, Entegre Bilgi Teorisi (IIT) ve Yapay Genel Zeka (AGI) Ontolojisi](./sosyal_ve_beseri_bilimler/felsefe/04_Arastirma_ve_Bitirme/arastirma_bilinc_felsefesi_ve_agi_ontolojisi.md) | Felsefe (⚖️ Social Sciences) | Entegre Bilgi Kuramı ($\Phi$), İkili Varlık Kuramı, Semantik vs Sentaks |
| **47** | [Makroekonomik Kaldıraç, Likidite Tuzakları ve Dijital Merkez Bankası Paraları (CBDC)](./sosyal_ve_beseri_bilimler/iktisat/04_Arastirma_ve_Bitirme/arastirma_makroekonomik_kaldirac_ve_merkez_bankaciligi.md) | İktisat (⚖️ Social Sciences) | IS-LM-PC Dengesi, Taylor Kuralı, İki Kademeli CBDC |
| **48** | [Bilişsel Mimari (ACT-R & SOAR), Bayesyen Beyin Hipotezi ve Beklenti Teorisi (Prospect Theory)](./sosyal_ve_beseri_bilimler/psikoloji/04_Arastirma_ve_Bitirme/arastirma_bilissel_mimari_ve_davranissal_karar_kurami.md) | Psikoloji (⚖️ Social Sciences) | Prospect Theory Değer Fonksiyonu, Aktif Çıkarım, ACT-R |
| **49** | [Algoritmik Toplum, Sosyal Ağ Kutuplaşması ve Hesaplamalı Sosyal Bilimler](./sosyal_ve_beseri_bilimler/sosyoloji/04_Arastirma_ve_Bitirme/arastirma_algoritmik_toplum_ve_hesaplamali_sosyal_bilimler.md) | Sosyoloji (⚖️ Social Sciences) | Hesaplamalı Sosyal Bilimler (CSS), Homofili ve Yankı Odaları, DeGroot / Friedkin–Johnsen Görüş Dinamikleri, Gözetim Kapitalizmi ve Algoritmik Tabakalaşma |
| **50** | [Jeopolitik Oyun Teorisi, Yarı İletken Tedarik Savaşları ve Çok Kutuplu Düzende Teknolojik Egemenlik](./sosyal_ve_beseri_bilimler/uluslararasi_iliskiler/04_Arastirma_ve_Bitirme/arastirma_jeopolitik_oyun_teorisi_ve_teknolojik_egemenlik.md) | Uluslararası İlişkiler (⚖️ Social Sciences) | Güvenlik İkilemi ve Caydırıcılık Oyun Teorisi, Silahlaştırılmış Karşılıklı Bağımlılık (Weaponized Interdependence), Yarı İletken Darboğazları (EUV / Foundry), Teknolojik Egemenlik ve Çok Kutuplu Sistem İstikrarı |
| **51** | [Biyomekanik Performans Modelleme, Yük Takibi ve Antrenman Periyodizasyonu](./spor_bilimleri/antrenorluk_egitimi/04_Arastirma_ve_Bitirme/arastirma_biyomekanik_performans_modelleme_ve_periyodizasyon.md) | Antrenörlük Eğitimi (🏅 Sports Sciences) | Banister Impulse-Response Modeli, Akut:Kronik İş Yükü Oranı (ACWR), Ters Dinamik Biyomekanik, Doğrusal Olmayan Periyodizasyon |
| **52** | [Futbol Analitiği: Beklenen Gol (xG), Mekânsal Kontrol ve Dinamik Pozisyon Değerleme](./spor_bilimleri/futbol_bilimi/04_Arastirma_ve_Bitirme/arastirma_futbol_analitigi_beklenen_gol_xg_ve_mekansal_kontrol.md) | Futbol Bilimi (🏅 Sports Sciences) | Beklenen Gol (xG), Pitch Control (Mekânsal Kontrol), Expected Possession Value (EPV), Takip Verisi Modellemesi |
| **53** | [Genomik Seleksiyon ve CRISPR-Cas Tabanlı İklime Dayanıklı Bitki Islahı](./tarim_ve_ziraat_bilimleri/biyolojik_islah_teknolojisi/04_Arastirma_ve_Bitirme/arastirma_genomik_seleksiyon_ve_crispr_ile_iklime_dayanikli_islah.md) | Biyolojik Islah Teknolojisi (🌱 Agriculture) | Genomik Seleksiyon (GBLUP), Bayesyen Bütün Genom Tahmini, CRISPR-Cas9/Cas12a Hedef Dışı Termodinamik Skorlama, Hızlandırılmış Islah |
| **54** | [Toprak Mikrobiyomu, Karbon Tutulumu ve Hassas Tarım Optimizasyonu](./tarim_ve_ziraat_bilimleri/toprak_bilimi_ve_bitki_besleme/04_Arastirma_ve_Bitirme/arastirma_toprak_mikrobiyomu_karbon_tutulumu_ve_hassas_tarim.md) | Toprak Bilimi ve Bitki Besleme (🌱 Agriculture) | Toprak Organik Karbonu (RothC/CENTURY), Rizosfer Mikrobiyom Ağları, Değişken Oranlı Gübreleme (VRA), Hiperspektral NDVI Optimizasyonu |
| **55** | [Yerçekimsel Dalga Astronomisi, LIGO İnterferometrisi ve Karadelik Termodinamiği](./temel_bilimler/astronomi_ve_uzay_bilimleri/04_Arastirma_ve_Bitirme/arastirma_yercekimsel_dalga_astronomisi_ve_karadelik_termodinamigi.md) | Astronomi ve Uzay Bilimleri (🧪 Natural Sciences) | Kuadrupol Formülü, Karadelik Birleşmeleri, Hawking Entropisi |
| **56** | [Hesaplamalı Yapısal Biyoloji, De Novo Protein Tasarımı ve Geometrik Derin Öğrenme](./temel_bilimler/biyoloji/04_Arastirma_ve_Bitirme/arastirma_protein_katlanmasi_alphafold_ve_yapisal_biyoloji.md) | Biyoloji (🧪 Natural Sciences) | AlphaFold Evoformer, Değişmez Nokta Dikkati (IPA), RFdiffusion |
| **57** | [Parçacık Fiziği Standart Modeli, Ayar Alanları ve Kuantum Kütleçekimi Ufukları](./temel_bilimler/fizik/04_Arastirma_ve_Bitirme/arastirma_standart_model_ve_sicim_teorisi_ufuklari.md) | Fizik (🧪 Natural Sciences) | Yang-Mills Ayar Teorisi, Higgs Mekanizması, AdS/CFT Uyuşumu |
| **58** | [Kuantum Kimyası, Yoğunluk Fonksiyoneli Teorisi (DFT) ve Ab Initio Moleküler Dinamik](./temel_bilimler/kimya/04_Arastirma_ve_Bitirme/arastirma_kuantum_kimyasi_ve_dft_molekuler_dinamik.md) | Kimya (🧪 Natural Sciences) | Kohn-Sham DFT, Car-Parrinello AIMD, Yapay Zeka Kuvvet Alanları |
| **59** | [Kategori Teorisi, Homotopi Tip Teorisi (HoTT) ve Lean 4 ile Biçimsel İspat Mimarisi](./temel_bilimler/matematik/04_Arastirma_ve_Bitirme/arastirma_kategori_teorisi_ve_formal_ispat_sistemleri.md) | Matematik (🧪 Natural Sciences) | Functor/Doğal Dönüşüm, Curry-Howard Eşbiçimliliği, Lean 4 |
| **60** | [Moleküler Gastronomi: Maillard Kinetiği, Isı İletimi ve Hassas Fermantasyon](./turizm_ve_gastronomi/gastronomi_ve_mutfak_sanatlari/04_Arastirma_ve_Bitirme/arastirma_molekuler_gastronomi_maillard_kinetigi_ve_fermantasyon.md) | Gastronomi ve Mutfak Sanatları (🏨 Tourism & Culinary) | Maillard Reaksiyon Kinetiği, Fourier Isı Difüzyonu, Monod Fermantasyon Dinamiği, Enzimatik Lezzet Tasarımı |

---

## 🛤️ 6 Interdisciplinary Polymath Learning Tracks

Synthesize high-leverage cross-domain mastery without being confined to a single faculty:

| Track | Target Profile | Recommended Discipline Chain (Direct Access) |
| :--- | :--- | :--- |
| **🤖 1. AI & Cognitive Systems** | AI Architect & AGI Researcher | [Mathematics](./temel_bilimler/matematik/) ➔ [Computer Eng.](./meta_muhendislik/bilgisayar_muhendisligi/) ➔ [AI & Data Eng.](./meta_muhendislik/yapay_zeka_ve_veri_muhendisligi/) ➔ [BCI](./ozel_arastirma_alanlari/bci/) ➔ [Psychology](./sosyal_ve_beseri_bilimler/psikoloji/) ➔ [Philosophy](./sosyal_ve_beseri_bilimler/felsefe/) |
| **🚀 2. Space, Aerospace & Advanced Energy** | Deep-Tech Systems Engineer | [Physics](./temel_bilimler/fizik/) ➔ [Astronomy & Space](./temel_bilimler/astronomi_ve_uzay_bilimleri/) ➔ [Aerospace Eng.](./meta_muhendislik/havacilik_ve_uzay_muhendisligi/) ➔ [Control & Automation](./meta_muhendislik/kontrol_ve_otomasyon_muhendisligi/) ➔ [Nuclear Energy](./meta_muhendislik/nukleer_enerji_muhendisligi/) ➔ [Space Mining](./ozel_arastirma_alanlari/uzay_madenciligi_ve_lojistigi/) |
| **🛡️ 3. Cyber Sovereignty & Strategic Defense** | Cyber Defense & Cryptography Specialist | [Software Eng.](./meta_muhendislik/yazilim_muhendisligi/) ➔ [Cybersecurity Eng.](./meta_muhendislik/siber_guvenlik_muhendisligi/) ➔ [Quantum Cryptography](./ozel_arastirma_alanlari/kuantum_iletisim_ve_kriptografi/) ➔ [Electronic Warfare](./askeri_bilimler_ve_savunma_teknolojileri/siber_savunma_ve_elektronik_harp/) ➔ [Advanced OSINT](./ozel_arastirma_alanlari/osint_ileri_seviye/) ➔ [Law & AI Ethics](./ozel_arastirma_alanlari/hukuk_ve_ai_etigi/) |
| **🧬 4. Biotechnology & Longevity** | Computational Biology & Precision Medicine | [Biology](./temel_bilimler/biyoloji/) ➔ [Chemistry](./temel_bilimler/kimya/) ➔ [Molecular Biology](./saglik/molekuler_biyoloji_ve_genetik/) ➔ [Bioinformatics](./ozel_arastirma_alanlari/biyoinformatik/) ➔ [Biomedical Eng.](./meta_muhendislik/biyomedikal_muhendisligi/) ➔ [Bio-Hacking & Longevity](./ozel_arastirma_alanlari/bio_hacking_ve_longevity/) ➔ [Medicine](./saglik/tip/) |
| **💼 5. Solopreneur Leverage & FinTech** | Independent Founder & Systems Strategist | [Economics](./sosyal_ve_beseri_bilimler/iktisat/) ➔ [Financial Eng.](./meta_muhendislik/finans_muhendisligi/) ➔ [FinTech AI](./ozel_arastirma_alanlari/fintek_ai/) ➔ [Blockchain & Web3](./ozel_arastirma_alanlari/blokzincir_ve_web3/) ➔ [Monk Mode](./meta_yetkinlikler_ve_gelisim/monk_mode_disiplin_sistemi/) ➔ [Negotiation & Persuasion](./meta_yetkinlikler_ve_gelisim/muzakere_ve_ikna_sanati/) |
| **🏛️ 6. Civilization, Aesthetics & Spatial Design** | Design Philosopher & Cultural Architect | [History](./sosyal_ve_beseri_bilimler/tarih/) ➔ [Mind Architecture](./epistemik/zihin_mimarisi/) ➔ [Architecture](./mimarlik_ve_tasarim/mimarlik/) ➔ [Urban & Regional Planning](./mimarlik_ve_tasarim/sehir_ve_bolge_planlama/) ➔ [Industrial Design](./mimarlik_ve_tasarim/endustriyel_tasarim/) ➔ [Art History](./sosyal_ve_beseri_bilimler/sanat_tarihi/) |


---

## 📦 Open Academic Data & Visual Corpus (`datasets/` & `assets/`)

UAOS bundles **`16,686` locally harvested open-license academic records (`39.53 MB`)** and **`899` verified local visuals (`151.82 MB`)**, fully searchable in the web portal under **`/corpus`** and surfaced contextually on every department page.

### Structured Curriculum & Research Datasets

| Dataset | Path | Records | Size | License |
| :--- | :--- | ---: | ---: | :--- |
| **MIT OpenCourseWare Ders Kataloğu** | `datasets/mit_ocw/mit_ocw_courses.jsonl` | 2,585 | 3.54 MB | CC BY-NC-SA 4.0 |
| **OpenAlex Küresel Bilgi Taksonomisi** | `datasets/openalex_taxonomy/topics_all.jsonl` | 4,516 | 14.28 MB | CC0 1.0 |
| **OpenAlex En Çok Atıf Alan Açık Erişim Makaleleri (21 Fakülte)** | `datasets/openalex_papers/papers_by_faculty` | 4,200 | 8.25 MB | CC0 metadata / OA |
| **Wikipedia (TR) 374 Disiplin Korpusu** | `datasets/wikipedia_corpus/disciplines_tr.jsonl` | 357 | 2.93 MB | CC BY-SA 4.0 |
| **Wikipedia (EN) 374 Disiplin Korpusu** | `datasets/wikipedia_corpus/disciplines_en.jsonl` | 312 | 4.49 MB | CC BY-SA 4.0 |
| **OpenStax Hakemli Açık Ders Kitapları** | `datasets/openstax_textbooks/books.jsonl` | 130 | 0.24 MB | CC BY 4.0 / CC BY-NC-SA |
| **OpenLibrary Üniversite Ders Kitabı Bibliyografyası** | `datasets/openlibrary_textbooks/textbooks.jsonl` | 2,792 | 1.26 MB | CC0 / Public Metadata |
| **arXiv Bilimsel Ön Baskı Makaleleri (20 Kategori)** | `datasets/arxiv_papers/arxiv_papers.jsonl` | 1,794 | 2.57 MB | arXiv / Open Metadata |

### Local Open-License Visual Collections

| Collection | Directory | Files | Size |
| :--- | :--- | ---: | ---: |
| **departments** | `assets/departments/` | 368 | 77.25 MB |
| **diagrams** | `assets/diagrams/` | 180 | 35.13 MB |
| **faculties** | `assets/faculties/` | 18 | 13.38 MB |
| **mit_ocw** | `assets/mit_ocw/` | 140 | 6.61 MB |
| **polymaths** | `assets/polymaths/` | 66 | 17.87 MB |
| **textbooks** | `assets/textbooks/` | 127 | 1.58 MB |

> **Catalog & Scripts:** [DATASET_CATALOG.md](./datasets/DATASET_CATALOG.md) · [MANIFEST.json](./datasets/MANIFEST.json) · [VISUAL_CORPUS_MANIFEST.json](./assets/VISUAL_CORPUS_MANIFEST.json) · [harvest_curriculum_data.py](./scripts/harvest_curriculum_data.py) · [harvest_visual_corpus.py](./scripts/harvest_visual_corpus.py)

---

## 📚 Academic Citation (BibTeX)

If you reference this academic operating system, curriculum architecture, or research monographs in your scholarly or technical work, please cite [`CITATION.cff`](./CITATION.cff) or use the BibTeX entry below:

```bibtex
@dataset{cetin_2026_uaos,
  author       = {Çetin, Bahattin Yunus},
  title        = {University Courses (UC): Universal Academic Operating System \& Solopreneur Knowledge Architecture},
  year         = {2026},
  version      = {5.5.0},
  publisher    = {GitHub},
  url          = {https://github.com/bahattinyunus/solopreneur-ai-knowledge-os},
  license      = {MIT}
}
```

---

## 🤝 Contributing & Community Governance

UAOS grows through collective scholarship and open science. Please review [`CONTRIBUTING.md`](./CONTRIBUTING.md) before opening a Pull Request and [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md) for community standards.

---

<div align="center">

## ⚖️ License

This project is licensed under the **MIT License** — knowledge is the shared heritage of humanity. See [`LICENSE`](./LICENSE) for full terms.

**Architecture & Design**  
### Bahattin Yunus Çetin  
*Software Engineer & Researcher*

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/bahattinyunuscetin)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bahattinyunus)
[![Arat Dynamics](https://img.shields.io/badge/Arat_Dynamics-06111F?style=for-the-badge&logo=github&logoColor=E2B86B)](https://github.com/ARAT-DYNAMICS)

<br/>

<!-- ARAT-DYNAMICS-BRAND -->
<a href="https://github.com/ARAT-DYNAMICS">
  <img src="assets/arat-dynamics-footer.svg" width="100%" alt="University Courses (UAOS) — Arat Dynamics" />
</a>
<br/>
<sub>
  <a href="https://github.com/ARAT-DYNAMICS"><strong>Arat Dynamics</strong></a> ·
  <a href="https://github.com/bahattinyunus"><strong>Bahattin Yunus ÇETİN</strong></a> ·
  Building What Comes Next · © 2024–2026 Universal Academic Operating System (UAOS) ·
  <a href="#readme">↑ Back to Top</a>
</sub>
<!-- /ARAT-DYNAMICS-BRAND -->

</div>
