# Güvenlik

## Açık bildirme

Sitede, telefon uygulamasında ya da depodaki araçlarda bir güvenlik açığı bulduysanız lütfen herkese açık bir kayıt (issue) açmayın. Bunun yerine deponun **Security → Report a vulnerability** bağlantısından özel bildirim gönderin:

https://github.com/bahattinyunus/zehra-university/security/advisories/new

Bildirimde açığın nerede olduğunu, nasıl yinelendiğini ve olası etkisini yazmanız yeterlidir.

## Kapsam

- `apps/site`: hesaplı site (giriş, kullanıcı paneli, hesap verileri, yardımcı).
- `apps/web`: github.io üzerinde yayınlanan statik site.
- `apps/mobile`: telefon uygulaması.
- `scripts/` ve `.github/workflows/`: depo araçları ve otomatik denetimler.

Ders metinlerindeki bilgi hataları güvenlik açığı değildir; onlar için içerik önerisi şablonunu kullanın.

## Depoda gizli bilgi tutulmaz

Depodaki `.env` dosyaları yalnızca herkese açık kimlikleri içerir. Gizli bir anahtarın depoya girdiğini fark ederseniz bunu da yukarıdaki yoldan bildirin.
