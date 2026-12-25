# ZEHRA telefon uygulaması

ZEHRA'nın Android ve iOS için telefon uygulaması (Expo Router, NativeWind). Fakülteleri, bölümleri ve dersleri telefonda okutur; ders ilerlemesini cihazda saklar.

## Nasıl çalışır

- Uygulama kataloğu ve ders metinlerini ZEHRA sitesinin herkese açık uç noktalarından okur (`/api/public/faculties`, `departments`, `department-search`, `lessons`). İstemci `lib/api.gen.ts` içinde üretilmiştir; elle düzenlenmez.
- İlerleme, sitedeki ile aynı biçimde tutulur (`lib/progress-core.ts`).
- Google ile giriş ve siteyle ortak ilerleme henüz eklenmedi.

## Geliştirme

```
bun install
bunx expo start
```

Testler: `bun test`

## Notlar

- Bu klasör github.io sitesinin derlemesine dahil değildir; site `apps/web/` klasöründen derlenir.
- `components/lovable-*` dosyaları Lovable önizlemesi içindir; uygulamanın kendi ekranları `app/` altındadır.
