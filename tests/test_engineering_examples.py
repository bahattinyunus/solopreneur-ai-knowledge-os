"""Keep the executable engineering examples and their teaching results in sync."""
import io
import re
import unittest
from pathlib import Path
from contextlib import redirect_stdout

ROOT = Path(__file__).resolve().parents[1]

class TestEngineeringExamples(unittest.TestCase):
    def run_example(self, dept, tier, expected, marker=None):
        folder = next((ROOT / 'muhendislik_fakultesi' / dept).glob(tier + '_*'))
        lesson = next(folder.glob('ders_*.md'))
        blocks = re.findall(r'```python\n(.*?)```', lesson.read_text(encoding='utf8'), re.S)
        if marker is not None:
            blocks = [block for block in blocks if marker in block]
        self.assertTrue(blocks, 'The worked lesson must include the selected runnable Python example.')
        output = io.StringIO()
        # Select the example by a stable code marker when later lessons append new snippets.
        with redirect_stdout(output):
            exec(compile(blocks[-1], str(lesson), 'exec'), {})
        self.assertIn(expected, output.getvalue())

    def test_concrete_bending_example(self):
        self.run_example('insaat_muhendisligi', '02', '86.8 1212 4', 'b, d, fck, fyk, Md')

    def test_motor_pi_example(self):
        self.run_example('mekatronik_muhendisligi', '02', '99.7', 'Kdc, tau, Ts')

    def test_reactor_volume_example(self):
        self.run_example('kimya_muhendisligi', '02', '0.8 2000 805')

    def test_arrhenius_example(self):
        self.run_example('kimya_muhendisligi', '04', '53.3')
