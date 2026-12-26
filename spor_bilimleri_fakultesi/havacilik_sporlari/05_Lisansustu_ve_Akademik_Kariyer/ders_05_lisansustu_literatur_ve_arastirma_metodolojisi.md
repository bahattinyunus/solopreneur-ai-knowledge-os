[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🎓 Havacılık Sporları: Lisansüstü Literatür ve Araştırma Metodolojisi
### *Havacılık Sporları · Kademe 05 Ders ve Uygulama Modülü*

> *“Havada özgürlük, yerdeki disiplinli hazırlığın, aerodinamiğin ve ölçülebilir emniyet kültürünün sonucudur.” — **Havacılık Emniyeti İlkesi***

Bu modül, **Havacılık Sporları** (yamaç paraşütü, planör, yelkenkanat, paraşüt/skydiving, paramotor ve hava balonculuğu) alanında yüksek lisans ve doktora araştırması hedefleyen adaylara hakemli literatürü, uçuş verisi/insan faktörleri araştırma metodolojilerini ve **FAI/SHGM** güvenlik standartlarıyla uyumlu bilimsel çerçeveyi sunar.

---

## 1. Amiral Hakemli Dergiler ve Başvuru Platformları

| Yayın / Platform | Odak ve Bilimsel Konum |
| :--- | :--- |
| ***Safety Science*** | Kaza epidemiyolojisi, risk algısı ve havacılık emniyet yönetim sistemleri (Q1) |
| ***Aerospace Medicine and Human Performance*** | Hipoksi, G-kuvveti, stres, karar verme ve uçuş fizyolojisi |
| ***Journal of Sports Sciences / Sports Medicine*** | Ekstrem sporlarda yüklenme, yaralanma önleme ve psikofizyoloji |
| ***Journal of Outdoor Recreation and Tourism*** | Hava sporları turizmi, taşıma kapasitesi ve sürdürülebilir destinasyon yönetimi |
| ***International Journal of Aviation Psychology*** | Durumsal farkındalık (*situational awareness*), insan hatası ve bilişsel yük |
| ***OSTIV (Technical Soaring)*** | Planör aerodinamiği, termik meteoroloji ve sportif havacılık mühendisliği |

---

## 2. İleri Araştırma, Uçuş Verisi ve İnsan Faktörleri Metodolojileri

Havacılık sporlarında araştırma, **meteoroloji/aerodinamik**, **fizyoloji** ve **insan faktörleri** eksenlerinin kesişiminde yürütülür:

- **IGC Uçuş Kayıt ve GPS Telemetri Analizi:** FAI onaylı variometre/GNSS cihazlarından alınan `IGC` dosyaları üzerinden termik tırmanma oranı, süzülüş oranı (*L/D*), hava boşluğu ihlalleri ve rotada rüzgar sapmalarının Python/R ile analizi.
- **İnsan Faktörleri ve Kaza Analizi (HFACS / BowTie):** Ulusal/uluslararası olay veri tabanlarında (ör. DHV, USPA, BHPA, SHGM raporları) kaza nedenlerinin "pilot hatası" etiketiyle özetlenmek yerine **HFACS** (*Human Factors Analysis and Classification System*) katmanlarıyla kodlanması.
- **Bilişsel Yük ve Psikofizyolojik İzlem:** Uçuş öncesi/sırası/sonrası kalp hızı değişkenliği (*HRV*), kortizol/nabız, göz izleme (*eye-tracking* — simülatörde) ve **NASA-TLX** bilişsel yük anketleriyle stres ve karar verme hızının ölçülmesi.
- **Mikrometeoroloji ve İklimsel Risk Modellemesi:** Yüksek çözünürlüklü rüzgar/türbülans tahminleri (*WRF*, *RASP/SkySight*), fön/dağ dalgası ve vadi rüzgarı profilleriyle kalkış güvenliği pencerelerinin istatistiksel modellenmesi.

---

## 3. Açık Problemler ve Doktora Araştırma Gündemi

- **Yamaç Paraşütü Turizminde Güvenlik ve Kalabalıklaşma:** Ölüdeniz/Babadağ gibi yüksek yoğunluklu uçuş sahalarında tandem kalkış ayrımı, kalkış-iniş koridoru taşıma kapasitesi ve **SIV** (*Simulation d'Incidents en Vol*) eğitimi etkinliği.
- **Hafif Kanat Performansı vs. Pasif Güvenlik:** `EN-C/D` yüksek performanslı kanatlarda *aspect ratio* artışının kanat kapanma (*collapse*) dinamiği ve pilot kurtarma süresiyle ödünleşimi.
- **Yüksek İrtifa Hipoksisi ve Termik Dayanıklılığı:** `3.000–5.000 m` mesafe (XC) uçuşlarında oksijen satürasyonu ($\text{SpO}_2$) düşüşünün karar kalitesine etkisi ve taşınabilir nabız oksimetresi erken uyarı eşikleri.
- **Otomatik Yardımcı Sistemler ve FLARM Çarpışma Önleme:** Hava sahasında farklı hava araçları (yamaç paraşütü, planör, İHA) arasında ortak görünürlük ve çarpışma önleme standartlarının geliştirilmesi.

---

## 4. Çözümlü Araştırma Senaryosu: Tandem Kalkışta Rüzgar Kesmesi ve Pilot Karar Verme

**Araştırma Sorusu:** Yüksek irtifalı ticari bir yamaç paraşütü kalkış pistinde (`1.700–1.960 m`), öğleden sonra oluşan rotor/termal darbe değişkenliğinin (*gust factor*) pilotların "iptal/erteleme" (*go/no-go*) kararına ve olay riskine etkisi nedir?

1. **Veri Toplama:** Anemometre istasyonlarından `1 Hz` rüzgar hızı ve yönü (60 günlük yaz sezonu), ticari kalkış günlükleri (ertelenen/gerçekleşen uçuşlar) ve `30` sertifikalı tandem pilotla **görev sonrası yarı yapılandırılmış mülakatlar** + **NASA-TLX** ölçeği.
2. **İstatistiksel Analiz:** Rüzgar darbe aralığı ($\Delta V = V_{\max} - V_{\min}$), yön dalgalanması ($\sigma_\theta$), uçuş saati deneyimi ve günlük ticari uçuş baskısının "yüksek riskli kalkış" olasılığı üzerindeki etkisi *logistic regression* (karma etkili) ile modellenir.
3. **Etik ve Emniyet Çıktısı:** Hiçbir pilot deney için güvensiz havada uçmaya zorlanmaz; yalnızca doğal gözlem ve arşiv verisi kullanılır. Çıktı olarak pist işletmecisi için üç seviyeli **yeşil-sarı-kırmızı objektif kalkış eşik matrisi** geliştirilir.

---

## 5. Hakemli Makale Değerlendirme ve Tez Önerisi Çerçevesi

1. **Emniyet ve Etik Önceliği:** Araştırma tasarımı insan hayatını tehlikeye atmadan simülasyon, arşiv verisi veya doğal gözlem yolunu kullanıyor mu?
2. **Veri Kalitesi ve Eksik Raporlama (*Underreporting*):** Hafif olay ve "ramak kala" (*near-miss*) vakalarının gönüllü raporlamada eksik kalma yanlılığı tartışıldı mı?
3. **Standart Terminoloji:** **FAI** (*Fédération Aéronautique Internationale*), **IPPI**, **EN 926-2** kanat sınıflandırması ve ulusal **SHGM** yönetmelikleri doğru referanslandı mı?
4. **Tekrarlanabilirlik:** Kullanılan rüzgar eşikleri, `IGC` filtreleme adımları ve analiz kodları açık biçimde paylaşıldı mı?

---

## 6. Lisansüstü Başvuru ve Akademik Yol Haritası

- [ ] **Alan Yetkinliği:** Temel sportif havacılık lisansı/tecrübesi (`IPPI` / `THK` / `SHGM` kayıtları) veya simülatör/meteoroloji saha gözlem belgesi.
- [ ] **Analitik Portfolyo:** Açık `IGC` uçuş verisi veya kaza raporu veri seti üzerinde hazırlanmış en az `1` Python/R analiz çalışması.
- [ ] **Niyet Mektubu (SoP):** Güvenlik, insan faktörleri, aerodinamik veya havacılık turizmi ekseninde netleştirilmiş araştırma sorusu.
- [ ] **Haftalık Literatür Rutini:** Her hafta `1` *Safety Science* / *Aerospace Medicine* makalesi ve `1` resmi olay inceleme raporunun analiz kartına işlenmesi.

---

## 7. Değerlendirme Soruları

1. Sportif havacılık kazalarının analizinde **HFACS** çerçevesi, olayları yalnızca "pilot hatası" olarak sınıflandırmaya göre hangi kurumsal ve çevresel kör noktaları açığa çıkarır?
2. Yüksek irtifada yapılan uzun mesafe (XC) yamaç paraşütü uçuşlarında hafif hipoksinin ($\text{SpO}_2 < \%88$) neden pilotun kendisi tarafından fark edilmesi zordur?
3. **EN 926-2** sertifikasyon testlerindeki `EN-A` ile `EN-D` kanat sınıfları arasındaki pasif güvenlik farkları, *pilot-kanat uyumu* araştırmalarında nasıl kontrol edilmelidir?
4. Yoğun ticari tandem uçuş bölgelerinde "ekonomik baskı" ile "emniyet kültürü (*just culture*)" arasındaki gerilimi azaltmak için hangi veri temelli karar destek araçları önerilebilir?

---

## 📖 Kaynakça

- Reason, J. (1997). *Managing the Risks of Organizational Accidents*. Ashgate.
- Shappell, S. A., & Wiegmann, D. A. (2000). *The Human Factors Analysis and Classification System — HFACS*. FAA Technical Report.
- Endsley, M. R. (1995). Toward a theory of situation awareness in dynamic systems. *Human Factors*, 37(1), 32–64.
- FAI (Fédération Aéronautique Internationale) — *Sporting Code Section 7 (Hang Gliding & Paragliding)* & *IPPI Standards*.
- EN 926-2 — *Paragliding Equipment — Paragliders — Requirements and Test Methods for Flight Safety*. CEN.
- Martens, D. (2015). *Thermal Flying*. Thermik-Verlag.
