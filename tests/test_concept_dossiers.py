"""Unit tests for the concept dossier tools (scripts/fetch_concept_dossiers.py, weave_concept_dossiers.py)."""

import os
import sys
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS_DIR = os.path.join(ROOT_DIR, "scripts")
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from fetch_concept_dossiers import clean_paragraphs, clean_related, clean_sections, deep_sections, page_ref
from weave_concept_dossiers import (
    PAGE, SUMMARY, concept_map, dept_page, first_sentence, glossary_page, label, prose, questions, sort_key,
    summary_block, weave_readme,
)

CONCEPT = {
    "title": "Kuantum dolanıklık", "en": "Quantum entanglement", "file": "quantum_entanglement.webp",
    "page": "https://tr.wikipedia.org/wiki/Kuantum_dolan%C4%B1kl%C4%B1k", "artist": "Ada", "license": "CC0",
    "source": "https://commons.wikimedia.org/wiki/File:X.png", "lang": "tr",
    "text": ["Kuantum dolanıklık, parçacıkların durumlarının birbirinden bağımsız tanımlanamadığı olgudur. Fiyatı 5$ değildir.", "İkinci paragraf."],
    "sections": ["Tarihçe", "Uygulamalar"], "related": [["Bell eşitsizliği", "https://tr.wikipedia.org/wiki/Bell_e%C5%9Fitsizli%C4%9Fi"]],
}
DEPT = {
    "name": "Fizik", "path": "fen_fakultesi/fizik",
    "tiers": [{"label": "Akademik Hazırlık ve Dil", "dir": "00_Akademik_Hazirlik_ve_Dil",
               "files": [{"filename": "ders_00_x.md", "title": "Hazırlık"}]}],
}


class TestHarvest(unittest.TestCase):
    def test_page_ref_reads_language_and_title(self):
        self.assertEqual(page_ref(CONCEPT["page"]), ("tr", "Kuantum dolanıklık"))
        self.assertEqual(page_ref("https://en.wikipedia.org/wiki/Smart_grid"), ("en", "Smart grid"))

    def test_paragraphs_stop_at_a_sentence_within_the_limit(self):
        text = "Kısa.\n" + "Bu uzun bir cümledir ve sınırı doldurmak için tekrar eder. " * 20
        out = clean_paragraphs(text, limit=300)
        self.assertEqual(len(out), 1)
        self.assertLessEqual(len(out[0]), 300)
        self.assertTrue(out[0].endswith("."))

    def test_sections_drop_references_and_subsections(self):
        sections = [{"toclevel": 1, "line": "<i>Tarihçe</i>"}, {"toclevel": 2, "line": "Alt"}, {"toclevel": 1, "line": "Kaynakça"}]
        self.assertEqual(clean_sections(sections), ["Tarihçe"])

    def test_deep_sections_take_main_sections_and_skip_references(self):
        long = "Bu bölüm kavramın nasıl ortaya çıktığını ayrıntılı biçimde anlatır ve örnekler verir. " * 4
        body = f"Giriş.\n== Tarihçe ==\n{long}\n=== Alt başlık ===\n{long}\n{{\\displaystyle x}}\n== Kaynakça ==\n{long}\n== Kısa ==\nAz.\n== Uygulamalar ==\n{long}\n== Eleştiri ==\n{long}"
        out = deep_sections(body)
        self.assertEqual([name for name, _ in out], ["Tarihçe", "Uygulamalar"])
        self.assertLessEqual(sum(map(len, out[0][1])), 900)
        self.assertNotIn("displaystyle", " ".join(out[0][1]))

    def test_related_keep_lead_terms_and_known_concepts(self):
        links = [{"ns": 0, "exists": True, "title": t} for t in ("Fizik", "Fizikçiler listesi", "Kuantum mekaniği", "Anatomi", "Enerji")]
        links.append({"ns": 10, "exists": True, "title": "Şablon:Fizik"})
        out = clean_related(links, "Fizik", "tr", "Fizik, enerji ve maddeyi inceler; kuantum mekaniği bir dalıdır.", {"Anatomi"})
        self.assertEqual([name for name, _ in out], ["Enerji", "Kuantum mekaniği", "Anatomi"])
        self.assertEqual(out[1][1], "https://tr.wikipedia.org/wiki/Kuantum_mekani%C4%9Fi")


class TestWeaving(unittest.TestCase):
    def test_prose_escapes_markdown_and_math_marks(self):
        self.assertEqual(prose("5$ | a*b <x>"), "5\\$ \\| a\\*b &lt;x>")

    def test_mermaid_labels_lose_syntax_characters(self):
        self.assertEqual(label('Bell "eşitsizliği" (fizik) [1]'), "Bell eşitsizliği fizik 1")
        diagram = concept_map("Fizik", [CONCEPT])
        self.assertIn('B --> K1["Kuantum dolanıklık"]', diagram)
        self.assertIn('K1 -.-> K1_1("Bell eşitsizliği")', diagram)

    def test_first_sentence_and_turkish_order(self):
        self.assertEqual(first_sentence(CONCEPT["text"][0]), "Kuantum dolanıklık, parçacıkların durumlarının birbirinden bağımsız tanımlanamadığı olgudur.")
        self.assertEqual(sorted(["Zar", "Çay", "Cam", "Işık", "İz", "Dağ"], key=sort_key), ["Cam", "Çay", "Dağ", "Işık", "İz", "Zar"])

    def test_department_page_holds_text_sources_and_questions(self):
        page = dept_page(DEPT, [CONCEPT], {"Quantum entanglement": 12345}, "2026-12-23", True)
        self.assertIn("# 🧩 Fizik — Kavram Dosyası", page)
        self.assertIn("| 1 | **Kuantum dolanıklık** | Quantum entanglement | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_x.md) | 12.345 |", page)
        self.assertIn("![Kuantum dolanıklık](../../assets/lessons/quantum_entanglement.webp)", page)
        self.assertIn("Fiyatı 5\\$ değildir.", page)
        self.assertIn("**Maddenin ana başlıkları:** Tarihçe · Uygulamalar", page)
        self.assertNotIn("### 🔎", page)
        deep = dept_page(DEPT, [{**CONCEPT, "body": [["Tarihçe", ["Einstein 1935'te 5$ dedi."]]]}], {}, "2026-12-23", False)
        self.assertIn("### 🔎 Tarihçe\n\nEinstein 1935'te 5\\$ dedi.\n", page.replace(page, deep))
        self.assertIn("CC BY-SA 4.0", page)
        self.assertIn("- [Bell eşitsizliği](https://tr.wikipedia.org/wiki/Bell_e%C5%9Fitsizli%C4%9Fi)\n", page)
        defined = dept_page(DEPT, [CONCEPT], {}, "2026-12-23", False, {"tr": {"Bell eşitsizliği": "Yerel gizli değişkenleri sınar."}})
        self.assertIn("Bell_e%C5%9Fitsizli%C4%9Fi) — Yerel gizli değişkenleri sınar.", defined)
        self.assertIn("[Araştırma Gündemi](ARASTIRMA_GUNDEMI.md)", page)
        self.assertEqual(len(questions([CONCEPT])), 3)

    def test_summary_sits_before_the_research_block_and_is_stable(self):
        readme = "# Fizik\n\nGiriş.\n\n<!-- uaos:arastirma -->\nx\n<!-- /uaos:arastirma -->\n\n<!-- uaos:atlas -->\ny\n<!-- /uaos:atlas -->\n"
        once = weave_readme(readme, summary_block([CONCEPT]))
        self.assertLess(once.index("<!-- uaos:kavram -->"), once.index("<!-- uaos:arastirma -->"))
        self.assertIn(f"[{PAGE}]({PAGE})", once)
        self.assertEqual(weave_readme(once, summary_block([CONCEPT])), once)
        self.assertEqual(weave_readme(once, None), readme)
        self.assertEqual(len(SUMMARY.findall(once)), 1)

    def test_glossary_groups_by_letter_and_links_departments(self):
        page = glossary_page({"q": CONCEPT}, {"q": [("Fizik", "fen_fakultesi/fizik")]}, "2026-12-23")
        self.assertIn("\n## K\n", page)
        self.assertIn("(*Quantum entanglement*)", page)
        self.assertIn("[Fizik](fen_fakultesi/fizik/KAVRAM_DOSYASI.md)", page)


if __name__ == "__main__":
    unittest.main()
