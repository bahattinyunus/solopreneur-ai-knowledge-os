#!/usr/bin/env python3
"""Her bölüm için alanın kurucu çalışmalarını OpenAlex'ten derler.

`assets/research/digest.json` (bkz. `fetch_research_digest.py`) 2020'den beri en
çok atıf alan çalışmaları tutar. Bu betik aynı çıpa kavram ya da alt alan için
2020'den **önce** yayımlanmış, bugüne dek en çok atıf almış on çalışmayı
`assets/research/classics.json` dosyasına yazar. Güncel listeyle birlikte
okunduğunda bölümün "nereden geldiği" ve "nereye gittiği" yan yana görünür.

Bölüm başına bir istektir (anahtarsız günlük sınır ~1000). Yanıtlar
`assets/research/.classics-cache.json` içinde tutulur; yeniden çalıştırma
yalnızca eksikleri ister.

    python scripts/fetch_research_classics.py            # eksikleri tamamla
    python scripts/fetch_research_classics.py --limit 20 # deneme
    OPENALEX_API_KEY=... python scripts/fetch_research_classics.py --refresh
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fetch_research_digest import DIGEST, OPENALEX, OUT, PER_DEPT, Budget, get, on_topic, tidy  # noqa: E402

CLASSICS = OUT / "classics.json"
CACHE = OUT / ".classics-cache.json"


def rows_from(found: list[dict], limit: int = PER_DEPT) -> list[dict]:
    """OpenAlex kayıtlarını digest.json ile aynı biçimde, yinelenen başlıklar olmadan döndürür."""
    rows, seen = [], set()
    for w in found:
        title = tidy(w.get("title"))
        if not title or title.lower() in seen or len(title) > 260 or not w.get("doi"):
            continue
        seen.add(title.lower())
        authors = [a["author"]["display_name"] for a in w.get("authorships", []) if (a.get("author") or {}).get("display_name")]
        source = ((w.get("primary_location") or {}).get("source") or {}).get("display_name")
        rows.append(
            {
                "title": title,
                "year": w.get("publication_year"),
                "cited": w.get("cited_by_count", 0),
                "doi": w["doi"],
                "venue": tidy(source),
                "authors": [tidy(a) for a in authors[:3]],
                "more": max(0, len(authors) - 3),
                "open": bool((w.get("open_access") or {}).get("is_oa")),
                "kind": w.get("type", "article"),
            }
        )
        if len(rows) == limit:
            break
    return rows


def classics(key: str, before: int) -> list[dict]:
    """`key` bir kavram (`C…`) ya da alt alandır (`subfields/…`)."""
    fields = "id,title,publication_year,cited_by_count,doi,primary_location,authorships,type,open_access"
    by_concept = not key.startswith("subfields/")
    scope = f"concepts.id:{key}" if by_concept else f"primary_topic.subfield.id:{key.split('/')[1]}"
    if by_concept:
        fields += ",concepts"
    flt = f"{scope},publication_year:<{before},type:article|review|book|book-chapter,has_doi:true"
    size = 200 if by_concept else PER_DEPT + 6
    data = get(f"{OPENALEX}/works?filter={flt}&sort=cited_by_count:desc&per-page={size}&select={fields}")
    found = (data or {}).get("results", [])
    return rows_from(on_topic(found, key) if by_concept else found)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--limit", type=int, default=0, help="yalnızca ilk N bölüm")
    ap.add_argument("--refresh", action="store_true", help="önbelleği yok say")
    args = ap.parse_args()

    digest = json.loads(DIGEST.read_text(encoding="utf-8"))
    before = digest["since"]
    depts = list(digest["departments"])[: args.limit or None]
    cache: dict[str, list[dict]] = {}
    if CACHE.exists() and not args.refresh:
        cache = json.loads(CACHE.read_text(encoding="utf-8"))

    out: dict[str, dict] = {}
    spent = 0
    stopped = False
    for dept in depts:
        key = digest["departments"][dept]["concept"]
        if key not in cache and not stopped:
            try:
                cache[key] = classics(key, before)
                spent += 1
            except Budget:
                stopped = True
                print("OpenAlex günlük sınırı doldu; kalan bölümler sonraki çalıştırmada tamamlanır.")
            if spent % 25 == 0:
                CACHE.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
        rows = cache.get(key) or []
        if len(rows) >= 3:
            out[dept] = {"works": rows}
    CACHE.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
    CLASSICS.write_text(
        json.dumps(
            {
                "generated": dt.date.today().isoformat(),
                "source": "OpenAlex (CC0) — https://openalex.org",
                "before": before,
                "departments": dict(sorted(out.items())),
            },
            ensure_ascii=False,
            indent=1,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"{len(out)}/{len(depts)} bölüm · {sum(len(d['works']) for d in out.values())} çalışma · {spent} yeni istek")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
