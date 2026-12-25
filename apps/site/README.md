# ZEHRA sitesi (hesaplı sürüm)

ZEHRA'nın Lovable üzerinde çalışan sitesinin kodu: https://zehra-study-compass.lovable.app

`apps/web/` klasöründeki github.io sürümünden farkı sunucu tarafının olmasıdır:

- Google ile giriş, kullanıcı paneli, profil ve ilerlemenin hesapta saklanması (Lovable Cloud).
- Yardımcının yanıt verdiği uç nokta (`/api/yardimci`).
- github.io sürümünün girişini sağlayan köprü sayfası (`/kopru`) ve hesap uç noktaları (`src/routes/api/public/`).
- Telefon uygulamasının (`apps/mobile/`) okuduğu katalog ve ders uç noktaları.

## Geliştirme

```
bun install
bun run dev
bunx vitest run
```

`.env` yalnızca herkese açık kimlikleri içerir. Yardımcı ve hesap işlemleri, Lovable Cloud tarafında tutulan gizli anahtarlar olmadan bu depodan tek başına çalışmaz.

## Notlar

- Bu klasör Lovable projesinin bir kopyasıdır; kaynak Lovable projesidir ve kopya oradan gönderilerek yenilenir.
- Katalog verisi (`src/data/`) `scripts/generate-catalog.py` ile depo içeriğinden üretilir; elle düzenlenmez.
