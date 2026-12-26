# 📁 Betik Dilleri Kod Örnekleri — Otomasyon, Web ve Kabuk Laboratuvar Rehberi

Bu laboratuvar rehberi, **Betik Dilleri** dersinde geliştirilen Python otomasyon, web kazıma (*web scraping*) ve Bash kabuk (*shell*) betiklerini; kod yapısı, platform uyumluluğu, hata yönetimi, güvenlik/etik riskleri ve uygulamalı geliştirme görevleriyle birlikte açıklar.

---

## 1. Klasör İçeriği ve Bileşen Envanteri

| Dosya | Dil / Çalışma Ortamı | Tanımlı Fonksiyonlar / Bölümler | Harici Bağımlılık |
| :--- | :--- | :--- | :--- |
| `otomasyon_ornekleri.py` | Python 3 | `dosya_organize_et(klasor_yolu)`, `log_tut(metin, dosya_adi="log.txt")`, `toplu_dosya_degistir(klasor_yolu, eski_metin, yeni_metin)` | Yok (yalnızca `os`, `shutil`, `datetime`) |
| `web_scraping_ornegi.py` | Python 3 | `basit_web_scraping(url)`, `haber_basliklari_cek(url="https://www.example.com")` | `requests`, `beautifulsoup4` |
| `bash_ornekleri.sh` | Bash (`#!/bin/bash`) | Değişkenler, koşullu ifadeler, `for` döngüsü, dosya testi, `topla()` fonksiyonu, sistem bilgisi ve `.py` listeleme | POSIX araçları (`du`, `cut`, `whoami`, `pwd`, `date`, `ls`) |

---

## 2. Kurulum ve Çalıştırma İş Akışı

### 2.1. Python Sanal Ortamı ve Bağımlılık Kurulumu
Küresel Python ortamını kirletmemek için yalıtılmış bir sanal ortam (*virtual environment*) kullanılması önerilir:

**Windows PowerShell:**
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install requests beautifulsoup4
python .\otomasyon_ornekleri.py
python .\web_scraping_ornegi.py
```

**Linux / macOS / Git Bash:**
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install requests beautifulsoup4
python3 otomasyon_ornekleri.py
python3 web_scraping_ornegi.py
```

### 2.2. Bash Betiğini Çalıştırma
```bash
chmod +x bash_ornekleri.sh
./bash_ornekleri.sh
```

> **Windows Notu (WSL / Git Bash ve Satır Sonları):** `bash_ornekleri.sh` dosyası doğrudan Windows PowerShell/CMD içinde çalışmaz; **Git Bash** veya **WSL** gerektirir. Eğer dosya Windows’ta `CRLF` (`\r\n`) satır sonuyla kaydedildiyse `/bin/bash^M: bad interpreter` hatası alınabilir. Bu durumda `dos2unix bash_ornekleri.sh` veya `sed -i 's/\r$//' bash_ornekleri.sh` komutuyla `LF` biçimine dönüştürünüz.

---

## 3. Betik Bazlı Teknik İnceleme ve Güvenlik/Mühendislik Analizi

### 3.1. `otomasyon_ornekleri.py` — Dosya Yönetimi ve Günlükleme

1. **`dosya_organize_et(klasor_yolu)`:**
   - Hedef dizinde `Resimler`, `Videolar`, `Belgeler`, `Kodlar` ve `Arsivler` alt klasörlerini yoksa oluşturur.
   - `os.path.splitext(dosya)[1].lower()` kullanarak uzantıları büyük/küçük harf duyarsız karşılaştırır ve eşleşen dosyaları `shutil.move` ile ilgili alt klasöre taşır.
   - **Dikkat Edilmesi Gereken Riskler:**
     - **Üzerine Yazma Riski:** Hedef alt klasörde aynı isimde bir dosya zaten varsa `shutil.move` sessizce üzerine yazabilir veya platforma bağlı `shutil.Error` fırlatabilir. Gerçek kullanımda taşıma öncesi hedef kontrolü ve benzersiz isim üretimi eklenmelidir.
     - **Geri Alma / *Dry-Run* Eksikliği:** Otomasyon betiği çalıştırılmadan önce `--dry-run` (önizleme) moduyla hangi dosyanın nereye taşınacağını ekrana yazdırmak veri kaybını önler.
     - **Kendi Kendini Taşıma Tehlikesi:** `.py` dosyalarının bulunduğu bir klasörde çalıştırıldığında betiğin kendisi de `Kodlar/` altına taşınabilir!

2. **`log_tut(metin, dosya_adi="log.txt")`:**
   - Zaman damgasını `YYYY-MM-DD HH:MM:SS` biçiminde üretir ve `encoding="utf-8"` ile ekleme (`"a"`) modunda dosyaya yazar.
   - **Mühendislik İyileştirmesi:** Üretim betiklerinde el yapımı dosya yazma yerine Python’ın standart **`logging`** modülü (log seviyeleri: `INFO`, `WARNING`, `ERROR` ve `RotatingFileHandler`) tercih edilmelidir.

3. **`toplu_dosya_degistir(klasor_yolu, eski_metin, yeni_metin)`:**
   - `os.walk` ile tüm alt dizinleri özyinelemeli tarar; yalnızca `.txt` ve `.md` dosyalarında `str.replace` ile metin değiştirir ve `try/except Exception` ile tekil hatalarda diğer dosyaların işlenmesine devam eder.
   - **Dikkat Edilmesi Gereken Riskler:**
     - Dosyalar **yerinde** güncellenir; yanlış bir arama dizgisi yüzlerce dosyayı tek seferde bozabilir. Çalıştırmadan önce mutlaka Git sürüm kontrolü veya yedek klasör kullanınız.
     - `eski_metin` büyük/küçük harfe duyarlıdır ve kısmi kelime eşleşmesi yapabilir (ör. `"test"` değiştirildiğinde `"unittest"` de bozulabilir).

*(Not: Dosyanın `__main__` bloğu güvenlik nedeniyle `dosya_organize_et(...)` çağrısını yorum satırında tutar; yalnızca test amaçlı geçici bir kopya klasörde deneyiniz.)*

---

### 3.2. `web_scraping_ornegi.py` — HTTP İstekleri ve HTML Ayrıştırma

- **Bağımlılık Kontrolü:** `requests` ve `bs4` içe aktarma bloğu `try/except ImportError` ile sarılmıştır; eksik kütüphane durumunda kullanıcıya kurulum komutunu gösterip `exit(1)` ile çıkar.
- **`basit_web_scraping(url)`:**
  - `requests.get(url, timeout=5)` ile ağ askıda kalmalarına karşı zaman aşımı tanımlar ve `response.raise_for_status()` ile 4xx/5xx HTTP durum kodlarını istisnaya dönüştürür.
  - `BeautifulSoup(response.content, 'html.parser')` kullanarak ham baytlardan HTML ayrıştırır (Türkçe karakter kodlamasını sunucu bilgisinden çözmek için `response.text` yerine `response.content` kullanımı mantıklıdır) ve `h1`, `h2`, `h3` başlık metinlerini listeler.
- **`haber_basliklari_cek(url="https://www.example.com")`:** Çekilen başlıkların ilk 10 tanesini numaralandırarak yazdırır.

#### Yasal, Etik ve Teknik Web Kazıma İlkeleri
1. **`robots.txt` ve Kullanım Koşulları:** Herhangi bir siteden veri çekmeden önce `https://hedef-site/robots.txt` dosyası ve yasal kullanım şartları kontrol edilir; `Disallow` edilen yollar taranmaz.
2. **İstek Hızı Sınırlama (*Rate Limiting*):** Sunucuya yük bindirmemek için istekler arasında gecikme (`time.sleep`) bırakılır ve tanımlayıcı bir `User-Agent` başlığı gönderilir.
3. **Kişisel Veri ve KVKK:** Kişisel verilerin (ad, e-posta, telefon, profil görseli) izinsiz kazınması ve depolanması **6698 sayılı KVKK** ve telif mevzuatı kapsamında hukuki sorumluluk doğurur.
4. **JavaScript ile Üretilen Sayfalar:** `requests` yalnızca sunucunun döndürdüğü ilk HTML yanıtını alır; istemci tarafında (SPA/React) dinamik oluşturulan içerikler görünmez. Resmi bir **JSON API** varsa daima kazıma yerine API tercih edilmelidir.

---

### 3.3. `bash_ornekleri.sh` — Kabuk Betiği Temelleri

Betik; değişken atama (`ISIM`, `YAS`), sayısal karşılaştırma (`[ $SAYI -gt 5 ]`), aralık döngüsü (`for i in {1..5}`), dosya varlık kontrolü (`[ -f "$DOSYA" ]`), komut yer değiştirme (`$(du -h ...)`, `$(whoami)`, `$(pwd)`, `$(date)`), fonksiyon tanımı (`topla()`) ve hata çıktısını bastırarak dosya listeleme (`ls -lh *.py 2>/dev/null || ...`) kalıplarını sergiler.

#### Mühendislik ve Kabuk Güvenliği Notları
- **Büyük/Küçük Harf Duyarlılığı:** Betik `DOSYA="readme.md"` kontrolünü yapar. Windows dosya sistemi duyarsız olduğu için `README.md` dosyasını bulabilir; ancak **Linux dosya sistemleri büyük/küçük harfe duyarlıdır** ve bu klasördeki gerçek dosya adı `README.md` olduğundan `readme.md bulunamadı` çıktısı üretir.
- **Tırnaklama (*Quoting*):** `[ $SAYI -gt 5 ]` ve `$(du -h $DOSYA ...)` gibi ifadelerde değişkenleri çift tırnak içine almak (`"$SAYI"`, `"$DOSYA"`) boşluk veya özel karakter içeren dosya adlarında kırılmayı önler.
- **Güvenli Kabuk Başlığı:** Gerçek üretim betiklerinin başına genellikle `set -euo pipefail` eklenir (hata durumunda dur, tanımsız değişkende uyar, boru hattı hatalarını yakala).

---

## 4. Laboratuvar Uygulama Ödevleri

1. **Güvenli Dosya Düzenleyici:** `otomasyon_ornekleri.py` içindeki `dosya_organize_et` fonksiyonuna `dry_run=True` parametresi, dosya çakışması durumunda `_1`, `_2` soneki ve `.py` betiğinin kendisini atlama koruması ekleyiniz (yalnızca geçici bir test klasöründe deneyiniz).
2. **`logging` Modülüne Geçiş:** `log_tut` fonksiyonunu Python’ın standart `logging` modülünü kullanacak biçimde yeniden tasarlayıp `INFO` ve `ERROR` kayıtlarını biçimlendirilmiş olarak dosyaya yazdırınız.
3. **`robots.txt` Denetleyici:** `web_scraping_ornegi.py` içine `urllib.robotparser.RobotFileParser` kullanarak bir URL’yi çekmeden önce izin kontrolü yapan yardımcı bir fonksiyon ekleyiniz.
4. **Bash Hata Yakalama ve Parametre Alma:** `bash_ornekleri.sh` içindeki `topla` fonksiyonunu argüman sayısını kontrol eden, çift tırnaklı ve `README.md` dosya adını doğru tanıyan bir CLI betiğine dönüştürünüz.
5. **Çoklu Araç Boru Hattı:** `examples/` klasöründeki `.py` dosyalarının satır sayısını Bash (`wc -l`) ile ölçüp tarih damgasıyla bir rapora yazan kısa bir otomasyon betiği geliştiriniz.

---

## 5. Öz Değerlendirme Kontrol Listesi

- [ ] `otomasyon_ornekleri.py` içindeki dosya taşıma ve toplu değiştirme işlemlerinde yedek/dry-run gereksinimini anlıyorum.
- [ ] `web_scraping_ornegi.py` çalıştırırken `timeout`, HTTP durum kontrolü, `robots.txt` ve KVKK sınırlarını uygulayabiliyorum.
- [ ] Windows (PowerShell / Git Bash / WSL) ile Linux arasında `CRLF/LF` satır sonu ve dosya adı büyük/küçük harf farkını yönetebiliyorum.
- [ ] Bash’te değişken tırnaklamanın ve `set -euo pipefail` kullanımının neden kritik olduğunu açıklayabiliyorum.

---

## 📚 Kaynakça

- Sweigart, A. (2019). *Automate the Boring Stuff with Python* (2nd ed.). No Starch Press.
- Mitchell, R. (2018). *Web Scraping with Python: Collecting More Data from the Modern Web* (2nd ed.). O’Reilly Media.
- Shotts, W. (2019). *The Linux Command Line: A Complete Introduction* (2nd ed.). No Starch Press.
- Python Software Foundation. (2024). *Python 3 Standard Library — `os`, `shutil`, `logging`, `urllib.robotparser`*.
- Requests & Beautiful Soup Documentation. (2024). *Requests: HTTP for Humans* & *Beautiful Soup 4 Documentation*.
- 6698 Sayılı Kişisel Verilerin Korunması Kanunu (KVKK). (2016). *T.C. Resmî Gazete*, 29677.
