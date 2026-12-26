# 📁 Görüntü İşleme Laboratuvar ve Kod Örnekleri Rehberi

Bu klasörde **Görüntü İşleme** dersi kapsamında klasik bilgisayarla görme hattının temel yapı taşlarını (`OpenCV` ve `NumPy`) uygulamalı olarak gösteren iki Python betiği yer almaktadır: **Haar Cascade ile yüz algılama / Canny kenar tespiti** ve **HSV renk uzayında nesne filtreleme / kontur takibi**.

---

## 🎯 Laboratuvarın Öğrenme Çıktıları

Bu örnekleri çalıştırıp parametrelerini değiştirerek aşağıdaki yetkinlikleri kazanırsınız:

1. `BGR` renk uzayından **gri tonlama** (`GRAY`) ve **HSV** renk uzayına dönüşümün algoritmik gerekçesini açıklamak.
2. Haar Cascade sınıflandırıcısında `scaleFactor`, `minNeighbors` ve `minSize` parametrelerinin yanlış pozitif / yanlış negatif dengesine etkisini gözlemlemek.
3. Canny kenar dedektöründe alt ve üst histerezis eşiklerinin (`threshold1`, `threshold2`) gürültü ve kenar sürekliliği üzerindeki etkisini analiz etmek.
4. HSV maskeleme sonrasında morfolojik **aşındırma (`erode`)** ve **genişletme (`dilate`)** (açma / *opening* işlemi) ile gürültü temizleyip dış kontur (`findContours`) çıkarmak.

---

## ⚙️ Ön Koşullar ve Kurulum

- Python 3.8 veya üzeri
- Grafik arayüz desteği olan çalışma ortamı (`cv2.imshow` pencerelerinin açılabilmesi için)
- Canlı takip seçenekleri için çalışır durumda bir web kamerası (kamera indeksi `0`)

```bash
pip install opencv-python numpy
```

Kurulumu doğrulamak için:

```bash
python -c "import cv2, numpy; print('OpenCV:', cv2.__version__, 'NumPy:', numpy.__version__)"
```

---

## 📚 Dosya ve Fonksiyon Referansı

### 1. `yuz_algilama.py` — Yüz Algılama ve Canny Kenar Tespiti

| Fonksiyon | Parametreler | Davranış ve Çıktı |
| :--- | :--- | :--- |
| `yuz_algila_fotograf(dosya_yolu)` | `dosya_yolu: str` | Görüntüyü yükler, gri tonlamaya dönüştürür, `haarcascade_frontalface_default.xml` modeliyle yüzleri tespit eder, yeşil dikdörtgen ve `'Yuz'` etiketi çizer; sonucu ekranda gösterir ve **`yuz_algilama_sonuc.jpg`** olarak kaydeder. |
| `yuz_algila_kamera()` | — | `cv2.VideoCapture(0)` ile canlı görüntü alır, her karede yüz boyutunu (`Yuz (WxH)`) yazar. Çıkmak için **`q`** tuşuna basılır. |
| `kenar_bulma(dosya_yolu)` | `dosya_yolu: str` | Görüntüyü doğrudan gri tonlamada okur ve `cv2.Canny(img, 100, 200)` uygulayarak orijinal ve kenar pencerelerini yan yana gösterir. |

#### Temel Parametrelerin Analizi

- **`scaleFactor=1.1`:** Her piramit basamağında görüntünün %10 küçültüldüğünü gösterir. Küçük değer (ör. `1.05`) doğruluğu artırır ancak işlem süresini uzatır; büyük değer (ör. `1.3`) hızlandırır fakat küçük veya orta boy yüzleri kaçırabilir.
- **`minNeighbors=5`:** Bir aday dikdörtgenin yüz kabul edilmesi için çevresinde kaç komşu tespit gerektiğini belirler. Değer büyüdükçe yanlış pozitifler azalır; aşırı büyütülürse gerçek yüzler elenebilir.
- **`minSize=(30, 30)`:** Piksel cinsinden en küçük yüz boyutu sınırıdır. Uzak kalabalık fotoğraflarında düşürülmesi gerekebilir.
- **`cv2.Canny(img, 100, 200)`:** 200 üstü gradyanlar kesin kenar, 100 altı kesin kenar-dışı sayılır; arada kalanlar yalnızca güçlü bir kenara bağlıysa korunur (*histerezis eşikleme*).

---

### 2. `renk_filtreleme.py` — HSV Renk Filtreleme ve Kontur Takibi

| Fonksiyon | Parametreler | Davranış ve Çıktı |
| :--- | :--- | :--- |
| `renk_filtreleme_hsv(dosya_yolu, renk='kirmizi')` | `dosya_yolu: str`, `renk: 'kirmizi' \| 'yesil' \| 'mavi'` | Görüntüyü `BGR → HSV` dönüştürür, `cv2.inRange` ile ikili maske üretir, `cv2.bitwise_and` ile yalnızca hedef rengi görünür kılar ve 3 pencere (`Orijinal`, `Renk Maskesi`, filtre sonucu) açar. |
| `renk_takibi_kamera(renk='kirmizi')` | `renk: 'kirmizi' \| 'yesil' \| 'mavi'` | Canlı akışta HSV maskesini `erode(iterations=2)` ve `dilate(iterations=2)` ile gürültüden arındırır, `cv2.RETR_EXTERNAL` ve `cv2.CHAIN_APPROX_SIMPLE` ile en büyük dış konturu bulur; alanı **`> 100` px²** ise sınırlayıcı kutu çizer. |

#### OpenCV HSV Aralık Tablosu (Betikte Tanımlı Değerler)

OpenCV'de Ton (*Hue*) kanalı `0–360°` yerine 8-bit sığması için **`0–179`** aralığında ölçeklenir; `S` ve `V` kanalları `0–255` arasındadır.

| Renk Anahtarı | Alt Sınır `[H, S, V]` | Üst Sınır `[H, S, V]` | Pratik Not |
| :--- | :--- | :--- | :--- |
| `'kirmizi'` | `[0, 50, 50]` | `[10, 255, 255]` | Kırmızı tonları `H` ekseninin iki ucuna (`0–10` ve `170–179`) yayılır; betik yalnızca alt bandı kullanır. |
| `'yesil'` | `[40, 50, 50]` | `[80, 255, 255]` | Aydınlık ortamda sarı-yeşil arka planlar maskeye sızabilir; alt `S` sınırını yükseltmek seçiciliği artırır. |
| `'mavi'` | `[100, 50, 50]` | `[130, 255, 255]` | Kot kumaş veya koyu lacivert gölgelerde `V` alt sınırı ayarlanmalıdır. |

---

## 🚀 Çalıştırma Adımları

Klasör içindeyken etkileşimli menüyle çalıştırma:

```bash
python yuz_algilama.py
python renk_filtreleme.py
```

Doğrudan fonksiyon olarak içe aktarma:

```python
from yuz_algilama import yuz_algila_fotograf, yuz_algila_kamera, kenar_bulma
from renk_filtreleme import renk_filtreleme_hsv, renk_takibi_kamera

# Statik fotoğraf üzerinde testler
yuz_algila_fotograf("ornek_portre.jpg")
kenar_bulma("ornek_portre.jpg")
renk_filtreleme_hsv("ornek_nesneler.jpg", renk="mavi")

# Canlı kamera uygulamaları (kapatmak için 'q' tuşu)
yuz_algila_kamera()
renk_takibi_kamera(renk="yesil")
```

---

## 🔬 Önerilen Laboratuvar Deneyleri ve Alıştırmalar

1. **Yanlış Pozitif / Hız Deneyi:** Aynı grup fotoğrafında `yuz_algila_fotograf` fonksiyonunu `(scaleFactor=1.05, minNeighbors=3)`, `(1.1, 5)` ve `(1.3, 8)` değerleriyle çalıştırıp tespit edilen yüz sayısını ve `time.perf_counter()` süresini tabloya kaydedin.
2. **Çift Kırmızı Bandı İyileştirmesi:** `renk_filtreleme.py` dosyasına `[170, 50, 50] – [179, 255, 255]` ikinci kırmızı maskesini ekleyip `cv2.bitwise_or` ile birleştirerek pembe/bordo kırmızı nesnelerdeki iyileşmeyi ölçün.
3. **Canny Ön Yumuşatma:** `kenar_bulma` fonksiyonunda `cv2.Canny` öncesine `cv2.GaussianBlur(img, (5, 5), 0)` ekleyerek gürültü azalmasını öncesi/sonrası karşılaştırın.
4. **Çoklu Nesne Takibi:** `renk_takibi_kamera` içindeki yalnızca en büyük konturu seçen mantığı değiştirip alanı `> 500` px² olan tüm konturları numaralandırın.
5. **Modern Kıyaslama (İleri Alıştırma):** Aynı test görüntülerinde Haar Cascade ile OpenCV DNN / MediaPipe yüz algılayıcıyı profil/yan açı ve düşük ışık altında karşılaştırın.

---

## ⚠️ Sorun Giderme ve Önemli Notlar

- **`Hata: Kamera açılamadı!`:** Başka bir uygulama kamerayı kullanıyor olabilir veya işletim sistemi kamera izni kapalıdır. Harici USB kamerada `VideoCapture(1)` denenmelidir.
- **`dosya bulunamadı!`:** Dosya yolunda Türkçe karakter veya boşluk varsa tam yol verin; OpenCV Windows'ta bazı Unicode yollarda `cv2.imread` ile `None` döndürebilir (`np.fromfile` + `cv2.imdecode` alternatif olarak kullanılabilir).
- **Sunucu / Headless Ortamlar:** Grafik penceresi olmayan sistemlerde `cv2.imshow` hata verir; sonuçları `cv2.imwrite` ile diske yazıp inceleyin.

---

## 📚 Kaynakça

- Bradski, G., & Kaehler, A. (2016). *Learning OpenCV 3: Computer Vision in C++ with the OpenCV Library*. O'Reilly Media.
- Viola, P., & Jones, M. (2001). Rapid object detection using a boosted cascade of simple features. *IEEE CVPR*.
- Canny, J. (1986). A computational approach to edge detection. *IEEE Transactions on Pattern Analysis and Machine Intelligence*, PAMI-8(6), 679–698.
- Gonzalez, R. C., & Woods, R. E. (2018). *Digital Image Processing* (4th ed.). Pearson.
- OpenCV Documentation. *Image Processing & Object Detection Modules*. https://docs.opencv.org/
