#!/usr/bin/env python3
"""
ZEHRA - Tüm Bölümler A-Z Dizini (BOLUMLER.md)
Her fakülte, meslek yüksekokulu ve alan klasörünü tarar; üniversite bölümlerini ve henüz bölümü
olmayan alanları tek bir alfabetik listede toplar.
"""
import os
import sys

SCRIPTS_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from common_metadata import (
    CANONICAL_CONTAINERS,
    CONTAINER_META,
    KIND_LABELS,
    ROOT_DIR,
    format_dept_name,
    normalize_text,
)

OUTPUT = os.path.join(ROOT_DIR, 'BOLUMLER.md')
KIND_ORDER = ['fakulte', 'myo', 'alan', 'sertifika', 'ortak']
KIND_HEADINGS = {
    'fakulte': '🎓 Lisans Bölümleri',
    'myo': '📋 Ön Lisans Programları',
    'alan': '🔬 Henüz Bölümü Olmayan Alanlar',
    'sertifika': '🚀 Sertifika Programları',
    'ortak': '🧠 Ortak Dersler ve Yetkinlikler',
}


def _strip_emoji(title: str) -> str:
    return title.split(' ', 1)[1] if ' ' in title and not title[0].isalnum() else title


def collect_departments(root_dir: str = ROOT_DIR) -> list[dict]:
    """Return every department/field as {container, slug, name, kind, unit, modules}, sorted A-Z (Turkish-aware)."""
    rows: list[dict] = []
    for container in CANONICAL_CONTAINERS:
        c_path = os.path.join(root_dir, container)
        if not os.path.isdir(c_path):
            continue
        meta = CONTAINER_META[container]
        for slug in sorted(os.listdir(c_path)):
            d_path = os.path.join(c_path, slug)
            if not os.path.isdir(d_path) or slug.startswith('.'):
                continue
            modules = 0
            for tier in os.listdir(d_path):
                t_path = os.path.join(d_path, tier)
                if os.path.isdir(t_path) and tier[:2].isdigit():
                    modules += sum(
                        1 for f in os.listdir(t_path)
                        if f.endswith('.md') and f.lower() != 'readme.md' and not f.startswith('arastirma_')
                    )
            rows.append({
                'container': container,
                'slug': slug,
                'name': format_dept_name(slug),
                'kind': meta['kind'],
                'unit': _strip_emoji(meta['title']),
                'modules': modules,
            })
    rows.sort(key=lambda r: (normalize_text(r['name']), r['container']))
    return rows


def generate_department_index() -> None:
    rows = collect_departments()
    by_kind = {k: [r for r in rows if r['kind'] == k] for k in KIND_ORDER}
    out: list[str] = [
        '# 🎓 Tüm Bölümler: A\'dan Z\'ye Üniversite Bölümleri Dizini',
        '',
        '> Bu dosya `python scripts/manage_repo.py --build-departments` ile otomatik üretilir.',
        '',
        'Depo üniversite bölümleri etrafında düzenlenir: her klasör bir **fakültenin bölümü** ya da bir '
        '**meslek yüksekokulu programıdır**. Üniversitelerde henüz bölümü açılmamış konular ise doğrudan '
        '**alan adıyla** yer alır. Her birinde aynı 00–06 kademeli müfredat bulunur.',
        '',
        '| Tür | Sayı |',
        '| :--- | ---: |',
    ]
    for kind in KIND_ORDER:
        out.append(f'| [{KIND_HEADINGS[kind]}](#{kind}) | {len(by_kind[kind])} |')
    out += [f'| **Toplam** | **{len(rows)}** |', '']
    out += ['Fakültelere göre gruplanmış liste için: [SUMMARY.md](SUMMARY.md)', '']

    for kind in KIND_ORDER:
        items = by_kind[kind]
        if not items:
            continue
        out += [f'<a id="{kind}"></a>', '', f'## {KIND_HEADINGS[kind]} ({len(items)})', '']
        letters: list[str] = []
        for r in items:
            letter = normalize_text(r['name'])[0].upper()
            if letter not in letters:
                letters.append(letter)
        out += [' · '.join(f'[{letter}](#{kind}-{letter.lower()})' for letter in letters), '']
        current = ''
        for r in items:
            letter = normalize_text(r['name'])[0].upper()
            if letter != current:
                current = letter
                out += ['', f'<a id="{kind}-{letter.lower()}"></a>', '', f'### {letter}', '',
                        '| Bölüm / Alan | Fakülte / Birim | Ders |', '| :--- | :--- | ---: |']
            out.append(
                f"| [{r['name']}]({r['container']}/{r['slug']}/) | "
                f"[{r['unit']}]({r['container']}/) | {r['modules']} |"
            )
        out.append('')

    with open(OUTPUT, 'w', encoding='utf-8') as f:
        f.write('\n'.join(out).rstrip() + '\n')
    print(f'BOLUMLER.md generated: {len(rows)} departments and fields.')


if __name__ == '__main__':
    generate_department_index()
