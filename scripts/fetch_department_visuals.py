#!/usr/bin/env python3
"""
Fetch a unique, open-license (Wikimedia Commons / Wikipedia free license) image URL
for each of ULUĞ's 309 university departments and persist to `assets/department_images.json`.
"""

import concurrent.futures
import json
import os
import re
import sys
import threading
import time
import urllib.parse
import urllib.request

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CATALOG_PATH = os.path.join(ROOT_DIR, "site", "public", "data", "catalog.json")
OUT_PATH = os.path.join(ROOT_DIR, "assets", "department_images.json")
UA = "ULUG-OpenAcademicOS/6.0 (https://github.com/bahattinyunus/solopreneur-ai-knowledge-os)"

BAD_FILENAME_TOKENS = (
    "flag_of", "coat_of_arms", "logo", "emblem", "seal_of", "map", "locator",
    "icon", "symbol", "pictogram", "stub", "question_book", "commons-logo",
    "wikibooks", "wiktionary", "disambig", "ambox", "edit-clear",
)

ALLOWED_LICENSES = ("cc0", "public domain", "cc by", "cc-by", "pd")

_LOCK = threading.Lock()
_USED_URLS: set[str] = set()


def _clean_query(name: str) -> str:
    q = re.sub(r"\([^)]*\)", "", name or "")
    q = re.sub(r"\b(Ön Lisans|Dersleri|Programı|Bölümü)\b", "", q, flags=re.IGNORECASE)
    return re.sub(r"\s+", " ", q).strip()


def _is_good_url(url: str) -> bool:
    low = (url or "").lower()
    if not low.startswith("http"):
        return False
    if low.endswith(".svg") or ".svg/" in low or ".gif" in low:
        return False
    return not any(bad in low for bad in BAD_FILENAME_TOKENS)


def _http_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _claim_url(url: str) -> bool:
    with _LOCK:
        if url in _USED_URLS:
            return False
        _USED_URLS.add(url)
        return True


def _try_tr_wikipedia(query: str) -> dict | None:
    try:
        params = urllib.parse.urlencode({
            "action": "query",
            "generator": "search",
            "gsrsearch": query,
            "gsrlimit": "8",
            "prop": "pageimages",
            "piprop": "thumbnail",
            "pithumbsize": "640",
            "pilicense": "free",
            "format": "json",
        })
        data = _http_json(f"https://tr.wikipedia.org/w/api.php?{params}")
        pages = sorted(
            data.get("query", {}).get("pages", {}).values(),
            key=lambda p: p.get("index", 999),
        )
        for p in pages:
            thumb = p.get("thumbnail") or {}
            src = thumb.get("source", "")
            w = thumb.get("width", 0)
            h = thumb.get("height", 0)
            if w < 280 or h < 180 or not _is_good_url(src):
                continue
            if _claim_url(src):
                return {
                    "url": src,
                    "title": p.get("title", ""),
                    "source": "Wikipedia (TR) / Wikimedia Commons",
                }
    except Exception:
        return None
    return None


def _try_commons(query: str) -> dict | None:
    try:
        params = urllib.parse.urlencode({
            "action": "query",
            "generator": "search",
            "gsrsearch": query,
            "gsrnamespace": "6",
            "gsrlimit": "10",
            "prop": "imageinfo",
            "iiprop": "url|size|mime|extmetadata",
            "iiurlwidth": "640",
            "format": "json",
        })
        data = _http_json(f"https://commons.wikimedia.org/w/api.php?{params}")
        pages = sorted(
            data.get("query", {}).get("pages", {}).values(),
            key=lambda p: p.get("index", 999),
        )
        for p in pages:
            infos = p.get("imageinfo") or []
            if not infos:
                continue
            ii = infos[0]
            mime = (ii.get("mime") or "").lower()
            if mime not in ("image/jpeg", "image/png", "image/webp"):
                continue
            w = ii.get("width", 0)
            h = ii.get("height", 0)
            if w < 400 or h < 240:
                continue
            lic = (ii.get("extmetadata", {}).get("LicenseShortName", {}).get("value") or "").lower()
            if not any(tok in lic for tok in ALLOWED_LICENSES):
                continue
            src = ii.get("thumburl") or ii.get("url", "")
            if not _is_good_url(src):
                continue
            if _claim_url(src):
                return {
                    "url": src,
                    "title": p.get("title", ""),
                    "source": "Wikimedia Commons",
                }
    except Exception:
        return None
    return None


def _resolve_one(dept: dict) -> tuple[str, dict | None]:
    time.sleep(0.15)
    slug = dept["page_slug"]
    q = _clean_query(dept["name"])
    hit = _try_tr_wikipedia(q)
    if not hit:
        # Try shorter core term (first 2 words)
        short_q = " ".join(q.split()[:2])
        if short_q and short_q != q:
            hit = _try_tr_wikipedia(short_q)
    if not hit:
        hit = _try_commons(q)
    if not hit:
        short_q = " ".join(q.split()[:2])
        if short_q and short_q != q:
            hit = _try_commons(short_q)
    return slug, hit


def main():
    catalog = json.loads(open(CATALOG_PATH, encoding="utf-8").read())
    uni_depts = [
        d
        for f in catalog["faculties"]
        for d in f["disciplines"]
        if d.get("degree_level") != "extra"
    ]

    existing = {}
    if os.path.isfile(OUT_PATH):
        try:
            existing = json.loads(open(OUT_PATH, encoding="utf-8").read())
            for v in existing.values():
                if v.get("url"):
                    _USED_URLS.add(v["url"])
        except Exception:
            existing = {}

    todo = [d for d in uni_depts if d["page_slug"] not in existing]
    print(f"Resolving unique open-source visuals for {len(todo)}/{len(uni_depts)} university departments...")

    results = dict(existing)
    found = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as ex:
        futs = [ex.submit(_resolve_one, d) for d in todo]
        for idx, fut in enumerate(concurrent.futures.as_completed(futs), 1):
            slug, hit = fut.result()
            if hit:
                results[slug] = hit
                found += 1
            if idx % 50 == 0 or idx == len(todo):
                print(f"  Progress: {idx}/{len(todo)} checked ({len(results)} total matched)")

    with open(OUT_PATH, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(results, fh, ensure_ascii=False, indent=2, sort_keys=True)
    print(f"[OK] Saved {len(results)}/{len(uni_depts)} unique department visuals -> assets/department_images.json")


if __name__ == "__main__":
    main()
