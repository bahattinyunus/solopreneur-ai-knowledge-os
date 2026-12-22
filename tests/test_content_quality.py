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
        lesson = next((ROOT / 'muhendislik_fakultesi' / dept).glob(f'{tier}_*/ders_*.md'))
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

    def test_cantilever_beam(self):
        self.run_example('makine_muhendisligi', '01', 'Gerilme: 30.0 MPa | Sehim: 2.5 mm')

    def test_pipe_loss(self):
        self.run_example('makine_muhendisligi', '02', 'Re: 254648 | Kayıp: 37.2 m | Güç: 4.9 kW')

    def test_gear_drive(self):
        self.run_example('makine_muhendisligi', '03', 'Çıkış: 500 dev/dk | Tork: 11.52 Nm | Güç: 603.2 W')

    def test_loop_invariant(self):
        self.run_example('yazilim_muhendisligi', '01', 'Toplam: 10 | Son koşul: True')

    def test_idempotent_transfer(self):
        self.run_example('yazilim_muhendisligi', '02', "Hesaplar: {'A': 70, 'B': 30} | Toplam: 100")

    def test_error_budget(self):
        self.run_example('yazilim_muhendisligi', '03', 'Bütçe: 43.2 dk | Kalan: 25.2 dk | Yakma: 100x')

    def test_gradient_descent(self):
        self.run_example('yapay_zeka_ve_veri_muhendisligi', '01', 'w: 2.9654 | Kayıp: 0.0012')

    def test_confusion_matrix(self):
        self.run_example('yapay_zeka_ve_veri_muhendisligi', '02', 'Doğruluk: 0.970 | Kesinlik: 0.800 | Duyarlılık: 0.667 | F1: 0.727')

    def test_rag_ranking(self):
        self.run_example('yapay_zeka_ve_veri_muhendisligi', '03', 'Recall@2: 0.667 | MRR@2: 0.333')

    def test_motor_settling(self):
        self.run_example('mekatronik_muhendisligi', '01', 'Hız: 222.2 rad/s | %95 süre: 0.222 s')

    def test_encoder_speed(self):
        self.run_example('mekatronik_muhendisligi', '02', 'Hız: 375.0 dev/dk | 39.27 rad/s')

    def test_kalman_updates(self):
        self.run_example('mekatronik_muhendisligi', '03', 'Kestirim: 0.994 | Kovaryans: 0.0219')

    def test_effective_stress(self):
        self.run_example('insaat_muhendisligi', '01', 'Toplam: 96.0 kPa | u: 29.4 kPa | Efektif: 66.6 kPa')

    def test_footing_pressure(self):
        self.run_example('insaat_muhendisligi', '02', 'q_min: 160.0 kPa | q_max: 240.0 kPa')

    def test_modal_combination(self):
        self.run_example('insaat_muhendisligi', '03', 'SRSS: 1262.9 kN | Cebirsel toplam: 1730.0 kN')

    def test_river_decay(self):
        self.run_example('cevre_muhendisligi', '01', 'Süre: 0.116 gün | Konsantrasyon: 97.7 mg/L')

    def test_activated_sludge(self):
        self.run_example('cevre_muhendisligi', '02', 'HRT: 4.8 saat | F/M: 0.50 1/gün')

    def test_water_reuse_lca(self):
        self.run_example('cevre_muhendisligi', '03', 'Brüt: 20.25 tCO2e/yıl | Net: 15.25 tCO2e/yıl')