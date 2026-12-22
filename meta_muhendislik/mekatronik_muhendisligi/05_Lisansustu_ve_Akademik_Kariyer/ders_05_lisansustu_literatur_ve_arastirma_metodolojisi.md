[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 UAOS Ana Sayfa](../../../readme.md)

# 🎓 Mekatronik Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi
### *Mekatronik Mühendisliği · Kademe 05 Ders ve Uygulama Modülü*

> *“Mekanik, elektronik ve yazılımın uyumu otonom sistemin ruhudur.” — **El-Cezerî***

Bu modül, **Mekatronik Mühendisliği** alanında yüksek lisans, doktora veya bağımsız ileri araştırma hedefleyen araştırmacının birincil hakemli literatürü sistematik izlemesi, eleştirel değerlendirme yapması ve fonlanabilir araştırma önerisi geliştirmesi için tasarlanmıştır.

---

## 1. Amiral Hakemli Dergiler ve Yayın Platformları

| Yayın / Konferans | Odak ve Bilimsel Konum |
| :--- | :--- |
| **Journal of Mechanical Design (ASME)** | Mekanik tasarım ve optimizasyon zirve dergisi |
| **International Journal of Heat and Mass Transfer** | Isı-kütle transferi amiral dergisi |
| **International Journal of Fatigue** | Malzeme ve yapısal yorulma araştırmaları |
| **Additive Manufacturing (Elsevier)** | İleri imalat teknolojileri literatürü |
| **Journal of Sound and Vibration** | Titreşim, akustik ve modal analiz |

---

## 2. İleri Araştırma ve Doğrulama Yöntemleri

- **Sayısal Ağ Bağımsızlığı (Mesh Independence):** FEA/CFD çözümlerinde ayrıklaştırma hatasının nicel olarak sınırlandırılması.
- **Deney Tasarımı (DoE / Taguchi):** Parametrik varyasyonların minimum deneyle en yüksek bilgi kazancıyla incelenmesi.
- **Tahribatsız Muayene ve Test:** Ultrasonik, termografik ve gerinim ölçer (strain gauge) doğrulaması.

---

## 3. Açık Problemler ve Doktora Araştırma Gündemi

- Eklemeli imalatla üretilen metal parçalarda anizotropi ve artık gerilme kontrolü
- Yüksek güç yoğunluklu elektrikli tahrik ve batarya paketlerinde pasif/aktif termal dengeleme
- Gerçek zamanlı fizik-bilinçli yapay zeka (PINN) ile hızlı FEA/CFD vekil modelleri

---

## 4. Hakemli Makale Değerlendirme ve Tez Önerisi Çerçevesi

1. **Özgünlük ve Katkı:** Önerilen çalışma mevcut bilgi sınırını tam olarak hangi eksende genişletiyor?
2. **Yöntemsel Geçerlilik:** Kontrol grupları, örneklem büyüklüğü, varsayımlar ve kıyaslama ölçütleri yeterli mi?
3. **Tekrarlanabilirlik:** Ek veri, kod, protokol veya arşiv referansları bağımsız bir ekipçe yeniden yürütülebilir mi?
4. **Proje / Hibe Planı:** İş paketleri (WP), kilometre taşları, risk-B planı ve etik onay takvimi gerçekçi mi?

---

## 5. Lisansüstü Başvuru ve Akademik Yol Haritası

- [ ] **Araştırma Portfolyosu:** Öne çıkan en az 2 derin rapor, kod/veri deposu veya yayın taslağı.
- [ ] **Referans ve Niyet Mektubu (SoP):** Belirli bir laboratuvar/danışman hattıyla eşleşen somut araştırma hedefi.
- [ ] **Dil ve Standart Sınavlar:** Hedef program için güncel yabancı dil ve akademik yeterlilik belgeleri.
- [ ] **Haftalık Literatür Rutini:** Her hafta en az 1 güncel makalenin yapılandırılmış özet kartının (Zotero/Obsidian) oluşturulması.

---

## 6. Araştırma Kanıtı ve Lisansüstü Yol

Alan dergileri: *IEEE/ASME Transactions on Mechatronics*, *IEEE Transactions on Robotics*, *Mechatronics*, *Automatica*. Konferanslar: ICRA, IROS, AIM, CDC ve IFAC World Congress.

**Kurucu metinler:** Kalman (1960), *A New Approach to Linear Filtering and Prediction Problems*; Hogan (1985), *Impedance Control: An Approach to Manipulation*; Brooks (1986), *A Robust Layered Control System for a Mobile Robot*.

Yeni denetleyici, iyi ayarlanmış PID/LQR gibi bir tabanla **aynı donanım ve aynı senaryoda** karşılaştırılır. Modelin parametrelerini bilip karşılaştırma yöntemini kötü ayarlamak adil deney değildir.

$$RMSE=\sqrt{\frac{1}{N}\sum_{k=1}^N(y_k-r_k)^2}$$

Örneğin hatalar [1,−1,2,−2] rad/s ise RMSE=√2,5≈1,581 rad/s. Ortalama hata sıfır olsa bile takip kalitesi kusursuz değildir.

**Tez kontrolü:** tekrarlar ve yayılım, yük/parametre belirsizliği, enerji tüketimi, örnekleme süresi, işlemci yükü, kalibrasyon kaydı ve kod sürümü raporda bulunmalıdır. Benzetim sonucu, donanım deneyi yerine sunulmaz.

**Kaynak:** Siciliano & Khatib, *Springer Handbook of Robotics*; Rawlings, Mayne & Diehl, *Model Predictive Control*.
