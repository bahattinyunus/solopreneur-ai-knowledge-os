"""Vite + React + Tailwind ULUG web portal scaffold, data sync, artwork, and CI workflow tests."""

import json
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPTS_DIR = ROOT / "scripts"
if str(SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPTS_DIR))

from sync_starlight_site import SRC_ARTWORKS
from sync_web_app import sync_web_app

PNG_MAGIC = b"\x89PNG\r\n\x1a\n"
MIN_ARTWORK_BYTES = 50_000


class TestWebPortalInfrastructure(unittest.TestCase):
    """Verifies Vite + React + Tailwind v4 core files, components, and CI deploy workflow."""

    def test_vite_react_scaffold_exists(self):
        required_files = (
            "site/package.json",
            "site/vite.config.ts",
            "site/tsconfig.json",
            "site/index.html",
            "site/src/main.tsx",
            "site/src/App.tsx",
            "site/src/index.css",
            "site/src/lib/types.ts",
            "site/src/lib/store.tsx",
            "site/src/lib/auth.tsx",
            "site/src/lib/aiEngine.ts",
            "site/src/lib/citations.ts",
            "site/src/components/Layout.tsx",
            "site/src/components/CommandPalette.tsx",
            "site/src/components/AuthModal.tsx",
            "site/src/components/AiDrawer.tsx",
            "site/src/components/ErrorBoundary.tsx",
            "site/src/components/Toast.tsx",
            "site/src/components/Footer.tsx",
            "site/src/components/ShortcutsModal.tsx",
            "site/src/pages/HomePage.tsx",
            "site/src/pages/DirectoryPage.tsx",
            "site/src/pages/ModulesPage.tsx",
            "site/src/pages/MonographsPage.tsx",
            "site/src/pages/ExtrasPage.tsx",
            "site/src/pages/ComparePage.tsx",
            "site/src/pages/AiStudioPage.tsx",
            "site/src/pages/MemberDashboardPage.tsx",
            "site/src/pages/AdminDashboardPage.tsx",
            "site/src/pages/LogbookPage.tsx",
            "site/src/pages/ArchivePage.tsx",
            "site/src/pages/CorpusPage.tsx",
            "site/src/pages/MapPage.tsx",
            "site/src/pages/PageView.tsx",
            "scripts/sync_web_app.py",
            ".github/workflows/deploy-pages.yml",
        )
        for rel in required_files:
            path = ROOT / rel
            with self.subTest(file=rel):
                self.assertTrue(path.is_file(), f"Missing web app file: {rel}")
                self.assertGreater(path.stat().st_size, 0, f"Empty web app file: {rel}")

        pkg = json.loads((ROOT / "site" / "package.json").read_text(encoding="utf-8"))
        self.assertEqual(pkg.get("name"), "ulug-academic-os")
        self.assertIn("react", pkg.get("dependencies", {}))
        self.assertIn("react-markdown", pkg.get("dependencies", {}))

        wf = (ROOT / ".github" / "workflows" / "deploy-pages.yml").read_text(encoding="utf-8")
        self.assertIn("sync_web_app.py", wf)
        self.assertIn("npm run build", wf)
        self.assertIn("site/dist", wf)


class TestWebPortalDataSync(unittest.TestCase):
    """Verifies all 12 artworks and deterministic JSON catalog & page generation."""

    @classmethod
    def setUpClass(cls):
        cls.sync_info = sync_web_app()
        cls.public_dir = ROOT / "site" / "public"
        cls.data_dir = cls.public_dir / "data"
        cls.pages_dir = cls.data_dir / "pages"

    def test_artworks_mirrored_to_public(self):
        pngs = [a for a in SRC_ARTWORKS if a.endswith(".png")]
        self.assertEqual(len(pngs), 12)
        for fname in pngs:
            src = ROOT / "assets" / fname
            dst = self.public_dir / "assets" / fname
            with self.subTest(artwork=fname):
                self.assertTrue(src.is_file(), f"Missing {src}")
                self.assertTrue(dst.is_file(), f"Missing mirrored {dst}")
                data = src.read_bytes()
                self.assertTrue(data.startswith(PNG_MAGIC))
                self.assertGreater(len(data), MIN_ARTWORK_BYTES)
                self.assertEqual(data, dst.read_bytes())

    def test_catalog_and_page_counts(self):
        catalog = json.loads((self.data_dir / "catalog.json").read_text(encoding="utf-8"))
        self.assertEqual(len(catalog["pillars"]), 5)
        self.assertEqual(len(catalog["uni_groups"]), 18)
        self.assertEqual(catalog["stats"]["lisans"], 237)
        self.assertEqual(catalog["stats"]["onlisans"], 72)
        self.assertEqual(catalog["stats"]["uni_disciplines"], 309)
        self.assertEqual(catalog["stats"]["extra_disciplines"], 65)
        for g in catalog["uni_groups"]:
            img_path = self.public_dir / "assets" / g["image"]
            self.assertTrue(img_path.is_file() and img_path.stat().st_size > 10_000, f"Missing faculty visual: {g['image']}")
        self.assertEqual(len(catalog["faculties"]), 21)
        self.assertEqual(sum(len(f["disciplines"]) for f in catalog["faculties"]), 374)
        self.assertEqual(len(catalog["tiers"]), 7)
        self.assertGreaterEqual(len(catalog["modules"]), 2500)
        self.assertEqual(catalog["stats"]["flagships"], 374)
        self.assertGreaterEqual(len(catalog["monographs"]), 60)
        self.assertEqual(len(catalog["tracks"]), 6)
        self.assertEqual(len(catalog["labs"]), 5)
        self.assertEqual(len(catalog["extra_docs"]), 12)
        self.assertEqual(len(catalog["mental_models"]), 16)

        page_files = list(self.pages_dir.glob("*.json"))
        self.assertGreaterEqual(len(page_files), 5700)
        self.assertGreaterEqual(catalog["stats"].get("archive_files", 0), 5700)

        archive = json.loads((self.data_dir / "archive.json").read_text(encoding="utf-8"))
        self.assertEqual(archive["total"], len(archive["files"]))
        self.assertGreaterEqual(archive["total"], 5700)
        self.assertGreaterEqual(len(archive["folders"]), 20)

        # Open Academic Corpus & Visual Gallery verification
        self.assertGreaterEqual(catalog["stats"].get("corpus_records", 0), 16000)
        corpus_dir = self.data_dir / "corpus"
        for fname in (
            "summary.json",
            "gallery.json",
            "mit_ocw.json",
            "openstax.json",
            "openalex_taxonomy.json",
            "wikipedia_index.json",
        ):
            fp = corpus_dir / fname
            self.assertTrue(fp.is_file() and fp.stat().st_size > 100, f"Missing corpus shard: {fname}")

        dept_imgs = [p for p in (self.public_dir / "assets" / "departments").iterdir() if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")]
        diag_imgs = [p for p in (self.public_dir / "assets" / "diagrams").rglob("*") if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")]
        poly_imgs = [p for p in (self.public_dir / "assets" / "polymaths").iterdir() if p.suffix.lower() in (".jpg", ".jpeg", ".png", ".webp")]
        self.assertGreater(len(dept_imgs), 350)
        self.assertGreater(len(diag_imgs), 150)
        self.assertGreater(len(poly_imgs), 50)

    def test_zero_github_content_redirects(self):
        forbidden = (
            "github.com/bahattinyunus/university-courses/tree/",
            "github.com/bahattinyunus/university-courses/blob/",
        )
        for pfile in self.pages_dir.glob("*.json"):
            if pfile.name.startswith("code--"):
                continue
            txt = pfile.read_text(encoding="utf-8")
            for pat in forbidden:
                self.assertNotIn(pat, txt, f"Unexpected GitHub redirect in {pfile.name}")


if __name__ == "__main__":
    unittest.main()
