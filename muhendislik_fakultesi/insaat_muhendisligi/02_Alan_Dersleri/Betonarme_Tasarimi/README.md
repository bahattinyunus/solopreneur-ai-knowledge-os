# Betonarme Tasarımı

Bu ders modülü, İnşaat Mühendisliğinin temel yapısal tasarım disiplinlerinden biri olan **Betonarme Tasarımı** kapsamında beton ve donatı çeliğinin ortak çalışma mekanizmasını, taşıma gücü (limit durum) ve kullanılabilirlik ilkelerini, kiriş, kolon, döşeme, perde ve temel elemanlarının boyutlandırılmasını kapsar. İçerik **TS 500** ve **TBDY 2018** esaslarıyla tam uyumludur.

---

## 1. Dersin Kapsamı ve Öğrenme Çıktıları

Bu modülü başarıyla tamamlayan öğrenci:

- Beton sınıflarının (C25/30–C50/60) ve nervürlü donatı çeliklerinin (B420C, B500C) karakteristik/hesap dayanımlarını ve gerilme-şekil değiştirme modellerini kullanır.
- Dikdörtgen ve tablalı kesitlerde tek ve çift donatılı eğilme tasarımı yapar, dengeli/maksimum/minimum donatı sınırlarını ve sünekliği denetler.
- Kesme kuvveti ve eğik çekme etkisinde etriye/pilye hesabı yapar, burulma ve zımbalama (delme) güvenliğini sağlar.
- Kısa ve narin kolonlarda eksenel yük–eğilme momenti ($N-M$) etkileşim diyagramlarını kullanarak donatı tasarımı gerçekleştirir.
- Bir doğrultuda ve iki doğrultuda çalışan döşemelerin moment katsayıları, sehim ve çatlak genişliği kontrollerini yürütür.
- TBDY 2018 kapsamında süneklik düzeyi yüksek elemanlarda sarılma bölgeleri ve **güçlü kolon–zayıf kiriş** denetimini uygular.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Anahtar Kavramlar ve Yönetmelik |
| :---: | :--- | :--- |
| **1** | Betonarme Malzeme Özellikleri | $f_{ck}, f_{cd}, f_{ctd}, E_c$, B420C, aderans, sünme ve büzülme |
| **2** | Tasarım İlkeleri ve Yük Kombinasyonları | TS 500 taşıma gücü ilkesi ($1.4G + 1.6Q$), malzeme güvenlik katsayıları |
| **3** | Tek Donatılı Kesitlerde Eğilme | Eşdeğer dikdörtgen basınç bloğu ($0.85 f_{cd}, k_1$), dengeli donatı ($\rho_b$) |
| **4** | Çift Donatılı ve Tablalı (T/L) Kesitler | Basınç donatısı akma kontrolü, efektif tabla genişliği ($b_f$) |
| **5** | Kesme Kuvveti ve Kayma Tasarımı | $V_{cr}, V_c, V_w, V_{\max}$, etriye aralığı ve sarılma bölgesi kuralları |
| **6** | Aderans, Kenetlenme ve Bindirme Ekleri | $l_b$ kenetlenme boyu, gönye, moment dağılımına göre donatı kesme |
| **7** | Kullanılabilirlik: Sehim ve Çatlak Kontrolü | Etkin atalet momenti $I_e$, uzun süreli sehim çarpanı, $w_k$ çatlak sınırı |
| **8** | **Ara Sınav Haftası** | Eğilme, kesme, aderans ve kullanılabilirlik hesapları |
| **9** | Eksenel Basınç ve Kısa Kolonlar | Karşılıklı etki ($N-M$) diyagramı, etriye ve fretli kolon tasarımı |
| **10** | Narin Kolonlar ve İkinci Mertebe Etkiler | Moment büyütme katsayısı ($\beta$), narinlik sınırı ($\lambda = l_k / i$) |
| **11** | Bir ve İki Doğrultuda Çalışan Döşemeler | Plak şerit yöntemi, TS 500 Tablo 11.1 katsayıları, dişli/kaset döşeme |
| **12** | Kirişsiz Döşemelerde Zımbalama ve Burulma | Kritik zımbalama çevresi ($u_p$), kapalı etriye ve boyuna burulma donatısı |
| **13** | Temel Tasarımı (Tekil, Sürekli, Radye) | Zemin taşıma gücü, eğilme, tek yönlü kesme ve zımbalama tahkikleri |
| **14** | TBDY 2018 Depreme Dayanıklı Detaylandırma | Güçlü kolon–zayıf kiriş ($M_{ra}+M_{ru} \ge 1.2(M_{ri}+M_{rj})$), düğüm noktası kesmesi |

---

## 3. Çekirdek Denklemler ve Yönetmelikler

### 3.1 TS 500 Temel Malzeme ve Taşıma Gücü Bağıntıları

- Hesap dayanımları: $f_{cd} = \frac{f_{ck}}{1.5}$, $f_{ctd} = \frac{f_{ctk}}{1.5}$, $f_{yd} = \frac{f_{yk}}{1.15}$
- Çelik elastisite modülü: $E_s = 200.000\text{ MPa}$; beton için $E_c \approx 3250\sqrt{f_{ck}} + 14000\text{ MPa}$
- Dengeli donatı oranı:
  $$\rho_b = 0.85\,k_1\,\frac{f_{cd}}{f_{yd}}\,\frac{600}{600 + f_{yd}}$$
- Eğilme donatısı sınırları (sünek kırılma):
  $$\rho_{\min} = 0.8\,\frac{f_{ctd}}{f_{yd}} \le \rho \le \min(0.85\,\rho_b,\;0.020)$$
- Kesme dayanımı denklemleri:
  $$V_{cr} = 0.65\,f_{ctd}\,b_w\,d, \qquad V_c = 0.8\,V_{cr}, \qquad V_{\max} = 0.22\,f_{cd}\,b_w\,d$$
  $$\frac{A_{sw}}{s} \ge \frac{V_d - V_c}{f_{ywd}\,d}$$

### 3.2 İlgili Standartlar ve Yönetmelikler

- **TS 500:** Betonarme Yapıların Tasarım ve Yapım Kuralları.
- **TBDY 2018 (Bölüm 7):** Yerinde dökme betonarme binaların deprem etkisi altında tasarımı.
- **TS EN 206 / TS 13515:** Beton özellikleri, performans, imalat ve uygunluk ölçütleri.
- **TS EN 1992-1-1 (Eurocode 2):** Karşılaştırmalı Avrupa betonarme tasarım standardı.

---

## 4. Çözümlü Mühendislik Problemi (Kiriş Eğilme ve Kesme Tasarımı)

**Soru:** **C30/37** beton ve **B420C** çeliği kullanılarak imal edilecek $b_w = 300\text{ mm}$, $h = 500\text{ mm}$ ($d = 450\text{ mm}$) kesitli bir dikdörtgen kirişin tasarım eğilme momenti $M_d = 180\text{ kN}\cdot\text{m}$ ve tasarım kesme kuvveti $V_d = 160\text{ kN}$'dur. **TS 500**'e göre çekme donatısını ($A_s$) ve enine donatı (etriye) hesabını yapınız.

*Malzeme Hesap Değerleri:* $f_{cd} = 20.0\text{ MPa}$, $f_{ctd} = 1.27\text{ MPa}$, $k_1 = 0.82$, $f_{yd} = f_{ywd} = 365.2\text{ MPa}$.

**Çözüm:**

1. **Sınır Donatı Oranları:**
   $$\rho_b = 0.85(0.82)\left(\frac{20.0}{365.2}\right)\left(\frac{600}{600 + 365.2}\right) = 0.02373$$
   $$\rho_{\max} = \min(0.85\rho_b,\;0.020) = 0.0200, \qquad \rho_{\min} = 0.8\left(\frac{1.27}{365.2}\right) = 0.00278$$

2. **Eğilme Donatısı Hesabı ($a$ basınç bloğu derinliği):**
   $$M_d = 0.85 f_{cd} b_w a\!\left(d - \frac{a}{2}\right) \implies 180 \times 10^6 = 5100\,a\!\left(450 - \frac{a}{2}\right)$$
   $$a^2 - 900a + 70588.2 = 0 \implies a = 86.80\text{ mm}$$
   Tarafsız eksen derinliği $c = a / k_1 = 86.80 / 0.82 = 105.9\text{ mm}$ olup $c/d = 0.235$ bulunduğundan çekme donatısı kesinlikle akmıştır.
   $$A_s = \frac{M_d}{f_{yd}(d - a/2)} = \frac{180 \times 10^6}{365.2 \times (450 - 43.40)} = 1212.1\text{ mm}^2$$
   **Seçim:** **4Ø20** ($A_{s,\text{sağ}} = 1256.6\text{ mm}^2 \ge 1212.1\text{ mm}^2$).
   - $\rho = \frac{1256.6}{300 \times 450} = 0.00931$ ($0.00278 \le 0.00931 \le 0.0200$, **sünek ve uygun**).
   - *Taşıma gücü kontrolü:* $a = \frac{1256.6 \times 365.2}{5100} = 90.0\text{ mm} \implies M_r = 185.9\text{ kN}\cdot\text{m} \ge 180\text{ kN}\cdot\text{m}$.

3. **Kesme Dayanımı ve Etriye Hesabı:**
   $$V_{cr} = 0.65(1.27)(300)(450) = 111.4\text{ kN}, \qquad V_c = 0.8 V_{cr} = 89.2\text{ kN}$$
   $$V_{\max} = 0.22(20.0)(300)(450) = 594.0\text{ kN} \ge V_d = 160\text{ kN}\quad (\text{Gövde ezilmesi yok})$$
   Etriyenin taşıması gereken kuvvet: $V_w = V_d - V_c = 160.0 - 89.2 = 70.8\text{ kN}$.
   İki kollu **Ø8** etriye için ($A_{sw} = 2 \times 50.27 = 100.53\text{ mm}^2$):
   $$s \le \frac{A_{sw} f_{ywd} d}{V_w} = \frac{100.53 \times 365.2 \times 450}{70850} = 233.2\text{ mm}$$
   Konstrüktif maksimum aralık ($d/2 = 225\text{ mm}$) ve **TBDY 2018 sarılma bölgesi** kuralları ($\min(h/4 = 125,\; 8\phi_l = 160,\; 150\text{ mm}) = 125\text{ mm}$) gereği mesnetten itibaren $2h = 1000\text{ mm}$ boyunca **Ø8/100**, orta bölgede **Ø8/200** etriye yerleştirilir.

---

## 5. Laboratuvar ve Uygulama Atölyesi

- **Yapı Malzemeleri / Yapı Laboratuvarı:** Taze betonda çökme (slump) deneyi; 7 ve 28 günlük küp/silindir basınç dayanımı testleri; iki noktadan yüklenen tek donatılı ve aşırı donatılı kirişlerde çatlama momenti, rijitlik düşüşü ve kırılma modunun (sünek/gevrek) deneysel gözlemi.
- **Proje ve Detaylandırma Atölyesi:** 4 katlı bir betonarme konutun ideCAD/SAP2000/ETABS modelinden alınan kesit tesirleriyle kiriş açılımı, kolon aplikasyon planı ve temel donatı paftalarının TS 500 & TBDY 2018 çizim standartlarına göre hazırlanması.

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Ersoy, U. ve Özcebe, G., *Betonarme*, Evrim Yayınevi.
- Celep, Z. ve Kumbasar, N., *Betonarme Yapılar*, Beta Yayınevi.
- Wight, J. K., *Reinforced Concrete: Mechanics and Design*, Pearson.
- Park, R. ve Paulay, T., *Reinforced Concrete Structures*, Wiley.
- TSE, *TS 500 — Betonarme Yapıların Tasarım ve Yapım Kuralları*.
- T.C. AFAD, *Türkiye Bina Deprem Yönetmeliği (TBDY 2018)*.

---

## 7. Öz-Değerlendirme Soruları

1. Betonarme kirişlerde aşırı donatılı ($\rho > \rho_b$) kesit tasarımına neden izin verilmez? Göçme mekanizması açısından açıklayınız.
2. Kirişlerde kullanılan etriyelerin kesme kuvvetini taşımanın yanı sıra sargılama (çekirdek betonunu tutma) ve boyuna donatıyı burkulmaya karşı destekleme işlevlerini yorumlayınız.
3. Eksenel yük–moment ($N-M$) etkileşim diyagramındaki "dengeli kırılma noktası" hangi fiziksel durumu temsil eder?
4. Kısa bir kolonda sargı (etriye) aralığının sıklaştırılması eksenel taşıma gücünü ve sünekliği nasıl etkiler?
5. Bir betonarme yapıda yüksek dayanımlı beton (ör. C50) kullanmak çatlak ve sehim kontrolünü her zaman tek başına çözer mi? Tartışınız.
