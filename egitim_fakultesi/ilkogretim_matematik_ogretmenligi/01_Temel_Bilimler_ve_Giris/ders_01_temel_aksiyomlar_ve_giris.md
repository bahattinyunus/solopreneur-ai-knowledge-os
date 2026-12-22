[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 İlköğretim Matematik Öğretmenliği: Temel Aksiyomlar ve Kuramsal Giriş
### *İlköğretim Matematik Öğretmenliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Eğitim, bilgi aktarmaktan ibaret değil; öğrenenin düşünme kapasitesini özgürleştirmektir.” — **John Dewey***

Bu modül, **İlköğretim Matematik Öğretmenliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Öğrenen Merkezli Yapılandırma:** Öğrenmeyi aktif katılım, ön bilgi aktivasyonu ve anlamlı görevlerle desteklemek.
- **Yapıcı Hizalama (Constructive Alignment):** Öğrenme kazanımları, etkinlikler ve ölçme-değerlendirme araçlarını birbirine sıkı biçimde bağlamak.
- **Kapsayıcılık ve Farklılaştırma:** Her öğrencinin hız, gereksinim ve arka planına duyarlı evrensel tasarım (UDL) sunmak.

<!-- uaos:gorsel -->
![Abaküs](../../../assets/lessons/abacus.webp)

> **🔎 Kavram Odağı · Abaküs** — Abaküs, sayı boncuğu, çörkü veya eski adıyla mihsap, basit toplama ve çarpma işlemleri için kullanılan, aritmetik hesaplamaları yapmaya yardımcı bir alet. Boncukların sayılması şeklinde çalışır. İlköğretim sınıflarında matematik dersine yardımcı olması amacıyla da kullanılır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Abak%C3%BCs)
>
> *Görsel: Pearson Scott Foresman · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Abacus_(PSF).png)*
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

1. **Kavram Haritası:** *İlköğretim Matematik Öğretmenliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Madde Güçlüğü ve Ayırt Edicilik İndeksi

**Olay:** 100 öğrenciye uygulanan bir kesirler testinde öğrenciler toplam puana göre sıralanmış, üst ve alt %27'lik gruplar (27'şer öğrenci) ayrılmıştır. Bir maddeyi üst grupta 22, alt grupta 8 öğrenci doğru yanıtlamıştır. Madde güçlük indeksi $p = (D_ü + D_a) / (n_ü + n_a)$, ayırt edicilik indeksi $D = (D_ü - D_a) / n$ ile hesaplanır.

```python
# UAOS-ornek: madde-analizi
ust_dogru, alt_dogru, grup = 22, 8, 27
guclik = (ust_dogru + alt_dogru) / (2 * grup)
ayirt = (ust_dogru - alt_dogru) / grup
print(f"Güçlük (p): {guclik:.2f} | Ayırt edicilik (D): {ayirt:.2f}")
```

**Beklenen çıktı:** `Güçlük (p): 0.56 | Ayırt edicilik (D): 0.52`

### Sık yapılan hatalar

- Güçlük indeksini ters okumak: $p$ büyüdükçe madde kolaylaşır; 0,90 çok kolay bir maddedir.
- Düşük ayırt ediciliği yalnızca öğrenciye bağlamak: çeldiricilerin işlemesi, madde kökünün açıklığı ve cevap anahtarı da gözden geçirilmelidir.
- İndeksleri kazanımdan bağımsız yorumlamak: temel bir kazanımı yoklayan kolay madde, ayırt ediciliği düşük olsa da testte kalabilir.

### Uygulama görevi

Dört seçenekli bu maddede her çeldiricinin üst ve alt grupta kaç kez işaretlendiğini gösteren bir tablo kurgulayın. Üst grubun alt gruptan daha çok seçtiği bir çeldirici ne anlama gelir? Maddeyi yeniden yazın.

### Bu bölümün kaynakları

- Crocker, L. & Algina, J., *Introduction to Classical and Modern Test Theory*.
- Turgut, M. F. & Baykul, Y., *Eğitimde Ölçme ve Değerlendirme*.
