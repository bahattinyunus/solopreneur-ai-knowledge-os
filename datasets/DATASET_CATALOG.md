# ULUĞ / ZEHRA Açık Akademik Veri Korpusu (`datasets/`)

> **Oluşturulma Zamanı:** `2026-12-20T14:45:31.722095+00:00`  
> **Toplam Kayıt:** **`16,686`** · **Toplam Dosya:** `35` · **Toplam Boyut:** **`39.53 MB`**

| Veri Seti | Yol | Kayıt Sayısı | Boyut (MB) | Lisans | Kaynak |
| :--- | :--- | ---: | ---: | :--- | :--- |
| **MIT OpenCourseWare Ders Kataloğu** | `datasets/mit_ocw/mit_ocw_courses.jsonl` | 2,585 | 3.54 | CC BY-NC-SA 4.0 | https://ocw.mit.edu |
| **OpenAlex Küresel Bilgi Taksonomisi** | `datasets/openalex_taxonomy/topics_all.jsonl` | 4,516 | 14.28 | CC0 1.0 | https://api.openalex.org/topics |
| **OpenAlex En Çok Atıf Alan Açık Erişim Makaleleri (21 Fakülte)** | `datasets/openalex_papers/papers_by_faculty` | 4,200 | 8.25 | CC0 metadata / OA | https://api.openalex.org/works |
| **Wikipedia (TR) 374 Disiplin Korpusu** | `datasets/wikipedia_corpus/disciplines_tr.jsonl` | 357 | 2.93 | CC BY-SA 4.0 | https://tr.wikipedia.org |
| **Wikipedia (EN) 374 Disiplin Korpusu** | `datasets/wikipedia_corpus/disciplines_en.jsonl` | 312 | 4.49 | CC BY-SA 4.0 | https://en.wikipedia.org |
| **OpenStax Hakemli Açık Ders Kitapları** | `datasets/openstax_textbooks/books.jsonl` | 130 | 0.24 | CC BY 4.0 / CC BY-NC-SA | https://openstax.org |
| **OpenLibrary Üniversite Ders Kitabı Bibliyografyası** | `datasets/openlibrary_textbooks/textbooks.jsonl` | 2,792 | 1.26 | CC0 / Public Metadata | https://openlibrary.org |
| **arXiv Bilimsel Ön Baskı Makaleleri (20 Kategori)** | `datasets/arxiv_papers/arxiv_papers.jsonl` | 1,794 | 2.57 | arXiv / Open Metadata | https://arxiv.org |

## Yeniden Üretim / Güncelleme

```bash
python scripts/harvest_curriculum_data.py --all
# veya tek tek:
python scripts/harvest_curriculum_data.py --mit --openalex-topics --openalex-papers
python scripts/harvest_curriculum_data.py --wikipedia --openstax --openlibrary --arxiv
```

Tüm dosyalar UTF-8 (LF) JSON/JSONL biçimindedir ve devam ettirilebilir (resumable) yapıdadır.
