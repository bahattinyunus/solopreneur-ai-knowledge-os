[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🎓 Tıbbi Dokümantasyon ve Sekreterlik: Lisansüstü Literatür ve Araştırma Metodolojisi
### *Tıbbi Dokümantasyon ve Sekreterlik · Kademe 05 Ders ve Uygulama Modülü*

> *“Sağlıkta mükemmeliyet, her ölçümün, her kaydın ve her sterilizasyon adımının kusursuz tekrarındadır.” — **Florence Nightingale***

Bu modül, **Tıbbi Dokümantasyon ve Sekreterlik** ön lisans mezunlarının DGS sonrası Sağlık Yönetimi/Bilgi ve Belge Yönetimi lisansına, sağlık bilişimi ve klinik dokümantasyon yüksek lisansına veya hastane kalite araştırmalarına hazırlanması için birincil hakemli literatürü, sağlık veri birlikte çalışabilirlik standartlarını ve etik araştırma yöntemlerini sistematik biçimde sunar.

---

## 1. Amiral Hakemli Dergiler, Kuruluşlar ve Yayın Platformları

| Yayın / Kuruluş | Odak ve Bilimsel Konum |
| :--- | :--- |
| **Journal of the American Medical Informatics Association (JAMIA)** | Elektronik sağlık kaydı (EHR/HBYS), klinik terminoloji ve sağlık bilişimi |
| **BMJ Quality & Safety** | Hasta güvenliği, dokümantasyon kaynaklı hatalar ve kalite iyileştirme |
| **Health Information Management Journal (HIMJ)** | Tıbbi kayıt doğruluğu, klinik kodlama (`ICD`) ve sağlık verisi yönetişimi |
| **Sağlıkta Kalite ve Akreditasyon Dergisi (TÜSKA)** | Ulusal SAS/SKS standartları, hasta hakları ve kurumsal akreditasyon uygulamaları |
| **International Journal of Medical Informatics** | Birlikte çalışabilirlik, yapay zekâ destekli kodlama ve gizlilik koruyucu analitik |
| **WHO / HL7 / AHIMA Rehberleri** | Küresel sınıflandırma (`ICD-10/11`), veri değişimi (`FHIR`) ve bilgi yönetişimi |

### Temel Sağlık Veri, Kodlama ve Akreditasyon Standartları

- **ICD-10-AM / ICD-11 (WHO):** Uluslararası hastalık, tanı ve ölüm nedenleri sınıflandırma sistemleri; doğru tanı-işlem kodlamasının epidemiyoloji ve geri ödemeye (SUT) etkisi.
- **HL7 v2 / HL7 FHIR (R4):** Hastane Bilgi Yönetim Sistemi (HBYS), e-Nabız, laboratuvar (LBYS) ve görüntüleme (PACS/DICOM) arasında yapılandırılmış sağlık verisi değişimi.
- **SNOMED CT ve LOINC:** Klinik kavramların ve laboratuvar testlerinin standart terminoloji kodları.
- **6698 sayılı KVKK ve Kişisel Sağlık Verileri Hakkında Yönetmelik:** Özel nitelikli kişisel sağlık verilerinin işlenmesi, erişim yetkilendirmesi, denetim izi (*audit log*) ve anonimleştirme kuralları.
- **TÜSKA Sağlıkta Akreditasyon Standartları (SAS) ve Sağlık Bakanlığı SKS:** Tıbbi kayıt bütünlüğü, onam formları, kritik değer bildirimi ve arşiv güvenliği.
- **HIMSS EMRAM (Seviye 0–7):** Hastanelerin dijitalleşme olgunluğu ve kâğıtsız klinik dokümantasyon değerlendirmesi.

---

## 2. İleri Araştırma ve Doğrulama Yöntemleri

1. **Klinik Kodlama Doğruluk ve Uyumluluk Denetimi:** İki bağımsız kodlayıcı arasındaki tutarlılığın `Cohen's Kappa (κ)` katsayısıyla ölçülmesi; eksik/hatalı tanı kodu oranının epikriz denetimiyle hesaplanması.
2. **Hata Kök Neden ve Ramak Kala Analizi:** Yanlış hasta kaydı, eksik aydınlatılmış onam, hatalı randevu veya kayıp tetkik sonucu gibi olayların 5-Neden ve Balık Kılçığı (Ishikawa) diyagramlarıyla incelenmesi.
3. **Veri Kalitesi Boyutları Ölçümü:** HBYS veri setlerinde eksiksizlik (*completeness*), doğruluk (*accuracy*), tutarlılık (*consistency*), zamanındalık (*timeliness*) ve tekillik (*uniqueness*) metriklerinin çıkarılması.
4. **Süreç ve Bekleme Süresi Analizi:** Poliklinik kabul, kayıt, tetkik yönlendirme ve epikriz teslim sürelerinin değer akışı haritalamasıyla (*Value Stream Mapping*) ölçülmesi.
5. **Protokol ve Kılavuz Karşılaştırması:** Ulusal SKS/SAS maddeleriyle uluslararası `JCI` veya `AHIMA` bilgi yönetişimi ölçütlerinin eşleştirilmesi.

---

## 3. Açık Problemler ve Araştırma Gündemi

- **ICD-10'dan ICD-11'e Geçiş Hazırlığı:** Klinik sekreterlik ve kodlama ekiplerinin yeni çok boyutlu kod yapısına eğitimi ve HBYS arayüz uyumu.
- **Yapay Zekâ Destekli Klinik Not ve Sesli Dikte Araçları:** Büyük dil modellerinin epikriz taslağı ve tanı kodu önerisinde doğruluk, halüsinasyon riski ve hekim/sekreter onay sorumluluğu.
- **KVKK Uyumlu İkincil Veri Kullanımı:** Akademik araştırma için e-Nabız/HBYS verilerinin kimliksizleştirilmesi ve yeniden kimliklendirme riskinin sınırlandırılması.
- **Kayıt Yükü ve Tükenmişlik:** Yoğun polikliniklerde kopyala-yapıştır dokümantasyon hataları (*note bloat*) ve iş yükü optimizasyonu.

---

## 4. Uygulamalı Atölye / Vaka Senaryosu: Epikriz ve ICD-10 Kodlama Kalite Denetimi

**Senaryo:** 400 yataklı bir eğitim ve araştırma hastanesinde dahiliye ve ortopedi servislerine ait son çeyrekten rastgele seçilen 200 taburculuk dosyası denetlenmiştir. Bulgulara göre dosyaların %14'ünde ikincil komorbidite tanıları (`ICD-10`) eksik kodlanmış, %9'unda aydınlatılmış onam formunda tarih/imza eksiği görülmüş ve ortalama epikriz kapanış süresi taburculuktan sonra 76 saate çıkmıştır.

**Araştırma ve İyileştirme Adımları:**
1. **Kodlayıcılar Arası Güvenirlik:** 200 dosyanın 40'ı iki ayrı uzman tarafından körleme yeniden kodlanır ve `Cohen's Kappa` değeri hesaplanır (hedef `κ ≥ 0,85`).
2. **Standart ve Mevzuat Eşleştirmesi:** Bulgular `SKS/SAS` tıbbi kayıt göstergeleri, `SUT` faturalandırma riskleri ve `KVKK` özel nitelikli veri ilkeleriyle eşleştirilir.
3. **HBYS Arayüz İyileştirmesi:** Zorunlu alan kontrolleri, otomatik zaman damgası ve şablon tabanlı epikriz uyarıları tasarlanır.
4. **Etik Kurul ve Veri Güvenliği:** Başhekimlik izni ve girişimsel olmayan klinik araştırmalar etik kurul onayı alınır; hasta kimlik verileri tamamen dışarıda bırakılır.
5. **Ölçüm Döngüsü (PUKÖ):** Müdahale sonrası 8 haftalık takip ölçümüyle eksik kodlama ve kapanış süresi değişimi raporlanır.

---

## 5. Hakemli Makale Değerlendirme ve Tez Önerisi Çerçevesi

1. **Özgünlük ve Klinik Etki:** Çalışma yalnızca bürokratik süreç hızını değil, hasta güvenliğini ve veri kalitesini ölçülebilir biçimde etkiliyor mu?
2. **Yöntemsel Geçerlilik:** Örneklem seçimi (rastgele/tabakalı), kodlayıcı uyumu (`κ`), dışlama ölçütleri ve istatistiksel güç açıkça raporlanmış mı?
3. **Tekrarlanabilirlik ve Standart Dil:** Kullanılan `ICD`, `HL7 FHIR` veya `SKS` maddeleri sürüm numarasıyla belirtilmiş mi?
4. **Etik ve Gizlilik Uyumu:** Sağlık verisi araştırmalarında etik kurul onay numarası, bilgilendirilmiş onam veya anonimleştirme gerekçesi eksiksiz mi?

---

## 6. Lisansüstü Başvuru ve Akademik Yol Haritası

- [ ] **Araştırma Portfolyosu:** En az 1 sentetik/anonim HBYS veri kalitesi denetim raporu ve 1 `ICD-10/11` kodlama karşılaştırma notu.
- [ ] **Terminoloji ve Standart Özeti:** `ICD-10/11`, `HL7 FHIR`, `SNOMED CT`, `KVKK`, `SKS/SAS` ve `HIMSS EMRAM` kavramsal haritası.
- [ ] **DGS / Lisansüstü Planı:** Sağlık Yönetimi, Sağlık Bilişimi veya Bilgi ve Belge Yönetimi programlarına uygun danışman eşleşmesi.
- [ ] **Dil ve Sınavlar:** Tıbbi terminoloji İngilizcesi, ALES ve YDS/YÖKDİL (sağlık/sosyal bilimler) hazırlığı.
- [ ] **Haftalık Literatür Rutini:** PubMed/Google Scholar alarmıyla haftada en az 1 sağlık bilişimi veya klinik dokümantasyon makalesi özeti.

---

## 7. Değerlendirme ve Öz-Sınama Soruları

1. `ICD-10` ile `HL7 FHIR` aynı problemi mi çözer? Bir hastane bilgi ekosistemindeki tamamlayıcı rollerini örnek bir taburculuk senaryosunda açıklayın.
2. Klinik kodlama kalitesi çalışmalarında neden basit yüzde uyum yerine `Cohen's Kappa (κ)` katsayısı tercih edilir?
3. Özel nitelikli kişisel sağlık verilerini akademik çalışmada kullanırken "anonimleştirme" ile "takma adlandırma (*pseudonymization*)" arasındaki hukuki ve teknik fark nedir?
4. Bir hastanede `HIMSS EMRAM` seviyesinin yükselmesi tek başına dokümantasyon hatalarını sıfırlar mı? İnsan faktörleri ve ekran tasarımı bağlamında tartışın.
5. Yapay zekâ tarafından üretilen otomatik epikriz özetlerinde tıbbi sekreter ve hekimin doğrulama sorumluluğu nasıl tanımlanmalıdır?

---

## 8. Kaynakça

- World Health Organization (WHO). (2022). *ICD-11: International Classification of Diseases 11th Revision — Reference Guide*. WHO.
- HL7 International. (2023). *HL7 FHIR Release 4 (R4) Specification*. https://hl7.org/fhir/R4/
- T.C. Sağlık Bakanlığı. *Sağlıkta Kalite Standartları (SKS — Hastane)* ve *Kişisel Sağlık Verileri Hakkında Yönetmelik*.
- TÜSKA (Türkiye Sağlık Hizmetleri Kalite ve Akreditasyon Enstitüsü). *Sağlıkta Akreditasyon Standartları (SAS)*.
- Weiskopf, N. G., & Weng, C. (2013). Methods and dimensions of electronic health record data quality assessment. *Journal of the American Medical Informatics Association (JAMIA)*, 20(1), 144–151.
- Otero Varela, L., et al. (2022). Methods for assessing the quality of coded health data. *Health Information Management Journal*.
- International Organization for Standardization. (2022). *ISO/IEC 27001:2022* & *ISO 27799:2016 (Health informatics — Information security management)*. ISO.
- Kısa, A., & Kavuncubaşı, Ş. (2020). *Sağlık Kurumları Yönetimi*. Siyasal Kitabevi.
