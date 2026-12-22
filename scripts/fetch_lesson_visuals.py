#!/usr/bin/env python3
"""Ders görsellerini Wikimedia Commons'tan indirir.

`scripts/data/lesson_visual_topics.txt` her bölüm için dört İngilizce Vikipedi maddesi
sayar. Bu betik her maddenin özgür lisanslı kapak görselini, Türkçe adını ve Türkçe
Vikipedi'deki kısa tanımını alır; görseli 800 piksellik WebP olarak
`assets/lessons/` altına, künyesini `assets/lessons/manifest.json` dosyasına yazar.
Daha önce indirilen maddeler atlanır; `--refresh` hepsini yeniden indirir.

    python scripts/fetch_lesson_visuals.py
    python scripts/weave_lesson_visuals.py     # görselleri derslere yerleştirir
"""
from __future__ import annotations

import argparse
import html
import io
import json
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOPICS = ROOT / "scripts" / "data" / "lesson_visual_topics.txt"
SKIP = ROOT / "scripts" / "data" / "lesson_visual_skip.txt"
OUT = ROOT / "assets" / "lessons"
MANIFEST = OUT / "manifest.json"
UA = "UAOS-lesson-visuals/1.0 (https://github.com/bahattinyunus/solopreneur-ai-knowledge-os)"
EN = "https://en.wikipedia.org/w/api.php"
TR = "https://tr.wikipedia.org/w/api.php"
COMMONS = "https://commons.wikimedia.org/w/api.php"
WIKIDATA = "https://www.wikidata.org/w/api.php"
BAD_NAME = re.compile(r"logo|flag_of|(^|[\s_\-])icon|stub|ambox|question_book|commons-logo|edit-|padlock|crystal_clear|wikt", re.I)
MAX_W, MAX_H = 800, 900


def read_topics(path: Path = TOPICS) -> dict[str, list[str]]:
    """`container/slug` -> madde başlıkları."""
    out: dict[str, list[str]] = {}
    container = None
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if line.startswith("# ") and " " not in line[2:]:
            container = line[2:]
            continue
        if not line or line.startswith("#"):
            continue
        slug, _, rest = line.partition(":")
        out[f"{container}/{slug.strip()}"] = [t.strip() for t in rest.split(";") if t.strip()]
    return out


def topic_slug(title: str) -> str:
    text = unicodedata.normalize("NFKD", title).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "_", text.lower()).strip("_")


def api(url: str, **params: str) -> dict:
    params.update(format="json", formatversion="2")
    req = urllib.request.Request(url + "?" + urllib.parse.urlencode(params), headers={"User-Agent": UA})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=40) as res:
                return json.load(res)
        except (urllib.error.URLError, TimeoutError) as err:
            time.sleep(2 + attempt * 3)
            last = err
    raise RuntimeError(f"API failed: {url} {last}")


def chunks(items: list[str], n: int):
    for i in range(0, len(items), n):
        yield items[i : i + n]


def query_all(url: str, titles: list[str], **params: str) -> tuple[dict[str, dict], dict[str, str]]:
    """Sayfaları başlığa göre döndürür; yönlendirme ve normalleştirmeleri izler."""
    pages: dict[str, dict] = {}
    alias: dict[str, str] = {}
    for batch in chunks(titles, 50):
        cont: dict[str, str] = {}
        while True:
            data = api(url, action="query", redirects="1", titles="|".join(batch), **params, **cont)
            q = data.get("query", {})
            for key in ("normalized", "redirects"):
                for m in q.get(key, []):
                    alias[m["from"]] = m["to"]
            for p in q.get("pages", []):
                merged = pages.setdefault(p["title"], {})
                for k, v in p.items():
                    if isinstance(v, list) and isinstance(merged.get(k), list):
                        merged[k].extend(v)
                    else:
                        merged[k] = v
            if "continue" not in data:
                break
            cont = {k: str(v) for k, v in data["continue"].items()}
    return pages, alias


def resolve(title: str, alias: dict[str, str]) -> str:
    seen = set()
    while title in alias and title not in seen:
        seen.add(title)
        title = alias[title]
    return title


def clean_text(text: str, limit: int = 330) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    text = re.sub(r"\s*\([^)]*(?:telaffuz|\bd\.|IPA|okunuşu)[^)]*\)", "", text)
    if len(text) > limit:
        cut = text[:limit]
        end = max(cut.rfind(". "), cut.rfind("! "), cut.rfind("? "))
        text = cut[: end + 1] if end > 120 else cut.rsplit(" ", 1)[0] + "…"
    text = re.sub(r"[*_`\[\]<>|]", "", text)
    return text.replace("$", "\\$")


def strip_html(value: str, limit: int = 70) -> str:
    text = html.unescape(re.sub(r"<[^>]+>", "", value or ""))
    text = re.sub(r"[*_`\[\]<>|$]", "", re.sub(r"\s+", " ", text)).strip()
    return text if len(text) <= limit else text[:limit].rsplit(" ", 1)[0] + "…"


def image_info(files: list[str]) -> dict[str, dict]:
    out: dict[str, dict] = {}
    pages, alias = query_all(
        COMMONS, [f"File:{f}" for f in files], prop="imageinfo",
        iiprop="url|size|mime|extmetadata", iiurlwidth="960",
        iiextmetadatafilter="Artist|LicenseShortName|LicenseUrl|Credit",
    )
    for f in files:
        page = pages.get(resolve(f"File:{f}", alias).replace("_", " ")) or pages.get(resolve(f"File:{f}", alias))
        info = (page or {}).get("imageinfo", [None])[0]
        if info:
            out[f] = info
    return out


def usable(name: str, info: dict) -> bool:
    if BAD_NAME.search(name):
        return False
    if info.get("mime") not in ("image/jpeg", "image/png", "image/svg+xml", "image/tiff", "image/webp", "video/webm"):
        return False
    if info.get("mime") == "image/svg+xml":
        return True
    return info.get("width", 0) >= 420 and info.get("height", 0) >= 280


def search_commons(title: str) -> tuple[str, dict] | None:
    """Kapak görseli olmayan maddeler için Commons araması."""
    query = re.sub(r"\s*\([^)]*\)", "", title)
    data = {}
    for attempt in range(2):
        data = api(
            COMMONS, action="query", generator="search", gsrsearch=f"{query} filetype:bitmap",
            gsrnamespace="6", gsrlimit="8", prop="imageinfo", iiprop="url|size|mime|extmetadata",
            iiurlwidth="960", iiextmetadatafilter="Artist|LicenseShortName|LicenseUrl|Credit",
        )
        if "error" not in data:
            break
        time.sleep(3)
    pages = sorted(data.get("query", {}).get("pages", []), key=lambda p: p.get("index", 99))
    for p in pages:
        info = (p.get("imageinfo") or [None])[0]
        name = p["title"].split(":", 1)[1]
        if info and usable(name, info) and info["width"] >= info["height"] * 0.8 and info["width"] >= 800:
            return name, info
    return None


def article_image(title: str) -> tuple[str, dict] | None:
    """Maddenin içinde geçen ilk büyük, yatay fotoğraf."""
    data = api(EN, action="query", redirects="1", titles=title, prop="images", imlimit="60")
    files = [
        i["title"].split(":", 1)[1]
        for p in data.get("query", {}).get("pages", [])
        for i in p.get("images", [])
        if i["title"].lower().endswith((".jpg", ".jpeg", ".png"))
    ]
    infos = image_info(files[:40]) if files else {}
    words = [w for w in re.split(r"\W+", title.lower()) if len(w) > 3]
    ranked = sorted(
        (f for f in files if f in infos and usable(f, infos[f]) and infos[f]["width"] >= 800
         and infos[f]["width"] >= infos[f]["height"] * 0.8 and infos[f].get("mime") == "image/jpeg"),
        key=lambda f: -sum(w in f.lower() for w in words),
    )
    return (ranked[0], infos[ranked[0]]) if ranked else None


def download(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=60) as res:
                return res.read()
        except urllib.error.HTTPError as err:
            if err.code not in (429, 500, 502, 503):
                raise
            time.sleep(4 + attempt * 6)
        except (urllib.error.URLError, TimeoutError):
            time.sleep(3 + attempt * 3)
    raise RuntimeError(f"download failed: {url}")


def save_webp(data: bytes, dest: Path) -> tuple[int, int]:
    from PIL import Image

    img = Image.open(io.BytesIO(data))
    img.load()
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA")
        flat = Image.new("RGB", img.size, (255, 255, 255))
        flat.paste(img, mask=img.split()[-1])
        img = flat
    else:
        img = img.convert("RGB")
    img.thumbnail((MAX_W, MAX_H), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "WEBP", quality=74, method=6)
    return img.size


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--refresh", action="store_true", help="var olan görselleri de yeniden indir")
    ap.add_argument("--limit", type=int, default=0, help="yalnızca ilk N maddeyi işle (deneme)")
    args = ap.parse_args()

    departments = read_topics()
    manifest = {"topics": {}, "departments": {}}
    if MANIFEST.exists() and not args.refresh:
        manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    topics: dict[str, dict] = manifest["topics"]

    skip = {l.strip() for l in SKIP.read_text(encoding="utf-8").splitlines() if l.strip() and not l.startswith("#")} if SKIP.exists() else set()
    titles = sorted({t for ts in departments.values() for t in ts})
    todo = [t for t in titles if topic_slug(t) not in topics]
    if args.limit:
        todo = todo[: args.limit]
    print(f"{len(titles)} madde, {len(todo)} tanesi indirilecek")

    if todo:
        pages, alias = query_all(
            EN, todo, prop="pageimages|langlinks|pageprops", piprop="name", pilicense="free",
            pilimit="50", lllang="tr", lllimit="500", ppprop="wikibase_item",
        )
        meta: dict[str, dict] = {}
        for t in todo:
            page = pages.get(resolve(t, alias), {})
            tr = next((l["title"] for l in page.get("langlinks", []) if l.get("lang") == "tr"), None)
            meta[t] = {
                "en": page.get("title", t), "missing": page.get("missing", False) or not page,
                "file": page.get("pageimage"), "tr": tr,
                "qid": page.get("pageprops", {}).get("wikibase_item"),
            }

        # Türkçe adı olmayanlar için Wikidata etiketi
        need = sorted({m["qid"] for m in meta.values() if not m["tr"] and m["qid"]})
        labels: dict[str, str] = {}
        for batch in chunks(need, 50):
            data = api(WIKIDATA, action="wbgetentities", ids="|".join(batch), props="labels", languages="tr")
            for qid, ent in data.get("entities", {}).items():
                label = ent.get("labels", {}).get("tr", {}).get("value")
                if label:
                    labels[qid] = label

        # Türkçe Vikipedi'den kısa tanım
        tr_titles = sorted({m["tr"] for m in meta.values() if m["tr"]})
        extracts: dict[str, str] = {}
        for batch in chunks(tr_titles, 20):
            pg, al = query_all(TR, batch, prop="extracts", exintro="1", explaintext="1", exchars="600", exlimit="20")
            for t in batch:
                text = pg.get(resolve(t, al), {}).get("extract", "")
                if text:
                    extracts[t] = clean_text(text)

        # Kapak görseli olmayanlar: önce Wikidata (P18), sonra Türkçe madde
        qids = sorted({m["qid"] for m in meta.values() if m["qid"]})
        wd_pages, _ = query_all(WIKIDATA, qids, prop="pageimages", piprop="name", pilimit="50") if qids else ({}, {})
        tr_need = sorted({m["tr"] for m in meta.values() if m["tr"]})
        tr_pages, tr_alias = (
            query_all(TR, tr_need, prop="pageimages", piprop="name", pilicense="free", pilimit="50") if tr_need else ({}, {})
        )
        for m in meta.values():
            m["alt"] = [
                wd_pages.get(m["qid"] or "", {}).get("pageimage"),
                tr_pages.get(resolve(m["tr"] or "", tr_alias), {}).get("pageimage"),
            ]
        infos = image_info(sorted({f for m in meta.values() for f in [m["file"], *m["alt"]] if f}))

        def build(t: str) -> tuple[str, dict | None]:
            m = meta[t]
            name, info, fallback = None, None, False
            for cand in [m["file"], *m["alt"]]:
                if cand and infos.get(cand) and usable(cand, infos[cand]):
                    name, info = cand, infos[cand]
                    break
            if not name:
                found = None if m["en"] in skip or t in skip else (article_image(m["en"]) or search_commons(m["en"]))
                if not found:
                    return t, None
                name, info, fallback = found[0], found[1], True
            slug = topic_slug(t)
            try:
                w, h = save_webp(download(info.get("thumburl") or info["url"]), OUT / f"{slug}.webp")
            except Exception as err:  # bozuk ya da erişilemeyen dosya
                print(f"  ! {t}: {err}")
                return t, None
            ext = info.get("extmetadata", {})
            tr_name = m["tr"] or labels.get(m["qid"] or "") or m["en"]
            tr_name = re.sub(r"\s*\([^)]*\)$", "", tr_name)
            entry = {
                "title": tr_name[:1].upper() + tr_name[1:], "en": m["en"], "file": f"{slug}.webp",
                "width": w, "height": h,
                "page": f"https://tr.wikipedia.org/wiki/{urllib.parse.quote(m['tr'].replace(' ', '_'))}" if m["tr"]
                else f"https://en.wikipedia.org/wiki/{urllib.parse.quote(m['en'].replace(' ', '_'))}",
                "summary": extracts.get(m["tr"] or "", ""),
                "source": info.get("descriptionurl", ""),
                "artist": strip_html(ext.get("Artist", {}).get("value", "")) or "Wikimedia Commons",
                "license": strip_html(ext.get("LicenseShortName", {}).get("value", ""), 40) or "Özgür lisans",
            }
            if fallback:
                entry["fallback"] = True
            return t, entry

        with ThreadPoolExecutor(max_workers=3) as pool:
            for i, (t, entry) in enumerate(pool.map(build, todo), 1):
                if entry:
                    topics[topic_slug(t)] = entry
                else:
                    print(f"  - görsel bulunamadı: {t}")
                if i % 50 == 0:
                    print(f"  {i}/{len(todo)}", flush=True)
                    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")

    manifest["departments"] = {
        dept: [topic_slug(t) for t in ts if topic_slug(t) in topics] for dept, ts in sorted(departments.items())
    }
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    used = {s for ts in manifest["departments"].values() for s in ts}
    print(f"{len(topics)} görsel, {len(used)} tanesi kullanılıyor, {len(manifest['departments'])} bölüm")
    return 0


if __name__ == "__main__":
    sys.exit(main())
