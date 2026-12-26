[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Ekolojik Restorasyon: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Ekolojik Restorasyon · Kademe 06 Ders ve Uygulama Modülü*

> *“Doğa yalnızca en sade ve en derin yasalarla konuşur; deney ise tek hakemdir.” — **Richard Feynman***

Bu modül, **Ekolojik Restorasyon** akademik birikimini; uluslararası restorasyon ilkelerine (SER), biyoçeşitlilik veri ve doğrulama standartlarına, karbon/doğa kredisi metodolojilerine, çevresel etki değerlendirmesi (ÇED) ve kurumsal ESG/TNFD raporlama çerçevelerine dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Ekolojik Restorasyon Standartları ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Restorasyon Çerçevesi** | **SER International Standards (2nd ed.) & 5-Star Recovery Wheel** | SER | Referans ekosistem tanımı, ekolojik bütünlük ve iyileşme ölçümü standardı. |
| **Mesleki Sertifikasyon** | **CERP / CERPIT (Certified Ecological Restoration Practitioner)** | SER | Alan deneyimi ve eğitim odaklı uluslararası restorasyon uygulayıcı belgesi. |
| **Tür ve Ekosistem Riski** | **IUCN Red List & Red List of Ecosystems (RLE)** | IUCN | Tür/habitat koruma statüsü ve restorasyon önceliklendirme protokolü. |
| **Biyoçeşitlilik Açık Verisi** | **Darwin Core & FAIR / GBIF** | TDWG / Force11 | Arazi gözlemlerinin küresel ölçekte yeniden kullanılabilir üstveri formatı. |
| **Karbon & Doğa Piyasaları** | **Verra VCS (VM0047), Gold Standard & TNFD** | Verra / GS / TNFD | Doğrulanabilir karbon tutumu, ek-sellik (additionality) ve kurumsal doğa-risk bildirimi. |
| **Çevre Yönetimi & Lab** | **ISO 14001, ISO/IEC 17025 & ÇED (EIA)** | ISO / ÇŞİDB | Çevresel yönetim sistemi, toprak/su laboratuvar kalibrasyonu ve mevzuat uyumu. |

---

## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Restorasyon Ekolojisi ve Referans Sistem (%30):** Süksesyon, trofik kaskadlar, toprak mikrobiyomu, hidrolojik bağlantısallık ve istilacı tür yönetimi.
2. **Saha Örneklemesi, CBS ve Uzaktan Algılama (%25):** Transekt/kadrat örneklemesi, biyoçeşitlilik indeksleri (Shannon, Simpson, Bray-Curtis), NDVI/EVI zaman serileri ve LiDAR tabanlı biyokütle tahmini.
3. **İzleme, Doğrulama ve Karbon Muhasebesi (%25):** BACI (Before-After-Control-Impact) deney tasarımı, taban çizgisi (baseline), sızıntı (leakage) ve kalıcılık (permanence) hesabı.
4. **Hukuk, Paydaş Katılımı ve Biyoetik (%20):** ÇED mevzuatı, yerel topluluk rızası (FPIC), IUCN ilkeleri ve doğa temelli çözümlerin (NbS) sosyo-ekonomik sürdürülebilirliği.

---

## 3. Çözümlü Vaka Analizi: Bozulmuş Sulak Alan Restorasyonunda Çeşitlilik ve Karbon Doğrulaması

**Senaryo:** Tarım amaçlı kurutulmuş $120\text{ ha}$ büyüklüğündeki bir sulak alanın yeniden ıslatılması (rewetting) projesi başlatılmıştır. Restorasyon öncesi (T0) ve 3 yıl sonrası (T3) kuş/bitki örnekleme verileri aşağıdadır:

| Tür Grubu | T0 (Bozulmuş Alan) Birey Sayısı | T3 (Restorasyon Sonrası) Birey Sayısı |
| :--- | :---: | :---: |
| Tür A (Yaygın istilacı/tarım türü) | $80$ | $25$ |
| Tür B (Yerli sulak alan bitkisi) | $10$ | $25$ |
| Tür C (Sazlık/habitat göstergesi) | $10$ | $25$ |
| Tür D (Nadir/endemik göçmen türü) | $0$ | $25$ |

**Nicel Değerlendirme (Shannon Çeşitlilik İndeksi $H' = -\sum p_i \ln p_i$):**
- **T0 ($N = 100$):** $p = [0.80, 0.10, 0.10, 0.00]$.
  $$H'_{T0} = -\left(0.80\ln 0.80 + 0.10\ln 0.10 + 0.10\ln 0.10\right) \approx 0.1785 + 0.2303 + 0.2303 = \mathbf{0.639}$$
- **T3 ($N = 100$):** $p = [0.25, 0.25, 0.25, 0.25]$.
  $$H'_{T3} = -4 \times (0.25 \ln 0.25) = \ln 4 \approx \mathbf{1.386}$$
- **Ekolojik Yorum ve MRV Denetimi:** Shannon indeksi $\%117$ artmış, Pielou eşitlik indeksi $J' = H' / \ln S$ değeri $0.58$'den $1.00$'a yükselmiş ve istilacı baskınlık kırılmıştır. Ancak karbon kredisi doğrulaması (Verra/Gold Standard) için yalnızca bitki çeşitliliği yeterli değildir: (i) kontrol parseli ile **BACI tasarımı** üzerinden doğal yağış dalgalanmasının etkisi ayrıştırılmalı, (ii) su tablası yükseltilmesine bağlı **metan ($\text{CH}_4$) emisyon artışı** net $\text{CO}_2\text{e}$ dengesinden düşülmeli ve (iii) komşu parsellerde yeni kurutma kaynaklı **sızıntı (leakage)** kontrol edilmelidir.

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **BACI İzleme ve Raporlama Şablonu:** Restorasyon öncesi/sonrası ve referans alanı karşılaştıran Python/R analiz defteri (Shannon, Bray-Curtis, güç analizi).
- [ ] **CBS / Uydu Zaman Serisi Haritası:** QGIS/Google Earth Engine ile NDVI, NDWI veya arazi örtüsü değişimi analizi.
- [ ] **Darwin Core Veri Paketi:** Örnek saha gözlemlerinin zorunlu alanlarla (`occurrenceID`, `scientificName`, `decimalLatitude`, `eventDate`) temizlenmiş CSV ve üstveri dosyası.
- [ ] **SER 5-Yıldız İyileşme Tekerleği ve Risk Notu:** Proje alanının 6 ekolojik özniteliği (tür bileşimi, yapısal çeşitlilik, ekosistem işlevi, dış değişimler, tehdit yokluğu, fiziksel koşullar) üzerinden öz-değerlendirmesi.

---

## 5. Ekolojik Restorasyon Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | Field Ecologist / GIS & Monitoring Specialist | Arazi örneklemesi, toprak/su analizi ve Darwin Core veri girişi. |
| **Kıdemli (L5)** | Senior Restoration Ecologist (CERP) | Restorasyon planlaması, BACI tasarımı ve ÇED/izleme yönetimi. |
| **Lider (L6)** | Biodiversity / Nature-based Solutions Lead | Verra/TNFD doğrulama, fon (Horizon/GEF/TÜBİTAK) ve paydaş yönetimi. |
| **Üst Düzey (L7+)** | Principal Ecologist / Chief Sustainability Officer | Havza/ulusal ölçekte ekosistem koruma ve iklim stratejisi. |

---

## 6. Kaynakça

- Gann, G. D., et al. (2019). International principles and standards for the practice of ecological restoration (2nd ed.). *Restoration Ecology*, 27(S1), S1–S46.
- IUCN. (2020). *IUCN Global Standard for Nature-based Solutions*. Gland, Switzerland.
- Wieczorek, J., et al. (2012). Darwin Core: An evolving community-developed biodiversity data standard. *PLoS ONE*, 7(1), e29715.
- Taskforce on Nature-related Financial Disclosures (TNFD). (2023). *Recommendations of the TNFD (LEAP Approach)*.
- Verra. (2023). *VM0047: Afforestation, Reforestation, and Revegetation Methodology*.

---

## 7. Öz-Değerlendirme Soruları

1. Bir restorasyon projesinde tek bir "öncesi-sonrası" ölçümü yerine neden kontrol ve referans alanı içeren **BACI** (Before-After-Control-Impact) tasarımı gerekir?
2. Ağaçlandırma/sulak alan restorasyonu projelerinde karbon kredisi doğrulaması yapılırken **eksellik (additionality)**, **sızıntı (leakage)** ve **kalıcılık (permanence)** riskleri nasıl kanıtlanır?
3. Kurutulmuş bir turbalık veya sulak alan yeniden ıslatıldığında karbondioksit salımı düşerken metan ($\text{CH}_4$) emisyonunun artabilmesi net iklim etkisini nasıl hesaplamayı gerektirir?
4. SER'in 5-Yıldız İyileşme Tekerleği (5-Star Recovery Wheel) yalnızca tür zenginliğini (S) saymaktan neden daha kapsamlı bir başarı ölçütüdür?
5. Bir saha araştırmasının GBIF/FAIR ilkeleriyle uyumlu sayılması için `Darwin Core` kapsamında hangi temel üstveri alanlarının doldurulması zorunludur?
