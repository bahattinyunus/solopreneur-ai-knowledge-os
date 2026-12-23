#!/usr/bin/env python3
"""Kavram dosyalarını bölümlere yazar.

`assets/concepts/dossier.json` (bkz. `fetch_concept_dossiers.py`) her kavramın
Vikipedi giriş metnini, ilk iki ana bölümünü, ana başlıklarını ve komşu kavramlarını tutar. Bu betik:

* her bölüme `KAVRAM_DOSYASI.md` dosyasını (kavram haritası, dört kavramın
  açıklaması, çalışma soruları),
* bölüm rehberine `<!-- uaos:kavram -->` özet bloğunu,
* köke tüm kavramların alfabetik dizini olan `KAVRAM_SOZLUGU.md` dosyasını yazar.

    python scripts/weave_concept_dossiers.py           # yaz
    python scripts/weave_concept_dossiers.py --check   # yalnızca denetle (CI)
    python scripts/weave_concept_dossiers.py --remove  # blokları ve dosyaları kaldır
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
DOSSIER = ROOT / "assets" / "concepts" / "dossier.json"
DIGEST = ROOT / "assets" / "research" / "digest.json"
INDEX = ROOT / "assets" / "curriculum_index.json"
PAGE = "KAVRAM_DOSYASI.md"
GLOSSARY = "KAVRAM_SOZLUGU.md"
RESEARCH_PAGE = "ARASTIRMA_GUNDEMI.md"
SUMMARY = re.compile(r"\n*<!-- uaos:kavram -->.*?<!-- /uaos:kavram -->\n*", re.S)
LATER_MARKS = ("<!-- uaos:arastirma -->", "<!-- uaos:atlas -->")
ALPHABET = "abcçdefgğhıijklmnoöprsştuüvyz"
WIKI = {"tr": "Türkçe Vikipedi", "en": "İngilizce Vikipedi"}


def rel(from_file: Path, target: Path) -> str:
    return os.path.relpath(target, from_file.parent).replace(os.sep, "/")


def number(value: int) -> str:
    return f"{value:,}".replace(",", ".")


def prose(text: str) -> str:
    """Vikipedi düz metnini Markdown'da güvenli hâle getirir."""
    return text.replace("\\", "\\\\").replace("$", "\\$").replace("<", "&lt;").replace("|", "\\|").replace("*", "\\*")


def label(text: str) -> str:
    """Mermaid düğüm etiketi: sözdizimini bozan işaretler atılır."""
    return re.sub(r"\s+", " ", re.sub(r'["\[\]{}<>|#;`()]', " ", text)).strip()


def first_sentence(text: str, limit: int = 220) -> str:
    # Cümle sonu: en az üç harfli bir sözcükten sonra gelen nokta (kısaltmalar ve "y." gibi ekler sayılmaz).
    match = re.search(r"(?<=[^\W\d]{3}[.!?])\s+(?=[A-ZÇĞİÖŞÜ0-9])", text[40:])
    sentence = text[: 40 + match.start()] if match else text
    return sentence if len(sentence) <= limit else sentence[: limit - 1].rsplit(" ", 1)[0] + "…"


def sort_key(title: str) -> list[int]:
    lowered = title.replace("I", "ı").replace("İ", "i").lower()
    return [ALPHABET.index(ch) if ch in ALPHABET else len(ALPHABET) + ord(ch) for ch in lowered]


def concept_map(name: str, concepts: list[dict]) -> str:
    lines = ["```mermaid", "flowchart LR", f'    B(["{label(name)}"])']
    for i, c in enumerate(concepts, 1):
        lines.append(f'    B --> K{i}["{label(c["title"])}"]')
        for j, (related, _url) in enumerate(c["related"][:2], 1):
            lines.append(f'    K{i} -.-> K{i}_{j}("{label(related)}")')
    return "\n".join(lines + ["```"])


def questions(concepts: list[dict]) -> list[str]:
    out: list[str] = []
    for c in concepts:
        title = c["title"]
        out.append(f"**{title}** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.")
        if c["sections"]:
            out.append(f"**{title}** maddesinin «{c['sections'][0]}» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.")
        if c["related"]:
            out.append(f"**{title}** ile **{c['related'][0][0]}** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?")
    if len(concepts) > 1:
        names = ", ".join(f"**{c['title']}**" for c in concepts)
        out.append(f"{names} kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.")
    return out


def dept_page(dept: dict, concepts: list[dict], pulse: dict[str, int], generated: str, has_research: bool,
              neighbours: dict[str, dict[str, str]] | None = None) -> str:
    """Bölümün kavram dosyası. `concepts`: manifest + dossier alanları birleşmiş sözlükler."""
    folder = ROOT / dept["path"]
    page = folder / PAGE
    lessons = [(t["label"], t["dir"], t["files"][0]) for t in dept["tiers"] if t.get("files")]
    rows = [
        f"[📚 Bölüm]({'README.md'}) · [🗂️ Kavram Sözlüğü]({rel(page, ROOT / GLOSSARY)}) · [🌌 ZEHRA Ana Sayfa]({rel(page, ROOT / 'readme.md')})",
        "",
        f"# 🧩 {dept['name']} — Kavram Dosyası",
        "",
        f"> Bu dosya bölümün {len(concepts)} çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, "
        "komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir "
        f"(son derleme: {generated}) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.",
        "",
        "## 🗺️ Kavram Haritası",
        "",
        "| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |",
        "| ---: | :--- | :--- | :--- | ---: |",
    ]
    for i, c in enumerate(concepts, 1):
        lesson = lessons[i - 1] if i - 1 < len(lessons) and i <= 4 else None
        where = f"[{lesson[0]}]({lesson[1]}/{lesson[2]['filename']})" if lesson else "—"
        works = pulse.get(c["en"])
        rows.append(f"| {i} | **{c['title']}** | {c['en']} | {where} | {number(works) if works else '—'} |")
    rows += ["", "Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:", "",
             concept_map(dept["name"], concepts), ""]
    for i, c in enumerate(concepts, 1):
        image = rel(page, ROOT / "assets" / "lessons" / c["file"])
        rows += ["---", "", f"## {i}. {c['title']}", "", f"![{c['title']}]({image})", ""]
        if c["lang"] != "tr":
            rows += ["> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.", ""]
        for para in c["text"]:
            rows += [prose(para), ""]
        for heading, paragraphs in c.get("body", []):
            rows += [f"### 🔎 {prose(heading)}", ""]
            for para in paragraphs:
                rows += [prose(para), ""]
        if c["sections"]:
            rows += ["**Maddenin ana başlıkları:** " + " · ".join(prose(s) for s in c["sections"]), ""]
        if c["related"]:
            known = (neighbours or {}).get(c["lang"], {})
            rows += ["**Komşu kavramlar:**", ""]
            rows += [f"- [{prose(n)}]({u})" + (f" — {prose(known[n])}" if n in known else "") for n, u in c["related"]]
            rows.append("")
        rows += [f"*Metin: [{WIKI.get(c['lang'], 'Vikipedi')} katkıcıları]({c['page']}) · CC BY-SA 4.0 — "
                 f"Görsel: {c['artist']} · {c['license']} · [Wikimedia Commons]({c['source']})*", ""]
    rows += ["---", "", "## 📝 Çalışma Soruları", ""]
    rows += [f"{i}. {q}" for i, q in enumerate(questions(concepts), 1)]
    rows += ["", "## 🔗 Sonraki Adım", ""]
    rows += [f"- [{title} — {item['title']}]({folder_name}/{item['filename']})" for title, folder_name, item in lessons]
    if has_research:
        rows.append(f"- [Araştırma Gündemi]({RESEARCH_PAGE}) — bu kavramlarda en çok atıf alan güncel çalışmalar")
    rows += [f"- [Öğrenme ve Kanıt Atölyesi]({rel(page, ROOT / 'OGRENME_VE_KANIT_ATOLYESI.md')}) — tanım kartı, makale okuma ve uygulama rehberi", "- [Bölüm rehberi](README.md)", ""]
    return "\n".join(rows)


def summary_block(concepts: list[dict]) -> str:
    lines = ["<!-- uaos:kavram -->", "## 🧩 Kavram Dosyası", "",
             "Bölümün çekirdek kavramları tek sayfada: tanım, ana başlıklar, komşu kavramlar ve çalışma soruları.", ""]
    lines += [f"- **{c['title']}** — {prose(first_sentence(c['text'][0]))}" for c in concepts]
    lines += ["", f"Tamamı: [{PAGE}]({PAGE})", "<!-- /uaos:kavram -->"]
    return "\n".join(lines)


def weave_readme(text: str, block: str | None) -> str:
    text = SUMMARY.sub("\n\n", text)
    if block is None:
        return text.rstrip("\n") + "\n"
    spots = [at for at in (text.find(mark) for mark in LATER_MARKS) if at >= 0]
    if not spots:
        return text.rstrip("\n") + "\n\n" + block + "\n"
    at = min(spots)
    return text[:at].rstrip("\n") + "\n\n" + block + "\n\n" + text[at:].rstrip("\n") + "\n"


def glossary_page(entries: dict[str, dict], users: dict[str, list[tuple[str, str]]], generated: str) -> str:
    rows = [
        "# 🗂️ ZEHRA Kavram Sözlüğü",
        "",
        f"Bölümlerin kavram dosyalarında işlenen **{number(len(entries))} kavramın** alfabetik dizini. "
        f"Tanımlar Vikipedi'den derlenir (son derleme: {generated}; CC BY-SA 4.0). "
        "Her satır kavramın işlendiği bölümlerin kavram dosyasına bağlanır.",
    ]
    current = None
    for slug in sorted(entries, key=lambda s: sort_key(entries[s]["title"])):
        c = entries[slug]
        first = c["title"][0].replace("i", "İ").upper() if c["title"][0] != "ı" else "I"
        letter = first if first.lower() in ALPHABET or first in "İI" else "#"
        if letter != current:
            current = letter
            rows += ["", f"## {letter}", ""]
        where = " · ".join(f"[{name}]({path}/{PAGE})" for name, path in users.get(slug, []))
        rows.append(f"- **[{c['title']}]({c['page']})** (*{c['en']}*) — {prose(first_sentence(c['text'][0]))} ↳ {where}")
    return "\n".join(rows) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("--check", action="store_true", help="dosya yazma; güncel değilse 1 ile çık")
    ap.add_argument("--remove", action="store_true", help="blokları ve sayfaları kaldır")
    args = ap.parse_args()

    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    dossier = json.loads(DOSSIER.read_text(encoding="utf-8"))
    digest = json.loads(DIGEST.read_text(encoding="utf-8")) if DIGEST.exists() else {"departments": {}}
    index = json.loads(INDEX.read_text(encoding="utf-8"))
    entries = {slug: {**manifest["topics"][slug], **extra} for slug, extra in dossier["topics"].items() if slug in manifest["topics"]}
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
    users: dict[str, list[tuple[str, str]]] = {}
    for dept in index:
        folder = ROOT / dept["path"]
        if not folder.is_dir():
            continue
        concepts = [] if args.remove else [entries[s] for s in manifest["departments"].get(dept["path"], []) if s in entries]
        research = digest["departments"].get(dept["path"])
        pulse = {p["en"]: p["works"] for p in research["pulse"]} if research else {}
        if concepts:
            pages += 1
            for slug in manifest["departments"][dept["path"]]:
                if slug in entries:
                    users.setdefault(slug, []).append((dept["name"], dept["path"]))
        write(folder / PAGE, dept_page(dept, concepts, pulse, dossier["generated"], research is not None, dossier.get("neighbours")) if concepts else None)
        readme = folder / "README.md"
        if readme.exists():
            write(readme, weave_readme(readme.read_text(encoding="utf-8"), summary_block(concepts) if concepts else None))
    used = {slug: entries[slug] for slug in users}
    write(ROOT / GLOSSARY, None if args.remove or not used else glossary_page(used, users, dossier["generated"]))

    print(f"{pages} kavram dosyası, {len(changed)} dosya {'güncel değil' if args.check else 'güncellendi'}")
    return 1 if args.check and changed else 0


if __name__ == "__main__":
    sys.exit(main())
