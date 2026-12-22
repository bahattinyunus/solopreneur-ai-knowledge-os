[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 İşletme: Temel Aksiyomlar ve Kuramsal Giriş
### *İşletme · Kademe 01 Ders ve Uygulama Modülü*

> *“Strateji, ne yapacağınıza olduğu kadar ne yapmayacağınıza karar vermektir.” — **Michael Porter***

Bu modül, **İşletme** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Değer Üretimi ve Müşteri Odağı:** Kaynakları ölçülebilir müşteri ve paydaş değerine en verimli yolla dönüştürmek.
- **Stratejik Uyum ve Rekabet Avantajı:** Dış çevre fırsatlarıyla iç yetkinlikleri sürdürülebilir farklılaşma için eşleştirmek.
- **Etik Liderlik ve Şeffaf Yönetişim:** Hesap verebilirlik, sürdürülebilirlik ve insan odaklı örgüt kültürünü tesis etmek.

<!-- uaos:gorsel -->
![İdarecilik](../../../assets/lessons/management.webp)

> **🔎 Kavram Odağı · İdarecilik** — İdarecilik, bir şirketin, organizasyonun yönetimidir. Yönetim, bir kuruluşun stratejisini belirleme ve çalışanlarının (veya gönüllülerin) çabalarını koordine etme faaliyetlerini içerir. Bu süreç finansal, doğal kaynak, teknolojik ve insan kaynakları gibi mevcut kaynakların uygulanması yoluyla hedeflerine ulaşır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C4%B0darecilik)
>
> *Görsel: Metropolitan Transportation Authority of the State of New York · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:New_Board_Room_at_2_Broadway_(16458634290).jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Birim Ekonomi Dengesi
Sürdürülebilir büyüme için yaşam boyu değerin edinme maliyetine oranı.

$$\frac{\mathrm{LTV}}{\mathrm{CAC}} \ge 3$$

### Başabaş Noktası
Sabit maliyetlerin katkı payıyla karşılandığı satış hacmi.

$$Q_{\mathrm{BE}} = \frac{F}{P - VC}$$

### Yatırım Getirisi (ROI)
Sermaye kullanım etkinliğinin temel göstergesi.

$$\mathrm{ROI} = \frac{\text{Net Getiri} - \text{Maliyet}}{\text{Maliyet}}$$

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Çevre & Pazar Analizi"] --> B["Değer Önerisi & Strateji"]
    B --> C["Kaynak, Bütçe & Ekip Planı"]
    C --> D["Operasyon & Tedarik Yürütme"]
    D --> E["KPI / OKR & Müşteri Geri Bildirimi"]
    E -->|"Uyarlama"| B
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *İşletme* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **P. Drucker** — *The Effective Executive*: Yönetsel etkinlik ve öncelik yönetimi klasiği.
- **M. E. Porter** — *Competitive Strategy*: Rekabet avantajı ve sektör analizi.
- **P. Kotler & K. L. Keller** — *Marketing Management*: Modern pazarlama ve değer önerisi.
- **A. Osterwalder & Y. Pigneur** — *Business Model Generation*: İş modeli tasarımı ve yenilik.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Başabaş Noktası ve Güvenlik Marjı

**Olay:** Bir atölyenin aylık sabit gideri 240.000 TL, ürünün satış fiyatı 80 TL, birim değişken maliyeti 50 TL'dir. Başabaş noktası, toplam katkı payının sabit gideri tam karşıladığı satış miktarıdır: $Q^* = F / (p - v)$. Aylık 10.000 adet satış bekleniyorsa kârı ve güvenlik marjını bulun.

```python
# UAOS-ornek: basabas
sabit, fiyat, degisken, satis = 240_000, 80, 50, 10_000
katki = fiyat - degisken
basabas = sabit / katki
kar = satis * katki - sabit
marj = (satis - basabas) / satis
print(f"Başabaş: {basabas:.0f} adet ({basabas * fiyat:.0f} TL) | Kâr: {kar:.0f} TL | Güvenlik marjı: %{marj * 100:.0f}")
```

**Beklenen çıktı:** `Başabaş: 8000 adet (640000 TL) | Kâr: 60000 TL | Güvenlik marjı: %20`

### Sık yapılan hatalar

- Sabit gideri birime bölüp fiyatla karşılaştırmak: birim sabit maliyet satış miktarına bağlıdır; karar katkı payı üzerinden verilir.
- Doğrusallığı sorgulamamak: iskonto, fazla mesai ve kapasite basamakları fiyatı ve değişken maliyeti miktara bağlı kılar.
- Çok ürünlü işletmede tek ürün formülünü kullanmak: satış karması değiştikçe ağırlıklı katkı payı ve başabaş noktası değişir.

### Uygulama görevi

Fiyatı %10 düşürmenin başabaş miktarını nasıl değiştirdiğini hesaplayın. İndirimin kârı korunması için satışın en az kaç adede çıkması gerekir?

### Bu bölümün kaynakları

- Horngren, C. T., Datar, S. M. & Rajan, M. V., *Cost Accounting: A Managerial Emphasis*, maliyet-hacim-kâr analizi.
- Büyükmirza, K., *Maliyet ve Yönetim Muhasebesi*.
