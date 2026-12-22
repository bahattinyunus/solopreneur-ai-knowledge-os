[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🎓 Dağıtık Bulut Sistemleri Literatürü, Konsensüs ve Araştırma Metodolojisi

### *AWS Certified Architect · Kademe 05 Ders ve Uygulama Modülü*

> *“Büyük ölçekli bulut servisleri sabit doğruluk varsayımına değil; gecikmeleri, kuyruk sapmalarını (tail latency) ve kısmi arızaları yöneten istatistiksel sağlamlığa dayanır.”* — **Jeffrey Dean & Luiz André Barroso**

---

## 🎯 Modülün Amacı

Kademe 05; bulut bilişim mimarisi, dağıtık veri tabanları ve otonom güvenilirlik mühendisliği üzerine derin teknik incelemeler ve akademik araştırmalar yapacak mimarlara kurucu literatürü ve deneysel kıyaslama yöntemlerini sunar.

---

## 🏛️ Kurucu Makaleler ve Bulut Sistemleri Kanonu

| Yazar / Kurum | Kurucu Makale / Eser | Sistem Mimarisine Katkısı |
| :--- | :--- | :--- |
| **Jeffrey Dean & L. A. Barroso** | *The Tail at Scale* (CACM, 2013) | Büyük ölçekli dağıtık isteklerde $p99$ kuyruk gecikmesini düşürmek için hedged requests yöntemini tanımladı |
| **Giuseppe DeCandia vd. (Amazon)** | *Dynamo: Amazon's Highly Available Key-value Store* (SOSP, 2007) | Tutarlı karma (consistent hashing), vektör saatleri ve quorum ($N, R, W$) mimarisini popülerleştirdi |
| **Marc Brooker (AWS)** | *Amazon Builders' Library* / *Lambda & SnapStart* | Sunucusuz izolasyon (Firecracker microVM) ve kontrol düzlemi statik kararlılığını (*static stability*) formalize etti |
| **Leslie Lamport** | *Time, Clocks, and the Ordering of Events* | Dağıtık sistemlerde mantıksal saatler ve Paxos konsensüs temelini kurdu |
| **Eric Brewer** | *CAP Twelve Years Later* | Ağ bölünmesi (P) anında Tutarlılık (C) ile Erişilebilirlik (A) arasındaki pratik ödünleşimi açıkladı |

<!-- uaos:literatur -->
### 📚 Güncel Literatür Taraması

Aşağıdaki çalışmalar **Bulut bilişim** alanında 2020'den beri en çok atıf alanlardır. Literatür taramanıza bu beş çalışmayla başlayın; her biri için problem, yöntem ve bulguyu birer cümleyle özetleyin.

1. [Toward 6G Networks: Use Cases and Technologies](https://doi.org/10.1109/mcom.001.1900411) — Marco Giordani, Michele Polese, Marco Mezzavilla ve 2 diğer. *IEEE Communications Magazine*, 2020 · 2.840 atıf
2. [Convergence of Edge Computing and Deep Learning: A Comprehensive Survey](https://doi.org/10.1109/comst.2020.2970550) — Xiaofei Wang, Yiwen Han, Victor C. M. Leung ve 3 diğer. *IEEE Communications Surveys & Tutorials*, 2020 · 1.855 atıf
3. [Efficient GPT-4V level multimodal large language model for deployment on edge devices](https://doi.org/10.1038/s41467-025-61040-5) — Yuan Yao, Tianyu Yu, Ao Zhang ve 21 diğer. *Nature Communications*, 2025 · 1.832 atıf
4. [Edge-IIoTset: A New Comprehensive Realistic Cyber Security Dataset of IoT and IIoT Applications for Centralized and Federated Learning](https://doi.org/10.1109/access.2022.3165809) — Mohamed Amine Ferrag, Othmane Friha, Djallel Hamouda ve 2 diğer. *IEEE Access*, 2022 · 1.795 atıf
5. [Google Earth Engine for geo-big data applications: A meta-analysis and systematic review](https://doi.org/10.1016/j.isprsjprs.2020.04.001) — Haifa Tamiminia, Bahram Salehi, Masoud Mahdianpari ve 3 diğer. *ISPRS Journal of Photogrammetry and Remote Sensing*, 2020 · 1.720 atıf

> Listenin tamamı: [Araştırma Gündemi](../ARASTIRMA_GUNDEMI.md) · Kaynak: OpenAlex (CC0)
<!-- /uaos:literatur -->

---

## 🔬 Bulut Mimarisi Deneysel Araştırma Metodolojileri

1. **Kuyruk Gecikmesi (*Tail Latency*) Profilleme:** Ortalama değil $p50, p95, p99, p99.9$ persentiller üzerinden yük altında performans eğrisi çıkarılır.
2. **Biçimsel Doğrulama (TLA+):** Amazon S3, DynamoDB ve Aurora gibi kritik sistemlerde kilitlenme ve veri kaybı senaryolarını önceden yakalamak için TLA+ durum uzayı modellemesi kullanılır.
3. **Karşılaştırmalı Maliyet-Performans Pareto Analizi:** Eşdeğer iş yükü altında sunucusuz, konteyner (Fargate) ve ayrılmış VM kümelerinin birim istek maliyeti ($/1M req) modellenir.

---

## 📚 Başlıca İndeksli Yayınlar

- *ACM Symposium on Operating Systems Principles (SOSP)* & *USENIX OSDI / NSDI*
- *USENIX ATC*, *ACM Symposium on Cloud Computing (SoCC)*, *IEEE Transactions on Cloud Computing*

---

## ✅ Mimari Araştırma & RFC Kontrol Listesi

- [ ] Tüm arıza modları (tek AZ çökmesi, kontrol düzlemi kesintisi, ağ gecikme artışı, zehirli mesaj) analiz edildi.
- [ ] Tutarlılık modeli (güçlü vs. nihai tutarlılık) ve quorum ($R + W > N$) gereksinimleri açıkça belirlendi.
- [ ] Ölçüm deneylerinde soğuk başlangıç (*cold start*) ve sıcak durum (*warm*) istatistikleri ayrı raporlandı.
