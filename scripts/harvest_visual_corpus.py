#!/usr/bin/env python3
"""
ULUĞ / ZEHRA — Massive Open-License Visual Corpus Harvester

Downloads 5 verified, attributed visual collections locally under `assets/`:
  1. `assets/departments/` — All 374/374 ZEHRA departments (updates `assets/department_images.json` with `local_file`)
  2. `assets/polymaths/`   — ~65 Polymath Pantheon thinker & scientist portraits
  3. `assets/diagrams/`    — 40 curriculum categories x ~5 scientific/technical diagrams (~200 total)
  4. `assets/textbooks/`   — OpenStax peer-reviewed open textbook covers (from `datasets/openstax_textbooks/books.json`)
  5. `assets/mit_ocw/`     — ~150 diverse MIT OpenCourseWare featured course visuals

Generates:
  - `CREDITS.json` inside every collection folder
  - `assets/VISUAL_CORPUS_MANIFEST.json`

Usage:
  python scripts/harvest_visual_corpus.py --all
  python scripts/harvest_visual_corpus.py --departments --polymaths --diagrams
  python scripts/harvest_visual_corpus.py --textbooks --mit-ocw
"""
from __future__ import annotations

import argparse
import concurrent.futures
import datetime
import json
import os
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from collections import defaultdict

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASSETS_DIR = os.path.join(ROOT_DIR, "assets")
DATASETS_DIR = os.path.join(ROOT_DIR, "datasets")
CATALOG_PATH = os.path.join(ROOT_DIR, "site", "public", "data", "catalog.json")
DEPT_IMAGES_JSON = os.path.join(ASSETS_DIR, "department_images.json")
UA = "ULUG-OpenAcademicOS/6.0 (https://github.com/bahattinyunus/university-courses)"

ALLOWED_LICENSES = ("cc0", "public domain", "cc by", "cc-by", "pd", "no restrictions")
BAD_FILENAME_TOKENS = (
    "flag_of", "coat_of_arms", "logo", "emblem", "seal_of", "locator",
    "icon", "symbol", "pictogram", "stub", "question_book", "commons-logo",
    "wikibooks", "wiktionary", "disambig", "ambox", "edit-clear", "signature",
    "autograph", "grave", "tomb", "statue_base", "plaque",
)

MIN_IMG_BYTES = 3 * 1024
MAX_IMG_BYTES = int(2.5 * 1024 * 1024)

_LOCK = threading.Lock()

POLYMATHS: list[tuple[str, str]] = [
    ("isaac_newton", "Isaac Newton"),
    ("leonhard_euler", "Leonhard Euler"),
    ("carl_friedrich_gauss", "Carl Friedrich Gauss"),
    ("galileo_galilei", "Galileo Galilei"),
    ("richard_feynman", "Richard Feynman"),
    ("marie_curie", "Marie Curie"),
    ("albert_einstein", "Albert Einstein"),
    ("nikola_tesla", "Nikola Tesla"),
    ("alan_turing", "Alan Turing"),
    ("claude_shannon", "Claude Shannon"),
    ("ada_lovelace", "Ada Lovelace"),
    ("john_von_neumann", "John von Neumann"),
    ("emmy_noether", "Emmy Noether"),
    ("ibn_sina", "Avicenna"),
    ("al_khwarizmi", "Muhammad ibn Musa al-Khwarizmi"),
    ("al_farabi", "Al-Farabi"),
    ("ibn_al_haytham", "Ibn al-Haytham"),
    ("ibn_khaldun", "Ibn Khaldun"),
    ("ibn_rushd", "Averroes"),
    ("al_jazari", "Ismail al-Jazari"),
    ("ali_qushji", "Ali Qushji"),
    ("mimar_sinan", "Mimar Sinan"),
    ("leonardo_da_vinci", "Leonardo da Vinci"),
    ("michelangelo", "Michelangelo"),
    ("charles_darwin", "Charles Darwin"),
    ("erwin_schrodinger", "Erwin Schrödinger"),
    ("francis_crick", "Francis Crick"),
    ("jennifer_doudna", "Jennifer Doudna"),
    ("immanuel_kant", "Immanuel Kant"),
    ("rene_descartes", "René Descartes"),
    ("socrates", "Socrates"),
    ("plato", "Plato"),
    ("aristotle", "Aristotle"),
    ("marcus_aurelius", "Marcus Aurelius"),
    ("sun_tzu", "Sun Tzu"),
    ("lao_tzu", "Laozi"),
    ("adam_smith", "Adam Smith"),
    ("max_weber", "Max Weber"),
    ("cahit_arf", "Cahit Arf"),
    ("aziz_sancar", "Aziz Sancar"),
    ("halil_inalcik", "Halil İnalcık"),
    ("mustafa_kemal_ataturk", "Mustafa Kemal Atatürk"),
    ("mevlana_rumi", "Rumi"),
    ("yunus_emre", "Yunus Emre"),
    ("carl_sagan", "Carl Sagan"),
    ("stephen_hawking", "Stephen Hawking"),
    ("henri_poincare", "Henri Poincaré"),
    ("johannes_kepler", "Johannes Kepler"),
    ("archimedes", "Archimedes"),
    ("ludwig_wittgenstein", "Ludwig Wittgenstein"),
    ("baruch_spinoza", "Baruch Spinoza"),
    ("karl_popper", "Karl Popper"),
    ("edsger_dijkstra", "Edsger W. Dijkstra"),
    ("norbert_wiener", "Norbert Wiener"),
    ("paul_dirac", "Paul Dirac"),
    ("roger_bacon", "Roger Bacon"),
    ("plutarch", "Plutarch"),
    ("seneca", "Seneca the Younger"),
    ("friedrich_nietzsche", "Friedrich Nietzsche"),
    ("carl_von_clausewitz", "Carl von Clausewitz"),
    ("pablo_picasso", "Pablo Picasso"),
    ("johann_wolfgang_von_goethe", "Johann Wolfgang von Goethe"),
    ("arnold_toynbee", "Arnold J. Toynbee"),
    ("alexis_de_tocqueville", "Alexis de Tocqueville"),
    ("alan_kay", "Alan Kay"),
    ("richard_hamming", "Richard Hamming"),
    ("james_clerk_maxwell", "James Clerk Maxwell"),
    ("michael_faraday", "Michael Faraday"),
]

DIAGRAM_CATEGORIES: dict[str, str] = {
    "anatomy": "human anatomy diagram",
    "cell_biology": "eukaryotic cell biology diagram",
    "dna_structure": "DNA double helix structure diagram",
    "electromagnetic_spectrum": "electromagnetic spectrum diagram",
    "neural_network": "artificial neural network diagram",
    "electronic_circuit": "electronic circuit schematic diagram",
    "thermodynamics": "thermodynamic cycle Carnot diagram",
    "organic_chemistry": "organic chemistry reaction mechanism",
    "periodic_table": "periodic table elements chart",
    "solar_system": "solar system planets diagram",
    "plate_tectonics": "plate tectonics diagram",
    "geology": "geological cross section diagram",
    "architecture_plan": "architectural floor plan",
    "bridge_truss": "bridge truss engineering diagram",
    "economics_supply_demand": "supply and demand economics curve",
    "computer_architecture": "CPU computer architecture diagram",
    "sorting_algorithm": "sorting algorithm visualization diagram",
    "cryptography": "public key cryptography diagram",
    "optics_refraction": "optics light refraction prism diagram",
    "quantum_mechanics": "quantum mechanics wave function diagram",
    "human_brain": "human brain lobes anatomy diagram",
    "human_heart": "human heart anatomy diagram",
    "botany_flower": "flower anatomy botany diagram",
    "ecology_food_web": "ecological food web diagram",
    "fluid_dynamics": "airfoil lift fluid dynamics diagram",
    "radar_principle": "radar system block diagram",
    "satellite_orbit": "satellite orbit diagram",
    "rocket_engine": "liquid rocket engine cycle diagram",
    "musical_notation": "musical notation circle of fifths chart",
    "color_theory": "color wheel theory diagram",
    "historical_maps": "historical empire map ancient world",
    "climate_map": "Koppen climate classification world map",
    "normal_distribution": "normal distribution statistics graph",
    "calculus": "calculus derivative tangent graph",
    "fractal_geometry": "Mandelbrot fractal geometry",
    "crystal_lattice": "crystal lattice structure diagram",
    "nuclear_fission": "nuclear fission chain reaction diagram",
    "microscope": "optical microscope diagram",
    "crispr": "CRISPR gene editing diagram",
    "machine_learning": "machine learning pipeline diagram",
}


def _ensure_dir(path: str) -> str:
    os.makedirs(path, exist_ok=True)
    return path


def _safe_slug(text: str, max_len: int = 64) -> str:
    tr_map = str.maketrans({
        "ç": "c", "Ç": "c", "ğ": "g", "Ğ": "g", "ı": "i", "İ": "i", "I": "i",
        "ö": "o", "Ö": "o", "ş": "s", "Ş": "s", "ü": "u", "Ü": "u",
    })
    s = (text or "").translate(tr_map).lower()
    s = re.sub(r"[^a-z0-9]+", "_", s).strip("_")
    return (s[:max_len].strip("_") or "item")


def _clean_query(name: str) -> str:
    q = re.sub(r"\([^)]*\)", "", name or "")
    q = re.sub(r"\b(Ön Lisans|Dersleri|Programı|Bölümü)\b", "", q, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", q).strip()


def _detect_image_ext(data: bytes, allow_svg: bool = False) -> str | None:
    if len(data) < 32:
        return None
    if data[:3] == b"\xff\xd8\xff":
        return ".jpg"
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        return ".png"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return ".webp"
    if allow_svg:
        head = data[:512].decode("utf-8", errors="ignore").lstrip().lower()
        if head.startswith("<svg") or ("<?xml" in head and "<svg" in head) or "<svg " in data[:2048].decode("utf-8", errors="ignore").lower():
            return ".svg"
    return None


def _is_good_url(url: str) -> bool:
    low = (url or "").lower()
    if not low.startswith("http"):
        return False
    if low.endswith(".svg") or ".svg/" in low or ".gif" in low or ".tif" in low or ".tiff" in low:
        return False
    return not any(bad in low for bad in BAD_FILENAME_TOKENS)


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
                ra = exc.headers.get("Retry-After") if exc.headers else None
                wait = float(ra) if (ra and ra.isdigit()) else base_delay * (2 ** attempt)
                time.sleep(min(wait, 25.0))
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
    raise RuntimeError(f"Failed: {url}")


def _http_get_json(url: str, timeout: int = 20, retries: int = 4) -> dict:
    for attempt in range(retries):
        data = json.loads(_http_get_bytes(url, timeout=timeout, retries=retries).decode("utf-8", errors="replace"))
        err = data.get("error") if isinstance(data, dict) else None
        if isinstance(err, dict) and err.get("code") in ("cirrussearch-too-busy-error", "ratelimited", "maxlag"):
            wait = min(2.0 * (2 ** attempt), 16.0)
            time.sleep(wait)
            continue
        return data
    return {}


def _download_verified_image(url: str, dst_no_ext: str, allow_svg: bool = False) -> tuple[str | None, int]:
    """Download image, verify magic bytes and size bounds, write with correct extension."""
    raw = _http_get_bytes(url, timeout=25, retries=3, base_delay=1.5)
    ext = _detect_image_ext(raw, allow_svg=allow_svg)
    if not ext:
        return None, 0
    min_b = 512 if ext == ".svg" else MIN_IMG_BYTES
    if len(raw) < min_b or len(raw) > MAX_IMG_BYTES:
        return None, 0
    dst = f"{dst_no_ext}{ext}"
    _ensure_dir(os.path.dirname(dst))
    with open(dst, "wb") as fh:
        fh.write(raw)
    return dst, len(raw)


def _find_existing_file(dst_no_ext: str) -> str | None:
    for ext in (".jpg", ".png", ".webp", ".svg"):
        p = f"{dst_no_ext}{ext}"
        if os.path.isfile(p) and os.path.getsize(p) >= 512:
            return p
    return None


def _wiki_search_image(lang: str, query: str, used_urls: set[str], thumb_size: int = 640, min_w: int = 280, min_h: int = 180) -> dict | None:
    try:
        params = urllib.parse.urlencode({
            "action": "query",
            "generator": "search",
            "gsrsearch": query,
            "gsrlimit": "8",
            "prop": "pageimages",
            "piprop": "thumbnail",
            "pithumbsize": str(thumb_size),
            "pilicense": "free",
            "format": "json",
        })
        data = _http_get_json(f"https://{lang}.wikipedia.org/w/api.php?{params}", timeout=15, retries=2)
        pages = sorted(
            (data.get("query") or {}).get("pages", {}).values(),
            key=lambda p: p.get("index", 999),
        )
        for p in pages:
            th = p.get("thumbnail") or {}
            src = th.get("source") or ""
            if th.get("width", 0) < min_w or th.get("height", 0) < min_h or not _is_good_url(src):
                continue
            with _LOCK:
                if src in used_urls:
                    continue
                used_urls.add(src)
            return {
                "url": src,
                "title": p.get("title", ""),
                "source": f"Wikipedia ({lang.upper()}) / Wikimedia Commons",
                "license": "Free / Wikimedia Commons",
            }
    except Exception:
        return None
    return None


def _commons_search_images(query: str, used_urls: set[str], limit: int = 1, iiurlwidth: int = 640, min_w: int = 400, min_h: int = 240, require_good_name: bool = True) -> list[dict]:
    hits: list[dict] = []
    try:
        params = urllib.parse.urlencode({
            "action": "query",
            "generator": "search",
            "gsrsearch": query,
            "gsrnamespace": "6",
            "gsrlimit": str(max(12, limit * 4)),
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": str(iiurlwidth),
            "format": "json",
        })
        data = _http_get_json(f"https://commons.wikimedia.org/w/api.php?{params}", timeout=18, retries=2)
        pages = sorted(
            (data.get("query") or {}).get("pages", {}).values(),
            key=lambda p: p.get("index", 999),
        )
        for p in pages:
            if len(hits) >= limit:
                break
            infos = p.get("imageinfo") or []
            if not infos:
                continue
            ii = infos[0]
            mime = (ii.get("mime") or "").lower()
            if mime not in ("image/jpeg", "image/png", "image/webp"):
                continue
            if ii.get("width", 0) < min_w or ii.get("height", 0) < min_h:
                continue
            meta = ii.get("extmetadata") or {}
            lic = (meta.get("LicenseShortName", {}).get("value") or "").strip()
            if not any(tok in lic.lower() for tok in ALLOWED_LICENSES):
                continue
            src = ii.get("thumburl") or ii.get("url") or ""
            if require_good_name and not _is_good_url(src):
                continue
            if not src.startswith("http"):
                continue
            with _LOCK:
                if src in used_urls:
                    continue
                used_urls.add(src)
            hits.append({
                "url": src,
                "title": p.get("title", ""),
                "source": "Wikimedia Commons",
                "source_url": ii.get("descriptionurl", ""),
                "license": lic,
                "width": ii.get("width", 0),
                "height": ii.get("height", 0),
            })
    except Exception:
        pass
    return hits


def _write_json(path: str, data: object) -> None:
    _ensure_dir(os.path.dirname(path))
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, indent=2, sort_keys=True)


# ---------------------------------------------------------------------------
# 1. All 374/374 ZEHRA Departments
# ---------------------------------------------------------------------------
def harvest_departments() -> dict:
    print("\n=== [1/5] Downloading All 374/374 Department Visuals ===")
    out_dir = _ensure_dir(os.path.join(ASSETS_DIR, "departments"))
    credits_path = os.path.join(out_dir, "CREDITS.json")

    catalog = json.loads(open(CATALOG_PATH, encoding="utf-8").read())
    all_depts = [
        d for f in catalog.get("faculties", []) for d in f.get("disciplines", [])
    ]
    dept_images = {}
    if os.path.isfile(DEPT_IMAGES_JSON):
        dept_images = json.loads(open(DEPT_IMAGES_JSON, encoding="utf-8").read())

    credits = {}
    if os.path.isfile(credits_path):
        try:
            credits = json.loads(open(credits_path, encoding="utf-8").read())
        except Exception:
            credits = {}

    used_urls: set[str] = {v.get("url", "") for v in dept_images.values() if v.get("url")}

    # Phase A: Resolve missing URLs for any departments not yet in department_images.json
    missing = [d for d in all_depts if d["page_slug"] not in dept_images or not dept_images[d["page_slug"]].get("url")]
    print(f"  Resolving {len(missing)} missing department image URLs (out of {len(all_depts)} total)...")

    def _resolve_missing(d: dict) -> tuple[str, dict | None]:
        time.sleep(0.35)
        q = _clean_query(d["name"])
        short_q = " ".join(q.split()[:2])
        hit = _wiki_search_image("tr", q, used_urls, thumb_size=640)
        if not hit and short_q and short_q != q:
            hit = _wiki_search_image("tr", short_q, used_urls, thumb_size=640)
        if not hit:
            hit = _wiki_search_image("en", q, used_urls, thumb_size=640)
        if not hit:
            c_hits = _commons_search_images(q, used_urls, limit=1, iiurlwidth=640)
            hit = c_hits[0] if c_hits else None
        if not hit and short_q and short_q != q:
            c_hits = _commons_search_images(short_q, used_urls, limit=1, iiurlwidth=640)
            hit = c_hits[0] if c_hits else None
        if not hit:
            # Broader fallback: faculty/group name
            grp = _clean_query(d.get("uni_group_title") or d.get("faculty_title") or "university science")
            c_hits = _commons_search_images(grp, used_urls, limit=1, iiurlwidth=640)
            hit = c_hits[0] if c_hits else None
        return d["page_slug"], hit

    if missing:
        with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
            futs = [ex.submit(_resolve_missing, d) for d in missing]
            for i, fut in enumerate(concurrent.futures.as_completed(futs), 1):
                slug, hit = fut.result()
                if hit:
                    dept_images[slug] = {
                        "source": hit.get("source", "Wikimedia Commons"),
                        "title": hit.get("title", ""),
                        "url": hit["url"],
                    }
                if i % 25 == 0 or i == len(missing):
                    print(f"    URL resolve: {i}/{len(missing)} (total URLs={len(dept_images)})")

    # Phase B: Download every department image locally into assets/departments/<slug>.<ext>
    print(f"  Downloading local files for {len(all_depts)} departments...")

    def _download_one(d: dict) -> tuple[str, dict | None]:
        slug = d["page_slug"]
        safe_name = _safe_slug(slug, max_len=76)
        dst_no_ext = os.path.join(out_dir, safe_name)
        existing = _find_existing_file(dst_no_ext)
        info = dept_images.get(slug) or {}
        if existing:
            rel = f"departments/{os.path.basename(existing)}"
            info["local_file"] = rel
            return slug, {
                "file": os.path.basename(existing),
                "local_file": rel,
                "title": info.get("title", ""),
                "source": info.get("source", "Wikimedia Commons"),
                "url": info.get("url", ""),
                "bytes": os.path.getsize(existing),
            }

        url = info.get("url") or ""
        if not url:
            return slug, None

        time.sleep(0.35)
        try:
            saved_p, sz = _download_verified_image(url, dst_no_ext, allow_svg=False)
            if not saved_p:
                # Try one alternate Commons image
                q = _clean_query(d["name"])
                alts = _commons_search_images(q, used_urls, limit=1, iiurlwidth=640)
                if alts:
                    url = alts[0]["url"]
                    saved_p, sz = _download_verified_image(url, dst_no_ext, allow_svg=False)
                    if saved_p:
                        info = {
                            "source": alts[0]["source"],
                            "title": alts[0]["title"],
                            "url": url,
                        }
            if saved_p:
                rel = f"departments/{os.path.basename(saved_p)}"
                info["local_file"] = rel
                with _LOCK:
                    dept_images[slug] = info
                return slug, {
                    "file": os.path.basename(saved_p),
                    "local_file": rel,
                    "title": info.get("title", ""),
                    "source": info.get("source", "Wikimedia Commons"),
                    "url": url,
                    "bytes": sz,
                }
        except Exception:
            pass
        return slug, None

    downloaded = 0
    failed = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
        futs = [ex.submit(_download_one, d) for d in all_depts]
        for i, fut in enumerate(concurrent.futures.as_completed(futs), 1):
            slug, cred = fut.result()
            if cred:
                credits[slug] = cred
                dept_images.setdefault(slug, {})["local_file"] = cred["local_file"]
                downloaded += 1
            else:
                failed += 1
            if i % 50 == 0 or i == len(all_depts):
                print(f"    Download progress: {i}/{len(all_depts)} (ok={downloaded}, fail={failed})")

    _write_json(DEPT_IMAGES_JSON, dept_images)
    _write_json(credits_path, credits)
    print(f"  [OK] Departments visual corpus: {downloaded}/{len(all_depts)} downloaded locally (fail={failed}).")
    return {"downloaded": downloaded, "total": len(all_depts), "failed": failed}


# ---------------------------------------------------------------------------
# 2. Polymath Pantheon Portraits
# ---------------------------------------------------------------------------
def harvest_polymaths() -> dict:
    print("\n=== [2/5] Downloading Polymath Pantheon Portraits ===")
    out_dir = _ensure_dir(os.path.join(ASSETS_DIR, "polymaths"))
    credits_path = os.path.join(out_dir, "CREDITS.json")
    credits = json.loads(open(credits_path, encoding="utf-8").read()) if os.path.isfile(credits_path) else {}
    used_urls: set[str] = set()

    def _fetch_portrait(item: tuple[str, str]) -> tuple[str, dict | None]:
        slug, title = item
        dst_no_ext = os.path.join(out_dir, slug)
        existing = _find_existing_file(dst_no_ext)
        if existing and slug in credits:
            return slug, credits[slug]

        time.sleep(0.25)
        try:
            params = urllib.parse.urlencode({
                "action": "query",
                "titles": title,
                "redirects": "1",
                "prop": "pageimages",
                "piprop": "thumbnail",
                "pithumbsize": "640",
                "pilicense": "free",
                "format": "json",
            })
            data = _http_get_json(f"https://en.wikipedia.org/w/api.php?{params}", timeout=15, retries=2)
            pages = (data.get("query") or {}).get("pages") or {}
            src = ""
            page_title = title
            for pid, p in pages.items():
                if str(pid) == "-1":
                    continue
                th = p.get("thumbnail") or {}
                cand = th.get("source") or ""
                if cand and _is_good_url(cand):
                    src = cand
                    page_title = p.get("title", title)
                    break
            if not src:
                hit = _wiki_search_image("en", title, used_urls, thumb_size=640, min_w=200, min_h=200)
                if hit:
                    src = hit["url"]
                    page_title = hit["title"]
            if not src:
                c_hits = _commons_search_images(f"{title} portrait", used_urls, limit=1, iiurlwidth=640, min_w=250, min_h=250)
                if c_hits:
                    src = c_hits[0]["url"]
                    page_title = c_hits[0]["title"]
            if not src:
                return slug, None

            saved_p, sz = _download_verified_image(src, dst_no_ext, allow_svg=False)
            if saved_p:
                return slug, {
                    "file": os.path.basename(saved_p),
                    "name": title,
                    "title": page_title,
                    "source": "Wikipedia (EN) / Wikimedia Commons",
                    "url": src,
                    "bytes": sz,
                }
        except Exception:
            pass
        return slug, None

    ok = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=2) as ex:
        futs = [ex.submit(_fetch_portrait, p) for p in POLYMATHS]
        for i, fut in enumerate(concurrent.futures.as_completed(futs), 1):
            slug, cred = fut.result()
            if cred:
                credits[slug] = cred
                ok += 1
            if i % 20 == 0 or i == len(POLYMATHS):
                print(f"  Polymaths progress: {i}/{len(POLYMATHS)} (ok={ok})")

    _write_json(credits_path, credits)
    print(f"  [OK] Polymaths portraits: {ok}/{len(POLYMATHS)} downloaded.")
    return {"downloaded": ok, "total": len(POLYMATHS)}


# ---------------------------------------------------------------------------
# 3. Scientific, Technical & Academic Diagrams
# ---------------------------------------------------------------------------
def harvest_diagrams() -> dict:
    print("\n=== [3/5] Downloading Scientific & Academic Diagrams ===")
    out_dir = _ensure_dir(os.path.join(ASSETS_DIR, "diagrams"))
    credits_path = os.path.join(out_dir, "CREDITS.json")
    credits = json.loads(open(credits_path, encoding="utf-8").read()) if os.path.isfile(credits_path) else {}
    used_urls: set[str] = {v.get("url", "") for v in credits.values() if v.get("url")}

    total_ok = 0
    per_cat = 5
    cats = list(DIAGRAM_CATEGORIES.items())
    for c_idx, (cat_key, query) in enumerate(cats, 1):
        cat_dir = _ensure_dir(os.path.join(out_dir, cat_key))
        existing_imgs = [f for f in os.listdir(cat_dir) if f.lower().endswith((".jpg", ".png", ".webp"))]
        if len(existing_imgs) >= per_cat:
            total_ok += len(existing_imgs)
            continue

        hits = _commons_search_images(
            query, used_urls, limit=per_cat + 3, iiurlwidth=960, min_w=500, min_h=350, require_good_name=True
        )
        time.sleep(0.6)
        saved_in_cat = len(existing_imgs)
        if len(hits) + saved_in_cat < 3:
            try:
                wp_params = urllib.parse.urlencode({
                    "action": "query",
                    "generator": "search",
                    "gsrsearch": query,
                    "gsrlimit": "12",
                    "prop": "pageimages",
                    "piprop": "thumbnail",
                    "pithumbsize": "960",
                    "pilicense": "free",
                    "format": "json",
                })
                wp_data = _http_get_json(f"https://en.wikipedia.org/w/api.php?{wp_params}", timeout=18, retries=2)
                wp_pages = sorted(
                    (wp_data.get("query") or {}).get("pages", {}).values(),
                    key=lambda p: p.get("index", 999),
                )
                for p in wp_pages:
                    th = p.get("thumbnail") or {}
                    src = th.get("source") or ""
                    if th.get("width", 0) < 320 or th.get("height", 0) < 200 or not _is_good_url(src):
                        continue
                    with _LOCK:
                        if src in used_urls:
                            continue
                        used_urls.add(src)
                    hits.append({
                        "url": src,
                        "title": p.get("title", ""),
                        "source": "Wikipedia (EN) / Wikimedia Commons",
                        "source_url": "",
                        "license": "Free / Wikimedia Commons",
                    })
            except Exception:
                pass
            time.sleep(0.4)
        for h_i, h in enumerate(hits, 1):
            if saved_in_cat >= per_cat:
                break
            clean_t = _safe_slug(h.get("title", "").replace("File:", "").rsplit(".", 1)[0], max_len=48)
            fname_base = f"{saved_in_cat + 1:02d}_{clean_t}"
            dst_no_ext = os.path.join(cat_dir, fname_base)
            try:
                saved_p, sz = _download_verified_image(h["url"], dst_no_ext, allow_svg=False)
                if saved_p:
                    rel = f"{cat_key}/{os.path.basename(saved_p)}"
                    credits[rel] = {
                        "category": cat_key,
                        "file": rel,
                        "title": h.get("title", ""),
                        "license": h.get("license", ""),
                        "source_url": h.get("source_url", ""),
                        "url": h["url"],
                        "bytes": sz,
                    }
                    saved_in_cat += 1
            except Exception:
                pass
            time.sleep(0.25)

        total_ok += saved_in_cat
        if c_idx % 8 == 0 or c_idx == len(cats):
            print(f"  Diagrams progress: {c_idx}/{len(cats)} categories ({total_ok} diagrams saved)")

    _write_json(credits_path, credits)
    print(f"  [OK] Diagrams corpus: {total_ok} diagrams across {len(cats)} categories.")
    return {"downloaded": total_ok, "categories": len(cats)}


# ---------------------------------------------------------------------------
# 4. OpenStax Textbook Covers
# ---------------------------------------------------------------------------
def harvest_textbooks() -> dict:
    print("\n=== [4/5] Downloading OpenStax Textbook Covers ===")
    books_path = os.path.join(DATASETS_DIR, "openstax_textbooks", "books.json")
    if not os.path.isfile(books_path):
        print("  [SKIP] datasets/openstax_textbooks/books.json not found yet.")
        return {"downloaded": 0, "total": 0}

    out_dir = _ensure_dir(os.path.join(ASSETS_DIR, "textbooks"))
    credits_path = os.path.join(out_dir, "CREDITS.json")
    credits = json.loads(open(credits_path, encoding="utf-8").read()) if os.path.isfile(credits_path) else {}

    books = json.loads(open(books_path, encoding="utf-8").read())
    todo = [b for b in books if (b.get("cover_url") or b.get("title_image_url"))]
    print(f"  Found {len(todo)}/{len(books)} OpenStax books with cover URLs.")

    def _dl_book(b: dict) -> tuple[str, dict | None]:
        slug = _safe_slug(b.get("slug") or b.get("title") or str(b.get("id", "book")), max_len=64)
        dst_no_ext = os.path.join(out_dir, slug)
        existing = _find_existing_file(dst_no_ext)
        if existing and slug in credits:
            return slug, credits[slug]
        url = b.get("cover_url") or b.get("title_image_url") or ""
        if not url:
            return slug, None
        try:
            saved_p, sz = _download_verified_image(url, dst_no_ext, allow_svg=True)
            if saved_p:
                return slug, {
                    "file": os.path.basename(saved_p),
                    "title": b.get("title", ""),
                    "subjects": b.get("subjects", []),
                    "license": b.get("license", "CC BY"),
                    "url": url,
                    "bytes": sz,
                }
        except Exception:
            pass
        return slug, None

    ok = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        futs = [ex.submit(_dl_book, b) for b in todo]
        for i, fut in enumerate(concurrent.futures.as_completed(futs), 1):
            slug, cred = fut.result()
            if cred:
                credits[slug] = cred
                ok += 1
            if i % 30 == 0 or i == len(todo):
                print(f"  OpenStax covers: {i}/{len(todo)} (ok={ok})")

    _write_json(credits_path, credits)
    print(f"  [OK] OpenStax covers: {ok}/{len(todo)} downloaded.")
    return {"downloaded": ok, "total": len(todo)}


# ---------------------------------------------------------------------------
# 5. MIT OpenCourseWare Featured Course Visuals
# ---------------------------------------------------------------------------
def harvest_mit_ocw_visuals(target_count: int = 150) -> dict:
    print("\n=== [5/5] Downloading MIT OCW Featured Course Visuals ===")
    courses_path = os.path.join(DATASETS_DIR, "mit_ocw", "mit_ocw_courses.jsonl")
    if not os.path.isfile(courses_path):
        print("  [SKIP] datasets/mit_ocw/mit_ocw_courses.jsonl not found yet.")
        return {"downloaded": 0, "total": 0}

    out_dir = _ensure_dir(os.path.join(ASSETS_DIR, "mit_ocw"))
    credits_path = os.path.join(out_dir, "CREDITS.json")
    credits = json.loads(open(credits_path, encoding="utf-8").read()) if os.path.isfile(credits_path) else {}

    by_dept: dict[str, list[dict]] = defaultdict(list)
    with open(courses_path, "r", encoding="utf-8") as fh:
        for line in fh:
            if not line.strip():
                continue
            r = json.loads(line)
            img = r.get("image_thumbnail") or r.get("image_src") or ""
            if not img:
                continue
            if img.startswith("/"):
                img = f"https://ocw.mit.edu{img}"
            if not img.startswith("http"):
                continue
            depts = r.get("department_numbers") or ["OTHER"]
            primary_d = str(depts[0])
            by_dept[primary_d].append({**r, "_img_url": img})

    # Round-robin diverse sample across all MIT departments
    selected: list[dict] = []
    seen_urls: set[str] = set()
    dept_keys = sorted(by_dept.keys())
    round_i = 0
    while len(selected) < target_count:
        added_this_round = False
        for dk in dept_keys:
            lst = by_dept[dk]
            if round_i < len(lst):
                item = lst[round_i]
                if item["_img_url"] not in seen_urls:
                    seen_urls.add(item["_img_url"])
                    selected.append(item)
                    added_this_round = True
                    if len(selected) >= target_count:
                        break
        if not added_this_round:
            break
        round_i += 1

    print(f"  Sampled {len(selected)} diverse courses across {len(dept_keys)} MIT departments.")

    def _dl_mit(c: dict) -> tuple[str, dict | None]:
        cnum = _safe_slug(c.get("course_number", "course"), max_len=16)
        title_s = _safe_slug(c.get("title", "untitled"), max_len=44)
        key = f"{cnum}_{title_s}"
        dst_no_ext = os.path.join(out_dir, key)
        existing = _find_existing_file(dst_no_ext)
        if existing and key in credits:
            return key, credits[key]
        url = c["_img_url"]
        try:
            saved_p, sz = _download_verified_image(url, dst_no_ext, allow_svg=False)
            if saved_p:
                return key, {
                    "file": os.path.basename(saved_p),
                    "course_number": c.get("course_number", ""),
                    "title": c.get("title", ""),
                    "department": (c.get("department_numbers") or [""])[0],
                    "license": c.get("license", "CC BY-NC-SA 4.0"),
                    "course_url": c.get("url", ""),
                    "url": url,
                    "bytes": sz,
                }
        except Exception:
            pass
        return key, None

    ok = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as ex:
        futs = [ex.submit(_dl_mit, c) for c in selected]
        for i, fut in enumerate(concurrent.futures.as_completed(futs), 1):
            key, cred = fut.result()
            if cred:
                credits[key] = cred
                ok += 1
            if i % 30 == 0 or i == len(selected):
                print(f"  MIT OCW visuals: {i}/{len(selected)} (ok={ok})")

    _write_json(credits_path, credits)
    print(f"  [OK] MIT OCW visuals: {ok}/{len(selected)} downloaded.")
    return {"downloaded": ok, "total": len(selected)}


# ---------------------------------------------------------------------------
# Visual Corpus Manifest
# ---------------------------------------------------------------------------
def build_visual_manifest() -> dict:
    collections = ("departments", "polymaths", "diagrams", "textbooks", "mit_ocw", "faculties")
    summary = {}
    total_files = 0
    total_bytes = 0
    for col in collections:
        cdir = os.path.join(ASSETS_DIR, col)
        files = 0
        bsize = 0
        if os.path.isdir(cdir):
            for dp, _, fns in os.walk(cdir):
                for fn in fns:
                    if fn.lower().endswith((".jpg", ".jpeg", ".png", ".webp", ".svg")):
                        fp = os.path.join(dp, fn)
                        files += 1
                        bsize += os.path.getsize(fp)
        summary[col] = {
            "files": files,
            "bytes": bsize,
            "size_mb": round(bsize / (1024 * 1024), 2),
        }
        total_files += files
        total_bytes += bsize

    manifest = {
        "generated_at": datetime.datetime.now(datetime.timezone.utc).isoformat(),
        "total_images": total_files,
        "total_bytes": total_bytes,
        "total_mb": round(total_bytes / (1024 * 1024), 2),
        "collections": summary,
    }
    _write_json(os.path.join(ASSETS_DIR, "VISUAL_CORPUS_MANIFEST.json"), manifest)
    print(f"\n[VISUAL MANIFEST] Total: {total_files} images, {manifest['total_mb']} MB -> assets/VISUAL_CORPUS_MANIFEST.json")
    return manifest


def main() -> None:
    parser = argparse.ArgumentParser(description="Harvest massive local open-license visual corpus.")
    parser.add_argument("--all", action="store_true", help="Download all visual collections")
    parser.add_argument("--departments", action="store_true", help="All 374/374 ZEHRA department visuals")
    parser.add_argument("--polymaths", action="store_true", help="Polymath Pantheon portraits")
    parser.add_argument("--diagrams", action="store_true", help="Scientific & academic diagrams")
    parser.add_argument("--textbooks", action="store_true", help="OpenStax textbook covers")
    parser.add_argument("--mit-ocw", action="store_true", help="MIT OCW featured course visuals")
    args = parser.parse_args()

    run_all = args.all or not any([
        args.departments, args.polymaths, args.diagrams, args.textbooks, args.mit_ocw,
    ])

    if run_all or args.departments:
        harvest_departments()
    if run_all or args.polymaths:
        harvest_polymaths()
    if run_all or args.diagrams:
        harvest_diagrams()
    if run_all or args.textbooks:
        harvest_textbooks()
    if run_all or args.mit_ocw:
        harvest_mit_ocw_visuals()

    build_visual_manifest()


if __name__ == "__main__":
    main()
