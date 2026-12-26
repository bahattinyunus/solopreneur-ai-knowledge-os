# 07. Yapı Fiziği ve Çevre 🌡️💡🔊

Binanın sadece bir "kabuk" değil, sağlıklı, düşük enerjili ve konforlu bir yaşam alanı olmasını sağlayan fiziksel çevresel etmenlerin kontrolüdür. Isı, nem, ses, ışık ve hava hareketlerinin matematiksel modellerle mekana entegre edilmesidir.

## Yapı Fiziği 101: Konfor Şartları

Bir mekanın başarısı, içindeki insanın fizyolojik ve psikolojik konfor sınırlarında enerji harcamasını en aza indirerek kalabilmesiyle ölçülür. Isıl konfor **ASHRAE 55** ve **ISO 7730** (*PMV/PPD* modelleri) ile nicelleştirilir.

### Ana Odak Alanları

- **Isı ve Nem Denetimi:** Binanın kışın ısı kaybetmesini, yazın aşırı ısınmasını engellemek. Isıl geçirgenlik katsayısı ($U$-değeri, $\text{W/m}^2\cdot\text{K}$), ısı köprülerinin (kolon-kiriş uçları, balkon konsolları) kesilmesi ve Glaser yöntemiyle yüzey/iç yoğuşma kontrolü.
- **Mimari Akustik:** Sesin mekan içindeki yansıma, soğurma ve saçılma davranışı. Sabine formülü ($RT_{60} = 0.161\,V / A$) ile yankılanma süresinin işleve göre ayarlanması ve hava doğuşumlu/darbe sesi yalıtımı (**TS EN ISO 717**).
- **Aydınlatma (Gün Işığı ve Yapay Işık):** Görsel konfor için Gün Işığı Faktörü (*DF*), **EN 17037** gün ışığı metrikleri (*sDA*, *ASE*), kamaşma indeksi (*UGR*) ve Renk Geri Verim İndeksi (*CRI ≥ 80*).
- **Havalandırma ve İç Hava Kalitesi (IAQ):** Taze hava debisi (**ASHRAE 62.1**), $\text{CO}_2$ konsantrasyonu (`< 1000 ppm`), doğal çapraz/baca etkisi havalandırması ve ısı geri kazanımlı mekanik sistemler (*HRV/ERV*).

## Sürdürülebilir ve Ekolojik Tasarım

Doğal kaynakları ve operasyonel enerjiyi minimum tüketen, iklim değişikliğine dirençli binalar tasarlamak için iki tamamlayıcı strateji izlenir:

- **Pasif Tasarım Stratejileri:** Bina yönelimi (kuzey yarım kürede güney cephe kontrolü), kompakt form faktörü ($A/V$ oranı), derinlikli güneş kırıcılar (yaz ışınlarını kesip kış ışınlarını alma), yüksek ısıl kütle ve gece soğutması (*night flush*).
- **Aktif Sistemler:** Bina entegreli fotovoltaik (BIPV), güneş kollektörleri, toprak/hava kaynaklı ısı pompaları, gri su arıtımı, yağmur suyu hasadı ve otomasyonlu BMS/KNX kontrolleri.

### İklim Bölgelerine Göre Tasarım İlkeleri

| İklim Tipi | Temel Sorun | Pasif Mimari Çözüm | Kritik Yapı Fiziği Hedefi |
| :--- | :--- | :--- | :--- |
| **Sıcak–Kurak (Güneydoğu)** | Yüksek gündüz sıcaklığı, büyük gece-gündüz farkı | Kompakt avlu, kalın kerpiç/taş duvar, küçük pencere, rüzgar kulesi | Yüksek ısıl faz kayması (`10–12 saat`) |
| **Sıcak–Nemli (Akdeniz / Güney)** | Yüksek bağıl nem ve radyasyon | Geniş saçak, gölgelenmiş balkon, açık plan, çapraz havalandırma | Düşük SHGC cam, kesintisiz hava akımı |
| **Ilıman–Nemli (Karadeniz)** | Yoğun yağış, yüksek nem ve rüzgar | Dik eğimli saçaklı çatı, neme dayanıklı havalandırmalı cephe | Yoğuşma ve küf kontrolü, drenaj |
| **Soğuk–Karasal (Doğu Anadolu)** | Şiddetli ısı kaybı ve don riski | Kompakt kütle, güneye bakan cam yüzeyler, kuzeyde tampon mekan | Düşük $U$-değeri, sıfıra yakın ısı köprüsü |

## Ulusal ve Uluslararası Standartlar

- **TS 825 (Binalarda Isı Yalıtım Kuralları):** Türkiye'deki iklim bölgelerine göre duvar, tavan, taban ve pencere için izin verilen maksimum $U$-değerleri ve yıllık ısıtma enerjisi ihtiyacı ($Q_{\text{yıl}}$) sınırları.
- **BEP-Yönetmeliği ve EKB:** Binalarda Enerji Performansı Yönetmeliği ve zorunlu Enerji Kimlik Belgesi (`A`–`G` sınıfı, yeni binalarda en az `B` / Neredeyse Sıfır Enerjili Bina - nSEB şartı).
- **Binaların Gürültüye Karşı Korunması Yönetmeliği:** Konut, okul, hastane ve ofislerde iç ortam gürültü sınırları ve komşu duvar ses yalıtım sınıfları (`A`–`F`).
- **EN 12464-1:** Çalışma mekanları için önerilen aydınlatma düzeyleri (ör. ofis `500 lux`, teknik çizim stüdyosu `750 lux`, koridor `100 lux`).

## Ders İçerikleri

- **Mimari Akustik:** Konser salonu, tiyatro, amfi ve açık ofislerde yankılanma hesabı, akustik panel/difüzör seçimi ve yüzer döşeme detayları.
- **Mimari Aydınlatma:** Gün ışığı simülasyonu (Radiance/Honeybee), doğru lüks seviyeleri, renk sıcaklığı (`2700 K` sıcak – `4000 K` nötr) ve kamaşma önleme.
- **Isı Denetimi ve Enerji Verimli Tasarım:** Isı kayıp-kazanç hesabı, **TS 825** doğrulaması, termal kamera analizi ve EnergyPlus/DesignBuilder enerji simülasyonu.
- **İklimsel Tasarım:** Güneş yolu diyagramı (stereografik diyagram), psikrometrik tablo okuması ve pasif soğutma/ısıtma potansiyelinin değerlendirilmesi.

## Uygulama Egzersizi: Basit Dış Duvar U-Değeri ve TS 825 Kontrolü

**Senaryo:** Ankara (3. derece-gün bölgesi) için önerilen bir dış duvar kesitinin ısıl geçirgenlik katsayısını hesaplayın ve **TS 825** sınır değeriyle ($U_{\max} = 0.48\text{ W/m}^2\cdot\text{K}$ kabulüyle) karşılaştırın.

Katmanlar (içten dışa):
- İç yüzey ısıl direnci $R_{si} = 0.13\text{ m}^2\cdot\text{K/W}$
- İç alçı sıva: $d = 0.02\text{ m}$, $\lambda = 0.70\text{ W/m}\cdot\text{K}$ $\rightarrow R = 0.029$
- Yatay delikli tuğla: $d = 0.19\text{ m}$, $\lambda = 0.35\text{ W/m}\cdot\text{K}$ $\rightarrow R = 0.543$
- Taş yünü dış yalıtım: $d = 0.08\text{ m}$, $\lambda = 0.038\text{ W/m}\cdot\text{K}$ $\rightarrow R = 2.105$
- Dış çimento sıva: $d = 0.01\text{ m}$, $\lambda = 1.00\text{ W/m}\cdot\text{K}$ $\rightarrow R = 0.010$
- Dış yüzey ısıl direnci $R_{se} = 0.04\text{ m}^2\cdot\text{K/W}$

**Çözüm:**
$$R_T = 0.13 + 0.029 + 0.543 + 2.105 + 0.010 + 0.04 = 2.857\text{ m}^2\cdot\text{K/W}$$
$$U = \frac{1}{R_T} = \frac{1}{2.857} \approx 0.35\text{ W/m}^2\cdot\text{K} < 0.48\text{ W/m}^2\cdot\text{K}$$

Sonuç: Duvar kesiti hedef sınır değerin altındadır. Ancak köşe kolon ve kiriş birleşimlerinde yalıtım süreksizliği (ısı köprüsü) oluşursa fiili ısı kaybı %15–25 artabilir; bu nedenle mantolamanın betonarme yüzeyler üzerinde kesintisiz devam ettirilmesi zorunludur. (Aynı egzersizi farklı yalıtım kalınlıkları için tekrarlayarak optimum geri ödeme süresini grafikleştiriniz.)

## Değerlendirme Soruları

1. `1000 m³` hacimli bir sınıfın boş halde yankılanma süresi `1.8 s` olarak ölçülmüştür. Konuşma anlaşılırlığı için hedeflenen `0.6 s` süresine inmek adına eklenmesi gereken toplam eşdeğer yutma alanı ($\text{m}^2$ Sabin) kaçtır?
2. Bir dış duvara ısı yalıtımı içten uygulandığında ortaya çıkan yoğuşma ve ısıl kütle kaybı risklerini dıştan mantolama ile karşılaştırınız.
3. Güney ve batı cephelerinde aşırı ısınmayı engellemek için neden farklı geometride güneş kırıcılar (yatay vs. düşey/hareketli) kullanılmalıdır?
4. *PMV* ve *PPD* indeksleri hangi 6 temel parametreye (4 çevresel, 2 kişisel) bağlıdır? Doğal havalandırmalı binalarda neden "uyarlanabilir (*adaptive*) konfor" modeli tercih edilir?

## Kaynakça

- Szokolay, S. V. (2014). *Introduction to Architectural Science: The Basis of Sustainable Design* (3rd ed.). Routledge.
- Lechner, N., & Andrasik, P. (2022). *Heating, Cooling, Lighting: Sustainable Design Methods for Architects* (5th ed.). Wiley.
- Yener, A. K., & Güvenkaya, R. (2019). *Mimari Aydınlatma*. YEM Yayın.
- Çalışkan, M. (Ed.). (2016). *Mimari Akustik Temel İlkeler*. Türk Akustik Derneği.
- TS 825 — *Binalarda Isı Yalıtım Kuralları*. Türk Standardları Enstitüsü.
- ASHRAE Standard 55 — *Thermal Environmental Conditions for Human Occupancy*.
