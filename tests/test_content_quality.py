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


class TestDepartmentLabs(unittest.TestCase):
    """Worked calculation labs outside engineering; each is selected by its stable marker."""

    LABS = [
        ('hukuk_fakultesi/hukuk', '01', 'yasal-faiz', 'Faiz: 20219.18 TL | Toplam: 120219.18 TL'),
        ('hukuk_fakultesi/hukuk', '02', 'zamanasimi', 'Öğrenmeden: 2026-09-20 | Fiilden: 2025-05-10 | Son gün: 2025-05-10'),
        ('hukuk_fakultesi/hukuk', '03', 'kusur-paylasimi', 'Tazminat: 300000 TL | A: 180000 | B: 120000 | A tamamını öderse rücu: 120000 TL'),
        ('iktisadi_ve_idari_bilimler_fakultesi/iktisat', '01', 'arz-talep-vergi', 'Denge: P=30, Q=60 | Esneklik: -1.00 | Vergili: P=33, Q=54 | Tüketici yükü: 3 | Üretici yükü: 2'),
        ('iktisadi_ve_idari_bilimler_fakultesi/iktisat', '02', 'carpan', 'Açık ekonomi çarpanı: 1.667 | Gelir artışı: 166.7 | Vergisiz kapalı ekonomi çarpanı: 5.0'),
        ('iktisadi_ve_idari_bilimler_fakultesi/iktisat', '03', 'gini', 'Gini: 0.400 | En üst hanenin payı: %50'),
        ('iktisadi_ve_idari_bilimler_fakultesi/isletme', '01', 'basabas', 'Başabaş: 8000 adet (640000 TL) | Kâr: 60000 TL | Güvenlik marjı: %20'),
        ('iktisadi_ve_idari_bilimler_fakultesi/isletme', '02', 'npv-irr', 'NBD: -28164 TL | İVO: %17.2 | Geri ödeme: 2.85 yıl'),
        ('iktisadi_ve_idari_bilimler_fakultesi/isletme', '03', 'birim-ekonomisi', 'Ömür: 25 ay | LTV: 3500 TL | LTV/CAC: 3.5 | CAC geri ödeme: 7.1 ay'),
        ('edebiyat_fakultesi/psikoloji', '01', 'z-puani', 'Ortalama: 13.50 | SS: 2.88 | z: 1.56 | Yüzdelik: 94.1'),
        ('edebiyat_fakultesi/psikoloji', '02', 'cohen-d', 'Fark: 3.00 | Ortak SS: 1.41 | Cohen d: 2.12'),
        ('edebiyat_fakultesi/psikoloji', '03', 'cronbach-alfa', 'Madde varyansları toplamı: 7.27 | Toplam varyans: 25.87 | Alfa: 0.959'),
        ('tip_ve_saglik_bilimleri/hemsirelik', '01', 'sivi-dengesi', 'BKİ: 28.4 kg/m² | Aldığı: 2300 mL | Çıkardığı: 1850 mL | Denge: +450 mL'),
        ('tip_ve_saglik_bilimleri/hemsirelik', '02', 'damla-hizi', 'Damla hızı: 42 damla/dk | Pompa: 125 mL/sa | Verilecek hacim: 10 mL'),
        ('tip_ve_saglik_bilimleri/hemsirelik', '03', 'tarama-testi', 'PÖD: %33.3 | NÖD: %98.6 | 1000 hastada yanlış alarm: 180'),
        ('mimarlik_fakultesi/mimarlik', '01', 'merdiven', 'Rıht sayısı: 19 | Rıht: 15.79 cm | Basamak: 31.4 cm | Kol uzunluğu: 566 cm | Uygun: True'),
        ('mimarlik_fakultesi/mimarlik', '02', 'emsal', 'Taban alanı: 240 m² | Emsale esas alan: 960 m² | Kat sayısı: 4 | Açık alan: 560 m²'),
        ('mimarlik_fakultesi/mimarlik', '03', 'net-sifir', 'Tüketim: 10800 kWh | Üretim: 15360 kWh | Denge: +4560 kWh | Karşılama: %142'),
        ('fen_fakultesi/matematik', '01', 'genisletilmis-oklid', 'ebob: 2 | 240·(-9) + 46·(47) = 2 | 17⁻¹ mod 3120: 2753'),
        ('fen_fakultesi/matematik', '02', 'newton-raphson', 'x4: 1.4142135624 | Hatalar: 8.6e-02, 2.5e-03, 2.1e-06 | e3/e2²: 0.353'),
        ('fen_fakultesi/matematik', '03', 'kuvvet-yinelemesi', 'Yaklaşık: 3.618034 | Kesin: 3.618034 | Özvektör: (0.5257, 0.8507)'),
        ('egitim_fakultesi/ilkogretim_matematik_ogretmenligi', '01', 'madde-analizi', 'Güçlük (p): 0.56 | Ayırt edicilik (D): 0.52'),
        ('egitim_fakultesi/ilkogretim_matematik_ogretmenligi', '02', 'kr20', 'Σpq: 0.972 | Toplam varyans: 2.917 | KR-20: 0.833'),
        ('egitim_fakultesi/ilkogretim_matematik_ogretmenligi', '03', 'normallestirilmis-kazanc', 'A: artış 30, g = 0.50 | B: artış 20, g = 0.50'),
        ('tip_ve_saglik_bilimleri/beslenme_ve_diyetetik', '01', 'enerji-gereksinimi', 'DMH: 1780 kcal/gün | Toplam gereksinim: 2759 kcal/gün'),
        ('tip_ve_saglik_bilimleri/beslenme_ve_diyetetik', '02', 'makro-dagilim', 'karbonhidrat: 250 g | protein: 100 g | yağ: 67 g | Protein: 1.43 g/kg'),
        ('turizm_fakultesi/gastronomi_ve_mutfak_sanatlari', '01', 'verim-yuzdesi', 'Verim: %42 | Kullanılabilir kg maliyeti: 952.38 TL | Porsiyon: 142.86 TL | Porsiyon sayısı: 14'),
        ('turizm_fakultesi/gastronomi_ve_mutfak_sanatlari', '02', 'yiyecek-maliyeti', 'Menü fiyatı: 400 TL | Brüt katkı: 280 TL | Zamdan sonra oran: %33'),
        ('spor_bilimleri_fakultesi/antrenorluk_egitimi', '01', 'karvonen', 'Maksimal (kestirim): 195 | Yedek: 135 | Hedef aralık: 141–154 atım/dk'),
        ('spor_bilimleri_fakultesi/antrenorluk_egitimi', '02', 'bir-tekrar-maksimum', '1RM (kestirim): 116.7 kg | %80: 93.3 kg | Hacim yükü: 2240 kg'),
        ('ziraat_fakultesi/ziraat_muhendisligi', '01', 'tohumluk', 'Kullanım değeri: %88.2 | Tohumluk: 20.4 kg/da | 50 da için: 1020 kg'),
        ('ziraat_fakultesi/ziraat_muhendisligi', '02', 'gubre-dozu', 'Üre: 26.1 kg/da | Toplam: 1304 kg | Ekimle: 435 kg | Üst gübre: 870 kg'),
        ('iletisim_fakultesi/gazetecilik', '01', 'hata-payi', "Hata payı: ±3.1 puan | A için aralık: %48.9–%55.1 | Aralık %50'yi kapsıyor: True"),
        ('iletisim_fakultesi/gazetecilik', '02', 'oran-degisim', 'Artış: 2 puan (%25) | A: 25 / 100 bin | B: 40 / 100 bin'),
        ('meslek_yuksekokullari/muhasebe_ve_vergi_uygulamalari', '01', 'kdv-ayirma', 'Matrah: 1000.00 TL | Hesaplanan KDV: 200.00 TL | Ödenecek KDV: 50.00 TL'),
        ('meslek_yuksekokullari/muhasebe_ve_vergi_uygulamalari', '02', 'amortisman', 'Normal: 24000 TL/yıl | Azalan 1. yıl: 48000 TL | Azalan 2. yıl: 28800 TL | 2 yıl sonu fark: 28800 TL'),
        ('tip_ve_saglik_bilimleri/eczacilik', '01', 'seyreltme', 'Stok: 50 mL | Çözücü: 200 mL | Etken madde: 5.0 g | Seyreltme: 1:5'),
        ('tip_ve_saglik_bilimleri/eczacilik', '02', 'yari-omur', 'k: 0.10 1/saat | Yarı ömür: 6.9 saat | Kararlı durum: yaklaşık 35 saat | 12 saatte kalan: %30'),
        ('tip_ve_saglik_bilimleri/fizyoterapi_ve_rehabilitasyon', '01', 'eklem-torku', 'Kuvvet: 49.1 N | Yatayda tork: 14.7 Nm | 60° yukarıda: 7.4 Nm'),
        ('tip_ve_saglik_bilimleri/fizyoterapi_ve_rehabilitasyon', '02', 'olcum-hatasi', 'Değişim: 10° | MDC95: 8.3° | Ölçüm hatasının ötesinde: True'),
        ('ziraat_fakultesi/zootekni', '01', 'yemden-yararlanma', 'Yemden yararlanma oranı: 1.68 | 1 kg canlı ağırlığın yem maliyeti: 23.58 TL'),
        ('ziraat_fakultesi/zootekni', '02', 'pearson-karesi', 'Mısır: %74.3 (743 kg) | Soya küspesi: %25.7 (257 kg)'),
        ('iletisim_fakultesi/halkla_iliskiler_ve_reklamcilik', '01', 'erisim-frekans', 'GRP: 120 | CPM: 40 TL | GRP başına maliyet: 500 TL'),
        ('iletisim_fakultesi/halkla_iliskiler_ve_reklamcilik', '02', 'donusum-hunisi', 'Tıklama: 3000 | Satış: 120 | Tıklama başına: 8 TL | Satış başına: 200 TL | ROAS: 2.5'),
        ('turizm_fakultesi/konaklama_isletmeciligi', '01', 'revpar', 'Doluluk: %75 | ADR: 3000 TL | RevPAR: 2250 TL | Sağlama: 2250 TL'),
        ('turizm_fakultesi/konaklama_isletmeciligi', '02', 'basabas-doluluk', 'Kapasite: 3600 oda-gece | Başabaş: 1440 oda-gece | Başabaş doluluk: %40'),
        ('spor_bilimleri_fakultesi/spor_yoneticiligi', '01', 'etkinlik-basabas', 'Başabaş: 2500 seyirci | Gereken doluluk: %62.5 | Tam dolulukta kâr: 300000 TL'),
        ('spor_bilimleri_fakultesi/spor_yoneticiligi', '02', 'fikstur', 'Maç: 306 | Hafta: 34 | Haftalık maç: 9 | En yüksek puan: 102'),
        ('ziraat_fakultesi/bahce_bitkileri', '01', 'dikim-sikligi', 'Kare: 40 ağaç/da | Üçgen: 46.2 ağaç/da | Fark: %15.5'),
        ('ziraat_fakultesi/bahce_bitkileri', '02', 'damla-sulama', 'ETc: 5.4 mm/gün | Ağaç başına: 43.2 L/gün | Sulama süresi: 2.7 saat'),
        ('meslek_yuksekokullari/ascilik', '01', 'recete-olcekleme', 'Katsayı: 3.5 | sebze (kg): 4.2 | su (L): 8.75 | tuz (g): 105'),
        ('meslek_yuksekokullari/ascilik', '02', 'firinci-yuzdesi', 'Hamur: 3000 g | Un: 1786 g | Su: 1161 g | Tuz: 36 g | Maya: 18 g'),
        ('ziraat_fakultesi/tarla_bitkileri', '01', 'hasat-indeksi', 'Hasat indeksi: 0.375 | Sap-saman: 750 kg/da | Tane/saman oranı: 0.60'),
        ('ziraat_fakultesi/tarla_bitkileri', '02', 'verim-bilesenleri', 'Tane sayısı: 15000 adet/m² | Verim: 600 g/m² = 600 kg/da'),
        ('ziraat_fakultesi/toprak_bilimi_ve_bitki_besleme', '01', 'hacim-agirligi', 'Hacim ağırlığı: 1.30 g/cm³ | Toplam gözeneklilik: %50.9'),
        ('ziraat_fakultesi/toprak_bilimi_ve_bitki_besleme', '02', 'ppm-kg-da', 'Toprak kütlesi: 260000 kg/da | Alınabilir fosfor: 2.6 kg/da'),
        ('turizm_fakultesi/yiyecek_icecek_isletmeciligi', '01', 'masa-devir', 'Devir hızı: 2.5 | Ortalama hesap: 600 TL | Koltuk başına gelir: 1500 TL'),
        ('turizm_fakultesi/yiyecek_icecek_isletmeciligi', '02', 'ana-maliyet', 'Ana maliyet: 63000 TL | Oran: %63 | Kalan: 37000 TL'),
        ('turizm_fakultesi/turizm_isletmeciligi', '01', 'tur-basabas', 'Başabaş: 25 kişi | Tam kapasitede kâr: 32000 TL | 20 kişide sonuç: -8000 TL'),
        ('turizm_fakultesi/turizm_isletmeciligi', '02', 'talep-esnekligi', 'Esneklik: -1.34 | Gelir: 2000000 TL → 1936000 TL | Değişim: -64000 TL'),
        ('spor_bilimleri_fakultesi/beden_egitimi_ve_spor_bilimleri', '01', 'met', 'Enerji harcaması: 280 kcal | Haftalık: 720 MET-dk'),
        ('spor_bilimleri_fakultesi/beden_egitimi_ve_spor_bilimleri', '02', 'cooper', 'Ortalama hız: 12.0 km/sa | VO2maks (kestirim): 42.4 mL/kg/dk'),
        ('iletisim_fakultesi/yeni_medya_ve_iletisim', '01', 'etkilesim-orani', 'Etkileşim: 600 | Takipçiye göre: %5.0 | Erişime göre: %7.5'),
        ('iletisim_fakultesi/yeni_medya_ve_iletisim', '02', 'ab-testi', 'A: %4.0 | B: %5.0 | z: 2.41 | p: 0.016'),
        ('egitim_fakultesi/rehberlik_ve_psikolojik_danismanlik', '01', 't-puani', 'z: 1.00 | T: 60 | Yüzdelik: 84.1'),
        ('egitim_fakultesi/rehberlik_ve_psikolojik_danismanlik', '02', 'guvenilir-degisim', 'SEM: 2.71 | S_fark: 3.83 | RCI: -2.09 | Güvenilir değişim: True'),
        ('egitim_fakultesi/fen_bilgisi_ogretmenligi', '01', 'sarkac', 'T: 2.002 ± 0.009 s | g: 9.85 m/s² | Kabul edilen değerden sapma: %0.4'),
        ('egitim_fakultesi/fen_bilgisi_ogretmenligi', '02', 'en-kucuk-kareler', 'Yay sabiti: 49.1 N/m | En büyük sapma: 0.052 N'),
        ('fen_fakultesi/istatistik', '01', 'bayes-tarama', 'Doğru pozitif: 190 | Yanlış pozitif: 980 | P(kusur|pozitif): %16.24'),
        ('fen_fakultesi/istatistik', '02', 'wilson-araligi', 'Oran: %60.0 | Wilson %95: %50.2–%69.1'),
        ('fen_fakultesi/fizik', '01', 'esnek-carpisma', 'v1: 1.0 m/s | v2: 4.0 m/s | Momentum: 6.0 kg·m/s | Enerji: 9.0 J'),
        ('fen_fakultesi/fizik', '02', 'foton-esik', 'Foton: 3.100 eV | Kmaks: 0.900 eV | Durdurma: 0.900 V | Eşik: 563.6 nm'),
        ('fen_fakultesi/kimya', '01', 'sinirlayici-reaktif', 'NH3: 2.0 mol | Teorik kütle: 34.062 g | Kalan N2: 1.0 mol | Kalan H2: 0.0 mol'),
        ('fen_fakultesi/kimya', '02', 'birinci-derece-kinetik', 'k: 0.01155 1/s | Yarı ömür: 60.0 s | A(180 s): 0.0125 mol/L'),
        ('fen_fakultesi/astronomi_ve_uzay_bilimleri', '01', 'paralaks-uzaklik', 'Uzaklık: 20.0 ± 0.4 pc | Işık yılı: 65.23 | Göreli hata: %2.0'),
        ('fen_fakultesi/astronomi_ve_uzay_bilimleri', '02', 'kepler-yorunge', 'Yarı büyük eksen: 1.474 AU | Dairesel hız: 21.95 km/s | Sağlama P²: 4.00 yıl²'),
    ]

    def test_every_lab_prints_the_documented_output(self):
        for dept, tier, marker, expected in self.LABS:
            with self.subTest(marker=marker):
                lesson = next((ROOT / dept).glob(f'{tier}_*/ders_*.md'))
                text = lesson.read_text(encoding='utf8')
                blocks = [b for b in re.findall(r'```python\n(.*?)```', text, re.S) if f'UAOS-ornek: {marker}' in b]
                self.assertEqual(len(blocks), 1)
                output = io.StringIO()
                with redirect_stdout(output):
                    exec(compile(blocks[0], str(lesson), 'exec'), {})
                self.assertEqual(output.getvalue().strip(), expected)
                self.assertIn(f'**Beklenen çıktı:** `{expected}`', text)

