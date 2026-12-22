[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Fen Bilgisi Öğretmenliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Fen Bilgisi Öğretmenliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Eğitim, bilgi aktarmaktan ibaret değil; öğrenenin düşünme kapasitesini özgürleştirmektir.” — **John Dewey***

Bu modül, **Fen Bilgisi Öğretmenliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Öğrenen Merkezli Yapılandırma:** Öğrenmeyi aktif katılım, ön bilgi aktivasyonu ve anlamlı görevlerle desteklemek.
- **Yapıcı Hizalama (Constructive Alignment):** Öğrenme kazanımları, etkinlikler ve ölçme-değerlendirme araçlarını birbirine sıkı biçimde bağlamak.
- **Kapsayıcılık ve Farklılaştırma:** Her öğrencinin hız, gereksinim ve arka planına duyarlı evrensel tasarım (UDL) sunmak.

<!-- uaos:gorsel -->
![Mikroskop](../../../assets/lessons/microscope.webp)

> **🔎 Kavram Odağı · Mikroskop** — Mikroskop (Yunanca: μικρός mikrós, "küçük"; σκοπεῖν skopeîn, "görüntü"), çıplak gözle görülemeyecek kadar küçük cisimlerin birkaç çeşit mercek yardımıyla büyütülerek görüntüsünün incelenmesini sağlayan bir alettir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Mikroskop)
>
> *Görsel: Ann 2000 · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ukrainian_microscope_(cropped).jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Yakınsal Gelişim Alanı (Vygotsky)
Öğrenen en hızlı, bağımsız düzeyi ile rehberli düzeyi arasındaki alanda ilerler.

### Ebbinghaus Unutma Eğrisi
Aralıklı tekrar ve geri çağırma pratiği kalıcılığı üstel artırır.

$$R(t) = e^{-t / S}$$

### Geri Bildirim İlkesi
Zamanında, özgül ve geliştirici geri bildirim notlamadan daha yüksek öğrenme etkisi yaratır.

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Kazanım & Öğrenen Analizi"] --> B["Ders Planı & Materyal (UDL)"]
    B --> C["Aktif Öğretim Uygulaması"]
    C --> D["Biçimlendirici Ölçme & Rubrik"]
    D --> E["Geri Bildirim & Yansıtma"]
    E -->|"Farklılaştırma"| B
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Fen Bilgisi Öğretmenliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **J. Biggs & C. Tang** — *Teaching for Quality Learning at University*: Yapıcı hizalama standardı.
- **R. E. Slavin** — *Educational Psychology*: Gelişim, öğrenme ve sınıf uygulaması.
- **G. Wiggins & J. McTighe** — *Understanding by Design*: Geri yönlü öğretim tasarımı.
- **C. A. Tomlinson** — *The Differentiated Classroom*: Farklılaştırılmış öğretim pratiği.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Basit Sarkaç Deneyi: Ortalama, Belirsizlik ve Yer Çekimi İvmesi

**Olay:** Uzunluğu 1,000 m olan bir sarkacın periyodu beş kez ölçülmüştür: 2,01; 1,98; 2,03; 2,00; 1,99 s. Küçük açılarda $T = 2\pi\sqrt{L/g}$ olduğundan $g = 4\pi^2 L / T^2$'dir. Ortalama periyodu, ortalamanın standart hatasını ve yer çekimi ivmesini hesaplayın.

```python
# UAOS-ornek: sarkac
from math import pi
from statistics import mean, stdev
olcum, uzunluk = [2.01, 1.98, 2.03, 2.00, 1.99], 1.000
ort = mean(olcum)
hata = stdev(olcum) / len(olcum) ** 0.5
g = 4 * pi ** 2 * uzunluk / ort ** 2
print(f"T: {ort:.3f} ± {hata:.3f} s | g: {g:.2f} m/s² | Kabul edilen değerden sapma: %{abs(g - 9.81) / 9.81 * 100:.1f}")
```

**Beklenen çıktı:** `T: 2.002 ± 0.009 s | g: 9.85 m/s² | Kabul edilen değerden sapma: %0.4`

### Sık yapılan hatalar

- Tek salınımı ölçmek: tepki süresi hatası büyük kalır; on salınımın süresi ölçülüp ona bölünürse belirsizlik küçülür.
- Büyük genlikle salındırmak: bağıntı küçük açılar için geçerlidir; genlik büyüdükçe periyot uzar ve sistematik hata oluşur.

### Uygulama görevi

Dört farklı uzunlukta ölçüm alıp $T^2$–$L$ grafiği çizdirin ve $g$ değerini eğimden bulun. Öğrencilerin tek ölçümle yetinmesini önleyecek bir deney yönergesi yazın.

### Bu bölümün kaynakları

- Taylor, J. R., *An Introduction to Error Analysis: The Study of Uncertainties in Physical Measurements*.
- Halliday, D., Resnick, R. & Walker, J., *Fundamentals of Physics*.
