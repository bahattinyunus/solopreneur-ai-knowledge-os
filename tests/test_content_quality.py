"""Structural checks and executable worked examples, not prose snapshots."""
import io
import re
import sys
import unittest
from contextlib import redirect_stdout
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from audit_content import audit_text, course_files


class TestContentAudit(unittest.TestCase):
    def test_heading_inside_code_is_not_a_second_title(self):
        result = audit_text('# Ders\n```python\n# Yorum\n```\n## Kaynaklar\nUygulama', 'a.md')
        self.assertEqual(result['errors'], [])
        self.assertEqual(result['code_blocks'], 1)

    def test_unclosed_fence_is_a_structural_error(self):
        self.assertIn('Kapanmamış kod bloğu', audit_text('# Ders\n```python\nx=1', 'a.md')['errors'])

    def test_longer_fence_can_contain_shorter_fence(self):
        result = audit_text('# Ders\n````text\n```\n# İçerik\n````\n## Kaynaklar\nUygulama', 'a.md')
        self.assertEqual(result['errors'], [])

    def test_missing_sources_are_advice_not_structural_failure(self):
        result = audit_text('# Ders\nBir açıklama.', 'a.md')
        self.assertEqual(result['errors'], [])
        self.assertIn('Kaynak bölümü ekleyin', result['hints'])

    def test_multiple_titles_and_placeholders_fail(self):
        result = audit_text('# A\n# B\nTODO', 'a.md')
        self.assertEqual(len(result['errors']), 2)

    def test_department_filter_never_includes_other_departments(self):
        files = course_files(ROOT, ['bilgisayar_muhendisligi'])
        self.assertGreaterEqual(len(files), 6)
        self.assertTrue(all(p.parent.parent.name == 'bilgisayar_muhendisligi' for p in files))


class TestWorkedExamples(unittest.TestCase):
    def run_example(self, dept, tier, expected):
        lesson = next((ROOT / 'meta_muhendislik' / dept).glob(f'{tier}_*/ders_*.md'))
        blocks = re.findall(r'```python\n(.*?)```', lesson.read_text(encoding='utf8'), re.S)
        self.assertTrue(blocks)
        output = io.StringIO()
        with redirect_stdout(output):
            exec(compile(blocks[-1], str(lesson), 'exec'), {})
        self.assertEqual(output.getvalue().strip(), expected)

    def test_amdahl(self):
        self.run_example('bilgisayar_muhendisligi', '01', 'Yeni süre: 40.0 s | Hızlanma: 2.5')

    def test_cache(self):
        self.run_example('bilgisayar_muhendisligi', '02', 'AMAT: 5.0 ns | Yeni: 2.6 ns | Kazanç: 1.92')

    def test_rc(self):
        self.run_example('elektrik_elektronik_muhendisligi', '01', 'Tau: 0.100 s | V(tau): 3.161 V')

    def test_power(self):
        self.run_example('elektrik_elektronik_muhendisligi', '02', 'S: 1150 VA | P: 920 W | Q: 690 var')

    def test_little(self):
        self.run_example('endustri_muhendisligi', '01', 'Ortalama WIP: 6.0 iş')

    def test_queue(self):
        self.run_example('endustri_muhendisligi', '02', 'EOQ: 707.1 | Rho: 0.8 | L: 4.0 | W: 0.5 saat')

    def test_production(self):
        self.run_example('endustri_muhendisligi', '03', 'A: 20 | B: 10 | Katkı: 1100')