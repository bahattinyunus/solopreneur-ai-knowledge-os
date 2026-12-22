[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ✈️ Düşük İrtifa Teknolojisi ve İHA Terminolojisi ve Akademik Hazırlık Modülü
### *Düşük İrtifa Teknolojisi ve İHA · Kademe 00 Ders ve Uygulama Modülü*

> *“Uçmak, yerçekimini inkâr etmek değil; fiziğin yasalarını kusursuz bir hassasiyetle yönetmektir.” — **Orville Wright***

Bu modül, **Düşük İrtifa Teknolojisi ve İHA** (Havacılık, Uzay ve Otonom Uçuş Sistemleri) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Taşıma-Sürükleme Oranı** | L/D Ratio | Aerodinamik verimlilik göstergesi; süzülme ve menzil belirleyicisi. |
| **Mach Sayısı** | Mach Number | Uçuş hızının ortamdaki ses hızına oranı; sıkıştırılabilirlik rejimi. |
| **Özgül İtki** | Specific Impulse ($I_{sp}$) | Birim yakıt debisi başına üretilen itki kuvveti; itki verimliliği. |
| **Statik Kararlılık** | Static Stability | Bozucu etkiden sonra uçağın denge durumuna dönme eğilimi. |
| **Breguet Menzil Denklemi** | Breguet Range | Aerodinamik, itki ve kütle oranını menzile bağlayan temel ilişki. |
| **Çırpıntı (Flutter)** | Aeroelastic Flutter | Aerodinamik ve yapısal modların kuplajıyla oluşan yıkıcı titreşim. |
| **Aviyonik Veri Yolu** | Avionics Bus | MIL-STD-1553, ARINC 429 veya CAN gibi deterministik uçuş haberleşme ağları. |
| **Delta-V ($\Delta v$)** | Velocity Budget | Yörünge manevraları için gereken toplam hız değişimi bütçesi. |
| **Yedeklilik** | Redundancy | Birincil bileşen arızasında görevi sürdüren paralel donanım/yazılım mimarisi. |
| **Uçuşa Elverişlilik** | Airworthiness | Hava aracının güvenli uçuş standartlarına uyduğunu belgeleyen resmi statü. |
| **Kalman Filtresi** | Sensor Fusion | IMU, GPS ve barometre verilerini optimal birleştiren durum kestiricisi. |
| **Tsiolkovsky Denklemi** | Rocket Equation | Yakıt kütlesi oranı ve egzoz hızından elde edilen $\Delta v$ sınırı. |

<!-- uaos:gorsel -->
![İnsansız hava aracı](../../../assets/lessons/unmanned_aerial_vehicle.webp)

> **🔎 Kavram Odağı · İnsansız hava aracı** — İnsansız hava aracı (İHA) veya dron, fiziksel olarak içinde insan bulunmayan bir tür uçan araçtır. Bazen helikopter anlamındaki dikuçar sözcüğünün insansız hava aracı anlamında kullanıldığı da görülmektedir. İHA'ların en önemli ve olmazsa olmaz bileşeni, yer tabanlı bir kontrolör ile uçak arasında bir iletişim sistemdir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/%C4%B0nsans%C4%B1z_hava_arac%C4%B1)
>
> *Görsel: Lt. Col. Leslie Pratt · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MQ-9_Reaper_UAV_(cropped).jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Eksen Takımları:** Gövde, rüzgar ve Dünya sabit (NED/ECEF) koordinat dönüşümleri Euler/kuaterniyon ile verilir.
- **Birim Standardı:** Hesaplarda SI esas alınır; operasyonel havacılıkta ft, kt, NM dönüşümleri açıkça yazılır.
- **Kütle Bütçesi:** Her tasarımda kuru kütle, faydalı yük, yakıt ve büyüme marjı (%10–15) ayrı raporlanır.
- **İzlenebilirlik:** Sistem gereksinimleri DO-178C / ARP4754A doğrulama matrisleriyle eşleştirilir.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Düşük İrtifa Teknolojisi ve İHA* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **İleri Matematik ve Mekanik:** Vektör analizi, diferansiyel denklemler ve rijit cisim dinamiği.
- [ ] **Termodinamik ve Akışkanlar:** Temel sıkıştırılabilir akış ve gaz dinamiği bilgisi.
- [ ] **Programlama & Simülasyon:** Python/C++ veya MATLAB ile diferansiyel denklem entegrasyonu.
- [ ] **İngilizce Teknik Literatür:** EASA/FAA/MIL standartlarını ve AIAA makalelerini okuma.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Aerodinamik & Görev:** `OpenVSP`, `XFLR5`, `SU2`, `OpenFOAM`, `GMAT`
- **Simülasyon & Otopilot:** `PX4`, `ArduPilot`, `MAVSDK`, `JSBSim`, `MATLAB/Simulink`
- **Yapı & CAD:** `FreeCAD`, `CalculiX`, `ParaView`, `Python (poliastro, scipy)`
