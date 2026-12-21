#!/usr/bin/env python3
"""
ULUĞ (UAOS v6.0) -> Modern Vite + React + Tailwind Web App Sync Engine.

Generates deterministic, zero-latency static JSON data under `site/public/data/`:
  - `site/public/data/catalog.json` (complete index for 5 pillars, 21 faculties,
    374 departments, 156 course modules, 50 monographs, 6 tracks, 5 code labs,
    12 extra guides, 16 mental models, and core guides)
  - `site/public/data/pages/<page_slug>.json` (lazy-loaded full Markdown + TOC +
    prev/next + department children for every single page, 100% in-app links)
  - `site/public/assets/*.png` (mirrored artworks)
"""

import hashlib
import json
import os
import posixpath
import re
import shutil
import subprocess
import sys
import urllib.parse

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from sync_starlight_site import (
    ACADEMIC_PILLARS,
    CODE_LAB_SPECS,
    EXTRA_CURRICULUM_DOCS,
    EXTRA_GUIDES,
    MENTAL_MODELS,
    PILLAR_BY_CONTAINER,
    POLYMATH_TRACKS,
    ROOT_DIR,
    SRC_ARTWORKS,
    TIER_NAMES,
    TIER_STUDY_GUIDE,
    TRACK_BANNER_BY_ID,
    _clean_heading,
    _fence_code,
    _prune_stale_files,
    _read_source_md,
    _resolve_repo_rel,
    _sync_asset_group,
    _write_text_if_changed,
    build_explorer_payload,
    load_curriculum_data,
)

SITE_DIR = os.path.join(ROOT_DIR, "site")
PUBLIC_DIR = os.path.join(SITE_DIR, "public")
DATA_DIR = os.path.join(PUBLIC_DIR, "data")
PAGES_DIR = os.path.join(DATA_DIR, "pages")
ASSETS_DIR = os.path.join(PUBLIC_DIR, "assets")

_TR_FOLD_MAP = str.maketrans({
    "ç": "c", "Ç": "c",
    "ğ": "g", "Ğ": "g",
    "ı": "i", "İ": "i", "I": "i",
    "ö": "o", "Ö": "o",
    "ş": "s", "Ş": "s",
    "ü": "u", "Ü": "u",
})

# Non-university / extra containers tucked under "Diğer Kaynaklar"
EXTRA_CONTAINERS = {
    "ozel_arastirma_alanlari": "Özel & Sınır Araştırma",
    "kariyer_ve_sertifikasyonlar": "Kariyer & Sertifikasyon",
    "meta_yetkinlikler_ve_gelisim": "Meta-Yetkinlikler",
    "epistemik": "Epistemoloji & Bilim Felsefesi",
    "genel": "Genel Metodoloji & Arşiv",
}

UNI_GROUPS = [
    # 13 Lisans Fakülteleri (Modern + Geleneksel Dengeli)
    ("fak-bilisim", "F01", "Bilişim ve Yapay Zeka Fakültesi", "Bilgisayar, yazılım, yapay zeka, veri bilimi, siber güvenlik ve bilişim sistemleri.", "lisans"),
    ("fak-muhendislik", "F02", "Mühendislik Fakültesi", "Elektrik-elektronik, makine, inşaat, endüstri, havacılık, biyomedikal ve enerji mühendislikleri.", "lisans"),
    ("fak-tip-saglik", "F03", "Tıp ve Sağlık Bilimleri Fakültesi", "Tıp, diş hekimliği, eczacılık, hemşirelik, fizyoterapi, beslenme ve klinik sağlık bilimleri.", "lisans"),
    ("fak-fen", "F04", "Fen Bilimleri Fakültesi", "Matematik, fizik, kimya, biyoloji, astronomi ve istatistik temel bilimleri.", "lisans"),
    ("fak-iibf", "F05", "İktisadi ve İdari Bilimler Fakültesi", "İktisat, işletme, maliye, ekonometri, finans, uluslararası ticaret ve yönetim bilimleri.", "lisans"),
    ("fak-hukuk-siyasal", "F06", "Hukuk ve Siyasal Bilgiler Fakültesi", "Hukuk, uluslararası ilişkiler, siyaset bilimi, kamu yönetimi ve savunma bilimleri.", "lisans"),
    ("fak-insan-toplum", "F07", "İnsan ve Toplum Bilimleri Fakültesi", "Psikoloji, sosyoloji, felsefe, tarih, arkeoloji, antropoloji, coğrafya ve ilahiyat.", "lisans"),
    ("fak-egitim", "F08", "Eğitim Fakültesi", "Pedagoji, fen/matematik, sosyal bilimler, yabancı dil ve özel eğitim öğretmenlikleri.", "lisans"),
    ("fak-mimarlik", "F09", "Mimarlık ve Tasarım Fakültesi", "Mimarlık, iç mimarlık, şehir ve bölge planlama, peyzaj ve endüstriyel tasarım.", "lisans"),
    ("fak-sanat-iletisim", "F10", "Güzel Sanatlar ve İletişim Fakültesi", "Görsel sanatlar, müzik, sahne sanatları, gazetecilik, sinema ve dijital medya.", "lisans"),
    ("fak-dil-edebiyat", "F11", "Dil ve Edebiyat Fakültesi", "Türk ve dünya edebiyatları, filoloji, dilbilim ve mütercim-tercümanlık.", "lisans"),
    ("fak-tarim-doga", "F12", "Tarım ve Doğa Bilimleri Fakültesi", "Ziraat, tarım teknolojileri, biyosistem ve sürdürülebilir doğa bilimleri.", "lisans"),
    ("fak-spor-turizm", "F13", "Spor, Turizm ve Gastronomi Fakültesi", "Spor bilimleri, antrenörlük, turizm işletmeciliği ve gastronomi sanatları.", "lisans"),
    # 5 Tematik Meslek Yüksekokulu (MYO)
    ("myo-saglik", "M01", "Sağlık Hizmetleri MYO", "İlk ve acil yardım, anestezi, diyaliz, optisyenlik, radyoterapi ve klinik teknik programlar.", "onlisans"),
    ("myo-teknik", "M02", "Teknik Bilimler ve Bilişim MYO", "Bilgisayar programcılığı, elektronik, mekatronik, inşaat, makine, raylı sistemler ve tasarım.", "onlisans"),
    ("myo-ulastirma", "M03", "Ulaştırma, Havacılık ve Denizcilik MYO", "Uçak teknolojisi, kabin hizmetleri, deniz ulaştırma, gemi inşaatı ve lojistik.", "onlisans"),
    ("myo-sosyal-adalet", "M04", "Sosyal Bilimler, Adalet ve Güvenlik MYO", "Adalet, bankacılık, muhasebe, dış ticaret, turizm, aşçılık, polis ve güvenlik programları.", "onlisans"),
    ("myo-tarim-gida", "M05", "Tarım, Gıda ve Doğa MYO", "Organik tarım, seracılık, arıcılık, hayvancılık, su ürünleri ve gıda teknolojileri.", "onlisans"),
]

_UNI_GROUP_BY_ID = {g[0]: g for g in UNI_GROUPS}

_CS_KEYWORDS = (
    "bilgisayar", "yazilim", "yapay zeka", "siber guvenlik", "adli bilisim",
    "bilisim sistemleri", "yonetim bilisim", "beyin-bilgisayar", "modelleme ve simulasyon",
    "akilli gorsel", "uzay zaman bilgi",
)

_IIBF_KEYWORDS = (
    "iktisat", "ekonomi", "ekonometri", "isletme", "maliye", "muhasebe", "finans",
    "dis ticaret", "uluslararasi ticaret", "lojistik", "girisimcilik", "aktuerya",
    "sigortacilik", "insan kaynaklari", "calisma ekonomisi", "havacilik yonetimi",
    "enerji yonetimi", "yenilik yonetimi", "stratejik hammadde", "su sektoru ekonomisi",
)

_LAW_POL_KEYWORDS = (
    "siyaset", "kamu yonetimi", "uluslararasi iliskiler", "bolgesel ve ulke",
)

_MYO_SAGLIK_KW = (
    "agiz ve dis", "diyaliz", "eczane", "elektronorofizyoloji", "evde hasta",
    "ilk ve acil", "nukleer tip", "optisyen", "ortopedik", "patoloji",
    "perfuzyon", "podoloji", "radyoterapi", "saglik kurumlari",
    "tibbi dokumantasyon", "tibbi tanitim", "yasli bakimi", "is ve ugrasi",
)

_MYO_ULASTIRMA_KW = (
    "ucak", "kabin", "sivil hava", "deniz ulastirma", "gemi", "yat isletme", "lojistik",
)

_MYO_TARIM_KW = (
    "aricilik", "avcilik", "bagcilik", "buyukbas", "cay tarimi", "fidan",
    "organik tarim", "seracilik", "su urunleri", "sut ve besi",
    "tibbi ve aromatik", "un ve unlu",
)

_MYO_SOSYAL_KW = (
    "adalet", "bankacilik", "buro yonetimi", "dis ticaret", "halkla iliskiler",
    "muhasebe", "polis", "ozel guvenlik", "sivil savunma", "itfaiyecilik",
    "sosyal hizmetler", "yerel yonetimler", "turizm", "ascilik",
)


def _classify_discipline(container_key: str, dept_name: str) -> tuple:
    """Return (degree_level, group_id, group_title) for clean Faculty & MYO taxonomy."""
    if container_key in EXTRA_CONTAINERS:
        return ("extra", "diger", EXTRA_CONTAINERS[container_key])

    folded = _tr_fold(dept_name)

    if container_key == "on_lisans_programlari":
        if any(k in folded for k in _MYO_SAGLIK_KW):
            gid = "myo-saglik"
        elif any(k in folded for k in _MYO_ULASTIRMA_KW):
            gid = "myo-ulastirma"
        elif any(k in folded for k in _MYO_TARIM_KW):
            gid = "myo-tarim-gida"
        elif any(k in folded for k in _MYO_SOSYAL_KW):
            gid = "myo-sosyal-adalet"
        else:
            gid = "myo-teknik"
        return ("onlisans", gid, _UNI_GROUP_BY_ID[gid][2])

    if container_key == "meta_muhendislik":
        gid = "fak-bilisim" if any(k in folded for k in _CS_KEYWORDS) else "fak-muhendislik"
    elif container_key == "temel_bilimler":
        gid = "fak-fen"
    elif container_key == "saglik":
        gid = "fak-tip-saglik"
    elif container_key == "tarim_ve_ziraat_bilimleri":
        gid = "fak-tarim-doga"
    elif container_key in ("spor_bilimleri", "turizm_ve_gastronomi"):
        gid = "fak-spor-turizm"
    elif container_key == "sosyal_ve_beseri_bilimler":
        if any(k in folded for k in _CS_KEYWORDS):
            gid = "fak-bilisim"
        elif any(k in folded for k in _IIBF_KEYWORDS):
            gid = "fak-iibf"
        elif any(k in folded for k in _LAW_POL_KEYWORDS):
            gid = "fak-hukuk-siyasal"
        else:
            gid = "fak-insan-toplum"
    elif container_key in ("hukuk_bilimi", "askeri_bilimler_ve_savunma_teknolojileri"):
        gid = "fak-hukuk-siyasal"
    elif container_key == "ilahiyat_ve_din":
        gid = "fak-insan-toplum"
    elif container_key == "ogretmenlik":
        gid = "fak-egitim"
    elif container_key == "mimarlik_ve_tasarim":
        gid = "fak-mimarlik"
    elif container_key in ("guzel_sanatlar", "iletisim"):
        gid = "fak-sanat-iletisim"
    else:
        gid = "fak-dil-edebiyat"

    return ("lisans", gid, _UNI_GROUP_BY_ID[gid][2])


def _tr_fold(text: str) -> str:
    return (text or "").translate(_TR_FOLD_MAP).lower().strip()


def _slugify_heading(text: str) -> str:
    clean = re.sub(r"[`*_~\[\]()]", "", text or "")
    folded = _tr_fold(clean)
    slug = re.sub(r"[^a-z0-9]+", "-", folded).strip("-")
    return slug or "section"


def _estimate_read_min(text: str) -> int:
    words = len(re.findall(r"\S+", text or ""))
    return max(1, round(words / 210))


def _extract_toc(markdown: str) -> list:
    toc = []
    seen = {}
    in_fence = False
    for line in markdown.splitlines():
        stripped = line.strip()
        if re.match(r"^(```+|~~~+)", stripped):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        m = re.match(r"^(#{2,3})\s+(.+?)\s*$", stripped)
        if not m:
            continue
        level = len(m.group(1))
        raw_text = re.sub(r"\s*#+\s*$", "", m.group(2)).strip()
        clean_text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", raw_text)
        clean_text = re.sub(r"[`*_]", "", clean_text).strip()
        if not clean_text:
            continue
        base_id = _slugify_heading(clean_text)
        count = seen.get(base_id, 0)
        seen[base_id] = count + 1
        hid = f"{base_id}-{count}" if count > 0 else base_id
        toc.append({"id": hid, "text": clean_text, "level": level})
    return toc


def _sanitize_markdown(
    raw_md: str,
    source_rel_path: str,
    slug_by_repo_rel: dict,
    slug_by_repo_rel_lower: dict | None = None,
) -> str:
    text = (raw_md or "").replace("\r\n", "\n")
    if text.startswith("---\n"):
        end_idx = text.find("\n---\n", 4)
        if end_idx != -1:
            text = text[end_idx + 5:]

    lower_map = slug_by_repo_rel_lower or {k.lower(): v for k, v in slug_by_repo_rel.items()}

    def lookup_slug(rel_candidate: str) -> str | None:
        cand = urllib.parse.unquote(rel_candidate or "").strip().strip("/")
        if not cand:
            return None
        for probe in (cand, f"{cand}/README.md", f"{cand}/readme.md"):
            hit = slug_by_repo_rel.get(probe) or lower_map.get(probe.lower())
            if hit:
                return hit
        return None

    lines = text.split("\n")
    out_lines = []
    skipped_first_h1 = False
    in_fence = False

    def rewrite_link(m: re.Match) -> str:
        bang = m.group(1) or ""
        label = m.group(2)
        target = m.group(3).strip()
        if not target or target.startswith(("#", "mailto:", "tel:")):
            return m.group(0)
        if target.startswith(("http://", "https://")):
            gh_match = re.match(
                r"^https?://github\.com/bahattinyunus/university-courses/(?:tree|blob)/[^/]+/(.+)$",
                target,
            )
            if gh_match:
                repo_rel = gh_match.group(1).split("#", 1)[0].strip("/")
                mapped = lookup_slug(repo_rel)
                if mapped:
                    return f"{bang}[{label}](#/p/{mapped})"
                return label
            return m.group(0)

        clean_target = urllib.parse.unquote(target.split("#", 1)[0])
        resolved, _frag = _resolve_repo_rel(source_rel_path, clean_target)
        if not resolved:
            return label if not bang else ""
        if bang == "!":
            fname = posixpath.basename(resolved)
            if fname.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".svg")) and os.path.isfile(os.path.join(ROOT_DIR, "assets", fname)):
                return f"![{label}](./assets/{fname})"
            return ""
        mapped = lookup_slug(resolved)
        if mapped:
            return f"[{label}](#/p/{mapped})"
        return label

    link_re = re.compile(r"(!?)\[([^\]]*)\]\(([^)]+)\)")

    for line in lines:
        stripped = line.strip()
        if re.match(r"^(```+|~~~+)", stripped):
            in_fence = not in_fence
            out_lines.append(line)
            continue
        if in_fence:
            out_lines.append(line)
            continue
        if not skipped_first_h1 and re.match(r"^#\s+", stripped):
            skipped_first_h1 = True
            continue
        # Strip noisy shield/badge image rows at top of legacy READMEs
        if "img.shields.io" in stripped:
            continue
        line = link_re.sub(rewrite_link, line)
        out_lines.append(line)

    result = "\n".join(out_lines).strip()
    result = re.sub(r"\n{3,}", "\n\n", result)
    return result


_READABLE_CODE_EXTS = {
    ".py": ("python", "Python"),
    ".sh": ("bash", "Shell"),
    ".sql": ("sql", "SQL"),
    ".yml": ("yaml", "YAML"),
    ".yaml": ("yaml", "YAML"),
    ".json": ("json", "JSON"),
    ".cff": ("yaml", "CITATION"),
    ".txt": ("text", "Metin"),
}

_SKIP_REPO_PATHS = {
    ".gitignore",
    "docs/.nojekyll",
    "docs/index.html",
    "test.txt",
}

_SKIP_TOP_DIRS = {
    "site",
    "assets",
    "datasets",
    "open_source_refs",
    "__pycache__",
    "node_modules",
    ".git",
}

_FOLDER_LABELS = {
    "(root)": "Kök Dizin & Sistem Belgeleri",
    ".github": "GitHub Şablonları & CI İş Akışları",
    "scripts": "Otomasyon & Senkronizasyon Betikleri",
    "tests": "Test & Bütünlük Doğrulama Paketi",
    "templates": "Müfredat & Ders Şablonları",
    "genel": "Genel Metodoloji & Sözlük",
}


def _discover_repo_files() -> list:
    """Fast, deterministic list of all readable repository files (excluding site/ & binary assets)."""
    raw_files = []
    try:
        out = subprocess.check_output(
            ["git", "-c", "core.quotepath=false", "ls-files"],
            cwd=ROOT_DIR,
            text=True,
            encoding="utf-8",
            stderr=subprocess.DEVNULL,
        )
        raw_files = [ln.strip().replace("\\", "/") for ln in out.splitlines() if ln.strip()]
    except Exception:
        for dirpath, dirnames, filenames in os.walk(ROOT_DIR):
            dirnames[:] = [d for d in sorted(dirnames) if d not in _SKIP_TOP_DIRS]
            for fn in sorted(filenames):
                full = os.path.join(dirpath, fn)
                raw_files.append(os.path.relpath(full, ROOT_DIR).replace("\\", "/"))

    readable = []
    for rel in sorted(set(raw_files)):
        if rel in _SKIP_REPO_PATHS:
            continue
        top = rel.split("/", 1)[0]
        if top in _SKIP_TOP_DIRS:
            continue
        ext = posixpath.splitext(rel)[1].lower()
        base = posixpath.basename(rel)
        if ext == ".md" or ext in _READABLE_CODE_EXTS or base == "LICENSE":
            if os.path.isfile(os.path.join(ROOT_DIR, *rel.split("/"))):
                readable.append(rel)
    return readable


def _safe_path_slug(prefix: str, rel_path: str, used: set) -> str:
    no_ext = posixpath.splitext(rel_path)[0]
    folded = _tr_fold(no_ext)
    clean = re.sub(r"[^a-z0-9]+", "-", folded).strip("-") or "file"
    if len(clean) > 76:
        h = hashlib.sha1(rel_path.encode("utf-8")).hexdigest()[:8]
        clean = f"{clean[:67].rstrip('-')}-{h}"
    cand = f"{prefix}--{clean}"
    if cand in used:
        h = hashlib.sha1(rel_path.encode("utf-8")).hexdigest()[:8]
        cand = f"{prefix}--{clean[:67].rstrip('-')}-{h}"
    used.add(cand)
    return cand


def _extract_md_title(raw_md: str, rel_path: str) -> str:
    for line in (raw_md or "").splitlines():
        m = re.match(r"^\s*#\s+(.+?)\s*$", line)
        if m:
            title = _clean_heading(m.group(1))
            if title:
                return title
    stem = posixpath.splitext(posixpath.basename(rel_path))[0]
    if stem.lower() == "readme":
        parent = posixpath.basename(posixpath.dirname(rel_path)) or rel_path
        stem = parent
    return stem.replace("_", " ").replace("-", " ").strip().title()


FACULTY_DIAGRAM_CATS: dict[str, list[str]] = {
    "askeri_bilimler_ve_savunma_teknolojileri": ["radar_principle", "satellite_orbit", "cryptography"],
    "edebiyat_ve_diller": ["historical_maps", "musical_notation", "color_theory"],
    "epistemik": ["neural_network", "machine_learning", "fractal_geometry"],
    "genel": ["normal_distribution", "historical_maps", "climate_map"],
    "guzel_sanatlar": ["color_theory", "musical_notation", "architecture_plan"],
    "hukuk_bilimi": ["historical_maps", "cryptography", "economics_supply_demand"],
    "ilahiyat_ve_din": ["historical_maps", "architecture_plan", "solar_system"],
    "iletisim": ["electromagnetic_spectrum", "radar_principle", "color_theory"],
    "kariyer_ve_sertifikasyonlar": ["machine_learning", "computer_architecture", "sorting_algorithm"],
    "meta_muhendislik": ["computer_architecture", "electronic_circuit", "neural_network", "rocket_engine"],
    "meta_yetkinlikler_ve_gelisim": ["human_brain", "normal_distribution", "economics_supply_demand"],
    "mimarlik_ve_tasarim": ["architecture_plan", "bridge_truss", "color_theory"],
    "ogretmenlik": ["human_brain", "normal_distribution", "color_theory"],
    "on_lisans_programlari": ["electronic_circuit", "bridge_truss", "microscope"],
    "ozel_arastirma_alanlari": ["quantum_mechanics", "crispr", "rocket_engine", "satellite_orbit"],
    "saglik": ["anatomy", "human_heart", "human_brain", "cell_biology"],
    "sosyal_ve_beseri_bilimler": ["economics_supply_demand", "historical_maps", "normal_distribution"],
    "spor_bilimleri": ["anatomy", "human_heart", "human_brain"],
    "tarim_ve_ziraat_bilimleri": ["botany_flower", "ecology_food_web", "climate_map"],
    "temel_bilimler": ["periodic_table", "dna_structure", "quantum_mechanics", "calculus"],
    "turizm_ve_gastronomi": ["historical_maps", "climate_map", "organic_chemistry"],
}


def _read_jsonl(path: str) -> list[dict]:
    if not os.path.isfile(path):
        return []
    rows: list[dict] = []
    with open(path, "r", encoding="utf-8") as fh:
        for line in fh:
            if line.strip():
                try:
                    rows.append(json.loads(line))
                except Exception:
                    pass
    return rows


def _read_json_safe(path: str, default):
    if not os.path.isfile(path):
        return default
    try:
        with open(path, "r", encoding="utf-8") as fh:
            return json.load(fh)
    except Exception:
        return default


def _sync_open_corpus() -> tuple[dict, dict, dict]:
    """Export lazy-loaded JSON shards under site/public/data/corpus/."""
    ds_dir = os.path.join(ROOT_DIR, "datasets")
    corpus_dir = os.path.join(DATA_DIR, "corpus")
    oa_out_dir = os.path.join(corpus_dir, "openalex_papers")
    os.makedirs(oa_out_dir, exist_ok=True)

    # 1. Visual Gallery CREDITS -> gallery.json
    diagrams_cred = _read_json_safe(os.path.join(ROOT_DIR, "assets", "diagrams", "CREDITS.json"), {})
    polymaths_cred = _read_json_safe(os.path.join(ROOT_DIR, "assets", "polymaths", "CREDITS.json"), {})
    mit_cred = _read_json_safe(os.path.join(ROOT_DIR, "assets", "mit_ocw", "CREDITS.json"), {})
    textbooks_cred = _read_json_safe(os.path.join(ROOT_DIR, "assets", "textbooks", "CREDITS.json"), {})

    diagrams_list = []
    diagrams_by_cat: dict[str, list[dict]] = {}
    for rel, info in sorted(diagrams_cred.items()):
        rel_clean = (info.get("file") or rel).replace("\\", "/")
        abs_p = os.path.join(ROOT_DIR, "assets", "diagrams", *rel_clean.split("/"))
        if not os.path.isfile(abs_p):
            continue
        cat = info.get("category") or rel_clean.split("/")[0]
        obj = {
            "file": f"diagrams/{rel_clean}",
            "title": re.sub(r"^File:", "", info.get("title") or rel_clean).rsplit(".", 1)[0],
            "category": cat,
            "license": info.get("license") or "Wikimedia Commons",
            "source_url": info.get("source_url") or info.get("url") or "",
        }
        diagrams_list.append(obj)
        diagrams_by_cat.setdefault(cat, []).append(obj)

    diagram_categories = [
        {"key": k, "count": len(v)} for k, v in sorted(diagrams_by_cat.items())
    ]

    polymaths_list = []
    for slug, info in sorted(polymaths_cred.items()):
        fn = info.get("file") or ""
        if not fn or not os.path.isfile(os.path.join(ROOT_DIR, "assets", "polymaths", fn)):
            continue
        polymaths_list.append({
            "slug": slug,
            "name": info.get("name") or info.get("title") or slug,
            "file": f"polymaths/{fn}",
            "source": info.get("source") or "Wikimedia Commons",
            "url": info.get("url") or "",
        })

    mit_img_by_course: dict[str, str] = {}
    mit_gallery = []
    for key, info in sorted(mit_cred.items()):
        fn = info.get("file") or ""
        if not fn or not os.path.isfile(os.path.join(ROOT_DIR, "assets", "mit_ocw", fn)):
            continue
        c_url = info.get("course_url") or ""
        c_num = info.get("course_number") or ""
        if c_url:
            mit_img_by_course[c_url] = f"mit_ocw/{fn}"
        if c_num and c_num not in mit_img_by_course:
            mit_img_by_course[c_num] = f"mit_ocw/{fn}"
        mit_gallery.append({
            "file": f"mit_ocw/{fn}",
            "title": info.get("title") or key,
            "course_number": c_num,
            "department": str(info.get("department") or ""),
            "course_url": c_url,
            "license": info.get("license") or "CC BY-NC-SA 4.0",
        })

    tb_img_by_title: dict[str, str] = {}
    textbooks_gallery = []
    for slug, info in sorted(textbooks_cred.items()):
        fn = info.get("file") or ""
        if not fn or not os.path.isfile(os.path.join(ROOT_DIR, "assets", "textbooks", fn)):
            continue
        t_name = info.get("title") or slug
        tb_img_by_title[t_name.lower()] = f"textbooks/{fn}"
        tb_img_by_title[slug.lower()] = f"textbooks/{fn}"
        textbooks_gallery.append({
            "file": f"textbooks/{fn}",
            "title": t_name,
            "subjects": info.get("subjects") or [],
            "license": info.get("license") or "CC BY",
            "url": info.get("url") or "",
        })

    gallery_payload = {
        "diagrams": diagrams_list,
        "diagram_categories": diagram_categories,
        "polymaths": polymaths_list,
        "mit_ocw": mit_gallery,
        "textbooks": textbooks_gallery,
    }
    _write_text_if_changed(
        os.path.join(corpus_dir, "gallery.json"),
        json.dumps(gallery_payload, ensure_ascii=False, separators=(",", ":")),
    )

    # 2. MIT OpenCourseWare -> mit_ocw.json
    mit_raw = _read_jsonl(os.path.join(ds_dir, "mit_ocw", "mit_ocw_courses.jsonl"))
    mit_out = []
    for r in mit_raw:
        u = r.get("url") or ""
        cn = r.get("course_number") or ""
        img = mit_img_by_course.get(u) or mit_img_by_course.get(cn) or ""
        mit_out.append({
            "n": cn,
            "t": r.get("title") or "",
            "y": str(r.get("year") or ""),
            "tm": r.get("term") or "",
            "lv": r.get("level") or [],
            "dp": [str(x) for x in (r.get("department_numbers") or [])],
            "tp": [t[0] for t in (r.get("topics") or []) if isinstance(t, list) and t][:3],
            "desc": (r.get("description") or "")[:420],
            "inst": (r.get("instructors") or [])[:4],
            "u": u,
            "img": img,
        })
    _write_text_if_changed(
        os.path.join(corpus_dir, "mit_ocw.json"),
        json.dumps(mit_out, ensure_ascii=False, separators=(",", ":")),
    )

    # 3. OpenAlex Global Taxonomy -> openalex_taxonomy.json
    tax_raw = _read_jsonl(os.path.join(ds_dir, "openalex_taxonomy", "topics_all.jsonl"))
    tax_hier = _read_json_safe(os.path.join(ds_dir, "openalex_taxonomy", "hierarchy.json"), {})
    domains_set = set()
    tax_out = []
    for t in tax_raw:
        dom = t.get("domain") or ""
        if dom:
            domains_set.add(dom)
        tax_out.append({
            "id": t.get("id") or "",
            "n": t.get("display_name") or "",
            "d": dom,
            "f": t.get("field") or "",
            "sf": t.get("subfield") or "",
            "desc": (t.get("description") or "")[:360],
            "kw": (t.get("keywords") or [])[:6],
            "w": int(t.get("works_count") or 0),
            "c": int(t.get("cited_by_count") or 0),
        })
    _write_text_if_changed(
        os.path.join(corpus_dir, "openalex_taxonomy.json"),
        json.dumps(
            {
                "stats": tax_hier.get("stats") or {"domains": len(domains_set), "topics": len(tax_out)},
                "domains": sorted(domains_set),
                "topics": tax_out,
            },
            ensure_ascii=False,
            separators=(",", ":"),
        ),
    )

    # 4. OpenAlex Papers by Faculty -> openalex_papers/<container>.json
    oa_src_dir = os.path.join(ds_dir, "openalex_papers", "papers_by_faculty")
    oa_summary = _read_json_safe(os.path.join(ds_dir, "openalex_papers", "papers_summary.json"), {})
    oa_by_fac = oa_summary.get("by_faculty") or {}
    faculties_papers = []
    total_oa_papers = 0
    if os.path.isdir(oa_src_dir):
        for fn in sorted(os.listdir(oa_src_dir)):
            if not fn.endswith(".jsonl"):
                continue
            fk = fn[:-6]
            rows = _read_jsonl(os.path.join(oa_src_dir, fn))
            rows.sort(key=lambda x: -(x.get("cited_by_count") or 0))
            compact = [
                {
                    "t": r.get("title") or "",
                    "y": r.get("publication_year"),
                    "c": int(r.get("cited_by_count") or 0),
                    "au": (r.get("authors") or [])[:5],
                    "v": r.get("venue") or "",
                    "tp": r.get("primary_topic") or "",
                    "u": r.get("oa_url") or r.get("doi") or "",
                    "doi": r.get("doi") or "",
                    "ab": (r.get("abstract") or "")[:900],
                }
                for r in rows[:200]
            ]
            _write_text_if_changed(
                os.path.join(oa_out_dir, f"{fk}.json"),
                json.dumps(compact, ensure_ascii=False, separators=(",", ":")),
            )
            total_oa_papers += len(compact)
            faculties_papers.append({
                "key": fk,
                "title": (oa_by_fac.get(fk) or {}).get("faculty_title") or fk.replace("_", " ").title(),
                "count": len(compact),
            })

    # 5. arXiv Preprints -> arxiv_papers.json
    arxiv_raw = _read_jsonl(os.path.join(ds_dir, "arxiv_papers", "arxiv_papers.jsonl"))
    arxiv_out = [
        {
            "id": r.get("id") or "",
            "t": r.get("title") or "",
            "cat": r.get("query_category") or "",
            "cats": (r.get("categories") or [])[:4],
            "au": (r.get("authors") or [])[:5],
            "pub": (r.get("published") or "")[:10],
            "pdf": r.get("pdf_url") or "",
            "u": r.get("abs_url") or r.get("id") or "",
            "ab": (r.get("summary") or "")[:900],
        }
        for r in arxiv_raw
    ]
    _write_text_if_changed(
        os.path.join(corpus_dir, "arxiv_papers.json"),
        json.dumps(arxiv_out, ensure_ascii=False, separators=(",", ":")),
    )

    # 6. OpenStax Textbooks -> openstax.json
    ostax_raw = _read_jsonl(os.path.join(ds_dir, "openstax_textbooks", "books.jsonl"))
    ostax_out = []
    for b in ostax_raw:
        slug = (b.get("slug") or "").lower()
        t_name = b.get("title") or ""
        slug_key = re.sub(r"[^a-z0-9]+", "_", slug).strip("_")
        cov = tb_img_by_title.get(t_name.lower()) or tb_img_by_title.get(slug) or tb_img_by_title.get(slug_key) or ""
        ostax_out.append({
            "id": b.get("id"),
            "t": t_name,
            "slug": b.get("slug") or "",
            "desc": (b.get("description") or "")[:450],
            "sub": b.get("subjects") or [],
            "au": (b.get("authors") or [])[:5],
            "cov": cov,
            "web": b.get("webview_url") or b.get("details_url") or "",
            "pdf": b.get("pdf_url") or "",
            "yr": (b.get("publish_date") or "")[:4],
            "lic": b.get("license") or "CC BY",
        })
    _write_text_if_changed(
        os.path.join(corpus_dir, "openstax.json"),
        json.dumps(ostax_out, ensure_ascii=False, separators=(",", ":")),
    )

    # 7. OpenLibrary Textbooks -> openlibrary.json
    olib_raw = _read_jsonl(os.path.join(ds_dir, "openlibrary_textbooks", "textbooks.jsonl"))
    olib_out = [
        {
            "k": b.get("key") or "",
            "t": b.get("title") or "",
            "au": (b.get("author_name") or [])[:4],
            "y": b.get("first_publish_year"),
            "ed": int(b.get("edition_count") or 0),
            "qs": b.get("query_subjects") or [],
            "sub": (b.get("subjects") or [])[:5],
            "cov": b.get("cover_i"),
        }
        for b in olib_raw
    ]
    _write_text_if_changed(
        os.path.join(corpus_dir, "openlibrary.json"),
        json.dumps(olib_out, ensure_ascii=False, separators=(",", ":")),
    )

    # 8. Wikipedia TR & EN Discipline Corpus -> wikipedia_index.json + per-dept summary map
    tr_raw = _read_jsonl(os.path.join(ds_dir, "wikipedia_corpus", "disciplines_tr.jsonl"))
    en_raw = _read_jsonl(os.path.join(ds_dir, "wikipedia_corpus", "disciplines_en.jsonl"))
    tr_map = {r["page_slug"]: r for r in tr_raw if r.get("page_slug")}
    en_map = {r["page_slug"]: r for r in en_raw if r.get("page_slug")}
    all_w_slugs = sorted(set(tr_map.keys()) | set(en_map.keys()))

    wiki_index = []
    wiki_by_slug: dict[str, dict] = {}
    for slug in all_w_slugs:
        tr_r = tr_map.get(slug)
        en_r = en_map.get(slug)
        name = (tr_r or en_r or {}).get("discipline_name") or slug
        fk = (tr_r or en_r or {}).get("faculty_key") or ""
        tr_obj = None
        en_obj = None
        dept_w: dict = {}
        if tr_r:
            intro_tr = re.sub(r"\s+", " ", (tr_r.get("extract") or "")).strip()[:900]
            tr_obj = {
                "t": tr_r.get("title") or name,
                "u": tr_r.get("url") or "",
                "ch": int(tr_r.get("char_count") or 0),
                "intro": intro_tr[:360],
            }
            dept_w["tr"] = {
                "title": tr_r.get("title") or name,
                "url": tr_r.get("url") or "",
                "intro": intro_tr,
                "categories": (tr_r.get("categories") or [])[:8],
            }
        if en_r:
            intro_en = re.sub(r"\s+", " ", (en_r.get("extract") or "")).strip()[:900]
            en_obj = {
                "t": en_r.get("title") or name,
                "u": en_r.get("url") or "",
                "ch": int(en_r.get("char_count") or 0),
                "intro": intro_en[:360],
            }
            dept_w["en"] = {
                "title": en_r.get("title") or name,
                "url": en_r.get("url") or "",
                "intro": intro_en,
            }
        wiki_index.append({
            "slug": slug,
            "name": name,
            "fk": fk,
            "tr": tr_obj,
            "en": en_obj,
        })
        if dept_w:
            wiki_by_slug[slug] = dept_w

    _write_text_if_changed(
        os.path.join(corpus_dir, "wikipedia_index.json"),
        json.dumps(wiki_index, ensure_ascii=False, separators=(",", ":")),
    )

    # 9. Summary manifest -> summary.json
    ds_manifest = _read_json_safe(os.path.join(ds_dir, "MANIFEST.json"), {})
    vis_manifest = _read_json_safe(os.path.join(ROOT_DIR, "assets", "VISUAL_CORPUS_MANIFEST.json"), {})
    total_records = int(
        len(mit_out) + len(tax_out) + total_oa_papers + len(arxiv_out)
        + len(ostax_out) + len(olib_out) + len(tr_raw) + len(en_raw)
    )
    total_images = int(vis_manifest.get("total_images") or (
        len(diagrams_list) + len(polymaths_list) + len(mit_gallery) + len(textbooks_gallery)
    ))
    summary = {
        "generated_at": ds_manifest.get("generated_at") or "",
        "total_records": total_records,
        "total_images": total_images,
        "total_dataset_mb": ds_manifest.get("total_mb") or 0,
        "total_visual_mb": vis_manifest.get("total_mb") or 0,
        "counts": {
            "mit_ocw": len(mit_out),
            "openalex_topics": len(tax_out),
            "openalex_papers": total_oa_papers,
            "arxiv_papers": len(arxiv_out),
            "openstax_books": len(ostax_out),
            "openlibrary_books": len(olib_out),
            "wiki_tr": len(tr_raw),
            "wiki_en": len(en_raw),
            "departments": (vis_manifest.get("collections") or {}).get("departments", {}).get("files", 0),
            "diagrams": len(diagrams_list),
            "polymaths": len(polymaths_list),
            "mit_ocw_visuals": len(mit_gallery),
            "textbooks": len(textbooks_gallery),
            "faculties": (vis_manifest.get("collections") or {}).get("faculties", {}).get("files", 0),
        },
        "faculties_papers": faculties_papers,
        "diagram_categories": diagram_categories,
    }
    _write_text_if_changed(
        os.path.join(corpus_dir, "summary.json"),
        json.dumps(summary, ensure_ascii=False, separators=(",", ":")),
    )

    corpus_stats = {
        "corpus_records": total_records,
        "corpus_images": total_images,
        "mit_courses": len(mit_out),
        "openalex_topics": len(tax_out),
        "openalex_papers": total_oa_papers,
        "arxiv_papers": len(arxiv_out),
        "openstax_books": len(ostax_out),
        "openlibrary_books": len(olib_out),
        "wiki_articles": len(tr_raw) + len(en_raw),
        "diagrams_count": len(diagrams_list),
        "polymaths_count": len(polymaths_list),
    }
    return corpus_stats, wiki_by_slug, diagrams_by_cat


def sync_web_app() -> dict:
    """Sync canonical repository curriculum into Vite + React static JSON data."""
    os.makedirs(PAGES_DIR, exist_ok=True)
    os.makedirs(ASSETS_DIR, exist_ok=True)

    png_artworks = [a for a in SRC_ARTWORKS if a.endswith(".png")]
    _sync_asset_group(png_artworks, ASSETS_DIR)

    # Fast recursive mirror for open-license local visual collections
    def _mirror_asset_tree(src_root: str, dst_root: str) -> int:
        if not os.path.isdir(src_root):
            return 0
        copied = 0
        allowed_exts = (".jpg", ".jpeg", ".png", ".webp", ".svg", ".json")
        for dp, _, fns in os.walk(src_root):
            rel_dir = os.path.relpath(dp, src_root)
            out_dir = dst_root if rel_dir == "." else os.path.join(dst_root, rel_dir)
            os.makedirs(out_dir, exist_ok=True)
            for fn in fns:
                if not fn.lower().endswith(allowed_exts):
                    continue
                src_p = os.path.join(dp, fn)
                dst_p = os.path.join(out_dir, fn)
                try:
                    src_sz = os.path.getsize(src_p)
                    if os.path.isfile(dst_p) and os.path.getsize(dst_p) == src_sz:
                        continue
                    shutil.copy2(src_p, dst_p)
                    copied += 1
                except OSError:
                    pass
        return copied

    for sub_name in ("faculties", "departments", "polymaths", "textbooks", "mit_ocw", "diagrams"):
        _mirror_asset_tree(
            os.path.join(ROOT_DIR, "assets", sub_name),
            os.path.join(ASSETS_DIR, sub_name),
        )

    # Export lazy-loaded Open Academic Corpus & Visual Gallery JSON shards
    corpus_stats, wiki_by_slug, diagrams_by_cat = _sync_open_corpus()

    # Load per-department open-source Wikimedia Commons visuals (if fetched)
    dept_images_path = os.path.join(ROOT_DIR, "assets", "department_images.json")
    dept_images = {}
    if os.path.isfile(dept_images_path):
        try:
            with open(dept_images_path, "r", encoding="utf-8") as dfh:
                dept_images = json.load(dfh)
        except Exception:
            dept_images = {}

    def _resolve_dept_img(slug_key: str, fallback: str) -> str:
        entry = dept_images.get(slug_key) or {}
        local_rel = entry.get("local_file") or ""
        if local_rel and os.path.isfile(os.path.join(ROOT_DIR, "assets", *local_rel.split("/"))):
            return local_rel
        return entry.get("url") or fallback

    raw_index = load_curriculum_data()
    payload = build_explorer_payload(raw_index)

    containers = payload["containers"]
    disciplines = payload["disciplines"]
    course_modules = payload["course_modules"]
    monographs = payload["monographs"]
    tracks = payload["tracks"]

    container_by_key = {c["key"]: c for c in containers}
    discipline_by_slug = {d["slug"]: d for d in disciplines}

    # Build deterministic flat page_slug registry + repo_rel -> page_slug lookup
    slug_by_repo_rel = {}
    dept_slug_map = {}
    mod_slug_map = {}
    mono_slug_map = {}
    track_slug_map = {}
    lab_slug_map = {}
    extra_slug_map = {}

    for d in disciplines:
        ps = f"dept--{d['container']}--{d['slug']}"
        dept_slug_map[(d["container"], d["slug"])] = ps
        slug_by_repo_rel[f"{d['container']}/{d['slug']}"] = ps
        slug_by_repo_rel[f"{d['container']}/{d['slug']}/README.md"] = ps

    for idx, cm in enumerate(course_modules, 1):
        ps = f"mod--{idx:03d}--{cm['discipline_slug']}--{cm['tier']}"
        mod_slug_map[cm["path"]] = ps
        slug_by_repo_rel[cm["path"]] = ps

    for idx, m in enumerate(monographs, 1):
        ps = f"mono--{idx:03d}--{m['discipline_slug']}"
        mono_slug_map[m["path"]] = ps
        slug_by_repo_rel[m["path"]] = ps

    for tr in tracks:
        ps = f"track--{tr['id']}"
        track_slug_map[tr["id"]] = ps

    for lab in CODE_LAB_SPECS:
        ps = f"lab--{lab['slug']}"
        lab_slug_map[lab["slug"]] = ps
        slug_by_repo_rel[lab["dir"]] = ps
        slug_by_repo_rel[f"{lab['dir']}/README.md"] = ps

    for ex_path, ex_slug, _, _, _ in EXTRA_CURRICULUM_DOCS:
        ps = f"extra--{ex_slug}"
        extra_slug_map[ex_slug] = ps
        slug_by_repo_rel[ex_path] = ps

    core_guides_spec = [
        ("guide--ulug-mimarisi", "readme.md", "ULUĞ Ana Manifesto & Sistem Mimarisi (00–06)", "7 kademeli akademik protokol, fakülteler ve tam sistem omurgası."),
        ("guide--summary", "SUMMARY.md", "Tam İçindekiler Dizini (SUMMARY)", "Depodaki tüm fakülte, bölüm ve müfredat ağaç haritası."),
        ("guide--english-readme", "README.en.md", "English Master Guide (README.en)", "International English overview of ULUG Academic OS."),
        ("guide--sozluk", "genel/sozluk.md", "Evrensel Akademik Sözlük", "Disiplinlerarası temel kavramlar ve terimler rehberi."),
        ("guide--ders-sablonu", "templates/COURSE_TEMPLATE.md", "Standart Ders Modülü Şablonu", "Yeni ders modülü ve müfredat katkı standardı."),
        ("guide--katki-rehberi", "CONTRIBUTING.md", "Katkı Rehberi", "Açık bilim ağına ders, monograf ve kod ekleme kılavuzu."),
        ("guide--davranis-kurallari", "CODE_OF_CONDUCT.md", "Topluluk Davranış Kuralları", "Açık akademik işbirliği ilkeleri."),
        ("guide--git-komutlari", "GIT_KOMUTLARI.md", "Git & Depo Komutları Rehberi", "Sürüm kontrolü, senkronizasyon ve katkı komutları."),
        ("guide--audit-report", "AUDIT_REPORT.md", "Müfredat Denetim Raporu", "Depo bütünlük ve kalite denetim özeti."),
        ("guide--restoration", "MASTER_RESTORATION.md", "Restorasyon & Bütünlük Kaydı", "Depo mimari restorasyon ve doğrulama geçmişi."),
        ("guide--citation", "CITATION.cff", "Akademik Atıf Bilgisi (CITATION.cff)", "Bilimsel çalışmalarda ULUĞ deposuna atıf formatı."),
        ("guide--lisans", "LICENSE", "MIT Açık Lisansı", "Özgür kullanım, paylaşım ve türetme koşulları."),
    ]
    for ps, rel, _, _ in core_guides_spec:
        slug_by_repo_rel[rel] = ps

    # Discover 100% of readable files across the entire repository
    all_repo_files = _discover_repo_files()
    used_slugs = set(slug_by_repo_rel.values()) | set(track_slug_map.values()) | {"guide--16-zihinsel-model"}

    # Pass 1B: Register every remaining repo file BEFORE sanitizing any Markdown
    faculty_hub_map = {}   # container_key -> (rel_path, page_slug)
    tier_readme_map = {}   # (container, dept_slug, tier_code) -> (rel_path, tier_dir, page_slug)
    extra_md_files = []    # (rel_path, page_slug)
    code_files_list = []   # (rel_path, page_slug)

    registered_lower = {k.lower(): v for k, v in slug_by_repo_rel.items()}
    tier_dir_re = re.compile(r"^(0[0-6])_(.+)$")

    for rel in all_repo_files:
        if rel.lower() in registered_lower:
            continue
        parts = rel.split("/")
        ext = posixpath.splitext(rel)[1].lower()
        base = posixpath.basename(rel)

        # Faculty / Container Hub README (<container>/README.md)
        if len(parts) == 2 and base.lower() == "readme.md" and parts[0] in container_by_key:
            ck = parts[0]
            ps = f"fac--{ck}"
            used_slugs.add(ps)
            faculty_hub_map[ck] = (rel, ps)
            slug_by_repo_rel[rel] = ps
            slug_by_repo_rel[ck] = ps
            registered_lower[rel.lower()] = ps
            registered_lower[ck.lower()] = ps
            continue

        # Department Tier README (<container>/<dept>/00..06_.../README.md)
        if (
            len(parts) == 4
            and base.lower() == "readme.md"
            and (parts[0], parts[1]) in dept_slug_map
            and tier_dir_re.match(parts[2])
        ):
            ck, d_slug, t_dir = parts[0], parts[1], parts[2]
            t_code = tier_dir_re.match(t_dir).group(1)
            ps = f"tier--{ck}--{d_slug}--{t_code}"
            used_slugs.add(ps)
            tier_readme_map[(ck, d_slug, t_code)] = (rel, t_dir, ps)
            slug_by_repo_rel[rel] = ps
            slug_by_repo_rel[f"{ck}/{d_slug}/{t_dir}"] = ps
            registered_lower[rel.lower()] = ps
            registered_lower[f"{ck}/{d_slug}/{t_dir}".lower()] = ps
            continue

        # Code / Script / Workflow / Config files
        if ext in _READABLE_CODE_EXTS:
            ps = _safe_path_slug("code", rel, used_slugs)
            code_files_list.append((rel, ps))
            slug_by_repo_rel[rel] = ps
            registered_lower[rel.lower()] = ps
            continue

        # Any remaining Markdown file anywhere in the repo
        if ext == ".md":
            ps = _safe_path_slug("doc", rel, used_slugs)
            extra_md_files.append((rel, ps))
            slug_by_repo_rel[rel] = ps
            registered_lower[rel.lower()] = ps
            continue

    slug_by_repo_rel_lower = {k.lower(): v for k, v in slug_by_repo_rel.items()}

    # Index extra subfiles per department and per tier for rich parent->child navigation
    subfiles_by_dept = {}
    subfiles_by_tier = {}
    for rel, ps in extra_md_files + code_files_list:
        parts = rel.split("/")
        if len(parts) >= 3 and (parts[0], parts[1]) in dept_slug_map:
            subfiles_by_dept.setdefault((parts[0], parts[1]), []).append((rel, ps))
            if len(parts) >= 4:
                tm = tier_dir_re.match(parts[2])
                if tm:
                    subfiles_by_tier.setdefault((parts[0], parts[1], tm.group(1)), []).append((rel, ps))

    pages = {}

    # 1. Generate Department Pages (374)
    mods_by_dept = {}
    for cm in course_modules:
        mods_by_dept.setdefault((cm["container"], cm["discipline_slug"]), []).append(cm)
    monos_by_dept = {}
    for m in monographs:
        monos_by_dept.setdefault((m["container"], m["discipline_slug"]), []).append(m)

    for c in containers:
        ck = c["key"]
        c_title = _clean_heading(c["title"])
        p_obj = PILLAR_BY_CONTAINER[ck]
        c_discs = sorted(
            [d for d in disciplines if d["container"] == ck],
            key=lambda x: (0 if x["is_full_tier"] else 1, x["name"]),
        )
        for i, d in enumerate(c_discs):
            ps = dept_slug_map[(ck, d["slug"])]
            readme_rel = f"{ck}/{d['slug']}/README.md"
            raw = _read_source_md(readme_rel)
            md = _sanitize_markdown(raw, readme_rel, slug_by_repo_rel, slug_by_repo_rel_lower)
            if not md:
                md = f"**{d['name']}**, {c_title} fakültesi altında yer alan ve standart `00–06` akademik kademe protokolünü izleyen bölümdür."

            d_mods = mods_by_dept.get((ck, d["slug"]), [])
            d_monos = monos_by_dept.get((ck, d["slug"]), [])

            children = []
            # Attach all 00-06 tier folders for this department
            for t_code in sorted(TIER_NAMES.keys()):
                t_info = tier_readme_map.get((ck, d["slug"], t_code))
                if t_info:
                    children.append({
                        "kind": "tier",
                        "badge": f"KADEME {t_code}",
                        "title": f"{t_code} — {TIER_NAMES[t_code]}",
                        "page_slug": t_info[2],
                    })
            for cm in sorted(d_mods, key=lambda x: (x["tier"], x["title"])):
                children.append({
                    "kind": "module",
                    "badge": f"KADEME {cm['tier']}",
                    "title": cm["title"],
                    "page_slug": mod_slug_map[cm["path"]],
                })
            for m in d_monos:
                children.append({
                    "kind": "monograph",
                    "badge": "MONOGRAF",
                    "title": m["title"],
                    "page_slug": mono_slug_map[m["path"]],
                })
            for sub_rel, sub_ps in subfiles_by_dept.get((ck, d["slug"]), []):
                sub_ext = posixpath.splitext(sub_rel)[1].lower()
                children.append({
                    "kind": "code" if sub_ext in _READABLE_CODE_EXTS else "doc",
                    "badge": _READABLE_CODE_EXTS[sub_ext][1].upper() if sub_ext in _READABLE_CODE_EXTS else "BELGE",
                    "title": posixpath.basename(sub_rel),
                    "page_slug": sub_ps,
                })

            prev_d = c_discs[i - 1] if i > 0 else None
            next_d = c_discs[i + 1] if i < len(c_discs) - 1 else None
            deg_lvl, grp_id, grp_title = _classify_discipline(ck, d["name"])
            fallback_img = f"faculties/{grp_id}.jpg" if grp_id in _UNI_GROUP_BY_ID else ""
            dept_img = _resolve_dept_img(ps, fallback_img)
            dept_wiki = wiki_by_slug.get(ps)
            rel_diagrams = []
            for d_cat in FACULTY_DIAGRAM_CATS.get(ck, []):
                for diag_obj in diagrams_by_cat.get(d_cat, [])[:3]:
                    rel_diagrams.append(diag_obj)
                    if len(rel_diagrams) >= 6:
                        break
                if len(rel_diagrams) >= 6:
                    break

            pages[ps] = {
                "page_slug": ps,
                "source_path": readme_rel,
                "title": d["name"],
                "subtitle": f"{grp_title} · {d['tier_count']}/7 Kademe · {len(d_mods)} Modül · {len(d_monos)} Monograf",
                "kind": "department",
                "badge": "AMİRAL BÖLÜM (7/7)" if d["is_full_tier"] else ("ÖN LİSANS · MYO" if deg_lvl == "onlisans" else ("DİĞER KAYNAK" if deg_lvl == "extra" else "LİSANS BÖLÜMÜ")),
                "image": dept_img,
                "fallback_image": fallback_img,
                "uni_group": grp_id,
                "uni_group_title": grp_title,
                **({"wiki_summary": dept_wiki} if dept_wiki else {}),
                **({"related_diagrams": rel_diagrams} if rel_diagrams else {}),
                "faculty_key": ck,
                "faculty_title": c_title,
                "pillar_id": p_obj["id"],
                "pillar_title": p_obj["title"],
                "dept_name": d["name"],
                "dept_page_slug": ps,
                "read_min": _estimate_read_min(md),
                "tags": ["amiral-bolum" if d["is_full_tier"] else "bolum", p_obj["id"], ck],
                "markdown": md,
                "toc": _extract_toc(md),
                "children": children,
                "prev": {"page_slug": dept_slug_map[(ck, prev_d["slug"])], "title": prev_d["name"]} if prev_d else None,
                "next": {"page_slug": dept_slug_map[(ck, next_d["slug"])], "title": next_d["name"]} if next_d else None,
            }

    # 2. Generate Course Module Pages (all 00-06 course modules across 374 disciplines)
    modules_catalog = []
    sorted_mods = sorted(course_modules, key=lambda x: (x["tier"], x["container"], x["title"]))
    for idx, cm in enumerate(sorted_mods):
        ps = mod_slug_map[cm["path"]]
        ck = cm["container"]
        c_title = _clean_heading(container_by_key[ck]["title"])
        p_obj = PILLAR_BY_CONTAINER[ck]
        d_obj = discipline_by_slug.get(cm["discipline_slug"])
        d_name = d_obj["name"] if d_obj else cm["discipline_slug"]
        d_ps = dept_slug_map.get((ck, cm["discipline_slug"]), "")
        _, grp_id, grp_title = _classify_discipline(ck, d_name)
        tier_label = TIER_NAMES.get(cm["tier"], cm["tier"])

        raw = _read_source_md(cm["path"])
        md = _sanitize_markdown(raw, cm["path"], slug_by_repo_rel, slug_by_repo_rel_lower)
        rmin = _estimate_read_min(md)

        prev_m = sorted_mods[idx - 1] if idx > 0 else None
        next_m = sorted_mods[idx + 1] if idx < len(sorted_mods) - 1 else None

        pages[ps] = {
            "page_slug": ps,
            "source_path": cm["path"],
            "title": cm["title"],
            "subtitle": f"Kademe {cm['tier']} ({tier_label}) · {d_name} · {c_title}",
            "kind": "module",
            "badge": f"KADEME {cm['tier']} · DERS MODÜLÜ",
            "uni_group": grp_id,
            "uni_group_title": grp_title,
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"],
            "pillar_title": p_obj["title"],
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "read_min": rmin,
            "tags": ["ders-modulu", f"kademe-{cm['tier']}", p_obj["id"]],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": [],
            "prev": {"page_slug": mod_slug_map[prev_m["path"]], "title": prev_m["title"]} if prev_m else None,
            "next": {"page_slug": mod_slug_map[next_m["path"]], "title": next_m["title"]} if next_m else None,
        }
        modules_catalog.append({
            "id": f"M-{idx + 1:04d}",
            "page_slug": ps,
            "title": cm["title"],
            "tier": cm["tier"],
            "tier_label": tier_label,
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "uni_group": grp_id,
            "uni_group_title": grp_title,
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"],
            "read_min": rmin,
            "search": _tr_fold(f"{cm['title']} {d_name} {grp_title} {c_title} kademe {cm['tier']} {tier_label}"),
        })

    # 3. Generate Research Monograph Pages (50)
    monographs_catalog = []
    sorted_monos = sorted(monographs, key=lambda x: (x["container"], x["title"]))
    for idx, m in enumerate(sorted_monos):
        ps = mono_slug_map[m["path"]]
        ck = m["container"]
        c_title = _clean_heading(container_by_key[ck]["title"])
        p_obj = PILLAR_BY_CONTAINER[ck]
        d_obj = discipline_by_slug.get(m["discipline_slug"])
        d_name = d_obj["name"] if d_obj else m["discipline_slug"]
        d_ps = dept_slug_map.get((ck, m["discipline_slug"]), "")

        raw = _read_source_md(m["path"])
        md = _sanitize_markdown(raw, m["path"], slug_by_repo_rel, slug_by_repo_rel_lower)
        rmin = _estimate_read_min(md)

        prev_mo = sorted_monos[idx - 1] if idx > 0 else None
        next_mo = sorted_monos[idx + 1] if idx < len(sorted_monos) - 1 else None

        pages[ps] = {
            "page_slug": ps,
            "source_path": m["path"],
            "title": m["title"],
            "subtitle": f"{d_name} · {c_title}",
            "kind": "monograph",
            "badge": f"MONOGRAF · R-{idx + 1:02d}",
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"],
            "pillar_title": p_obj["title"],
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "read_min": rmin,
            "tags": ["arastirma-monografi", p_obj["id"]],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": [],
            "prev": {"page_slug": mono_slug_map[prev_mo["path"]], "title": prev_mo["title"]} if prev_mo else None,
            "next": {"page_slug": mono_slug_map[next_mo["path"]], "title": next_mo["title"]} if next_mo else None,
        }
        monographs_catalog.append({
            "id": f"R-{idx + 1:02d}",
            "page_slug": ps,
            "title": m["title"],
            "focus": m.get("focus", ""),
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"],
            "read_min": rmin,
            "search": _tr_fold(f"{m['title']} {m.get('focus', '')} {d_name} {c_title}"),
        })

    # 4. Generate 6 Polymath Tracks
    tracks_catalog = []
    for idx, tr in enumerate(tracks):
        ps = track_slug_map[tr["id"]]
        banner_info = TRACK_BANNER_BY_ID.get(tr["id"], ("uaos_constellation_nebula.png", tr["title"]))
        stops_rows = []
        md_lines = [f"![{banner_info[1]}](./assets/{banner_info[0]})\n\n", f"{tr['subtitle']}\n\n## Rota Durakları\n\n"]
        children = []
        for step_i, d_slug in enumerate(tr["slugs"], 1):
            d_obj = discipline_by_slug.get(d_slug)
            if not d_obj:
                continue
            d_ps = dept_slug_map[(d_obj["container"], d_slug)]
            f_title = _clean_heading(d_obj["container_title"])
            stops_rows.append({
                "name": d_obj["name"],
                "page_slug": d_ps,
                "faculty_title": f_title,
                "modules": d_obj["course_module_count"],
                "monographs": len(d_obj["research_papers"]),
            })
            children.append({
                "kind": "department",
                "badge": f"DURAK {step_i:02d}",
                "title": f"{d_obj['name']} ({f_title})",
                "page_slug": d_ps,
            })
            md_lines.append(
                f"{step_i}. **[{d_obj['name']}](#/p/{d_ps})** — {f_title} "
                f"({d_obj['course_module_count']} ders modülü · {len(d_obj['research_papers'])} monograf)\n"
            )
        md = "".join(md_lines)
        prev_t = tracks[idx - 1] if idx > 0 else None
        next_t = tracks[idx + 1] if idx < len(tracks) - 1 else None
        pages[ps] = {
            "page_slug": ps,
            "title": tr["title"],
            "subtitle": tr["subtitle"],
            "kind": "track",
            "badge": f"POLİMATİK ROTA · {tr['order']:02d}",
            "faculty_key": "",
            "faculty_title": "Polimatik Rotalar",
            "pillar_id": "",
            "pillar_title": "Disiplinlerarası Sentez",
            "dept_name": "",
            "dept_page_slug": "",
            "read_min": _estimate_read_min(md),
            "tags": ["polimatik-rota"],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": children,
            "prev": {"page_slug": track_slug_map[prev_t["id"]], "title": prev_t["title"]} if prev_t else None,
            "next": {"page_slug": track_slug_map[next_t["id"]], "title": next_t["title"]} if next_t else None,
        }
        tracks_catalog.append({
            "id": tr["id"],
            "code": f"ROTA {tr['order']:02d}",
            "page_slug": ps,
            "title": tr["title"],
            "subtitle": tr["subtitle"],
            "banner": banner_info[0],
            "stop_count": len(stops_rows),
            "stops": stops_rows,
        })

    # 5. Generate 5 Code Labs
    labs_catalog = []
    lang_map = {".py": "python", ".sh": "bash", ".sql": "sql"}
    for idx, lab in enumerate(CODE_LAB_SPECS):
        ps = lab_slug_map[lab["slug"]]
        ck = lab["container"]
        c_title = _clean_heading(container_by_key[ck]["title"])
        p_obj = PILLAR_BY_CONTAINER[ck]
        d_obj = discipline_by_slug.get(lab["discipline_slug"])
        d_name = d_obj["name"] if d_obj else lab["discipline_slug"]
        d_ps = dept_slug_map.get((ck, lab["discipline_slug"]), "")

        readme_rel = f"{lab['dir']}/README.md"
        raw_l = _read_source_md(readme_rel)
        san_l = _sanitize_markdown(raw_l, readme_rel, slug_by_repo_rel, slug_by_repo_rel_lower) if raw_l else ""
        parts = []
        if san_l:
            parts.append(san_l + "\n\n---\n\n")
        parts.append("## Kaynak Kod Dosyaları\n\n")
        for cfn in lab["files"]:
            c_txt = _read_source_md(f"{lab['dir']}/{cfn}")
            ext = posixpath.splitext(cfn)[1].lower()
            parts.append(f"### `{cfn}`\n\n")
            parts.append(_fence_code(c_txt, lang_map.get(ext, "text"), cfn))
        md = "".join(parts)

        prev_l = CODE_LAB_SPECS[idx - 1] if idx > 0 else None
        next_l = CODE_LAB_SPECS[idx + 1] if idx < len(CODE_LAB_SPECS) - 1 else None
        pages[ps] = {
            "page_slug": ps,
            "source_path": readme_rel,
            "title": lab["title"],
            "subtitle": f"{d_name} · {lab['lang_badge']} · {len(lab['files'])} kaynak dosya",
            "kind": "lab",
            "badge": f"KOD LAB · {lab['lang_badge']}",
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"],
            "pillar_title": p_obj["title"],
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "read_min": _estimate_read_min(md),
            "tags": ["kod-laboratuvari", p_obj["id"]],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": [],
            "prev": {"page_slug": lab_slug_map[prev_l["slug"]], "title": prev_l["title"]} if prev_l else None,
            "next": {"page_slug": lab_slug_map[next_l["slug"]], "title": next_l["title"]} if next_l else None,
        }
        labs_catalog.append({
            "slug": lab["slug"],
            "page_slug": ps,
            "title": lab["title"],
            "lang": lab["lang_badge"],
            "file_count": len(lab["files"]),
            "files": list(lab["files"]),
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "faculty_title": c_title,
        })

    # 6. Generate 12 Extra Guides
    extras_catalog = []
    for idx, (ex_path, ex_slug, ex_title, ex_cont, ex_dept) in enumerate(EXTRA_CURRICULUM_DOCS):
        ps = extra_slug_map[ex_slug]
        c_title = _clean_heading(container_by_key[ex_cont]["title"])
        p_obj = PILLAR_BY_CONTAINER[ex_cont]
        d_obj = discipline_by_slug.get(ex_dept)
        d_name = d_obj["name"] if d_obj else ex_dept
        d_ps = dept_slug_map.get((ex_cont, ex_dept), "")
        raw_ex = _read_source_md(ex_path)
        md = _sanitize_markdown(raw_ex, ex_path, slug_by_repo_rel, slug_by_repo_rel_lower) if raw_ex else ""

        prev_e = EXTRA_CURRICULUM_DOCS[idx - 1] if idx > 0 else None
        next_e = EXTRA_CURRICULUM_DOCS[idx + 1] if idx < len(EXTRA_CURRICULUM_DOCS) - 1 else None
        pages[ps] = {
            "page_slug": ps,
            "source_path": ex_path,
            "title": ex_title,
            "subtitle": f"{d_name} · {c_title}",
            "kind": "extra",
            "badge": "EK ALAN REHBERİ",
            "faculty_key": ex_cont,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"],
            "pillar_title": p_obj["title"],
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "read_min": _estimate_read_min(md),
            "tags": ["ek-rehber", p_obj["id"]],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": [],
            "prev": {"page_slug": extra_slug_map[prev_e[1]], "title": prev_e[2]} if prev_e else None,
            "next": {"page_slug": extra_slug_map[next_e[1]], "title": next_e[2]} if next_e else None,
        }
        extras_catalog.append({
            "slug": ex_slug,
            "page_slug": ps,
            "title": ex_title,
            "dept_name": d_name,
            "faculty_title": c_title,
        })

    # 7. Generate Core Guides & 16 Mental Models Page
    core_guides_catalog = []
    for ps, rel, g_title, g_sub in core_guides_spec:
        raw_g = _read_source_md(rel)
        if rel == "LICENSE":
            md = f"```text\n{(raw_g or '').strip()}\n```"
        elif rel.endswith(".cff"):
            md = f"```yaml\n{(raw_g or '').strip()}\n```"
        else:
            md = _sanitize_markdown(raw_g, rel, slug_by_repo_rel, slug_by_repo_rel_lower) if raw_g else ""
        pages[ps] = {
            "page_slug": ps,
            "source_path": rel,
            "title": g_title,
            "subtitle": g_sub,
            "kind": "guide",
            "badge": "ÇEKİRDEK REHBER",
            "faculty_key": "",
            "faculty_title": "Başlangıç & Mimari",
            "pillar_id": "",
            "pillar_title": "ULUĞ Protokolü",
            "dept_name": "",
            "dept_page_slug": "",
            "read_min": _estimate_read_min(md),
            "tags": ["rehber"],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": [],
            "prev": None,
            "next": None,
        }
        core_guides_catalog.append({"page_slug": ps, "title": g_title, "subtitle": g_sub})

    mm_lines = ["Disiplinlerarası problem çözme ve üst düzey düşünme için 16 zihinsel model:\n\n"]
    mental_models_catalog = []
    for mm in MENTAL_MODELS:
        code = f"M{mm['id']:02d}"
        name = mm["name"]
        thinker = mm["thinker"]
        desc = mm["desc"]
        mm_lines.append(f"## {code} — {name}\n\n**Düşünür:** {thinker}\n\n{desc}\n\n")
        mental_models_catalog.append({
            "code": code,
            "name": name,
            "thinker": thinker,
            "desc": desc,
            "page_slug": "guide--16-zihinsel-model",
        })
    mm_md = "".join(mm_lines)
    pages["guide--16-zihinsel-model"] = {
        "page_slug": "guide--16-zihinsel-model",
        "title": "16 Zihinsel Model",
        "subtitle": "Epistemolojik araç seti ve düşünürler panteonu.",
        "kind": "guide",
        "badge": "EPİSTEMOLOJİ",
        "faculty_key": "",
        "faculty_title": "Başlangıç & Mimari",
        "pillar_id": "",
        "pillar_title": "ULUĞ Protokolü",
        "dept_name": "",
        "dept_page_slug": "",
        "read_min": _estimate_read_min(mm_md),
        "tags": ["zihinsel-model"],
        "markdown": mm_md,
        "toc": _extract_toc(mm_md),
        "children": [],
        "prev": None,
        "next": None,
    }
    core_guides_catalog.insert(1, {
        "page_slug": "guide--16-zihinsel-model",
        "title": "16 Zihinsel Model",
        "subtitle": "Epistemolojik araç seti ve düşünürler panteonu.",
    })

    # 8. Generate Faculty / Container Hub README Pages
    for ck, (rel, ps) in sorted(faculty_hub_map.items()):
        c_obj = container_by_key[ck]
        c_title = _clean_heading(c_obj["title"])
        p_obj = PILLAR_BY_CONTAINER[ck]
        raw_h = _read_source_md(rel)
        md = _sanitize_markdown(raw_h, rel, slug_by_repo_rel, slug_by_repo_rel_lower)
        c_discs = sorted(
            [d for d in disciplines if d["container"] == ck],
            key=lambda x: (0 if x["is_full_tier"] else 1, x["name"]),
        )
        children = [
            {
                "kind": "department",
                "badge": "7/7 AMİRAL" if d["is_full_tier"] else "BÖLÜM",
                "title": d["name"],
                "page_slug": dept_slug_map[(ck, d["slug"])],
            }
            for d in c_discs
        ]
        pages[ps] = {
            "page_slug": ps,
            "source_path": rel,
            "title": c_title,
            "subtitle": f"Fakülte / Alan Ana Dizini · {len(c_discs)} Bölüm",
            "kind": "faculty",
            "badge": "FAKÜLTE / ALAN REHBERİ",
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"],
            "pillar_title": p_obj["title"],
            "dept_name": "",
            "dept_page_slug": "",
            "read_min": _estimate_read_min(md),
            "tags": ["fakulte-rehberi", p_obj["id"], ck],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": children,
            "prev": None,
            "next": None,
        }

    # 9. Generate ALL 00–06 Department Tier README Pages
    mods_by_tier = {}
    for cm in course_modules:
        mods_by_tier.setdefault((cm["container"], cm["discipline_slug"], cm["tier"]), []).append(cm)
    monos_by_tier = {}
    for m in monographs:
        m_parts = m["path"].split("/")
        if len(m_parts) >= 4:
            tm = tier_dir_re.match(m_parts[2])
            if tm:
                monos_by_tier.setdefault((m["container"], m["discipline_slug"], tm.group(1)), []).append(m)

    tier_codes_sorted = sorted(TIER_NAMES.keys())
    for (ck, d_slug, t_code), (rel, t_dir, ps) in sorted(tier_readme_map.items()):
        c_title = _clean_heading(container_by_key[ck]["title"])
        p_obj = PILLAR_BY_CONTAINER[ck]
        d_obj = discipline_by_slug.get(d_slug)
        d_name = d_obj["name"] if d_obj else d_slug
        d_ps = dept_slug_map[(ck, d_slug)]
        _, grp_id, grp_title = _classify_discipline(ck, d_name)
        tier_label = TIER_NAMES.get(t_code, t_code)

        raw_t = _read_source_md(rel)
        md = _sanitize_markdown(raw_t, rel, slug_by_repo_rel, slug_by_repo_rel_lower)

        children = []
        for cm in sorted(mods_by_tier.get((ck, d_slug, t_code), []), key=lambda x: x["title"]):
            children.append({
                "kind": "module",
                "badge": f"KADEME {cm['tier']}",
                "title": cm["title"],
                "page_slug": mod_slug_map[cm["path"]],
            })
        for m in monos_by_tier.get((ck, d_slug, t_code), []):
            children.append({
                "kind": "monograph",
                "badge": "MONOGRAF",
                "title": m["title"],
                "page_slug": mono_slug_map[m["path"]],
            })
        for sub_rel, sub_ps in subfiles_by_tier.get((ck, d_slug, t_code), []):
            sub_ext = posixpath.splitext(sub_rel)[1].lower()
            children.append({
                "kind": "code" if sub_ext in _READABLE_CODE_EXTS else "doc",
                "badge": _READABLE_CODE_EXTS[sub_ext][1].upper() if sub_ext in _READABLE_CODE_EXTS else "BELGE",
                "title": posixpath.basename(sub_rel),
                "page_slug": sub_ps,
            })

        t_idx = tier_codes_sorted.index(t_code) if t_code in tier_codes_sorted else -1
        prev_t = None
        if t_idx > 0:
            p_code = tier_codes_sorted[t_idx - 1]
            if (ck, d_slug, p_code) in tier_readme_map:
                prev_t = {"page_slug": tier_readme_map[(ck, d_slug, p_code)][2], "title": f"{p_code} — {TIER_NAMES[p_code]}"}
        next_t = None
        if 0 <= t_idx < len(tier_codes_sorted) - 1:
            n_code = tier_codes_sorted[t_idx + 1]
            if (ck, d_slug, n_code) in tier_readme_map:
                next_t = {"page_slug": tier_readme_map[(ck, d_slug, n_code)][2], "title": f"{n_code} — {TIER_NAMES[n_code]}"}

        pages[ps] = {
            "page_slug": ps,
            "source_path": rel,
            "title": f"{t_code} — {tier_label} · {d_name}",
            "subtitle": f"{d_name} · {grp_title} · {t_dir}",
            "kind": "tier",
            "badge": f"KADEME {t_code} · KLASÖR REHBERİ",
            "uni_group": grp_id,
            "uni_group_title": grp_title,
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"],
            "pillar_title": p_obj["title"],
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "read_min": _estimate_read_min(md),
            "tags": ["kademe-klasoru", f"kademe-{t_code}", p_obj["id"]],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": children,
            "prev": prev_t,
            "next": next_t,
        }

    # 10. Generate ALL Remaining Markdown Documents in Repo
    for rel, ps in extra_md_files:
        parts = rel.split("/")
        top = parts[0] if len(parts) > 1 else "(root)"
        ck = top if top in container_by_key else ""
        c_title = _clean_heading(container_by_key[ck]["title"]) if ck else _FOLDER_LABELS.get(top, top)
        p_obj = PILLAR_BY_CONTAINER.get(ck)
        d_slug = parts[1] if ck and len(parts) >= 3 and (ck, parts[1]) in dept_slug_map else ""
        d_obj = discipline_by_slug.get(d_slug) if d_slug else None
        d_name = d_obj["name"] if d_obj else ""
        d_ps = dept_slug_map.get((ck, d_slug), "") if d_slug else ""

        raw_doc = _read_source_md(rel)
        title = _extract_md_title(raw_doc, rel)
        md = _sanitize_markdown(raw_doc, rel, slug_by_repo_rel, slug_by_repo_rel_lower)
        if not md:
            md = f"`{rel}` belgesi."

        pages[ps] = {
            "page_slug": ps,
            "source_path": rel,
            "title": title,
            "subtitle": f"Depo Belgesi · {rel}",
            "kind": "doc",
            "badge": "DEPO BELGESİ",
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"] if p_obj else "",
            "pillar_title": p_obj["title"] if p_obj else "Depo Arşivi",
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "read_min": _estimate_read_min(md),
            "tags": ["depo-belgesi", top],
            "markdown": md,
            "toc": _extract_toc(md),
            "children": [],
            "prev": None,
            "next": None,
        }

    # 11. Generate ALL Code, Script, Workflow & Config Source Pages
    for rel, ps in code_files_list:
        parts = rel.split("/")
        top = parts[0] if len(parts) > 1 else "(root)"
        ck = top if top in container_by_key else ""
        c_title = _clean_heading(container_by_key[ck]["title"]) if ck else _FOLDER_LABELS.get(top, top)
        p_obj = PILLAR_BY_CONTAINER.get(ck)
        d_slug = parts[1] if ck and len(parts) >= 3 and (ck, parts[1]) in dept_slug_map else ""
        d_obj = discipline_by_slug.get(d_slug) if d_slug else None
        d_name = d_obj["name"] if d_obj else ""
        d_ps = dept_slug_map.get((ck, d_slug), "") if d_slug else ""

        ext = posixpath.splitext(rel)[1].lower()
        lang_id, lang_label = _READABLE_CODE_EXTS.get(ext, ("text", "Kod"))
        raw_code = _read_source_md(rel)
        line_count = len((raw_code or "").splitlines())
        md = f"**Kaynak Dosya:** `{rel}` · **{line_count} satır** · **{lang_label}**\n\n" + _fence_code(raw_code, lang_id, posixpath.basename(rel))

        pages[ps] = {
            "page_slug": ps,
            "source_path": rel,
            "title": posixpath.basename(rel),
            "subtitle": f"{lang_label} Kaynak Dosyası · {rel} ({line_count} satır)",
            "kind": "code",
            "badge": f"KAYNAK KOD · {lang_label.upper()}",
            "faculty_key": ck,
            "faculty_title": c_title,
            "pillar_id": p_obj["id"] if p_obj else "",
            "pillar_title": p_obj["title"] if p_obj else "Kaynak Kod & Otomasyon",
            "dept_name": d_name,
            "dept_page_slug": d_ps,
            "read_min": _estimate_read_min(raw_code),
            "tags": ["kaynak-kod", lang_id, top],
            "markdown": md,
            "toc": [],
            "children": [],
            "prev": None,
            "next": None,
        }

    # Build compact lazy-loaded archive.json for 100% repository file browsing
    archive_files = []
    folder_counts = {}
    kind_counts = {}
    for rel in all_repo_files:
        ps = slug_by_repo_rel.get(rel) or slug_by_repo_rel_lower.get(rel.lower())
        if not ps or ps not in pages:
            continue
        p_data = pages[ps]
        top = rel.split("/", 1)[0] if "/" in rel else "(root)"
        ext = posixpath.splitext(rel)[1].lower() or "txt"
        folder_counts[top] = folder_counts.get(top, 0) + 1
        kind_counts[p_data["kind"]] = kind_counts.get(p_data["kind"], 0) + 1
        archive_files.append({
            "p": rel,
            "s": ps,
            "t": p_data["title"],
            "k": p_data["kind"],
            "f": top,
            "e": ext.lstrip("."),
            "m": p_data["read_min"],
        })

    archive_folders = []
    for f_key, cnt in sorted(folder_counts.items(), key=lambda kv: (0 if kv[0] == "(root)" else 1, kv[0])):
        if f_key in container_by_key:
            f_label = _clean_heading(container_by_key[f_key]["title"])
        else:
            f_label = _FOLDER_LABELS.get(f_key, f_key)
        archive_folders.append({"key": f_key, "label": f_label, "count": cnt})

    archive_payload = {
        "total": len(archive_files),
        "folders": archive_folders,
        "kinds": kind_counts,
        "files": archive_files,
    }
    archive_path = os.path.join(DATA_DIR, "archive.json")
    _write_text_if_changed(archive_path, json.dumps(archive_payload, ensure_ascii=False, separators=(",", ":")))

    # Write all individual page JSON files
    written_pages = 0
    valid_page_files = set()
    for ps, page_obj in sorted(pages.items()):
        fname = f"{ps}.json"
        valid_page_files.add(fname)
        out_path = os.path.join(PAGES_DIR, fname)
        body = json.dumps(page_obj, ensure_ascii=False, separators=(",", ":"))
        if _write_text_if_changed(out_path, body):
            written_pages += 1
    removed_pages = _prune_stale_files(PAGES_DIR, valid_page_files)

    # Assemble compact master catalog.json
    pillars_catalog = []
    faculties_catalog = []
    for p in ACADEMIC_PILLARS:
        p_id = p["id"]
        p_discs = [d for d in disciplines if d["container"] in p["containers"]]
        p_mods = [cm for cm in course_modules if cm["container"] in p["containers"]]
        p_monos = [m for m in monographs if m["container"] in p["containers"]]
        pillars_catalog.append({
            "id": p_id,
            "code": f"{p['order']:02d}",
            "order": p["order"],
            "title": p["title"],
            "subtitle": p["subtitle"],
            "faculty_count": len(p["containers"]),
            "dept_count": len(p_discs),
            "flagship_count": sum(1 for d in p_discs if d["is_full_tier"]),
            "module_count": len(p_mods),
            "monograph_count": len(p_monos),
            "faculty_keys": list(p["containers"]),
        })
        for ck in p["containers"]:
            c_obj = container_by_key[ck]
            c_title = _clean_heading(c_obj["title"])
            c_discs = sorted(
                [d for d in disciplines if d["container"] == ck],
                key=lambda x: (0 if x["is_full_tier"] else 1, x["name"]),
            )
            c_mods = [cm for cm in course_modules if cm["container"] == ck]
            c_monos = [m for m in monographs if m["container"] == ck]
            disc_rows = []
            for d in c_discs:
                d_ps = dept_slug_map[(ck, d["slug"])]
                deg_level, grp_id, grp_title = _classify_discipline(ck, d["name"])
                fb_img = f"faculties/{grp_id}.jpg" if grp_id in _UNI_GROUP_BY_ID else ""
                d_img = _resolve_dept_img(d_ps, fb_img)
                disc_rows.append({
                    "slug": d["slug"],
                    "page_slug": d_ps,
                    "name": d["name"],
                    "faculty_key": ck,
                    "faculty_title": c_title,
                    "pillar_id": p_id,
                    "degree_level": deg_level,
                    "uni_group": grp_id,
                    "uni_group_title": grp_title,
                    "image": d_img,
                    "fallback_image": fb_img,
                    "tier_count": d["tier_count"],
                    "flagship": bool(d["is_full_tier"]),
                    "modules": d["course_module_count"],
                    "monographs": len(d["research_papers"]),
                    "search": _tr_fold(f"{d['name']} {c_title} {grp_title}"),
                })
            faculties_catalog.append({
                "key": ck,
                "title": c_title,
                "summary": c_obj.get("summary", ""),
                "pillar_id": p_id,
                "pillar_title": p["title"],
                "is_extra": ck in EXTRA_CONTAINERS,
                "dept_count": len(c_discs),
                "flagship_count": sum(1 for d in c_discs if d["is_full_tier"]),
                "module_count": len(c_mods),
                "monograph_count": len(c_monos),
                "disciplines": disc_rows,
            })

    all_disc_rows = [d for f in faculties_catalog for d in f["disciplines"]]
    uni_groups_catalog = []
    for g_id, g_code, g_title, g_sub, g_deg in UNI_GROUPS:
        g_discs = [d for d in all_disc_rows if d["uni_group"] == g_id]
        uni_groups_catalog.append({
            "id": g_id,
            "code": g_code,
            "title": g_title,
            "subtitle": g_sub,
            "degree_level": g_deg,
            "image": f"faculties/{g_id}.jpg",
            "dept_count": len(g_discs),
            "flagship_count": sum(1 for d in g_discs if d["flagship"]),
            "module_count": sum(d["modules"] for d in g_discs),
            "monograph_count": sum(d["monographs"] for d in g_discs),
        })

    lisans_count = sum(1 for d in all_disc_rows if d["degree_level"] == "lisans")
    onlisans_count = sum(1 for d in all_disc_rows if d["degree_level"] == "onlisans")
    extra_disc_count = sum(1 for d in all_disc_rows if d["degree_level"] == "extra")

    tiers_catalog = []
    for code in sorted(TIER_NAMES.keys()):
        label = TIER_NAMES[code]
        guide = TIER_STUDY_GUIDE.get(code, ("", ""))
        g_summary = guide[0] if isinstance(guide, (tuple, list)) and len(guide) > 0 else ""
        g_outcome = guide[1] if isinstance(guide, (tuple, list)) and len(guide) > 1 else ""
        tiers_catalog.append({
            "code": code,
            "label": label,
            "summary": g_summary,
            "outcome": g_outcome,
            "module_count": sum(1 for cm in course_modules if cm["tier"] == code),
        })

    stats = {
        "pillars": len(pillars_catalog),
        "containers": len(faculties_catalog),
        "faculties": len(faculties_catalog),
        "disciplines": len(disciplines),
        "uni_disciplines": lisans_count + onlisans_count,
        "lisans": lisans_count,
        "onlisans": onlisans_count,
        "extra_disciplines": extra_disc_count,
        "modules": sum(d["tier_count"] for d in disciplines),
        "flagships": sum(1 for d in disciplines if d["is_full_tier"]),
        "course_modules": len(course_modules),
        "monographs": len(monographs),
        "tracks": len(tracks_catalog),
        "labs": len(labs_catalog),
        "extra_docs": len(extras_catalog),
        "mental_models": len(mental_models_catalog),
        "archive_files": len(archive_files),
        "tier_pages": len(tier_readme_map),
        "code_files": len(code_files_list),
        "total_pages": len(pages),
        **corpus_stats,
    }

    catalog = {
        "stats": stats,
        "uni_groups": uni_groups_catalog,
        "pillars": pillars_catalog,
        "faculties": faculties_catalog,
        "tiers": tiers_catalog,
        "modules": modules_catalog,
        "monographs": monographs_catalog,
        "tracks": tracks_catalog,
        "labs": labs_catalog,
        "extra_docs": extras_catalog,
        "mental_models": mental_models_catalog,
        "core_guides": core_guides_catalog,
    }

    catalog_path = os.path.join(DATA_DIR, "catalog.json")
    _write_text_if_changed(catalog_path, json.dumps(catalog, ensure_ascii=False, separators=(",", ":")))

    print(
        f"[OK] ULUĞ Web App verisi senkronize edildi: {len(pages)} sayfa "
        f"(yazılan={written_pages}, silinen={removed_pages}, "
        f"{stats['pillars']} Alan, {stats['faculties']} Fakülte, "
        f"{stats['disciplines']} Bölüm, {stats['course_modules']} Modül, {stats['monographs']} Monograf)"
    )
    return {
        "stats": stats,
        "pages": len(pages),
        "written": written_pages,
        "removed": removed_pages,
    }


if __name__ == "__main__":
    sync_web_app()
