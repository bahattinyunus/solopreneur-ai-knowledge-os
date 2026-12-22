# Repo araçları

Python standart kütüphanesiyle çalışır. Ana giriş `manage_repo.py` dosyasıdır.

| Komut | Görev |
| :--- | :--- |
| `python scripts/manage_repo.py --build-all` | Kademe/fakülte README, indeks, SUMMARY, TR/EN README ve yedek giriş üretimi + bütünlük denetimi |
| `python scripts/manage_repo.py --search "kuantum"` | Müfredatta arama |
| `python scripts/manage_repo.py --interactive` | Etkileşimli gezgin |
| `python scripts/manage_repo.py --stats` | İstatistikler |
| `python -m unittest discover -s tests -v` | Testler |

Üretilen README ve indeksleri elle düzenlemeyin; `generate_*`, `fix_tier_readmes.py` ve `search_curriculum.py` üreticilerini değiştirin.

`expand_all_departments.py` boş kademelerde şablon üretir; `harvest_*` veri indirir; `fetch_*_visuals.py` görsel indirir; `render_*` diyagram çizer. Yeni site `web/` klasöründedir; artık kullanılmayan eski site üreticileri kaldırılmıştır.
