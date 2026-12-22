[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Psikoloji: Temel Aksiyomlar ve Kuramsal Giriş
### *Psikoloji · Kademe 01 Ders ve Uygulama Modülü*

> *“Kendini tanımak ve toplumu anlamak, geçmişin hafızasıyla geleceğin muhakemesini birleştirir.” — **İbn-i Haldun***

Bu modül, **Psikoloji** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Birincil Kaynak ve Bağlamsallaştırma:** Metin, artefakt, saha verisi ve davranış olgusunu kendi tarihsel-toplumsal bağlamında okumak.
- **Yöntemsel Çoğulculuk:** Nitel derinlik (etnografi, arşiv, mülakat) ile nicel kanıtı (anket, istatistik, CBS) dengeli birleştirmek.
- **Etik ve Refleksivite:** Araştırmacının kendi varsayımlarını ve katılımcı haklarını şeffaf biçimde gözetmek.

<!-- uaos:gorsel -->
![İnsan beyni](../../../assets/lessons/human_brain.webp)

> **🔎 Kavram Odağı · İnsan beyni** — İnsan beyni, insan sinir sisteminin merkezi organıdır ve omurilikle birlikte merkezi sinir sistemini oluşturur. İnsan beyni, kraniyal sinirler ve omurilik sayesinde merkezî sinir sistemini kontrol eder, çevresel sinir sistemini yönetir ve hemen hemen insanın tüm işlevlerini düzenler. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C4%B0nsan_beyni)
>
> *Görsel: Jensflorian · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Brain_autopsy_lateral_view.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Ölçüm Güvenilirliği (Cronbach $\alpha$)
Ölçek maddelerinin iç tutarlılık ölçütü.

$$\alpha = \frac{k}{k-1}\left(1 - \frac{\sum_{i=1}^k \sigma_i^2}{\sigma_T^2}\right)$$

### Üçgenleme İlkesi
Farklı veri kaynakları, yöntemler ve kuramlarla bulguyu çapraz doğrulama.

### Dönemsel Bağlam İlkesi
Geçmiş olguları günümüz değer yargılarıyla anakronik biçimde yargılamaktan kaçınma.

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Araştırma Sorusu & Kuram"] --> B["Kaynak / Saha / Katılımcı"]
    B --> C["Nitel & Nicel Veri Toplama"]
    C --> D["Kodlama, İstatistik & Üçgenleme"]
    D --> E["Bağlamsal Yorum & Sentez"]
    E -->|"Yeni Sorular"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Psikoloji* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **J. W. Creswell & J. D. Creswell** — *Research Design*: Nitel, nicel ve karma araştırma metodolojisi.
- **İbn-i Haldun** — *Mukaddime*: Tarih, toplum ve medeniyet analizinin klasiği.
- **E. H. Carr** — *What Is History?*: Tarih yazımı ve kaynak eleştirisi.
- **C. Geertz** — *The Interpretation of Cultures*: Kültürel analiz ve yoğun betimleme.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Betimsel İstatistik ve z Puanı

**Veri:** Sekiz katılımcının bir dikkat testindeki puanları 12, 15, 9, 18, 14, 11, 16 ve 13'tür. Örneklem ortalamasını ve standart sapmasını bulun; 18 puan alan katılımcının z puanını ve puanlar normal dağılıyorsa yaklaşık yüzdelik sırasını hesaplayın.

```python
# UAOS-ornek: z-puani
from statistics import NormalDist, mean, stdev
puanlar = [12, 15, 9, 18, 14, 11, 16, 13]
ort, ss = mean(puanlar), stdev(puanlar)
z = (18 - ort) / ss
print(f"Ortalama: {ort:.2f} | SS: {ss:.2f} | z: {z:.2f} | Yüzdelik: {NormalDist().cdf(z) * 100:.1f}")
```

**Beklenen çıktı:** `Ortalama: 13.50 | SS: 2.88 | z: 1.56 | Yüzdelik: 94.1`

### Sık yapılan hatalar

- Anakütle ve örneklem standart sapmasını karıştırmak: örneklemde payda $n-1$'dir.
- Normallik varsayımını denetlemeden yüzdelik vermek: sekiz gözlemle normal dağılım iddiası zayıftır; yüzdelik yalnızca yaklaşık bir okumadır.
- z puanını klinik tanı gibi yorumlamak: tek bir testteki göreli konum, norm grubu ve ölçme hatası bilinmeden bireysel karar için yeterli değildir.

### Uygulama görevi

Aynı veriye 30 puanlık bir aykırı değer ekleyin. Ortalama, medyan ve standart sapmanın nasıl değiştiğini raporlayın; hangi merkezi eğilim ölçüsünü tercih edersiniz, neden?

### Bu bölümün kaynakları

- Gravetter, F. J. & Wallnau, L. B., *Statistics for the Behavioral Sciences*.
- Field, A., *Discovering Statistics*.
