[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Çalışma Ekonomisi ve Endüstri İlişkileri: Temel Aksiyomlar ve Kuramsal Giriş
### *Çalışma Ekonomisi ve Endüstri İlişkileri · Kademe 01 Ders ve Uygulama Modülü*

> *“İyi iktisatçı yalnızca bir politikanın görünen etkilerini değil, görünmeyen uzun dönem sonuçlarını da okur.” — **Frédéric Bastiat***

Bu modül, **Çalışma Ekonomisi ve Endüstri İlişkileri** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Teşvikler ve Fırsat Maliyeti:** Her kararı vazgeçilen en iyi alternatif ve aktörlerin tepkisel teşvikleriyle analiz etmek.
- **Denge ve Nakit Akışı Gerçekçiliği:** Defter kârından ziyade risk-ayarlı serbest nakit akışı ve bilanço dayanıklılığını esas almak.
- **Nedensel Çıkarım Disiplini:** Korelasyonu nedensellikten ayırmak için ekonometrik tanımlama stratejileri kullanmak.

<!-- uaos:gorsel -->
![İşçi sendikası](../../../assets/lessons/trade_union.webp)

> **🔎 Kavram Odağı · İşçi sendikası** — İşçi sendikası, çalışanların sosyal, ekonomik hak ve çıkarlarını korumak, sorunlarını çözme amacı ile kurulmuş ekonomik öğeler taşıyan, devlet, siyasi parti ve iktidar örgütlenmelerinden bağımsız örgütlerdir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C4%B0%C5%9F%C3%A7i_sendikas%C4%B1)
>
> *Görsel: Ralph Chaplin · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:The_hand_that_will_rule_the_world.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Net Bugünkü Değer (NPV)
Paranın zaman değeri temel yatırım ölçütü.

$$\mathrm{NPV} = \sum_{t=0}^{T} \frac{CF_t}{(1+r)^t}$$

### Fisher Denklemi
Nominal faiz ($i$), reel faiz ($r$) ve beklenen enflasyon ($\pi^e$) dengesi.

$$1 + i = (1 + r)(1 + \pi^e)$$

### Doğrusal Regresyon (OLS)
Temel ekonometrik ilişki ve tahmin.

$$y_i = \beta_0 + \beta_1 x_i + \varepsilon_i$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Ekonomik / Finansal Soru"] --> B["Kuramsal Model & Veri"]
    B --> C["Tablo / Ekonometrik Analiz"]
    C --> D["Senaryo & Duyarlılık Testi"]
    D --> E["Risk-Ayarlı Karar Önerisi"]
    E -->|"Performans İzleme"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Çalışma Ekonomisi ve Endüstri İlişkileri* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **G. N. Mankiw** — *Principles of Economics*: Mikro ve makroekonomi temel çerçevesi.
- **R. A. Brealey, S. C. Myers, F. Allen** — *Principles of Corporate Finance*: Kurumsal finans ve değerleme kanonu.
- **J. M. Wooldridge** — *Introductory Econometrics*: Uygulamalı ekonometri ve nedensellik.
- **J. C. Hull** — *Options, Futures, and Other Derivatives*: Türev ürünler ve risk yönetimi.
