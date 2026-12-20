#!/usr/bin/env python3
"""
Download 18 open-license (Public Domain / CC0 / CC BY / CC BY-SA) Wikimedia Commons
landscape visuals for ULUĞ's 13 Lisans Faculties and 5 MYOs into `assets/faculties/`.
"""

import json
import os
import sys
import time
import urllib.parse
import urllib.request

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT_DIR, "assets", "faculties")
UA = "ULUG-OpenAcademicOS/6.0 (https://github.com/bahattinyunus/solopreneur-ai-knowledge-os)"

ALLOWED_LICENSES = ("cc0", "public domain", "cc by", "cc-by", "pd")

QUERIES = {
    "fak-bilisim": ["server room", "supercomputer", "computer code"],
    "fak-muhendislik": ["bridge construction", "industrial robot", "turbine"],
    "fak-tip-saglik": ["medical laboratory", "microscope science", "hospital surgery"],
    "fak-fen": ["astronomy observatory", "physics laboratory"],
    "fak-iibf": ["financial district", "stock exchange", "city skyline"],
    "fak-hukuk-siyasal": ["courthouse architecture", "parliament building"],
    "fak-insan-toplum": ["university library", "reading room"],
    "fak-egitim": ["auditorium", "classroom", "university campus"],
    "fak-mimarlik": ["modern architecture", "contemporary museum"],
    "fak-sanat-iletisim": ["art gallery", "art museum"],
    "fak-dil-edebiyat": ["bookshelf", "manuscript", "library books"],
    "fak-tarim-doga": ["greenhouse farming", "wheat field"],
    "fak-spor-turizm": ["athletics stadium", "running track"],
    "myo-saglik": ["ambulance", "hospital room", "stethoscope"],
    "myo-teknik": ["circuit board", "electronics workbench"],
    "myo-ulastirma": ["aircraft cockpit", "airplane hangar"],
    "myo-sosyal-adalet": ["office meeting", "conference room"],
    "myo-tarim-gida": ["vineyard landscape", "agriculture farm"],
}


def _api_get(params: dict) -> dict:
    url = f"https://commons.wikimedia.org/w/api.php?{urllib.parse.urlencode(params)}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return json.loads(resp.read().decode("utf-8"))


def _pick_image(query: str) -> dict | None:
    data = _api_get({
        "action": "query",
        "generator": "search",
        "gsrsearch": query,
        "gsrnamespace": "6",
        "gsrlimit": "12",
        "prop": "imageinfo",
        "iiprop": "url|size|mime|extmetadata",
        "iiurlwidth": "900",
        "format": "json",
    })
    pages = list(data.get("query", {}).get("pages", {}).values())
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
        if w < 700 or h < 400 or w < h:
            continue
        meta = ii.get("extmetadata") or {}
        lic = (meta.get("LicenseShortName", {}).get("value") or "").strip()
        if not any(tok in lic.lower() for tok in ALLOWED_LICENSES):
            continue
        thumb = ii.get("thumburl") or ii.get("url")
        if not thumb:
            continue
        return {
            "title": p.get("title", ""),
            "url": thumb,
            "source_url": ii.get("descriptionurl", ""),
            "license": lic,
            "width": w,
            "height": h,
        }
    return None


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    credits_path = os.path.join(OUT_DIR, "CREDITS.json")
    credits = {}
    if os.path.isfile(credits_path):
        try:
            credits = json.loads(open(credits_path, encoding="utf-8").read())
        except Exception:
            credits = {}

    for unit_id, q_list in QUERIES.items():
        dst = os.path.join(OUT_DIR, f"{unit_id}.jpg")
        if os.path.isfile(dst) and os.path.getsize(dst) > 10_000 and unit_id in credits:
            print(f"[SKIP] {unit_id}.jpg already present")
            continue
        info = None
        for q in q_list:
            info = _pick_image(q)
            if info:
                break
        if not info:
            print(f"[WARN] No match for {unit_id}")
            continue
        req = urllib.request.Request(info["url"], headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=25) as r:
            raw = r.read()
        with open(dst, "wb") as fh:
            fh.write(raw)
        credits[unit_id] = {
            "file": f"{unit_id}.jpg",
            "title": info["title"],
            "license": info["license"],
            "source_url": info["source_url"],
            "bytes": len(raw),
        }
        print(f"[OK] {unit_id}.jpg ({len(raw)//1024} KB) | {info['license']} | {info['title']}")
        time.sleep(0.2)

    with open(credits_path, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(credits, fh, ensure_ascii=False, indent=2)
    print(f"\nDownloaded {len(credits)}/{len(QUERIES)} open-source Wikimedia Commons visuals.")


if __name__ == "__main__":
    main()
