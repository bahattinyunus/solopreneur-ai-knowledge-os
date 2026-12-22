[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Endüstriyel Tasarım Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş
### *Endüstriyel Tasarım Mühendisliği · Kademe 01 Ders ve Uygulama Modülü*

> *“Ölçemediğiniz şeyi iyileştiremez, optimize etmediğiniz sistemi ölçekleyemezsiniz.” — **W. Edwards Deming***

Bu modül, **Endüstriyel Tasarım Mühendisliği** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Bütünsel Sistem Düşüncesi:** Yerel alt-optimizasyon yerine tüm değer zincirinin toplam maliyet, kalite ve çevrim süresini gözetmek.
- **Veriye Dayalı Karar Verme:** Belirsizliği olasılık dağılımları, simülasyon ve istatistiksel hipotez testleriyle nicelleştirmek.
- **Yalın ve Dayanıklı Akış:** İsrafı (Muda) azaltırken şoklara karşı tedarik ve kapasite esnekliğini korumak.

<!-- uaos:gorsel -->
![Bilgisayar destekli tasarım](../../../assets/lessons/computer_aided_design.webp)

> **🔎 Kavram Odağı · Bilgisayar destekli tasarım** — Bilgisayar destekli grafik-tasarım (İngilizce: Computer-aided design, CAD), bir tasarımın oluşturulmasına, değiştirilmesine, analizine veya optimizasyonuna yardımcı olmak için kullanılan bir yazılım programı. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Bilgisayar_destekli_tasar%C4%B1m)
>
> *Görsel: Thorsten Hartmann · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Schneckengetriebe.png)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Kingman Kuyruk Yaklaşımı
Değişkenlik ve kullanım oranı yükseldikçe bekleme süresi üstel artar.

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

1. **Kavram Haritası:** *Endüstriyel Tasarım Mühendisliği* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **W. L. Winston** — *Operations Research: Applications and Algorithms*: Yöneylem araştırması kanonu.
- **Wallace J. Hopp & Mark L. Spearman** — *Factory Physics*: Üretim ve akış fiziğinin temel yasaları.
- **Douglas C. Montgomery** — *Introduction to Statistical Quality Control*: SPC ve deney tasarımı.
- **Sunil Chopra** — *Supply Chain Management*: Strateji, planlama ve tedarik ağı tasarımı.
