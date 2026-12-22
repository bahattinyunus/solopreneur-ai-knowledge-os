# Değişiklik Günlüğü

Bu dosya, deponun ve canlı sitenin öne çıkan değişikliklerini tarih sırasıyla tutar.
İçerik eklemelerinin tam dökümü için `git log` kullanın.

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
