[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 Hemşirelik: İleri Uzmanlık ve Proje Tasarımı
### *Hemşirelik · Kademe 03 Ders ve Uygulama Modülü*

> *“İyi uygulayıcı hastalığı tedavi eder; büyük uygulayıcı ise hastayı bütünüyle anlar ve korur.” — **William Osler***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **Hemşirelik** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Akut ve Yoğun Klinik Bakım** | Kritik hasta izlemi, erken uyarı skorları ve hızlı müdahale | Simülasyonlu acil olgu portföyü |
| **Kronik Hastalık ve Rehabilitasyon** | Uzun dönem yönetim, uyum izlemi ve fonksiyonel iyileşme | Çok disiplinli bakım protokolü |
| **Koruyucu ve Toplum Sağlığı** | Tarama programları, sağlık okuryazarlığı ve epidemiyoloji | Toplum müdahale planı |
| **Klinik Kalite ve Sağlık Bilişimi** | Hasta güvenliği göstergeleri, elektronik kayıt ve karar destek | Kalite iyileştirme denetimi |

<!-- uaos:gorsel -->
![Stetoskop](../../../assets/lessons/stethoscope.webp)

> **🔎 Kavram Odağı · Stetoskop** — Stetoskop, vücut içinde oluşan sesleri dinlemek için kullanılan tıbbi bir cihazdır. Stetoskop genelde üç ana kısımdan meydana gelir: Diyafram, Tüp (elastik boru şeklinde) Kulaklık Bazı stetoskoplarda ayrıca çan denilen ve alçak perdeden sesleri yükseltmeye yarayan bir kısım da bulunur. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Stetoskop)
>
> *Görsel: this version: Sonarpulse. origenal:Huji · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stethoscope-2.png)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **Hemşirelik** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

| Boyut | Temel Soru | Doğrulama Yöntemi |
| :--- | :--- | :--- |
| **Performans / Etki** | Hedeflenen ölçüt ölçülebilir düzeyde karşılanıyor mu? | Kıyaslama, test verisi veya pilot uygulama |
| **Güvenilirlik / Risk** | Kenar durumlar ve olası arıza modları yönetiliyor mu? | Stres testi, FMEA veya duyarlılık analizi |
| **Maliyet / Kaynak** | Zaman, bütçe, enerji veya iş gücü sınırı korunuyor mu? | Bütçe/maliyet tablosu ve alternatif analizi |
| **Etik / Sürdürülebilirlik** | Yasal, çevresel ve toplumsal etki kabul edilebilir mi? | Mevzuat, gizlilik ve yaşam döngüsü kontrolü |

---

## 3. Uygulamalı Proje Geliştirme Aşamaları

1. **Kapsam ve Kısıt Belgesi (Hafta 1–2):** Problem tanımı, ölçülebilir başarı kriterleri ve kapsam dışı maddeler netleştirilir.
2. **Alternatif Tasarım İncelemesi (Hafta 3–5):** En az iki yaklaşım avantaj/dezavantaj matrisiyle karşılaştırılır ve gerekçeli seçim yapılır.
3. **Prototip ve Doğrulama (Hafta 6–11):** Çalışan model, analiz, vaka dosyası veya tasarım iterasyonlarla test edilerek revize edilir.
4. **Final Teslim ve Savunma (Hafta 12–14):** Rapor, yeniden üretilebilir dosyalar ve yönetici özeti akran/jüri değerlendirmesine sunulur.

---

## 4. Önerilen İleri Araç Yığını

- **Literatür & Kanıt:** `PubMed`, `Cochrane Library`, `GRADEpro`, `Zotero`
- **Veri & Biyoistatistik:** `R (epiR, survival)`, `Jamovi`, `SPSS`, `REDCap`
- **Klinik Referans & Eğitim:** `WHO ICD-11`, `UpToDate`, `Anki`, `3D Organon/BioDigital`

---

## 🧪 Çözümlü Hesap Laboratuvarı: Risk Tarama Aracının Tanısal Değeri

> ⚠️ Bu bölüm hesaplama becerisi kazandırmak için hazırlanmış eğitsel bir örnektir. Klinik uygulamada hekim istemi, kurum protokolü, güncel ilaç prospektüsü ve çift kontrol kuralı esastır.

**Olay:** Bir serviste kullanılacak risk tarama aracının duyarlılığı %90, özgüllüğü %80 olarak bildirilmiştir. Hedef durumun servisteki yaygınlığı %10'dur. Aracın “riskli” dediği hastaların gerçekten riskli olma olasılığını (pozitif öngörü değeri) ve “risksiz” dediklerinin gerçekten risksiz olma olasılığını (negatif öngörü değeri) hesaplayın.

```python
# UAOS-ornek: tarama-testi
duyarlilik, ozgulluk, yayginlik = 0.90, 0.80, 0.10
gercek_pozitif = duyarlilik * yayginlik
yanlis_pozitif = (1 - ozgulluk) * (1 - yayginlik)
gercek_negatif = ozgulluk * (1 - yayginlik)
yanlis_negatif = (1 - duyarlilik) * yayginlik
ppd = gercek_pozitif / (gercek_pozitif + yanlis_pozitif)
npd = gercek_negatif / (gercek_negatif + yanlis_negatif)
print(f"PÖD: %{ppd * 100:.1f} | NÖD: %{npd * 100:.1f} | 1000 hastada yanlış alarm: {yanlis_pozitif * 1000:.0f}")
```

**Beklenen çıktı:** `PÖD: %33.3 | NÖD: %98.6 | 1000 hastada yanlış alarm: 180`

### Sık yapılan hatalar

- Duyarlılığı öngörü değeri sanmak: duyarlılık testin özelliğidir; öngörü değeri yaygınlığa bağlıdır ve düşük yaygınlıkta pozitif sonuçların çoğu yanlış alarmdır.
- Başka bir hasta grubunda bulunan değerleri doğrudan aktarmak: geçerlik çalışmasının yapıldığı örneklem ile kendi servisiniz farklı olabilir.
- Yanlış alarmların iş yükünü hesaba katmamak: gereksiz girişimler hem hastayı hem ekibi yorar; eşik seçimi bu dengeyi gözetir.

### Uygulama görevi

Yaygınlığı %2, %10 ve %30 alarak öngörü değerlerini tabloya dökün. Projenizde seçtiğiniz tarama aracının geçerlik çalışmasını bulun ve bildirilen duyarlılık ile özgüllüğün hangi örneklemde elde edildiğini not edin.

### Bu bölümün kaynakları

- Polit, D. F. & Beck, C. T., *Nursing Research: Generating and Assessing Evidence for Nursing Practice*.
- Altman, D. G. & Bland, J. M. (1994), “Diagnostic tests 2: predictive values”, *BMJ*, 309, 102.
