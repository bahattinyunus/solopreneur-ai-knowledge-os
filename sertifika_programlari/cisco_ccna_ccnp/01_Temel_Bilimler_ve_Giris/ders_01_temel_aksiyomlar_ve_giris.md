[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 📐 Cisco CCNA / CCNP: Temel Aksiyomlar ve Kuramsal Giriş
### *Cisco CCNA / CCNP · Kademe 01 Ders ve Uygulama Modülü*

> *“Ustalık, sınav günü değil; laboratuvarda defalarca kırıp onardığınız sistemlerin toplamıdır.” — **W. Edwards Deming***

Bu modül, **Cisco CCNA / CCNP** disiplinini ayakta tutan temel aksiyomları, kavramsal yasaları ve biçimsel ilkeleri tanıtır. Kademe 02–04 arasındaki tüm ileri dersler ve uygulamalar bu aksiyomatik zemin üzerine inşa edilir.

---

## 1. Epistemik Çekirdek İlkeler

- **Sınav Ağırlığına Göre Stratejik Hazırlık:** Resmi sınav kılavuzu (blueprint) yüzdelerini çalışma takvimine doğrudan yansıtmak.
- **Ezber Yerine Hands-On Laboratuvar:** Her kavramı sanal laboratuvar, yapılandırma dosyası veya vaka senaryosuyla bizzat doğrulamak.
- **Gerçek Dünya Mimari Muhakemesi:** Soruları en ucuz, en güvenli, en dayanıklı ve standarda en uygun çözüm mantığıyla okumak.

<!-- uaos:gorsel -->
![Ağ anahtarı](../../../assets/lessons/network_switch.webp)

> **🔎 Kavram Odağı · Ağ anahtarı** — Dağıtıcı (İngilizce: switch), bilgisayarların ve diğer ağ öğelerinin birbirlerine bağlanmasına olanak veren ağ donanımlarından biridir. OSI yedi katman modelinin 2. katmanında ve yeni dağıtıcılar IP routing yapabildiği için 3. katmanda da çalışır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/A%C4%9F_anahtar%C4%B1)
>
> *Görsel: Simon A. Eugster · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Netgear_Gigabit_Switch_5-port.jpg)*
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

1. **Kavram Haritası:** *Cisco CCNA / CCNP* için en az 12 temel kavramı neden-sonuç ve hiyerarşi oklarıyla tek sayfada görselleştirin.
2. **İlk İlkeler Çözümlemesi:** Alanda sık kullanılan bir kuralın veya formülün hangi varsayımlar altında geçerli olduğunu ve nerede bozulduğunu yazın.
3. **Başlangıç Problemi:** Temel yasalardan birini kullanarak somut bir örnek olgu/veri üzerinde adım adım çözüm üretin ve birimleri doğrulayın.
4. **Literatür Özeti:** Aşağıdaki kanonik kaynakların ilk bölümlerinden birini okuyup 300 kelimelik eleştirel özet çıkarın.

---

## 5. Kanonik Giriş Kaynakları

- **W. Odom** — *CCNA 200-301 Official Cert Guide*: Ağ temelleri ve IOS yapılandırma.
- **İlgili Kurum** — *Official Cert Guide / Study Guide*: Güncel sınav hedeflerinin resmi referansı.
- **J. Allspaw / Google SRE** — *Site Reliability Engineering*: Üretim güvenilirliği ve operasyon.
- **R. C. Martin / M. Kleppmann** — *Mimari ve Veri Kaynakları*: Uzun ömürlü temel ilkeler.
- **A. B. Badiru / P. L. M.** — *Project & Quality Management*: Süreç ve risk yönetimi.
