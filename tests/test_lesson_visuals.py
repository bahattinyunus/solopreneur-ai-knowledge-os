"""Unit tests for the lesson visual tools (scripts/fetch_lesson_visuals.py, weave_lesson_visuals.py)."""

import json
import os
import sys
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS_DIR = os.path.join(ROOT_DIR, "scripts")
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from fetch_lesson_visuals import clean_text, read_topics, topic_slug
from weave_lesson_visuals import FIGURE, second_heading, weave_lesson, weave_readme

LESSON = "\n".join(
    [
        "# Başlık",
        "",
        "Giriş paragrafı.",
        "",
        "---",
        "",
        "## 1. Birinci",
        "",
        "Metin.",
        "",
        "```python",
        "## kod içindeki yorum başlık değildir",
        "```",
        "",
        "---",
        "",
        "## 2. İkinci",
        "",
        "Son.",
        "",
    ]
)
BLOCK = "<!-- uaos:gorsel -->\n![Lazer](../../../assets/lessons/laser.webp)\n<!-- /uaos:gorsel -->"


class TestTopics(unittest.TestCase):
    def test_every_department_has_four_topics(self):
        topics = read_topics()
        with open(os.path.join(ROOT_DIR, "assets", "curriculum_index.json"), encoding="utf-8") as fh:
            index = json.load(fh)
        missing = [x["path"] for x in index if len(topics.get(x["path"], [])) != 4]
        self.assertEqual(missing, [])

    def test_topic_slug_is_a_safe_file_name(self):
        self.assertEqual(topic_slug("Black–Scholes model"), "blackscholes_model")
        self.assertEqual(topic_slug("Server (computing)"), "server_computing")
        self.assertEqual(topic_slug("Göbekli Tepe"), "gobekli_tepe")

    def test_clean_text_cannot_start_math_or_markup(self):
        cleaned = clean_text("Fiyat $5 olan *ürün* [1] | tablo")
        self.assertNotIn("*", cleaned)
        self.assertNotIn("[", cleaned)
        self.assertNotIn("|", cleaned)
        self.assertIn("\\$5", cleaned)


class TestWeave(unittest.TestCase):
    def test_second_heading_ignores_code_blocks(self):
        lines = LESSON.split("\n")
        self.assertEqual(lines[second_heading(lines)], "## 2. İkinci")

    def test_block_goes_before_the_second_section(self):
        woven = weave_lesson(LESSON, BLOCK)
        self.assertLess(woven.index("```python"), woven.index(BLOCK))
        self.assertLess(woven.index(BLOCK), woven.index("## 2. İkinci"))
        self.assertIn(BLOCK + "\n\n---\n\n## 2. İkinci", woven)

    def test_weaving_twice_changes_nothing(self):
        once = weave_lesson(LESSON, BLOCK)
        self.assertEqual(weave_lesson(once, BLOCK), once)
        self.assertEqual(len(FIGURE.findall(once)), 1)

    def test_lesson_with_one_section_gets_the_block_at_the_end(self):
        text = "# Başlık\n\n## Tek bölüm\n\nMetin.\n"
        self.assertTrue(weave_lesson(text, BLOCK).rstrip().endswith("<!-- /uaos:gorsel -->"))

    def test_removing_restores_the_lesson(self):
        self.assertEqual(weave_lesson(weave_lesson(LESSON, BLOCK), None).split(), LESSON.split())

    def test_readme_atlas_is_replaced_not_repeated(self):
        atlas = "<!-- uaos:atlas -->\n## Görsel Atlas\n<!-- /uaos:atlas -->"
        once = weave_readme("# Bölüm\n\nMetin.\n", atlas)
        self.assertEqual(weave_readme(once, atlas), once)
        self.assertEqual(once.count("uaos:atlas -->"), 2)


if __name__ == "__main__":
    unittest.main()
