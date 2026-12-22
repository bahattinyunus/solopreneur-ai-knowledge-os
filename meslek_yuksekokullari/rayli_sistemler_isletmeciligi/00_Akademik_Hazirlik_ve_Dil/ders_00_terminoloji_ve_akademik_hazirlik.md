[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🔧 Raylı Sistemler İşletmeciliği Terminolojisi ve Akademik Hazırlık Modülü
### *Raylı Sistemler İşletmeciliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Uygulamaya dökülmeyen teori eksiktir; atölye ve saha ustalığı mühendisliğin can damarıdır.” — **El-Cezerî***

Bu modül, **Raylı Sistemler İşletmeciliği** (Uygulamalı Teknik Bilimler, Otomasyon ve Endüstri Teknolojileri (MYO)) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **LOTO** | Lockout / Tagout | Bakım sırasında enerji kaynaklarını kilitleyip etiketleme emniyet usulü. |
| **Kumpas / Mikrometre** | Precision Measurement | Milimetre ve mikron düzeyinde boyutsal ölçüm aletleri. |
| **Arıza Giderme** | Troubleshooting | Belirti → Hipotez → Ölçüm → Onarım → Doğrulama döngüsü. |
| **CAD / CAM** | Design & Manufacturing | Bilgisayar destekli teknik çizim ve takım yolu üretimi. |
| **Önleyici Bakım** | Preventive Maintenance | Arıza oluşmadan periyodik kontrol ve parça değişimi planı. |
| **PLC** | Programmable Logic Controller | Endüstriyel makineleri yöneten dayanıklı kontrol cihazı. |
| **Tolerans** | Tolerance | Üretim parçasında izin verilen alt ve üst boyut sapma sınırı. |
| **Topraklama** | Grounding | Kaçak akımı güvenli biçimde toprağa ileterek çarpılmayı önleme. |
| **Hidrolik / Pnömatik** | Fluid Power | Basınçlı yağ veya hava ile kuvvet ve hareket aktarımı. |
| **Şematik / P&ID** | Technical Schematic | Elektrik, tesisat veya mekanik bağlantıların standart diyagramı. |
| **5S Düzeni** | Workplace Organization | Ayıkla, düzenle, temizle, standartlaştır, sürdür atölye disiplini. |
| **İş Emri** | Work Order | Bakım/üretim görevini, süreyi ve kullanılan malzemeyi izleyen belge. |

<!-- uaos:gorsel -->
![Demiryolu taşımacılığı operasyonları](../../../assets/lessons/rail_transport_operations.webp)

> **🔎 Kavram Odağı · Demiryolu taşımacılığı operasyonları** — Demiryolu taşımacılığı operasyonları, demiryolunun günlük operasyonlarıdır. Bir demiryolunun iki ana bileşeni vardır: altyapı (hat, raylar, istasyonlar, yük tesisleri, viyadükler, tüneller) ve demiryolu araçları (yolcu vagonları, lokomotifler, yük vagonları). Bu iki bileşenin mülkiyeti ve işletimi yere göre değişmektedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Demiryolu_ta%C5%9F%C4%B1mac%C4%B1l%C4%B1%C4%9F%C4%B1_operasyonlar%C4%B1)
>
> *Görsel: Andrewrabbott · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:37800_of_Rail_Operations_Group_at_Derby_02.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Teknik Resim:** Çizimler ISO 128 izdüşüm ve TS EN standartlarına göre ölçülendirilir.
- **Ölçüm Kaydı:** Değerler birimi (`mm`, `V`, `A`, `bar`, `°C`) ve tolerans aralığıyla kaydedilir.
- **Bakım Raporu:** Arıza kodu, kök neden, değişen parça ve test sonucu iş emrine eksiksiz yazılır.
- **Güvenlik Etiketi:** Gerilim, basınç, yükseklik ve kimyasal risklerde standart uyarı işaretleri kullanılır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Raylı Sistemler İşletmeciliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Temel Matematik ve Fizik:** Dört işlem, oran-orantı, birim dönüşümü ve temel kuvvet/elektrik.
- [ ] **El Becerisi ve Dikkat:** Ölçüm aletleriyle özenli ve düzenli çalışma.
- [ ] **Şema Okuma İsteği:** Sembol ve bağlantı şemalarını adım adım takip.
- [ ] **Güvenlik Disiplini:** Uyarı levhaları ve koruyucu ekipman kurallarına uyum.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Çizim & Şema:** `FreeCAD`, `LibreCAD`, `QElectroTech`, `KiCad`
- **Simülasyon:** `LTspice`, `FluidSIM Demo`, `OpenPLC`
- **Takip & Veri:** `Excel/Sheets`, `Trello/Notion`, `Markdown`
