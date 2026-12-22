[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Gazetecilik: Temel Aksiyomlar ve Kuramsal Giriş
### *Gazetecilik · Kademe 01 Ders ve Uygulama Modülü*

> *“Ortam, mesajın ta kendisidir; teknolojinin biçimi toplumsal algıyı yeniden kurar.” — **Marshall McLuhan***

Bu modül, **Gazetecilik** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Doğruluk, Teyit ve Editoryal Bağımsızlık:** Her iddiayı en az iki bağımsız kaynakla doğrulamak ve olguyu yorumdan ayırmak.
- **Anlatı Mimarisi ve Hedef Kitle:** Görsel, işitsel ve metinsel dili mecranın ritmine ve izleyici ihtiyacına göre tasarlamak.
- **Medya Etiği ve Toplumsal Sorumluluk:** Özel hayatın gizliliği, nefret söylemi yasağı ve telif/alıntı dürüstlüğüne uymak.

<!-- uaos:gorsel -->
![Gazete](../../../assets/lessons/newspaper.webp)

> **🔎 Kavram Odağı · Gazete** — Gazete, haber, bilgi, bulmaca ve reklam içeren, genellikle düşük maliyetli kâğıt kullanılarak basılan ve dağıtımı yapılan bir yayım olup, halka güncel olaylara ilişkin bilgi verme amacı gütmektedir. Genel olarak yayınlandığı gibi, özel bir konu üzerine de yayınlanabilir ve genellikle günlük ya da haftalık olarak yayınlanır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Gazete)
>
> *Görsel: Charles Ransom Miller · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:NYTimes-Page1-11-11-1918.jpg)*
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

1. **Kavram Haritası:** *Gazetecilik* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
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

## 🧪 Çözümlü Hesap Laboratuvarı: Anket Haberinde Hata Payı

**Olay:** 1.000 kişiyle yapılan rastgele örneklemli bir ankette A seçeneği %52, B seçeneği %48 çıkmıştır. %95 güven düzeyinde bir oranın hata payı yaklaşık $1{,}96 \sqrt{p(1-p)/n}$'dir. “A önde” başlığı atılabilir mi?

```python
# UAOS-ornek: hata-payi
n, a, b = 1000, 0.52, 0.48
hata = 1.96 * (a * (1 - a) / n) ** 0.5
alt, ust = a - hata, a + hata
print(f"Hata payı: ±{hata * 100:.1f} puan | A için aralık: %{alt * 100:.1f}–%{ust * 100:.1f} | Aralık %50'yi kapsıyor: {alt < 0.5 < ust}")
```

**Beklenen çıktı:** `Hata payı: ±3.1 puan | A için aralık: %48.9–%55.1 | Aralık %50'yi kapsıyor: True`

### Sık yapılan hatalar

- Hata payı içindeki farkı üstünlük diye sunmak: aralık %50'yi kapsıyorsa sonuç “başa baş” olarak haberleştirilir.
- Hata payını her anket için geçerli saymak: formül rastgele örneklem varsayar; gönüllü katılımlı çevrim içi anketlerde anlamı yoktur.
- Alt gruplarda aynı hata payını kullanmak: alt grubun örneklemi küçüldükçe hata payı büyür.

### Uygulama görevi

Yayımlanmış bir anket haberini seçin: örneklem büyüklüğü, yöntem, saha tarihi, soru metni ve finansör bilgisi verilmiş mi? Eksikleri listeleyin ve haberi bu bilgilerle yeniden yazın.

### Bu bölümün kaynakları

- Cohn, V. & Cope, L., *News & Numbers: A Writer's Guide to Statistics*.
- American Association for Public Opinion Research (AAPOR), anket sonuçlarının açıklanmasına ilişkin şeffaflık ölçütleri.
