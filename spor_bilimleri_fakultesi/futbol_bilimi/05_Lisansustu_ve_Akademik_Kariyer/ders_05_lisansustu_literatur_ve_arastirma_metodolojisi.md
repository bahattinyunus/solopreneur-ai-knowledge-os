[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🎓 Lisansüstü Futbol Bilimi Literatürü ve Spor Bilimi Araştırma Metodolojisi

### *Futbol Bilimi · Kademe 05 Ders ve Uygulama Modülü*

> *“Spor biliminde önemli olan istatistiksel anlamlılık değil, pratik anlamlılıktır: bulgu sahada bir şeyi değiştiriyor mu?”* — **Will G. Hopkins (uyarlama)**

---

## 🎯 Modülün Amacı

Kademe 05; futbol fizyolojisi, biyomekanik, sakatlık epidemiyolojisi ve performans analitiği alanlarında yüksek lisans ve doktora araştırması yapacak adaylara kurucu literatürü, deneysel/gözlemsel araştırma tasarımlarını, ileri istatistiksel modelleme ilkelerini ve etik-düzenleyici çerçeveyi sunar.

---

## 🏛️ Kurucu Çalışmalar ve Alanı Şekillendiren Dönüm Noktaları

| Araştırmacı | Kurucu Çalışma | Yıl | Temel Bilimsel Katkısı |
| :--- | :--- | :--- | :--- |
| **Thomas Reilly** | Futbolda maç içi aktivite profilleri | 1976 | Zaman-hareket analizinin (*time-motion analysis*) öncüsü |
| **Jens Bangsbo** | *Yo-Yo Intermittent Recovery Test* | 1990–2008 | Futbola özgü aralıklı dayanıklılık saha testini doğruladı |
| **Tim Gabbett** | *Training–Injury Prevention Paradox* | 2016 | Yüksek ve dengeli kronik yükün koruyucu rolünü tartıştı |
| **Jan Ekstrand** | *UEFA Elite Club Injury Study* | 2001–günümüz | Elit futbolda sakatlık epidemiyolojisinin altın standart verisi |
| **William Spearman** | *Beyond Expected Goals* | 2018 | Takip verisinden *pitch control* ve fırsat değeri (*OBSO*) modelleri |
| **Martin Buchheit** | Antrenman yükü izleme ve izleme tuzakları | 2014–2021 | GPS/HRV metriklerinin gürültü-sinyal oranını sahaya uyarladı |

---

## 🔬 İleri Araştırma Metodolojileri ve İstatistiksel Kurgu

Futbol araştırmaları genellikle küçük örneklem (`n = 18–26` kişilik tek takım), tekrarlı ölçüm ve eksik veri (milli ara, transfer, sakatlık) koşulları altında yürütülür. Bu nedenle klasik ANOVA varsayımları çoğu zaman yetersiz kalır:

1. **Boylamsal Kohort Çalışmaları ve Doğrusal Karma Modeller (*LMM / GLMM*):** Oyuncu rastgele etkisini (*random intercept/slope*) ve sezon içi otokorelasyonu hesaba katar. Sakatlık gibi ikili nadir olaylar için *mixed-effects logistic regression* veya sağkalım analizi (*Cox proportional hazards*, zamanla değişen eşdeğişkenlerle) kullanılır.
2. **Ölçüm Güvenirliği ve En Küçük Anlamlı Değişim (*SWC*):** GPS, izokinetik dinamometre veya kuvvet platformu ölçümlerinde test-tekrar test güvenilirliği (*ICC*, *CV%*) ve tipik hata (*TE*) hesaplanmadan performans artışı iddia edilmez. Geleneksel pratik eşik: $\text{SWC} = 0.2 \times \text{SD}_{\text{grup}}$ (bireysel takip için $0.5 \times \text{CV}$ veya $1.5 \times \text{TE}$ kontrolü).
3. **Etki Büyüklüğü ve Pratik Anlamlılık:** Yalnızca $p < 0.05$ raporlamak yerine Cohen's $d$, Hedges' $g$ ve %95 güven aralıkları (veya Bayesçi yüksek yoğunluklu aralıklar — *HDI*) sunulur.
4. **Takip Verisi (*Tracking*) ve Makine Öğrenmesi:** Optik veya 10 Hz GNSS verilerinden türetilen hız, ivmelenme ve alan kontrol modellerinde rastgele `k-fold` yerine **maç veya takım bazlı çapraz doğrulama** (*grouped CV*) uygulanarak veri sızıntısı önlenir.
5. **Oran Metriklerinin Metodolojik Tuzakları:** Akut:Kronik İş Yükü Oranı (*ACWR*) hesaplanırken payda payın bir bölümünü içerdiği için oluşan **matematiksel bağımlılık (*mathematical coupling*)** ve sahte korelasyon riski (Lolli vd., 2019; Impellizzeri vd., 2020) mutlaka tartışılmalıdır.

---

## 🧩 Çözümlü Araştırma Senaryosu: Hamstring Sakatlığı Risk Modeli Tasarımı

**Problem:** Süper Lig düzeyinde bir kulüpte 2 sezon boyunca 28 profesyonel oyuncudan toplanan yüksek hızlı koşu (`> 25.2 km/s` sprint mesafesi), algılanan zorluk derecesi (*sRPE*) ve haftalık eksantrik hamstring kuvveti (*NordBord*, N) verileriyle temassız hamstring sakatlığı riskini araştıracak bir yüksek lisans tezi tasarlayınız.

**Çözüm Protokolü:**
1. **Araştırma Tasarımı ve Güç Analizi:** Prospektif boylamsal kohort. Tipik sakatlık insidansı `~1.0–1.5 / 1000 saat` olduğundan tek kulüpten elde edilecek olay sayısı (`~12–18` hamstring vakası) çok değişkenli aşırı uyum (*overfitting*) riski taşır (*EPV ≥ 10* kuralı). Bu nedenle en fazla `2–3` öngörücü değişken seçilmeli veya çok merkezli iş birliği planlanmalıdır.
2. **Standart Sakatlık Tanımı:** **IOC Konsensüs Bildirisi (2020)** ve **UEFA** tanımlarına uygun olarak "zaman kaybettiren" (*time-loss*) ve görüntüleme (MRI) ile doğrulanan temassız hamstring yaralanmaları ayrıştırılır.
3. **Model Seçimi:** Eksik gözlemleri atmadan çalışmak için *time-varying Cox regression* ya da *generalized estimating equations (GEE)* kurulur; kronik yük ile akut yük **oran yerine ayrı değişkenler veya fark** olarak modele dahil edilir. Önceki sakatlık öyküsü ve yaş karıştırıcı değişken (*confounder*) olarak kontrol edilir.
4. **Raporlama ve Etik:** **STROBE-SIIS** kontrol listesi takip edilir. Helsinki Bildirgesi kapsamında üniversite etik kurul onayı, kulüp veri kullanım izni ve sporcu aydınlatılmış onamı alınır; ham GPS/sağlık verileri anonimleştirilmiş ID ile saklanır.

---

## 📚 Başlıca İndeksli Yayınlar ve Konferanslar

| Yayın / Platform | Kapsam | Bilimsel Odak |
| :--- | :--- | :--- |
| ***Journal of Sports Sciences*** | Hakemli dergi (Q1) | Futbol fizyolojisi, performans analizi, psikoloji |
| ***British Journal of Sports Medicine (BJSM)*** | Hakemli dergi (Q1) | Sakatlık epidemiyolojisi, konsensüs bildirileri |
| ***Science and Medicine in Football*** | Hakemli dergi | Doğrudan futbola adanmış disiplinlerarası araştırmalar |
| ***Int. J. of Sports Physiology and Performance*** | Hakemli dergi (Q1) | Yük izleme, periyodizasyon, toparlanma |
| ***MIT Sloan Sports Analytics Conference*** | Konferans | Takip verisi, xG/OBSO ve karar destek modelleri |

---

## ✅ Araştırma Tasarımı Kontrol Listesi

- [ ] Örneklem büyüklüğü ve olay sayısı güç analiziyle (*power analysis*) veya hassasiyet analiziyle gerekçelendirildi.
- [ ] Ölçüm araçlarının (10 Hz GPS, kuvvet platformu, izokinetik sistem) geçerlik (*validity*) ve güvenirlik (*ICC, CV%*) değerleri raporlandı.
- [ ] Sporcu verilerinin KVKK/GDPR gizliliği, takma adlandırma ve etik kurul onayı sağlandı.
- [ ] ACWR gibi oran metriklerinin matematiksel bağımlılık ve nedensellik sınırları açıkça tartışıldı.
- [ ] Pratik anlamlılık (*SWC*, etki büyüklüğü, güven aralığı) istatistiksel $p$-değeriyle birlikte verildi.
- [ ] R/Python analiz betikleri ve şema tanımları tekrarlanabilirlik için versiyon kontrolünde (Git) arşivlendi.

---

## ❓ Değerlendirme Soruları

1. Bir futbol takımında sezon içi sprint mesafesi `%12` arttığında bu artışın gerçekten fizyolojik bir gelişim mi yoksa ölçüm gürültüsü mü olduğunu *CV%* ve *SWC* kavramlarıyla nasıl test edersiniz?
2. Impellizzeri ve arkadaşlarının (2020) *ACWR* eleştirisinde öne çıkardığı matematiksel bağımlılık ve ayrıklaştırma (*bucketing*) problemleri neden sakatlık tahmininde sahte başarı üretir?
3. Optik oyuncu takip verisinden eğitilen bir pas değeri modelinde `train/test` bölmesini rastgele zaman anlarına göre yapmak neden veri sızıntısına (*data leakage*) yol açar?
4. Tek bir kulüpte yapılan gözlemsel sakatlık çalışması neden "nedensellik" yerine "ilişki" iddiasıyla sınırlandırılmalıdır? Karıştırıcı değişkenlere (*confounders*) iki örnek veriniz.

---

## 📖 Kaynakça

- Bangsbo, J., Iaia, F. M., & Krustrup, P. (2008). The Yo-Yo Intermittent Recovery Test. *Sports Medicine*, 38(1), 37–51.
- Bahr, R., et al. (2020). IOC consensus statement: Methods for recording and reporting of epidemiological data on injury and illness in sport. *British Journal of Sports Medicine*, 54(7), 372–389.
- Ekstrand, J., Hägglund, M., & Waldén, M. (2011). Epidemiology of muscle injuries in professional football (soccer). *The American Journal of Sports Medicine*, 39(6), 1226–1232.
- Gabbett, T. J. (2016). The training—injury prevention paradox: Should athletes be training smarter and harder? *British Journal of Sports Medicine*, 50(5), 273–280.
- Impellizzeri, F. M., Tenan, M. S., Kempton, T., Novak, A., & Coutts, A. J. (2020). Acute:chronic workload ratio: Conceptual issues and fundamental pitfalls. *International Journal of Sports Physiology and Performance*, 15(6), 907–913.
- Reilly, T., & Thomas, V. (1976). A motion analysis of work-rate in different positional roles in professional football match-play. *Journal of Human Movement Studies*, 2(2), 87–97.
- Spearman, W. (2018). Beyond expected goals. *MIT Sloan Sports Analytics Conference Proceedings*.
