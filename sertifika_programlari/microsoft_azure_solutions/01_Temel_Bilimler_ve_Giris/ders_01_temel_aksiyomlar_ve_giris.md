[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Microsoft Azure Solutions: Temel Aksiyomlar ve Kuramsal Giriş
### *Microsoft Azure Solutions · Kademe 01 Ders ve Uygulama Modülü*

> *“Ustalık, sınav günü değil; laboratuvarda defalarca kırıp onardığınız sistemlerin toplamıdır.” — **W. Edwards Deming***

Bu modül, **Microsoft Azure Solutions** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Sınav Ağırlığına Göre Stratejik Hazırlık:** Resmi sınav kılavuzu (blueprint) yüzdelerini çalışma takvimine doğrudan yansıtmak.
- **Ezber Yerine Hands-On Laboratuvar:** Her kavramı sanal laboratuvar, yapılandırma dosyası veya vaka senaryosuyla bizzat doğrulamak.
- **Gerçek Dünya Mimari Muhakemesi:** Soruları en ucuz, en güvenli, en dayanıklı ve standarda en uygun çözüm mantığıyla okumak.

<!-- uaos:gorsel -->
![Sanallaştırma](../../../assets/lessons/virtualization.webp)

> **🔎 Kavram Odağı · Sanallaştırma** — Sanallaştırma (İngilizce: Virtualization) bilgisayar kaynaklarının (İngilizce: resource) kullanıcılardan soyutlanması işlemine verilen isimdir. Bunu yapmak için kullanılan metodlar bilgisayar kaynaklarının paylaştırılmasını veya birleştirilmesini sağlar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Sanalla%C5%9Ft%C4%B1rma_%28bili%C5%9Fim%29)
>
> *Görsel: Software: The OpenIndiana Project, KDE developers, MATE developers,… · CDDL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:QEMU_6.2_screenshot.png)*
<!-- /uaos:gorsel -->

---

## 2. Temel Yasalar, Modeller ve Aksiyomlar

### Erişilebilirlik Matematiği
Paralel bağımsız bileşenlerle toplam sistem erişilebilirliği.

$$A_{\text{paralel}} = 1 - \prod_i (1 - A_i)$$

### 80/20 Hazırlık İlkesi
Blueprint'teki en yüksek ağırlıklı alanlar ve zayıf konular toplam puanın büyük bölümünü belirler.

### Aktif Geri Çağırma
Pasif video izlemek yerine aralıklı tekrar ve süreli senaryo çözümü kalıcılığı artırır.

---

## 3. Kavramsal Başlangıç Akışı

```mermaid
flowchart LR
    A["Resmi Blueprint & Hedef"] --> B["Çekirdek Teori & Özet"]
    B --> C["Hands-On Lab / Vaka Pratiği"]
    C --> D["Süreli Deneme Sınavı"]
    D --> E["Zayıf Alan Kök Neden Tekrarı"]
    E -->|"Hedef Skor %85+"| F["Sınav & Portfolyo"]
```

---

## 4. Kademe 01 Uygulama ve Kendini Sınama Görevleri

1. **Kavram Haritası:** *Microsoft Azure Solutions* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **Microsoft Learn** — *Azure Architecture Center*: Referans bulut mimarileri.
- **İlgili Kurum** — *Official Cert Guide / Study Guide*: Güncel sınav hedeflerinin resmi referansı.
- **J. Allspaw / Google SRE** — *Site Reliability Engineering*: Üretim güvenilirliği ve operasyon.
- **R. C. Martin / M. Kleppmann** — *Mimari ve Veri Kaynakları*: Uzun ömürlü temel ilkeler.
- **A. B. Badiru / P. L. M.** — *Project & Quality Management*: Süreç ve risk yönetimi.
