"""Unit tests for the relative link checker (scripts/check_links.py)."""

import os
import sys
import tempfile
import unittest

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCRIPTS_DIR = os.path.join(ROOT_DIR, "scripts")
if SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, SCRIPTS_DIR)

from check_links import extract_local_links, find_broken_links, resolve_target


class TestLinkExtraction(unittest.TestCase):
    def test_keeps_relative_links_and_images(self):
        text = "Bkz. [rehber](./README.md) ve ![şema](../assets/a.png \"Şema\")."
        self.assertEqual(extract_local_links(text), [(1, "./README.md"), (1, "../assets/a.png")])

    def test_skips_web_mail_and_anchor_links(self):
        text = "[a](https://example.com) [b](mailto:x@y.z) [c](#bolum) [d](//cdn.example/x.js)"
        self.assertEqual(extract_local_links(text), [])

    def test_skips_code_blocks_inline_code_and_latex(self):
        text = "\n".join(
            [
                "```markdown",
                "[örnek](yok.md)",
                "```",
                "Satır içi `[örnek](yok.md)` sayılmaz.",
                r"$\rho[\psi](\mathbf{r})$ bir bağlantı değildir.",
                "[gerçek](var.md)",
            ]
        )
        self.assertEqual(extract_local_links(text), [(6, "var.md")])

    def test_resolves_anchors_encoded_names_and_root_paths(self):
        root = os.path.join(os.sep, "repo")
        md = os.path.join(root, "a", "b", "ders.md")
        self.assertEqual(resolve_target(md, "../c/dosya%20adi.md#giris", root), os.path.join(root, "a", "c", "dosya adi.md"))
        self.assertEqual(resolve_target(md, "/SUMMARY.md", root), os.path.join(root, "SUMMARY.md"))


class TestBrokenLinkScan(unittest.TestCase):
    def test_reports_only_missing_targets(self):
        with tempfile.TemporaryDirectory() as root:
            os.makedirs(os.path.join(root, "bolum"))
            with open(os.path.join(root, "bolum", "var.md"), "w", encoding="utf-8") as handle:
                handle.write("# Var\n")
            with open(os.path.join(root, "bolum", "ders.md"), "w", encoding="utf-8") as handle:
                handle.write("[var](./var.md)\n\n[yok](./yok.md)\n[klasör](../bolum)\n")
            files, checked, broken = find_broken_links(root)
        self.assertEqual((files, checked), (2, 3))
        self.assertEqual(broken, [{"file": "bolum/ders.md", "line": 3, "target": "./yok.md"}])

    def test_repository_has_no_broken_relative_links(self):
        _, checked, broken = find_broken_links()
        self.assertGreater(checked, 1000)
        self.assertEqual(broken, [])


if __name__ == "__main__":
    unittest.main()
