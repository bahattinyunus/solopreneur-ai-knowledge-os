# Değişiklik Günlüğü

Bu dosya, deponun ve canlı sitenin öne çıkan değişikliklerini tarih sırasıyla tutar.
İçerik eklemelerinin tam dökümü için `git log` kullanın.

## 2026-12-25 — Kurucu çalışmalar ve açık erişimli derlemeler

### İçerik
- **Alanın kurucu çalışmaları**: 332 bölümün her biri için, çıpa kavramında 2020 öncesinde yayımlanıp bugüne dek en çok atıf alan on çalışma (toplam 3.318). `assets/research/classics.json`.
- **Açık erişimli derlemeler**: 296 bölüm için 2015'ten beri yayımlanmış, tam metni herkese açık ve en çok atıf alan sekiz derleme makale (toplam 2.248). `assets/research/reviews.json`.
- Her bölümün `ARASTIRMA_GUNDEMI.md` sayfasına iki yeni tablo eklendi. Kaynak: OpenAlex (CC0).

### Araçlar
- `scripts/fetch_research_classics.py` ve `scripts/fetch_open_reviews.py`: bölüm başına bir istekle derler, yanıtları önbellekte tutar. `weave_research_digest.py` iki listeyi de bölüm sayfalarına yazar.

### Site (`apps/web`, `apps/site`)
- Bölüm sayfasında “Kurucu çalışmalar” ve “Açık erişimli derlemeler” listeleri.
- Araştırma gündeminde dönem seçimi: 2020 ve sonrası, kurucu çalışmalar, açık derlemeler (`?donem=kurucu`, `?donem=derleme`).

## 2026-12-25 — Depo düzeni

### Depo
- Üç uygulama `apps/` altında toplandı: `apps/web` (github.io sitesi, eski `web/`), `apps/site` (girişli site), `apps/mobile` (telefon uygulaması). Aşağıdaki eski kayıtlarda geçen `web/` yolu artık `apps/web/` klasörüdür.
- `docs/DEPO_YAPISI.md`: klasör düzeni ve kökteki dosyaların görevi. `GIT_KOMUTLARI.md` `docs/` altına taşındı; kullanılmayan `test.txt` kaldırıldı.
- `SECURITY.md`, `.editorconfig`, `.gitattributes`, `CODEOWNERS` ve kayıt şablonu ayarları eklendi; `.gitignore` içindeki eski site kuralları temizlendi.
- `validate.yml` artık `apps/site` ve `apps/mobile` testlerini de çalıştırır.

## 2026-12-23 — Sitede kavram sözlüğü ve tekrar kartları

### Site (`web/`)
- **Kavram sözlüğü** (`/sozluk`): atlasın 1.132 tanımlı kavramı A'dan Z'ye; harf seçimi, kavram ya da bölüm adıyla arama, işlendiği bölümlere ve ansiklopedi maddesine bağlantı. Bir kavram birden çok bölümde işlense de tek madde olarak listelenir.
- **Kavram kartları** (`/tekrar`): fakülte ya da bölüm destesiyle aralıklı tekrar. Bilinen kart 1, 3, 7, 14, 30 gün arayla geri gelir; bilinmeyen kart ilk kutuya döner ve aynı oturumda yeniden sorulur. Oturum başına en çok 10 farklı kart. Yanıtlar cihazda saklanır; okuma ilerlemesi yedeğine dahil değildir. Klavye: Boşluk, 1, 2.
- Bölüm sayfasında “Kartlarla tekrar et”; kavram dosyası kartından sitedeki sözlüğe bağlantı. Çalışma masasında yanıtlanan ve tekrar zamanı gelen kart sayısı.
- Üst menüye “Sözlük” ve “Kartlar”; 1280 pikselin altında açılır menü.
- Pages yayın denetimi `sozluk/index.html` ve `tekrar/index.html` sayfalarını da doğrular. Sözlük ve tekrar kuralları için 15 yeni test.

## 2026-12-23 — Kavram dosyalarında derinleşme bölümleri

### İçerik
- Her kavramın altına, Vikipedi maddesinin ilk iki ana bölümünden (tarihçe, uygulamalar, türler…) derlenen **“🔎” derinleşme metinleri** eklendi.

- [Öğrenme ve Kanıt Atölyesi](OGRENME_VE_KANIT_ATOLYESI.md): özgün Türkçe çalışma rehberi; tanım ve karşı örnek, iddia defteri, makale kartı, kaynak karşılaştırması, disiplinlerarası aktarım, düşük riskli uygulama ve öz değerlendirme. Bölüm dosyalarından bağlantı verilir.

### Araçlar
- `scripts/fetch_concept_dossiers.py`: `deep_sections` madde gövdesini ana bölümlere ayırır, kaynakça türü bölümleri ve formül satırlarını atlar; eksik kavramlar bir sonraki çalıştırmada tamamlanır.
- `tests/test_concept_dossiers.py`: 1 yeni test.

## 2026-12-23 — Kavram dosyaları: 360 bölüm, 1.295 kavram

### İçerik
- **Kavram dosyaları**: her bölümün klasöründe `KAVRAM_DOSYASI.md`. Bölümün çekirdek kavramlarının açıklaması, maddenin ana başlıkları, komşu kavramlar, kavram haritası (Mermaid), 3.430 komşu kavramın tek cümlelik tanımı, kavramın işlendiği ders, dizinlenen yayın sayısı ve çalışma soruları.
- **Kavram sözlüğü**: kökteki [KAVRAM_SOZLUGU.md](KAVRAM_SOZLUGU.md) 1.295 kavramı alfabetik sırayla, tek cümlelik tanımı ve işlendiği bölümlerle listeler.
- Bölüm rehberlerine “🧩 Kavram Dosyası” özeti eklendi.
- Metinler Vikipedi'den derlenir ve CC BY-SA 4.0 ile paylaşılır; her kavramın altında kaynak maddesi ve görsel künyesi yer alır.

### Araçlar
- `scripts/fetch_concept_dossiers.py`: giriş metni, ana başlıklar ve giriş bölümündeki bağlantılardan komşu kavramlar (`assets/concepts/dossier.json`); istek sınırına uyar, kaldığı yerden sürer.
- `scripts/weave_concept_dossiers.py`: dosyaları ve özetleri yazar; `--check` CI'da güncelliği denetler.
- `tests/test_concept_dossiers.py`: 10 yeni test.

### Site
- Bölüm sayfasında “Kavram dosyası” kartı; kavram dosyaları GitHub Pages’te hazır sayfa olarak üretilir, sözlük depoda açılır.

## 2026-12-23 — ZEHRA Yardımcısı

- **Yardımcı**: her sayfadaki “Yardımcıya sor” düğmesi ve `/yardimci` sayfası. Soruyu alır, ilgili bölümün ders listesine, ders metinlerine ve araştırma gündemine bakarak yanıtlar; yararlandığı sayfalara bağlantı verir ve sıradaki öğrenme adımını önerir.
- Yanıtlar Lovable AI Gateway üzerinden üretilir; yardımcı bölüm dizinini, görsel atlası kavramlarını ve araştırma listelerini tarar (`web/src/lib/assistant.server.ts`).
- Ana sitede giriş yapan ziyaretçinin sohbeti hesabına kaydedilir ve her cihazında açılır. GitHub Pages kopyasında yardımcı girişsiz çalışır ve yanıtı ana siteden alır.
- Yayın denetimi `yardimci/index.html` sayfasını da doğrular; arama, bağlantı ve kayıt kuralları için 9 yeni test.

## 2026-12-22 — Yeni README vitrini

- Hareketli ZEHRA afişi, depodan hesaplanan sayı kartları, adın açılımını gösteren şerit ve yedi kademe yolu (`assets/readme/`, üreten: `scripts/readme_visuals.py`).
- Sitenin altı güncel ekran görüntüsü, altı özellik kartı ve doğrudan sayfalara giden düğmeler.
- Rozetler sadeleştirildi; Panteon seçkileri açılır bölümlere alındı; içindekilerdeki monograf bağlantısı düzeltildi.
- İngilizce README aynı düzeni kullanır.

## 2026-12-22 — ZEHRA marka kimliği

- Yeni ad: **ZEHRA — Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası**.
- Site amblemi, tarayıcı ikonu, menü, ana sayfa, başlıklar ve atıf bilgileri yenilendi.
- Türkçe ve İngilizce ana belgeler, ders gezinme metinleri ve belge üreticileri yeni adı kullanır.
- Depo yeni `bahattinyunus/zehra-university` adresine taşınmıştır; önceki UAOS okuma kayıtları ve yedekleri uyumludur.

## 2026-12-22 — Araştırma gündemi: 332 bölüm için güncel literatür

### İçerik

- **Araştırma gündemi**: 332 bölümün klasörüne `ARASTIRMA_GUNDEMI.md` eklendi. Her dosyada alanda
  2020'den beri en çok atıf alan on çalışma (yazarlar, dergi, yıl, atıf sayısı, açık erişim durumu, DOI),
  bölümün dört çekirdek kavramının yayın sayıları ve beş adımlı bir okuma rehberi var (toplam 3.316 çalışma).
- **05 kademe dersleri**: “Lisansüstü Literatür” derslerine beş çalışmalık “📚 Güncel Literatür Taraması” eklendi.
- **Bölüm rehberleri**: her `README.md` dosyasına üç çalışmalık “📡 Araştırma Gündemi” özeti eklendi.
- Kökte tüm bölümlerin dizini: `ARASTIRMA_GUNDEMI.md`. Veri kaynağı OpenAlex (CC0).

### Site (`web/`)

- **Araştırma** (`/arastirma`): fakülte fakülte güncel literatür; başlık, yazar, dergi ya da bölüm araması
  ve “yalnızca açık erişim” süzgeci.
- Bölüm sayfasında “Alanda şu an ne konuşuluyor?” bölümü ve araştırma nabzı; ana sayfada araştırma vitrini.

### Depo

- `scripts/fetch_research_digest.py`: kavramları Wikidata üzerinden OpenAlex'e eşler, listeleri derler
  (`assets/research/digest.json`); geniş kavramlar `scripts/data/research_overrides.txt` ile alt alana bağlanır.
- `scripts/weave_research_digest.py`: sayfaları ve blokları yazar; `--check` CI'da çalışır.
- `tests/test_research_digest.py`.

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
