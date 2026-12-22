# UAOS web sitesi

[`bahattinyunus/solopreneur-ai-knowledge-os`](https://github.com/bahattinyunus/solopreneur-ai-knowledge-os) deposunun sitesi: üniversite bölümlerinin A'dan Z'ye listesi, 19 fakülte ve birim, 360 bölüm ve alan, tüm dersler ve araştırma monografları.

- Canlı: <https://bahattinyunus.github.io/solopreneur-ai-knowledge-os/>
- Yansı: <https://bahattinyunus.github.io/university-courses/>

## Neler var

- Fakülte ve bölüm sayfaları, bölüm içinde arama
- Ders okuyucu: formül (KaTeX), diyagram (Mermaid), kod renklendirme, ders içi içindekiler
- `Ctrl K` ile bölüm, ders, monograf ve fakülte araması
- İlerleme takibi: tamamlanan dersler, kaydedilen dersler ve "kaldığın yerden devam et" (yalnızca ziyaretçinin cihazında saklanır)
- Çalışma masam (`/masam`): tamamlanan ders, başlanan ve bitirilen bölüm sayıları, günlük seri, devam eden bölümler, kaydedilenler, fakültelere dağılım; ilerlemeyi `.json` yedeği olarak indirme, başka cihazda yükleyip birleştirme ve sıfırlama
- Görsel atlas (`/atlas`): derslere yerleştirilen kavram görselleri fakülte fakülte; ders okuyucuda görseller şekil, “Kavram Odağı” notları kart olarak görünür. Görseller depodaki `assets/lessons/` klasöründen gelir; Pages yayını bunları `gorsel/` altına kopyalar
- Araştırma gündemi (`/arastirma`): her bölüm için 2020'den beri en çok atıf alan çalışmalar, arama ve açık erişim süzgeciyle; veri `assets/research/digest.json` dosyasından `scripts/generate-catalog.py` ile `src/data/research/` altına yazılır
- Ders notları: her derste "Bu derse notum" alanı; notlar masada listelenir ve yedeğe dahildir
- Haftalık hedef ve çalışma takvimi: masada haftalık ders hedefi, son 16 haftanın gün gün dökümü ve öğrenme rotalarındaki ilerleme
- Günün bölümü: ana sayfada her gün değişen bölüm önerisi (ziyaretçinin tarihine göre tarayıcıda seçilir)
- Yazdırma: dersler açık zeminli sade düzenle yazdırılır; ← ve → tuşları kademeler arasında geçer; bağlantı kopyalama düğmesi
- Okuyucu araçları: okuma süresi ve kelime sayısı, üç kademeli yazı boyutu, kaydırma ilerleme çubuğu, içindekilerde etkin bölüm vurgusu
- Monograflar, Panteon ve Metodoloji sayfaları
- Rehberli rota atölyesi (`/rotalar`): altı disiplinlerarası yol, sırayla bölüm durakları, paylaşılabilir seçim ve sentez projesi
- Bilgisayar, elektrik-elektronik ve endüstri mühendisliği 02 alan derslerinde dört soruluk açıklamalı bilgi kontrolü; sonuç yalnızca açık sayfada kalır, sertifika veya kalıcı kayıt oluşturmaz

## Geliştirme

```bash
cd web
bun install
bun run dev          # http://localhost:8080
bunx vitest run      # testler
```

Geliştirme sırasında ders metinleri GitHub'dan (`raw.githubusercontent.com`) okunur.

Site görselleri (ana sayfa kapağı, 19 fakülte ve birim, 6 rota ve sayfa başlıkları) `src/assets/visuals/` altında WebP olarak durur ve `src/lib/visuals.ts` üzerinden dosya adıyla okunur; fakülte görselinin adı fakülte klasörünün adıdır, rota görselleri `rota-1` … `rota-6` biçimindedir. `src/test/visuals.test.ts` her fakültenin, rotanın ve sayfa başlığının görseli olduğunu doğrular.

İlerleme mantığı `src/lib/progress.ts` (tamamlama, kaydetme, yedek dışa/içe aktarma, birleştirme) ve `src/lib/desk.ts` (bölüm ve fakülte özetleri, günlük seri) içindeki saf fonksiyonlardır; `src/test/desk.test.ts` bunları ve okuma süresi hesabını (`src/lib/reading.ts`) doğrular.

Mini sınavlar `src/data/assessments.ts` içinde editoryal olarak hazırlanır; yapay zekâ çağrısı yapılmaz. Puanlama `src/lib/assessment.ts` ile tüm cevaplar verildikten sonra çalışır. Sorular ve açıklamalar, derslerdeki çözümlü örneklerle birlikte güncellenmelidir. `src/test/assessment.test.ts` puanlamayı, `learning-routes.test.ts` bütün rota duraklarının gerçek bölüm olduğunu doğrular. GitHub Actions site testlerini her `main` gönderiminde ve pull request'te çalıştırır.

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

Yayın akışı derlemeden sonra `scripts/generate-sitemap.py` ile `dist/client/sitemap.xml` dosyasını üretir ve `robots.txt` içine `Sitemap:` satırını ekler; site adresi akıştan gelir, koda yazılmaz.

## Teknoloji

TanStack Start (React 19, TanStack Router ve Query), Vite, Tailwind CSS v4, shadcn/ui, react-markdown.

## Bölüm odaklı yapı

- `/bolumler`, bütün bölümleri ve alanları A'dan Z'ye listeler; tür süzgeci (`tur`) ve arama (`q`) adreste durur. Liste, sıralama ve süzme `src/lib/catalog.ts` içindeki saf fonksiyonlardır (`ALL_DEPTS`, `compareTr`, `filterDepts`, `groupByLetter`).
- Her fakülte ve birimin türü (`fakulte`, `myo`, `alan`, `sertifika`, `ortak`) deponun `scripts/common_metadata.py` dosyasından gelir; `python scripts/generate-catalog.py` bunu `src/data/catalog.generated.ts` içine yazar.
- Eski klasör adları `assets/legacy_paths.json` dosyasında tutulur ve `src/data/legacy-paths.json` olarak siteye kopyalanır. `/fakulteler/...` ve `/oku/...` sayfaları eski bir adresle açılırsa yeni bölüme yönlendirir; cihazda kayıtlı okuma ilerlemesi de yeni adreslere taşınır (`src/lib/legacy.ts`, `src/lib/progress.ts`).
