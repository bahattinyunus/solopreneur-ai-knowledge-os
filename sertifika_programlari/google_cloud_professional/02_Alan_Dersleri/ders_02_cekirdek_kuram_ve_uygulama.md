[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Google Cloud Professional: Çekirdek Kuram ve Uygulama
### *Google Cloud Professional · Kademe 02 Ders ve Uygulama Modülü*

> *“Ustalık, sınav günü değil; laboratuvarda defalarca kırıp onardığınız sistemlerin toplamıdır.” — **W. Edwards Deming***

Güncel sınav blueprint'ine dayalı sistematik tekrar, hands-on laboratuvar, süreli deneme analizi ve portfolyo üretimini birleştirir. Bu modül, **Google Cloud Professional** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Sınav Blueprint Analizi ve Temeller | Hedef alanlar, önkoşullar, laboratuvar ortamı kurulumu | Kişisel çalışma takvimi |
| 3–4 | Çekirdek Mimari / Çerçeve Alanı I | En yüksek ağırlıklı kavramların derinlemesine incelemesi | Kavram ve özet kartları |
| 5–6 | Çekirdek Mimari / Çerçeve Alanı II | İkinci yüksek ağırlıklı alan ve uygulamalı konfigürasyon | Laboratuvar uygulama defteri |
| 7–8 | Güvenlik, Yönetişim ve Risk | Erişim kontrolü, uyum, felaket kurtarma veya kalite | Risk & kontrol matrisi |
| 9–10 | Uygulama, Operasyon ve Sorun Giderme | Gerçek dünya vaka senaryoları ve arıza çözüm akışları | Senaryo çözüm günlüğü |
| 11–12 | Tam Süreli Denemeler ve Hata Analizi | Zaman yönetimi, PBQ pratikleri ve zayıf alan kapatma | Hata analizi ve skor grafiği |
| 13–14 | Son Tekrar ve Sertifika Sonrası Portföy | Hızlı referans notları, sınav günü ve proje kanıtı | Doğrulanmış portfolyo projesi |

<!-- uaos:gorsel -->
![Sanal makine](../../../assets/lessons/virtual_machine.webp)

> **🔎 Kavram Odağı · Sanal makine** — Sanal makine, bilgisayar biliminde programları gerçek bir bilgisayar sistemindeki gibi çalıştıran mekanizmaların yazılım uyarlamasıdır. Sanal Makine, işletim sistemi ile bilgisayar platformu arasında bir sanal ortam yaratır ve bu sanal ortam üzerinde yazılımların çalıştırabilmesine imkân verir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Sanal_makine)
>
> *Görsel: Software: Haiku, Inc. and Red Hat, Inc. Screenshot: VulcanSphere · GPL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Virt-manager_3.2.0_QEMU_KVM_screenshot.png)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Resmi Blueprint & Hedef"] --> B["Çekirdek Teori & Özet"]
    B --> C["Hands-On Lab / Vaka Pratiği"]
    C --> D["Süreli Deneme Sınavı"]
    D --> E["Zayıf Alan Kök Neden Tekrarı"]
    E -->|"Hedef Skor %85+"| F["Sınav & Portfolyo"]
```

---

## 3. Uygulamalı Hazırlık ve Yanlış Analizi Protokolü

1. **Blueprint Eşleştirme:** Tüm çalışma notları resmi sınav alt başlık kodlarıyla (ör. `Domain 1.2`) etiketlenir.
2. **Haftalık Uygulama:** Haftada en az 1 uçtan uca laboratuvar veya zamanlı vaka sorusu kaynaktan bağımsız kurulur.
3. **3 Sütunlu Hata Günlüğü:** Her yanlış soruda *(a) Doğru kavram nedir? (b) Neden çeldiriciye gittim? (c) Hangi anahtar kelime ayırt eder?* doldurulur.
4. **Sınav Hazırlık Eşiği:** Farklı kaynaklardan üst üste 3 denemede en az **%82–85** tutarlılık sağlanmadan sınava girilmez.
5. **Sertifika Sonrası Kanıt:** Öğrenilen mimari GitHub'da belgelenmiş örnek bir proje veya vaka özeti olarak yayınlanır.

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Yüksek Ağırlıklı Çekirdek Alanlar (%40)** | — | Resmi blueprint'teki birincil kavram ve tasarım. |
| **Güvenlik, Risk ve Uyum (%25)** | — | Politikalar, yetkilendirme ve standartlar. |
| **Uygulama ve Operasyon (%20)** | — | Pratik konfigürasyon ve vaka senaryoları. |
| **Sorun Giderme ve Deneme (%15)** | — | Zaman yönetimi, PBQ ve hata kök neden analizi. |

---

## 5. Kanonik Ders Kitapları

- **Google Cloud** — *Cloud Architecture Framework*: Güvenilirlik, güvenlik ve maliyet ilkeleri.
- **İlgili Kurum** — *Official Cert Guide / Study Guide*: Güncel sınav hedeflerinin resmi referansı.
- **J. Allspaw / Google SRE** — *Site Reliability Engineering*: Üretim güvenilirliği ve operasyon.
- **R. C. Martin / M. Kleppmann** — *Mimari ve Veri Kaynakları*: Uzun ömürlü temel ilkeler.
- **A. B. Badiru / P. L. M.** — *Project & Quality Management*: Süreç ve risk yönetimi.
