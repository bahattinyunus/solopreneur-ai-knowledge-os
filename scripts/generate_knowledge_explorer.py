#!/usr/bin/env python3
"""
UAOS v5.5 — Web Portal Synchronization & Docs Entry Entrypoint.

Produces only the lightweight fallback entry for the web/ site
and writes a lightweight Semerkant Observatory fallback entrypoint under `docs/index.html`.
"""

import os
import shutil
import sys

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
if hasattr(sys.stderr, "reconfigure"):
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")

SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from common_metadata import ROOT_DIR, discover_all_monographs
from search_curriculum import load_index
PAGES_URL = "https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/"
REPO_URL = "https://github.com/bahattinyunus/solopreneur-ai-knowledge-os"

DOCS_DIR = os.path.join(ROOT_DIR, "docs")
OUTPUT_PATH = os.path.join(DOCS_DIR, "index.html")


def _cleanup_legacy_mashup() -> None:
    """Remove obsolete hand-rolled web assets under docs/ while preserving .nojekyll."""
    for rel_file in ("styles.css", "app.js"):
        p = os.path.join(DOCS_DIR, rel_file)
        if os.path.isfile(p):
            os.remove(p)
    for rel_dir in ("assets", "modules", "styles"):
        d = os.path.join(DOCS_DIR, rel_dir)
        if os.path.isdir(d):
            shutil.rmtree(d)


def _write_if_changed(path: str, content: str) -> None:
    """Write UTF-8 LF text deterministically only when missing or differing."""
    existing = None
    if os.path.isfile(path):
        with open(path, "r", encoding="utf-8", errors="replace") as fh:
            existing = fh.read()
    if existing != content:
        with open(path, "w", encoding="utf-8", newline="\n") as fh:
            fh.write(content)


def _build_fallback_index_html(stats: dict) -> str:
    """Render a minimal, clean Semerkant Observatory fallback entry page pointing to the Quartz 4 portal."""
    return f"""<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ULUĞ · UAOS v5.5 — Açık Bilim Gözlemevi</title>
  <meta http-equiv="refresh" content="0; url={PAGES_URL}" />
  <link rel="canonical" href="{PAGES_URL}" />
  <style>
    :root {{ color-scheme: dark; }}
    body {{
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: radial-gradient(circle at 20% 20%, rgba(226, 183, 91, 0.12), transparent 55%), #070A11;
      color: #F7F5EF;
      font-family: system-ui, -apple-system, Segoe UI, sans-serif;
      padding: 2rem;
    }}
    main {{
      max-width: 620px;
      background: #0D121F;
      border: 1px solid #1D2434;
      border-radius: 16px;
      padding: 2.2rem;
      line-height: 1.65;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
    }}
    .badge {{
      display: inline-block;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.74rem;
      font-weight: 700;
      color: #E2B75B;
      background: rgba(226, 183, 91, 0.12);
      border: 1px solid rgba(226, 183, 91, 0.35);
      border-radius: 999px;
      padding: 0.2rem 0.65rem;
      margin-bottom: 0.75rem;
    }}
    h1 {{ margin: 0 0 0.65rem; font-size: 1.6rem; color: #F7F5EF; letter-spacing: -0.02em; }}
    p {{ color: #D5DAE6; }}
    .meta {{ color: #8A94A8; font-size: 0.9rem; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; }}
    .actions {{ display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 1.4rem; }}
    a {{
      display: inline-block;
      padding: 0.62rem 1.15rem;
      border-radius: 10px;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.9rem;
    }}
    a.primary {{ background: #E2B75B; color: #070A11; }}
    a.secondary {{ border: 1px solid #2A344B; color: #F7F5EF; }}
  </style>
</head>
<body>
  <main>
    <span class="badge">UAOS v5.5 · SEMERKANT RASATHANESİ</span>
    <h1>ULUĞ — Açık Bilim Gözlemevi</h1>
    <p>Bu portal modern <strong>Vite + React</strong> altyapısı ile <code>web/</code> altından yayınlanmaktadır.</p>
    <p class="meta">{stats['containers']} Fakülte · {stats['disciplines']} Disiplin · {stats['modules']} Kademe · {stats['course_modules']} Ders Modülü · {stats['monographs']} Araştırma Monografı</p>
    <div class="actions">
      <a class="primary" href="{PAGES_URL}">ULUĞ Portalına Git →</a>
      <a class="secondary" href="{REPO_URL}">GitHub Deposu</a>
    </div>
  </main>
</body>
</html>
"""


def generate_knowledge_explorer() -> str:
    """Sync Vite + React portal content and write deterministic docs/ fallback."""
    os.makedirs(DOCS_DIR, exist_ok=True)
    _cleanup_legacy_mashup()
    index = load_index()
    stats = {"containers": len({x["container"] for x in index}), "disciplines": len(index), "modules": sum(len(x["tiers"]) for x in index), "course_modules": sum(x["course_module_count"] for x in index), "monographs": len(discover_all_monographs())}

    nojekyll_path = os.path.join(DOCS_DIR, ".nojekyll")
    if not os.path.isfile(nojekyll_path):
        _write_if_changed(nojekyll_path, "")

    _write_if_changed(OUTPUT_PATH, _build_fallback_index_html(stats))
    return OUTPUT_PATH


if __name__ == "__main__":
    generate_knowledge_explorer()
