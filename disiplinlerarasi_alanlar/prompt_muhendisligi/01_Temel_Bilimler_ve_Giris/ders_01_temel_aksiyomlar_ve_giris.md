[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Prompt Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Prompt Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Geleceği tahmin etmenin en güvenilir yolu, onu ilk ilkelerden başlayarak inşa etmektir.” — **Alan Kay***

Bu modül, **Prompt Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **İlk İlkelerden Modelleme:** Mevcut yaklaşımları taklit etmek yerine fiziksel, matematiksel ve hesaplamalı sınırlara inmek.
- **Tekrarlanabilir Prototipleme:** Her kuramsal iddiayı açık kod, sabit veri seti ve ölçülebilir metriklerle sınamak.
- **Güvenlik, Hizalama ve Yönetişim:** Yüksek kaldıraçlı teknolojilerin toplumsal risk, güvenlik ve etik boyutlarını baştan tasarlamak.

<!-- uaos:gorsel -->
![Büyük dil modeli](../../../assets/lessons/large_language_model.webp)

> **🔎 Kavram Odağı · Büyük dil modeli** — Büyük dil modeli (BDM) (İngilizce: Large language model; LLM), genel amaçlı olarak dili anlama ve üretme becerisiyle öne çıkan bir yapay zekâ dil modelidir. BDM'ler bu yetenekleri, eğitimleri sırasında milyarlarca parametreyi öğrenebilmek için niceliksel olarak çok büyük miktarda veri kullanarak kazanır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/B%C3%BCy%C3%BCk_dil_modeli)
>
> *Görsel: Original: Alisneaky Vector: Zirguezi · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kernel_Machine.svg)*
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

1. **Kavram Haritası:** *Prompt Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **I. Goodfellow, Y. Bengio, A. Courville** — *Deep Learning*: Modern derin öğrenme temelleri.
- **D. MacKay** — *Information Theory, Inference, and Learning Algorithms*: Bilgi kuramı ve olasılık.
- **S. Russell & P. Norvig** — *Artificial Intelligence: A Modern Approach*: Klasik ve modern YZ ansiklopedisi.
- **N. Bostrom / B. Christian** — *AI Alignment & Safety Readings*: Risk ve hizalama perspektifleri.
