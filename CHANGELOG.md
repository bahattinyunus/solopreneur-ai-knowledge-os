# Değişiklik Günlüğü

Bu dosya, deponun ve canlı sitenin öne çıkan değişikliklerini tarih sırasıyla tutar.
İçerik eklemelerinin tam dökümü için `git log` kullanın.

## 2026-12-22 — Görsel atlas: derslerin içinde 1.386 görsel ve kavram notu

### İçerik

- **Ders görselleri**: 360 bölümün her birinin 00–03 kademe derslerine birer kavram görseli
  ve “🔎 Kavram Odağı” notu yerleştirildi (toplam 1.386 yerleşim, 1.295 ayrı görsel).
  Görseller Wikimedia Commons'tan, kısa tanımlar Türkçe Vikipedi'den alındı; eser sahibi ve
  lisans her görselin altında ve `assets/lessons/CREDITS.md` dosyasında yazar.
- **Bölüm rehberleri**: her bölümün `README.md` dosyasının sonuna “🖼️ Görsel Atlas” eklendi.
- **Bölüm kapakları**: sitedeki bölüm kapakları konuyla doğrudan ilgili yeni görsellerle değişti.

### Site (`web/`)

- **Görsel atlas** (`/atlas`): bütün ders görselleri fakülte fakülte; arama, büyütme, künye.
- Bölüm sayfasında “Bu bölümün kavramları”, ana sayfada atlas vitrini, A–Z listesinde küçük kapaklar.
- Ders okuyucuda görseller çerçeveli şekil olarak, kavram notları kart olarak gösterilir.

### Depo

- `scripts/data/lesson_visual_topics.txt`: her bölüm için dört kavram (konu haritası).
- `scripts/fetch_lesson_visuals.py`: görselleri ve künyeleri indirir (`assets/lessons/`).
- `scripts/weave_lesson_visuals.py`: görselleri derslere yerleştirir; `--check` CI'da çalışır.
- `tests/test_lesson_visuals.py`; yayın akışı görselleri siteyle birlikte `gorsel/` altında yayımlar.

## 2026-12-22 — Ders notları, haftalık hedef, yazdırma ve bağlantı denetimi

### Site (`web/`)

- **Ders notları**: her dersin sonunda “Bu derse notum” alanı. Notlar cihazda saklanır,
  masada listelenir ve yedek dosyasına girer.
- **Haftalık hedef**: haftada bitirilecek ders sayısı seçilir; hafta pazartesi başlar.
- **Çalışma takvimi**: son 16 haftada ders bitirilen günler.
- **Rota ilerlemesi**: `/rotalar` sayfasında durak başına ve rota toplamında tamamlanan
  dersler; masada “Rotalardaki ilerlemen”.
- **Günün bölümü**: ana sayfada her gün değişen bölüm önerisi.
- **Yazdırma**: dersler açık zeminli, menüsüz bir düzenle yazdırılır ya da PDF kaydedilir.
- **Kısayollar**: ← ve → tuşlarıyla kademeler arasında geçiş; dersin bağlantısını kopyalama.

### Depo

- `scripts/check_links.py`: 5.500'den fazla Markdown dosyasındaki 32 binden fazla göreli
  bağlantıyı doğrular; `validate.yml` içinde `--strict` ile çalışır.
- `web/scripts/generate-sitemap.py`: yayın sırasında `sitemap.xml` üretir ve `robots.txt`
  dosyasına ekler.
- `tests/test_links.py` ve yeni site testleri (not, hedef, takvim, rota ilerlemesi).
- “İçerik önerisi” konu şablonu eklendi.

## 2026-12-22 — Çalışma masam ve gelişmiş ders okuyucu

### Site (`web/`)

- **Çalışma masam (`/masam`)**: tamamlanan ders, başlanan bölüm, bitirilen bölüm ve günlük seri
  sayaçları; devam eden bölümler için ilerleme çubukları; bitirilen bölümler; son tamamlananlar;
  fakültelere dağılım.
- **Dersleri kaydetme**: ders sayfasındaki **Kaydet** düğmesi dersi masadaki
  “Kaydettiklerin” listesine ekler.
- **Yedekle ve taşı**: ilerleme `.json` dosyası olarak indirilir; başka cihazda yüklenince
  mevcut ilerlemeyle birleştirilir (hiçbir tamamlanan ders kaybolmaz). İlerlemeyi sıfırlama
  onay ister.
- **Ders okuyucu**: yaklaşık okuma süresi ve kelime sayısı, üç kademeli yazı boyutu,
  sayfanın üstünde kaydırma ilerleme çubuğu, “Bu derste” listesinde bulunulan bölümün vurgusu.
- Ana sayfadaki “Kaldığın yerden devam et” şeridine masa bağlantısı; üst menü ve alt
  bilgiye **Masam** eklendi.
- Site açıklamasındaki eski sayılar (21 fakülte, 374 disiplin) katalogdan okunan güncel
  sayılarla değiştirildi.

### Depo

- `deploy-pages.yml`, yayın öncesinde `masam/index.html` sayfasının üretildiğini doğrular.
- README üreticileri (`generate_encyclopedic_readme.py`, `generate_english_readme.py`)
  yeni sayfayı ve okuyucu araçlarını anlatır.
- Site testlerine yedek, birleştirme, günlük seri, bölüm özeti ve okuma süresi testleri eklendi.

## Önceki sürümler

- Sekiz fen laboratuvarına çözümlü alıştırma ipuçları; istatistik, fizik, kimya ve astronomide
  çözümlü laboratuvarlar.
- 43 bölümde 112 adet `00–03` dersine çözümlü hesaplama atölyeleri.
- Depo ve site fakülte → bölüm düzenine geçirildi; A–Z **Tüm Bölümler** sayfası.
- Rehberli öğrenme rotaları ve açıklamalı bilgi kontrolleri.
