[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Endüstri Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Endüstri Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming***

Bu modül, **Endüstri Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Bütünsel Sistem Düşüncesi:** Yerel alt-optimizasyon yerine tüm değer zincirinin toplam maliyet, kalite ve çevrim süresini gözetmek.
- **Veriye Dayalı Karar Verme:** Belirsizliği olasılık dağılımları, simülasyon ve istatistiksel hipotez testleriyle nicelleştirmek.
- **Yalın ve Dayanıklı Akış:** İsrafı (Muda) azaltırken şoklara karşı tedarik ve kapasite esnekliğini korumak.

<!-- uaos:gorsel -->
![Montaj hattı](../../../assets/lessons/assembly_line.webp)

> **🔎 Kavram Odağı · Montaj hattı** — Montaj hattı, fiziksel ürün üreten işletmelerde, parçaların birleştirilerek nihai ürüne dönüştürüldüğü, genellikle hareketli bir bant veya konveyör sistem ile birbirine bağlı iş istasyonları ve bunun için gerekli ekipmanlardan oluşan sisteme verilen isimdir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Montaj_hatt%C4%B1)
>
> *Görsel: DearEdward from New York, NY, USA · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:A321_final_assembly_(9351765668).jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Kingman Kuyruk Yaklaşımı
Değişkenlik ve kullanım oranı yükseldikçe bekleme süresi doğrusal olmayan biçimde artar; kullanım 1'e yaklaşırken modelde sınırsız büyür.

$$W_q \approx \left(\frac{\rho}{1 - \rho}\right)\left(\frac{c_a^2 + c_s^2}{2}\right)\frac{1}{\mu}$$

### Ekonomik Sipariş Miktarı (EOQ)
Sipariş maliyeti $S$ ve elde tutma maliyeti $H$ dengesi.

$$Q^* = \sqrt{\frac{2 D S}{H}}$$

### Doğrusal Optimizasyon
Kısıtlı kaynak dağılımının kanonik biçimi.

$$\min_{x} \mathbf{c}^\top \mathbf{x} \quad \text{s.t. } A\mathbf{x} \ge \mathbf{b},\; \mathbf{x} \ge 0$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Veri Toplama & Süreç Haritası"] --> B["İstatistiksel Teşhis & Tahmin"]
    B --> C["Optimizasyon (MILP) & Simülasyon"]
    C --> D["Pilot İyileştirme (DMAIC)"]
    D --> E["KPI / OEE / SPC İzleme"]
    E -->|"Sürekli İyileştirme"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Endüstri Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **W. L. Winston** — *Operations Research: Applications and Algorithms*: Yöneylem araştırması kanonu.
- **Wallace J. Hopp & Mark L. Spearman** — *Factory Physics*: Üretim ve akış fiziğinin temel yasaları.
- **Douglas C. Montgomery** — *Introduction to Statistical Quality Control*: SPC ve deney tasarımı.
- **Sunil Chopra** — *Supply Chain Management*: Strateji, planlama ve tedarik ağı tasarımı.

---

## 6. Çözümlü Örnek: Little Yasası ve Birimler

**Problem:** Kararlı bir süreçte saatte 12 iş tamamlanıyor; bir işin sistemde geçirdiği ortalama süre 30 dakika. Ortalama sistemdeki iş sayısı nedir?

**Çözüm:** 30 dakika = 0,5 saat. L = λW = 12 × 0,5 = **6 iş**. 12 ile 30'u doğrudan çarpmak birim hatasıdır. Sistem sınırı girişten çıkışa kadar aynı kalmalı; hız ve süre aynı iş grubunu kapsamalıdır.

```python
rate_per_hour = 12
cycle_minutes = 30
wip = rate_per_hour * cycle_minutes / 60
print(f"Ortalama WIP: {wip:.1f} iş")
```

**Beklenen çıktı:** `Ortalama WIP: 6.0 iş`.

**Darboğaz örneği:** Seri istasyon kapasiteleri 20, 12 ve 15 iş/saat ise ideal hat kapasitesi **12 iş/saat**tir. İlk istasyonu 30'a çıkarmak darboğazı değiştirmez. Arızalar, yeniden işleme ve kurulum süreleri gerçekleşen hızı daha da düşürebilir.

**Bağımsız görev:** Aynı çıktı hızında çevrim süresini 20 dakikaya indir. Yeni WIP değerini ve 6'dan ne kadar düştüğünü hesapla. Little yasasının bu iyileşmenin nasıl yapılacağını söylemediğini açıkla: yasa bir kimlik ilişkisi, müdahale planı değildir.

**Kaynak:** Hopp ve Spearman, *Factory Physics*, Little yasası ve kapasite.
