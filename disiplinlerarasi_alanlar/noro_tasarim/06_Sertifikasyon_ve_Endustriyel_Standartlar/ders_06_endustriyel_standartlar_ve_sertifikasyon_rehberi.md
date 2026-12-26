[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Nöro-Tasarım: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Nöro-Tasarım · Kademe 06 Ders ve Uygulama Modülü*

> *“Geleceği tahmin etmenin en güvenilir yolu, onu ilk ilkelerden başlayarak inşa etmektir.” — **Alan Kay***

Bu modül, **Nöro-Tasarım** (nöromimari, bilişsel ergonomi, nöropazarlama ve insan-merkezli duyusal deneyim tasarımı) akademik birikimini; fizyolojik/nörolojik ölçüm standartlarına, insan-etkileşim erişilebilirlik kılavuzlarına, nöroetik yönetişim kurallarına ve doğrulanabilir bir araştırma portfolyosuna dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Nöro-Tasarım ve Bilişsel Ergonomi Standartları Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **İnsan-Sistem Ergonomisi** | **ISO 9241-210 & ISO 10075** | ISO | İnsan merkezli tasarım yaşam döngüsü ve zihinsel iş yükü (mental workload) ilkeleri. |
| **Nörometri & Davranışsal Etik** | **NMSBA Code of Ethics & Helsinki Bildirgesi** | NMSBA / WMA | Nöropazarlama ve insan deneylerinde şeffaflık, bilgilendirilmiş onam ve manipülasyon yasağı. |
| **Nöroveri Gizliliği & Haklar** | **UNESCO Neurotechnology Ethics & GDPR/KVKK** | UNESCO / AB | EEG/fNIRS/göz izleme verilerinin biyometrik/sağlık verisi statüsünde korunması (nöro-mahremiyet). |
| **Erişilebilirlik & Duyusal Uyum** | **WCAG 2.2 AA/AAA & ISO 21542** | W3C / ISO | Nöroçeşitli (otizm, DEHB, disleksi) kullanıcılar için bilişsel ve mekânsal erişilebilirlik. |
| **Mekânsal Işık & Akustik Konfor** | **WELL Building Standard v2 & EN 12464-1** | IWBI / CEN | Sirkadiyen aydınlatma, parıltı kontrolü, akustik yalıtım ve biyofilik ortam ölçütleri. |
| **Deneysel Tekrarlanabilirlik** | **EEG-BIDS & COBIDAS MEEG** | INCF / OHBM | Nörogörüntüleme/EEG verisinin standart dizin yapısı, ön-kayıt ve istatistiksel raporlama standardı. |

---

## 2. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Bilişsel Sinirbilim ve Algı Temelleri (%30):** Görsel/işitsel algı yolakları, dikkat ağları, çalışma belleği sınırları (Cowan/Miller), stres ekseni (HPA) ve sirkadiyen ritim.
2. **Nörometrik ve Biyometrik Ölçüm Protokolleri (%25):** EEG (alfa/beta/teta güç oranları, ERP), göz izleme (fiksasyon, sakkad, pupilometri), GSR/EDA, HRV ve artefakt temizleme (ICA).
3. **Deney Tasarımı ve İstatistiksel Geçerlilik (%25):** Denek-içi/denek-arası tasarım, karşı-dengeleme (counterbalancing), güç analizi, çoklu test düzeltmesi (FDR) ve sahte korelasyonlardan kaçınma.
4. **Nöroetik, Veri Yönetişimi ve Standart Uyum (%20):** Helsinki bildirgesi, UNESCO nöroteknoloji ilkeleri, KVKK/GDPR özel nitelikli veri süreçleri ve manipülatif tasarım (*dark patterns*) reddi.

---

## 3. Çözümlü Vaka Analizi: Hastane Bekleme Alanı İçin Nöro-Mimari ve Aydınlatma Değerlendirmesi

**Senaryo:** Bir çocuk hastanesinin bekleme salonunda ebeveyn ve çocukların kaygı düzeyini düşürmek için iki tasarım seçeneği karşılaştırılacaktır:
- **Tasarım A (Mevcut):** Soğuk beyaz $5000\text{ K}$ yüksek parıltılı floresan aydınlatma, sert akustik yüzeyler (yankılanma süresi $RT_{60} = 1.4\text{ sn}$), düzensiz görsel karmaşa.
- **Tasarım B (Nöro-Tasarım Önerisi):** Gün ışığına duyarlı sıcak/nötr sirkadiyen LED ($3000\text{–}4000\text{ K}$, düşük titreşim/flicker), akustik emici paneller ($RT_{60} \le 0.6\text{ sn}$), biyofilik duvar grafikleri ve sade yönlendirme işaretleri.

**Prototip Çalışma Protokolü ve Örnek Güç/İstatistik Analizi:**
1. **Çıktı Ölçütleri:** (a) Psikometrik STAI-S kaygı skoru (birincil), (b) Nabız değişkenliği RMSSD (parasempatik sakinleşme göstergesi), (c) GSR deri iletkenlik yanıt sıklığı (ikincil).
2. **Örneklem Büyüklüğü Hesabı (Cohen's $d = 0.5$, $\alpha = 0.05$, Güç $1-\beta = 0.80$, iki bağımsız grup):**
   $$n_{\text{grup başına}} \approx \frac{2 (z_{0.975} + z_{0.80})^2}{d^2} = \frac{2 (1.96 + 0.84)^2}{0.25} \approx 62.7 \implies \mathbf{64\text{ katılımcı/grup}}$$
   Olası %15 veri kaybı/artefakt payıyla her gruba **76 katılımcı** alınmalıdır.
3. **Standart & Etik Denetim:**
   - Aydınlatmada flicker indeksi IEEE 1789 sınırlarının altında tutulmalı (migren ve fotosensitif stres riski).
   - Katılımcı çocuklar için hem veli aydınlatılmış onamı hem çocuğun yaşına uygun bilgilendirilmiş rızası (*assent*) ve etik kurul onayı alınmalıdır.
   - Toplanan fizyolojik sinyaller EEG-BIDS benzeri şemada kimliksiz (psödonim) saklanmalı ve yalnızca grup düzeyinde raporlanmalıdır.

---

## 4. Profesyonel Portfolyo Kontrol Listesi

- [ ] **Ön-Kayıtlı Deney Protokolü:** Hipotez, birincil metrik, güç hesabı ve durdurma kuralını içeren (OSF şablonlu) tasarım dosyası.
- [ ] **Biyometrik Veri Analiz Defteri:** Python (`MNE-Python`) veya R ile sentetik/açık EEG veya göz izleme verisi üzerinde artefakt temizleme ve ısı haritası.
- [ ] **Erişilebilirlik & Nöroçeşitlilik Denetimi:** Bir web arayüzü veya fiziksel mekân için WCAG 2.2 + ISO 21542 / WELL v2 değerlendirme matrisi.
- [ ] **Nöroetik Etki Notu:** Tasarımın kullanıcı özerkliğini koruduğunu ve manipülatif (*dark pattern*) unsurlar içermediğini belgeleyen kontrol listesi.

---

## 5. Nöro-Tasarım Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | UX / Sensory Research Analyst | Göz izleme/anket yürütme, veri temizleme ve ön analiz. |
| **Kıdemli (L5)** | Senior Neuro-Design / Human Factors Specialist | Deney tasarımı, bilişsel iş yükü modelleme ve prototip testi. |
| **Lider (L6)** | Lead Environmental / Cognitive Architect | WELL/ISO uyumu, araştırma laboratuvarı ve etik kurul yönetimi. |
| **Öncü (L7+)** | Principal Behavioral Scientist / Lab Director | Disiplinlerarası insan-mekân-arayüz strateji liderliği. |

---

## 6. Kaynakça

- Pernet, C. R., et al. (2019). EEG-BIDS, an extension to the brain imaging data structure for electroencephalography. *Scientific Data*, 6, 103.
- Pernet, C., et al. (2020). Issues and recommendations from the OHBM COBIDAS MEEG committee for reproducible EEG and MEG research. *Nature Neuroscience*, 23, 1473–1483.
- ISO. (2019). *ISO 9241-210: Ergonomics of Human-System Interaction — Human-Centred Design for Interactive Systems*.
- IWBI. (2023). *WELL Building Standard v2 (Light, Sound & Mind Concepts)*.
- Neuromarketing Science & Business Association (NMSBA). *Code of Ethics*.

---

## 7. Öz-Değerlendirme Soruları

1. EEG tabanlı bir tasarım araştırmasında $p$-hacking riskini önlemek için "ön-kayıt" (preregistration) ve COBIDAS raporlama kılavuzu hangi bilgileri deneyden önce sabitlemeyi ister?
2. Bir arayüz testinde kullanıcıların ısı haritasında belirli bir düğmeye uzun süre bakması (yüksek fiksasyon süresi) neden otomatik olarak "beğeni" şeklinde yorumlanamaz?
3. WELL Building Standard v2 kapsamında circadian aydınlatma ile geleneksel sabit fotopik lümen hedefi arasındaki fark nedir?
4. "Nöro-tasarım" ile kullanıcı davranışını bilinçdışı biçimde sömüren "karanlık desenler" (*dark patterns*) arasındaki etik sınırı NMSBA ilkelerine göre çizin.
5. İki farklı ofis düzenini karşılaştıran denek-içi (within-subject) bir deneyde öğrenme ve yorgunluk etkilerini kontrol etmek için neden karşı-dengeleme (counterbalancing) zorunludur?
