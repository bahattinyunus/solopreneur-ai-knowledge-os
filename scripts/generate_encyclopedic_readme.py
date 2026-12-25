#!/usr/bin/env python3
"""
University Courses (UC) - Encyclopedic README Generator
Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası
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

def generate_encyclopedic_readme():
    total_containers = 0
    total_depts = 0
    total_tiers = 0
    total_course_modules = 0
    full_tier_depts = 0

    # Pre-calculate container, department, and tier counts deterministically
    for folder in CANONICAL_CONTAINERS:
        c_path = os.path.join(ROOT_DIR, folder)
        if os.path.exists(c_path):
            total_containers += 1
            depts = [
                d for d in os.listdir(c_path)
                if os.path.isdir(os.path.join(c_path, d)) and not d.startswith('.')
            ]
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
                if len(covered_codes) == 7:
                    full_tier_depts += 1

    monographs = discover_all_monographs()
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

    corpus_records = ds_manifest.get('total_records', 0)
    corpus_mb = ds_manifest.get('total_mb', 0)
    visual_images = vis_manifest.get('total_images', 0)
    visual_mb = vis_manifest.get('total_mb', 0)

    corpus_badge = ""
    if corpus_records or visual_images:
        corpus_badge = (
            f"\n[![Açık Veri Korpusu](https://img.shields.io/badge/A%C3%87IK_VER%C4%B0-"
            f"{corpus_records}_Kay%C4%B1t_%C2%B7_{visual_images}_G%C3%B6rsel-2563eb"
            f"?style=for-the-badge&logo=databricks&logoColor=white)](./datasets/DATASET_CATALOG.md)"
        )

    corpus_section = ""
    if ds_manifest or vis_manifest:
        ds_rows = []
        for d in ds_manifest.get('datasets', []):
            ds_rows.append(
                f"| **{d['name']}** | `{d['path']}` | {d['records']:,} | {d['size_mb']:.2f} MB | {d['license']} |"
            )
        ds_table = "\n".join(ds_rows)
        vis_labels = {
            'departments': 'Bölüm Görselleri (yerel)',
            'diagrams': 'Bilimsel & Akademik Diyagramlar (40 kategori)',
            'polymaths': 'Polimatlar Panteonu Portreleri',
            'mit_ocw': 'MIT OCW Öne Çıkan Ders Görselleri',
            'textbooks': 'OpenStax Ders Kitabı Kapakları',
            'faculties': 'Fakülte & MYO Görselleri',
        }
        vis_rows = []
        for k, v in vis_manifest.get('collections', {}).items():
            vis_rows.append(
                f"| **{vis_labels.get(k, k)}** | `assets/{k}/` | {v['files']:,} | {v['size_mb']:.2f} MB |"
            )
        vis_table = "\n".join(vis_rows)
        corpus_section = f"""
---

## 📦 AÇIK AKADEMİK VERİ & GÖRSEL KORPUSU (`datasets/` & `assets/`)

ZEHRA, yerel olarak indirilen **`{corpus_records:,}` açık lisanslı akademik kayıt (`{corpus_mb} MB`)** ve **`{visual_images:,}` doğrulanmış görsel (`{visual_mb} MB`)** ile zenginleştirilmiştir. Veri setleri `datasets/`, görseller `assets/` altında erişilebilir.

### Yapılandırılmış Müfredat & Araştırma Veri Setleri

| Veri Seti | Konum | Kayıt | Boyut | Lisans |
| :--- | :--- | ---: | ---: | :--- |
{ds_table}

### Yerel Görsel Koleksiyonları

| Koleksiyon | Klasör | Dosya | Boyut |
| :--- | :--- | ---: | ---: |
{vis_table}

> **Kaynaklar ve Yeniden Üretim:** [Veri Kataloğu (`DATASET_CATALOG.md`)](./datasets/DATASET_CATALOG.md) · [Veri Manifesti (`MANIFEST.json`)](./datasets/MANIFEST.json) · [Görsel Manifesti (`VISUAL_CORPUS_MANIFEST.json`)](./assets/VISUAL_CORPUS_MANIFEST.json) · [Veri İndirme Betiği](./scripts/harvest_curriculum_data.py) · [Görsel İndirme Betiği](./scripts/harvest_visual_corpus.py)
"""

    monograph_rows = []
    for idx, m in enumerate(monographs, 1):
        monograph_rows.append(
            f"| **{idx:02d}** | [{m['title']}](./{m['rel_path']}) | {m['dept_name']} ({m['container_short']}) | {m['focus']} |"
        )
    monographs_table = "\n".join(monograph_rows)

    from generate_department_index import collect_departments
    all_depts = collect_departments()
    kind_counts = {k: sum(1 for d in all_depts if d['kind'] == k) for k in ('fakulte', 'myo', 'alan', 'sertifika', 'ortak')}
    unit_rows = '\n'.join(
        f"| [{CONTAINER_META[c]['title']}](./{c}/) | {sum(1 for d in all_depts if d['container'] == c)} | {CONTAINER_META[c]['summary']} |"
        for c in CANONICAL_CONTAINERS
    )

    from readme_visuals import build_readme_visuals
    visuals = build_readme_visuals()
    tr = lambda n: f"{n:,}".replace(",", ".")
    atlas_images = tr(visuals["images"])
    research_works = tr(visuals["works"])
    research_depts = tr(visuals["research_depts"])

    header = f"""<div align="center">

<a href="https://bahattinyunus.github.io/zehra-university/"><img src="assets/readme/hero.svg" alt="ZEHRA — Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası" width="100%" /></a>

# ZEHRA

**Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası**

Bir üniversitenin bütün bölümleri, aynı yedi kademeyle, tek bir açık haritada.<br/>
Dersler, kavram görselleri, güncel literatür ve kişisel çalışma masası; hesap açmadan, ücretsiz.

🇹🇷 **Türkçe** · [🇬🇧 English](./README.en.md) · [Yedek Giriş](./docs/index.html)

[![SİTEYİ AÇ](https://img.shields.io/badge/S%C4%B0TEY%C4%B0_A%C3%87-e2b96b?style=for-the-badge&logo=githubpages&logoColor=141a26)](https://bahattinyunus.github.io/zehra-university/)
[![BÖLÜMLER](https://img.shields.io/badge/B%C3%96L%C3%9CMLER-1a2231?style=for-the-badge)](https://bahattinyunus.github.io/zehra-university/bolumler/)
[![ATLAS](https://img.shields.io/badge/ATLAS-1a2231?style=for-the-badge)](https://bahattinyunus.github.io/zehra-university/atlas/)
[![ARAŞTIRMA](https://img.shields.io/badge/ARA%C5%9ETIRMA-1a2231?style=for-the-badge)](https://bahattinyunus.github.io/zehra-university/arastirma/)
[![ROTALAR](https://img.shields.io/badge/ROTALAR-1a2231?style=for-the-badge)](https://bahattinyunus.github.io/zehra-university/rotalar/)
[![MASAM](https://img.shields.io/badge/MASAM-1a2231?style=for-the-badge)](https://bahattinyunus.github.io/zehra-university/masam/)

[![Bütünlük ve Testler](https://github.com/bahattinyunus/zehra-university/actions/workflows/validate.yml/badge.svg?branch=main)](https://github.com/bahattinyunus/zehra-university/actions/workflows/validate.yml)
[![Yayın](https://github.com/bahattinyunus/zehra-university/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/bahattinyunus/zehra-university/actions/workflows/deploy-pages.yml)
[![Son güncelleme](https://img.shields.io/github/last-commit/bahattinyunus/zehra-university?style=flat-square&label=son%20g%C3%BCncelleme&color=7fd1c6&labelColor=141a26)](https://github.com/bahattinyunus/zehra-university/commits/main)
[![Yıldız](https://img.shields.io/github/stars/bahattinyunus/zehra-university?style=flat-square&label=y%C4%B1ld%C4%B1z&color=e2b96b&labelColor=141a26)](https://github.com/bahattinyunus/zehra-university/stargazers)
[![Çekirdek](https://img.shields.io/badge/%C3%A7ekirdek-v5.5-7fd1c6?style=flat-square&labelColor=141a26)](./CHANGELOG.md)
[![Lisans](https://img.shields.io/badge/lisans-MIT-e2b96b?style=flat-square&labelColor=141a26)](./LICENSE)

<br/>

<img src="assets/readme/stats.svg" alt="{total_containers} fakülte ve birim, {total_depts} bölüm ve alan, {total_course_modules} ders modülü, {total_monographs} araştırma monografı, {atlas_images} kavram görseli, {research_works} güncel çalışma" width="100%" />

<br/><br/>

> *“Eğer daha uzağı görebildiysem, bu benden önceki devlerin omuzlarında durduğum içindir.”*
> — **Sir Isaac Newton**

</div>

<img src="assets/readme/divider.svg" alt="" width="100%" />

## 🔤 ADIN ANLAMI

<div align="center">
<img src="assets/readme/acronym.svg" alt="ZEHRA: Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası" width="100%" />
</div>

**Zehra**, “ışık saçan, parlak” demektir. Ad her dilde aynı kalır; açılımı projenin beş sözünü taşır: düşünmeyi öğreten içerik, okurla etkileşim, kaynağı gösterilen bilgi, yol gösteren rotalar ve bütün alanları bir arada gösteren atlas.

## ✨ ZEHRA'DA NELER VAR?

<table>
<tr>
<td width="33%" valign="top">
<h3>🎓 {total_depts} bölüm, tek düzen</h3>
Mühendislikten ilahiyata, tıptan güzel sanatlara {total_containers} fakülte ve birim. Her bölüm aynı klasör ve kademe düzenini kullanır; bir alandan ötekine geçmek kolaydır.<br/><br/>
<a href="https://bahattinyunus.github.io/zehra-university/bolumler/"><b>Bölümleri gör →</b></a>
</td>
<td width="33%" valign="top">
<h3>📖 Ders okuyucu</h3>
Formüller, diyagramlar, okuma süresi, yazı boyutu, ders notu, kaydetme ve tamamlama. ← ve → tuşlarıyla kademeler arasında geçilir; dersler yazdırılabilir.<br/><br/>
<a href="https://bahattinyunus.github.io/zehra-university/fakulteler/"><b>Bir ders aç →</b></a>
</td>
<td width="33%" valign="top">
<h3>🖼️ Görsel atlas</h3>
Derslerin arasına yerleştirilmiş {atlas_images} kavram görseli; her birinin kısa açıklaması, kaynağı ve lisansı yanında.<br/><br/>
<a href="https://bahattinyunus.github.io/zehra-university/atlas/"><b>Atlası gez →</b></a>
</td>
</tr>
<tr>
<td width="33%" valign="top">
<h3>📡 Araştırma gündemi</h3>
{research_depts} bölüm için 2020'den beri en çok atıf alan {research_works} çalışma: yazar, dergi, atıf sayısı ve açık erişim bilgisiyle.<br/><br/>
<a href="https://bahattinyunus.github.io/zehra-university/arastirma/"><b>Literatüre bak →</b></a>
</td>
<td width="33%" valign="top">
<h3>🧭 Öğrenme rotaları</h3>
Bölümleri sırayla birbirine bağlayan altı disiplinlerarası yol; her biri bir sentez projesiyle biter ve ilerlemeni gösterir.<br/><br/>
<a href="https://bahattinyunus.github.io/zehra-university/rotalar/"><b>Rota seç →</b></a>
</td>
<td width="33%" valign="top">
<h3>🗂️ Çalışma masam</h3>
Tamamlanan dersler, notlar, haftalık hedef ve 16 haftalık çalışma takvimi. Kayıt yalnızca kendi cihazında durur; yedeği indirilebilir.<br/><br/>
<a href="https://bahattinyunus.github.io/zehra-university/masam/"><b>Masayı aç →</b></a>
</td>
</tr>
</table>

<div align="center">
<br/>
<img src="assets/readme/tiers.svg" alt="Yedi kademe: 00 Akademik Hazırlık ve Dil, 01 Temel Bilimler ve Giriş, 02 Alan Dersleri, 03 Seçmeli ve İleri Uygulama, 04 Araştırma ve Bitirme, 05 Lisansüstü ve Akademik Kariyer, 06 Sertifikasyon ve Endüstri Standartları" width="100%" />
</div>

## 📸 SİTEDEN KARELER

<table>
<tr>
<td width="50%" valign="top">
<a href="https://bahattinyunus.github.io/zehra-university/"><img src="assets/readme/ekran-ana-sayfa.webp" alt="ZEHRA ana sayfası" width="100%" /></a>
<p><b>Ana sayfa</b> — bölümlere, rotalara ve aramaya açılan kapı.</p>
</td>
<td width="50%" valign="top">
<a href="https://bahattinyunus.github.io/zehra-university/fakulteler/fen_fakultesi/fizik/"><img src="assets/readme/ekran-bolum.webp" alt="Fizik bölümü sayfası" width="100%" /></a>
<p><b>Bölüm sayfası</b> — yedi kademe, kavram görselleri ve güncel literatür.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://bahattinyunus.github.io/zehra-university/fakulteler/fen_fakultesi/fizik/"><img src="assets/readme/ekran-ders.webp" alt="Formül ve kavram görseli içeren bir ders" width="100%" /></a>
<p><b>Ders okuyucu</b> — formüller, görseller ve bölüm içi gezinme.</p>
</td>
<td width="50%" valign="top">
<a href="https://bahattinyunus.github.io/zehra-university/atlas/"><img src="assets/readme/ekran-atlas.webp" alt="Görsel atlas sayfası" width="100%" /></a>
<p><b>Görsel atlas</b> — kavramlar fakülte fakülte, açıklamalarıyla.</p>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="https://bahattinyunus.github.io/zehra-university/arastirma/"><img src="assets/readme/ekran-arastirma.webp" alt="Araştırma gündemi sayfası" width="100%" /></a>
<p><b>Araştırma gündemi</b> — alanda en çok atıf alan güncel çalışmalar.</p>
</td>
<td width="50%" valign="top">
<a href="https://bahattinyunus.github.io/zehra-university/rotalar/"><img src="assets/readme/ekran-rotalar.webp" alt="Öğrenme rotaları sayfası" width="100%" /></a>
<p><b>Rotalar</b> — altı disiplinlerarası öğrenme yolu.</p>
</td>
</tr>
</table>

<img src="assets/readme/divider.svg" alt="" width="100%" />

## 🧭 HIZLI ERİŞİM HARİTASI (İÇİNDEKİLER)

| Bölüm | Odak Alanı | Bölüm | Odak Alanı |
| :--- | :--- | :--- | :--- |
| 📜 [Manifesto](#-evrensel-akil-ve-bireysel-egemenlik-manifestosu) | Epistemik vizyon & bireysel egemenlik | 📚 [Akademik Atıf & Katkı](#-akademik-atif-citation) | BibTeX, katkı & MIT lisansı |
| 🏛️ [Polimatlar Panteonu](#%EF%B8%8F-büyük-düşünürler-ve-polimatlar-panteonu-the-polymath-pantheon) | 9 alanda büyük düşünürlerden seçkiler | ⏳ [Medeniyet Kronolojisi](#-epistemik-medeniyet-ve-bilim-kronolojisi) | Antik Çağ'dan Yapay Zeka Çağı'na |
| 🧠 [Zihinsel Modeller](#-zihinsel-modeller-ve-polimatik-düşünce-alet-çantasi) | 16 temel akıl yürütme ve karar modeli | 📜 [10 Epistemik Aksiyom](#-polimatin-10-epistemik-aksiyomu) | Polimatik düşünce ilkeleri |
| 🌟 [Polimat İlkeleri](#-tarihin-büyük-polimatlarinin-zihinsel-ilkeleri) | 6 tarihsel sentez ve düşünce modeli | 🛤️ [Öğrenme Rotaları](#%EF%B8%8F-disiplinlerarasi-polimatik-öğrenme-rotalari) | 6 yüksek kaldıraçlı sentez yolu |
| 📖 [Evrensel Disiplin Matrisi](#-the-universal-discipline-matrix-{total_depts}-bölüm--{total_tiers}-kademe) | 3 sütunlu açık erişim arşivi | 🔬 [{total_monographs} Master Monograf](#-zehra-ileri-akademik-ve-teknolojik-araştirma-monograflari-{total_monographs}-master-eser) | İleri düzey bilimsel araştırmalar |
| ⏱️ [Çalışma Metodolojisi](#-sistematik-öğrenme--bilişsel-kaldiraç-metodolojileri) | Deep Work, PKM, Feynman & haftalık ritim | 🗺️ [Yol Haritası & SSS](#%EF%B8%8F-proje-yol-haritasi-roadmap) | Fazlar, atıf (BibTeX) & katkı |
| 🎓 [Tüm Bölümler](./BOLUMLER.md) | A'dan Z'ye {total_depts} bölüm ve alan | 🌐 [Canlı Web Portalı](#-canli-web-portali) | Arama, ders okuyucu, formül & diyagram |

---

## 🌐 CANLI WEB PORTALI

> [!TIP]
> **Canlı site:** [https://bahattinyunus.github.io/zehra-university/](https://bahattinyunus.github.io/zehra-university/) · **Yansı adres:** [https://bahattinyunus.github.io/university-courses/](https://bahattinyunus.github.io/university-courses/)
> Her `main` gönderiminde GitHub Actions siteyi `apps/web/` klasöründen yeniden kurar. Dersler bu depodaki Markdown dosyalarından hazır HTML sayfaları olarak üretilir.

| Sayfa | Bağlantı | İçerik |
| :--- | :--- | :--- |
| Ana sayfa | [Aç →](https://bahattinyunus.github.io/zehra-university/) | Manifesto, kademeler, öğrenme rotaları, SSS |
| Tüm Bölümler | [Bölümler →](https://bahattinyunus.github.io/zehra-university/bolumler/) | A'dan Z'ye {total_depts} bölüm ve alan; lisans, ön lisans ve alan süzgeçleri, harf dizini |
| Fakülteler | [Fakülteler →](https://bahattinyunus.github.io/zehra-university/fakulteler/) | {total_containers} fakülte ve birim, bölüm içi arama |
| Monograflar | [Monograflar →](https://bahattinyunus.github.io/zehra-university/monograflar/) | Fakültelere göre araştırma raporları |
| Rotalar | [Rotalar →](https://bahattinyunus.github.io/zehra-university/rotalar/) | Altı rehberli yol, bölüm durakları ve sentez projeleri |
| Panteon | [Panteon →](https://bahattinyunus.github.io/zehra-university/panteon/) | Dokuz alanda düşünürlerden seçkiler |
| Metodoloji | [Metodoloji →](https://bahattinyunus.github.io/zehra-university/metodoloji/) | Zihinsel modeller ve çalışma ritmi |
| Çalışma Masam | [Masam →](https://bahattinyunus.github.io/zehra-university/masam/) | Tamamlanan dersler, devam eden bölümler, kaydedilenler, günlük seri ve ilerleme yedeği |
| Görsel Atlas | [Atlas →](https://bahattinyunus.github.io/zehra-university/atlas/) | Derslere yerleştirilen 1.386 kavram görseli ve kısa notlar, fakülte fakülte |
| Araştırma Gündemi | [Araştırma →](https://bahattinyunus.github.io/zehra-university/arastirma/) | 332 bölüm için 2020'den beri en çok atıf alan 3.316 çalışma; yazar, dergi, atıf ve açık erişim bilgisiyle |

`Ctrl K` ile bölüm, ders başlığı veya monograf arayın. Ders okuyucuda **Bu derste** bağlantıları, okuma süresi, yazı boyutu ayarı, **Kaydet** ve **Tamamlandı** düğmeleri vardır. İlerleme yalnızca kendi cihazınızda saklanır; **Çalışma Masam** sayfasından yedeğini indirip başka bir cihaza taşıyabilirsiniz. Bilgisayar, elektrik-elektronik ve endüstri mühendisliği 02 alan derslerinde dört soruluk **Bilgini kontrol et** bölümü bulunur; açıklamalı sonuç geçicidir, sertifika vermez.

Yerel geliştirme: `cd apps/web && bun install && bun run dev`. Ayrıntılar: [`apps/web/README.md`](./apps/web/README.md). Deponun klasör düzeni: [`docs/DEPO_YAPISI.md`](./docs/DEPO_YAPISI.md).

---

## 🎓 ÜNİVERSİTE BÖLÜMLERİ ODAKLI YAPI

Depo artık **üniversite bölümleri** etrafında düzenlenir. Üst klasörler gerçek akademik birimlerdir (fakülteler ve meslek yüksekokulları); içlerindeki her klasör bir **bölüm** ya da **programdır**. Üniversitelerde henüz bölümü açılmamış konular doğrudan **alan adıyla** yer alır. Yinelenen bölümler birleştirildi, yabancı ve kısaltmalı klasör adları Türkçe bölüm adlarına çevrildi.

> [!TIP]
> **Bütün bölümlerin tek listesi:** [`BOLUMLER.md`](./BOLUMLER.md) — A'dan Z'ye {total_depts} bölüm ve alan. Sitede: [Tüm Bölümler](https://bahattinyunus.github.io/zehra-university/bolumler/).

| Tür | Sayı | Nerede? |
| :--- | ---: | :--- |
| 🎓 **Lisans bölümleri** | {kind_counts['fakulte']} | Fakülte klasörleri (`muhendislik_fakultesi/`, `fen_fakultesi/`, `edebiyat_fakultesi/` …) |
| 📋 **Ön lisans programları** | {kind_counts['myo']} | `meslek_yuksekokullari/` |
| 🔬 **Henüz bölümü olmayan alanlar** | {kind_counts['alan']} | `disiplinlerarasi_alanlar/`, `savunma_ve_guvenlik_bilimleri/` |
| 🚀 **Sertifika programları** | {kind_counts['sertifika']} | `sertifika_programlari/` |
| 🧠 **Ortak dersler ve yetkinlikler** | {kind_counts['ortak']} | `ortak_dersler_ve_yetkinlikler/` |

| Fakülte / Birim | Bölüm | Kapsam |
| :--- | ---: | :--- |
{unit_rows}

Klasör yolu her yerde aynıdır: `<fakülte veya birim>/<bölüm>/<00–06 kademe>/<ders>.md`. Eski klasör adlarından yenilerine tam eşleme [`assets/legacy_paths.json`](./assets/legacy_paths.json) dosyasındadır; site eski adresleri yeni bölümlere yönlendirir.

---

## ✨ Yenilikler ve Hızlı Başlangıç

ZEHRA yalnızca okunabilir bir bilgi arşivi değil; içerik, uygulama ve kalite araçları birbirine bağlanan çalışan bir öğrenme sitesidir. Son geliştirme turunda eklenenler:

| Yenilik | Ne sağlıyor? |
| :--- | :--- |
| **🎓 Bölüm odaklı yapı** | Klasörler fakülte → bölüm düzenine geçti; [tüm bölümlerin A–Z listesi](./BOLUMLER.md) ve sitede [Tüm Bölümler](https://bahattinyunus.github.io/zehra-university/bolumler/) sayfası eklendi. |
| **🗂️ Çalışma masam** | [Kişisel pano](https://bahattinyunus.github.io/zehra-university/masam/): tamamlanan dersler, devam eden bölümler, kaydedilen dersler ve günlük seri. İlerleme hesap gerektirmez; yedek dosyasıyla cihazlar arasında taşınır. |
| **📖 Gelişmiş ders okuyucu** | Okuma süresi ve kelime sayısı, üç kademeli yazı boyutu, kaydırma ilerleme çubuğu ve içindekilerde bulunduğunuz bölümün vurgusu. |
| **📝 Ders notları ve haftalık hedef** | Her derse kendi notunu yaz; haftalık ders hedefi koy, 16 haftalık çalışma takvimini ve rotalardaki ilerlemeni [masada](https://bahattinyunus.github.io/zehra-university/masam/) izle. Notlar ve hedef de yedeğe dahildir. |
| **🖼️ Görsel atlas** | Her bölümün ilk dört kademesinde bir kavram görseli ve “Kavram Odağı” notu; tamamı [atlasta](https://bahattinyunus.github.io/zehra-university/atlas/). Künyeler: [assets/lessons/CREDITS.md](./assets/lessons/CREDITS.md). |
| **📡 Araştırma gündemi** | Her bölümün klasöründe `ARASTIRMA_GUNDEMI.md`: alanda 2020'den beri en çok atıf alan on çalışma ve okuma önerileri; 05 kademe derslerinde “Güncel Literatür Taraması”. Dizin: [ARASTIRMA_GUNDEMI.md](./ARASTIRMA_GUNDEMI.md), sitede [Araştırma](https://bahattinyunus.github.io/zehra-university/arastirma/). Kaynak: OpenAlex (CC0). |
| **🧩 Kavram dosyaları** | Her bölümün klasöründe `KAVRAM_DOSYASI.md`: bölümün çekirdek kavramlarının açıklaması, kavram haritası, komşu kavramlar ve çalışma soruları. Alfabetik dizin: [KAVRAM_SOZLUGU.md](./KAVRAM_SOZLUGU.md). Kaynak: Vikipedi (CC BY-SA 4.0). |
| **🔎 Öğrenme ve kanıt atölyesi** | [Türkçe çalışma rehberi](./OGRENME_VE_KANIT_ATOLYESI.md): tanım ve karşı örnek, iddia defteri, makale okuma, kaynak karşılaştırması, uygulama ve öz değerlendirme. Kavram dosyalarında kaynaklı derinleşme metinleri. |
| **🖨️ Yazdırma ve kısayollar** | Dersler açık zeminli, sade bir düzenle yazdırılır ya da PDF olarak kaydedilir; ← ve → tuşları kademeler arasında geçer; ana sayfada her gün başka bir **Günün bölümü** önerilir. |
| **🔗 Bağlantı denetimi ve site haritası** | [`check_links.py`](./scripts/check_links.py) depodaki bütün Markdown dosyalarının göreli bağlantılarını doğrular; yayın akışı arama motorları için `sitemap.xml` üretir. |
| **🧭 Rehberli öğrenme rotaları** | [Altı disiplinlerarası rota](https://bahattinyunus.github.io/zehra-university/rotalar/); her biri sıralı bölüm durakları ve bir sentez projesi sunar. |
| **✅ Açıklamalı bilgi kontrolü** | Bilgisayar, elektrik-elektronik ve endüstri mühendisliğinin `02` kademesinde dörder soruluk kontrol. Her yanıtın açıklaması vardır; sonuç geçicidir ve sertifika üretmez. |
| **🧪 Çözümlü örnekler ve atölyeler** | Mühendislikten hukuka, hemşirelikten gastronomiye 43 bölümdeki 112 adet `00–03` dersi; kuramı adım adım hesaplar, tasarım kararları ve uygulamayla birleştirir. |
| **🛡️ Kalite otomasyonu** | [`audit_content.py`](./scripts/audit_content.py) ders yapısını denetler ve editoryal öneriler üretir. Depo testleri, site testleri ve üretilen belge kontrolleri GitHub Actions'ta çalışır. |

**Kurulum yapmadan okuyun:** [canlı siteyi](https://bahattinyunus.github.io/zehra-university/) açın, bir [fakülte seçin](https://bahattinyunus.github.io/zehra-university/fakulteler/) veya [öğrenme rotasıyla](https://bahattinyunus.github.io/zehra-university/rotalar/) başlayın.

Yerel geliştirme için temel araçlarda Python 3.11+, sitede Bun yeterlidir:

```bash
git clone https://github.com/bahattinyunus/zehra-university.git
cd zehra-university

# Bilimsel örnek testinin bağımlılığı, depo bütünlüğü ve içerik denetimi
python -m pip install numpy==2.2.6
python -m unittest discover -s tests -v
python scripts/audit_content.py --strict --department bilgisayar_muhendisligi

# Site geliştirme sunucusu
cd apps/web
bun install
bun run dev

# Site testlerini apps/web/ içinde, başka bir terminalde çalıştırın
bun run test --maxWorkers=2
```

Tüm indeksleri ve iki README'yi depo kökünden `python scripts/manage_repo.py --build-all` ile yeniden üretin. Üretilen içerikleri değiştirmeden önce [`CONTRIBUTING.md`](./CONTRIBUTING.md) ve [`scripts/README.md`](./scripts/README.md) belgelerini okuyun.

---

## 📜 EVRENSEL AKIL VE BİREYSEL EGEMENLİK MANİFESTOSU

**ZEHRA**; sıradan bir ders notu arşivi veya pasif bir dokümantasyon havuzu değildir. **Yüksek Kaldıraçlı Bireyin (Solopreneur Polymath) Zihinsel Karargâhı, Bilişsel İşletim Sistemi ve Epistemik Sermaye Mimarisi**dir.

Bilginin hızla çoğaldığı ama derinliğin, odaklanmanın ve sentez gücünün aşındığı modern bilgi çağında, asıl üstünlük bilginin ham hacminde değil; onun **bütüncül kavranışında, felsefi temellendirilişinde, zihinsel modellerle sentezlenmesinde ve somut katma değere dönüştürülme mimarisindedir.**

Eğitimi tek tip kalıpların, hantal bürokratik duvarların ve dar uzmanlaşma tuzaklarının ötesine taşıyarak; **İslam Altın Çağı'nın polimatik dehasını, Rönesans'ın evrensel araştırma merakını ve modern bilişim çağının yüksek teknoloji disiplinini** tek bir epistemik çatı altında birleştiriyoruz.

> [!IMPORTANT]
> **Neden Bir "Akademik İşletim Sistemi"?**  
> Geleneksel eğitim modeli bireyi dar bir dikey koridora hapseder. ZEHRA ise her disiplini aynı 7-kademeli arayüzle (`00-06`) standartlaştırır; böylece bir yazılım mühendisi biyoinformatik veya hukuk teorisine, bir hekim makine öğrenmesi veya sistem mühendisliğine sıfır sürtünmeyle geçiş yapabilir.

---

## 🏛️ BÜYÜK DÜŞÜNÜRLER VE POLİMATLAR PANTEONU (THE POLYMATH PANTHEON)

<div align="center">
  <img src="assets/uaos_polymath_pantheon.jpg" alt="Büyük Düşünürler ve Polimatlar Panteonu" width="100%" />
  <sub><i>Büyük Düşünürler ve Polimatlar Panteonu: Tarihin evrensel dehalarından 9 epistemik alanda seçkin özdeyişler.</i></sub>
</div>

> *“Bütün bilimler birbirine bağlıdır; biri tam kavranmadan diğeri hakkıyla anlaşılamaz.”* — **Roger Bacon**

<details open>
<summary><b>1. 🧪 Bilim, Matematik ve Doğa Felsefesi</b></summary>
<br/>

*   > *“Matematik, doğanın gizli kalmış armonisini insan aklına tercüme eden ilahi dildir.”* — **Leonhard Euler**
*   > *“Matematik bilimlerin kraliçesi, sayılar teorisi ise matematiğin kraliçesidir.”* — **Carl Friedrich Gauss**
*   > *“Doğa kanunları öylesine kusursuz bir simetriye sahiptir ki, onları keşfetmek adeta bir ibadettir.”* — **Johannes Kepler**
*   > *“Fizikte önemli olan gerçeği bulmaktır, popüler olanı değil.”* — **Richard Feynman**
*   > *“Evren, matematiksel bir düşünceden ibarettir.”* — **Sir James Jeans**
*   > *“Bir kuramın güzelliği, onun doğruluğunun en güçlü kanıtıdır.”* — **Paul Dirac**
*   > *“Matematik esas olarak sabır olayıdır. Ezberleyerek değil, keşfederek anlamak gerekir.”* — **Cahit Arf**
*   > *“Bilim yapmak sadece zeka işi değildir; bilakis büyük bir tutku, disiplin ve fedakarlık gerektirir.”* — **Aziz Sancar**
*   > *“Hayatta hiçbir şeyden korkmayın, yalnızca anlamaya çalışın. Şimdi daha fazlasını anlama ve daha az korkma zamanıdır.”* — **Marie Curie**
*   > *“Bana bir dayanak noktası verin, dünyayı yerinden oynatayım.”* — **Arşimet (Archimedes)**
*   > *“Hakikati arayan kişi, okuduklarına hemen inanmamalı; aksine onları kendi aklı ve deneyiyle acımasızca sınamalıdır.”* — **İbn-i Heysem (Alhazen)**
*   > *“Doğadaki her simetri, arkasında bir korunum yasası gizler.”* — **Emmy Noether**

</details>

<details>
<summary><b>2. 👁️ Epistemoloji, Mantık ve Zihin Mimarisi</b></summary>
<br/>

*   > *“Zihin doldurulacak bir kap değil, tutuşturulacak bir meşaledir.”* — **Plutarkhos**
*   > *“Mantık, aklı hataya düşmekten koruyan bir terazi ve hakikatin mihenk taşıdır.”* — **İbn-i Sînâ**
*   > *“Aklını kullanma cesaretini göster! (Sapere Aude!)”* — **Immanuel Kant**
*   > *“Şüphe etmek düşünmektir; düşünmek ise var olmaktır.”* — **René Descartes**
*   > *“Dilimin sınırları, zihnimin evrenidir.”* — **Ludwig Wittgenstein**
*   > *“Hakikat arayışı, insanın kendi aklına ve vicdanına borçlu olduğu en asil vazifedir.”* — **İbn Rüşd (Averroes)**
*   > *“Özgürlük, aklın zorunlulukları kavraması ve ona göre eylemesidir.”* — **Baruch Spinoza**
*   > *“Bilim yanılabilir teorilerin cesurca öne sürülmesi ve onların acımasızca sınanması sürecidir.”* — **Karl Popper**
*   > *“Bildiğim tek şey, hiçbir şey bilmediğimdir.”* — **Sokrates**
*   > *“İlim, ilim bilmektir; ilim kendin bilmektir. Sen kendini bilmezsin, ya nice okumaktır.”* — **Yunus Emre**
*   > *“Hayatta en hakiki mürşit ilimdir, fendir.”* — **Mustafa Kemal Atatürk**

</details>

<details>
<summary><b>3. ⚙️ Mühendislik, Sibernetik ve Hesaplama Zekası</b></summary>
<br/>

*   > *“Makineler düşünebilir mi sorusu, denizaltılar yüzebilir mi sorusu kadar anlamsızdır.”* — **Edsger W. Dijkstra**
*   > *“Geleceği tahmin etmeye çalışma; geleceği kodla ve inşa et.”* — **Alan Kay**
*   > *“Entelektüel bir problemi çözmenin ilk adımı, onu çözülebilir alt bileşenlerine ayırmaktır.”* — **Claude Shannon**
*   > *“Mükemmellik, eklenecek bir şey kalmadığında değil, çıkarılacak bir şey kalmadığında elde edilir.”* — **Antoine de Saint-Exupéry**
*   > *“Bilgisayar bilimi, teleskopun astronomiyle ilişkisi neyse bilgisayarlarla o kadar ilgilidir; asıl mesele hesaplamanın doğasıdır.”* — **Hal Abelson**
*   > *“Yalnızca kısa bir mesafe ilerisini görebiliriz, ama orada yapılması gereken ne çok iş olduğunu açıkça fark ederiz.”* — **Alan Turing**
*   > *“Basit bir mekanizma tasarlamak karmaşık bir mekanizma tasarlamaktan yüz kat daha fazla zeka ister.”* — **El-Cezerî**
*   > *“Mühendislik, kaynakların sınırlı olduğu bir dünyada hayal gücünü gerçeğe dönüştürme disiplinidir.”* — **John von Neumann**
*   > *“Biz makineleri biçimlendiririz, sonra da makineler bizi biçimlendirir.”* — **Norbert Wiener**
*   > *“Analitik Motor, cebirin dokuma tezgahının çiçek ve yaprakları dokuduğu gibi, cebirsel örüntüleri dokur.”* — **Ada Lovelace**
*   > *“Hesaplama sanatının amacı sayılar değil, içgörüdür.”* — **Richard Hamming**
*   > *“Şu an benim zamanım geldiyse, insanlık için tasarladığım her şeyi gerçeğe dönüştüreceğim; gelecek benimdir.”* — **Nikola Tesla**

</details>

<details>
<summary><b>4. ⚔️ Strateji, İrade ve Bilişsel Disiplin (Stoic & Strategic Mastery)</b></summary>
<br/>

*   > *“Dış olayları kontrol edemezsin, ama kendi zihnini ve tepkilerini her an kontrol edebilirsin.”* — **Marcus Aurelius**
*   > *“Zorluklar olmasaydı, insanın büyüklüğü ve iradesi nasıl ortaya çıkardı?”* — **Epiktetos**
*   > *“Planlar hiçbir şeydir, lakin planlama her şeydir.”* — **Dwight D. Eisenhower**
*   > *“Stratejisi olmayan taktik, yenilgiden önceki son gürültüdür.”* — **Sun Tzu**
*   > *“Kendine hakim olan, tüm dünyaya hakim olur.”* — **Lao Tzu**
*   > *“Bin günlük eğitimle başlarsın, on bin günlük disiplinle ustalaşırsın.”* — **Miyamoto Musashi**
*   > *“Zihni sakinleştirmeden dünyayı fethedemezsiniz; en büyük savaş kendi dürtülerinizle yapılandır.”* — **Seneca**
*   > *“Beni öldürmeyen şey, beni daha güçlü kılar.”* — **Friedrich Nietzsche**
*   > *“Savaşta kuvvetten çok muhakeme, hırstan çok sükunet kazandırır.”* — **Carl von Clausewitz**
*   > *“İmkanın sınırını görmek için imkansızı denemek gerekir.”* — **Fatih Sultan Mehmet**
*   > *“Rüzgar mumu söndürür ama yangını körükler; kırılgan olmayan sistemler kaostan beslenir.”* — **Nassim Nicholas Taleb**

</details>

<details>
<summary><b>5. 🌌 Kozmoloji, Evren ve Varlık Düzeni</b></summary>
<br/>

*   > *“Bir yerlerde inanılmaz bir şey keşfedilmeyi bekliyor.”* — **Carl Sagan**
*   > *“Evren hakkındaki en anlaşılmaz şey, onun anlaşılabilir olmasıdır.”* — **Albert Einstein**
*   > *“Ayaklarınızın altına değil, yıldızlara bakın. Gördüğünüz şeylerin mantığını anlamaya ve evrenin neden var olduğunu kavramaya çalışın.”* — **Stephen Hawking**
*   > *“Göklerin ilmi aklın kanatlarıdır; insan yıldızlara baktıkça kendi hakiki yerini idrak eder.”* — **Ali Kuşçu**
*   > *“Hakikat zamanın kızıdır; otoritenin değil.”* — **Giordano Bruno**
*   > *“Düşünce, bir kıvılcımdan ibarettir sonsuz karanlıkta; lakin her şeyi aydınlatan da o kıvılcımdır.”* — **Henri Poincaré**
*   > *“Sen okyanusta bir damla değil, bir damlanın içindeki koca okyanussun.”* — **Mevlânâ Celâleddîn-i Rûmî**

</details>

<details>
<summary><b>6. 🎨 Estetik, Sanat ve Yaratıcı Deha</b></summary>
<br/>

*   > *“Sanat, doğanın gizemlerini keşfetme ve görünmeyeni görünür kılma çabasıdır.”* — **Leonardo da Vinci**
*   > *“Sanat, ruhlarımızdaki günlük hayatın tozunu silip süpürür.”* — **Pablo Picasso**
*   > *“Güzellik, hakikatin parıltısıdır.”* — **Platon**
*   > *“Taşın içindeki heykeli görüyorum; tek yapmam gereken fazlalıkları yontup onu özgür bırakmak.”* — **Michelangelo**
*   > *“Bilmek yetmez, uygulamalıyız. İstemek yetmez, yapmalıyız.”* — **Johann Wolfgang von Goethe**
*   > *“Sanatçı, doğanın kölesi değil, onun sırdaşı ve tamamlayıcısıdır.”* — **John Ruskin**
*   > *“Her bir eserimi, sanki sonsuzluğa mühür vurur gibi sabır, ölçü ve aşkla inşa ettim.”* — **Mimar Sinan**

</details>

<details>
<summary><b>7. 📜 Medeniyet, Tarihsel Dinamikler ve Toplum Kuramı</b></summary>
<br/>

*   > *“Coğrafya kaderdir; lakin toplumların yükselişi ve çöküşü adalet, asabiyet ve üretim dengesine bağlıdır.”* — **İbn-i Haldun**
*   > *“Tarih, geleceğin haritasını geçmişin ışığıyla çizen en büyük kılavuzdur.”* — **Alexis de Tocqueville**
*   > *“İnsan, kendi yarattığı kurumların tutsağı olmamak için sürekli sorgulayan varlıktır.”* — **Max Weber**
*   > *“İşbölümü ve uzmanlaşma insanlığın zenginliğini artırır; lakin sentez gücü o zenginliğe ruh verir.”* — **Adam Smith**
*   > *“Medeniyetler dışarıdan fethedilmeden önce içeriden çözülürler.”* — **Arnold Toynbee**
*   > *“Geçmişini bilmeyen toplumlar, geleceğin rüzgarında savrulmaya mahkumdur.”* — **Halil İnalcık**

</details>

<details>
<summary><b>8. 🧬 Biyoloji, Yaşamın Kodu ve Adaptasyon</b></summary>
<br/>

*   > *“Hayatta kalanlar en güçlüler ya da en zekiler değil; değişime en hızlı ayak uydurabilenlerdir.”* — **Charles Darwin**
*   > *“Yaşam, entropinin kaosuna karşı düzen ve bilgi inşa etme sanatıdır.”* — **Erwin Schrödinger**
*   > *“Doğa acele etmez, yine de her şey vaktinde tamamlanır.”* — **Lao Tzu**
*   > *“Hücrelerimizin her birinde milyarlarca yıllık evrimsel mirasın şifresi saklıdır.”* — **Francis Crick**
*   > *“Biyoloji mühendislik haline geldiğinde, yaşamın kendisi programlanabilir bir yazılıma dönüşür.”* — **Jennifer Doudna**

</details>

<details>
<summary><b>9. 🚀 Solopreneur Kaldıraç, Özgün Bilgi ve Bağımsız Üretim</b></summary>
<br/>

*   > *“İzin gerektirmeyen kaldıraçlar — kod ve medya — siz uyurken bile sizin için çalışan ordulardır.”* — **Naval Ravikant**
*   > *“Dünyadaki en değerli beceri, kimsenin size öğretemeyeceği özgün bilgiyi (specific knowledge) inşa etmektir.”* — **Paul Graham**
*   > *“Alanınızda gerçekten önemli problemler üzerinde çalışmıyorsanız, neden zamanınızı harcıyorsunuz?”* — **Richard Hamming**
*   > *“Rekabet kaybedenler içindir; gerçek değer, kimsenin inşa etmeye cesaret edemediği tekil sentezlerden doğar.”* — **Peter Thiel**
*   > *“Aletleriniz zihninizin bisikleti olduğunda, tek bir birey koca bir enstitüye bedel olur.”* — **Steve Jobs**

</details>


---

## ⏳ EPİSTEMİK MEDENİYET VE BİLİM KRONOLOJİSİ

<div align="center">
  <img src="assets/uaos_civilization_timeline.jpg" alt="Epistemik Medeniyet ve Bilim Kronolojisi" width="100%" />
  <sub><i>Antik Çağ'dan Polimatik Yapay Zeka Çağı'na kesintisiz 5.000 yıllık bilim ve medeniyet nehri.</i></sub>
</div>

ZEHRA bilgi mimarisi, insanlığın beş bin yıllık birikimini kesintisiz bir akıl zinciri olarak görür:

| Dönem | Tarih Aralığı | Epistemik Kırılma | Öncü Polimatlar & Kurumlar |
| :--- | :---: | :--- | :--- |
| **Antik Çağ & Klasik Bilgelik** | MÖ 3000 – MS 500 | Geometri, biçimsel mantık, tıp etiği, devlet felsefesi | Thales, Pisagor, Hipokrat, Sokrates, Platon, Aristoteles, Öklid, Arşimet |
| **İslam Altın Çağı & Beytü'l-Hikme** | 8. – 14. Yüzyıl | Cebir, algoritmik düşünce, deneysel optik, sibernetik mekanizmalar, tarih sosyolojisi | El-Hârizmî, El-Kindî, El-Fârâbî, İbn-i Heysem, El-Bîrûnî, İbn-i Sînâ, El-Cezerî, İbn-i Haldun |
| **Rönesans & Bilimsel Devrim** | 15. – 17. Yüzyıl | Gözlemsel astronomi, kalkülüs, mekanik yasalar, sanat-bilim sentezi | Ali Kuşçu, Leonardo da Vinci, Mimar Sinan, Kopernik, Galileo, Kepler, Descartes, Newton, Leibniz |
| **Aydınlanma & Endüstriyel Çağ** | 18. – 19. Yüzyıl | Termodinamik, elektromanyetizma, evrim teorisi, modern kimya ve iktisat | Euler, Gauss, Lavoisier, Faraday, Maxwell, Darwin, Mendel, Ada Lovelace, Nikola Tesla |
| **Kuantum & Bilişim Çağı** | 20. Yüzyıl | Görelilik, kuantum mekaniği, hesaplama kuramı, enformasyon teorisi, moleküler biyoloji | Einstein, Dirac, Turing, von Neumann, Shannon, Wiener, Feynman, Cahit Arf, Aziz Sancar |
| **Polimatik Yapay Zeka Çağı (ZEHRA)** | 21. Yüzyıl | Büyük dil modelleri, nöroteknoloji, sentetik biyoloji, kuantum hesaplama ve bireysel kaldıraç | Açık bilim toplulukları, otonom araştırma sistemleri ve Solopreneur Polymath mimarisi |

---

## 🌟 TARİHİN BÜYÜK POLİMATLARININ ZİHİNSEL İLKELERİ

Evrensel dehaların düşünme ve üretme yöntemleri, bu repo mimarisinin ilham kaynağıdır:

```mermaid
graph TD
    subgraph "Leonardo da Vinci Prensipleri"
        L1["Curiosità<br/>(Doyumsuz Merak)"]
        L2["Dimostrazione<br/>(Deneyimle Sınama)"]
        L3["Sensazione<br/>(Duyusal Keskinlik)"]
        L4["Sfumato<br/>(Belirsizliği Kucaklama)"]
        L5["Arte/Scienza<br/>(Mantık & Hayal Dengesi)"]
        L6["Corporalita<br/>(Beden & Zihin Uyumu)"]
        L7["Connessione<br/>(Sistemik Bağlantısallık)"]
    end
```

*   **1. Leonardo da Vinci Modeli (Bütüncül Görsel & Mekanik Zeka):**
    *   *Curiosità:* Yaşam boyu kesintisiz öğrenme ve çocuksu merakı kaybetmeme.
    *   *Dimostrazione:* Bilgiyi deneyim ve pratik aracılığıyla test etme; dogmaları reddetme.
    *   *Connessione:* Görünüşte alakasız alanlar (anatomi, hidrolik, resim, müzik, harp sanatı) arasında yapısal örüntüler kurma.
*   **2. İbn-i Sînâ Modeli (Ansiklopedik Epistemoloji & Sentez):**
    *   Tıbbi gözlem ile Aristo mantığını ve metafiziği sentezleyerek dönemin tüm bilgisini *El-Kânûn fî't-Tıbb* ve *Kitâbü'ş-Şifâ* ile modülerleştirdi.
*   **3. El-Bîrûnî Modeli (Karşılaştırmalı Ampirik Doğrulama):**
    *   Astronomi, jeodezi, farmakoloji ve kültür tarihini önyargısız gözlem, hassas ölçüm ve çapraz kaynak doğrulamasıyla birleştirdi.
*   **4. Gottfried Wilhelm Leibniz Modeli (Evrensel Karakteristika):**
    *   Matematiksel kalkülüsü, felsefi monadolojiyi ve ikili sayı sistemini (binary) tek bir evrensel sembolik dil potasında eritti.
*   **5. Johann Wolfgang von Goethe Modeli (Morfolojik Düşünce):**
    *   Edebiyat şaheserleri üretirken aynı zamanda bitki morfolojisi, anatomi ve renk teorisi üzerine çığır açan bilimsel eserler verdi.
*   **6. Nikola Tesla Modeli (Zihinsel Simülasyon & Prototipleme):**
    *   Fikirleri fiziksel olarak üretmeden önce zihninde 3 boyutlu çalıştırıp aşınma paylarına kadar test etme yeteneği.

---

## 🧠 ZİHİNSEL MODELLER VE POLİMATİK DÜŞÜNCE ALET ÇANTASI

<div align="center">
  <img src="assets/uaos_mental_models.jpg" alt="Zihinsel Modeller ve Polimatik Düşünce Alet Çantası" width="100%" />
  <sub><i>Polimatik Düşünce Alet Çantası: İlk İlkeler prizması, Bayesci denge ve ikinci dereceden etki dalgaları.</i></sub>
</div>

Modern polimatın karar alma, problem çözme ve sistem tasarımı için kullandığı 16 temel akıl yürütme modeli:

| # | Zihinsel Model | Açıklama | Temsilci Düşünür |
| :---: | :--- | :--- | :--- |
| **01** | **First Principles (İlk İlkeler)** | Bir problemi kabullerden değil, temel doğa gerçeklerinden sıfırdan kurma | Aristoteles, Elon Musk |
| **02** | **Second-Order Thinking** | "Ve sonra ne olacak?" sorusuyla kararların dolaylı ve uzun vadeli sonuçlarını analiz etme | Howard Marks, Frédéric Bastiat |
| **03** | **Inversion (Tersine Çevirme)** | Başarıyı nasıl elde edeceğini değil, başarısızlıktan nasıl kaçınacağını planlama | Carl Jacobi, Charlie Munger |
| **04** | **Systems Thinking (Sistem Düşüncesi)** | Parçaları tekil değil, geri besleme döngüleri ve gecikmeler üzerinden anlama | Norbert Wiener, Donella Meadows |
| **05** | **Occam's Razor (Ockham'ın Usturası)** | Eşit geçerlilikteki hipotezlerden en az varsayım içerenini tercih etme | William of Ockham |
| **06** | **Antifragility (Antikırılganlık)** | Şok, belirsizlik ve stres altında kırılmak yerine güçlenen yapılar inşa etme | Nassim Nicholas Taleb |
| **07** | **Pareto İlkesi (80/20 Kuralı)** | Sonuçların %80'inin girdilerin %20'sinden kaynaklandığı yüksek kaldıraç odağı | Vilfredo Pareto |
| **08** | **Circle of Competence** | Gerçekte bildiğin ile bildiğini sandığın arasındaki sınırı dürüstçe çizme | Warren Buffett, Richard Feynman |
| **09** | **Bayesian Updating** | Yeni kanıtlar geldikçe inanç ve hipotez olasılıklarını sistematik olarak güncelleme | Thomas Bayes, Pierre-Simon Laplace |
| **10** | **Game Theory & Nash Dengesi** | Çok aktörlü stratejik ortamlarda teşvikleri ve denge noktalarını modelleme | John von Neumann, John Nash |
| **11** | **Entropi & Termodinamik Sınır** | Her sistemin bakım ve enerji girişi olmadan düzensizliğe sürüklendiğini kavrama | Rudolf Clausius, Ludwig Boltzmann |
| **12** | **Lindy Etkisi** | Yüzyıllardır ayakta kalan fikir, kitap ve ilkelerin gelecekte de kalıcı olma olasılığı | Benoit Mandelbrot, Nassim Taleb |
| **13** | **Harita Bölge Değildir** | Her model ve soyutlama gerçeğin basitleştirilmiş bir temsilidir; sınırları unutulmamalıdır | Alfred Korzybski |
| **14** | **Chesterton'ın Çiti** | Bir kurumun veya kuralın neden var olduğunu anlamadan onu yıkmaktan kaçınma | G. K. Chesterton |
| **15** | **Kaldıraç ve Bileşik Etki** | Kod, medya, bilgi ve sermayenin zaman içinde üstel büyüme üreten bileşik dinamikleri | Arşimet, Naval Ravikant |
| **16** | **Yanlışlanabilirlik (Falsifiability)** | Bir iddianın bilimsel olabilmesi için hangi deneyle çürütülebileceğinin tanımlı olması | Karl Popper |

---

## 📜 POLİMATIN 10 EPİSTEMİK AKSİYOMU

1. **Aksiyom I — Evrensel Bütünlük:** Hiçbir disiplin izole bir ada değildir; tüm bilimler, sanatlar ve teknikler aynı hakikat ağacının dallarıdır.
2. **Aksiyom II — İlk Prensipler Sadakati:** Ezberlenmiş analogiler yerine sistemin en temel aksiyomlarına inerek düşünün.
3. **Aksiyom III — Bimodal Yetkinlik:** Sol beynin analitik kesinliği (kod, matematik, fizik) ile sağ beynin sentetik derinliğini (felsefe, estetik, dil) birleştirin.
4. **Aksiyom IV — Yüksek Kaldıraç:** Zamanınızı sıfır marjinal maliyetle çoğaltılabilen bilgi, kod, medya ve sistem sermayesine yatırın.
5. **Aksiyom V — Antikırılgan Zihin:** Hataları felaket değil, veri kaynağı olarak konumlandırın; belirsizlikten güç kazanın.
6. **Aksiyom VI — Pratik Olmayan Bilgi Ölüdür:** Sadece tüketici değil, daima prototipleyen, üreten ve inşa eden bir solopreneur olun.
7. **Aksiyom VII — Zihinsel Netlik ve Sadelik:** Bir fikri 10 yaşındaki bir çocuğa basitçe anlatamıyorsanız, onu henüz tam kavramamışsınızdır.
8. **Aksiyom VIII — Stoik Zihinsel Hakimiyet:** Dış gürültüyü, sosyal onay arayışını ve geçici dikkat tuzaklarını susturun; derin odaklanmaya (Deep Work) sığının.
9. **Aksiyom IX — Sürekli Not Alma ve İkinci Beyin:** Zihninizi depolama alanı değil, fikir üretme fabrikası olarak kullanın; bilginizi bağlamsal bir ağda arşivleyin.
10. **Aksiyom X — Alçakgönüllü Merak:** Ne kadar çok bilirseniz bilin, bilmediklerinizin okyanusunda bir damla olduğunuzu unutmayın.

---

## 🛤️ DİSİPLİNLERARASI POLİMATİK ÖĞRENME ROTALARI

<div align="center">
  <img src="assets/uaos_learning_tracks.jpg" alt="Disiplinlerarası Polimatik Öğrenme Rotaları" width="100%" />
  <sub><i>Disiplinlerarası Polimatik Öğrenme Rotaları: 6 yüksek kaldıraçlı sentez yolunun göksel yıldız haritası.</i></sub>
</div>

Tek bir fakülteye sıkışmadan, yüksek kaldıraçlı sentez becerisi kazanmak isteyenler için ZEHRA içindeki doğrudan bağlantılı 6 örnek polimatik rota:

| Rota | Hedef Profil | Önerilen Disiplin Zinciri (Doğrudan Erişim) |
| :--- | :--- | :--- |
| **🤖 1. Yapay Zeka & Bilişsel Sistemler** | AI Mimarisi & AGI Araştırmacısı | [Matematik](./fen_fakultesi/matematik/) ➔ [Bilgisayar Müh.](./muhendislik_fakultesi/bilgisayar_muhendisligi/) ➔ [Yapay Zeka & Veri Müh.](./muhendislik_fakultesi/yapay_zeka_ve_veri_muhendisligi/) ➔ [BCI](./disiplinlerarasi_alanlar/beyin_bilgisayar_arayuzu/) ➔ [Psikoloji](./edebiyat_fakultesi/psikoloji/) ➔ [Felsefe](./edebiyat_fakultesi/felsefe/) |
| **🚀 2. Uzay, Havacılık & İleri Enerji** | Derin Teknoloji (Deep-Tech) Mühendisi | [Fizik](./fen_fakultesi/fizik/) ➔ [Astronomi & Uzay](./fen_fakultesi/astronomi_ve_uzay_bilimleri/) ➔ [Havacılık & Uzay Müh.](./muhendislik_fakultesi/havacilik_ve_uzay_muhendisligi/) ➔ [Kontrol & Otomasyon](./muhendislik_fakultesi/kontrol_ve_otomasyon_muhendisligi/) ➔ [Nükleer Enerji](./muhendislik_fakultesi/nukleer_enerji_muhendisligi/) ➔ [Uzay Madenciliği](./disiplinlerarasi_alanlar/uzay_madenciligi_ve_lojistigi/) |
| **🛡️ 3. Siber Egemenlik & Stratejik Savunma** | Siber Savunma & Kriptografi Uzmanı | [Yazılım Müh.](./muhendislik_fakultesi/yazilim_muhendisligi/) ➔ [Siber Güvenlik Müh.](./muhendislik_fakultesi/siber_guvenlik_muhendisligi/) ➔ [Kuantum Kriptografi](./disiplinlerarasi_alanlar/kuantum_iletisim_ve_kriptografi/) ➔ [Elektronik Harp](./savunma_ve_guvenlik_bilimleri/siber_savunma_ve_elektronik_harp/) ➔ [OSINT İleri](./savunma_ve_guvenlik_bilimleri/acik_kaynak_istihbarati/) ➔ [Hukuk & AI Etiği](./disiplinlerarasi_alanlar/hukuk_ve_yapay_zeka_etigi/) |
| **🧬 4. Biyoteknoloji & Longevity** | Hesaplamalı Biyoloji & Hassas Tıp | [Biyoloji](./fen_fakultesi/biyoloji/) ➔ [Kimya](./fen_fakultesi/kimya/) ➔ [Moleküler Biyoloji](./fen_fakultesi/molekuler_biyoloji_ve_genetik/) ➔ [Biyoinformatik](./disiplinlerarasi_alanlar/biyoinformatik/) ➔ [Biyomedikal Müh.](./muhendislik_fakultesi/biyomedikal_muhendisligi/) ➔ [Bio-Hacking & Longevity](./disiplinlerarasi_alanlar/uzun_omur_bilimi/) ➔ [Tıp](./tip_ve_saglik_bilimleri/tip/) |
| **💼 5. Solopreneur Kaldıraç & Fintek** | Bağımsız Kurucu & Sistem Stratejisti | [İktisat](./iktisadi_ve_idari_bilimler_fakultesi/iktisat/) ➔ [Finans Müh.](./muhendislik_fakultesi/finans_muhendisligi/) ➔ [Fintek AI](./disiplinlerarasi_alanlar/finansal_teknolojiler/) ➔ [Blokzincir & Web3](./disiplinlerarasi_alanlar/blokzincir_ve_web3/) ➔ [Monk Mode](./ortak_dersler_ve_yetkinlikler/monk_mode_disiplin_sistemi/) ➔ [Müzakere & İkna](./ortak_dersler_ve_yetkinlikler/muzakere_ve_ikna_sanati/) |
| **🏛️ 6. Medeniyet, Estetik & Mekân** | Tasarım Filozofu & Kültürel Mimar | [Tarih](./edebiyat_fakultesi/tarih/) ➔ [Zihin Mimarisi](./ortak_dersler_ve_yetkinlikler/zihin_mimarisi/) ➔ [Mimarlık](./mimarlik_fakultesi/mimarlik/) ➔ [Şehir & Bölge Planlama](./mimarlik_fakultesi/sehir_ve_bolge_planlama/) ➔ [Endüstriyel Tasarım](./mimarlik_fakultesi/endustriyel_tasarim/) ➔ [Sanat Tarihi](./edebiyat_fakultesi/sanat_tarihi/) |

---

## 📖 THE UNIVERSAL DISCIPLINE MATRIX ({total_depts} BÖLÜM / {total_tiers} KADEME)

<div align="center">
  <img src="assets/uaos_discipline_matrix.jpg" alt="Evrensel Disiplin Matrisi — Göksel Kütüphane Mandalası" width="100%" />
  <sub><i>Evrensel Disiplin Matrisi: {total_containers} tematik konteyneri ve {total_depts} disiplini tek merkezde birleştiren göksel kütüphane.</i></sub>
</div>

Her fakülte başlığına tıklayarak bölümlerini açın. Tam liste [SUMMARY.md](./SUMMARY.md) dosyasında.

"""

    # Build container sections
    body = ""
    for folder in CANONICAL_CONTAINERS:
        meta = CONTAINER_META[folder]
        title = meta['title']
        quotes = meta['quotes']
        container_path = os.path.join(ROOT_DIR, folder)
        if not os.path.exists(container_path):
            continue

        depts = sorted([d for d in os.listdir(container_path) if os.path.isdir(os.path.join(container_path, d)) and not d.startswith('.')])
        if not depts:
            continue

        section = f"<details>\n<summary><b>{title}</b> · {len(depts)} bölüm</summary>\n<br/>\n\n"
        for q in quotes[:2]:
            section += f"> *{q}*\n\n"

        section += "|   |   |   |\n"
        section += "| :--- | :--- | :--- |\n"

        cols = 3
        for i in range(0, len(depts), cols):
            row_depts = depts[i:i+cols]
            row_cells = []
            for d in row_depts:
                dept_name = format_dept_name(d)
                link = f"[{dept_name}](./{folder}/{d}/)"
                row_cells.append(link)
            while len(row_cells) < cols:
                row_cells.append(" ")
            section += f"| {' | '.join(row_cells)} |\n"

        section += f"\n[Fakülte ana sayfası →](./{folder}/README.md)\n\n</details>\n\n"
        body += section

    footer = f"""## 🔬 ZEHRA İLERİ AKADEMİK VE TEKNOLOJİK ARAŞTIRMA MONOGRAFLARI ({total_monographs} MASTER ESER)

<div align="center">
  <img src="assets/uaos_monographs_lab.jpg" alt="ZEHRA İleri Araştırma Laboratuvarı" width="100%" />
  <sub><i>ZEHRA Sınır Araştırma Laboratuvarı: Kuantum hesaplama, CRISPR/biyoloji ve yapay zeka monografları.</i></sub>
</div>

Her biri alanın en ileri matematiksel, algoritmik ve kuramsal sınırlarını ele alan, LaTeX denklemleri, Mermaid mimari diyagramları, kanonik kaynakçalar ve somut referans algoritmalar içeren {total_monographs} başyapıt araştırma monografı:

| No | Araştırma Monografı | Disiplin & Konteyner | Odak Alanı & Temel Modeller |
| :---: | :--- | :--- | :--- |
{monographs_table}

---

## 🧠 SİSTEMATİK ÖĞRENME & BİLİŞSEL KALDIRAÇ METODOLOJİLERİ

<div align="center">
  <img src="assets/uaos_cognitive_leverage.jpg" alt="Sistematik Öğrenme ve Bilişsel Kaldıraç" width="100%" />
  <sub><i>Bilişsel Kaldıraç Mimarisi: Arşimet kaldıracı, Zettelkasten bilgi ağı ve derin odaklanma disiplini.</i></sub>
</div>

Bu kütüphanedeki verimi en üst düzeye çıkarmak için kanıtlanmış bilişsel metodolojileri uygulayın:

*   **Zettelkasten & İkinci Beyin (PKM):** Notlarınızı izole depolamak yerine çift yönlü bağlantılarla (bidirectional links) birbirine bağlayarak disiplinlerarası yeni sentezler üretin.
*   **Feynman Tekniği:** Bir konuyu gerçekten anlamak için, onu en temel diliyle, analojilerle ve karmaşık terimlerden arındırarak 10 yaşındaki birine anlatır gibi açıklayın.
*   **Aralıklı Tekrar (Spaced Repetition & Anki):** Belleğin Ebbinghaus unutma eğrisini yenmek için bilgiyi genişleyen zaman aralıklarında aktif olarak geri çağırın (active recall).
*   **İlk Prensiplerden Çözümleme (First Principles):** Karmaşık sistemleri en temel doğrularına ve fizik kanunlarına indirgeyip sıfırdan inşa edin.
*   **Derin Çalışma (Deep Work & Monk Mode):** Dikkat dağıtıcı uyaranları tamamen susturarak bilişsel akış (Flow State) durumunda kesintisiz odak blokları oluşturun.
*   **Solopreneur Kaldıraç Matrisi:** Öğrendiğiniz her soyut teoriyi, sıfır marjinal maliyetle çoğaltılabilen yazılıma, açık kaynak araca veya dijital esere dönüştürün.

### ⏱️ Haftalık Polimatik Çalışma Ritmi (Örnek Şablon)

| Zaman Bloğu | Odak Modu | ZEHRA Kademesi | Somut Üretim Hedefi |
| :--- | :--- | :---: | :--- |
| **Pazartesi – Çarşamba (Sabah)** | Deep Work (90+90 dk) | `01` – `02` | Ana dikey disiplinde kuram, problem çözümü ve kod/laboratuvar pratiği |
| **Perşembe – Cuma (Sabah)** | Sentez & Prototipleme | `03` – `04` | Açık kaynak PoC, simülasyon veya araştırma monografı taslağı |
| **Cumartesi (Sabah)** | Yatay Polimatik Keşif | `00` – `01` | İkincil bir fakülteden (felsefe, hukuk, biyoloji, iktisat) çapraz okuma |
| **Pazar (Akşam)** | Arşivleme & Retrospektif | `05` – `06` | Zettelkasten bağlantıları, Anki kartları ve haftalık bilgi denetimi |

### 🏛️ Uzmanlık Geometrisi & 4 Kaldıraç Katmanı

| Uzmanlık Profili | Yapısı | ZEHRA Karşılığı | Stratejik Avantajı |
| :--- | :--- | :--- | :--- |
| **I-Tipi (Dar Uzman)** | Tek dikey sütun | 1 Disiplin (`00–06`) | Standart kurumsal rol; teknolojik kırılmalara karşı kırılgan |
| **T-Tipi (Genelci Uzman)** | 1 derin dikey + geniş yatay | 1 Ana + 5 Yardımcı (`00–01`) | Disiplinlerarası iletişim ve sistem mimarisi kurma gücü |
| **Π-Tipi (Çift Çekirdekli Polimat)** | 2 derin dikey + geniş yatay | 2 Tam Disiplin (`00–06`) + Sentez | Alanların kesişiminde tekel değer üretimi (ör. Yapay Zeka × Biyoloji) |
| **M-Tipi (Solopreneur Polymath)** | Çoklu derin sütun + otomasyon | 3+ Disiplin + CLI & Araştırma | Tek başına bir Ar-Ge enstitüsü ve ürün stüdyosu ölçeğinde çıktı |

> [!NOTE]
> **4 Kaldıraç Katmanı:** Bilgi tek başına statiktir; kaldıraçla birleştiğinde üstel etki doğurur. ZEHRA çıktılarınızı şu dört eksende somutlaştırın: **1) Kod & Otomasyon** (sıfır marjinal maliyetli yazılımlar), **2) Açık Bilim & Medya** (monograflar, teknik makaleler, eğitim serileri), **3) Epistemik Sermaye** (Zettelkasten ağları ve patent/standart üretimi), **4) Topluluk & Kurumsal Mimari** (açık kaynak ekosistemler).

---

## 🗺️ PROJE YOL HARİTASI (ROADMAP)

- [x] **Faz 1:** Temel mühendislik ve bilim disiplinlerinin 7-kademeli iskeletinin oluşturulması.
- [x] **Faz 2:** Universal Discipline Matrix ({total_depts} Akademik Alan / {total_tiers} Kademe) entegrasyonu.
- [x] **Faz 3:** CI/CD otomatik repo bütünlüğü ve indeks doğrulama test hattı (`.github/workflows/validate.yml`).
- [x] **Faz 4:** Polimatik zihinsel modeller, düşünürler panteonu ve felsefi aksiyomların mimariye kazandırılması.
- [x] **Faz 5:** İnteraktif CLI arama ve ağaç görselleştirme motoru (`scripts/search_curriculum.py`) ve {total_monographs} derin akademik araştırma monografı (`assets/curriculum_index.json`).
- [x] **Faz 6:** Tüm fakülteler için monograflar ve fakülte portalları.
- [x] **Faz 7:** {total_containers}/{total_containers} birimde 7/7 tam kademeli (`00–06`) {full_tier_depts} amiral portal, {total_course_modules} ders modülü, v5.5 Bilgi Gezgini ve gelişmiş CLI modül arama motoru.
- [x] **Faz 8:** Yeni site (`apps/web/`), hazır ders sayfaları, ders başlığında arama ve cihazda ilerleme takibi.
- [ ] **Faz 9 (devam ediyor):** Bölümlerin alana özgü çözümlü örneklerle derinleştirilmesi; 43 bölümde 112 ders tamamlandı (mühendislik, hukuk, iktisat, işletme, psikoloji, hemşirelik, mimarlık, matematik, matematik öğretmenliği, beslenme ve diyetetik, gastronomi, antrenörlük, ziraat, gazetecilik, muhasebe, eczacılık, fizyoterapi, zootekni, halkla ilişkiler, konaklama işletmeciliği, spor yöneticiliği, bahçe bitkileri, aşçılık, tarla bitkileri, toprak bilimi, yiyecek-içecek işletmeciliği, turizm işletmeciliği, beden eğitimi, yeni medya, rehberlik ve psikolojik danışmanlık, fen bilgisi öğretmenliği, istatistik, fizik, kimya, astronomi ve uzay bilimleri); kapsam diğer bölümlere genişliyor.
- [ ] **Faz 10:** Uluslararası çok dilli (EN/TR) akademik genişleme — İngilizce genel bakış ([README.en.md](./README.en.md)) yayında; uluslararası seminer serileri ve bölüm çevirileri devam ediyor.

{corpus_section}
---

## ❓ SIKÇA SORULAN SORULAR (SSS)

<details open>
<summary><b>1. Neden bu kadar geniş ve çok disiplinli bir yapı kuruldu?</b></summary>
<br/>
Gerçek dünya ve çığır açan keşifler tek bir alana sıkışmış değildir. Tıbbı yapay zekayla, hukuku bilişimle, mühendisliği felsefeyle sentezleyebilen <b>"T-Tipi"</b>, <b>"Π-Tipi"</b> ve <b>"M-Tipi"</b> polimat zihinler geleceğin egemen bireyleri olacaktır.
</details>

<details>
<summary><b>2. İçerikler tamamen açık kaynak ve ücretsiz mi?</b></summary>
<br/>
Evet, tüm sistem <b>MIT Lisansı</b> altında korunmakta olup, bilgiye erişim evrensel bir insanlık hakkıdır.
</details>

<details>
<summary><b>3. Bir disiplini çalışırken 7 kademeyi nasıl takip etmeliyim?</b></summary>
<br/>
<code>00</code> ile terminoloji ve dil hazırlığını tamamlayın; <code>01</code> ve <code>02</code> ile teorik ve çekirdek müfredatı hazmedin; <code>03</code> ile niş alanlarda derinleşip <code>04</code> ve <code>06</code> ile somut açık kaynak projeler ve endüstriyel sertifikasyonlarla süreci taçlandırın.
</details>

<details>
<summary><b>4. CLI araçlarını çalıştırmak için ekstra paket kurmam gerekiyor mu?</b></summary>
<br/>
Hayır. <code>scripts/search_curriculum.py</code> ve <code>scripts/manage_repo.py</code> yalnızca Python standart kütüphanesi ile çalışacak şekilde sıfır bağımlılıkla (zero-dependency) tasarlanmıştır.
</details>

<details>
<summary><b>5. Yeni bir disiplin veya araştırma monografı nasıl ekleyebilirim?</b></summary>
<br/>
İlgili disiplinin <code>04_Arastirma_ve_Bitirme/</code> klasörüne <code>arastirma_&lt;konu&gt;.md</code> formatında monografınızı ekledikten sonra <code>python scripts/manage_repo.py --build-all</code> komutunu çalıştırarak tüm indeksleri ve bütünlük testlerini güncelleyip Pull Request gönderebilirsiniz.
</details>

<details>
<summary><b>6. Bu depoyu Obsidian veya Notion gibi İkinci Beyin (PKM) araçlarıyla kullanabilir miyim?</b></summary>
<br/>
Evet. Depo tamamen düz Markdown (<code>.md</code>) dosyalarından oluştuğu için doğrudan bir Obsidian kasası (Vault) olarak açılabilir, graf görünümünde (Graph View) gezilebilir ve kişisel notlarınızla çatallanarak (fork) özelleştirilebilir.
</details>

<details>
<summary><b>7. Akademik çalışmalarımda ZEHRA'ya nasıl atıf verebilirim?</b></summary>
<br/>
Depo kök dizinindeki <a href="./CITATION.cff">CITATION.cff</a> dosyasını veya aşağıdaki BibTeX kaydını doğrudan kullanabilirsiniz.
</details>

---

## 📚 AKADEMİK ATIF (CITATION)

Bu akademik işletim sistemini, müfredat mimarisini veya araştırma monograflarını çalışmalarınızda kullanırsanız aşağıdaki şekilde atıf verebilirsiniz:

```bibtex
@dataset{{cetin_2026_uaos,
  author       = {{Çetin, Bahattin Yunus}},
  title        = {{ZEHRA: Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası \\& Solopreneur Bilgi Mimarisi}},
  year         = {{2026}},
  version      = {{5.5.0}},
  publisher    = {{GitHub}},
  url          = {{https://github.com/bahattinyunus/zehra-university}},
  license      = {{MIT}}
}}
```

---

## 🤝 KATKIDA BULUNMA
Bu kütüphane kolektif aklın ve açık bilimin bir tezahürü olarak büyümektedir. Katkı sağlamak için [CONTRIBUTING.md](./CONTRIBUTING.md) rehberini inceleyebilir ve Pull Request gönderebilirsiniz. Topluluk normları için [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) belgesine bakabilirsiniz.

---

## ⚖️ YASAL YÖNETİŞİM VE LİSANS
Bu proje **MIT Lisansı** altında lisanslanmıştır. Bilgi insanlığın ortak mirasıdır. Detaylar için [LICENSE](./LICENSE) dosyasına göz atabilirsiniz.

<div align="center">

**Mimari ve Tasarım**  
### Bahattin Yunus Çetin  
*Yazılım Mühendisi & Araştırmacı*

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/bahattinyunuscetin) 
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/bahattinyunus)
[![Arat Dynamics](https://img.shields.io/badge/Arat_Dynamics-06111F?style=for-the-badge&logo=github&logoColor=E2B86B)](https://github.com/ARAT-DYNAMICS)

---
> *“Bilgi arayışı; merakla beslenen, akılla terbiye edilen ve hakikatle taçlanan sonu olmayan kutlu bir yolculuktur.”*

<br/>

<!-- ARAT-DYNAMICS-BRAND -->
<a href="https://github.com/ARAT-DYNAMICS">
  <img src="assets/arat-dynamics-footer.svg" width="100%" alt="University Courses (ZEHRA) — Arat Dynamics" />
</a>
<br/>
<sub>
  <a href="https://github.com/ARAT-DYNAMICS"><strong>Arat Dynamics</strong></a> ·
  <a href="https://github.com/bahattinyunus"><strong>Bahattin Yunus ÇETİN</strong></a> ·
  Building What Comes Next · © 2024–2026 Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası (ZEHRA) ·
  <a href="#readme">↑ Başa Dön</a>
</sub>
<!-- /ARAT-DYNAMICS-BRAND -->

</div>
"""

    full_content = header + body + footer

    with open(os.path.join(ROOT_DIR, 'readme.md'), 'w', encoding='utf-8') as f:
        f.write(full_content)

    print(f"readme.md generated successfully. Total: {total_containers} containers, {total_depts} depts, {total_tiers} tiers, {total_course_modules} modules, {total_monographs} monographs.")

if __name__ == "__main__":
    generate_encyclopedic_readme()
