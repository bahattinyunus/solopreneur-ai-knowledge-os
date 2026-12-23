#!/usr/bin/env python3
"""Kavram dosyalarının metnini Vikipedi'den derler.

`assets/lessons/manifest.json` her bölüm için dört kavram sayar. Bu betik her
kavramın Vikipedi maddesinden giriş paragraflarını, maddenin ana başlıklarını ve
komşu kavramları (ve onların tek cümlelik tanımlarını), ayrıca maddenin ilk iki ana
bölümünden birer "derinleşme" metni alır; sonucu `assets/concepts/dossier.json` dosyasına yazar.
Daha önce derlenen kavramlar atlanır; `--refresh` hepsini yeniden derler.

    python scripts/fetch_concept_dossiers.py
    python scripts/weave_concept_dossiers.py   # bölümlere KAVRAM_DOSYASI.md yazar
"""
from __future__ import annotations

import argparse
import datetime
import json
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "assets" / "lessons" / "manifest.json"
OUT = ROOT / "assets" / "concepts" / "dossier.json"
UA = "ZEHRA-concept-dossiers/1.0 (https://github.com/bahattinyunus/zehra-university)"
TEXT_LIMIT = 1700
SKIP_SECTIONS = {
    "kaynakça", "dış bağlantılar", "ayrıca bakınız", "notlar", "kaynaklar", "dipnotlar", "bibliyografya",
    "konuyla ilgili yayınlar", "ek okumalar", "özel", "genel", "galeri", "ileri okumalar", "daha fazla okuma",
    "references", "external links", "see also", "notes", "further reading", "bibliography", "citations",
    "sources", "footnotes", "gallery", "explanatory notes", "works cited", "general and cited references",
}
BAD_RELATED = re.compile(r"anlam ayrımı|disambiguation|listesi$|^list of |^liste:|^\d{3,4}$", re.I)


_LOCK = threading.Lock()
_NEXT = [0.0]
PACE = 0.25  # saniye; Vikipedi'nin istek sınırının altında kalmak için


def api(lang: str, **params: str) -> dict:
    params.update(format="json", formatversion="2")
    url = f"https://{lang}.wikipedia.org/w/api.php?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    last: Exception | None = None
    for attempt in range(6):
        with _LOCK:
            wait = _NEXT[0] - time.monotonic()
            _NEXT[0] = max(time.monotonic(), _NEXT[0]) + PACE
        if wait > 0:
            time.sleep(wait)
        try:
            with urllib.request.urlopen(req, timeout=40) as res:
                return json.load(res)
        except urllib.error.HTTPError as err:
            last = err
            pause = float(err.headers.get("Retry-After") or 0) if err.code == 429 else 0
            time.sleep(max(pause, 5 + attempt * 10))
        except (urllib.error.URLError, TimeoutError) as err:
            last = err
            time.sleep(2 + attempt * 3)
    raise RuntimeError(f"API failed: {url} {last}")


def page_ref(url: str) -> tuple[str, str]:
    """Vikipedi adresinden (dil, madde adı)."""
    parsed = urllib.parse.urlparse(url)
    return parsed.netloc.split(".")[0], urllib.parse.unquote(parsed.path.removeprefix("/wiki/")).replace("_", " ")


def clean_paragraphs(extract: str, limit: int = TEXT_LIMIT) -> list[str]:
    """Giriş metnini paragraflara böler ve `limit` karakterde cümle sonunda keser."""
    out: list[str] = []
    used = 0
    for raw in extract.split("\n"):
        para = re.sub(r"\s+", " ", raw).strip()
        para = re.sub(r"\s+([,.;:])", r"\1", re.sub(r"\(\s*[,;]?\s*\)", "", para))
        if len(para) < 40:
            continue
        room = limit - used
        if len(para) > room:
            cut = para[:room]
            end = max(cut.rfind(". "), cut.rfind("! "), cut.rfind("? "))
            if end < 120:
                break
            para = cut[: end + 1]
        out.append(para)
        used += len(para)
        if used >= limit - 120:
            break
    return out


def clean_sections(sections: list[dict]) -> list[str]:
    names: list[str] = []
    for sec in sections:
        if sec.get("toclevel") != 1:
            continue
        name = re.sub(r"<[^>]+>", "", sec.get("line", "")).strip()
        if name and name.lower() not in SKIP_SECTIONS and name not in names:
            names.append(name)
    return names[:8]


def clean_related(links: list[dict], title: str, lang: str, intro: str, known: set[str]) -> list[list[str]]:
    """Giriş bölümünün bağlantılarından komşu kavramlar: önce metinde adı geçenler, sonra ZEHRA kavramları."""
    lowered = intro.lower()
    ranked: list[tuple[int, int, str]] = []
    for link in links:
        name = link.get("title", "")
        if link.get("ns") != 0 or not link.get("exists") or not name or name == title or BAD_RELATED.search(name):
            continue
        at = lowered.find(name.lower())
        if at < 0 and name not in known:
            continue
        ranked.append((0 if at >= 0 else 1, at, name))
    ranked.sort()
    return [[name, f"https://{lang}.wikipedia.org/wiki/" + urllib.parse.quote(name.replace(" ", "_"))] for _, _, name in ranked[:5]]


def deep_sections(body: str, count: int = 2, limit: int = 900) -> list[list]:
    """Madde gövdesinden ilk `count` ana bölüm: [başlık, paragraflar]. Kaynakça türü bölümler ve formül satırları atlanır."""
    out: list[list] = []
    name: str | None = None
    lines: list[str] = []

    def close() -> None:
        if name and name.lower() not in SKIP_SECTIONS and len(out) < count:
            paragraphs = clean_paragraphs("\n".join(lines), limit)
            if sum(map(len, paragraphs)) >= 250:
                out.append([name, paragraphs])

    for line in body.split("\n"):
        head = re.fullmatch(r"(=+)\s*(.*?)\s*=+\s*", line)
        if head and len(head.group(1)) == 2:
            close()
            name, lines = head.group(2), []
        elif not head and "displaystyle" not in line and "\t" not in line:
            lines.append(line)
    close()
    return out


def deepen(lang: str, title: str) -> list[list]:
    full = api(lang, action="query", prop="extracts", explaintext="1", exsectionformat="wiki", redirects="1", titles=title)
    return deep_sections((full.get("query", {}).get("pages") or [{}])[0].get("extract", ""))


def intros(lang: str, titles: list[str]) -> dict[str, tuple[str, str]]:
    """İstenen ad -> (maddenin gerçek adı, giriş metni); 20'lik gruplarla sorulur."""
    out: dict[str, tuple[str, str]] = {}
    for i in range(0, len(titles), 20):
        batch = titles[i : i + 20]
        query = api(lang, action="query", prop="extracts", exintro="1", explaintext="1", exlimit="20", redirects="1",
                    titles="|".join(batch)).get("query", {})
        moved = {m["from"]: m["to"] for m in query.get("normalized", [])}
        redirected = {m["from"]: m["to"] for m in query.get("redirects", [])}
        found = {p["title"]: p.get("extract", "") for p in query.get("pages", []) if not p.get("missing")}
        for asked in batch:
            real = moved.get(asked, asked)
            real = redirected.get(real, real)
            if real in found:
                out[asked] = (real, found[real])
    return out


def fetch(lang: str, title: str, extract: str, known: set[str]) -> dict | None:
    paragraphs = clean_paragraphs(extract)
    if sum(map(len, paragraphs)) < 600:  # giriş kısaysa maddenin gövdesinden tamamla
        full = api(lang, action="query", prop="extracts", explaintext="1", exsectionformat="wiki", titles=title)
        body = (full.get("query", {}).get("pages") or [{}])[0].get("extract", "")
        kept: list[str] = []
        for line in body.split("\n"):
            if line.startswith("=="):
                if line.strip("= ").lower() in SKIP_SECTIONS:
                    break
                continue
            kept.append(line)
        longer = clean_paragraphs("\n".join(kept))
        if sum(map(len, longer)) > sum(map(len, paragraphs)):
            paragraphs = longer
    if not paragraphs:
        return None
    sections = clean_sections(api(lang, action="parse", page=title, prop="sections").get("parse", {}).get("sections", []))
    links = api(lang, action="parse", page=title, section="0", prop="links").get("parse", {}).get("links", [])
    return {"lang": lang, "text": paragraphs, "sections": sections,
            "related": clean_related(links, title, lang, " ".join(paragraphs), known)}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--refresh", action="store_true", help="tüm kavramları yeniden derle")
    ap.add_argument("--limit", type=int, default=0, help="yalnızca ilk N eksik kavramı derle")
    args = ap.parse_args()

    topics = json.loads(MANIFEST.read_text(encoding="utf-8"))["topics"]
    old = json.loads(OUT.read_text(encoding="utf-8")) if OUT.exists() and not args.refresh else {"topics": {}}
    done: dict[str, dict] = {k: v for k, v in old["topics"].items() if k in topics}
    neighbours: dict[str, dict[str, str]] = old.get("neighbours", {})
    todo = [slug for slug in sorted(topics) if slug not in done]
    if args.limit:
        todo = todo[: args.limit]

    known = {t["title"] for t in topics.values()}
    refs = {slug: page_ref(topics[slug]["page"]) for slug in todo}
    found: dict[str, tuple[str, str, str]] = {}
    for lang in sorted({lang for lang, _ in refs.values()}):
        got = intros(lang, sorted({title for l, title in refs.values() if l == lang}))
        for slug, (l, title) in refs.items():
            if l == lang and title in got:
                found[slug] = (lang, *got[title])
    print(f"{len(found)}/{len(todo)} giriş metni alındı", flush=True)

    def save() -> None:
        OUT.parent.mkdir(parents=True, exist_ok=True)
        payload = {"generated": datetime.date.today().isoformat(), "source": "Wikipedia (CC BY-SA 4.0)",
                   "topics": dict(sorted(done.items())),
                   "neighbours": {lang: dict(sorted(names.items())) for lang, names in sorted(neighbours.items())}}
        OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

    def work(slug: str) -> tuple[str, dict | None]:
        try:
            return slug, fetch(*found[slug], known)
        except Exception as err:  # ağ hatası tek kavramı düşürür, derlemeyi değil
            print(f"  ! {slug}: {err}", file=sys.stderr, flush=True)
            return slug, None

    with ThreadPoolExecutor(max_workers=3) as pool:
        for i, (slug, entry) in enumerate(pool.map(work, sorted(found)), 1):
            if entry:
                done[slug] = entry
            if i % 100 == 0:
                save()
                print(f"{i}/{len(found)}", flush=True)

    # Derinleşme metinleri: "body" alanı olmayan her kavram için maddenin ilk iki ana bölümü.
    shallow = [slug for slug in sorted(done) if "body" not in done[slug]]

    def dig(slug: str) -> tuple[str, list[list] | None]:
        try:
            return slug, deepen(*page_ref(topics[slug]["page"]))
        except Exception as err:
            print(f"  ! {slug}: {err}", file=sys.stderr, flush=True)
            return slug, None

    with ThreadPoolExecutor(max_workers=3) as pool:
        for i, (slug, body) in enumerate(pool.map(dig, shallow), 1):
            if body is not None:
                done[slug]["body"] = body
            if i % 100 == 0:
                save()
                print(f"derinleşme {i}/{len(shallow)}", flush=True)
    if shallow:
        save()

    # Komşu kavramların tek cümlelik tanımları: dil -> ad -> cümle.
    from weave_concept_dossiers import first_sentence
    wanted: dict[str, set[str]] = {}
    for entry in done.values():
        for name, _url in entry["related"]:
            if name not in neighbours.get(entry["lang"], {}):
                wanted.setdefault(entry["lang"], set()).add(name)
    for lang, names in sorted(wanted.items()):
        for name, (_real, extract) in intros(lang, sorted(names)).items():
            paragraphs = clean_paragraphs(extract, 600)
            if paragraphs:
                neighbours.setdefault(lang, {})[name] = first_sentence(paragraphs[0])
        print(f"{lang}: {len(neighbours.get(lang, {}))} komşu kavram tanımı", flush=True)

    if todo or wanted or not OUT.exists():
        save()
    print(f"{len(done)} kavram dosyası, {len(topics) - len(done)} eksik")
    return 0


if __name__ == "__main__":
    sys.exit(main())
