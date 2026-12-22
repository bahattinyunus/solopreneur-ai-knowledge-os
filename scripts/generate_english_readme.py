#!/usr/bin/env python3
"""
University Courses (UC) - English Overview README Generator
Universal Academic Operating System & Solopreneur Knowledge Architecture
"""
import json
import os
import sys

# Safe UTF-8 encoding for Windows
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8', errors='replace')
if hasattr(sys.stderr, 'reconfigure'):
    sys.stderr.reconfigure(encoding='utf-8', errors='replace')

SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from common_metadata import (
    ROOT_DIR,
    CANONICAL_CONTAINERS,
    CONTAINER_META,
    format_dept_name,
    discover_all_monographs,
)

CONTAINER_EN_META: dict[str, dict[str, str]] = {
    'muhendislik_fakultesi': {
        'title': '🛠️ Faculty of Engineering',
        'short': '🛠️ Engineering',
        'summary': 'Computer, electrical, mechanical, civil, industrial, aerospace, nuclear, biomedical and mechatronics engineering',
    },
    'fen_fakultesi': {
        'title': '🧪 Faculty of Science',
        'short': '🧪 Science',
        'summary': 'Mathematics, physics, chemistry, biology, molecular biology and genetics, statistics, astronomy and earth sciences',
    },
    'edebiyat_fakultesi': {
        'title': '📚 Faculty of Letters',
        'short': '📚 Letters',
        'summary': 'Languages and literatures, history, philosophy, sociology, psychology, archaeology, geography, linguistics and translation',
    },
    'iktisadi_ve_idari_bilimler_fakultesi': {
        'title': '💼 Faculty of Economics and Administrative Sciences',
        'short': '💼 Economics & Administration',
        'summary': 'Economics, business, public finance, econometrics, international relations, political science and MIS',
    },
    'hukuk_fakultesi': {
        'title': '⚖️ Faculty of Law',
        'short': '⚖️ Law',
        'summary': 'Constitutional, public and private law, maritime law and legal theory',
    },
    'egitim_fakultesi': {
        'title': '🎓 Faculty of Education',
        'short': '🎓 Education',
        'summary': 'Teacher education programmes, pedagogy, educational technology, special education and counselling',
    },
    'tip_ve_saglik_bilimleri': {
        'title': '🩺 Faculties of Medicine and Health Sciences',
        'short': '🩺 Medicine & Health',
        'summary': 'Medicine, dentistry, pharmacy, veterinary medicine, nursing, physiotherapy, nutrition and allied health',
    },
    'mimarlik_fakultesi': {
        'title': '🏛️ Faculty of Architecture',
        'short': '🏛️ Architecture',
        'summary': 'Architecture, interior architecture, landscape architecture, urban planning, industrial design and conservation',
    },
    'guzel_sanatlar_fakultesi': {
        'title': '🖼️ Faculty of Fine Arts and Conservatory',
        'short': '🖼️ Fine Arts',
        'summary': 'Painting, sculpture, graphic design, ceramics, textile and fashion design, photography, music and performing arts',
    },
    'iletisim_fakultesi': {
        'title': '📡 Faculty of Communication',
        'short': '📡 Communication',
        'summary': 'Journalism, public relations and advertising, radio-television-cinema, new media and visual communication design',
    },
    'ilahiyat_fakultesi': {
        'title': '🕌 Faculty of Theology',
        'short': '🕌 Theology',
        'summary': 'Islamic sciences, history of religions, kalam, philosophy of religion and comparative theology',
    },
    'ziraat_fakultesi': {
        'title': '🌱 Faculty of Agriculture',
        'short': '🌱 Agriculture',
        'summary': 'Agricultural engineering, horticulture, field crops, plant protection, soil science, animal science, fisheries and biosystems',
    },
    'spor_bilimleri_fakultesi': {
        'title': '🏅 Faculty of Sport Sciences',
        'short': '🏅 Sport Sciences',
        'summary': 'Coaching education, physical education and sport, recreation and sport management',
    },
    'turizm_fakultesi': {
        'title': '🏨 Faculty of Tourism',
        'short': '🏨 Tourism',
        'summary': 'Tourism management, tour guiding, gastronomy and culinary arts, hospitality and food-and-beverage management',
    },
    'meslek_yuksekokullari': {
        'title': '📋 Vocational Schools (Associate Degrees)',
        'short': '📋 Associate Programmes',
        'summary': 'Two-year associate programmes in health technology, technical trades, transport, agriculture and services',
    },
    'savunma_ve_guvenlik_bilimleri': {
        'title': '⚔️ Defence and Security Studies',
        'short': '⚔️ Defence',
        'summary': 'War doctrine, electronic warfare, cyber defence, intelligence analysis, security strategy and defence industry',
    },
    'disiplinlerarasi_alanlar': {
        'title': '🔬 Interdisciplinary Fields and Emerging Technologies',
        'short': '🔬 Emerging Fields',
        'summary': 'Fields without a degree programme yet: quantum engineering, BCI, blockchain, prompt engineering, space mining and climate tech',
    },
    'sertifika_programlari': {
        'title': '🚀 Certification Programmes',
        'short': '🚀 Certifications',
        'summary': 'Cloud architecture (AWS/Azure/GCP), networking and security, finance (CFA), project management (PMP) and language certificates',
    },
    'ortak_dersler_ve_yetkinlikler': {
        'title': '🧠 Common Courses and Skills',
        'short': '🧠 Common Courses',
        'summary': 'Courses taken alongside any programme: learning techniques, epistemology, shared engineering courses, internships, Erasmus, leadership and financial literacy',
    },
}


def generate_english_readme() -> None:
    """Generate the bilingual English overview README.en.md deterministically."""
    total_containers = 0
    total_depts = 0
    total_tiers = 0
    total_course_modules = 0
    full_tier_depts = 0
    container_dept_counts: dict[str, int] = {}
    course_modules_by_container: dict[str, int] = {c: 0 for c in CANONICAL_CONTAINERS}

    for folder in CANONICAL_CONTAINERS:
        c_path = os.path.join(ROOT_DIR, folder)
        if not os.path.isdir(c_path):
            continue
        total_containers += 1
        depts = sorted([
            d for d in os.listdir(c_path)
            if os.path.isdir(os.path.join(c_path, d)) and not d.startswith('.')
        ])
        container_dept_counts[folder] = len(depts)
        total_depts += len(depts)
        for d in depts:
            dp = os.path.join(c_path, d)
            tiers = [
                t for t in os.listdir(dp)
                if os.path.isdir(os.path.join(dp, t))
                and t.startswith(('00_', '01_', '02_', '03_', '04_', '05_', '06_'))
            ]
            total_tiers += len(tiers)
            covered_codes = set()
            for t in tiers:
                tp = os.path.join(dp, t)
                for fname in os.listdir(tp):
                    if (
                        fname.endswith('.md')
                        and fname.lower() != 'readme.md'
                        and os.path.isfile(os.path.join(tp, fname))
                    ):
                        covered_codes.add(t[:2])
                        if not fname.startswith('arastirma_'):
                            total_course_modules += 1
                            course_modules_by_container[folder] = course_modules_by_container.get(folder, 0) + 1
            if len(covered_codes) == 7:
                full_tier_depts += 1

    monographs = discover_all_monographs(ROOT_DIR)
    total_monographs = len(monographs)

    # Load Open Academic Corpus & Visual Corpus manifests (optional)
    ds_manifest_path = os.path.join(ROOT_DIR, 'datasets', 'MANIFEST.json')
    vis_manifest_path = os.path.join(ROOT_DIR, 'assets', 'VISUAL_CORPUS_MANIFEST.json')
    ds_manifest = {}
    vis_manifest = {}
    if os.path.isfile(ds_manifest_path):
        try:
            with open(ds_manifest_path, 'r', encoding='utf-8') as f:
                ds_manifest = json.load(f)
        except Exception:
            ds_manifest = {}
    if os.path.isfile(vis_manifest_path):
        try:
            with open(vis_manifest_path, 'r', encoding='utf-8') as f:
                vis_manifest = json.load(f)
        except Exception:
            vis_manifest = {}

    corpus_section = ""
    if ds_manifest or vis_manifest:
        corpus_records = ds_manifest.get('total_records', 0)
        corpus_mb = ds_manifest.get('total_mb', 0)
        visual_images = vis_manifest.get('total_images', 0)
        visual_mb = vis_manifest.get('total_mb', 0)
        ds_rows = "\n".join(
            f"| **{d['name']}** | `{d['path']}` | {d['records']:,} | {d['size_mb']:.2f} MB | {d['license']} |"
            for d in ds_manifest.get('datasets', [])
        )
        vis_rows = "\n".join(
            f"| **{k}** | `assets/{k}/` | {v['files']:,} | {v['size_mb']:.2f} MB |"
            for k, v in vis_manifest.get('collections', {}).items()
        )
        corpus_section = f"""
---

## 📦 Open Academic Data & Visual Corpus (`datasets/` & `assets/`)

UAOS bundles **`{corpus_records:,}` locally harvested open-license academic records (`{corpus_mb} MB`)** and **`{visual_images:,}` verified local visuals (`{visual_mb} MB`)**, fully searchable in the web portal under **`/corpus`** and surfaced contextually on every department page.

### Structured Curriculum & Research Datasets

| Dataset | Path | Records | Size | License |
| :--- | :--- | ---: | ---: | :--- |
{ds_rows}

### Local Open-License Visual Collections

| Collection | Directory | Files | Size |
| :--- | :--- | ---: | ---: |
{vis_rows}

> **Catalog & Scripts:** [DATASET_CATALOG.md](./datasets/DATASET_CATALOG.md) · [MANIFEST.json](./datasets/MANIFEST.json) · [VISUAL_CORPUS_MANIFEST.json](./assets/VISUAL_CORPUS_MANIFEST.json) · [harvest_curriculum_data.py](./scripts/harvest_curriculum_data.py) · [harvest_visual_corpus.py](./scripts/harvest_visual_corpus.py)
"""

    monograph_counts_by_container: dict[str, int] = {c: 0 for c in CANONICAL_CONTAINERS}
    for m in monographs:
        c = m['container']
        monograph_counts_by_container[c] = monograph_counts_by_container.get(c, 0) + 1

    container_rows = []
    for idx, folder in enumerate(CANONICAL_CONTAINERS, 1):
        if folder not in container_dept_counts:
            continue
        en_meta = CONTAINER_EN_META.get(folder, {})
        fallback_meta = CONTAINER_META.get(folder, {})
        c_title = en_meta.get('title', fallback_meta.get('title', format_dept_name(folder)))
        c_summary = en_meta.get('summary', fallback_meta.get('summary', ''))
        d_count = container_dept_counts[folder]
        cm_count = course_modules_by_container.get(folder, 0)
        m_count = monograph_counts_by_container.get(folder, 0)
        container_rows.append(
            f"| **{idx:02d}** | [{c_title}](./{folder}/README.md) | {c_summary} | **{d_count}** | **{cm_count}** | **{m_count}** |"
        )
    containers_table = "\n".join(container_rows)

    monograph_rows = []
    for idx, m in enumerate(monographs, 1):
        c_short = CONTAINER_EN_META.get(m['container'], {}).get('short', m['container_short'])
        monograph_rows.append(
            f"| **{idx:02d}** | [{m['title']}](./{m['rel_path']}) | {m['dept_name']} ({c_short}) | {m['focus']} |"
        )
    monographs_table = "\n".join(monograph_rows)

    from generate_department_index import collect_departments
    all_depts = collect_departments()
    kind_counts = {k: sum(1 for d in all_depts if d['kind'] == k) for k in ('fakulte', 'myo', 'alan', 'sertifika', 'ortak')}

    content = f"""<div align="center">

![UAOS Banner](assets/uaos_hero_banner.png)

# 🌌 UNIVERSITY COURSES (UC)
### *Universal Academic Operating System & Solopreneur Knowledge Architecture* 🌐🧬🏗️

🇬🇧 **English** · [🇹🇷 Türkçe (Ana Sürüm)](./readme.md) · [🚀 Live Site](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/) · [Fallback](./docs/index.html)

[![Live Portal](https://img.shields.io/badge/LIVE_SITE-UAOS-12b8c4?style=for-the-badge&logo=githubpages&logoColor=white)](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/)
[![Integrity and Tests](https://github.com/bahattinyunus/solopreneur-ai-knowledge-os/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/bahattinyunus/solopreneur-ai-knowledge-os/actions/workflows/validate.yml)
[![Version](https://img.shields.io/badge/CORE-v5.5--POLYMATH-00A9E0?style=for-the-badge&logo=target)](./)
[![Architect](https://img.shields.io/badge/ARCHITECT-Bahattin_Yunus_%C3%87etin-D4AF37?style=for-the-badge&logo=codeforces&logoColor=white)](https://github.com/bahattinyunus)
[![Repository](https://img.shields.io/badge/REPO-solopreneur--ai--knowledge--os-black?style=for-the-badge&logo=github)](https://github.com/bahattinyunus/solopreneur-ai-knowledge-os)
[![Scope](https://img.shields.io/badge/SCOPE-{total_depts}_Disciplines-18453B?style=for-the-badge&logo=rocket)](./SUMMARY.md)
[![Modules](https://img.shields.io/badge/TIERS-{total_tiers}_Tiers-6f42c1?style=for-the-badge&logo=diagram)](./SUMMARY.md)
[![Course Modules](https://img.shields.io/badge/COURSE_MODULES-{total_course_modules}_Modules-0e7490?style=for-the-badge&logo=bookstack&logoColor=white)](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/)
[![Monographs](https://img.shields.io/badge/MONOGRAPHS-{total_monographs}_Research_Papers-ff69b4?style=for-the-badge&logo=googlescholar&logoColor=white)](./assets/curriculum_index.json)
[![License](https://img.shields.io/badge/LICENSE-MIT-2ea44f?style=for-the-badge&logo=open-source-initiative&logoColor=white)](./LICENSE)

<br/>

| 🏛️ Faculties & Units | 📚 Academic Disciplines | ⚙️ Modular Tiers | 📘 Course Modules | 🔬 Research Monographs |
| :---: | :---: | :---: | :---: | :---: |
| **`{total_containers}` Units** | **`{total_depts}` Disciplines** | **`{total_tiers}` Tiers (`00-06`)** | **`{total_course_modules}` Modules** | **`{total_monographs}` Master Monographs** |

</div>

---

## 🎓 Organised Around University Departments

The repository now mirrors a university. Top-level folders are real academic units (faculties and vocational schools) and every folder inside them is a **department** or **programme**. Topics that have no degree programme yet are filed directly under their **field name**. Duplicate departments were merged and abbreviated folder names became proper department names.

> [!TIP]
> **One list of every department:** [`BOLUMLER.md`](./BOLUMLER.md) — {total_depts} departments and fields from A to Z. On the site: [All Departments](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/bolumler/).

| Type | Count | Where |
| :--- | ---: | :--- |
| 🎓 **Bachelor's departments** | {kind_counts['fakulte']} | Faculty folders (`muhendislik_fakultesi/`, `fen_fakultesi/`, `edebiyat_fakultesi/` …) |
| 📋 **Associate programmes** | {kind_counts['myo']} | `meslek_yuksekokullari/` |
| 🔬 **Fields without a department yet** | {kind_counts['alan']} | `disiplinlerarasi_alanlar/`, `savunma_ve_guvenlik_bilimleri/` |
| 🚀 **Certification programmes** | {kind_counts['sertifika']} | `sertifika_programlari/` |
| 🧠 **Common courses and skills** | {kind_counts['ortak']} | `ortak_dersler_ve_yetkinlikler/` |

Every path has the same shape: `<faculty or unit>/<department>/<tier 00–06>/<lesson>.md`. The full mapping from the previous folder names lives in [`assets/legacy_paths.json`](./assets/legacy_paths.json); the website redirects old addresses to the new departments.

---

## ✨ Latest Improvements & Quickstart

The repository is both a readable knowledge base and a working learning website. The latest development round connects its content, practice, and quality tooling:

| Improvement | What you get |
| :--- | :--- |
| **🎓 Department-first structure** | Folders now follow faculty → department; see the [A–Z list of all departments](./BOLUMLER.md) and the site's [All Departments](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/bolumler/) page. |
| **🗂️ Study desk** | A [personal dashboard](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/masam/) with finished lessons, departments in progress, saved lessons and a daily streak. No account is needed; a backup file moves progress between devices. |
| **📖 Better lesson reader** | Reading time and word count, three text sizes, a scroll progress bar, and the current section highlighted in the table of contents. |
| **📝 Lesson notes and weekly goal** | Write your own note on any lesson, set a weekly lesson target, and follow a 16-week study calendar and route progress on the [study desk](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/masam/). Notes and the goal are part of the backup file. |
| **🖼️ Visual atlas** | Every department carries a concept picture and a short “Kavram Odağı” note in its first four tiers (1,386 placements); browse them all in the [atlas](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/atlas/). Credits: [assets/lessons/CREDITS.md](./assets/lessons/CREDITS.md). |
| **📡 Research digest** | Every department folder has an `ARASTIRMA_GUNDEMI.md` with the ten most-cited works in its field since 2020 (332 departments, 3,316 works, from OpenAlex) and a reading guide; tier-05 lessons carry a “Güncel Literatür Taraması” block. Index: [ARASTIRMA_GUNDEMI.md](./ARASTIRMA_GUNDEMI.md), on the site under [Araştırma](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/arastirma/). |
| **🖨️ Printing and shortcuts** | Lessons print (or save as PDF) on a clean light layout; the ← and → keys move between tiers; the home page suggests a different **department of the day**. |
| **🔗 Link checking and sitemap** | [`check_links.py`](./scripts/check_links.py) verifies the relative links of every Markdown file; the deploy workflow writes a `sitemap.xml` for search engines. |
| **🧭 Guided learning routes** | [Six interdisciplinary routes](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/rotalar/) with ordered department stops and a synthesis project for each route. |
| **✅ Explained self-assessments** | Four-question knowledge checks in the `02` tier of computer, electrical/electronics, and industrial engineering. Answers include explanations; results stay temporary and no certificate is issued. |
| **🧪 Worked examples and workshops** | One hundred and twelve `00–03` lessons across 43 departments — from engineering, law, economics and psychology to nursing, nutrition, gastronomy, agriculture, journalism and accounting — now connect theory to step-by-step calculations, design decisions, and practice. |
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
> Every one of the **{total_depts} academic disciplines** across all **{total_containers} faculty containers** implements the exact same **7-Tier Standardized Protocol (`00–06`)**. A software engineer can cross into bioinformatics or AI law, and a physician can transition into machine learning or systems engineering, with zero structural friction.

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

Explore all **{total_containers} containers**, **{total_depts} disciplines**, **{total_tiers} tiers**, **{total_course_modules} course modules**, and **{total_monographs} research monographs** online or directly from your terminal:

* **Live Site:** [https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/), mirrored at [https://bahattinyunus.github.io/university-courses/](https://bahattinyunus.github.io/university-courses/). Browse [Faculties](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/fakulteler/), [Monographs](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/monograflar/), [Pantheon](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/panteon/) and [Methodology](https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/metodoloji/).
* **Web App (`web/`):** TanStack Start + React; rebuilt by [deploy-pages.yml](./.github/workflows/deploy-pages.yml) on every push to `main`. Lessons come from the repository Markdown. `Ctrl K` searches lesson titles; progress and saved lessons are kept on the visitor's device and can be backed up from the study desk (`/masam`). See [web/README.md](./web/README.md) and the [fallback entry](./docs/index.html).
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

## 🏛️ Faculties and Units Overview

Each container below links to its dedicated faculty hub (`<container>/README.md`) with curated scholar quotes, department tables, and localized research monographs:

| # | Faculty Container | Focus & Scope | Disciplines | Course Modules | Monographs |
| :---: | :--- | :--- | :---: | :---: | :---: |
{containers_table}

---

## 🔬 {total_monographs} Master Research Monographs

Every one of the **{total_monographs} research monographs** (`arastirma_*.md`) covers frontier mathematical, algorithmic, and theoretical foundations with LaTeX equations, Mermaid architecture diagrams, canonical bibliographies, and reference implementations:

| No | Research Monograph | Discipline & Container | Focus & Key Models |
| :---: | :--- | :--- | :--- |
{monographs_table}

---

## 🛤️ 6 Interdisciplinary Polymath Learning Tracks

Synthesize high-leverage cross-domain mastery without being confined to a single faculty:

| Track | Target Profile | Recommended Discipline Chain (Direct Access) |
| :--- | :--- | :--- |
| **🤖 1. AI & Cognitive Systems** | AI Architect & AGI Researcher | [Mathematics](./fen_fakultesi/matematik/) ➔ [Computer Eng.](./muhendislik_fakultesi/bilgisayar_muhendisligi/) ➔ [AI & Data Eng.](./muhendislik_fakultesi/yapay_zeka_ve_veri_muhendisligi/) ➔ [BCI](./disiplinlerarasi_alanlar/beyin_bilgisayar_arayuzu/) ➔ [Psychology](./edebiyat_fakultesi/psikoloji/) ➔ [Philosophy](./edebiyat_fakultesi/felsefe/) |
| **🚀 2. Space, Aerospace & Advanced Energy** | Deep-Tech Systems Engineer | [Physics](./fen_fakultesi/fizik/) ➔ [Astronomy & Space](./fen_fakultesi/astronomi_ve_uzay_bilimleri/) ➔ [Aerospace Eng.](./muhendislik_fakultesi/havacilik_ve_uzay_muhendisligi/) ➔ [Control & Automation](./muhendislik_fakultesi/kontrol_ve_otomasyon_muhendisligi/) ➔ [Nuclear Energy](./muhendislik_fakultesi/nukleer_enerji_muhendisligi/) ➔ [Space Mining](./disiplinlerarasi_alanlar/uzay_madenciligi_ve_lojistigi/) |
| **🛡️ 3. Cyber Sovereignty & Strategic Defense** | Cyber Defense & Cryptography Specialist | [Software Eng.](./muhendislik_fakultesi/yazilim_muhendisligi/) ➔ [Cybersecurity Eng.](./muhendislik_fakultesi/siber_guvenlik_muhendisligi/) ➔ [Quantum Cryptography](./disiplinlerarasi_alanlar/kuantum_iletisim_ve_kriptografi/) ➔ [Electronic Warfare](./savunma_ve_guvenlik_bilimleri/siber_savunma_ve_elektronik_harp/) ➔ [Advanced OSINT](./savunma_ve_guvenlik_bilimleri/acik_kaynak_istihbarati/) ➔ [Law & AI Ethics](./disiplinlerarasi_alanlar/hukuk_ve_yapay_zeka_etigi/) |
| **🧬 4. Biotechnology & Longevity** | Computational Biology & Precision Medicine | [Biology](./fen_fakultesi/biyoloji/) ➔ [Chemistry](./fen_fakultesi/kimya/) ➔ [Molecular Biology](./fen_fakultesi/molekuler_biyoloji_ve_genetik/) ➔ [Bioinformatics](./disiplinlerarasi_alanlar/biyoinformatik/) ➔ [Biomedical Eng.](./muhendislik_fakultesi/biyomedikal_muhendisligi/) ➔ [Bio-Hacking & Longevity](./disiplinlerarasi_alanlar/uzun_omur_bilimi/) ➔ [Medicine](./tip_ve_saglik_bilimleri/tip/) |
| **💼 5. Solopreneur Leverage & FinTech** | Independent Founder & Systems Strategist | [Economics](./iktisadi_ve_idari_bilimler_fakultesi/iktisat/) ➔ [Financial Eng.](./muhendislik_fakultesi/finans_muhendisligi/) ➔ [FinTech AI](./disiplinlerarasi_alanlar/finansal_teknolojiler/) ➔ [Blockchain & Web3](./disiplinlerarasi_alanlar/blokzincir_ve_web3/) ➔ [Monk Mode](./ortak_dersler_ve_yetkinlikler/monk_mode_disiplin_sistemi/) ➔ [Negotiation & Persuasion](./ortak_dersler_ve_yetkinlikler/muzakere_ve_ikna_sanati/) |
| **🏛️ 6. Civilization, Aesthetics & Spatial Design** | Design Philosopher & Cultural Architect | [History](./edebiyat_fakultesi/tarih/) ➔ [Mind Architecture](./ortak_dersler_ve_yetkinlikler/zihin_mimarisi/) ➔ [Architecture](./mimarlik_fakultesi/mimarlik/) ➔ [Urban & Regional Planning](./mimarlik_fakultesi/sehir_ve_bolge_planlama/) ➔ [Industrial Design](./mimarlik_fakultesi/endustriyel_tasarim/) ➔ [Art History](./edebiyat_fakultesi/sanat_tarihi/) |

{corpus_section}
---

## 📚 Academic Citation (BibTeX)

If you reference this academic operating system, curriculum architecture, or research monographs in your scholarly or technical work, please cite [`CITATION.cff`](./CITATION.cff) or use the BibTeX entry below:

```bibtex
@dataset{{cetin_2026_uaos,
  author       = {{Çetin, Bahattin Yunus}},
  title        = {{University Courses (UC): Universal Academic Operating System \\& Solopreneur Knowledge Architecture}},
  year         = {{2026}},
  version      = {{5.5.0}},
  publisher    = {{GitHub}},
  url          = {{https://github.com/bahattinyunus/solopreneur-ai-knowledge-os}},
  license      = {{MIT}}
}}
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
"""

    output_path = os.path.join(ROOT_DIR, 'README.en.md')
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(content)

    print(
        f"README.en.md generated successfully. Total: {total_containers} containers, "
        f"{total_depts} depts, {total_tiers} tiers, {total_course_modules} course modules, {total_monographs} monographs."
    )


if __name__ == "__main__":
    generate_english_readme()
