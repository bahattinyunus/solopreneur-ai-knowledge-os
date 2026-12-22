[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Antrenörlük Eğitimi: Çekirdek Kuram ve Uygulama
### *Antrenörlük Eğitimi · Kademe 02 Ders ve Uygulama Modülü*

> *“Mükemmellik tek seferlik bir eylem değil; ölçülü antrenman, misafirperverlik ve sürekli disiplinin alışkanlığıdır.” — **Aristoteles***

Fizyolojik/operasyonel planlama, hijyen-güvenlik (HACCP), maliyet/KPI yönetimi ve sürdürülebilir deneyim tasarımını birleştirir. Bu modül, **Antrenörlük Eğitimi** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Alan Temelleri, Tarih ve Etik | Fizyoloji/hizmet kültürü, hijyen, güvenlik ve iletişim | Temel kavram ve etik özeti |
| 3–4 | Uygulamalı Bilim (Kinetik / Gıda / Destinasyon) | Anatomi-enerji sistemleri veya kültür/ürün bilgisi | Teknik değerlendirme formu |
| 5–6 | Planlama ve Programlama | Antrenman periyodizasyonu, rota planı veya menü/reçete | Standart program veya reçete kartı |
| 7–8 | Operasyon, Tesis ve Güvenlik | İlk yardım, tesis/mutfak ergonomisi, HACCP ve risk | Güvenlik & SOP kontrol listesi |
| 9–10 | Ölçüm, Analiz ve Maliyet | Performans testleri, RevPAR, doluluk, bütçe ve fiyatlama | KPI ve maliyet analizi raporu |
| 11–12 | Dijital Teknolojiler ve Deneyim | Giyilebilir sensörler, rezervasyon/CRM ve anlatı | Deneyim iyileştirme prototipi |
| 13–14 | Liderlik, Sürdürülebilirlik ve Saha | Kriz yönetimi, yerel kalkınma ve bitirme projesi | Bütünleşik operasyon portfolyosu |

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Hedef / Misafir / Sporcu Profili"] --> B["Program / Menü / Rota Tasarımı"]
    B --> C["Uygulama & Güvenlik (SOP/HACCP)"]
    C --> D["Ölçüm (KPI / RPE / Memnuniyet)"]
    D --> E["Analiz, Toparlanma & Revizyon"]
    E -->|"Sürekli Gelişim"| B
```

---

## 3. Uygulamalı Saha Protokolü: Standart Plan, Maliyet ve Güvenlik Denetimi

1. **Profil ve Kısıt Analizi:** Katılımcı/misafir düzeyi, sağlık/alerjen kısıtları, sezon veya tesis kapasitesi kaydedilir.
2. **Standartlaştırma:** Her seans, tur veya ürün için süre, yoğunluk/gramaj, sorumlu rol ve ekipman listesi netleştirilir.
3. **Güvenlik ve Hijyen Kontrolü:** İlk yardım erişimi, sıcaklık zinciri, acil çıkış ve hava/saha koşulları kontrol edilir.
4. **Sayısal Ölçüm:** Performans (nabız, RPE, süre) veya operasyon (maliyet %, bekleme süresi, memnuniyet puanı) kaydedilir.
5. **Değerlendirme:** Sapmalar ve iyileştirme aksiyonları sonraki döngüye aktarılır.

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Temel Kuram ve Bilim (%25)** | — | Fizyoloji, ürün/destinasyon ve hizmet temelleri. |
| **Program, Menü ve Rota Tasarımı (%25)** | — | Standardizasyon, yük ve deneyim planlaması. |
| **Hijyen, Güvenlik ve Etik (%25)** | — | HACCP, alerjen, ilk yardım ve WADA/sürdürülebilirlik. |
| **KPI, Maliyet ve Liderlik (%25)** | — | RevPAR/Food Cost, bütçe ve ekip yönetimi. |

---

## 5. Kanonik Ders Kitapları

- **T. O. Bompa & C. A. Buzzichelli** — *Periodization: Theory and Methodology of Training*: Antrenman planlaması klasiği.
- **W. D. McArdle et al.** — *Exercise Physiology*: Egzersiz fizyolojisi ve enerji sistemleri.
- **H. McGee** — *On Food and Cooking*: Gastronomi bilimi ve kimyası.
- **P. Kotler, J. Bowen et al.** — *Marketing for Hospitality and Tourism*: Turizm ve konaklama yönetimi.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Bir Tekrar Maksimum Kestirimi ve Antrenman Yükü

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir; bireysel sağlık ya da antrenman önerisi değildir.

**Olay:** Bir sporcu skuatta 100 kg ile beş tekrar tamamlamıştır. Epley denklemi bir tekrar maksimumu $1RM = \text{yük} \times (1 + \text{tekrar} / 30)$ ile kestirir. Kestirilen maksimumun %80'i ile dört set, altı tekrarlık çalışmanın yükünü ve toplam hacim yükünü (set × tekrar × kg) hesaplayın.

```python
# UAOS-ornek: bir-tekrar-maksimum
yuk, tekrar = 100, 5
maksimum = yuk * (1 + tekrar / 30)
calisma = 0.80 * maksimum
hacim = 4 * 6 * calisma
print(f"1RM (kestirim): {maksimum:.1f} kg | %80: {calisma:.1f} kg | Hacim yükü: {hacim:.0f} kg")
```

**Beklenen çıktı:** `1RM (kestirim): 116.7 kg | %80: 93.3 kg | Hacim yükü: 2240 kg`

### Sık yapılan hatalar

- Yüksek tekrarlı setten kestirim yapmak: tekrar sayısı arttıkça denklemin hatası büyür; kestirim için düşük tekrarlı setler tercih edilir.
- Kestirimi tüm hareketlere aynı güvenle uygulamak: denklemlerin doğruluğu harekete ve sporcunun antrenman geçmişine göre değişir.
- Yükü yalnızca yüzdeyle belirlemek: günlük hazır oluş değişir; yüzde, hız ya da algılanan zorlukla birlikte kullanılır.

### Uygulama görevi

Dört haftalık doğrusal bir kuvvet bloğu tasarlayın: haftalık şiddet ve hacim yükünü tabloya dökün, dördüncü haftada yük azaltma (deload) uygulayın ve haftalık hacim değişimini yüzde olarak gösterin.

### Bu bölümün kaynakları

- Epley, B. (1985), *Poundage Chart*, Boyd Epley Workout.
- Haff, G. G. & Triplett, N. T. (ed.), *Essentials of Strength Training and Conditioning* (NSCA).
