[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Muhasebe ve Vergi Uygulamaları: Temel Aksiyomlar ve Kuramsal Giriş
### *Muhasebe ve Vergi Uygulamaları · Kademe 01 Ders ve Uygulama Modülü*

> *“Düzen, doğru kayıt ve adil uygulama; kurumların güvenilirliğini inşa eden sessiz güçtür.” — **Ahi Evran***

Bu modül, **Muhasebe ve Vergi Uygulamaları** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Mevzuata Uygunluk ve Şeffaflık:** Tüm belge, işlem, tahsilat ve bildirimleri güncel yasa ve yönetmelik çerçevesinde yürütmek.
- **Kayıt Düzeni ve Veri Gizliliği:** Fiziksel/dijital evrak akışını izlenebilir arşiv ve KVKK ilkeleriyle korumak.
- **Etkin İletişim ve Kriz Sakinliği:** Vatandaş, müşteri veya olay anındaki paydaşlarla ölçülü, çözüm odaklı etkileşim kurmak.

<!-- uaos:gorsel -->
![Fatura](../../../assets/lessons/invoice.webp)

> **🔎 Kavram Odağı · Fatura** — Fatura, satıcı firma tarafından alıcı firma adına tanzim edilen, mal veya hizmetin satıldığını gösteren bir belgedir. Genel olarak fatura içeriği aşağıdaki hususları içerir: Düzenlendiği dilde fatura başlığı, Satıcı ve alıcı firmanın ticari ismi/unvanı, adresi, kaşesi, imzası ve fatura miktarının, örneğin katma değer vergisi… [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Fatura)
>
> *Görsel: G. Courveille 1925 · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:G._Courveille_Facture_de_1925.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Kayıt Yoksa İşlem Yoktur
İzlenebilirlik ve denetim için her resmi adım belgelenmelidir.

### Çift Kontrol İlkesi
Kritik tutar, tarih ve kimlik bilgilerinde ikinci doğrulama hata oranını düşürür.

### Orantılı ve Hukuka Uygun Müdahale
Yetki sınırları dışına çıkılmadan en ölçülü çözüm uygulanır.

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Talep / Olay / Evrak Girişi"] --> B["Yetki, Kimlik & Süre Kontrolü"]
    B --> C["Mevzuata Uygun İşlem"]
    C --> D["Tutanak / Kayıt / Mutabakat"]
    D --> E["Kontrol, Arşiv & KVKK"]
    E -->|"Geri Bildirim"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Muhasebe ve Vergi Uygulamaları* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **T.C. Mevzuat Sistemi** — *İlgili Temel Kanun ve Yönetmelikler*: Birincil yasal başvuru kaynağı.
- **TÜBİSAD / MEB Modülleri** — *Büro, Ofis ve İletişim Uygulamaları*: Uygulamalı mesleki rehberler.
- **K. Gözler** — *Hukukun Temel Kavramları (Özet)*: Hukuk devleti ve norm bilgisi.
- **D. Carnegie** — *İnsan İlişkileri ve Etkili İletişim*: Kurumsal ve vatandaşa yönelik iletişim.

---

## 🧪 Çözümlü Hesap Laboratuvarı: KDV Dâhil Tutardan Matrah ve KDV Ayırma

**Olay:** Bir işletme KDV dâhil 1.200 TL'lik satış yapmıştır; uygulanacak KDV oranı %20 varsayılmıştır (oranlar mal ve hizmete göre değişir, güncel listeden doğrulanır). KDV dâhil tutardan matrah, tutarın $(1 + \text{oran})$'a bölünmesiyle bulunur. Aynı dönemde 150 TL indirilecek KDV varsa ödenecek KDV'yi hesaplayın.

```python
# UAOS-ornek: kdv-ayirma
dahil, oran, indirilecek = 1200, 0.20, 150
matrah = dahil / (1 + oran)
hesaplanan = dahil - matrah
print(f"Matrah: {matrah:.2f} TL | Hesaplanan KDV: {hesaplanan:.2f} TL | Ödenecek KDV: {hesaplanan - indirilecek:.2f} TL")
```

**Beklenen çıktı:** `Matrah: 1000.00 TL | Hesaplanan KDV: 200.00 TL | Ödenecek KDV: 50.00 TL`

### Sık yapılan hatalar

- KDV'yi dâhil tutar üzerinden çarparak bulmak: 1.200 × 0,20 = 240 TL yanlıştır; iç yüzde hesabı gerekir.
- Tek oran varsaymak: aynı faturada farklı oranlı kalemler ayrı ayrı hesaplanır.
- Hesaplanan ile indirilecek KDV'yi aynı hesapta izlemek: tekdüzen hesap planında 391 ve 191 hesaplar dönem sonunda karşılaştırılır; fark 360 ya da 190 hesaba aktarılır.

### Uygulama görevi

Bu işlemin yevmiye kaydını yazın (satış peşin yapılmıştır) ve dönem sonu KDV mahsup kaydını düzenleyin. İndirilecek KDV hesaplanandan büyük olsaydı kayıt nasıl değişirdi?

### Bu bölümün kaynakları

- 3065 sayılı Katma Değer Vergisi Kanunu, m. 20–29.
- Muhasebe Sistemi Uygulama Genel Tebliği (Tekdüzen Hesap Planı).
- Sevilengül, O., *Genel Muhasebe*.
