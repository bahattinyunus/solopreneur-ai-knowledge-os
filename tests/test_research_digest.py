"""Unit tests for the research digest tools (scripts/fetch_research_digest.py, weave_research_digest.py)."""

import json
import os
import sys
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS_DIR = os.path.join(ROOT_DIR, "scripts")
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from weave_research_digest import (
    LITERATURE, PAGE, dept_page, literature_block, number, summary_block, weave_lesson, weave_readme, work_line,
)

WORK = {
    "title": "A survey | of things", "year": 2021, "cited": 1068, "doi": "https://doi.org/10.1/x",
    "venue": "Journal", "authors": ["Ada Lovelace", "Alan Turing", "Grace Hopper"], "more": 2, "open": True, "kind": "review",
}
ENTRY = {
    "anchor": "Adli bilişim", "concept": "C84418412", "works": [WORK] * 6,
    "pulse": [{"title": "Adli bilişim", "en": "Digital forensics", "works": 30066}],
}
DIGEST = {"generated": "2026-12-22", "since": 2020, "departments": {}}
LESSON = "\n".join(["# Başlık", "", "## 1. Bir", "", "a", "", "## 2. İki", "", "b", "", "---", "", "## 3. Üç", "", "c", ""])


class TestFormatting(unittest.TestCase):
    def test_numbers_use_turkish_thousands(self):
        self.assertEqual(number(1068), "1.068")
        self.assertEqual(number(12), "12")

    def test_work_line_links_the_doi_and_counts_other_authors(self):
        line = work_line(WORK)
        self.assertIn("[A survey – of things](https://doi.org/10.1/x)", line)
        self.assertIn("Ada Lovelace, Alan Turing, Grace Hopper ve 2 diğer", line)
        self.assertTrue(line.endswith("2021 · 1.068 atıf"))

    def test_department_page_lists_every_work_and_concept(self):
        page = dept_page("Adli Bilişim Mühendisliği", ENTRY, DIGEST)
        self.assertTrue(page.startswith("# 📡 Adli Bilişim Mühendisliği — Araştırma Gündemi"))
        self.assertEqual(page.count("| [A survey – of things]"), 6)
        self.assertIn("| **Adli bilişim** | Digital forensics | 30.066 |", page)
        self.assertIn("https://openalex.org/C84418412", page)
        self.assertIn("q=%22Digital+forensics%22&as_ylo=2020", page)

    def test_department_page_adds_the_founding_works_when_there_are_any(self):
        classic = {**WORK, "title": "The founding paper", "year": 1998, "cited": 77280}
        page = dept_page("Adli Bilişim Mühendisliği", ENTRY, DIGEST, [classic] * 3)
        self.assertIn("## 🏛️ Alanın Kurucu Çalışmaları (2020 Öncesi)", page)
        self.assertEqual(page.count("| [The founding paper]"), 3)
        self.assertIn("| 1998 | 77.280 |", page)
        self.assertLess(page.index("Kurucu Çalışmaları"), page.index("## 📈 Araştırma Nabzı"))
        self.assertNotIn("Kurucu Çalışmaları", dept_page("Adli Bilişim Mühendisliği", ENTRY, DIGEST))

    def test_department_page_adds_the_open_reviews_after_the_founding_works(self):
        review = {**WORK, "title": "An open review", "year": 2019}
        page = dept_page("Adli Bilişim Mühendisliği", ENTRY, DIGEST, [WORK] * 3, [review] * 4, 2015)
        self.assertIn("## 🔓 Açık Erişimli Derlemeler (2015'ten Beri)", page)
        self.assertEqual(page.count("| [An open review]"), 4)
        self.assertLess(page.index("Kurucu Çalışmaları"), page.index("Açık Erişimli Derlemeler"))
        self.assertLess(page.index("Açık Erişimli Derlemeler"), page.index("## 📈 Araştırma Nabzı"))


class TestWeaving(unittest.TestCase):
    def test_literature_goes_before_the_third_heading(self):
        block = literature_block(ENTRY, 2020)
        out = weave_lesson(LESSON, block)
        self.assertLess(out.index("## 2. İki"), out.index("<!-- uaos:literatur -->"))
        self.assertLess(out.index("<!-- /uaos:literatur -->"), out.index("## 3. Üç"))
        self.assertEqual(block.count("\n1. "), 1)
        self.assertNotIn("\n6. ", block)

    def test_weaving_twice_changes_nothing_and_removal_restores_the_lesson(self):
        block = literature_block(ENTRY, 2020)
        once = weave_lesson(LESSON, block)
        self.assertEqual(weave_lesson(once, block), once)
        self.assertEqual(len(LITERATURE.findall(once)), 1)
        self.assertNotIn("uaos:literatur", weave_lesson(once, None))

    def test_readme_summary_sits_before_the_atlas(self):
        readme = "# Bölüm\n\nMetin.\n\n<!-- uaos:atlas -->\n## 🖼️ Görsel Atlas\n<!-- /uaos:atlas -->\n"
        block = summary_block(ENTRY, 2020)
        out = weave_readme(readme, block)
        self.assertLess(out.index("<!-- /uaos:arastirma -->"), out.index("<!-- uaos:atlas -->"))
        self.assertEqual(weave_readme(out, block), out)
        self.assertEqual(weave_readme(out, None), readme)
        self.assertIn(f"]({PAGE})", block)


class TestDigest(unittest.TestCase):
    def test_digest_entries_are_complete(self):
        path = os.path.join(ROOT_DIR, "assets", "research", "digest.json")
        with open(path, encoding="utf-8") as fh:
            digest = json.load(fh)
        self.assertGreaterEqual(len(digest["departments"]), 250)
        for dept, entry in digest["departments"].items():
            self.assertTrue(os.path.isdir(os.path.join(ROOT_DIR, dept)), dept)
            self.assertTrue(entry["works"] and entry["pulse"], dept)
            for work in entry["works"]:
                self.assertTrue(work["doi"].startswith("https://doi.org/"), dept)
                self.assertGreaterEqual(work["year"], digest["since"], dept)


if __name__ == "__main__":
    unittest.main()
