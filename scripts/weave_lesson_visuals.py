#!/usr/bin/env python3
"""Ders görsellerini ve "Kavram Odağı" notlarını derslere yerleştirir.

`assets/lessons/manifest.json` her bölüm için dört görsel sayar. Bu betik bunları
bölümün 00–03 kademe derslerine (ikinci ana başlıktan önce) ve bölüm rehberinin
sonuna "Görsel Atlas" olarak yazar. Bloklar `<!-- uaos:gorsel -->` işaretleriyle
sarılıdır; betik yeniden çalıştırıldığında eski blok yenisiyle değiştirilir.

    python scripts/weave_lesson_visuals.py           # yaz
    python scripts/weave_lesson_visuals.py --check   # yalnızca denetle (CI)
    python scripts/weave_lesson_visuals.py --remove  # blokları kaldır
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "assets" / "lessons" / "manifest.json"
FIGURE = re.compile(r"\n*<!-- uaos:gorsel -->.*?<!-- /uaos:gorsel -->\n*", re.S)
ATLAS = re.compile(r"\n*<!-- uaos:atlas -->.*?<!-- /uaos:atlas -->\n*", re.S)
TIERS = ("00", "01", "02", "03")


def rel(from_file: Path, target: Path) -> str:
    return os.path.relpath(target, from_file.parent).replace(os.sep, "/")


def figure_block(topic: dict, lesson: Path) -> str:
    image = rel(lesson, ROOT / "assets" / "lessons" / topic["file"])
    title = topic["title"]
    summary = topic.get("summary", "")
    body = f"> **🔎 Kavram Odağı · {title}**"
    body += f" — {summary} [Vikipedi'de oku]({topic['page']})" if summary else f" — [Vikipedi'de oku]({topic['page']})"
    credit = f"> *Görsel: {topic['artist']} · {topic['license']} · [Wikimedia Commons]({topic['source']})*"
    return f"<!-- uaos:gorsel -->\n![{title}]({image})\n\n{body}\n>\n{credit}\n<!-- /uaos:gorsel -->"


def atlas_block(topics: list[dict], readme: Path) -> str:
    cells = [f"[![{t['title']}]({rel(readme, ROOT / 'assets' / 'lessons' / t['file'])})]({t['page']})" for t in topics]
    names = [f"**{t['title']}**" for t in topics]
    align = "|" + " :---: |" * len(topics)
    return (
        "<!-- uaos:atlas -->\n## 🖼️ Görsel Atlas\n\n"
        "Bu bölümün derslerine yerleştirilen kavram görselleri. Künyeler: "
        f"[assets/lessons/CREDITS.md]({rel(readme, ROOT / 'assets' / 'lessons' / 'CREDITS.md')})\n\n"
        f"| {' | '.join(cells)} |\n{align}\n| {' | '.join(names)} |\n<!-- /uaos:atlas -->"
    )


def second_heading(lines: list[str]) -> int | None:
    """İkinci `## ` başlığının satır numarası; kod bloklarının içi sayılmaz."""
    fenced, seen = False, 0
    for i, line in enumerate(lines):
        if line.lstrip().startswith(("```", "~~~")):
            fenced = not fenced
        elif not fenced and line.startswith("## "):
            seen += 1
            if seen == 2:
                return i
    return None


def weave_lesson(text: str, block: str | None) -> str:
    text = FIGURE.sub("\n\n", text)
    if block is None:
        return text
    lines = text.split("\n")
    at = second_heading(lines)
    if at is None:
        return text.rstrip("\n") + "\n\n" + block + "\n"
    while at > 0 and lines[at - 1].strip() in ("", "---"):
        at -= 1
    return "\n".join(lines[:at]).rstrip("\n") + "\n\n" + block + "\n\n" + "\n".join(lines[at:]).lstrip("\n")


def weave_readme(text: str, block: str | None) -> str:
    text = ATLAS.sub("\n\n", text)
    if block is None:
        return text.rstrip("\n") + "\n"
    return text.rstrip("\n") + "\n\n" + block + "\n"


def credits_md(manifest: dict) -> str:
    rows = ["# Ders Görselleri — Künye", "",
            "Bu klasördeki görseller Wikimedia Commons'tan alınmıştır; her biri kendi lisansıyla paylaşılır.",
            "Kısa tanımlar Türkçe Vikipedi'den alınmıştır (CC BY-SA 4.0).", "",
            "| Görsel | Konu | Eser sahibi | Lisans | Kaynak |", "| :--- | :--- | :--- | :--- | :--- |"]
    for slug, t in sorted(manifest["topics"].items()):
        rows.append(f"| `{t['file']}` | [{t['title']}]({t['page']}) | {t['artist']} | {t['license']} | [Commons]({t['source']}) |")
    return "\n".join(rows) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="dosya yazma; güncel değilse 1 ile çık")
    ap.add_argument("--remove", action="store_true", help="görsel bloklarını kaldır")
    args = ap.parse_args()

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    topics = manifest["topics"]
    changed: list[Path] = []
    figures = 0

    def write(path: Path, new: str) -> None:
        if new != path.read_text(encoding="utf-8"):
            changed.append(path)
            if not args.check:
                path.write_text(new, encoding="utf-8")

    for dept, slugs in manifest["departments"].items():
        folder = ROOT / dept
        if not folder.is_dir():
            continue
        chosen = [topics[s] for s in slugs if s in topics and (ROOT / "assets" / "lessons" / topics[s]["file"]).exists()]
        for tier, topic in zip(TIERS, chosen + [None] * len(TIERS)):
            for lesson in sorted(folder.glob(f"{tier}_*/ders_{tier}_*.md")):
                block = None if args.remove or topic is None else figure_block(topic, lesson)
                figures += block is not None
                write(lesson, weave_lesson(lesson.read_text(encoding="utf-8"), block))
        readme = folder / "README.md"
        if readme.exists():
            block = None if args.remove or not chosen else atlas_block(chosen, readme)
            write(readme, weave_readme(readme.read_text(encoding="utf-8"), block))

    credits = ROOT / "assets" / "lessons" / "CREDITS.md"
    new_credits = credits_md(manifest)
    if not credits.exists() or credits.read_text(encoding="utf-8") != new_credits:
        changed.append(credits)
        if not args.check:
            credits.write_text(new_credits, encoding="utf-8")

    print(f"{figures} ders görseli, {len(changed)} dosya {'güncel değil' if args.check else 'güncellendi'}")
    return 1 if args.check and changed else 0


if __name__ == "__main__":
    sys.exit(main())
