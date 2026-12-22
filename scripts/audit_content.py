#!/usr/bin/env python3
"""Read-only course quality report; no dependencies and no generated-file writes."""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def audit_text(text: str, path: str) -> dict:
    """Check document structure outside code; editorial hints are not hard failures."""
    visible = []
    fence = None
    blocks = 0
    for line in text.splitlines():
        marker = re.match(r'^\s{0,3}(`{3,}|~{3,})(.*)$', line)
        if marker:
            token, suffix = marker.groups()
            if fence is None:
                fence = token
                blocks += 1
                continue
            if token[0] == fence[0] and len(token) >= len(fence) and not suffix.strip():
                fence = None
                continue
        if fence is None:
            visible.append(line)
    body = '\n'.join(visible)
    headings = re.findall(r'^#\s+\S.*$', body, re.M)
    errors = []
    hints = []
    if fence:
        errors.append('Kapanmamış kod bloğu')
    if len(headings) != 1:
        errors.append(f'Tek ana başlık bekleniyor; bulunan: {len(headings)}')
    if re.search(r'DERS_SABLONU|\bTODO\b|\bFIXME\b', body):
        errors.append('Tamamlanmamış şablon işareti')
    if not re.search(r'kaynak|bibliyograf|ders kitap', body, re.I):
        hints.append('Kaynak bölümü ekleyin')
    if not re.search(r'çözümlü|problem|uygulama|atölye|laboratuvar', body, re.I):
        hints.append('Alana özgü uygulama ekleyin')
    return {'path': path, 'words': len(body.split()), 'code_blocks': blocks,
            'sections': len(re.findall(r'^##\s+', body, re.M)), 'errors': errors, 'hints': hints}


def course_files(root: Path, departments: list[str]) -> list[Path]:
    """Only canonical 00–06 course modules, never datasets, READMEs, or monographs."""
    from common_metadata import CANONICAL_CONTAINERS
    files = []
    for faculty in CANONICAL_CONTAINERS:
        base = root / faculty
        if not base.is_dir():
            continue
        for dept in sorted(base.iterdir()):
            if not dept.is_dir() or (departments and dept.name not in departments):
                continue
            for tier in sorted(dept.iterdir()):
                if tier.is_dir() and re.match(r'^0[0-6]_', tier.name):
                    files.extend(sorted(tier.glob('ders_*.md')))
    return files


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description='Ders kalite denetimi (salt okunur).')
    parser.add_argument('--department', action='append', default=[], help='Bölüm klasörü adı; tekrarlanabilir')
    parser.add_argument('--json', action='store_true', help='Makinece okunabilir rapor')
    parser.add_argument('--strict', action='store_true', help='Yapısal hatada başarısız çıkış; öneriler engellemez')
    args = parser.parse_args(argv)
    files = course_files(ROOT, args.department)
    reports = [audit_text(p.read_text(encoding='utf8'), p.relative_to(ROOT).as_posix()) for p in files]
    errors = sum(len(r['errors']) for r in reports)
    hints = sum(len(r['hints']) for r in reports)
    result = {'files': len(files), 'errors': errors, 'hints': hints, 'reports': reports}
    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(f"Dersler: {len(files)} | Yapısal hatalar: {errors} | Editoryal öneriler: {hints}")
        for r in reports:
            for issue in r['errors']:
                print(f"HATA {r['path']}: {issue}")
    if not files:
        return 2
    return 1 if args.strict and errors else 0


if __name__ == '__main__':
    raise SystemExit(main())