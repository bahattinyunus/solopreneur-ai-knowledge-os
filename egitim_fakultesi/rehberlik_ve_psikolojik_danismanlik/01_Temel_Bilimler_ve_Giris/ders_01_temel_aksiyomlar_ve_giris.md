[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Rehberlik ve Psikolojik Danışmanlık: Temel Aksiyomlar ve Kuramsal Giriş
### *Rehberlik ve Psikolojik Danışmanlık · Kademe 01 Ders ve Uygulama Modülü*

> *“Eğitim, bilgi aktarmaktan ibaret değil; öğrenenin düşünme kapasitesini özgürleştirmektir.” — **John Dewey***

Bu modül, **Rehberlik ve Psikolojik Danışmanlık** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Öğrenen Merkezli Yapılandırma:** Öğrenmeyi aktif katılım, ön bilgi aktivasyonu ve anlamlı görevlerle desteklemek.
- **Yapıcı Hizalama (Constructive Alignment):** Öğrenme kazanımları, etkinlikler ve ölçme-değerlendirme araçlarını birbirine sıkı biçimde bağlamak.
- **Kapsayıcılık ve Farklılaştırma:** Her öğrencinin hız, gereksinim ve arka planına duyarlı evrensel tasarım (UDL) sunmak.

<!-- uaos:gorsel -->
![Maslow teorisi](../../../assets/lessons/maslow_s_hierarchy_of_needs.webp)

> **🔎 Kavram Odağı · Maslow teorisi** — Maslow teorisi veya Maslow'un ihtiyaçlar hiyerarşisi, Amerikalı psikolog Abraham Maslow tarafından 1943 yılında yayınlanmış bir çalışmada ortaya atılmış ve sonrasında geliştirilmiş bir insan psikolojisi teorisidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Maslow_teorisi)
>
> *Görsel: Hamish.croker · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Maslow%27s_Hierarchy_of_Needs_Diagram.png)*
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

1. **Kavram Haritası:** *Rehberlik ve Psikolojik Danışmanlık* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Ham Puanı Standart Puana Çevirme: z ve T Puanı

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir; bireysel değerlendirme ya da öneri değildir.

**Olay:** Bir öğrenci, norm grubu ortalaması 28 ve standart sapması 6 olan bir ölçekten 34 ham puan almıştır. z puanı ham puanın ortalamadan kaç standart sapma uzakta olduğunu gösterir; T puanı $50 + 10z$ ile elde edilir. Puanlar normal dağılıyorsa yüzdelik sırayı da bulun.

```python
# UAOS-ornek: t-puani
from statistics import NormalDist
ham, ort, ss = 34, 28, 6
z = (ham - ort) / ss
print(f"z: {z:.2f} | T: {50 + 10 * z:.0f} | Yüzdelik: {NormalDist().cdf(z) * 100:.1f}")
```

**Beklenen çıktı:** `z: 1.00 | T: 60 | Yüzdelik: 84.1`

### Sık yapılan hatalar

- Yüzdeliği doğru yanıt yüzdesi sanmak: 84. yüzdelik, norm grubunun %84'ünden yüksek puan demektir; soruların %84'ünün doğru yanıtlandığı anlamına gelmez.
- Tek puanla karar vermek: ölçme hatası nedeniyle puan bir aralık olarak yorumlanır ve görüşme, gözlem gibi diğer bilgilerle birleştirilir.

### Uygulama görevi

Ölçümün standart hatası 3 puan ise öğrencinin gerçek puanı için %95 güven aralığını ham puan ve T puanı cinsinden yazın. Sonucu veliye nasıl açıklayacağınızı iki cümleyle kurgulayın.

### Bu bölümün kaynakları

- Anastasi, A. & Urbina, S., *Psychological Testing*.
- Cohen, R. J. & Swerdlik, M. E., *Psychological Testing and Assessment*.
