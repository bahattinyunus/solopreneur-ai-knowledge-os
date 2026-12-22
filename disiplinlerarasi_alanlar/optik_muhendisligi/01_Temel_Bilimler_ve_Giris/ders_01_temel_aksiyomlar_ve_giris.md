[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Optik Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Optik Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Geleceği tahmin etmenin en güvenilir yolu, onu ilk ilkelerden başlayarak inşa etmektir.” — **Alan Kay***

Bu modül, **Optik Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **İlk İlkelerden Modelleme:** Mevcut yaklaşımları taklit etmek yerine fiziksel, matematiksel ve hesaplamalı sınırlara inmek.
- **Tekrarlanabilir Prototipleme:** Her kuramsal iddiayı açık kod, sabit veri seti ve ölçülebilir metriklerle sınamak.
- **Güvenlik, Hizalama ve Yönetişim:** Yüksek kaldıraçlı teknolojilerin toplumsal risk, güvenlik ve etik boyutlarını baştan tasarlamak.

<!-- uaos:gorsel -->
![Mercek](../../../assets/lessons/lens.webp)

> **🔎 Kavram Odağı · Mercek** — Mercek ya da lens ışığın yönünü değiştiren (kıran), ışık ışınlarını birbirine yaklaştıran ya da uzaklaştıran optik alet. Basit mercek tek bir optik elemanın kullanıldığı, bileşik mercek ise iki optik elemanın bir arada olduğu mercek tipidir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Mercek)
>
> *Görsel: Daderot · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Double-lens_burning_apparatus,_Ehrenfried_Walther_von_Tschirnhaus,_Kieslingswalde_(today_Slawonice,_Poland),_c._1690_-_Mathematisch-Physikalischer_Salon,_Dresden_-_DSC08133.JPG)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Bilgi Entropisi (Shannon)
Bir olasılık dağılımının ortalama belirsizliği.

$$H(X) = -\sum_i p_i \log_2 p_i$$

### Güç Yasası Ölçeklemesi
Kayıp fonksiyonunun kaynaklara bağlı yaklaşık davranışı.

$$L(C) \approx \left(\frac{C_0}{C}\right)^{\alpha}$$

### Yarar–Risk Dengesi
Yüksek etkili teknolojide yetenek artışı, doğrulama ve güvenlik yatırımıyla birlikte ilerlemelidir.

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["İlk İlkeler & Hipotez"] --> B["Baseline & Eval Harness"]
    B --> C["Prototip / Mimari Deney"]
    C --> D["Ablasyon & Stres Testi"]
    D --> E["Güvenlik, Etik & Yayın"]
    E -->|"Açık Kaynak Geri Bildirim"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Optik Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **I. Goodfellow, Y. Bengio, A. Courville** — *Deep Learning*: Modern derin öğrenme temelleri.
- **D. MacKay** — *Information Theory, Inference, and Learning Algorithms*: Bilgi kuramı ve olasılık.
- **S. Russell & P. Norvig** — *Artificial Intelligence: A Modern Approach*: Klasik ve modern YZ ansiklopedisi.
- **N. Bostrom / B. Christian** — *AI Alignment & Safety Readings*: Risk ve hizalama perspektifleri.
