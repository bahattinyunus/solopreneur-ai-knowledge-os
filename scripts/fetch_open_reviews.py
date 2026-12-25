#!/usr/bin/env python3
"""Her bölüm için açık erişimli derleme makalelerini OpenAlex'ten derler.

Bir alana girmenin en kısa yolu iyi bir derleme (review) okumaktır. Bu betik
`assets/research/digest.json` içindeki çıpa kavram ya da alt alan için 2015'ten
beri yayımlanmış, **tam metni herkese açık** ve en çok atıf almış sekiz derlemeyi
`assets/research/reviews.json` dosyasına yazar.

Bölüm başına bir istektir (anahtarsız günlük sınır ~1000). Yanıtlar
`assets/research/.reviews-cache.json` içinde tutulur.

    python scripts/fetch_open_reviews.py            # eksikleri tamamla
    python scripts/fetch_open_reviews.py --limit 20 # deneme
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fetch_research_classics import rows_from  # noqa: E402
from fetch_research_digest import DIGEST, OPENALEX, OUT, Budget, get, on_topic  # noqa: E402

REVIEWS = OUT / "reviews.json"
CACHE = OUT / ".reviews-cache.json"
SINCE = 2015
PER_DEPT = 8


def reviews(key: str) -> list[dict]:
    """`key` bir kavram (`C…`) ya da alt alandır (`subfields/…`)."""
    fields = "id,title,publication_year,cited_by_count,doi,primary_location,authorships,type,open_access"
    by_concept = not key.startswith("subfields/")
    scope = f"concepts.id:{key}" if by_concept else f"primary_topic.subfield.id:{key.split('/')[1]}"
    if by_concept:
        fields += ",concepts"
    flt = f"{scope},publication_year:>{SINCE - 1},type:review,open_access.is_oa:true,has_doi:true"
    size = 200 if by_concept else PER_DEPT + 6
    data = get(f"{OPENALEX}/works?filter={flt}&sort=cited_by_count:desc&per-page={size}&select={fields}")
    found = (data or {}).get("results", [])
    return rows_from(on_topic(found, key) if by_concept else found, PER_DEPT)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--limit", type=int, default=0, help="yalnızca ilk N bölüm")
    ap.add_argument("--refresh", action="store_true", help="önbelleği yok say")
    args = ap.parse_args()

    digest = json.loads(DIGEST.read_text(encoding="utf-8"))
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
                cache[key] = reviews(key)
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
    REVIEWS.write_text(
        json.dumps(
            {
                "generated": dt.date.today().isoformat(),
                "source": "OpenAlex (CC0) — https://openalex.org",
                "since": SINCE,
                "departments": dict(sorted(out.items())),
            },
            ensure_ascii=False,
            indent=1,
        )
        + "\n",
        encoding="utf-8",
    )
    print(f"{len(out)}/{len(depts)} bölüm · {sum(len(d['works']) for d in out.values())} derleme · {spent} yeni istek")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
