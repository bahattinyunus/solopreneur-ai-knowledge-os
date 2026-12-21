#!/usr/bin/env python3
"""
ULUĞ / UAOS — Massive Bulk Open-License Curriculum Data Harvester

Downloads 7 structured, open-license academic curriculum datasets under `datasets/`:
  1. MIT OpenCourseWare (`datasets/mit_ocw/`)          — ~2,588 courses
  2. OpenAlex Global Taxonomy (`datasets/openalex_taxonomy/`) — ~4,516 topics (4 domains / 26 fields / 252 subfields)
  3. OpenAlex Top-Cited OA Papers (`datasets/openalex_papers/`) — 21 faculties x ~200 papers
  4. Wikipedia TR & EN Discipline Corpus (`datasets/wikipedia_corpus/`) — 374 disciplines
  5. OpenStax Peer-Reviewed Textbooks (`datasets/openstax_textbooks/`) — ~130 open textbooks
  6. OpenLibrary University Bibliography (`datasets/openlibrary_textbooks/`) — 30 subjects
  7. arXiv Scientific Preprints (`datasets/arxiv_papers/`) — 20 major categories

Generates:
  - `datasets/MANIFEST.json`
  - `datasets/DATASET_CATALOG.md`

Usage:
  python scripts/harvest_curriculum_data.py --all
  python scripts/harvest_curriculum_data.py --mit --openalex-topics
"""
from __future__ import annotations

import argparse
import concurrent.futures
import datetime
import html
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from collections import defaultdict

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from common_metadata import CANONICAL_CONTAINERS, CONTAINER_META

DATASETS_DIR = os.path.join(ROOT_DIR, "datasets")
CATALOG_PATH = os.path.join(ROOT_DIR, "site", "public", "data", "catalog.json")
UA = "ULUG-OpenAcademicOS/6.0 (https://github.com/bahattinyunus/university-courses)"
MAILTO = "ulug-academic-os@example.org"

FACULTY_OPENALEX_QUERIES: dict[str, str] = {
    "askeri_bilimler_ve_savunma_teknolojileri": "military strategy defense technology cybersecurity warfare",
    "edebiyat_ve_diller": "linguistics comparative literature translation philology",
    "epistemik": "epistemology philosophy of science knowledge representation logic",
    "genel": "higher education curriculum design pedagogy learning science",
    "guzel_sanatlar": "fine arts musicology visual culture aesthetics art history",
    "hukuk_bilimi": "constitutional law international law jurisprudence legal theory",
    "ilahiyat_ve_din": "theology comparative religion islamic philosophy religious studies",
    "iletisim": "mass communication journalism media studies digital media",
    "kariyer_ve_sertifikasyonlar": "professional certification engineering standards competency framework",
    "meta_muhendislik": "artificial intelligence software engineering robotics systems engineering",
    "meta_yetkinlikler_ve_gelisim": "critical thinking metacognition cognitive science productivity",
    "mimarlik_ve_tasarim": "architecture urban planning industrial design sustainable design",
    "ogretmenlik": "teacher education instructional design curriculum pedagogy",
    "on_lisans_programlari": "vocational education technical training applied sciences curriculum",
    "ozel_arastirma_alanlari": "quantum computing bioinformatics nanotechnology space exploration",
    "saglik": "clinical medicine pharmacology nursing biomedical science epidemiology",
    "sosyal_ve_beseri_bilimler": "economics sociology psychology political science anthropology history",
    "spor_bilimleri": "sports science exercise physiology biomechanics kinesiology",
    "tarim_ve_ziraat_bilimleri": "agronomy precision agriculture crop science soil science horticulture",
    "temel_bilimler": "mathematics theoretical physics chemistry molecular biology astronomy",
    "turizm_ve_gastronomi": "tourism management hospitality gastronomy food science",
}

OPENLIBRARY_SUBJECTS: list[str] = [
    "computer_science",
    "artificial_intelligence",
    "software_engineering",
    "mathematics",
    "calculus",
    "linear_algebra",
    "statistics",
    "physics",
    "quantum_mechanics",
    "chemistry",
    "organic_chemistry",
    "biology",
    "genetics",
    "medicine",
    "anatomy",
    "pharmacology",
    "engineering",
    "electrical_engineering",
    "mechanical_engineering",
    "economics",
    "finance",
    "management",
    "law",
    "psychology",
    "sociology",
    "philosophy",
    "world_history",
    "architecture",
    "linguistics",
    "agriculture",
]

ARXIV_CATEGORIES: list[str] = [
    "cs.AI",
    "cs.LG",
    "cs.CR",
    "cs.SE",
    "cs.CL",
    "cs.RO",
    "math.NT",
    "math.OC",
    "quant-ph",
    "physics.comp-ph",
    "astro-ph",
    "cond-mat",
    "q-bio.GN",
    "q-bio.NC",
    "q-fin.PM",
    "econ.TH",
    "stat.ML",
    "eess.SP",
    "eess.SY",
    "hep-th",
]


def _ensure_dir(path: str) -> str:
    os.makedirs(path, exist_ok=True)
    return path


def _strip_html(text: str) -> str:
    if not text:
        return ""
    cleaned = re.sub(r"<[^>]+>", " ", text)
    cleaned = html.unescape(cleaned)
    return re.sub(r"\s+", " ", cleaned).strip()


def _http_get_bytes(url: str, timeout: int = 20, retries: int = 3, base_delay: float = 1.0) -> bytes:
    last_exc: Exception | None = None
    for attempt in range(retries):
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read()
        except urllib.error.HTTPError as exc:
            last_exc = exc
            if exc.code in (429, 500, 502, 503, 504):
                retry_after = exc.headers.get("Retry-After") if exc.headers else None
                wait = float(retry_after) if (retry_after and retry_after.isdigit()) else base_delay * (2 ** attempt)
                wait = min(wait, 20.0)
                time.sleep(wait)
                continue
            raise
        except Exception as exc:
            last_exc = exc
            if attempt < retries - 1:
                time.sleep(base_delay * (2 ** attempt))
                continue
            raise
    if last_exc:
        raise last_exc
    raise RuntimeError(f"Failed to fetch {url}")


def _http_get_json(url: str, timeout: int = 20, retries: int = 3) -> dict:
    raw = _http_get_bytes(url, timeout=timeout, retries=retries)
    return json.loads(raw.decode("utf-8", errors="replace"))


def _write_json(path: str, data: object) -> int:
    _ensure_dir(os.path.dirname(path))
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2)
    return os.path.getsize(path)


def _write_jsonl(path: str, records: list[dict]) -> int:
    _ensure_dir(os.path.dirname(path))
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        for rec in records:
            fh.write(json.dumps(rec, ensure_ascii=False) + "\n")
    return os.path.getsize(path)


def _count_jsonl(path: str) -> int:
    if not os.path.isfile(path):
        return 0
    with open(path, "r", encoding="utf-8") as fh:
        return sum(1 for line in fh if line.strip())


def _reconstruct_abstract(inverted_index: dict | None) -> str:
    if not inverted_index or not isinstance(inverted_index, dict):
        return ""
    pos_map: dict[int, str] = {}
    for word, positions in inverted_index.items():
        if isinstance(positions, list):
            for p in positions:
                if isinstance(p, int):
                    pos_map[p] = word
    if not pos_map:
        return ""
    return " ".join(pos_map[i] for i in sorted(pos_map.keys()))


def _clean_discipline_query(name: str) -> str:
    q = re.sub(r"\([^)]*\)", "", name or "")
    q = re.sub(r"\b(Ön Lisans|Dersleri|Programı|Bölümü)\b", "", q, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", q).strip()


# ---------------------------------------------------------------------------
# 1. MIT OpenCourseWare
# ---------------------------------------------------------------------------
def harvest_mit_ocw() -> dict:
    print("\n=== [1/7] MIT OpenCourseWare Harvest ===")
    out_dir = _ensure_dir(os.path.join(DATASETS_DIR, "mit_ocw"))
    courses_path = os.path.join(out_dir, "mit_ocw_courses.jsonl")
    by_dept_path = os.path.join(out_dir, "mit_ocw_by_department.json")

    sm_xml = _http_get_bytes("https://ocw.mit.edu/sitemap.xml", timeout=25).decode("utf-8", errors="replace")
    course_urls = sorted(set(re.findall(r"<loc>(https://ocw\.mit\.edu/courses/[^<]+)/sitemap\.xml</loc>", sm_xml)))
    print(f"  Found {len(course_urls)} course URLs in MIT OCW sitemap.")

    existing_by_url: dict[str, dict] = {}
    if os.path.isfile(courses_path):
        with open(courses_path, "r", encoding="utf-8") as fh:
            for line in fh:
                if line.strip():
                    try:
                        rec = json.loads(line)
                        if rec.get("url"):
                            existing_by_url[rec["url"]] = rec
                    except Exception:
                        pass
        print(f"  Resuming: {len(existing_by_url)} already saved.")

    todo = [u for u in course_urls if u not in existing_by_url]

    def _fetch_one(base_url: str) -> dict | None:
        try:
            d = _http_get_json(f"{base_url}/data.json", timeout=15, retries=2)
            raw_inst = d.get("instructors") or []
            instructors = []
            for inst in raw_inst:
                if isinstance(inst, dict):
                    nm = inst.get("title") or " ".join(
                        p for p in [inst.get("first_name", ""), inst.get("last_name", "")] if p
                    ).strip()
                    if nm:
                        instructors.append(nm)
                elif isinstance(inst, str):
                    instructors.append(inst)

            img_src = d.get("image_src") or ""
            img_thumb = d.get("course_image_thumbnail") or ""
            if isinstance(img_thumb, dict):
                img_thumb = img_thumb.get("file") or ""
            if isinstance(d.get("course_image"), dict) and not img_src:
                img_src = d["course_image"].get("file") or ""

            return {
                "course_number": d.get("primary_course_number") or "",
                "extra_course_numbers": d.get("extra_course_numbers") or "",
                "title": d.get("course_title") or d.get("title") or "",
                "term": d.get("term") or "",
                "year": str(d.get("year") or ""),
                "level": d.get("level") or [],
                "department_numbers": d.get("department_numbers") or [],
                "topics": d.get("topics") or [],
                "description": _strip_html(d.get("course_description") or d.get("course_description_html") or ""),
                "instructors": instructors,
                "learning_resource_types": d.get("learning_resource_types") or [],
                "license": d.get("license") or "",
                "url": base_url,
                "image_src": img_src,
                "image_thumbnail": img_thumb,
            }
        except Exception:
            return None

    fetched = 0
    failed = 0
    if todo:
        with concurrent.futures.ThreadPoolExecutor(max_workers=20) as ex:
            futs = {ex.submit(_fetch_one, u): u for u in todo}
            for idx, fut in enumerate(concurrent.futures.as_completed(futs), 1):
                rec = fut.result()
                if rec:
                    existing_by_url[rec["url"]] = rec
                    fetched += 1
                else:
                    failed += 1
                if idx % 250 == 0 or idx == len(todo):
                    print(f"  MIT OCW progress: {idx}/{len(todo)} (ok={fetched}, fail={failed}, total={len(existing_by_url)})")

    records = sorted(existing_by_url.values(), key=lambda r: (r.get("course_number", ""), r.get("url", "")))
    _write_jsonl(courses_path, records)

    by_dept: dict[str, dict] = defaultdict(lambda: {"course_count": 0, "courses": []})
    for r in records:
        depts = r.get("department_numbers") or ["OTHER"]
        for dn in depts:
            key = str(dn)
            by_dept[key]["course_count"] += 1
            by_dept[key]["courses"].append({
                "course_number": r["course_number"],
                "title": r["title"],
                "year": r["year"],
                "level": r["level"],
                "url": r["url"],
            })
    _write_json(by_dept_path, dict(sorted(by_dept.items())))
    print(f"  [OK] MIT OCW saved: {len(records)} courses across {len(by_dept)} departments.")
    return {"courses": len(records), "departments": len(by_dept), "failed": failed}


# ---------------------------------------------------------------------------
# 2. OpenAlex Global Knowledge Taxonomy
# ---------------------------------------------------------------------------
def harvest_openalex_taxonomy() -> dict:
    print("\n=== [2/7] OpenAlex Global Knowledge Taxonomy ===")
    out_dir = _ensure_dir(os.path.join(DATASETS_DIR, "openalex_taxonomy"))
    topics_path = os.path.join(out_dir, "topics_all.jsonl")
    hierarchy_path = os.path.join(out_dir, "hierarchy.json")

    if os.path.isfile(topics_path) and os.path.isfile(hierarchy_path) and _count_jsonl(topics_path) >= 4000:
        cnt = _count_jsonl(topics_path)
        print(f"  [SKIP] Already harvested {cnt} OpenAlex topics.")
        return {"topics": cnt}

    topics: list[dict] = []
    page = 0
    total_count = None
    while True:
        page += 1
        params = urllib.parse.urlencode({
            "per-page": "200",
            "page": str(page),
        })
        data = _http_get_json(f"https://api.openalex.org/topics?{params}", timeout=25, retries=3)
        if total_count is None:
            total_count = (data.get("meta") or {}).get("count") or 0
        results = data.get("results") or []
        if not results:
            break
        for t in results:
            dom = (t.get("domain") or {}).get("display_name") or ""
            fld = (t.get("field") or {}).get("display_name") or ""
            sub = (t.get("subfield") or {}).get("display_name") or ""
            topics.append({
                "id": t.get("id") or "",
                "display_name": t.get("display_name") or "",
                "description": t.get("description") or "",
                "keywords": t.get("keywords") or [],
                "domain": dom,
                "field": fld,
                "subfield": sub,
                "works_count": t.get("works_count") or 0,
                "cited_by_count": t.get("cited_by_count") or 0,
            })
        if page % 5 == 0 or len(topics) >= total_count:
            print(f"  OpenAlex topics page {page}: {len(topics)}/{total_count} total")
        if total_count and len(topics) >= total_count:
            break
        time.sleep(0.15)

    _write_jsonl(topics_path, topics)

    tree: dict[str, dict[str, dict[str, list[dict]]]] = defaultdict(
        lambda: defaultdict(lambda: defaultdict(list))
    )
    for t in topics:
        dom = t["domain"] or "Unknown"
        fld = t["field"] or "Unknown"
        sub = t["subfield"] or "Unknown"
        tree[dom][fld][sub].append({
            "id": t["id"],
            "name": t["display_name"],
            "works_count": t["works_count"],
        })

    hierarchy = {}
    field_count = 0
    subfield_count = 0
    for dom in sorted(tree):
        hierarchy[dom] = {}
        for fld in sorted(tree[dom]):
            field_count += 1
            hierarchy[dom][fld] = {}
            for sub in sorted(tree[dom][fld]):
                subfield_count += 1
                hierarchy[dom][fld][sub] = sorted(
                    tree[dom][fld][sub], key=lambda x: -x["works_count"]
                )

    _write_json(hierarchy_path, {
        "stats": {
            "domains": len(hierarchy),
            "fields": field_count,
            "subfields": subfield_count,
            "topics": len(topics),
        },
        "tree": hierarchy,
    })
    print(f"  [OK] OpenAlex taxonomy saved: {len(topics)} topics ({len(hierarchy)} domains / {field_count} fields / {subfield_count} subfields).")
    return {"topics": len(topics), "domains": len(hierarchy), "fields": field_count, "subfields": subfield_count}


# ---------------------------------------------------------------------------
# 3. OpenAlex Top-Cited Open-Access Papers per Faculty
# ---------------------------------------------------------------------------
def harvest_openalex_papers() -> dict:
    print("\n=== [3/7] OpenAlex Top-Cited OA Papers per Faculty ===")
    out_dir = _ensure_dir(os.path.join(DATASETS_DIR, "openalex_papers"))
    fac_dir = _ensure_dir(os.path.join(out_dir, "papers_by_faculty"))
    summary_path = os.path.join(out_dir, "papers_summary.json")

    summary = {}
    total_papers = 0
    for idx, container in enumerate(CANONICAL_CONTAINERS, 1):
        out_path = os.path.join(fac_dir, f"{container}.jsonl")
        if os.path.isfile(out_path) and _count_jsonl(out_path) >= 100:
            cnt = _count_jsonl(out_path)
            summary[container] = {"papers": cnt, "query": FACULTY_OPENALEX_QUERIES.get(container, container)}
            total_papers += cnt
            print(f"  [{idx:02d}/21] [SKIP] {container}: {cnt} papers")
            continue

        query = FACULTY_OPENALEX_QUERIES.get(container, container.replace("_", " "))
        params = urllib.parse.urlencode({
            "search": query,
            "filter": "is_oa:true,has_abstract:true",
            "sort": "cited_by_count:desc",
            "per-page": "200",
            "mailto": MAILTO,
        })
        try:
            data = _http_get_json(f"https://api.openalex.org/works?{params}", timeout=25, retries=3)
            results = data.get("results") or []
        except Exception as exc:
            print(f"  [{idx:02d}/21] [WARN] {container} failed: {exc}")
            results = []

        papers: list[dict] = []
        for w in results:
            authors = []
            for a in (w.get("authorships") or [])[:12]:
                nm = ((a.get("author") or {}).get("display_name") or "").strip()
                if nm:
                    authors.append(nm)
            oa = w.get("open_access") or {}
            loc = w.get("primary_location") or {}
            src = (loc.get("source") or {}).get("display_name") or ""
            ptopic = (w.get("primary_topic") or {}).get("display_name") or ""
            concepts = [
                c.get("display_name")
                for c in sorted(w.get("concepts") or [], key=lambda x: -(x.get("score") or 0))[:6]
                if c.get("display_name")
            ]
            abstract = _reconstruct_abstract(w.get("abstract_inverted_index"))
            papers.append({
                "id": w.get("id") or "",
                "doi": w.get("doi") or "",
                "title": w.get("title") or "",
                "publication_year": w.get("publication_year"),
                "cited_by_count": w.get("cited_by_count") or 0,
                "oa_url": oa.get("oa_url") or loc.get("pdf_url") or loc.get("landing_page_url") or "",
                "authors": authors,
                "venue": src,
                "primary_topic": ptopic,
                "concepts": concepts,
                "abstract": abstract[:4000],
            })
        _write_jsonl(out_path, papers)
        summary[container] = {
            "faculty_title": CONTAINER_META.get(container, {}).get("title", container),
            "query": query,
            "papers": len(papers),
            "total_citations": sum(p["cited_by_count"] for p in papers),
        }
        total_papers += len(papers)
        print(f"  [{idx:02d}/21] {container}: {len(papers)} papers saved")
        time.sleep(0.25)

    _write_json(summary_path, {
        "faculties": len(summary),
        "total_papers": total_papers,
        "by_faculty": summary,
    })
    print(f"  [OK] OpenAlex papers saved: {total_papers} papers across {len(summary)} faculties.")
    return {"faculties": len(summary), "papers": total_papers}


# ---------------------------------------------------------------------------
# 4. Wikipedia TR & EN Full Discipline Corpus
# ---------------------------------------------------------------------------
def _load_disciplines() -> list[dict]:
    if os.path.isfile(CATALOG_PATH):
        with open(CATALOG_PATH, "r", encoding="utf-8") as fh:
            cat = json.load(fh)
        discs = []
        for f in cat.get("faculties") or []:
            for d in f.get("disciplines") or []:
                discs.append({
                    "page_slug": d["page_slug"],
                    "name": d["name"],
                    "faculty_key": d.get("faculty_key") or f.get("key", ""),
                    "degree_level": d.get("degree_level", ""),
                })
        if discs:
            return discs

    discs = []
    for c in CANONICAL_CONTAINERS:
        cdir = os.path.join(ROOT_DIR, c)
        if not os.path.isdir(cdir):
            continue
        for dn in sorted(os.listdir(cdir)):
            if os.path.isdir(os.path.join(cdir, dn)) and not dn.startswith("."):
                discs.append({
                    "page_slug": f"dept--{c}--{dn}",
                    "name": dn.replace("_", " ").title(),
                    "faculty_key": c,
                    "degree_level": "",
                })
    return discs


def _wiki_fetch_article(lang: str, query: str, title_override: str | None = None, max_chars: int = 25000) -> dict | None:
    title = title_override
    if not title:
        s_params = urllib.parse.urlencode({
            "action": "query",
            "list": "search",
            "srsearch": query,
            "srlimit": "3",
            "format": "json",
        })
        s_data = _http_get_json(f"https://{lang}.wikipedia.org/w/api.php?{s_params}", timeout=15, retries=2)
        hits = (s_data.get("query") or {}).get("search") or []
        if not hits:
            return None
        title = hits[0].get("title") or ""
        if not title:
            return None

    e_params = {
        "action": "query",
        "titles": title,
        "redirects": "1",
        "prop": "extracts|categories|info",
        "explaintext": "1",
        "inprop": "url",
        "cllimit": "15",
        "format": "json",
    }
    if lang == "tr":
        e_params["prop"] = "extracts|categories|langlinks|info"
        e_params["lllang"] = "en"
    e_data = _http_get_json(f"https://{lang}.wikipedia.org/w/api.php?{urllib.parse.urlencode(e_params)}", timeout=20, retries=2)
    pages = (e_data.get("query") or {}).get("pages") or {}
    for pid, p in pages.items():
        if str(pid) == "-1" or p.get("missing") is not None:
            return None
        extract = (p.get("extract") or "").strip()
        if not extract:
            return None
        en_title = ""
        for ll in p.get("langlinks") or []:
            if ll.get("lang") == "en":
                en_title = ll.get("*") or ""
                break
        cats = [
            re.sub(r"^(Kategori|Category):", "", c.get("title", "")).strip()
            for c in (p.get("categories") or [])
            if c.get("title")
        ]
        return {
            "lang": lang,
            "title": p.get("title") or title,
            "url": p.get("fullurl") or "",
            "categories": cats,
            "en_title": en_title,
            "char_count": len(extract),
            "truncated": len(extract) > max_chars,
            "extract": extract[:max_chars],
        }
    return None


def harvest_wikipedia_corpus() -> dict:
    print("\n=== [4/7] Wikipedia TR & EN Discipline Corpus ===")
    out_dir = _ensure_dir(os.path.join(DATASETS_DIR, "wikipedia_corpus"))
    tr_path = os.path.join(out_dir, "disciplines_tr.jsonl")
    en_path = os.path.join(out_dir, "disciplines_en.jsonl")
    idx_path = os.path.join(out_dir, "corpus_index.json")

    discs = _load_disciplines()
    print(f"  Processing {len(discs)} disciplines for TR & EN Wikipedia extracts...")

    tr_existing: dict[str, dict] = {}
    if os.path.isfile(tr_path):
        with open(tr_path, "r", encoding="utf-8") as fh:
            for line in fh:
                if line.strip():
                    rec = json.loads(line)
                    tr_existing[rec["page_slug"]] = rec

    en_existing: dict[str, dict] = {}
    if os.path.isfile(en_path):
        with open(en_path, "r", encoding="utf-8") as fh:
            for line in fh:
                if line.strip():
                    rec = json.loads(line)
                    en_existing[rec["page_slug"]] = rec

    todo = [d for d in discs if d["page_slug"] not in tr_existing or d["page_slug"] not in en_existing]
    if not todo:
        print(f"  [SKIP] All {len(discs)} disciplines already harvested (TR={len(tr_existing)}, EN={len(en_existing)}).")
        return {"tr_articles": len(tr_existing), "en_articles": len(en_existing)}

    def _process_one(disc: dict) -> tuple[str, dict | None, dict | None]:
        slug = disc["page_slug"]
        q = _clean_discipline_query(disc["name"])
        tr_rec = tr_existing.get(slug)
        en_rec = en_existing.get(slug)
        en_title_hint = tr_rec.get("en_title", "") if tr_rec else ""

        if tr_rec is None:
            try:
                art = _wiki_fetch_article("tr", q, max_chars=25000)
                if not art:
                    short_q = " ".join(q.split()[:2])
                    if short_q and short_q != q:
                        art = _wiki_fetch_article("tr", short_q, max_chars=25000)
                if art:
                    tr_rec = {
                        "page_slug": slug,
                        "discipline_name": disc["name"],
                        "faculty_key": disc["faculty_key"],
                        **art,
                    }
                    en_title_hint = art.get("en_title") or ""
            except Exception:
                pass
            time.sleep(0.15)

        if en_rec is None:
            try:
                art_en = None
                if en_title_hint:
                    art_en = _wiki_fetch_article("en", q, title_override=en_title_hint, max_chars=20000)
                if not art_en:
                    art_en = _wiki_fetch_article("en", q, max_chars=20000)
                if art_en:
                    en_rec = {
                        "page_slug": slug,
                        "discipline_name": disc["name"],
                        "faculty_key": disc["faculty_key"],
                        **art_en,
                    }
            except Exception:
                pass
            time.sleep(0.15)

        return slug, tr_rec, en_rec

    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(_process_one, d) for d in todo]
        for fut in concurrent.futures.as_completed(futs):
            slug, tr_rec, en_rec = fut.result()
            if tr_rec:
                tr_existing[slug] = tr_rec
            if en_rec:
                en_existing[slug] = en_rec
            done += 1
            if done % 50 == 0 or done == len(todo):
                print(f"  Wikipedia progress: {done}/{len(todo)} (TR={len(tr_existing)}, EN={len(en_existing)})")

    tr_list = [tr_existing[k] for k in sorted(tr_existing)]
    en_list = [en_existing[k] for k in sorted(en_existing)]
    _write_jsonl(tr_path, tr_list)
    _write_jsonl(en_path, en_list)

    tr_chars = sum(len(r.get("extract", "")) for r in tr_list)
    en_chars = sum(len(r.get("extract", "")) for r in en_list)
    _write_json(idx_path, {
        "total_disciplines": len(discs),
        "tr_matched": len(tr_list),
        "en_matched": len(en_list),
        "tr_total_chars": tr_chars,
        "en_total_chars": en_chars,
        "disciplines": [
            {
                "page_slug": d["page_slug"],
                "name": d["name"],
                "faculty_key": d["faculty_key"],
                "tr_title": tr_existing.get(d["page_slug"], {}).get("title", ""),
                "tr_chars": len(tr_existing.get(d["page_slug"], {}).get("extract", "")),
                "en_title": en_existing.get(d["page_slug"], {}).get("title", ""),
                "en_chars": len(en_existing.get(d["page_slug"], {}).get("extract", "")),
            }
            for d in discs
        ],
    })
    print(f"  [OK] Wikipedia corpus saved: TR={len(tr_list)} ({tr_chars:,} chars), EN={len(en_list)} ({en_chars:,} chars).")
    return {"tr_articles": len(tr_list), "en_articles": len(en_list), "tr_chars": tr_chars, "en_chars": en_chars}


# ---------------------------------------------------------------------------
# 5. OpenStax Peer-Reviewed Open Textbooks
# ---------------------------------------------------------------------------
def harvest_openstax() -> dict:
    print("\n=== [5/7] OpenStax Peer-Reviewed Open Textbooks ===")
    out_dir = _ensure_dir(os.path.join(DATASETS_DIR, "openstax_textbooks"))
    json_path = os.path.join(out_dir, "books.json")
    jsonl_path = os.path.join(out_dir, "books.jsonl")

    books: list[dict] = []
    offset = 0
    limit = 50
    total_count = None
    while total_count is None or offset < total_count:
        params = urllib.parse.urlencode({
            "type": "books.Book",
            "fields": "*",
            "limit": str(limit),
            "offset": str(offset),
        })
        data = _http_get_json(f"https://openstax.org/apps/cms/api/v2/pages/?{params}", timeout=25, retries=3)
        if total_count is None:
            total_count = (data.get("meta") or {}).get("total_count") or 0
        items = data.get("items") or []
        if not items:
            break
        for it in items:
            meta = it.get("meta") or {}
            subjects = [
                s.get("subject_name") for s in (it.get("book_subjects") or [])
                if isinstance(s, dict) and s.get("subject_name")
            ]
            authors = []
            for a in it.get("authors") or []:
                val = a.get("value") if isinstance(a, dict) else None
                if isinstance(val, dict) and val.get("name"):
                    authors.append(val["name"])
            books.append({
                "id": it.get("id"),
                "title": it.get("title") or "",
                "slug": meta.get("slug") or "",
                "description": _strip_html(it.get("description") or ""),
                "subjects": subjects,
                "authors": authors,
                "cover_url": it.get("cover_url") or "",
                "title_image_url": it.get("title_image_url") or "",
                "webview_url": it.get("webview_rex_link") or it.get("webview_link") or meta.get("html_url") or "",
                "details_url": meta.get("html_url") or "",
                "pdf_url": it.get("pdf_url") or it.get("high_resolution_pdf_url") or "",
                "publish_date": it.get("publish_date") or "",
                "digital_isbn_13": it.get("digital_isbn_13") or "",
                "print_isbn_13": it.get("print_isbn_13") or "",
                "license": it.get("license_url") or it.get("license_name") or "CC BY",
                "locale": meta.get("locale") or "en",
            })
        offset += len(items)
        print(f"  OpenStax fetched: {len(books)}/{total_count}")
        time.sleep(0.2)

    _write_json(json_path, books)
    _write_jsonl(jsonl_path, books)
    print(f"  [OK] OpenStax saved: {len(books)} open textbooks.")
    return {"books": len(books)}


# ---------------------------------------------------------------------------
# 6. OpenLibrary University Textbook Bibliography
# ---------------------------------------------------------------------------
def harvest_openlibrary() -> dict:
    print("\n=== [6/7] OpenLibrary University Textbook Bibliography ===")
    out_dir = _ensure_dir(os.path.join(DATASETS_DIR, "openlibrary_textbooks"))
    jsonl_path = os.path.join(out_dir, "textbooks.jsonl")
    by_subj_path = os.path.join(out_dir, "by_subject.json")

    dedup: dict[str, dict] = {}
    by_subject: dict[str, list[str]] = {}
    for idx, subj in enumerate(OPENLIBRARY_SUBJECTS, 1):
        params = urllib.parse.urlencode({
            "subject": subj,
            "limit": "100",
            "fields": "key,title,author_name,first_publish_year,edition_count,subject,isbn,cover_i,language",
        })
        try:
            data = _http_get_json(f"https://openlibrary.org/search.json?{params}", timeout=25, retries=3)
            docs = data.get("docs") or []
        except Exception as exc:
            print(f"  [{idx:02d}/{len(OPENLIBRARY_SUBJECTS)}] [WARN] {subj}: {exc}")
            docs = []
        subj_keys = []
        for doc in docs:
            key = doc.get("key") or ""
            if not key:
                continue
            subj_keys.append(key)
            if key not in dedup:
                dedup[key] = {
                    "key": key,
                    "title": doc.get("title") or "",
                    "author_name": (doc.get("author_name") or [])[:8],
                    "first_publish_year": doc.get("first_publish_year"),
                    "edition_count": doc.get("edition_count") or 0,
                    "subjects": (doc.get("subject") or [])[:12],
                    "query_subjects": [subj],
                    "isbn": (doc.get("isbn") or [])[:5],
                    "cover_i": doc.get("cover_i"),
                    "language": (doc.get("language") or [])[:5],
                }
            else:
                if subj not in dedup[key]["query_subjects"]:
                    dedup[key]["query_subjects"].append(subj)
        by_subject[subj] = subj_keys
        if idx % 6 == 0 or idx == len(OPENLIBRARY_SUBJECTS):
            print(f"  OpenLibrary progress: {idx}/{len(OPENLIBRARY_SUBJECTS)} subjects ({len(dedup)} unique books)")
        time.sleep(0.25)

    records = sorted(dedup.values(), key=lambda r: -(r.get("edition_count") or 0))
    _write_jsonl(jsonl_path, records)
    _write_json(by_subj_path, {
        "subject_count": len(by_subject),
        "unique_books": len(records),
        "counts": {k: len(v) for k, v in by_subject.items()},
    })
    print(f"  [OK] OpenLibrary saved: {len(records)} unique textbooks across {len(by_subject)} subjects.")
    return {"subjects": len(by_subject), "unique_books": len(records)}


# ---------------------------------------------------------------------------
# 7. arXiv Scientific Preprints
# ---------------------------------------------------------------------------
def harvest_arxiv() -> dict:
    print("\n=== [7/7] arXiv Scientific Preprints ===")
    out_dir = _ensure_dir(os.path.join(DATASETS_DIR, "arxiv_papers"))
    jsonl_path = os.path.join(out_dir, "arxiv_papers.jsonl")
    summary_path = os.path.join(out_dir, "categories_summary.json")

    ns = {"atom": "http://www.w3.org/2005/Atom"}
    existing: dict[str, dict] = {}
    if os.path.isfile(jsonl_path):
        with open(jsonl_path, "r", encoding="utf-8") as fh:
            for line in fh:
                if line.strip():
                    rec = json.loads(line)
                    if rec.get("id"):
                        existing[rec["id"]] = rec
        print(f"  Resuming: {len(existing)} papers already saved.")

    cat_counts: dict[str, int] = defaultdict(int)
    for rec in existing.values():
        cat_counts[rec.get("query_category", "")] += 1

    for idx, cat in enumerate(ARXIV_CATEGORIES, 1):
        if cat_counts.get(cat, 0) >= 90:
            print(f"  [{idx:02d}/{len(ARXIV_CATEGORIES)}] [SKIP] {cat}: {cat_counts[cat]} papers")
            continue
        url = (
            "https://export.arxiv.org/api/query?"
            f"search_query=cat:{urllib.parse.quote(cat)}&sortBy=relevance&sortOrder=descending&max_results=100"
        )
        try:
            raw_xml = _http_get_bytes(url, timeout=30, retries=3, base_delay=3.0)
            root = ET.fromstring(raw_xml)
            entries = root.findall("atom:entry", ns)
            added = 0
            for ent in entries:
                aid = (ent.findtext("atom:id", "", ns) or "").strip()
                if not aid:
                    continue
                title = re.sub(r"\s+", " ", (ent.findtext("atom:title", "", ns) or "")).strip()
                summary = re.sub(r"\s+", " ", (ent.findtext("atom:summary", "", ns) or "")).strip()
                authors = [
                    (a.findtext("atom:name", "", ns) or "").strip()
                    for a in ent.findall("atom:author", ns)
                ]
                published = (ent.findtext("atom:published", "", ns) or "").strip()
                updated = (ent.findtext("atom:updated", "", ns) or "").strip()
                cats = [c.attrib.get("term", "") for c in ent.findall("atom:category", ns) if c.attrib.get("term")]
                pdf_url = ""
                abs_url = aid
                for lk in ent.findall("atom:link", ns):
                    if lk.attrib.get("title") == "pdf":
                        pdf_url = lk.attrib.get("href", "")
                    elif lk.attrib.get("rel") == "alternate":
                        abs_url = lk.attrib.get("href", abs_url)
                existing[aid] = {
                    "id": aid,
                    "title": title,
                    "summary": summary[:4000],
                    "authors": [a for a in authors if a][:15],
                    "published": published,
                    "updated": updated,
                    "categories": cats,
                    "pdf_url": pdf_url,
                    "abs_url": abs_url,
                    "query_category": cat,
                }
                added += 1
            print(f"  [{idx:02d}/{len(ARXIV_CATEGORIES)}] {cat}: {added} papers fetched (total={len(existing)})")
        except Exception as exc:
            print(f"  [{idx:02d}/{len(ARXIV_CATEGORIES)}] [WARN] {cat} failed: {exc}")
        if idx < len(ARXIV_CATEGORIES):
            time.sleep(3.0)

    records = sorted(existing.values(), key=lambda r: (r.get("query_category", ""), r.get("id", "")))
    _write_jsonl(jsonl_path, records)

    by_cat: dict[str, int] = defaultdict(int)
    for r in records:
        by_cat[r.get("query_category", "unknown")] += 1
    _write_json(summary_path, {
        "total_papers": len(records),
        "categories": dict(sorted(by_cat.items())),
    })
    print(f"  [OK] arXiv saved: {len(records)} papers across {len(by_cat)} categories.")
    return {"papers": len(records), "categories": len(by_cat)}


# ---------------------------------------------------------------------------
# Manifest & Catalog Generator
# ---------------------------------------------------------------------------
def build_manifest() -> dict:
    _ensure_dir(DATASETS_DIR)
    ts = datetime.datetime.now(datetime.timezone.utc).isoformat()
    specs = [
        ("mit_ocw", "MIT OpenCourseWare Ders Kataloğu", "datasets/mit_ocw/mit_ocw_courses.jsonl", "CC BY-NC-SA 4.0", "https://ocw.mit.edu"),
        ("openalex_taxonomy", "OpenAlex Küresel Bilgi Taksonomisi", "datasets/openalex_taxonomy/topics_all.jsonl", "CC0 1.0", "https://api.openalex.org/topics"),
        ("openalex_papers", "OpenAlex En Çok Atıf Alan Açık Erişim Makaleleri (21 Fakülte)", "datasets/openalex_papers/papers_by_faculty", "CC0 metadata / OA", "https://api.openalex.org/works"),
        ("wikipedia_tr", "Wikipedia (TR) 374 Disiplin Korpusu", "datasets/wikipedia_corpus/disciplines_tr.jsonl", "CC BY-SA 4.0", "https://tr.wikipedia.org"),
        ("wikipedia_en", "Wikipedia (EN) 374 Disiplin Korpusu", "datasets/wikipedia_corpus/disciplines_en.jsonl", "CC BY-SA 4.0", "https://en.wikipedia.org"),
        ("openstax_textbooks", "OpenStax Hakemli Açık Ders Kitapları", "datasets/openstax_textbooks/books.jsonl", "CC BY 4.0 / CC BY-NC-SA", "https://openstax.org"),
        ("openlibrary_textbooks", "OpenLibrary Üniversite Ders Kitabı Bibliyografyası", "datasets/openlibrary_textbooks/textbooks.jsonl", "CC0 / Public Metadata", "https://openlibrary.org"),
        ("arxiv_papers", "arXiv Bilimsel Ön Baskı Makaleleri (20 Kategori)", "datasets/arxiv_papers/arxiv_papers.jsonl", "arXiv / Open Metadata", "https://arxiv.org"),
    ]

    entries = []
    total_bytes = 0
    total_records = 0
    for key, label, rel, lic, src in specs:
        abs_p = os.path.join(ROOT_DIR, *rel.split("/"))
        recs = 0
        size_b = 0
        if os.path.isfile(abs_p):
            size_b = os.path.getsize(abs_p)
            recs = _count_jsonl(abs_p)
        elif os.path.isdir(abs_p):
            for fn in sorted(os.listdir(abs_p)):
                fp = os.path.join(abs_p, fn)
                if os.path.isfile(fp) and fn.endswith(".jsonl"):
                    size_b += os.path.getsize(fp)
                    recs += _count_jsonl(fp)
        total_bytes += size_b
        total_records += recs
        entries.append({
            "id": key,
            "name": label,
            "path": rel,
            "records": recs,
            "bytes": size_b,
            "size_mb": round(size_b / (1024 * 1024), 2),
            "license": lic,
            "source": src,
        })

    # Include total folder size for all files inside datasets/
    full_dir_bytes = 0
    file_count = 0
    for dp, _, fns in os.walk(DATASETS_DIR):
        for fn in fns:
            if fn in ("MANIFEST.json", "DATASET_CATALOG.md"):
                continue
            fp = os.path.join(dp, fn)
            full_dir_bytes += os.path.getsize(fp)
            file_count += 1

    manifest = {
        "generated_at": ts,
        "total_records": total_records,
        "total_files": file_count,
        "total_bytes": full_dir_bytes,
        "total_mb": round(full_dir_bytes / (1024 * 1024), 2),
        "datasets": entries,
    }
    _write_json(os.path.join(DATASETS_DIR, "MANIFEST.json"), manifest)

    md_lines = [
        "# ULUĞ / UAOS Açık Akademik Veri Korpusu (`datasets/`)",
        "",
        f"> **Oluşturulma Zamanı:** `{ts}`  ",
        f"> **Toplam Kayıt:** **`{total_records:,}`** · **Toplam Dosya:** `{file_count}` · **Toplam Boyut:** **`{manifest['total_mb']} MB`**",
        "",
        "| Veri Seti | Yol | Kayıt Sayısı | Boyut (MB) | Lisans | Kaynak |",
        "| :--- | :--- | ---: | ---: | :--- | :--- |",
    ]
    for e in entries:
        md_lines.append(
            f"| **{e['name']}** | `{e['path']}` | {e['records']:,} | {e['size_mb']:.2f} | {e['license']} | {e['source']} |"
        )
    md_lines.extend([
        "",
        "## Yeniden Üretim / Güncelleme",
        "",
        "```bash",
        "python scripts/harvest_curriculum_data.py --all",
        "# veya tek tek:",
        "python scripts/harvest_curriculum_data.py --mit --openalex-topics --openalex-papers",
        "python scripts/harvest_curriculum_data.py --wikipedia --openstax --openlibrary --arxiv",
        "```",
        "",
        "Tüm dosyalar UTF-8 (LF) JSON/JSONL biçimindedir ve devam ettirilebilir (resumable) yapıdadır.",
        "",
    ])
    with open(os.path.join(DATASETS_DIR, "DATASET_CATALOG.md"), "w", encoding="utf-8", newline="\n") as fh:
        fh.write("\n".join(md_lines))
    print(f"\n[MANIFEST] Total: {total_records:,} records, {file_count} files, {manifest['total_mb']} MB -> datasets/MANIFEST.json")
    return manifest


def main() -> None:
    parser = argparse.ArgumentParser(description="Harvest bulk open-license academic curriculum datasets.")
    parser.add_argument("--all", action="store_true", help="Run all harvesters")
    parser.add_argument("--mit", action="store_true", help="MIT OpenCourseWare courses")
    parser.add_argument("--openalex-topics", action="store_true", help="OpenAlex global knowledge taxonomy")
    parser.add_argument("--openalex-papers", action="store_true", help="OpenAlex top-cited OA papers per faculty")
    parser.add_argument("--wikipedia", action="store_true", help="Wikipedia TR & EN 374 disciplines corpus")
    parser.add_argument("--openstax", action="store_true", help="OpenStax peer-reviewed textbooks")
    parser.add_argument("--openlibrary", action="store_true", help="OpenLibrary university textbooks bibliography")
    parser.add_argument("--arxiv", action="store_true", help="arXiv scientific preprints")
    args = parser.parse_args()

    run_all = args.all or not any([
        args.mit, args.openalex_topics, args.openalex_papers,
        args.wikipedia, args.openstax, args.openlibrary, args.arxiv,
    ])

    _ensure_dir(DATASETS_DIR)
    if run_all or args.mit:
        harvest_mit_ocw()
    if run_all or args.openalex_topics:
        harvest_openalex_taxonomy()
    if run_all or args.openalex_papers:
        harvest_openalex_papers()
    if run_all or args.wikipedia:
        harvest_wikipedia_corpus()
    if run_all or args.openstax:
        harvest_openstax()
    if run_all or args.openlibrary:
        harvest_openlibrary()
    if run_all or args.arxiv:
        harvest_arxiv()

    build_manifest()


if __name__ == "__main__":
    main()
