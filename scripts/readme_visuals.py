#!/usr/bin/env python3
"""ZEHRA README görselleri: afiş, sayı kartları, akronim şeridi, kademe yolu ve ayraç.

Kök README'lerin (readme.md, README.en.md) kullandığı SVG dosyalarını `assets/readme/`
altına yazar. Sayılar depodan hesaplanır; dosyalar yeniden üretilebilir ve rastgelelik
sabit tohumludur, bu yüzden ikinci çalıştırma aynı çıktıyı verir.

    python scripts/readme_visuals.py
"""
import json
import os
import random
import sys

SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from common_metadata import ROOT_DIR

OUT_DIR = os.path.join(ROOT_DIR, "assets", "readme")

INK = "#0d121c"
NIGHT = "#141a26"
CARD = "#1a2231"
LINE = "#2b3548"
GOLD = "#e2b96b"
TEAL = "#7fd1c6"
TEXT = "#e7e5df"
MUTED = "#98a2b3"
SERIF = "Georgia,'Times New Roman',serif"
SANS = "'Segoe UI',Helvetica,Arial,sans-serif"

MOTION_OFF = "@media (prefers-reduced-motion:reduce){*{animation:none!important}}"

TEXTS = {
    "tr": {
        "name": "Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası",
        "eyebrow": "AÇIK BİLGİ · DİSİPLİNLERARASI ÖĞRENME · ARAŞTIRMA",
        "tagline": "{depts} bölüm · yedi kademe · tek harita",
        "stats": ["Fakülte ve birim", "Bölüm ve alan", "Ders modülü", "Araştırma monografı", "Kavram görseli", "Güncel çalışma"],
        "acronym": [
            ("Z", "Zihinsel", "Zihinsel modeller ve kavram notları"),
            ("E", "Etkileşim", "Notlar, hedefler, bilgi kontrolleri"),
            ("H", "Hakikat", "Kaynaklı, atıflı, denetlenen içerik"),
            ("R", "Rehberlik", "Rotalar ve yedi kademeli yol"),
            ("A", "Atlası", "Bütün bölümler tek haritada"),
        ],
        "tiers_title": "HER BÖLÜMDE AYNI YEDİ KADEME",
        "tiers": [
            ("Akademik Hazırlık", "ve Dil"),
            ("Temel Bilimler", "ve Giriş"),
            ("Alan", "Dersleri"),
            ("Seçmeli ve", "İleri Uygulama"),
            ("Araştırma", "ve Bitirme"),
            ("Lisansüstü ve", "Akademik Kariyer"),
            ("Sertifikasyon ve", "Endüstri Standartları"),
        ],
        "sep": ".",
    },
    "en": {
        "name": "Open Knowledge & Research Atlas",
        "eyebrow": "OPEN KNOWLEDGE · INTERDISCIPLINARY LEARNING · RESEARCH",
        "tagline": "{depts} departments · seven tiers · one map",
        "stats": ["Faculties & units", "Departments & fields", "Course modules", "Research monographs", "Concept images", "Recent papers"],
        "acronym": [
            ("Z", "Zihinsel", "Mind: mental models and concept notes"),
            ("E", "Etkileşim", "Interaction: notes, goals, self-checks"),
            ("H", "Hakikat", "Truth: sourced, cited, audited content"),
            ("R", "Rehberlik", "Guidance: tracks and a seven-tier path"),
            ("A", "Atlası", "Atlas: every department on one map"),
        ],
        "tiers_title": "THE SAME SEVEN TIERS IN EVERY DEPARTMENT",
        "tiers": [
            ("Academic Prep", "& Language"),
            ("Foundations", "& Introduction"),
            ("Core", "Courses"),
            ("Electives &", "Advanced Practice"),
            ("Research", "& Capstone"),
            ("Graduate &", "Academic Career"),
            ("Certification &", "Industry Standards"),
        ],
        "sep": ",",
    },
}


def esc(text):
    return str(text).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def fmt(number, sep):
    return f"{number:,}".replace(",", sep)


def repo_counts():
    """Depodaki birim, bölüm, ders, monograf, görsel ve çalışma sayıları."""
    from common_metadata import CANONICAL_CONTAINERS, discover_all_monographs

    units = depts = modules = 0
    for folder in CANONICAL_CONTAINERS:
        c_path = os.path.join(ROOT_DIR, folder)
        if not os.path.isdir(c_path):
            continue
        units += 1
        for dept in os.listdir(c_path):
            d_path = os.path.join(c_path, dept)
            if not os.path.isdir(d_path) or dept.startswith("."):
                continue
            depts += 1
            for tier in os.listdir(d_path):
                t_path = os.path.join(d_path, tier)
                if not (os.path.isdir(t_path) and tier[:2].isdigit() and tier[2:3] == "_"):
                    continue
                modules += sum(
                    1
                    for name in os.listdir(t_path)
                    if name.endswith(".md") and name.lower() != "readme.md" and not name.startswith("arastirma_")
                )

    def load(*parts):
        path = os.path.join(ROOT_DIR, *parts)
        if not os.path.isfile(path):
            return {}
        with open(path, "r", encoding="utf-8") as fh:
            return json.load(fh)

    images = len(load("assets", "lessons", "manifest.json").get("topics", {}))
    digest = load("assets", "research", "digest.json").get("departments", {})
    works = sum(len(d.get("works", [])) for d in digest.values())
    return {
        "units": units,
        "depts": depts,
        "modules": modules,
        "monographs": len(discover_all_monographs()),
        "images": images,
        "works": works,
        "research_depts": len(digest),
    }


def emblem(x, y, scale):
    return (
        f'<g transform="translate({x} {y}) scale({scale})">'
        f'<circle cx="0" cy="0" r="25" fill="{INK}" stroke="{GOLD}" stroke-width="2" opacity=".9"/>'
        f'<path d="M-11-11h22L-11 11h22" fill="none" stroke="{GOLD}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
        f'<path d="m0-29 4 7h-8z" fill="{TEAL}"/><path d="m0 29-4-7h8z" fill="{GOLD}"/></g>'
    )


def hero(lang, counts):
    t = TEXTS[lang]
    rng = random.Random(1071)
    stars = []
    for _ in range(90):
        x, y = rng.randint(10, 1190), rng.randint(10, 390)
        r = rng.choice([0.7, 0.9, 1.1, 1.4, 1.8])
        colour = rng.choice([TEXT, TEXT, TEXT, GOLD, TEAL])
        stars.append(
            f'<circle class="s" cx="{x}" cy="{y}" r="{r}" fill="{colour}" '
            f'style="animation-delay:-{rng.randint(0, 60) / 10}s;animation-duration:{rng.randint(30, 70) / 10}s"/>'
        )
    points = [(820, 70), (905, 48), (985, 96), (1075, 62), (1140, 128), (1058, 176), (1120, 330), (1010, 352), (930, 318)]
    constellation = "".join(f'<circle cx="{x}" cy="{y}" r="2.6" fill="{TEAL}"/>' for x, y in points)
    path = "M" + " L".join(f"{x} {y}" for x, y in points[:6]) + " M" + " L".join(f"{x} {y}" for x, y in points[6:])
    tagline = t["tagline"].format(depts=fmt(counts["depts"], t["sep"]))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 400" role="img" aria-label="ZEHRA — {esc(t["name"])}">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{INK}"/><stop offset=".55" stop-color="{NIGHT}"/><stop offset="1" stop-color="#18222f"/></linearGradient>
<radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="{GOLD}" stop-opacity=".28"/><stop offset="1" stop-color="{GOLD}" stop-opacity="0"/></radialGradient>
<linearGradient id="word" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f3d79a"/><stop offset=".5" stop-color="{GOLD}"/><stop offset="1" stop-color="#c99a4a"/></linearGradient>
<clipPath id="frame"><rect width="1200" height="400" rx="26"/></clipPath>
</defs>
<style>
.s{{animation:tw 5s ease-in-out infinite}}
@keyframes tw{{0%,100%{{opacity:.15}}50%{{opacity:.95}}}}
.o1{{transform-origin:210px 200px;animation:spin 48s linear infinite}}
.o2{{transform-origin:210px 200px;animation:spin 80s linear infinite reverse}}
@keyframes spin{{to{{transform:rotate(360deg)}}}}
.rule{{stroke-dasharray:640;animation:draw 2.4s .4s ease-out backwards}}
@keyframes draw{{from{{stroke-dashoffset:640}}}}
.up{{animation:up 1s ease-out backwards}}
@keyframes up{{from{{opacity:0;transform:translateY(14px)}}}}
.con{{stroke-dasharray:6 8;animation:dash 30s linear infinite}}
@keyframes dash{{to{{stroke-dashoffset:-280}}}}
{MOTION_OFF}
</style>
<g clip-path="url(#frame)">
<rect width="1200" height="400" fill="url(#bg)"/>
{"".join(stars)}
<path class="con" d="{path}" fill="none" stroke="{TEAL}" stroke-width="1" opacity=".45"/>
{constellation}
<circle cx="210" cy="200" r="190" fill="url(#glow)"/>
<g class="o1"><circle cx="210" cy="200" r="128" fill="none" stroke="{GOLD}" stroke-width="1" stroke-dasharray="2 10" opacity=".7"/><circle cx="338" cy="200" r="5" fill="{TEAL}"/></g>
<g class="o2"><circle cx="210" cy="200" r="160" fill="none" stroke="{TEAL}" stroke-width="1" stroke-dasharray="1 14" opacity=".6"/><circle cx="210" cy="40" r="4" fill="{GOLD}"/><circle cx="97" cy="313" r="3" fill="{TEXT}"/></g>
{emblem(210, 200, 3.3)}
<text class="up" x="420" y="112" fill="{TEAL}" font-family="{SANS}" font-size="15" font-weight="600" letter-spacing="3.5">{esc(t["eyebrow"])}</text>
<text class="up" style="animation-delay:.15s" x="412" y="222" fill="url(#word)" font-family="{SERIF}" font-size="122" letter-spacing="12">ZEHRA</text>
<path class="rule" d="M420 250H1060" stroke="{GOLD}" stroke-width="1.5" opacity=".7"/>
<text class="up" style="animation-delay:.45s" x="420" y="296" fill="{TEXT}" font-family="{SERIF}" font-size="30" font-style="italic">{esc(t["name"])}</text>
<text class="up" style="animation-delay:.7s" x="420" y="338" fill="{MUTED}" font-family="{SANS}" font-size="17" letter-spacing="1">{esc(tagline)}</text>
</g>
<rect x=".75" y=".75" width="1198.5" height="398.5" rx="26" fill="none" stroke="{LINE}" stroke-width="1.5"/>
</svg>
'''


def stats(lang, counts):
    t = TEXTS[lang]
    values = [counts[k] for k in ("units", "depts", "modules", "monographs", "images", "works")]
    width, gap = 186, 16
    cards = []
    for i, (label, value) in enumerate(zip(t["stats"], values)):
        x = 2 + i * (width + gap)
        accent = GOLD if i % 2 == 0 else TEAL
        cards.append(
            f'<g class="c" style="animation-delay:{i * 0.12:.2f}s">'
            f'<rect x="{x}" y="2" width="{width}" height="126" rx="14" fill="{CARD}" stroke="{LINE}" stroke-width="1.5"/>'
            f'<rect x="{x + 20}" y="24" width="28" height="3" rx="1.5" fill="{accent}"/>'
            f'<text x="{x + 20}" y="78" fill="{TEXT}" font-family="{SERIF}" font-size="42">{fmt(value, t["sep"])}</text>'
            f'<text x="{x + 20}" y="106" fill="{MUTED}" font-family="{SANS}" font-size="14">{esc(label)}</text></g>'
        )
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 130" role="img" aria-label="{esc(" · ".join(f"{fmt(v, t['sep'])} {l}" for l, v in zip(t["stats"], values)))}">
<style>.c{{animation:in .8s ease-out backwards}}@keyframes in{{from{{opacity:0;transform:translateY(10px)}}}}{MOTION_OFF}</style>
{"".join(cards)}
</svg>
'''


def acronym(lang):
    t = TEXTS[lang]
    cols = []
    for i, (letter, word, note) in enumerate(t["acronym"]):
        x = 120 + i * 240
        cols.append(
            f'<g class="l" style="animation-delay:{i * 0.18:.2f}s">'
            f'<text x="{x}" y="92" text-anchor="middle" fill="{GOLD}" font-family="{SERIF}" font-size="92">{letter}</text>'
            f'<text x="{x}" y="134" text-anchor="middle" fill="{TEXT}" font-family="{SERIF}" font-size="24" font-style="italic">{esc(word)}</text>'
            f'<text x="{x}" y="162" text-anchor="middle" fill="{MUTED}" font-family="{SANS}" font-size="13">{esc(note)}</text></g>'
        )
        if i:
            cols.append(f'<path d="M{x - 120} 30V160" stroke="{LINE}" stroke-width="1"/>')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 190" role="img" aria-label="ZEHRA: {esc(", ".join(w for _, w, _ in t["acronym"]))}">
<style>.l{{animation:in .9s ease-out backwards}}@keyframes in{{from{{opacity:0;transform:translateY(12px)}}}}{MOTION_OFF}</style>
<rect x="1" y="1" width="1198" height="188" rx="18" fill="{NIGHT}" stroke="{LINE}" stroke-width="1.5"/>
{"".join(cols)}
</svg>
'''


def tiers(lang):
    t = TEXTS[lang]
    nodes = []
    for i, (line1, line2) in enumerate(t["tiers"]):
        x = 105 + i * 165
        accent = GOLD if i < 4 else TEAL
        nodes.append(
            f'<circle cx="{x}" cy="112" r="27" fill="{INK}" stroke="{accent}" stroke-width="2"/>'
            f'<text x="{x}" y="119" text-anchor="middle" fill="{accent}" font-family="{SERIF}" font-size="21">0{i}</text>'
            f'<text x="{x}" y="170" text-anchor="middle" fill="{TEXT}" font-family="{SANS}" font-size="14">{esc(line1)}</text>'
            f'<text x="{x}" y="190" text-anchor="middle" fill="{TEXT}" font-family="{SANS}" font-size="14">{esc(line2)}</text>'
        )
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 230" role="img" aria-label="{esc(t["tiers_title"])}: {esc(", ".join(f"0{i} {a} {b}" for i, (a, b) in enumerate(t["tiers"])))}">
<defs><linearGradient id="road" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{GOLD}"/><stop offset="1" stop-color="{TEAL}"/></linearGradient></defs>
<style>.dot{{animation:go 9s ease-in-out infinite}}@keyframes go{{0%{{transform:translateX(0)}}100%{{transform:translateX(990px)}}}}{MOTION_OFF}</style>
<rect x="1" y="1" width="1198" height="228" rx="18" fill="{NIGHT}" stroke="{LINE}" stroke-width="1.5"/>
<text x="600" y="48" text-anchor="middle" fill="{MUTED}" font-family="{SANS}" font-size="13" font-weight="600" letter-spacing="3">{esc(t["tiers_title"])}</text>
<path d="M105 112H1095" stroke="url(#road)" stroke-width="2" opacity=".55"/>
<circle class="dot" cx="105" cy="112" r="34" fill="none" stroke="{TEXT}" stroke-width="1" opacity=".5"/>
{"".join(nodes)}
</svg>
'''


def divider():
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 28" role="presentation">
<defs><linearGradient id="d" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="{GOLD}" stop-opacity="0"/><stop offset=".5" stop-color="{GOLD}"/><stop offset="1" stop-color="{TEAL}" stop-opacity="0"/></linearGradient></defs>
<path d="M60 14H1140" stroke="url(#d)" stroke-width="1.5"/>
<path d="m600 4 10 10-10 10-10-10z" fill="{NIGHT}" stroke="{GOLD}" stroke-width="1.5"/>
<circle cx="600" cy="14" r="2.5" fill="{TEAL}"/>
</svg>
'''


def build_readme_visuals():
    os.makedirs(OUT_DIR, exist_ok=True)
    counts = repo_counts()
    files = {"divider.svg": divider()}
    for lang, suffix in (("tr", ""), ("en", "-en")):
        files[f"hero{suffix}.svg"] = hero(lang, counts)
        files[f"stats{suffix}.svg"] = stats(lang, counts)
        files[f"acronym{suffix}.svg"] = acronym(lang)
        files[f"tiers{suffix}.svg"] = tiers(lang)
    for name, content in files.items():
        with open(os.path.join(OUT_DIR, name), "w", encoding="utf-8", newline="\n") as fh:
            fh.write(content)
    return counts


if __name__ == "__main__":
    result = build_readme_visuals()
    print(f"README görselleri yazıldı: assets/readme/ ({result['depts']} bölüm, {result['images']} görsel, {result['works']} çalışma)")
