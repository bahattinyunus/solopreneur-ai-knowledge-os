import json
import os
import sys
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT_DIR, 'scripts'))

from common_metadata import CANONICAL_CONTAINERS, CONTAINER_META, KIND_LABELS  # noqa: E402
from generate_department_index import collect_departments  # noqa: E402


class TestDepartmentStructure(unittest.TestCase):
    def test_every_unit_has_a_known_kind(self):
        for container in CANONICAL_CONTAINERS:
            self.assertIn(CONTAINER_META[container]['kind'], KIND_LABELS, container)

    def test_only_listed_units_hold_departments(self):
        """A top-level folder with 00-06 tiers inside must be a listed faculty or unit."""
        strays = []
        for entry in sorted(os.listdir(ROOT_DIR)):
            path = os.path.join(ROOT_DIR, entry)
            if entry.startswith('.') or not os.path.isdir(path) or entry in CANONICAL_CONTAINERS:
                continue
            for dept in os.listdir(path):
                if os.path.isdir(os.path.join(path, dept, '00_Akademik_Hazirlik_ve_Dil')):
                    strays.append(f'{entry}/{dept}')
        self.assertEqual(strays, [])

    def test_department_index_lists_every_department_once(self):
        rows = collect_departments()
        keys = [f"{r['container']}/{r['slug']}" for r in rows]
        self.assertEqual(len(keys), len(set(keys)))
        with open(os.path.join(ROOT_DIR, 'BOLUMLER.md'), encoding='utf-8') as fh:
            index = fh.read()
        missing = [k for k in keys if f']({k}/)' not in index]
        self.assertEqual(missing, [], 'BOLUMLER.md is stale; run manage_repo.py --build-departments')

    def test_old_paths_lead_to_existing_departments(self):
        with open(os.path.join(ROOT_DIR, 'assets', 'legacy_paths.json'), encoding='utf-8') as fh:
            legacy = json.load(fh)
        broken = [old for old, new in legacy['departments'].items() if not os.path.isdir(os.path.join(ROOT_DIR, new))]
        self.assertEqual(broken, [])
        for old, new in legacy['containers'].items():
            self.assertIn(new, CANONICAL_CONTAINERS, old)
            self.assertFalse(os.path.isdir(os.path.join(ROOT_DIR, old)), f'old folder still present: {old}')


if __name__ == '__main__':
    unittest.main()
