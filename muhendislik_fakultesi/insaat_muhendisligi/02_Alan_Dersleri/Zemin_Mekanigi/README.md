# Zemin Mekaniği

Bu ders modülü, yapı yüklerini zemine güvenle aktarmak için gerekli olan **Zemin Mekaniği** ilkelerini — zemin oluşumu, fiziksel sınıflandırma, boşluk suyu basıncı, efektif gerilme, sızma, sıkışabilirlik/konsolidasyon, kayma mukavemeti ve yanal toprak basıncı — kapsar. *Temel Mühendisliği* ve *Geoteknik Deprem Mühendisliği* derslerinin temelini oluşturur.

---

## 1. Dersin Kapsamı ve Öğrenme Çıktıları

Bu modülü tamamlayan öğrenci:

- Üç fazlı zemin modelinden yararlanarak su muhtevası, boşluk oranı, porozite, doygunluk derecesi ve birim hacim ağırlıkları hesaplar.
- Elek analizi, hidrometre ve Atterberg kıvam limitleriyle zeminleri **USCS (Birleştirilmiş Zemin Sınıflandırma Sistemi)** ve **TS 1500**'e göre sınıflandırır.
- Terzaghi efektif gerilme ilkesi çerçevesinde hidrostatik ve sızma koşullarında düşey gerilme dağılımlarını çizer.
- Darcy yasası ve akım ağları (flow net) yardımıyla sızma debisi, boşluk suyu basıncı ve kabarma/borulanma güvenliğini hesaplar.
- Ödometre verilerinden ön konsolidasyon basıncını ($\sigma'_p$), aşırı konsolidasyon oranını ($OCR$), oturma miktarını ve süresini tayin eder.
- Mohr-Coulomb kırılma ölçütü, kesme kutusu ve üç eksenli deneylerden ($UU, CU, CD$) kayma mukavemeti parametrelerini ($c, \phi$) belirler.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Anahtar Kavramlar ve Standartlar |
| :---: | :--- | :--- |
| **1** | Zemin Oluşumu ve Mineraloji | Kohezyonlu/kohezyonsuz zeminler, kil mineralleri, yapısal davranış |
| **2** | Faz İlişkileri ve İndeks Özellikler | $w, e, n, S_r, G_s, \gamma, \gamma_d, \gamma_{sat}$, bağıl sıkılık ($D_r$) |
| **3** | Dane Boyu Dağılımı ve Kıvam Limitleri | $C_u, C_c$, likit/plastik/büzülme limitleri, USCS ve AASHTO sınıflaması |
| **4** | Zemin Sıkıştırma (Kompaksiyon) | Standart ve Modifiye Proctor deneyleri, $w_{opt}$, $\gamma_{d,\max}$, saha kontrolü |
| **5** | Geçirimlilik ve 1B Sızma | Darcy yasası, sabit/düşen seviyeli permeametre, eşdeğer $k_x, k_z$ |
| **6** | 2B Sızma ve Akım Ağları | Laplace denklemi, sızma debisi, kritik hidrolik eğim $i_{cr}$, borulanma |
| **7** | Efektif Gerilme İlkesi | $\sigma = \sigma' + u$, kapilarite, artezyen ve sızma kuvveti etkileri |
| **8** | **Ara Sınav Haftası** | Sınıflandırma, kompaksiyon, geçirimlilik ve efektif gerilme |
| **9** | Zemin İçinde Gerilme Artışı | Boussinesq, Westergaard, 2:1 yaklaşımı, Newmark etki abakları |
| **10** | Sıkışabilirlik ve Konsolidasyon | Terzaghi 1B konsolidasyon teorisi, $C_c, C_r, c_v, T_v, U$, ikincil oturma |
| **11** | Kayma Mukavemeti ve Deney Yöntemleri | Mohr-Coulomb, kesme kutusu, serbest basınç, üç eksenli ($UU/CU/CD$) |
| **12** | Drenajlı ve Drenajsız Davranış | Skempton $A, B$ katsayıları, aşırı konsolide ve gevşek kum davranışı |
| **13** | Yanal Toprak Basınçları | Sükûnette ($K_0$), aktif ($K_a$) ve pasif ($K_p$), Rankine ve Coulomb teorileri |
| **14** | Şev Stabilitesi Giriş ve TBDY 2018 Bağlantısı | Sonsuz şev, Fellenius/Bishop yöntemi, zemin sınıfı ($ZA$–$ZF$) ve sıvılaşma |

---

## 3. Çekirdek Denklemler ve Standartlar

### 3.1 Temel Bağıntılar

- **Faz Bağıntısı:** $S_r e = w G_s$ ve $\gamma = \frac{G_s + S_r e}{1 + e}\gamma_w$
- **Efektif Gerilme:** $\sigma' = \sigma - u$
- **Darcy Yasası ve Kritik Eğim:** $v = k i = k \frac{\Delta h}{L}$, $i_{cr} = \frac{\gamma'}{\gamma_w} = \frac{G_s - 1}{1 + e}$
- **1B Konsolidasyon Oturması (Normal Konsolide Kil):**
  $$S_c = \frac{C_c H}{1 + e_0} \log_{10}\!\left(\frac{\sigma'_{v0} + \Delta\sigma'}{\sigma'_{v0}}\right), \qquad T_v = \frac{c_v t}{H_{dr}^2}$$
- **Mohr-Coulomb Kırılma Zarflı Dayanım:** $\tau_f = c' + \sigma' \tan\phi'$
- **Rankine Katsayıları (yatay yüzey):** $K_a = \tan^2(45^\circ - \phi'/2)$, $K_p = \tan^2(45^\circ + \phi'/2)$

### 3.2 İlgili Standartlar ve Yönetmelikler

- **TS 1900-1 / TS 1900-2:** İnşaat mühendisliğinde zemin laboratuvar deneyleri.
- **TS EN ISO 14688-1 / -2:** Zeminlerin tanımlanması ve sınıflandırılması.
- **TS EN 1997-1 (Eurocode 7):** Geoteknik tasarım genel kuralları.
- **TBDY 2018 (Bölüm 16):** Temel zemini ve temellerin deprem etkisi altında tasarımı (sıvılaşma ve zemin sınıflaması).

---

## 4. Çözümlü Mühendislik Problemi (1B Konsolidasyon Oturması)

**Soru:** Kalınlığı $H = 4.0\text{ m}$ olan doygun, normal konsolide bir kil tabakasının altında ve üstünde geçirimli kum tabakaları bulunmaktadır (çift yönlü drenaj). Kilin başlangıç boşluk oranı $e_0 = 0.85$, sıkışma indisi $C_c = 0.30$ ve konsolidasyon katsayısı $c_v = 1.6\text{ m}^2/\text{yıl}$'dır. Tabaka ortasında başlangıç düşey efektif gerilme $\sigma'_{v0} = 80\text{ kPa}$ olup geniş bir dolgu yükü nedeniyle $\Delta\sigma' = 60\text{ kPa}$ gerilme artışı oluşmaktadır.

a) Toplam birincil konsolidasyon oturmasını ($S_c$),  
b) %50 ve %90 konsolidasyon derecelerine ulaşılması için gereken süreleri ($t_{50}, t_{90}$) hesaplayınız.

**Çözüm:**

**a) Toplam Birincil Konsolidasyon Oturması ($S_c$):**
Normal konsolide kil için:
$$S_c = \frac{C_c H}{1 + e_0} \log_{10}\!\left(\frac{\sigma'_{v0} + \Delta\sigma'}{\sigma'_{v0}}\right) = \frac{0.30 \times 4.0}{1 + 0.85}\log_{10}\!\left(\frac{80 + 60}{80}\right)$$
$$\frac{1.20}{1.85} = 0.64865\text{ m}, \qquad \log_{10}(1.75) = 0.24304$$
$$S_c = 0.64865 \times 0.24304 = 0.1576\text{ m} \approx \mathbf{15.8\text{ cm}}$$

**b) Konsolidasyon Süreleri ($t_{50}$ ve $t_{90}$):**
Çift yönlü drenaj olduğundan en uzun drenaj yolu:
$$H_{dr} = \frac{H}{2} = \frac{4.0}{2} = 2.0\text{ m}$$
- %50 konsolidasyon ($U = 50\% \implies T_v = \frac{\pi}{4}(0.50)^2 = 0.197$):
  $$t_{50} = \frac{T_v H_{dr}^2}{c_v} = \frac{0.197 \times 2.0^2}{1.6} = 0.493\text{ yıl} \approx \mathbf{5.9\text{ ay}}$$
- %90 konsolidasyon ($U = 90\% \implies T_v = 0.848$):
  $$t_{90} = \frac{0.848 \times 2.0^2}{1.6} = \mathbf{2.12\text{ yıl}}$$

*(Not: Tek yönlü drenaj olsaydı $H_{dr} = 4.0\text{ m}$ olacak ve süreler dört katına çıkacaktı; ön yükleme ve düşey dren tasarımının önemi buradan kaynaklanır.)*

---

## 5. Laboratuvar ve Saha Uygulamaları

- **Zemin Mekaniği Laboratuvarı:** Elek analizi ve hidrometre deneyi, Casagrande likit limit ve plastik limit tayini, Standart Proctor kompaksiyon eğrisi, düşen/sabit seviyeli permeametre deneyi, ödometre konsolidasyon deneyi ($e-\log\sigma'$ grafiği) ve konsolidasyonsuz-drenajsız/konsolidasyonlu-drenajsız üç eksenli ($UU/CU$) kesme testleri.
- **Arazi Deneyleri:** Standart Penetrasyon Deneyi (SPT), Koni Penetrasyon Deneyi (CPT), Presiyometre ve Vane testi sonuçlarının korelasyonlarla laboratuvar verilerine bağlanması.

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Das, B. M. ve Sobhan, K., *Principles of Geotechnical Engineering*, Cengage Learning.
- Craig, R. F. ve Knappett, J. A., *Craig's Soil Mechanics*, CRC Press.
- Holtz, R. D., Kovacs, W. D. ve Sheahan, T. C., *An Introduction to Geotechnical Engineering*, Pearson.
- Uzuner, B. A., *Temel Zemin Mekaniği*, Derya Kitabevi.
- Özaydın, K., *Zemin Mekaniği*, Birsen Yayınevi.
- T.C. AFAD, *TBDY 2018 — Bölüm 16: Deprem Etkisi Altında Temel Zemini ve Temellerin Tasarımı*.

---

## 7. Öz-Değerlendirme Soruları

1. Aynı toplam gerilme altında su tablasının yükselmesi efektif gerilmeyi ve zemin kayma mukavemetini nasıl değiştirir?
2. Normal konsolide (NC) ve aşırı konsolide (OC) killerin drenajsız kesme altında ürettiği aşırı boşluk suyu basınçları neden zıt işaretlidir?
3. Kaba daneli zeminlerde borulanma (piping) göçmesi hangi hidrolik koşulda başlar ve nasıl önlenir?
4. Kompaksiyon sırasında optimum su muhtevasının kuru ve ıslak tarafında sıkıştırılan killi zeminlerin geçirimlilik ve şişme davranışlarını karşılaştırınız.
5. Gevşek ve suya doygun kumlarda deprem kaynaklı sıvılaşmanın mekanizmasını efektif gerilme ilkesiyle açıklayınız.
