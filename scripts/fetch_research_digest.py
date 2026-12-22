#!/usr/bin/env python3
"""Her bölüm için güncel araştırma gündemini OpenAlex'ten derler.

`scripts/data/lesson_visual_topics.txt` içindeki Vikipedi maddeleri Wikidata
kimliklerine, oradan OpenAlex kavramlarına eşlenir. Her bölüm için:

* dört kavramın OpenAlex'teki yayın sayıları ("araştırma nabzı"),
* çıpa kavramda 2020'den beri en çok atıf alan on çalışma

Çıpa kavramla etiketlenmiş en çok atıf alan 200 çalışma alınır ve kavram puanı
düşük olanlar (konuya yalnızca değinenler) elenir. İlk kavramı çok geniş olan
bölümler `scripts/data/research_overrides.txt` içindeki OpenAlex alt alanı
üzerinden taranır.

`assets/research/digest.json` dosyasına yazılır. Kavram sorguları ücretsizdir;
çalışma listesi bölüm başına bir istektir (anahtarsız günlük sınır ~1000).
Yanıtlar `assets/research/.cache.json` içinde tutulur, yeniden çalıştırma
yalnızca eksikleri ister.

    python scripts/fetch_research_digest.py            # eksikleri tamamla
    python scripts/fetch_research_digest.py --limit 20 # deneme
    OPENALEX_API_KEY=... python scripts/fetch_research_digest.py --refresh
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from fetch_lesson_visuals import read_topics, topic_slug  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "research"
DIGEST = OUT / "digest.json"
CACHE = OUT / ".cache.json"
MANIFEST = ROOT / "assets" / "lessons" / "manifest.json"
UA = "UAOS-research-digest/1.0 (https://github.com/bahattinyunus/solopreneur-ai-knowledge-os)"
OPENALEX = "https://api.openalex.org"
SINCE = 2020
MIN_WORKS = 200
PER_DEPT = 10
OVERRIDES = ROOT / "scripts" / "data" / "research_overrides.txt"
SCORES = (0.5, 0.35)


class Budget(Exception):
    """OpenAlex günlük sınırı doldu."""


def get(url: str, tries: int = 4) -> dict | None:
    key = os.environ.get("OPENALEX_API_KEY")
    if key and url.startswith(OPENALEX):
        url += ("&" if "?" in url else "?") + "api_key=" + key
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA})
            with urllib.request.urlopen(req, timeout=40) as res:
                return json.load(res)
        except urllib.error.HTTPError as err:
            if err.code == 404:
                return None
            if err.code == 429 and url.startswith(OPENALEX) and "/works?" in url:
                raise Budget from err
            time.sleep(2 * (attempt + 1))
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError):
            time.sleep(2 * (attempt + 1))
    return None


def wikidata_ids(titles: list[str]) -> dict[str, str]:
    """İngilizce Vikipedi başlığı → Wikidata kimliği."""
    found: dict[str, str] = {}
    for i in range(0, len(titles), 50):
        batch = titles[i : i + 50]
        query = urllib.parse.urlencode(
            {"action": "query", "prop": "pageprops", "ppprop": "wikibase_item", "redirects": "1",
             "format": "json", "titles": "|".join(batch)}
        )
        data = get(f"https://en.wikipedia.org/w/api.php?{query}") or {}
        q = data.get("query", {})
        alias = {n["from"]: n["to"] for n in q.get("normalized", [])}
        alias.update({r["from"]: r["to"] for r in q.get("redirects", [])})
        by_title = {p["title"]: p.get("pageprops", {}).get("wikibase_item") for p in q.get("pages", {}).values()}
        for title in batch:
            target = alias.get(title, title)
            target = alias.get(target, target)
            if by_title.get(target):
                found[title] = by_title[target]
    return found


def concept(qid: str) -> dict | None:
    fields = "id,display_name,level,works_count,international"
    data = get(f"{OPENALEX}/concepts/wikidata:{qid}?select={fields}")
    if not data:
        return None
    names = (data.get("international") or {}).get("display_name") or {}
    return {
        "id": data["id"].rsplit("/", 1)[-1],
        "name": data["display_name"],
        "tr": names.get("tr") or "",
        "level": data.get("level", 0),
        "works": data.get("works_count", 0),
    }


def tidy(text: str | None) -> str:
    return " ".join((text or "").replace("|", "–").split())


def read_overrides(path: Path = OVERRIDES) -> dict[str, str]:
    """Bölüm slug'ı → OpenAlex alt alan kodu; `-` bölümü dışarıda bırakır."""
    out: dict[str, str] = {}
    if not path.exists():
        return out
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.split("#", 1)[0].strip()
        if line:
            slug, _, code = line.partition(":")
            out[slug.strip()] = code.strip()
    return out


def on_topic(rows: list[dict], concept_id: str) -> list[dict]:
    """Kavram puanı eşiği geçen çalışmalar; yeterince yoksa eşik bir kez gevşetilir."""
    def score(work: dict) -> float:
        return next((c.get("score") or 0 for c in work.get("concepts") or [] if c["id"].endswith("/" + concept_id)), 0)

    kept: list[dict] = []
    for limit in SCORES:
        kept = [w for w in rows if score(w) >= limit]
        if len(kept) >= PER_DEPT // 2:
            break
    return kept


def works(key: str) -> list[dict]:
    """`key` bir kavram (`C…`) ya da alt alandır (`subfields/…`)."""
    fields = "id,title,publication_year,cited_by_count,doi,primary_location,authorships,type,open_access"
    by_concept = not key.startswith("subfields/")
    scope = f"concepts.id:{key}" if by_concept else f"primary_topic.subfield.id:{key.split('/')[1]}"
    if by_concept:
        fields += ",concepts"
    flt = f"{scope},publication_year:>{SINCE - 1},type:article|review|book|book-chapter,has_doi:true"
    size = 200 if by_concept else PER_DEPT + 6
    data = get(f"{OPENALEX}/works?filter={flt}&sort=cited_by_count:desc&per-page={size}&select={fields}")
    found = (data or {}).get("results", [])
    rows, seen = [], set()
    for w in on_topic(found, key) if by_concept else found:
        title = tidy(w.get("title"))
        if not title or title.lower() in seen or len(title) > 260:
            continue
        seen.add(title.lower())
        authors = [a["author"]["display_name"] for a in w.get("authorships", []) if a.get("author", {}).get("display_name")]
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
        if len(rows) == PER_DEPT:
            break
    return rows


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--limit", type=int, default=0, help="yalnızca ilk N bölüm")
    ap.add_argument("--refresh", action="store_true", help="önbelleği yok say")
    args = ap.parse_args()

    topics = read_topics()
    depts = list(topics)[: args.limit or None]
    OUT.mkdir(parents=True, exist_ok=True)
    cache = {"qid": {}, "concept": {}, "works": {}}
    if CACHE.exists() and not args.refresh:
        cache.update(json.loads(CACHE.read_text(encoding="utf-8")))
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))["topics"] if MANIFEST.exists() else {}

    titles = sorted({t for d in depts for t in topics[d]})
    missing = [t for t in titles if t not in cache["qid"]]
    if missing:
        ids = wikidata_ids(missing)
        cache["qid"].update({t: ids.get(t, "") for t in missing})
    qids = sorted({cache["qid"][t] for t in titles if cache["qid"][t] and cache["qid"][t] not in cache["concept"]})
    with ThreadPoolExecutor(6) as pool:
        for qid, found in zip(qids, pool.map(concept, qids)):
            cache["concept"][qid] = found
    print(f"{len(titles)} konu · {sum(1 for t in titles if cache['concept'].get(cache['qid'][t]))} OpenAlex kavramı")

    overrides = read_overrides()
    out: dict[str, dict] = {}
    spent = 0
    stopped = False
    for dept in depts:
        pulse = []
        for title in topics[dept]:
            c = cache["concept"].get(cache["qid"].get(title, ""))
            if not c:
                continue
            tr = (manifest.get(topic_slug(title)) or {}).get("title") or c["tr"] or title
            pulse.append({"topic": title, "title": tr, **c})
        anchor = next((p for p in pulse if p["works"] >= MIN_WORKS), None)
        if not anchor:
            continue
        code = overrides.get(dept.split("/")[1])
        if code == "-":
            continue
        key = f"subfields/{code}" if code else anchor["id"]
        if key not in cache["works"] and not stopped:
            try:
                cache["works"][key] = works(key)
                spent += 1
            except Budget:
                stopped = True
                print("OpenAlex günlük sınırı doldu; kalan bölümler sonraki çalıştırmada tamamlanır.")
            if spent % 25 == 0:
                CACHE.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
        rows = cache["works"].get(key) or []
        if len(rows) < 3:
            continue
        out[dept] = {
            "anchor": anchor["title"],
            "concept": key,
            "works": rows,
            "pulse": [{"title": p["title"], "en": p["name"], "works": p["works"]} for p in pulse],
        }
    CACHE.write_text(json.dumps(cache, ensure_ascii=False), encoding="utf-8")
    DIGEST.write_text(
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
    print(f"{len(out)}/{len(depts)} bölüm · {sum(len(d['works']) for d in out.values())} çalışma · {spent} yeni istek")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
