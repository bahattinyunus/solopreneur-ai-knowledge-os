# 08. Bilgisayar Destekli Tasarım (CAD & Computational) 💻⚡

Mimari üretim sürecinin dijital dünyadaki izdüşümüdür. Bilgisayar yalnızca çizim hızlandıran bir elektronik kalem değil; tasarım problemini simüle eden, optimize eden ve disiplinler arası koordinasyonu güvenceye alan en güçlü ortak çalışandır.

## Dijital Mimarlık 101: Çizgiden Algoritmaya

Geleneksel tasarım ve üretim yöntemlerinin dijitalleşmesi dört birbirini tamamlayan katmandan oluşur:

### 1. CAD (Computer-Aided Design)

- **Tanım:** Kağıt-kalemle yapılan iki ve üç boyutlu çizimin geometrik hassasiyetle dijital ortama aktarılması.
- **Araçlar:** AutoCAD, BricsCAD, MicroStation, Rhino (NURBS modelleme).
- **Kazanım:** Ölçü hassasiyeti, katmanlı (*layer*) dosya yönetimi, hızlı revizyon ve CNC/lazer kesime doğrudan vektörel çıktı.

### 2. BIM (Building Information Modeling)

- **Tanım:** Binanın sadece geometrisinin değil; malzeme, termal performans, maliyet (`5B`), yapım takvimi (`4B`), işletme/bakım (`6B`) ve sürdürülebilirlik (`7B`) verilerinin tek bir ortak dijital ikizde tutulması.
- **Araçlar:** Revit, ArchiCAD, Allplan, Solibri, Navisworks.
- **Kazanım:** Mimari, statik ve MEP (mekanik-elektrik) disiplinleri arası çakışma tespiti (*clash detection*), otomatik metraj/keşif (BOQ) ve şantiye öncesi hata eliminasyonu.

### 3. Hesaplamalı (Computational) ve Parametrik Tasarım

- **Tanım:** Sabit biçimler çizmek yerine tasarım kurallarını, ilişkileri ve çevresel kısıtları (güneş açısı, yapısal açıklık, malzeme maliyeti) algoritma olarak kurgulama yaklaşımı.
- **Araçlar:** Rhino + Grasshopper, Dynamo, Python (`rhinoscriptsyntax`, `Compas`), Ladybug/Honeybee, Karamba3D.
- **Kazanım:** Karmaşık serbest yüzeylerin rasyonalizasyonu (panelizasyon), genetik algoritmalarla (Galapagos/Wallacei) çok amaçlı optimizasyon ve dijital fabrikasyona (robotik kol, 3B beton baskı) hazır üretim verisi.

### 4. Yapay Zeka (AI) ve Simülasyon Destekli Tasarım

- **Tanım:** Üretken modellerin erken konsept görselleştirmesinde, makine öğrenmesi algoritmalarının ise gün ışığı tahmini, kentsel yaya akışı ve enerji tüketimi kestiriminde kullanılması.
- **Kritik Sınır:** AI çıktıları hiçbir zaman yönetmelik uyumu, deprem güvenliği ve mekansal etik doğrulamasından geçirilmeden tasarım kararı olarak kabul edilmez.

## BIM ve Açık Veri Standartları (OpenBIM)

Küresel ölçekte büyük ölçekli kamu ve özel sektör projeleri açık standartlarla yürütülür:

| Standart / Kavram | Kurum / Kapsam | Uygulamadaki Rolü |
| :--- | :--- | :--- |
| **ISO 19650 (1–5)** | Bilgi yönetimi (CDE, EIR, BEP) | Proje paydaşları arasında tek doğruluk kaynağını (*Single Source of Truth*) kurar |
| **IFC4 / IFC4.3** | buildingSMART açık veri şeması | Farklı yazılımlar arasında (Revit ↔ ArchiCAD ↔ Tekla) kayıpsız model aktarımı |
| **BCF (BIM Collaboration Format)** | Çakışma ve revizyon iletişimi | Modeli tekrar göndermeden sorunlu bölgenin koordinat ve ekran görüntüsünü paylaşma |
| **LOD / LOIN** | Detay ve bilgi düzeyi (`LOD 100`–`500`) | Konseptten *as-built* teslimata kadar her elemanda beklenen geometri ve veri kapsamı |
| **gbXML / epJSON** | Enerji simülasyonu veri takası | BIM modelinden EnergyPlus/DesignBuilder'a otomatik zon ve kabuk aktarımı |

## Ders İçerikleri

- **Bilgisayar Destekli Çizim (CAD):** 2B teknik çizim standartları, blok/Xref kullanımı, ölçekli pafta yerleşimi (*layout/viewport*) ve NURBS tabanlı 3B modelleme.
- **Yapı Bilgi Modellemesi (BIM):** Akıllı bileşen (*Family/Object*) oluşturma, çalışma paylaşımı (*worksharing*), metraj tabloları, revizyon yönetimi ve **IFC4** dışa aktarım denetimi.
- **Hesaplamalı Tasarım (Computational):** Görsel programlama (*node-based*) ile liste/ağaç veri yapıları (`Data Tree`), güneş enerjisi tabanlı adaptif cephe kurgusu ve 3B yazıcı/lazer kesim prototipleme.
- **Mimari Görselleştirme ve Gerçek Zamanlı Motorlar:** Fiziksel tabanlı materyal (*PBR*), HDRI aydınlatma, render motorları (V-Ray, Twinmotion, Lumion, Unreal Engine) ve VR/AR ile mekansal deneyim testi.

## Stüdyo ve Laboratuvar Egzersizi: Güneş Duyarlı Parametrik Cephe Prototipi

**Amaç:** İstanbul (`41° K` enlemi) için güney yönelimli bir ofis cephesinde yazın aşırı güneş kazancını azaltırken kışın gün ışığını maksimize eden parametrik bir güneş kırıcı (*brise-soleil*) tasarlamak.

1. **Geometri Kurulumu (Rhino + Grasshopper):** `12 m × 4 m` cephe modülü üzerinde düşey/yatay eksenli panel ızgarası oluşturun. Panel dönüş açısını ($\theta \in [0°, 85°]$) bir dış parametre olarak tanımlayın.
2. **Çevresel Simülasyon (Ladybug Tools):** EPW iklim dosyasını bağlayın; 21 Haziran `13:00` ve 21 Aralık `12:00` güneş vektörlerini hesaplayın. Her panelin yüzey normali ile güneş vektörü arasındaki açıya bağlı olarak açıklık oranını otomatik ayarlayan kuralı kurun.
3. **Rasyonalizasyon ve Maliyet Kontrolü:** Üretimi ekonomik kılmak için sürekli değişen yüzlerce panel açısı yerine panelleri **k-means kümeleme** mantığıyla `4` standart açı grubuna indirin.
4. **Dijital Fabrikasyon Çıktısı:** Gruplanmış panelleri `1/20` ölçekte lazer kesim paftasına (`nesting`) otomatik olarak yerleştirin, karton/kontrplak maketini üretin ve BIM modeline **IFC** üzerinden aktarın.

## Değerlendirme Soruları

1. Geleneksel CAD katman mantığı ile BIM nesne tabanlı modelleme arasındaki üç temel farkı revizyon yönetimi ve metraj güvenilirliği açısından açıklayınız.
2. **ISO 19650** çerçevesinde bir Ortak Veri Ortamı'nda (*CDE*) bulunan `WIP`, `Shared`, `Published` ve `Archived` alanları hangi proje onay kapılarını temsil eder?
3. Parametrik tasarımda `Data Tree` (veri ağacı) yapısı neden kritik önem taşır? Yanlış eşleştirilmiş liste uzunluklarının (`longest list` / `graft` / `flatten`) geometride yol açacağı hatalara örnek veriniz.
4. Karmaşık bir serbest formlu cephede tüm cam panelleri birbirinden farklı üretmek yerine "soğuk büküm" veya "panel kümeleme" yöntemlerini uygulamak maliyet ve sürdürülebilirliği nasıl etkiler?

## Kaynakça

- Eastman, C., Teicholz, P., Sacks, R., & Liston, K. (2018). *BIM Handbook: A Guide to Building Information Modeling* (3rd ed.). Wiley.
- Tedeschi, A. (2014). *AAD – Algorithms-Aided Design: Parametric Strategies Using Grasshopper*. Le Penseur.
- Menges, A., & Ahlquist, S. (Eds.). (2011). *Computational Design Thinking*. Wiley.
- ISO 19650-1 & 19650-2 — *Organization and digitization of information about buildings and civil engineering works, including BIM*. ISO.
- buildingSMART International — *Industry Foundation Classes (IFC4) Specification*.
- Dunn, N. (2012). *Digital Fabrication in Architecture*. Laurence King Publishing.
