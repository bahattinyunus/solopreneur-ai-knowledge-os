# UAOS web sitesi

[`bahattinyunus/solopreneur-ai-knowledge-os`](https://github.com/bahattinyunus/solopreneur-ai-knowledge-os) deposunun sitesi: 21 fakülte, 374 bölüm, tüm dersler ve araştırma monografları.

- Canlı: <https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/>
- Yansı: <https://bahattinyunus.github.io/university-courses/>

## Neler var

- Fakülte ve bölüm sayfaları, bölüm içinde arama
- Ders okuyucu: formül (KaTeX), diyagram (Mermaid), kod renklendirme, ders içi içindekiler
- `Ctrl K` ile bölüm, ders, monograf ve fakülte araması
- İlerleme takibi: tamamlanan dersler ve "kaldığın yerden devam et" (yalnızca ziyaretçinin cihazında saklanır)
- Monograflar, Panteon ve Metodoloji sayfaları

## Geliştirme

```bash
cd web
bun install
bun run dev          # http://localhost:8080
bunx vitest run      # testler
```

Geliştirme sırasında ders metinleri GitHub'dan (`raw.githubusercontent.com`) okunur.

## Katalog

`src/data/` altındaki fakülte, bölüm ve ders listesi elle düzenlenmez; deponun `assets/curriculum_index.json` dosyasından üretilir:

```bash
python scripts/manage_repo.py --build-all      # depo kökünde: indeksi güncelle
python web/scripts/generate-catalog.py         # siteye aktar
```

Yayın akışı bunu her gönderimde kendisi çalıştırır.

## Yayın (GitHub Pages)

`.github/workflows/deploy-pages.yml`, `main` dalına yapılan her gönderimde siteyi statik olarak kurar:

```bash
GITHUB_PAGES_BASE=/solopreneur-ai-knowledge-os/ bun run build   # çıktı: dist/client
```

Bu derlemede her fakülte, bölüm ve ders önceden hazır HTML sayfası olarak üretilir; ders metinleri depodaki dosyalardan okunur (`UAOS_CONTENT_DIR`, varsayılan `web/` klasörünün üstü). Site bir alt adreste yayınlandığı için kodda `/` ile başlayan sabit adres yazılmaz; `<Link>` ya da `import.meta.env.BASE_URL` kullanılır.

## Teknoloji

TanStack Start (React 19, TanStack Router ve Query), Vite, Tailwind CSS v4, shadcn/ui, react-markdown.
