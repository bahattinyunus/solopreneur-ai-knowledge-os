[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Halkla İlişkiler ve Reklamcılık: Temel Aksiyomlar ve Kuramsal Giriş
### *Halkla İlişkiler ve Reklamcılık · Kademe 01 Ders ve Uygulama Modülü*

> *“Ortam, mesajın ta kendisidir; teknolojinin biçimi toplumsal algıyı yeniden kurar.” — **Marshall McLuhan***

Bu modül, **Halkla İlişkiler ve Reklamcılık** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Doğruluk, Teyit ve Editoryal Bağımsızlık:** Her iddiayı en az iki bağımsız kaynakla doğrulamak ve olguyu yorumdan ayırmak.
- **Anlatı Mimarisi ve Hedef Kitle:** Görsel, işitsel ve metinsel dili mecranın ritmine ve izleyici ihtiyacına göre tasarlamak.
- **Medya Etiği ve Toplumsal Sorumluluk:** Özel hayatın gizliliği, nefret söylemi yasağı ve telif/alıntı dürüstlüğüne uymak.

<!-- uaos:gorsel -->
![Halkla ilişkiler](../../../assets/lessons/public_relations.webp)

> **🔎 Kavram Odağı · Halkla ilişkiler** — Halkla ilişkiler bir işletmenin, kurumun ya da örgütün bağlantı kurduğu ya da kurabileceği kimselerin anlayış, sempati ve desteğini elde etmek ve bunu devam ettirmek için yaptığı sürekli ve örgütlenmiş bir yönetim fonksiyonudur. Temelinde ikna, retorik, algı kavramları yatmaktadır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Halkla_ili%C5%9Fkiler)
>
> *Görsel: Richard O'Reilly · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:FEMA_-_42468_-_Participants_at_Joint_Field_Office_News_Media_Conference.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Shannon–Weaver İletişim Modeli
Kaynak → Kodlayıcı → Kanal (+ Gürültü) → Çözücü → Alıcı zinciri.

### 5N1K Doğrulama Kuralı
Ne, Nerede, Ne zaman, Nasıl, Neden ve Kim sorularının kanıtla yanıtlanması.

### İki Bağımsız Kaynak İlkesi
Hassas iddialar tek taraflı beyanla yayımlanmaz.

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Konu, Araştırma & Teyit"] --> B["Senaryo / Yayın Planı"]
    B --> C["Çekim, Ses & İçerik Üretimi"]
    C --> D["Kurgu, Grafik & Altyazı"]
    D --> E["Yayın, Dağıtım & Etik Kontrol"]
    E -->|"İzleyici Analitiği"| A
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Halkla İlişkiler ve Reklamcılık* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **M. McLuhan** — *Understanding Media*: Medya ekolojisi klasiği.
- **B. Kovach & T. Rosenstiel** — *The Elements of Journalism*: Doğruluk ve gazetecilik etiği.
- **R. McKee** — *Story*: Senaryo ve dramatik yapı rehberi.
- **B. Brown** — *Cinematography: Theory and Practice*: Görsel dil ve kamera teknikleri.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Erişim, Frekans, GRP ve Bin Gösterim Maliyeti

**Olay:** Bir kampanya hedef kitlenin %40'ına ortalama 3 kez ulaşmıştır. Brüt reyting puanı (GRP) erişim yüzdesi ile ortalama frekansın çarpımıdır. Kampanya 60.000 TL bütçeyle 1.500.000 gösterim almıştır; bin gösterim başına maliyeti (CPM) hesaplayın.

```python
# UAOS-ornek: erisim-frekans
erisim, frekans, butce, gosterim = 40, 3, 60_000, 1_500_000
grp = erisim * frekans
cpm = butce / gosterim * 1000
print(f"GRP: {grp} | CPM: {cpm:.0f} TL | GRP başına maliyet: {butce / grp:.0f} TL")
```

**Beklenen çıktı:** `GRP: 120 | CPM: 40 TL | GRP başına maliyet: 500 TL`

### Sık yapılan hatalar

- GRP'yi erişim sanmak: 120 GRP, kitlenin %120'sine ulaşıldığı anlamına gelmez; aynı kişilere yinelenen gösterimleri de sayar.
- Ortalama frekansa güvenmek: gösterimler eşit dağılmaz; kitlenin bir bölümü mesajı çok sık, bir bölümü hiç görmez.

### Uygulama görevi

Aynı bütçeyle erişimi %60'a çıkarıp frekansı 2'ye düşüren alternatif planı kurun. Yeni bir ürün lansmanı ile hatırlatma kampanyası için hangisini seçersiniz, neden?

### Bu bölümün kaynakları

- Belch, G. E. & Belch, M. A., *Advertising and Promotion: An Integrated Marketing Communications Perspective*.
- Sissors, J. Z. & Baron, R. B., *Advertising Media Planning*.
