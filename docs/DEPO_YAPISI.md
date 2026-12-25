# Depo yapısı

Bu depo dört şeyi bir arada tutar: ders içeriği, içeriği üreten ve denetleyen araçlar, indirilen açık veri ile görseller ve içeriği yayınlayan üç uygulama.

```text
zehra-university/
├── *_fakultesi/, meslek_yuksekokullari/, ...   Ders içeriği: fakülte → bölüm → 00–06 kademeleri
├── assets/                                      Görseller, dizinler (curriculum_index.json) ve araştırma özeti
├── datasets/                                    İndirilen açık veri kümeleri ve kataloğu
├── apps/
│   ├── web/                                     github.io üzerinde yayınlanan statik site
│   ├── site/                                    Girişli site: hesap, kullanıcı paneli, yardımcı
│   └── mobile/                                  Telefon uygulaması (Android ve iOS)
├── scripts/                                     İçerik üreticileri, denetimler ve arama araçları (Python)
├── tests/                                       Depo bütünlüğü testleri (Python)
├── templates/                                   Yeni ders şablonu
├── docs/                                        Depo belgeleri
└── .github/                                     Otomatik denetimler, yayın akışı, kayıt şablonları
```

## Kökteki dosyalar

| Dosya | Görev | Elle düzenlenir mi? |
| :--- | :--- | :--- |
| `readme.md`, `README.en.md` | Deponun Türkçe ve İngilizce tanıtımı | Hayır, `scripts/generate_*_readme.py` üretir |
| `SUMMARY.md` | Bütün derslerin içindekiler dizini | Hayır, araçlar üretir |
| `BOLUMLER.md` | Bölümlerin A–Z dizini | Hayır, araçlar üretir |
| `KAVRAM_SOZLUGU.md` | Kavram sözlüğü | Hayır, araçlar üretir |
| `ARASTIRMA_GUNDEMI.md` | Bölümlere göre güncel literatür | Hayır, araçlar üretir |
| `OGRENME_VE_KANIT_ATOLYESI.md` | Çalışma rehberi | Evet |
| `CHANGELOG.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md` | Değişiklik günlüğü ve topluluk kuralları | Evet |
| `CITATION.cff`, `LICENSE` | Atıf bilgisi ve lisans | Evet |

Üretilen dosyaları yenilemek için: `python scripts/manage_repo.py --build-all`.

## Neden fakülte klasörleri kökte?

Dersler birbirine ve kökteki dizinlere göreli bağlantılarla bağlıdır; siteler ve telefon uygulaması da ders metinlerini bu yollardan okur. Klasörleri taşımak bu bağlantıları ve depoya dışarıdan verilmiş adresleri kırardı. Bu yüzden içerik yerinde durur, içerik olmayan her şey kendi klasöründe toplanır.

## Uygulamalar

| Klasör | Ne yayınlar | Nasıl denenir |
| :--- | :--- | :--- |
| [`apps/web`](../apps/web/README.md) | https://bahattinyunus.github.io/zehra-university/ (her `main` gönderiminde yeniden kurulur) | `cd apps/web && bun install && bun run test` |
| [`apps/site`](../apps/site/README.md) | https://zehra-study-compass.lovable.app | `cd apps/site && bun install && bun run test` |
| [`apps/mobile`](../apps/mobile/README.md) | Telefon uygulaması | `cd apps/mobile && bun install && bun test` |

`apps/web` ders metinlerini derleme sırasında depodan okur; `apps/site` ve `apps/mobile` çalışırken okur. Üçü de kataloğu `assets/curriculum_index.json` dosyasından üretir.

## Otomatik denetimler

- `validate.yml`: içerik bütünlüğü, bağlantılar, üretilen dizinlerin güncelliği ve üç uygulamanın testleri.
- `deploy-pages.yml`: `apps/web` klasöründen statik siteyi kurar ve yayınlar.
