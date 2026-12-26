# Çelik Yapılar

Bu ders modülü, İnşaat Mühendisliği alanında yapısal çelik elemanların ve birleşimlerinin çekme, basınç, eğilme, kesme, burulma ve bileşik etkiler altındaki davranışını ve limit durum esaslı tasarım ilkelerini ele alır. İçerik, ulusal **ÇYTHYE 2016** (Çelik Yapıların Tasarım, Hesap ve Yapım Esasları) ile Avrupa standardı **TS EN 1993-1-1 (Eurocode 3)** çerçevesine uyumlu olarak kurgulanmıştır.

---

## 1. Dersin Kapsamı ve Öğrenme Çıktıları

Bu modülü tamamlayan öğrenci:

- Yapı çeliklerinin (S235, S275, S355, S460) mekanik özelliklerini, süneklik, tokluk (Charpy V-çentik) ve kaynaklanabilirlik ölçütlerini yorumlar.
- Kesitleri yerel burkulma hassasiyetine göre Sınıf 1–4 (EC3) veya kompakt/kompakt olmayan/narin (ÇYTHYE) olarak sınıflandırır.
- Çekme elemanlarında akma, kopma (net alan, kayma gecikmesi) ve blok kırılma tahkiklerini yürütür.
- Basınç elemanlarında eğilmeli, burulmalı ve eğilmeli-burulmalı burkulma hesaplarıyla kritik taşıma gücünü tayin eder.
- Kirişlerde plastik eğilme, kesme, gövde ezilmesi ve yanal burulmalı burkulma (YBB) kontrollerini yapar.
- Bulonlu ve kaynaklı birleşimlerin, kolon taban plakalarının ve moment aktaran rijit birleşimlerin tasarımını gerçekleştirir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Anahtar Kavramlar ve Standart Maddeleri |
| :---: | :--- | :--- |
| **1** | Yapı Çeliği ve Tasarım Felsefesi | Gerilme-şekil değiştirme, artık gerilme, GKT ve YDKT (LRFD) felsefesi |
| **2** | Yük Kombinasyonları ve Malzeme Seçimi | TS EN 1990 / ÇYTHYE kombinasyonları, gevrekleşme, lameller yırtılma |
| **3** | Kesit Sınıflandırması | Başlık/gövde narinlik oranları ($c/t$, $\varepsilon$), plastik mafsal kapasitesi |
| **4** | Çekme Elemanları | Brüt akma, net kesit kırılması, $U$ kayma gecikmesi faktörü, blok kırılma |
| **5** | Basınç Elemanları ve Burkulma | Euler kritik yükü, etkin boy katsayısı $K$, burkulma eğrileri ($a_0, a, b, c, d$) |
| **6** | Yapma (Birleşik) Basınç Elemanları | Bağ levhalı ve örgülü kolonlar, eşdeğer narinlik, kesme rijitliği |
| **7** | Eğilme Elemanları: Kesit Dayanımı | Plastik mukavemet momenti $W_{pl}$, kesme alanı $A_v$, etkileşim koşulları |
| **8** | **Ara Sınav Haftası** | Çekme, basınç ve temel eğilme/kesme eleman tahkikleri |
| **9** | Yanal Burulmalı Burkulma (YBB) | $C_b$ / $C_1$ moment gradyanı katsayısı, yanal mesnet aralığı $L_p, L_r$ |
| **10** | Bileşik Eğilme ve Eksenel Kuvvet | P-M etkileşim denklemleri, ikinci mertebe etkiler ($B_1, B_2$ / $\alpha_{cr}$) |
| **11** | Bulonlu Birleşimler | Ezilme/kesme tipi ve sürtünme etkili yüksek mukavemetli bulonlar (8.8, 10.9) |
| **12** | Kaynaklı Birleşimler | Köşe ve küt kaynaklar, efektif boğaz kalınlığı $a$, eksantrik yüklenen kaynaklar |
| **13** | Kolon Taban Plakası ve Çerçeve Stabilitesi | Ankraj bulonları, çapraz sistemleri, sismik süneklik (TBDY 2018 Bölüm 9) |
| **14** | Yangın, Korozyon ve Yapım Detayları | Koruyucu kaplamalar, kritik sıcaklık, imalat toleransları ve genel tekrar |

---

## 3. Çekirdek Denklemler ve Yönetmelikler

### 3.1 Kısmi Güvenlik ve Dayanım Katsayıları

| Yönetmelik | Akma / Kesit ($\gamma_{M0}$ / $\phi$) | Burkulma ($\gamma_{M1}$ / $\phi_c$) | Kırılma / Birleşim ($\gamma_{M2}$ / $\phi$) |
| :--- | :---: | :---: | :---: |
| **TS EN 1993-1-1 (EC3)** | $\gamma_{M0} = 1.00$ | $\gamma_{M1} = 1.00$ | $\gamma_{M2} = 1.25$ |
| **ÇYTHYE 2016 (YDKT)** | $\phi_t = 0.90$, $\phi_b = 0.90$ | $\phi_c = 0.90$ | $\phi_t = 0.75$ (kopma) |

### 3.2 Temel Dayanım Denklemleri (Eurocode 3)

- **Basınç (Burkulma) Dayanımı:**
  $$N_{b,Rd} = \frac{\chi A f_y}{\gamma_{M1}}, \qquad \bar{\lambda} = \sqrt{\frac{A f_y}{N_{cr}}}, \qquad \Phi = 0.5\left[1 + \alpha(\bar{\lambda} - 0.2) + \bar{\lambda}^2\right]$$
  $$\chi = \frac{1}{\Phi + \sqrt{\Phi^2 - \bar{\lambda}^2}} \le 1.0$$
- **Eğilme ve Kesme Dayanımı (Sınıf 1–2):**
  $$M_{pl,Rd} = \frac{W_{pl} f_y}{\gamma_{M0}}, \qquad V_{pl,Rd} = \frac{A_v (f_y / \sqrt{3})}{\gamma_{M0}}$$
- **Eğilme–Kesme Etkileşimi:** $V_{Ed} > 0.5 V_{pl,Rd}$ durumunda gövde akma gerilmesi $\rho = \left(\frac{2V_{Ed}}{V_{pl,Rd}} - 1\right)^2$ oranında azaltılır.

---

## 4. Çözümlü Mühendislik Problemi (IPE 300 Kiriş Tahkiki)

**Soru:** Yanal burulmalı burkulmaya karşı basınç başlığı sürekli mesnetlenmiş $L = 6.0\text{ m}$ açıklıklı basit mesnetli bir kiriş, **S275** kalite **IPE 300** profilinden imal edilecektir. Karakteristik sabit yük $G_k = 10\text{ kN/m}$ (öz ağırlık dâhil) ve hareketli yük $Q_k = 12\text{ kN/m}$ olduğuna göre **TS EN 1993-1-1** kapsamında kesit sınıfı, eğilme ve kesme tahkiklerini yapınız.

*IPE 300 Profil Özellikleri:* $h = 300\text{ mm}$, $b = 150\text{ mm}$, $t_w = 7.1\text{ mm}$, $t_f = 10.7\text{ mm}$, $r = 15\text{ mm}$, $A = 5381\text{ mm}^2$, $W_{pl,y} = 628.4\text{ cm}^3$. S275 için ($t \le 40\text{ mm}$): $f_y = 275\text{ MPa}$, $\gamma_{M0} = 1.00$.

**Çözüm:**

1. **Tasarım Yükü ve İç Kuvvetler (Eurocode 0):**
   $$q_{Ed} = 1.35 G_k + 1.50 Q_k = 1.35(10) + 1.50(12) = 31.5\text{ kN/m}$$
   $$M_{Ed} = \frac{q_{Ed} L^2}{8} = \frac{31.5 \times 6.0^2}{8} = 141.75\text{ kN}\cdot\text{m}, \qquad V_{Ed} = \frac{q_{Ed} L}{2} = \frac{31.5 \times 6.0}{2} = 94.50\text{ kN}$$

2. **Kesit Sınıflandırması:**
   $$\varepsilon = \sqrt{\frac{235}{f_y}} = \sqrt{\frac{235}{275}} = 0.9244$$
   - *Basınç Başlığı:* $c_f = \frac{b - t_w - 2r}{2} = \frac{150 - 7.1 - 30}{2} = 56.45\text{ mm}$
     $$\frac{c_f}{t_f} = \frac{56.45}{10.7} = 5.28 \le 9\varepsilon = 8.32 \implies \textbf{Sınıf 1}$$
   - *Eğilme Altındaki Gövde:* $c_w = h - 2t_f - 2r = 300 - 21.4 - 30 = 248.6\text{ mm}$
     $$\frac{c_w}{t_w} = \frac{248.6}{7.1} = 35.01 \le 72\varepsilon = 66.56 \implies \textbf{Sınıf 1}$$
   Kesit **Sınıf 1** olduğundan plastik eğilme momenti kullanılabilir.

3. **Eğilme Dayanımı Tahkiki:**
   $$M_{pl,Rd} = \frac{W_{pl,y} f_y}{\gamma_{M0}} = \frac{628.4 \times 10^3 \times 275}{1.00} = 172.81 \times 10^6\text{ N}\cdot\text{mm} = 172.81\text{ kN}\cdot\text{m}$$
   $$\frac{M_{Ed}}{M_{pl,Rd}} = \frac{141.75}{172.81} = 0.820 \le 1.00 \implies \textbf{YETERLİ (\%82.0 kullanım)}$$
   *(Karşılaştırma: ÇYTHYE 2016 YDKT için $\phi_b M_{np} = 0.90 \times 172.81 = 155.53\text{ kN}\cdot\text{m}$ bulunur.)*

4. **Kesme Dayanımı ve Etkileşim Tahkiki:**
   $$A_v = A - 2 b t_f + (t_w + 2r)t_f = 5381 - 2(150)(10.7) + (7.1 + 30)(10.7) = 2567.97\text{ mm}^2$$
   $$V_{pl,Rd} = \frac{A_v (f_y / \sqrt{3})}{\gamma_{M0}} = \frac{2567.97 \times 158.77}{1.00} = 407.72\text{ kN}$$
   $V_{Ed} = 94.50\text{ kN} \le 0.5 V_{pl,Rd} = 203.86\text{ kN}$ olduğundan kesme güvenliği sağlanmış olup eğilme-kesme azaltmasına gerek yoktur.

---

## 5. Laboratuvar ve Saha Uygulaması

- **Çekme Deneyi ve Kaynak Kalite Kontrolü (NDT):** S275/S355 kupon numunelerinde akma/kopma ve uzama ölçümü; sahada köşe ve küt kaynakların **gözle muayene (VT)**, **sıvı penetrant (PT)**, **manyetik parçacık (MT)** ve **ultrasonik muayene (UT)** yöntemleriyle EN ISO 5817 kalite seviyelerine göre kontrolü.
- **Birleşim Tasarım Atölyesi:** Endüstriyel hol çerçevesinde alın levhalı moment birleşiminin ve makas düğüm noktasının el hesabı + IDEA StatiCa / Tekla Structures veya RFEM ile doğrulanıp imalat paftasına dönüştürülmesi.

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- T.C. Çevre ve Şehircilik Bakanlığı, *Çelik Yapıların Tasarım, Hesap ve Yapım Esasları (ÇYTHYE 2016)*, Ankara.
- TSE, *TS EN 1993-1-1 (Eurocode 3): Çelik Yapıların Tasarımı — Genel Kurallar ve Bina Kuralları*.
- TSE, *TS EN 1993-1-8: Birleşimlerin Tasarımı*.
- Segui, W. T., *Steel Design*, Cengage Learning.
- Salmon, C. G., Johnson, J. E. ve Malhas, F. A., *Steel Structures: Design and Behavior*, Pearson.
- Deren, H., Uzgider, E., Piroğlu, F. ve Çağlayan, Ö., *Çelik Yapılar*, Çağlayan Kitabevi.

---

## 7. Öz-Değerlendirme Soruları

1. Sürtünme etkili yüksek mukavemetli bulonlu birleşimlerde yüzey hazırlığının ($\mu$ sürtünme katsayısı) kayma dayanımına etkisi nedir?
2. Kirişlerde yanal burulmalı burkulma davranışını kontrol eden geometrik ve yükleme kaynaklı başlıca parametreleri açıklayınız.
3. Sınıf 3 ve Sınıf 4 kesitlerin eğilme dayanımında plastik moment yerine sırasıyla hangi özellikler kullanılır?
4. TBDY 2018 Bölüm 9'a göre çelik çerçevelerde süneklik düzeyi yüksek sistemlerde neden "güçlü kolon–zayıf kiriş" ilkesi zorunludur?
5. Çelik bir binada soğuk şekillendirilmiş (CFS) profillerle sıcak haddelenmiş profiller arasındaki tasarım farkları nelerdir?
