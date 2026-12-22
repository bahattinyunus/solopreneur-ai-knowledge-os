[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏗️ İnşaat Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *İnşaat Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Sağlam bir yapı yalnızca yükü taşımaz; zamanı, depremi ve doğanın dengesini saygıyla karşılar.” — **Mimar Sinan***

Bu modül, **İnşaat Mühendisliği** (İnşaat, Yapı, Altyapı, Harita ve Çevre Mühendisliği) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Süneklik** | Ductility | Yapı elemanının taşıma gücünü kaybetmeden plastik şekil değiştirme yeteneği. |
| **Zemin Sıvılaşması** | Liquefaction | Deprem sırasında suya doygun gevşek kumların kayma direncini yitirmesi. |
| **BIM** | Building Information Modeling | Yapının geometri, maliyet, takvim ve işletme verilerini bütünleştiren dijital model. |
| **GNSS / RTK** | Real-Time Kinematic | Santimetre düzeyinde anlık uydu konumlandırma tekniği. |
| **BOİ / KOİ** | BOD / COD | Su ve atıksuda organik kirlilik yükünü ölçen biyokimyasal/kimyasal oksijen ihtiyacı. |
| **Hidrolik İletkenlik** | Hydraulic Conductivity | Zemin veya kaya ortamının suyu iletme yeteneği (m/s). |
| **Spektral İvme** | Spectral Acceleration | Belirli periyot ve sönümdeki yapıların maruz kaldığı tasarım deprem ivmesi. |
| **Taşıma Gücü** | Bearing Capacity | Zeminin kesme kırılması yaşamadan taşıyabileceği maksimum temel basıncı. |
| **CBS / GIS** | Geographic Information Systems | Mekansal verilerin depolanması, analizi ve haritalandırılması platformu. |
| **Yaşam Döngüsü Değerlendirmesi** | LCA | Bir yapının hammaddeden yıkıma toplam çevresel etkisinin nicel hesabı. |
| **Kararlı Akım** | Steady Flow | Zamanla hız ve debi özelliklerinin sabit kaldığı hidrolik rejim. |
| **Kentsel Isı Adası** | Urban Heat Island | Yapılı çevrenin doğal çevreye göre daha yüksek sıcaklık göstermesi. |

<!-- uaos:gorsel -->
![Sivil mühendislik](../../../assets/lessons/civil_engineering.webp)

> **🔎 Kavram Odağı · Sivil mühendislik** — Sivil mühendislik, bir mühendislik dalıdır. Yollar, köprüler, kanallar, barajlar, havaalanları, kanalizasyon sistemleri, boru hatları, binalar, demiryolları, kamu işleri de dahil olmak üzere tasarım, inşaat ve bakım ile ilgilenir. Sivil mühendislik geleneksel olarak bir dizi alt disipline ayrılmıştır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Sivil_m%C3%BChendislik)
>
> *Görsel: Tennessee Valley Authority · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TVA_engineers_monitoring_Tellico_Dam_model.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Deprem ve Tasarım Yönetmelikleri:** Yapısal tasarımda TBDY 2018, TS 500, Eurocode 2/3/8 esas alınır.
- **Koordinat ve Datum:** Harita ve altyapı projelerinde ITRF96/TM veya WGS84 datum ve yükseklik sistemi açıkça yazılır.
- **Çevresel Limit Değerler:** Emisyon ve deşarj analizlerinde WHO/AB direktifleri ve ulusal çevre yönetmelikleri referans alınır.
- **Metraj ve Maliyet:** Birim fiyat, keşif ve iş programları standart poz tanımlarına göre hazırlanır.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *İnşaat Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Matematik ve Fizik:** Kalkülüs, lineer cebir, vektör statiği ve temel hidrostatik.
- [ ] **CAD ve Harita Okuma:** Plan/kesit çizimi, ölçek ve koordinat okuma becerisi.
- [ ] **Malzeme ve Ölçüm Temeli:** Temel deney raporlama ve istatistiksel hata analizi.
- [ ] **Yönetmelik Okuryazarlığı:** Standart ve teknik şartname yapılarını takip edebilme.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **CBS & Uzaktan Algılama:** `QGIS`, `GDAL`, `PostGIS`, `GRASS GIS`, `SNAP (ESA)`
- **Yapı & Hidrolik:** `OpenSees`, `HEC-RAS`, `EPANET`, `SWMM`, `SAP2000/ETABS`
- **BIM & CAD:** `BlenderBIM/IfcOpenShell`, `FreeCAD`, `Revit`, `Civil 3D`

---

## 6. Birim ve Çizim Okuma Atölyesi

Bir projede ilk kontrol **birim tutarlılığıdır**: MPa = N/mm² = 1000 kN/m²; 1 kNm = 10⁶ Nmm. Donatı gösteriminde `4Ø20` dört 20 mm çubuk, `Ø8/15` 15 cm aralıklı 8 mm etriye demektir. C30/37 silindir/küp basınç dayanımını, B420C çeliğin karakteristik akma dayanımını ve süneklik sınıfını belirtir.

| Büyüklük | Elle hesap | Kesit hesabı |
| :--- | :--- | :--- |
| Kuvvet | kN | N |
| Uzunluk | m | mm |
| Moment | kNm | Nmm |
| Gerilme | kPa | MPa |

**Çözümlü örnek:** 12 cm kalınlığında, 5×6 m betonarme döşeme için beton birim hacim ağırlığı 25 kN/m³ alınsın. Alan 30 m², hacim 3,6 m³, toplam öz ağırlık 90 kN ve yayılı yük 3,0 kN/m²'dir. Son iki sonuç çarpılarak birbirini doğrular.

**Proje okuma sırası:** genel notlar → temel planı → kalıp planları → kolon aplikasyonu → donatı açılımları → hesap raporu. Her aşamada malzeme sınıfı, kot, paspayı ve zemin kabulleri karşılaştırılır. Plan ile rapordaki kesit boyutu farklıysa hesap geçerli sayılmaz.

**Görev:** Bir kalıp planındaki bir kirişin genişliğini, yüksekliğini, açıklığını, mesnetlerini ve taşıdığı döşemeleri tek sayfalık hesap föyüne aktarın. Her girdinin hangi paftadan geldiğini yazın.

**Kaynak:** Uğur Ersoy & Güney Özcebe, *Betonarme*; TS 500, simgeler ve tanımlar bölümü.

---

## 7. Çözümlü Pafta Okuma: Kiriş Yükü ve Mesnet Tepkisi

5 m açıklıklı bir kiriş, iki yanından toplam 3 m genişliğinde döşeme yükü alıyor. Döşeme öz ağırlığı ve kaplaması birlikte $4{,}5$ kN/m², kiriş kesiti $0{,}30\times0{,}50$ m ve beton birim hacim ağırlığı 25 kN/m³ olsun.

Döşemeden gelen çizgisel yük $4{,}5\times3=13{,}5$ kN/m, kirişin kendi ağırlığı $0{,}30\times0{,}50\times25=3{,}75$ kN/m olur. Toplam düzgün yayılı yük:

$$q=13{,}5+3{,}75=17{,}25\ \text{kN/m}$$

Basit mesnetli kirişte her bir mesnet tepkisi $R=qL/2=43{,}125$ kN olur. Bu hesap yalnızca kalıcı yük aktarımıdır; hareketli yük, duvar, deprem ve diğer birleşimler ayrıca eklenir.

**Kontrol soruları:** 3 m yük alma genişliği paftadaki komşu kiriş aralıklarıyla uyumlu mu? Kiriş öz ağırlığı döşeme kalınlığıyla çakışan hacim nedeniyle fazla mı sayılıyor? Mesnet gerçekten basit mi, yoksa süreklilik momenti var mı? Bu sorular yanıtlanmadan tek çubuk hesabı bütün yapıya genellenmez.

**Yaygın hatalar:** kN/m² ile kN/m'yi karıştırmak, cm cinsinden donatı aralığını metreye çevirmemek ve çizimdeki toplam yüksekliği faydalı yükseklik sanmak.

**Uygulama görevi:** Aynı kirişe 2 kN/m duvar yükü ekleyin; yük şemasını, mesnet tepkilerini ve kaynak pafta/kot listesini içeren bir hesap föyü hazırlayın.

**Kaynak:** Hibbeler, *Structural Analysis*, yük aktarımı ve mesnet tepkileri; TS 500, simgeler ve tanımlar.
