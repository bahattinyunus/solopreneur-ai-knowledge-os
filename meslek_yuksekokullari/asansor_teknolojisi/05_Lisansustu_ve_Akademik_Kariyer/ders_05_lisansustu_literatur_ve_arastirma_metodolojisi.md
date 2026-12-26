[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🎓 Asansör Teknolojisi: Lisansüstü Literatür ve Araştırma Metodolojisi
### *Asansör Teknolojisi · Kademe 05 Ders ve Uygulama Modülü*

> *“Uygulamaya dökülmeyen teori eksiktir; atölye ve saha ustalığı mühendisliğin can damarıdır.” — **El-Cezerî***

Bu modül, **Asansör Teknolojisi** alanında DGS sonrası lisans veya yüksek lisans, doktora ve bağımsız ileri mühendislik araştırması hedefleyen araştırmacının birincil hakemli literatürü ve güvenlik standartlarını sistematik izlemesi, eleştirel saha/deney değerlendirmesi yapması ve uygulanabilir araştırma önerisi geliştirmesi için tasarlanmıştır.

---

## 1. Amiral Hakemli Dergiler, Standart Komiteleri ve Yayın Platformları

| Yayın / Platform | Odak ve Bilimsel Konum |
| :--- | :--- |
| **Journal of Quality in Maintenance Engineering** | Kestirimci bakım, güvenilirlik modelleme ve arıza yönetimi |
| **Elevator World & Lift Report** | Uluslararası dikey ulaşım teknolojileri, norm güncellemeleri ve saha vaka incelemeleri |
| **Safety Science** | İnsan faktörleri, emniyet kültürü, risk analizi ve kritik sistem güvenliği |
| **MMO Mühendis ve Makina / EMO Dergileri** | Ulusal makina, elektrik, tahrik ve periyodik kontrol mühendisliği yayınları |
| **TSE Standard Dergisi & CEN/TC 10 Bültenleri** | `TS EN 81` serisi ve uluslararası asansör güvenlik mevzuatı güncellemeleri |
| **ISO/TC 178 Çalışma Grupları** | Küresel asansör, yürüyen merdiven ve yürüyen bant standartlaştırma çıktıları |

### Araştırmacı İçin Temel Standart ve Mevzuat Çerçevesi

Asansör alanında akademik bir hipotez kurarken deney düzeneği veya saha çalışması mutlaka yürürlükteki emniyet normlarıyla ilişkilendirilmelidir:

- **EN 81-20 ve EN 81-50:** Asansör yapımı ve montajı için temel güvenlik kuralları ile tasarım, hesaplama, inceleme ve deney yöntemleri (paraşüt/güvenlik tertibatı, tampon, halat güvenlik katsayısı, kapı darbe dayanımı, acil kurtarma aydınlatması).
- **2014/33/AB Asansör Yönetmeliği ve Türkiye Asansör Periyodik Kontrol Yönetmeliği:** Piyasaya arz, uygunluk değerlendirme modülleri ve yıllık etiket (kırmızı/sarı/mavi/yeşil) denetim ölçütleri.
- **TS EN 13015:** Asansör ve yürüyen merdiven bakım talimatlarının hazırlanma kuralları ve risk odaklı bakım planlaması.
- **ISO 25745 (Bölüm 1–3):** Asansörlerin enerji performansının ölçülmesi, sınıflandırılması (A–G) ve enerji verimliliği doğrulaması.
- **TS EN 81-28 ve EN 81-70:** Uzaktan acil alarm sistemleri ve engelli erişilebilirlik gereksinimleri.

---

## 2. İleri Araştırma, Ölçüm ve Doğrulama Yöntemleri

1. **Arıza Modu ve Etkileri Analizi (FMEA / FMECA):** Tahrik motoru, hız regülatörü, kapı kilit kontağı, fren bobini ve güvenlik devresi bileşenleri için Şiddet (S), Olasılık (O) ve Tespit Edilebilirlik (D) puanlarıyla Risk Öncelik Sayısı (`RÖS = S × O × D`) hesaplanması.
2. **Titreşim, Akustik ve Enerji Ölçüm Sistemleri Analizi (MSA):** İvmeölçer (ör. 3 eksenli MEMS sensörler) ve güç analizörlerinin kalibrasyon belirsizliği, örnekleme hızı ve tekrarlanabilirlik-yeniden üretilebilirlik (Gage R&R) testleri.
3. **Güvenilirlik ve Duruş Analizi:** Periyodik bakım ve arıza kayıtlarından `MTBF` (Arızalar Arası Ortalama Süre), `MTTR` (Ortalama Onarım Süresi) ve Kullanılabilirlik (`A = MTBF / (MTBF + MTTR)`) göstergelerinin çıkarılması; Weibull dağılımıyla aşınma dönemi kestirimi.
4. **Hata Ağacı Analizi (FTA):** Kabinin aşırı hızlanması, kat seviyesinde duramama veya kapı açıkken hareket gibi kritik tepe olayların mantıksal kapılarla (`AND`/`OR`) kök nedenlere ayrıştırılması.
5. **Trafik Simülasyonu ve Kuyruk Kuramı:** Yoğun saatlerde (up-peak, down-peak, interfloor) bekleme süresi ve yolculuk süresi dağılımlarının Poisson/Monte Carlo modelleriyle değerlendirilmesi.

---

## 3. Açık Problemler ve Araştırma Gündemi

- **Düşük Maliyetli Kestirimci Bakım (Retrofit IoT):** Eski nesil dişlili tahrikli veya hidrolik asansörlere invaziv olmayan titreşim, akım ve sıcaklık sensörleri ekleyerek kapı ve rulman arızalarının önceden tespiti.
- **Rejeneratif Sürücüler ve Enerji Geri Kazanımı:** `ISO 25745` çerçevesinde rejeneratif VVVF sürücülerin yüksek katlı konut ve hastane senaryolarında gerçek şebeke harmonikleri ve geri ödeme sürelerinin ölçülmesi.
- **Dijital İkiz Destekli Teknisyen Eğitimi ve Kurtarma Prosedürleri:** Yüksek riskli kuyu içi bakım ve mahsur kalma kurtarma adımlarının sanal ortamlarda standartlaştırılması.
- **Sismik Davranış (`EN 81-77`) ve Karşı Ağırlık Güvenliği:** Deprem riski yüksek bölgelerde ray-konsol bağlantılarının ve sismik sensör tetikleme mantığının dinamik analizi.
- **Siber-Fiziksel Güvenlik:** Uzaktan izleme ve bulut bağlı asansör kontrol panolarında kimlik doğrulama ve güvenli yazılım güncelleme (OTA) mimarileri.

---

## 4. Uygulamalı Atölye / Vaka Senaryosu: Periyodik Kontrol Kayıtlarından Kestirimci Bakım Hipotezi Geliştirme

**Senaryo:** 18 yıllık bir üniversite yerleşkesindeki 6 adet elektrikli, halatlı yolcu asansöründe son 24 aya ait arıza müdahale kayıtları ve yıllık kırmızı/sarı etiket raporları incelenmektedir. Toplam 142 arızanın 68'i kat/kabin kapısı kilit ve kızak kaynaklı, 31'i hızlanma/yavaşlama konfor ve enkoder hatası, 19'u aydınlatma ve acil alarm (`EN 81-28`) kesintisi, kalanı çeşitli elektrik/kontrol arızalarıdır.

**Araştırma Tasarımı Adımları:**
1. **Araştırma Sorusu Oluşturma:** *"Kabin kapı motoru akım imzası ve titreşim RMS değerlerindeki artış, kapı kilit kontağı arızasını en az 14 gün önceden istatistiksel olarak anlamlı biçimde tahmin edebilir mi?"*
2. **Standart Uygunluk Sınırı:** Deney kapsamında kurulacak sensörler, `EN 81-20` güvenlik devresine kesinlikle müdahale etmeyecek ve pasif (yalıtılmış) ölçüm ilkesiyle bağlanacaktır.
3. **Örneklem ve Veri Toplama Planı:** En yüksek kullanım yoğunluğuna sahip 3 asansör deney grubu, benzer trafikli 3 asansör kontrol grubu olarak belirlenir; veri en az 12 hafta toplanır ve kapı açma-kapama döngü sayısıyla normalize edilir.
4. **Başarı Metrikleri:** Yanlış alarm oranı, ortalama erken uyarı süresi (gün), `MTTR` ve plansız duruş saatindeki değişim.
5. **Etik ve İSG Onayı:** Bina yönetimi izni, bakım firması koordinasyonu ve `6331` sayılı İSG Kanunu kapsamında kuyu üstü çalışma izin formu hazırlanması.

---

## 5. Hakemli Makale Değerlendirme ve Tez Önerisi Çerçevesi

1. **Özgünlük ve Katkı:** Çalışma `EN 81-20/50` veya `ISO 25745` bağlamında mevcut literatürün ölçemediği hangi boşluğu kapatıyor?
2. **Yöntemsel Geçerlilik:** Sensör kalibrasyonu, örnekleme frekansı, kontrol grubu, çevresel değişkenler (sıcaklık, yük, trafik) ve istatistiksel anlamlılık testi (`p-değeri`, etki büyüklüğü) açıkça raporlanmış mı?
3. **Tekrarlanabilirlik:** Ölçüm düzeni şeması, veri ön işleme adımları, ham özet istatistikler ve analiz betikleri bağımsız bir araştırmacıca yeniden çalıştırılabilir mi?
4. **Proje / Hibe Planı:** İş paketleri (WP), kilometre taşları, yedek ölçüm donanımı (risk-B planı) ve TÜBİTAK/üniversite BAP bütçe gerekçesi gerçekçi mi?

---

## 6. Lisansüstü Başvuru ve Akademik Yol Haritası

- [ ] **Araştırma Portfolyosu:** En az 1 FMEA/FTA saha analiz raporu ve 1 enerji veya titreşim ölçümü pilot veri notu.
- [ ] **Standart Hakimiyeti:** `EN 81-20/50`, `TS EN 13015` ve `ISO 25745` maddelerini özetleyen kişisel başvuru fihristi.
- [ ] **Referans ve Niyet Mektubu (SoP):** Belirli bir makina/elektrik/mekatronik laboratuvarının araştırma hattıyla eşleşen somut tez sorusu.
- [ ] **Dil ve Sınav Planı:** Hedef program için güncel ALES/YDS/YÖKDİL hazırlık takvimi.
- [ ] **Haftalık Literatür Rutini:** Her hafta en az 1 güncel hakemli makalenin yapılandırılmış özet kartının (Zotero/Obsidian) oluşturulması.

---

## 7. Değerlendirme ve Öz-Sınama Soruları

1. Bir asansör araştırma projesinde `EN 81-20` güvenlik devresi ile pasif kestirimci bakım sensörü arasındaki fiziksel ve hukuki izolasyon neden zorunludur?
2. `FMEA` tablosunda yüksek Şiddet (`S = 10`) ve düşük Olasılık (`O = 2`) değerine sahip bir halat kopma riski ile orta Şiddet (`S = 5`) ve yüksek Olasılık (`O = 8`) değerine sahip kapı sıkışma riski yalnızca `RÖS` çarpımıyla sıralanırsa hangi karar hatası doğabilir?
3. `MTBF` değeri 720 saat ve `MTTR` değeri 4 saat olan bir asansörün teorik kullanılabilirlik oranını hesaplayın; bakım ekibi bu oranı artırmak için önce hangi parametreye odaklanmalıdır?
4. `ISO 25745` enerji sınıflandırması yapılırken neden tek bir kat hareketi yerine referans yolculuk döngüsü ve bekleme tüketimi birlikte değerlendirilir?
5. Bir saha makalesinde yalnızca tek bir binada elde edilen titreşim verisinin tüm asansör tiplerine genellenmesini hangi metodolojik tehditler sınırlar?

---

## 8. Kaynakça

- CEN (European Committee for Standardization). (2020). *EN 81-20:2020 — Safety rules for the construction and installation of lifts — Lifts for the transport of persons and goods*.
- CEN (European Committee for Standardization). (2020). *EN 81-50:2020 — Design rules, calculations, examinations and tests of lift components*.
- CEN / TSE. (2020). *TS EN 13015 — Maintenance for lifts and escalators — Rules for maintenance instructions*. Türk Standardları Enstitüsü.
- International Organization for Standardization. (2015). *ISO 25745-2:2015 — Energy performance of lifts, escalators and moving walks — Part 2: Energy calculation and classification for lifts*. ISO.
- Barney, G., & Al-Sharif, L. (2016). *Elevator Traffic Handbook: Theory and Practice* (2nd ed.). Routledge.
- Strakosch, G. R., & Caporale, R. S. (2010). *The Vertical Transportation Handbook* (4th ed.). Wiley.
- T.C. Sanayi ve Teknoloji Bakanlığı. (2018). *Asansör Periyodik Kontrol Yönetmeliği*. Resmî Gazete.
- Rausand, M., & Høyland, A. (2004). *System Reliability Theory: Models, Statistical Methods, and Applications* (2nd ed.). Wiley.
