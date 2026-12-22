#!/usr/bin/env python3
"""Checks that relative links and images in the repository's Markdown files point at real files.

    python scripts/check_links.py            # report broken links, always exit 0
    python scripts/check_links.py --strict   # exit 1 when a broken link exists
    python scripts/check_links.py --json     # machine-readable report

Only local targets are checked; web addresses, e-mail links and in-page anchors are skipped.
Links inside fenced code blocks and inline code are ignored, since they are examples.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from urllib.parse import unquote

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from common_metadata import ROOT_DIR  # noqa: E402

# templates/ holds placeholder links that only make sense once a lesson is copied into a department.
SKIP_DIRS = {".git", "node_modules", "dist", ".output", ".tanstack", "__pycache__", "datasets", "templates"}
LINK_RE = re.compile(r"!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+\"[^\"]*\")?\s*\)")
FENCE_RE = re.compile(r"^\s*(```+|~~~+)")
INLINE_CODE_RE = re.compile(r"`[^`\n]*`")
# Web addresses, protocol-relative links, anchors, and LaTeX such as [f](\\mathbf{r}) that only looks like a link.
EXTERNAL_RE = re.compile(r"^(?:[a-zA-Z][a-zA-Z0-9+.-]*:|//|#|\\)")


def extract_local_links(text: str) -> list[tuple[int, str]]:
    """Returns (line number, target) for every relative link or image outside code."""
    links: list[tuple[int, str]] = []
    fence: str | None = None
    for number, line in enumerate(text.splitlines(), start=1):
        mark = FENCE_RE.match(line)
        if mark:
            token = mark.group(1)[:3]
            if fence is None:
                fence = token
            elif token == fence:
                fence = None
            continue
        if fence is not None:
            continue
        for match in LINK_RE.finditer(INLINE_CODE_RE.sub("", line)):
            target = match.group(1)
            if not EXTERNAL_RE.match(target):
                links.append((number, target))
    return links


def resolve_target(md_path: str, target: str, root: str) -> str:
    """The file or folder a link target names, as an absolute path."""
    path = unquote(target.split("#", 1)[0].split("?", 1)[0])
    if path.startswith("/"):
        return os.path.normpath(os.path.join(root, path.lstrip("/")))
    return os.path.normpath(os.path.join(os.path.dirname(md_path), path))


def find_broken_links(root: str = ROOT_DIR) -> tuple[int, int, list[dict]]:
    """Scans the repository; returns (files scanned, links checked, broken links)."""
    files = 0
    checked = 0
    broken: list[dict] = []
    for current, dirs, names in os.walk(root):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS)
        for name in sorted(names):
            if not name.lower().endswith(".md"):
                continue
            md_path = os.path.join(current, name)
            files += 1
            try:
                with open(md_path, encoding="utf-8") as handle:
                    text = handle.read()
            except (OSError, UnicodeDecodeError) as exc:
                broken.append({"file": os.path.relpath(md_path, root), "line": 0, "target": f"<unreadable: {exc}>"})
                continue
            for line, target in extract_local_links(text):
                if not target.split("#", 1)[0]:
                    continue
                checked += 1
                if not os.path.exists(resolve_target(md_path, target, root)):
                    broken.append({"file": os.path.relpath(md_path, root).replace(os.sep, "/"), "line": line, "target": target})
    return files, checked, broken


def main() -> int:
    parser = argparse.ArgumentParser(description="Check relative Markdown links in the repository.")
    parser.add_argument("--strict", action="store_true", help="exit with status 1 when a broken link is found")
    parser.add_argument("--json", action="store_true", help="print the report as JSON")
    parser.add_argument("--limit", type=int, default=50, help="broken links to list in the text report")
    args = parser.parse_args()

    files, checked, broken = find_broken_links()
    if args.json:
        print(json.dumps({"files": files, "links": checked, "broken": broken}, ensure_ascii=False, indent=2))
    else:
        print(f"Markdown files scanned : {files}")
        print(f"Relative links checked : {checked}")
        print(f"Broken links           : {len(broken)}")
        for item in broken[: args.limit]:
            print(f"  {item['file']}:{item['line']} -> {item['target']}")
        if len(broken) > args.limit:
            print(f"  ... and {len(broken) - args.limit} more (use --json for the full list)")
    return 1 if args.strict and broken else 0


if __name__ == "__main__":
    sys.exit(main())
