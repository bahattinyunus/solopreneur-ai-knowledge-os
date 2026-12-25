#!/usr/bin/env python3
"""Araştırma gündemini bölümlere yazar.

`assets/research/digest.json` (bkz. `fetch_research_digest.py`) her bölüm için
2020'den beri en çok atıf alan çalışmaları tutar. Bu betik:

* her bölüme `ARASTIRMA_GUNDEMI.md` dosyasını (varsa `assets/research/classics.json`
  içindeki 2020 öncesi kurucu çalışmalar ve `reviews.json` içindeki açık erişimli
  derlemelerle birlikte; bkz. `fetch_research_classics.py`, `fetch_open_reviews.py`),
* bölüm rehberine `<!-- uaos:arastirma -->` özet bloğunu,
* 05 kademe dersine (üçüncü ana başlıktan önce) `<!-- uaos:literatur -->`
  "Güncel Literatür Taraması" bloğunu,
* köke tüm bölümlerin dizini olan `ARASTIRMA_GUNDEMI.md` dosyasını yazar.

    python scripts/weave_research_digest.py           # yaz
    python scripts/weave_research_digest.py --check   # yalnızca denetle (CI)
    python scripts/weave_research_digest.py --remove  # blokları ve dosyaları kaldır
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import urllib.parse
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIGEST = ROOT / "assets" / "research" / "digest.json"
CLASSICS = ROOT / "assets" / "research" / "classics.json"
REVIEWS = ROOT / "assets" / "research" / "reviews.json"
INDEX = ROOT / "assets" / "curriculum_index.json"
PAGE = "ARASTIRMA_GUNDEMI.md"
SUMMARY = re.compile(r"\n*<!-- uaos:arastirma -->.*?<!-- /uaos:arastirma -->\n*", re.S)
LITERATURE = re.compile(r"\n*<!-- uaos:literatur -->.*?<!-- /uaos:literatur -->\n*", re.S)
ATLAS_MARK = "<!-- uaos:atlas -->"


def number(value: int) -> str:
    return f"{value:,}".replace(",", ".")


def cell(text: str) -> str:
    return text.replace("|", "–").replace("\n", " ").strip()


def authors(work: dict) -> str:
    names = ", ".join(work["authors"]) or "—"
    return f"{names} ve {work['more']} diğer" if work["more"] else names


def work_line(work: dict) -> str:
    venue = f" *{cell(work['venue'])}*," if work["venue"] else ""
    return f"[{cell(work['title'])}]({work['doi']}) — {cell(authors(work))}.{venue} {work['year']} · {number(work['cited'])} atıf"


def works_table(works: list[dict]) -> list[str]:
    rows = [
        "| # | Çalışma | Yazarlar | Yayın | Yıl | Atıf | Erişim |",
        "| ---: | :--- | :--- | :--- | :---: | ---: | :---: |",
    ]
    for i, w in enumerate(works, 1):
        rows.append(
            f"| {i} | [{cell(w['title'])}]({w['doi']}) | {cell(authors(w))} | {cell(w['venue']) or '—'} | "
            f"{w['year']} | {number(w['cited'])} | {'🔓 Açık' if w['open'] else '🔒'} |"
        )
    return rows


def dept_page(name: str, entry: dict, digest: dict, classics: list[dict] | None = None,
              reviews: list[dict] | None = None, reviews_since: int = 2015) -> str:
    since = digest["since"]
    rows = [
        f"# 📡 {name} — Araştırma Gündemi",
        "",
        f"> Bu sayfa `scripts/fetch_research_digest.py` ile [OpenAlex](https://openalex.org) açık verisinden "
        f"otomatik derlenir (son derleme: {digest['generated']}). Çıpa kavram: **{entry['anchor']}**. "
        "Liste bir okuma önerisidir; atıf sayıları zamanla değişir.",
        "",
        f"## 🔥 {since}'den Beri En Çok Atıf Alan Çalışmalar",
        "",
    ]
    rows += works_table(entry["works"])
    if classics:
        rows += [
            "",
            f"## 🏛️ Alanın Kurucu Çalışmaları ({since} Öncesi)",
            "",
            f"Aynı kavramda {since} öncesinde yayımlanıp bugüne dek en çok atıf alan çalışmalar. "
            "Güncel listedeki makalelerin kaynakçalarında sık sık bunlara rastlarsınız.",
            "",
        ]
        rows += works_table(classics)
    if reviews:
        rows += [
            "",
            f"## 🔓 Açık Erişimli Derlemeler ({reviews_since}'ten Beri)",
            "",
            "Tam metni herkese açık, en çok atıf alan derleme makaleler. Alana yeni giriyorsanız okumaya buradan başlayın.",
            "",
        ]
        rows += works_table(reviews)
    rows += ["", "## 📈 Araştırma Nabzı", "",
             "Bölümün dört çekirdek kavramının OpenAlex'te dizinlenen toplam yayın sayısı:", "",
             "| Kavram | İngilizce karşılığı | Yayın sayısı |", "| :--- | :--- | ---: |"]
    for p in entry["pulse"]:
        rows.append(f"| **{cell(p['title'])}** | {cell(p['en'])} | {number(p['works'])} |")
    query = urllib.parse.quote_plus(f'"{entry["pulse"][0]["en"]}"')
    rows += [
        "",
        "## 🧭 Bu Listeyi Nasıl Okumalı?",
        "",
        "1. **Derlemelerle başla.** Başlığında *review*, *survey* ya da *overview* geçen çalışmalar alanın haritasını verir.",
        "2. **Özeti ve şekilleri tara.** Her çalışma için üç soru yaz: Hangi problemi çözüyor? Hangi yöntemle? Ne buldu?",
        "3. **Kaynakçayı izle.** En çok atıf alan iki çalışmanın ortak kaynakları, alanın kurucu metinleridir.",
        "4. **Bir sonucu yeniden üret.** Açık erişimli (🔓) bir çalışmanın tek bir şeklini ya da tablosunu kendi verinle dene.",
        "5. **Boşluğu not et.** Çalışmaların \"gelecek çalışmalar\" bölümlerini topla; tez ve proje fikirleri oradan çıkar.",
        "",
        "## 🔗 Taramayı Sürdür",
        "",
        f"- [OpenAlex'te bu kavram](https://openalex.org/{entry['concept']})",
        f"- [Google Akademik'te {since} sonrası](https://scholar.google.com/scholar?q={query}&as_ylo={since})",
        "- [Bölüm rehberi](README.md)",
        "",
    ]
    return "\n".join(rows)


def summary_block(entry: dict, since: int) -> str:
    lines = [
        "<!-- uaos:arastirma -->",
        "## 📡 Araştırma Gündemi",
        "",
        f"**{entry['anchor']}** alanında {since}'den beri en çok atıf alan çalışmalardan üçü:",
        "",
    ]
    lines += [f"- {work_line(w)}" for w in entry["works"][:3]]
    lines += ["", f"Tam liste ve okuma önerileri: [{PAGE}]({PAGE})", "<!-- /uaos:arastirma -->"]
    return "\n".join(lines)


def literature_block(entry: dict, since: int) -> str:
    lines = [
        "<!-- uaos:literatur -->",
        "### 📚 Güncel Literatür Taraması",
        "",
        f"Aşağıdaki çalışmalar **{entry['anchor']}** alanında {since}'den beri en çok atıf alanlardır. "
        "Literatür taramanıza bu beş çalışmayla başlayın; her biri için problem, yöntem ve bulguyu birer cümleyle özetleyin.",
        "",
    ]
    lines += [f"{i}. {work_line(w)}" for i, w in enumerate(entry["works"][:5], 1)]
    lines += ["", f"> Listenin tamamı: [Araştırma Gündemi](../{PAGE}) · Kaynak: OpenAlex (CC0)", "<!-- /uaos:literatur -->"]
    return "\n".join(lines)


def nth_heading(lines: list[str], n: int) -> int | None:
    fenced, seen = False, 0
    for i, line in enumerate(lines):
        if line.lstrip().startswith(("```", "~~~")):
            fenced = not fenced
        elif not fenced and line.startswith("## "):
            seen += 1
            if seen == n:
                return i
    return None


def weave_lesson(text: str, block: str | None) -> str:
    text = LITERATURE.sub("\n\n", text)
    if block is None:
        return text
    lines = text.split("\n")
    at = nth_heading(lines, 3)
    if at is None:
        return text.rstrip("\n") + "\n\n" + block + "\n"
    while at > 0 and lines[at - 1].strip() in ("", "---"):
        at -= 1
    return "\n".join(lines[:at]).rstrip("\n") + "\n\n" + block + "\n\n" + "\n".join(lines[at:]).lstrip("\n")


def weave_readme(text: str, block: str | None) -> str:
    text = SUMMARY.sub("\n\n", text)
    if block is None:
        return text.rstrip("\n") + "\n"
    at = text.find(ATLAS_MARK)
    if at < 0:
        return text.rstrip("\n") + "\n\n" + block + "\n"
    return text[:at].rstrip("\n") + "\n\n" + block + "\n\n" + text[at:].rstrip("\n") + "\n"


def root_page(digest: dict, names: dict[str, str], containers: dict[str, str]) -> str:
    rows = [
        "# 📡 ZEHRA Araştırma Gündemi",
        "",
        f"Her bölüm için {digest['since']}'den beri en çok atıf alan çalışmalar. "
        f"[OpenAlex](https://openalex.org) açık verisinden derlenir (son derleme: {digest['generated']}): "
        f"**{len(digest['departments'])} bölüm, {number(sum(len(d['works']) for d in digest['departments'].values()))} çalışma.**",
    ]
    current = None
    for path, entry in digest["departments"].items():
        container = path.split("/")[0]
        if container != current:
            current = container
            rows += ["", f"## {containers.get(container, container)}", "",
                     "| Bölüm | Çıpa kavram | Öne çıkan çalışma | Atıf |", "| :--- | :--- | :--- | ---: |"]
        top = entry["works"][0]
        rows.append(f"| [{names.get(path, path)}]({path}/{PAGE}) | {cell(entry['anchor'])} | "
                    f"[{cell(top['title'])}]({top['doi']}) ({top['year']}) | {number(top['cited'])} |")
    return "\n".join(rows) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="dosya yazma; güncel değilse 1 ile çık")
    ap.add_argument("--remove", action="store_true", help="blokları ve sayfaları kaldır")
    args = ap.parse_args()

    digest = json.loads(DIGEST.read_text(encoding="utf-8"))
    classics = json.loads(CLASSICS.read_text(encoding="utf-8"))["departments"] if CLASSICS.exists() else {}
    review_file = json.loads(REVIEWS.read_text(encoding="utf-8")) if REVIEWS.exists() else {"departments": {}}
    reviews, reviews_since = review_file["departments"], review_file.get("since", 2015)
    index = json.loads(INDEX.read_text(encoding="utf-8"))
    names = {d["path"]: d["name"] for d in index}
    containers = {d["container"]: d["container_title"] for d in index}
    changed: list[Path] = []

    def write(path: Path, new: str | None) -> None:
        old = path.read_text(encoding="utf-8") if path.exists() else None
        if new == old:
            return
        changed.append(path)
        if args.check:
            return
        if new is None:
            path.unlink()
        else:
            path.write_text(new, encoding="utf-8")

    pages = 0
    for path in names:
        folder = ROOT / path
        if not folder.is_dir():
            continue
        entry = None if args.remove else digest["departments"].get(path)
        pages += entry is not None
        write(folder / PAGE, dept_page(names[path], entry, digest, (classics.get(path) or {}).get("works"),
                                      (reviews.get(path) or {}).get("works"), reviews_since) if entry else None)
        readme = folder / "README.md"
        if readme.exists():
            write(readme, weave_readme(readme.read_text(encoding="utf-8"), summary_block(entry, digest["since"]) if entry else None))
        for lesson in sorted(folder.glob("05_*/ders_05_*.md")):
            write(lesson, weave_lesson(lesson.read_text(encoding="utf-8"), literature_block(entry, digest["since"]) if entry else None))
    write(ROOT / PAGE, None if args.remove else root_page(digest, names, containers))

    print(f"{pages} araştırma gündemi, {len(changed)} dosya {'güncel değil' if args.check else 'güncellendi'}")
    return 1 if args.check and changed else 0


if __name__ == "__main__":
    sys.exit(main())
