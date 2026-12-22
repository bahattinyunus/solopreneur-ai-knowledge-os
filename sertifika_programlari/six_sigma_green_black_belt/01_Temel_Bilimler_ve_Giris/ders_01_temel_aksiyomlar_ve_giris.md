[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Six Sigma (Green / Black Belt): Temel Aksiyomlar ve Kuramsal Giriş
### *Six Sigma (Green / Black Belt) · Kademe 01 Ders ve Uygulama Modülü*

> *“Ustalık, sınav günü değil; laboratuvarda defalarca kırıp onardığınız sistemlerin toplamıdır.” — **W. Edwards Deming***

Bu modül, **Six Sigma (Green / Black Belt)** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Sınav Ağırlığına Göre Stratejik Hazırlık:** Resmi sınav kılavuzu (blueprint) yüzdelerini çalışma takvimine doğrudan yansıtmak.
- **Ezber Yerine Hands-On Laboratuvar:** Her kavramı sanal laboratuvar, yapılandırma dosyası veya vaka senaryosuyla bizzat doğrulamak.
- **Gerçek Dünya Mimari Muhakemesi:** Soruları en ucuz, en güvenli, en dayanıklı ve standarda en uygun çözüm mantığıyla okumak.

<!-- uaos:gorsel -->
![Kontrol diyagramı](../../../assets/lessons/control_chart.webp)

> **🔎 Kavram Odağı · Kontrol diyagramı** — Kontrol diyagramı, bir kalite izleme diyagramıdır. Doğada, toplumda ve insan etkisi ile meydana gelen tüm olaylarda değişkenlik bilinen bir olgudur. Bu nedenle üretim sürecinde çeşitli nedenlerin etkisi sonucu değişkenliğin ortaya çıkması, doğal ve kaçınılmaz kabul edilmektedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Kontrol_diyagram%C4%B1)
>
> *Görsel: DanielPenfield · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Xbar_chart_for_a_paired_xbar_and_R_chart.svg)*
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

1. **Kavram Haritası:** *Six Sigma (Green / Black Belt)* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **T. Pyzdek & P. Keller** — *The Six Sigma Handbook*: DMAIC ve SPC başyapıtı.
- **İlgili Kurum** — *Official Cert Guide / Study Guide*: Güncel sınav hedeflerinin resmi referansı.
- **J. Allspaw / Google SRE** — *Site Reliability Engineering*: Üretim güvenilirliği ve operasyon.
- **R. C. Martin / M. Kleppmann** — *Mimari ve Veri Kaynakları*: Uzun ömürlü temel ilkeler.
- **A. B. Badiru / P. L. M.** — *Project & Quality Management*: Süreç ve risk yönetimi.
