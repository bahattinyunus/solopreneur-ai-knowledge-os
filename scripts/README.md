# Repo araçları

Python standart kütüphanesiyle çalışır. Ana giriş `manage_repo.py` dosyasıdır.

| Komut | Görev |
| :--- | :--- |
| `python scripts/manage_repo.py --build-all` | Kademe/fakülte README, indeks, SUMMARY, TR/EN README ve yedek giriş üretimi + bütünlük denetimi |
| `python scripts/manage_repo.py --build-departments` | `BOLUMLER.md`: tüm bölümlerin ve alanların türe göre A–Z dizini |
| `python scripts/manage_repo.py --search "kuantum"` | Müfredatta arama |
| `python scripts/manage_repo.py --interactive` | Etkileşimli gezgin |
| `python scripts/manage_repo.py --stats` | İstatistikler |
| `python -m unittest discover -s tests -v` | Testler |
| `python scripts/audit_content.py` | Salt okunur ders kalite özeti: başlıklar, kod blokları ve editoryal öneriler |
| `python scripts/audit_content.py --strict --department bilgisayar_muhendisligi` | Bölümün yapısal hatalarını denetle; hatada başarısız çıkış |
| `python scripts/audit_content.py --json` | Otomasyon için ayrıntılı JSON raporu (standart çıktı) |

Üretilen README ve indeksleri elle düzenlemeyin; `generate_*`, `fix_tier_readmes.py` ve `search_curriculum.py` üreticilerini değiştirin.

`fetch_research_digest.py` her bölüm için OpenAlex'ten güncel literatürü derler (`assets/research/digest.json`); `weave_research_digest.py` bunu bölümlere `ARASTIRMA_GUNDEMI.md`, rehber özeti ve 05 kademe literatür bloğu olarak yazar (`--check` CI'da çalışır).

`fetch_research_classics.py` aynı çıpa kavramda 2020 öncesinin en çok atıf alan çalışmalarını (`assets/research/classics.json`), `fetch_open_reviews.py` 2015'ten beri yayımlanmış açık erişimli derlemeleri (`assets/research/reviews.json`) derler; ikisi de `weave_research_digest.py` ile bölümün `ARASTIRMA_GUNDEMI.md` sayfasına yazılır.

`expand_all_departments.py` boş kademelerde şablon üretir; `harvest_*` veri indirir; `fetch_*_visuals.py` görsel indirir; `render_*` diyagram çizer. Yeni site `apps/web/` klasöründedir; artık kullanılmayan eski site üreticileri kaldırılmıştır.

Kalite denetimi yalnızca kanonik `00–06` kademelerindeki `ders_*.md` dosyalarını okur; README, monograf ve veri kümelerine dokunmaz. Eksik kaynak veya uygulama bölümü bir öneridir, otomatik olarak akademik kalite puanı değildir. `--strict` yalnızca açık kod bloğu, birden fazla/eksik ana başlık ve tamamlanmamış şablon işaretlerinde başarısız olur. Eşleşmeyen bölüm adı 2 çıkış kodu verir. Yeni kod örneklerinin beklenen sonuçlarını `tests/test_content_quality.py` ile çalıştırın.
