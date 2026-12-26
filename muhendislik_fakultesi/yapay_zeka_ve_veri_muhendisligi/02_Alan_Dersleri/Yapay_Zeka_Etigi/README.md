# Yapay Zeka Etiği ve Yönetişimi (AI Ethics & Governance)

*Yapay Zeka ve Veri Mühendisliği Bölümü · Çekirdek Alan Dersi*

## 1. Dersin Kapsamı, Önkoşulları ve Öğrenme Çıktıları

Yapay Zeka Etiği dersi, otonom ve veri-odaklı sistemlerin toplumsal, hukuki ve teknik risklerini soyut felsefi söylemlerle sınırlamadan ölçülebilir mühendislik ölçütlerine dönüştürür. Ders; algoritmik adalet (fairness) metrikleri ve imkânsızlık teoremleri, mahremiyet koruyucu öğrenme (diferansiyel gizlilik, federe öğrenme), açıklanabilirlik (XAI), güvenlik/hizalama, veri yönetişimi ile küresel düzenleyici çerçeveleri (AB Yapay Zeka Yasası, KVKK, NIST AI RMF, ISO/IEC 42001) bütünleşik olarak ele alır.

- **Önkoşullar:** Makine Öğrenmesi veya İstatistiksel Veri Analizi, Temel Programlama (Python).
- **Öğrenme Çıktıları:**
  1. Demografik eşitlik, fırsat eşitliği ve kalibrasyon gibi grup adaleti metriklerini hesaplayıp aralarındaki matematiksel ödünleşimleri kanıtlayabilir.
  2. Diferansiyel gizlilik bütçesi ($\varepsilon, \delta$) ve veri minimizasyonu ilkelerini gerçek bir model eğitim hattına uygulayabilir.
  3. Model Kartı (Model Card) ve Veri Sayfası (Datasheet) dokümantasyonu hazırlayarak risk ve sınırlılık bildirimi yapabilir.
  4. Bir yapay zeka ürününü AB Yapay Zeka Yasası (EU AI Act) risk kademeleri ve KVKK yükümlülüklerine göre denetleyebilir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Kuramsal Odak | Uygulama / Lab |
| :---: | :--- | :--- | :--- |
| 1 | Sosyoteknik Sistemler ve Etik İlkeler | Zarar vermeme, özerklik, adalet, hesap verebilirlik | Gerçek dünya YZ vaka otopsileri |
| 2 | Veri Kaynaklı Yanlılıklar | Temsil, ölçüm, tarihsel ve doğrulama yanlılığı | Veri kümesi denge ve temsil analizi |
| 3 | Algoritmik Adalet Metrikleri | Demographic Parity, Equalized Odds, Equal Opportunity | Karmaşıklık matrisi ile adalet denetimi |
| 4 | İmkânsızlık Teoremleri ve Adalet Mühendisliği | Kleinberg/Chouldechova teoremi, eşik ayarlama | Ön/iç/son işleme azaltım deneyi |
| 5 | Açıklanabilir Yapay Zeka (XAI) | SHAP, LIME, karşı-olgusal açıklamalar | Kara kutu modelde yanlı özellik keşfi |
| 6 | Mahremiyet ve Yeniden Kimliklendirme | $k$-anonimlik, üyelik çıkarımı (membership inference) | Vekil değişken (proxy) sızıntı testi |
| 7 | Diferansiyel Gizlilik (DP) | $(\varepsilon, \delta)$-DP, Laplace/Gauss mekanizmaları, DP-SGD | Gizlilik-doğruluk Pareto eğrisi |
| 8 | Ara Sınav ve Etik Etki Değerlendirmesi | Nicel metrikler ve hukuki risk analizi | Vaka denetim raporu sunumu |
| 9 | Üretken YZ Etiği ve Fikri Mülkiyet | Telif, dezenformasyon, sentetik medya filigranı | Halüsinasyon ve toksisite kıyaslaması |
| 10 | İnsan-YZ Etkileşimi ve Otomasyon Yanlılığı | Anlamlı insan gözetimi, aşırı güven riski | Karar destek arayüzü risk analizi |
| 11 | Düzenleyici Çerçeveler: EU AI Act ve KVKK | Risk piramidi, otomatik karar itiraz hakkı (md. 11) | Ürün uyumluluk eşleme matrisi |
| 12 | Kurumsal Yönetişim ve Standartlar | NIST AI RMF, ISO/IEC 42001, Model Cards | Kurumsal YZ yönetim politikası taslağı |
| 13 | Çevresel Etki ve Çift Kullanım (Dual-Use) | Eğitim enerji/karbon ayak izi, güvenlik riskleri | Verimli model ve yaşam döngüsü hesabı |
| 14 | Kırmızı Takım (Red Teaming) ve Proje | Sistematik stres testi ve dönem sonu denetimi | Bağımsız YZ etik denetim sunumu |

---

## 3. Çekirdek Matematiksel Temeller

### 3.1 Grup Adaleti (Group Fairness) Tanımları

Korunan öznitelik $A \in \{0, 1\}$, gerçek etiket $Y \in \{0, 1\}$ ve tahmin $\hat{Y} \in \{0, 1\}$ için:

- **Demografik Eşitlik (Demographic Parity):**
  $$P(\hat{Y} = 1 \mid A = 0) = P(\hat{Y} = 1 \mid A = 1)$$
- **Fırsat Eşitliği (Equal Opportunity — Eşit TPR):**
  $$P(\hat{Y} = 1 \mid A = 0, Y = 1) = P(\hat{Y} = 1 \mid A = 1, Y = 1)$$
- **Eşitlenmiş Olasılıklar (Equalized Odds — Eşit TPR ve FPR):**
  $$P(\hat{Y} = 1 \mid A = 0, Y = y) = P(\hat{Y} = 1 \mid A = 1, Y = y), \qquad \forall y \in \{0, 1\}$$

**Chouldechova İmkânsızlık Bağıntısı:** Grupların temel pozitif oranları ($p_a = P(Y=1 \mid A=a)$) birbirinden farklıysa ($p_0 \ne p_1$) ve tahminci mükemmel değilse, aşağıdaki denklem nedeniyle **prediktif parite (PPV eşitliği)**, **eşit FPR** ve **eşit FNR** aynı anda sağlanamaz:

$$\mathrm{FPR} = \frac{p}{1 - p} \cdot \frac{1 - \mathrm{PPV}}{\mathrm{PPV}} \cdot (1 - \mathrm{FNR})$$

### 3.2 $(\varepsilon, \delta)$-Diferansiyel Gizlilik

En fazla tek bir kayıtla farklılaşan herhangi iki komşu veri kümesi $D \sim D'$ ve tüm olası çıktı kümeleri $S$ için rastgeleleştirilmiş mekanizma $\mathcal{M}$:

$$\Pr[\mathcal{M}(D) \in S] \le e^{\varepsilon} \Pr[\mathcal{M}(D') \in S] + \delta$$

Hassasiyeti $\Delta f = \max_{D \sim D'} \|f(D) - f(D')\|_1$ olan bir sorgu için Laplace mekanizması $\mathcal{M}(D) = f(D) + \operatorname{Lap}\!\left(\frac{\Delta f}{\varepsilon}\right)$ saf $\varepsilon$-diferansiyel gizlilik ($\delta = 0$) sağlar.

---

## 4. Düzenleyici ve Kurumsal Yönetişim Çerçevesi

| Çerçeve | Kapsam | Zorunlu / Temel Mekanizmalar |
| :--- | :--- | :--- |
| **EU AI Act** | Risk temelli AB mevzuatı | Yasak (sosyal skorlama), Yüksek risk (kredi, işe alım, tıbbi cihaz), Şeffaflık yükümlülüğü |
| **KVKK (6698)** | Kişisel veri koruması | Aydınlatma, açık rıza, amaçla sınırlılık, münhasıran otomatik analize itiraz (md. 11) |
| **NIST AI RMF 1.0** | Gönüllü risk yönetim çerçevesi | Govern, Map, Measure, Manage döngüsü |
| **ISO/IEC 42001** | Denetlenebilir yönetim sistemi | YZ politikası, etki değerlendirmesi, sürekli iyileştirme (PDCA) |

---

## 5. Çözümlü Problem ve Uygulama Kodu

**Problem:** Bir işe alım modelinde A grubunun ($100$ aday, $60$'ı nitelikli) $48$ niteliklisi kabul edilmiş ve $10$ niteliksizi yanlışlıkla kabul edilmiştir. B grubunun ($100$ aday, $20$'si nitelikli) $16$ niteliklisi kabul edilmiş ve $20$ niteliksizi yanlışlıkla kabul edilmiştir. (a) Her iki grubun TPR, FPR ve PPV değerlerini bulun. (b) Model hangi adalet kriterini sağlıyor, hangisini ihlal ediyor?

**Çözüm:**
- **Grup A:** $\mathrm{TPR}_A = 48/60 = 0.80$, $\mathrm{FPR}_A = 10/40 = 0.25$, $\mathrm{PPV}_A = 48/58 \approx 0.828$.
- **Grup B:** $\mathrm{TPR}_B = 16/20 = 0.80$, $\mathrm{FPR}_B = 20/80 = 0.25$, $\mathrm{PPV}_B = 16/36 \approx 0.444$.
- **Yorum:** Model hem TPR ($0.80$) hem FPR ($0.25$) eşitliğini sağladığı için **Equalized Odds** kriterini tam karşılar. Ancak temel oranlar farklı olduğu için ($p_A = 0.60 \ne p_B = 0.20$), pozitif öngörü değeri (PPV) dramatik biçimde farklılaşmıştır ($0.828$ vs. $0.444$); bu, Chouldechova bağıntısının doğrudan bir sonucudur.

```python
import numpy as np

def group_metrics(tp: int, fp: int, tn: int, fn: int) -> dict[str, float]:
    n = tp + fp + tn + fn
    return {
        "base_rate": round((tp + fn) / n, 3),
        "sel_rate": round((tp + fp) / n, 3),
        "tpr": round(tp / (tp + fn), 3),
        "fpr": round(fp / (fp + tn), 3),
        "ppv": round(tp / (tp + fp), 3),
    }

def laplace_mechanism(true_val: float, sensitivity: float, epsilon: float, rng: np.random.Generator) -> float:
    scale = sensitivity / epsilon
    return float(true_val + rng.laplace(loc=0.0, scale=scale))

def main() -> None:
    m_a = group_metrics(tp=48, fp=10, tn=30, fn=12)
    m_b = group_metrics(tp=16, fp=20, tn=60, fn=4)
    print("Grup A:", m_a)
    print("Grup B:", m_b)
    print("TPR farki:", round(abs(m_a["tpr"] - m_b["tpr"]), 3))
    print("PPV farki:", round(abs(m_a["ppv"] - m_b["ppv"]), 3))

    rng = np.random.default_rng(123)
    noisy = [laplace_mechanism(60.0, sensitivity=1.0, epsilon=0.5, rng=rng) for _ in range(5)]
    print("DP (eps=0.5) ornek sayimlar:", [round(x, 2) for x in noisy])

if __name__ == "__main__":
    main()
```

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Barocas, S., Hardt, M., & Narayanan, A. (2023). *Fairness and Machine Learning: Limitations and Opportunities*. MIT Press.
- Kearns, M., & Roth, A. (2019). *The Ethical Algorithm*. Oxford University Press.
- Dwork, C., & Roth, A. (2014). The algorithmic foundations of differential privacy. *Foundations and Trends in TCS*, 9(3–4), 211–407.
- Mitchell, M., et al. (2019). Model cards for model reporting. *FAT\**.
- Gebru, T., et al. (2021). Datasheets for datasets. *Communications of the ACM*, 64(12), 86–92.
- Chouldechova, A. (2017). Fair prediction with disparate impact. *Big Data*, 5(2), 153–163.

---

## 7. Öz-Değerlendirme Soruları

1. Veri setinden `cinsiyet` ve `yaş` sütunlarını tamamen çıkarmak ("adalet yoluyla körlük") neden algoritmik ayrımcılığı engellemez? Vekil değişken (proxy variable) kavramıyla açıklayın.
2. Temel oranları farklı iki grupta aynı anda hem Equalized Odds hem kalibrasyonun (PPV eşitliği) sağlanamayacağını Chouldechova denklemi üzerinden gösterin.
3. Bir diferansiyel gizlilik sisteminde $\varepsilon = 0.1$ ile $\varepsilon = 5.0$ arasındaki mahremiyet ve istatistiksel doğruluk ödünleşimini değerlendirin.
4. Bankacılık kredi skorlama sistemi AB Yapay Zeka Yasası kapsamında hangi risk sınıfına girer ve devreye almadan önce hangi teknik belgeler gerekir?
5. Bir acil servis triyaj modelinde yüksek doğruluk skoru tek başına neden "anlamlı insan gözetimi" gerekliliğini ortadan kaldırmaz?
