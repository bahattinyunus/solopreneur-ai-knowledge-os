# Statik ve Mukavemet

Bu ders modülü, İnşaat Mühendisliğinin ilk temel mekanik halkasını oluşturur: **Statik** rijit cisimlerin denge koşullarını, **Mukavemet** (Cisimlerin Dayanımı) ise şekil değiştirebilir katı cisimlerin dış yükler altındaki iç gerilme, şekil değiştirme, eğilme, burulma ve burkulma davranışlarını inceler.

---

## 1. Dersin Kapsamı ve Öğrenme Çıktıları

Bu modülü başarıyla tamamlayan öğrenci:

- Düzlem ve uzay kuvvet sistemlerini bileşke kuvvet ve moment çiftine indirger; serbest cisim diyagramı (SCD) çizerek mesnet ve bağlantı tepkilerini hesaplar.
- Ağırlık merkezi, statik moment ($Q$), atalet momenti ($I_x, I_y, I_{xy}$) ve asal atalet eksenlerini (Steiner / paralel eksen teoremi dâhil) tayin eder.
- Eksenel yük, kesme, burulma ve eğilme etkileri altında normal ($\sigma$) ve kayma ($\tau$) gerilmelerini ve bunlara eşlik eden uzama/dönme/sehimleri hesaplar.
- Düzlem gerilme durumlarında **Mohr Çemberi** ile asal gerilmeleri ($\sigma_1, \sigma_2$) ve maksimum kayma gerilmesini ($\tau_{\max}$) bulur.
- Sünek ve gevrek malzemeler için akma/kırılma teorilerini (Tresca, von Mises, Rankine) uygulayarak emniyet katsayısı değerlendirmesi yapar.
- Narin basınç çubuklarında Euler burkulma yükünü ve kritik narinlik oranını hesaplar.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Anahtar Kavramlar ve Formüller |
| :---: | :--- | :--- |
| **1** | Vektörler, Kuvvet ve Denge | Skaler/vektörel çarpım, moment, kuvvet çifti, denge şartları |
| **2** | Serbest Cisim Diyagramı ve Mesnetler | 2B/3B mesnet tepkileri, sürtünme (Coulomb yasası), kemer/kafes giriş |
| **3** | Kesit Geometrik Özellikleri | Ağırlık merkezi, $I_x, I_y, I_{xy}$, paralel eksen teoremi, dönme |
| **4** | Gerilme, Şekil Değiştirme ve Hooke Yasası | $\sigma, \varepsilon, E, G, \nu$, gerilme-şekil değiştirme eğrisi, güvenlik katsayısı |
| **5** | Eksenel Yüklü Elemanlar | Elastik uzama ($PL/EA$), sıcaklık gerilmesi, hiperstatik eksenel çubuklar |
| **6** | Burulma (Torsiyon) | Dairesel kesitte $\tau = Tr/J$, dönme açısı $\phi = TL/GJ$, güç aktarımı |
| **7** | Kirişlerde İç Kuvvet Diyagramları | $N, V, M$ diyagramları ve diferansiyel ilişkiler |
| **8** | **Ara Sınav Haftası** | Denge, kesit özellikleri, eksenel yük, burulma ve iç kuvvetler |
| **9** | Eğilme Gerilmeleri (Navier) | $\sigma = My/I$, kompozit kesitler, plastik eğilme ve şekil faktörü |
| **10** | Eğilmede Kayma Gerilmeleri (Jourawski) | $\tau = VQ/(It)$, ince cidarlı kesitlerde kayma akışı ve kayma merkezi |
| **11** | Bileşik Gerilme ve Eksantrik Yükleme | Eksenel + eğik eğilme, çekirdek (kern) bölgesi, basınç/çekme sınırı |
| **12** | Gerilme Dönüşümü ve Mohr Çemberi | Asal gerilmeler, maksimum kayma, asal düzlem açıları |
| **13** | Kırılma ve Akma Hipotezleri | Tresca, von Mises, Mohr-Coulomb; kiriş sehim denklemi ($EI v'' = M$) |
| **14** | Kolonlarda Elastik Burkulma | Euler kritik yükü ($P_{cr} = \pi^2 EI / L_k^2$), narinlik $\lambda$, genel tekrar |

---

## 3. Çekirdek Denklemler

- **Denge Koşulları (3B):** $\sum \vec{F} = \vec{0}$, $\qquad \sum \vec{M}_O = \vec{0}$
- **Genelleştirilmiş Hooke Yasası ve Malzeme Bağıntısı:**
  $$\varepsilon_x = \frac{1}{E}\left[\sigma_x - \nu(\sigma_y + \sigma_z)\right], \qquad G = \frac{E}{2(1 + \nu)}$$
- **Eksenel, Burulma, Eğilme ve Kayma Formülleri:**
  $$\Delta L = \frac{PL}{EA}, \qquad \tau = \frac{Tr}{J}, \qquad \sigma = -\frac{My}{I}, \qquad \tau = \frac{VQ}{Ib}$$
- **Düzlem Gerilme Dönüşümü ve Asal Gerilmeler:**
  $$\sigma_{1,2} = \frac{\sigma_x + \sigma_y}{2} \pm \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2}, \qquad \tan(2\theta_p) = \frac{2\tau_{xy}}{\sigma_x - \sigma_y}$$
- **von Mises (Enerji Bozulması) Akma Kriteri (düzlem gerilme):**
  $$\sigma_{vM} = \sqrt{\sigma_1^2 - \sigma_1\sigma_2 + \sigma_2^2} \le \sigma_{akma}$$
- **Euler Kritik Burkulma Yükü:** $P_{cr} = \frac{\pi^2 E I}{(K L)^2}$

---

## 4. Çözümlü Mühendislik Problemi (Mohr Çemberi ve Akma Hipotezleri)

**Soru:** S235 yapı çeliğinden ($f_y = 235\text{ MPa}$) üretilen bir makine/yapı elemanının en kritik yüzey noktasında düzlem gerilme bileşenleri $\sigma_x = +80\text{ MPa}$ (çekme), $\sigma_y = -40\text{ MPa}$ (basınç) ve $\tau_{xy} = +45\text{ MPa}$ olarak ölçülmüştür.

a) Asal gerilmeleri ($\sigma_1, \sigma_2$), maksimum düzlem içi kayma gerilmesini ($\tau_{\max}$) ve asal düzlem açısını ($\theta_p$) hesaplayınız.  
b) **von Mises** ve **Tresca** kriterlerine göre güvenlik katsayılarını belirleyiniz.

**Çözüm:**

**a) Mohr Çemberi Parametreleri:**
- Merkez (ortalama gerilme):
  $$\sigma_{ort} = \frac{\sigma_x + \sigma_y}{2} = \frac{80 + (-40)}{2} = +20.0\text{ MPa}$$
- Yarıçap (maksimum düzlem içi kayma gerilmesi):
  $$R = \tau_{\max} = \sqrt{\left(\frac{\sigma_x - \sigma_y}{2}\right)^2 + \tau_{xy}^2} = \sqrt{60^2 + 45^2} = \sqrt{3600 + 2025} = \sqrt{5625} = \mathbf{75.0\text{ MPa}}$$
- Asal gerilmeler:
  $$\sigma_1 = \sigma_{ort} + R = 20.0 + 75.0 = \mathbf{+95.0\text{ MPa}}\quad (\text{çekme})$$
  $$\sigma_2 = \sigma_{ort} - R = 20.0 - 75.0 = \mathbf{-55.0\text{ MPa}}\quad (\text{basınç})$$
- Asal düzlem açısı:
  $$\tan(2\theta_p) = \frac{2\tau_{xy}}{\sigma_x - \sigma_y} = \frac{2(45)}{80 - (-40)} = \frac{90}{120} = 0.75 \implies 2\theta_p = 36.87^\circ \implies \theta_p = \mathbf{18.43^\circ}$$
  *(İkinci asal eksen $\theta_p + 90^\circ = 108.43^\circ$, maksimum kayma düzlemi $\theta_p \pm 45^\circ$ yönündedir.)*

**b) Akma Kriterleri ve Güvenlik Katsayıları ($\sigma_3 = 0$):**
- **von Mises:**
  $$\sigma_{vM} = \sqrt{95^2 - (95)(-55) + (-55)^2} = \sqrt{9025 + 5225 + 3025} = \sqrt{17275} = 131.43\text{ MPa}$$
  $$n_{vM} = \frac{f_y}{\sigma_{vM}} = \frac{235}{131.43} = \mathbf{1.79}$$
- **Tresca (Maksimum Kayma Gerilmesi):**
  $$\sigma_T = \sigma_1 - \sigma_2 = 95.0 - (-55.0) = 150.0\text{ MPa}$$
  $$n_T = \frac{f_y}{\sigma_T} = \frac{235}{150.0} = \mathbf{1.57}$$

**Mühendislik Yorumu:** Her iki kriterde de eleman elastik bölgededir ($n > 1.50$). Tresca kriteri daha muhafazakâr sonuç verir; sünek çeliklerde deneysel verilere en yakın sonucu **von Mises** verir.

---

## 5. Laboratuvar ve Uygulama Çalışmaları

- **Malzeme ve Mukavemet Laboratuvarı:** Evrensel çekme cihazında çelik çubuğun akma, çekme dayanımı, elastisite modülü ($E$), kopma uzaması ve Poisson oranının ekstansometreyle ölçülmesi; dairesel/dikdörtgen çubuklarda burulma ve eğilme sehim deneyleri.
- **Sayısal Doğrulama:** Python/MATLAB ile Mohr çemberi çizimi ve I-profil/kutu kesit atalet momenti hesabı yapan bir script geliştirilerek el hesabıyla doğrulanması.

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Beer, F. P., Johnston, E. R., DeWolf, J. T. ve Mazurek, D. F., *Mechanics of Materials*, McGraw-Hill.
- Hibbeler, R. C., *Engineering Mechanics: Statics* & *Mechanics of Materials*, Pearson.
- Gere, J. M. ve Goodno, B. J., *Mechanics of Materials*, Cengage Learning.
- İnan, M., *Cisimlerin Mukavemeti*, İTÜ Vakfı Yayınları.
- Bakioğlu, M., *Mühendislik Mekaniği — Statik*, Birsen Yayınevi.

---

## 7. Öz-Değerlendirme Soruları

1. Bir kirişin kesitinde eğilme momentinin en büyük olduğu kesit ile kayma gerilmesinin en büyük olduğu lif neden birbirinden farklıdır?
2. İnce cidarlı açık bir kesit (ör. C veya U profil) ile aynı alana sahip kapalı kutu kesitin burulma rijitliklerini karşılaştırınız.
3. Kesit çekirdeği (kern) kavramı yığma yapılarda ve temel taban basınçlarında neden kritik bir tasarım sınırı oluşturur?
4. Narin bir kolonda uç mesnet koşullarının ankastre-ankastre'den mafsallı-mafsallı'ya dönüşmesi Euler burkulma yükünü kaç kat azaltır?
5. Gevrek malzemelerde (beton, dökme demir) neden von Mises yerine maksimum asal gerilme veya Mohr-Coulomb kırılma kriteri kullanılır?
