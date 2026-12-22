[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Çevre Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Çevre Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, **Çevre Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Yapısal Güvenlik ve Süneklik:** Deprem ve ekstrem yüklerde göçmeden enerji sönümleyen dayanım–süneklik dengesi kurmak.
- **Sürdürülebilir Altyapı ve Yaşam Döngüsü:** Karbon ayak izi, su dengesi ve işletme maliyetlerini tasarım anında optimize etmek.
- **Saha Doğruluğu ve Jeodezik Hassasiyet:** Zemin etüdü, konumsal veri ve ölçüm belirsizliğini mühendislik kararlarına entegre etmek.

<!-- uaos:gorsel -->
![Çevre mühendisliği](../../../assets/lessons/environmental_engineering.webp)

> **🔎 Kavram Odağı · Çevre mühendisliği** — Çevre mühendisliği, Türkiye'de resmi olarak tanınan bir mühendislik disiplini olarak 1970'li yıllarda ortaya çıkmıştır. İşte Türkiye'de çevre mühendisliğinin kısa tarihçesi: 1970 öncesi: Doğal kaynakları koruyucu ve çevreye zarar verici eylemleri kısıtlayan yasalar binlerce yıldır çeşitli toplumlar tarafından geliştirilmiştir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C3%87evre_m%C3%BChendisli%C4%9Fi)
>
> *Görsel: Dietmar Rabich · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Beech_Forest_(AU),_Great_Otway_National_Park,_Beauchamp_Falls_--_2019_--_1271.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Terzaghi Efektif Gerilme
Zeminin mekanik davranışı toplam gerilme ile boşluk suyu basıncı farkına bağlıdır.

$$\sigma' = \sigma - u$$

### Euler–Bernoulli Kiriş Denklemi
Eğilme momenti ve çökme arasındaki dördüncü mertebe diferansiyel bağıntı.

$$\frac{d^2}{dx^2}\left(EI \frac{d^2 w}{dx^2}\right) = q(x)$$

### Manning Açık Kanal Akışı
Akarsu ve drenaj kanallarında ortalama hız ve debi tahmini.

$$V = \frac{1}{n} R_h^{2/3} S_0^{1/2}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Jeodezik / Zemin & Çevre Etüdü"] --> B["Kavramsal & Hidrolik Tasarım"]
    B --> C["Yapısal / Deprem Analizi"]
    C --> D["BIM, Metraj & İş Programı"]
    D --> E["Saha Uygulama & Kalite Kontrol"]
    E -->|"İzleme & Bakım"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Çevre Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **R. C. Hibbeler** — *Structural Analysis*: Yapı statiği ve çözüm yöntemleri.
- **Braja M. Das** — *Principles of Geotechnical Engineering*: Zemin mekaniği ve temel mühendisliği.
- **Metcalf & Eddy** — *Wastewater Engineering: Treatment and Resource Recovery*: Su ve atıksu mühendisliği kanonu.
- **Paul R. Wolf & Charles D. Ghilani** — *Elementary Surveying*: Geomatik ve ölçme temelleri.

---

## 6. Çözümlü Kütle Dengesi: Akarsuda Birinci Mertebe Bozunma

Bir kirletici piston akış varsayımıyla ilerleyen akarsuda birinci mertebe kinetikle bozunuyor. Başlangıç konsantrasyonu $C_0=100$ mg/L, bozunma katsayısı $k=0{,}20$ gün⁻¹, ortalama hız $U=0{,}50$ m/s ve mesafe $x=5000$ m olsun.

Yol alma süresi:

$$t=\frac{x}{U}=\frac{5000}{0{,}5}=10\,000\ \text{s}=0{,}11574\ \text{gün}$$

Birinci mertebe model $C=C_0e^{-kt}$ ile $C\approx97{,}7$ mg/L verir.

```python
import math
C0, k, velocity, distance = 100.0, 0.20, 0.50, 5000.0
travel_days = distance / velocity / 86400
concentration = C0 * math.exp(-k * travel_days)
print(f"Süre: {travel_days:.3f} gün | Konsantrasyon: {concentration:.1f} mg/L")
```

**Beklenen çıktı:** `Süre: 0.116 gün | Konsantrasyon: 97.7 mg/L`.

Bu sonuç yalnızca seçilen modelin tahminidir. Dispersiyon, yeniden ayrışma, yan kollar, buharlaşma, çökelme ve sıcaklığa bağlı katsayı değişimi ihmal edilmiştir. Karışım noktasının hemen altında tam karışmış başlangıç konsantrasyonu yoksa model doğrudan uygulanmaz.

**Yaygın hata:** Hızı m/s, katsayıyı gün⁻¹ bırakıp üstel ifadede birimleri dönüştürmemek; $e^{-kx}$ yazarak mesafe ile zamanı karıştırmak.

**Bağımsız görev:** Sıcaklık artışıyla $k=0{,}30$ gün⁻¹ olduğunda yeni konsantrasyonu bulun. Değişimi yüzde olarak hesaplayın ve modelin hangi saha ölçümleriyle doğrulanacağını yazın.

**Kaynak:** Chapra, *Surface Water-Quality Modeling*, kütle dengesi ve birinci mertebe bozunma.
