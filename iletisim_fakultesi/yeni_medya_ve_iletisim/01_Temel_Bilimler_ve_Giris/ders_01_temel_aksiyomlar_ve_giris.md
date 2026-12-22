[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🌐 İletişim Kuramları, Ağ Bilimi ve Enformasyon Kuramı Aksiyomları

### *Yeni Medya ve İletişim · Kademe 01 Ders ve Uygulama Modülü*

> *“İletişimdeki en büyük yanılgı, iletilen şeyin alıcı tarafından aynı anlamla alındığını varsaymaktır.”* — **George Bernard Shaw & Stuart Hall (uyarlama)**

---

## 🎯 Modülün Amacı

Kademe 01; iletişim biliminin kurucu paradigmalarını (enformasyon kuramı, kodlama–kodaçımı, kamuoyu/gündem kuramları) dijital sosyal ağ topolojisinin matematiksel yasalarıyla birleştirir.

<!-- uaos:gorsel -->
![Akıllı telefon](../../../assets/lessons/smartphone.webp)

> **🔎 Kavram Odağı · Akıllı telefon** — Akıllı telefon (İngilizce: smartphone), cep telefonunun sağladığı klasik özelliklere, bilgisayar dünyasının bir ürünü olan PDA'lerin özelliklerinin de eklenmesiyle tasarlanan gelişmiş mobil iletişim cihazıdır. Akıllı telefonlarda mobil işletim sistemleri bulunur (örn. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Ak%C4%B1ll%C4%B1_telefon)
>
> *Görsel: Sage Ross · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wikipedia_homepage_on_a_large_Android_phone,_2015-04-16.jpg)*
<!-- /uaos:gorsel -->

---

## ⚖️ Yeni Medya ve İletişim Aksiyomları

### 1. Enformasyon Kuramı ve Kanal Gürültüsü (Shannon)
Bir mesajın içerdiği sürpriz/enformasyon miktarı ve $p_i$ olasılıklı sembol alfabesinin Shannon entropisi:

$$H(X) = -\sum_{i=1}^{n} p_i \log_2 p_i \quad (\text{bit/sembol})$$

Dikkat ekonomisinde yüksek gürültülü platformlar yalnızca düşük entropili (aşırı basitleştirilmiş, duygusal) mesajları öne çıkardığında kamusal müzakere kalitesi düşer.

### 2. Ağ Etkisi ve Küçük Dünya Topolojisi (Metcalfe & Granovetter)
Bir iletişim ağında $n$ kullanıcının oluşturabileceği potansiyel bağlantı değeri Metcalfe yasasıyla $\propto n(n-1)/2$ büyür. Granovetter'in *Zayıf Bağların Gücü* teoremine göre yeni bilgi ve iş fırsatları en sık yakın çevreden (*güçlü bağlar*) değil, farklı kümeleri birbirine bağlayan *köprü (zayıf) bağlardan* akar.

### 3. Kodlama, Kodaçımı ve Algoritmik Aracılık (Stuart Hall + Platform Çağı)

```mermaid
flowchart LR
    P["Üretici / Kaynak\n(Kodlama - Encoding)"] --> ALG["Algoritmik Sıralayıcı\n(Sinyal: Tıklama, Süre, Paylaşım)"]
    ALG --> FEED["Kişiselleştirilmiş Akış\n(Filtre & Bağlam)"]
    FEED --> D["İzleyici (Kodaçımı)\nBaskın / Müzakereci / Muhalif Okuma"]
```

---

## 🔬 Çözümlü Uygulama: Sosyal Ağda Viral Yayılım Eşiği ($R_0$)

**Senaryo:** Bir sosyal medya platformunda bir kullanıcının ortalama takipçi/temas sayısı $k = 120$'dir. Bir paylaşımı gören bir kullanıcının onu yeniden paylaşma olasılığı $p = 0.015$'tir.
1. **Temel Çoğalma Sayısı:**
   $$R_0 = k \cdot p = 120 \times 0.015 = 1.8$$
2. **Sürdürülebilir Yayılım Yorumu:** $R_0 > 1$ olduğundan anlatı katlanarak yayılma (viral kaskad) rejimindedir; 4 adımda beklenen yeni paylaşım sayısı $1.8^4 \approx 10.5$ katına çıkar.
3. **Platform Müdahalesi (Friction Design):** Platform "paylaşmadan önce haberi oku" uyarısı veya yönlendirme sınırlaması ekleyerek $p$'yi $\%50$ düşürürse ($p' = 0.0075$), $R_0' = 120 \times 0.0075 = 0.9 < 1$ olur ve dezenformasyon kaskadı sönümlenir.

---

## 📚 Temel Kaynaklar

- **Claude E. Shannon & Warren Weaver**, *The Mathematical Theory of Communication*.
- **Stuart Hall**, *Encoding and Decoding in the Television Discourse*.
- **Albert-László Barabási**, *Linked / Network Science* — Ölçeksiz ağlar ve merkezilik yasaları.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Etkileşim Oranı: Takipçiye ve Erişime Göre

**Olay:** 12.000 takipçili bir hesabın gönderisi 8.000 tekil hesaba ulaşmış; 480 beğeni, 60 yorum ve 60 paylaşım almıştır. Etkileşim oranı, toplam etkileşimin seçilen tabana (takipçi sayısı ya da erişim) oranıdır. İki tabana göre oranı hesaplayın.

```python
# UAOS-ornek: etkilesim-orani
takipci, erisim = 12_000, 8_000
etkilesim = 480 + 60 + 60
print(f"Etkileşim: {etkilesim} | Takipçiye göre: %{etkilesim / takipci * 100:.1f} | Erişime göre: %{etkilesim / erisim * 100:.1f}")
```

**Beklenen çıktı:** `Etkileşim: 600 | Takipçiye göre: %5.0 | Erişime göre: %7.5`

### Sık yapılan hatalar

- Tabanı belirtmeden oran paylaşmak: aynı gönderi iki tabanda farklı sonuç verir; raporda hangisinin kullanıldığı yazılmalıdır.
- Tüm etkileşimleri eş değer saymak: paylaşım ve kaydetme, beğeniden farklı bir niyet gösterir; hedefe göre ağırlıklandırılır.

### Uygulama görevi

Bir hesabın son 20 gönderisi için etkileşim oranlarını hesaplayın, medyanı bulun ve içerik türüne göre karşılaştırın. Satın alınmış takipçinin bu oranı nasıl etkileyeceğini açıklayın.

### Bu bölümün kaynakları

- Chaffey, D. & Ellis-Chadwick, F., *Digital Marketing: Strategy, Implementation and Practice*.
- Tuten, T. L. & Solomon, M. R., *Social Media Marketing*.
