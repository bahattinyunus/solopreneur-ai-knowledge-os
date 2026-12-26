[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏆 Kimya: Endüstriyel Standartlar ve Sertifikasyon Rehberi
### *Kimya · Kademe 06 Ders ve Uygulama Modülü*

> *“Analitik kimyada belirsizliği raporlanmamış bir konsantrasyon değeri, ölçeği olmayan bir haritaya benzer.” — **IUPAC / Eurachem Metroloji İlkesi***

Bu modül, **Kimya** akademik birikimini analitik ve kalite kontrol laboratuvarları, ilaç/polimer/petrokimya sanayisi, çevresel analizler ve kimyasal mevzuat yönetimi alanlarında geçerli küresel standartlara (IUPAC, ISO/IEC 17025, OECD GLP, ICH Q2(R2), REACH/KKDİK, GHS) ve mesleki sertifikasyonlara dönüştürmek için hazırlanmıştır.

---

## 1. Küresel Standartlar ve Sertifikasyon Matrisi

| Kategori | Standart / Sertifikasyon | Kurum | Kapsam ve Endüstriyel Değer |
| :--- | :--- | :--- | :--- |
| **Kimyasal Adlandırma ve Veri** | **IUPAC Blue/Red/Purple Books / InChI / Gold Book** | IUPAC | Standart adlandırma, terminoloji ve makinece okunabilir moleküler tanımlayıcılar. |
| **Laboratuvar Akreditasyonu** | **ISO/IEC 17025:2017 & Eurachem / CITAC** | ISO / IEC / Eurachem | HPLC, GC-MS, ICP-MS, titrimetri analizlerinde metrolojik izlenebilirlik ve belirsizlik. |
| **İyi Laboratuvar / Üretim** | **OECD GLP / EU GMP (EudraLex Vol. 4)** | OECD / EMA | İlaç ve kimyasal güvenlik testlerinde ALCOA+ veri bütünlüğü ve QC/QA sistemleri. |
| **Analitik Yöntem Validasyonu** | **ICH Q2(R2) & Q14 / USP <1225>** | ICH / USP | Doğruluk, kesinlik, doğrusallık, seçicilik, LOD/LOQ ve sağlamlık doğrulaması. |
| **Kimyasal Mevzuat ve Güvenlik** | **REACH / KKDİK / GHS (CLP) / OSHA 1910.1450** | ECHA / ÇŞİDB / BM | Güvenlik Bilgi Formu (SDS/GBF), Kimyasal Değerlendirme Uzmanlığı (KDU). |
| **Mesleki Sertifikasyon** | **CChem / EurChem / KDU (Kimyasal Değerlendirme Uzmanı)** | RSC / EuChemS / ÇŞİDB | Profesyonel kimyager ve yasal kimyasal kayıt/güvenlik uzmanlığı. |

---

## 2. Alan-Özgü Teknik Standartların Derinlemesine İncelenmesi

### 2.1 ICH Q2(R2) ve IUPAC Analitik Validasyon Parametreleri
Bir kromatografik veya spektroskopik yöntemin rutin QC (kalite kontrol) analizinde kullanılabilmesi için aşağıdaki performans karakteristikleri nicel olarak doğrulanır:
- **Seçicilik / Özgünlük (Specificity):** Analit pikinin matriks bileşenlerinden, safsızlıklardan ve bozunma ürünlerinden tam ayrılması ($R_s \ge 1.5$ veya pik saflığı kontrolü).
- **Doğrusallık ve Çalışma Aralığı (Linearity & Range):** Tipik olarak en az 5 konsantrasyon düzeyi; korelasyon ($R^2 \ge 0.999$) tek başına yeterli olmayıp artık (residual) grafiğinin rastgele dağılımı test edilir.
- **Doğruluk (Accuracy / Recovery):** Düşük, orta ve yüksek konsantrasyonlarda en az 3 tekrarlı geri kazanım testi (etken madde tayini için genelde %98.0–102.0; eser safsızlık için %80–120).
- **Kesinlik (Precision):** Tekrarlanabilirlik (aynı gün/analist) ve ara kesinlik (farklı gün/analist/cihaz); yüzde bağıl standart sapma (%RSD) ile raporlanır.
- **LOD ve LOQ (ICH Q2(R2) sinyal/kalibrasyon yaklaşımı):** Kalibrasyon eğrisi eğimi $S$ ve yanıt standart sapması $\sigma$ üzerinden:

$$\text{LOD} = \frac{3.3\,\sigma}{S}, \qquad \text{LOQ} = \frac{10\,\sigma}{S}$$

### 2.2 Metrolojik İzlenebilirlik ve Ölçüm Belirsizliği (GUM / Eurachem)
ISO/IEC 17025'te her nicel ölçüm sonucu, NIST/BAM gibi birincil referanslara bağlanan **Sertifikalı Referans Malzeme (CRM)** ile kalibre edilmeli ve genişletilmiş belirsizliğiyle ($U = k \cdot u_c$, genelde $k = 2$, $\sim \%95$ güven) raporlanmalıdır.

### 2.3 KKDİK / REACH ve Yeşil Kimya İlkeleri
Kimyasalların Kaydı, Değerlendirilmesi, İzni ve Kısıtlanması (KKDİK) kapsamında yıllık 1 ton üzeri imal/ithal edilen maddelerin fizikokimyasal, toksikolojik ve ekotoksikolojik dosyaları **Kimyasal Değerlendirme Uzmanı (KDU)** tarafından hazırlanır. Ar-Ge süreçlerinde ise Anastas ve Warner'ın 12 Yeşil Kimya ilkesi (ör. atom ekonomisi ve E-faktörü minimizasyonu) endüstriyel standart olarak benimsenir.

---

## 3. Örnek Sertifikasyon ve Sınav Hazırlık Planı

1. **Analitik Kimya ve Validasyon (%30):** Kromatografi (HPLC/GC), spektroskopi (UV-Vis, FTIR, AAS/ICP), ICH Q2(R2) ve ölçüm belirsizliği.
2. **IUPAC, Fizikokimya ve Sentez (%20):** Adlandırma, InChI/SMILES, termodinamik/kinetik kararlılık ve raf ömrü (ICH Q1A).
3. **Kalite Sistemleri ve Veri Bütünlüğü (%25):** ISO/IEC 17025, OECD GLP, GMP, ALCOA+ ve OOS (Out-of-Specification) soruşturması.
4. **Kimyasal Güvenlik ve Mevzuat (%25):** GHS/CLP etiketleme, SDS 16 bölümü, KKDİK/REACH ve atık yönetimi.

---

## 4. Çözümlü Uygulama ve Denetim (Audit) Vakası

**Senaryo:** Bir farmasötik QC laboratuvarında **HPLC-UV** ile parasetamol tablet analizi için yöntem validasyonu denetlenmektedir. Denetçi iki bulgu incelemiştir:
1. Kalibrasyon eğrisi ($10\text{--}100\,\mu\text{g/mL}$, $y = 42500\,x + 310$) için $y$-eksen kesimindeki yanıt standart sapması $\sigma = 6800\,\text{mAU}\cdot\text{s}$ olarak bulunmuştur. Analist **LOD** ve **LOQ** değerlerini cihaz gürültüsüne bakarak keyfî biçimde $0.1\,\mu\text{g/mL}$ ve $0.3\,\mu\text{g/mL}$ yazmıştır.
2. Bir üretim serisi analizinde tablet etken madde geri kazanımı **%92.4** (spesifikasyon: %95.0–105.0) çıkmıştır. Analist, eski bir test enjeksiyonunu denetim izinde (audit trail) gerekçe göstermeden silip yerine yeni enjeksiyon yaparak %97.8 raporlamıştır.

**Çözüm ve Düzeltici/Önleyici Faaliyet (CAPA):**
1. **LOD ve LOQ Doğrulaması:** ICH Q2(R2) formülü uygulandığında:

$$\text{LOD} = \frac{3.3 \times 6800}{42500} \approx 0.528\,\mu\text{g/mL}$$

$$\text{LOQ} = \frac{10 \times 6800}{42500} \approx 1.600\,\mu\text{g/mL}$$

Analistin beyan ettiği değerler istatistiksel olarak savunulamaz; ayrıca hesaplanan LOQ düzeyinde ($1.60\,\mu\text{g/mL}$) 6 tekrarlı deneysel enjeksiyon ile kesinlik ($\text{RSD} \le \%5\text{--}10$) ve doğruluk kanıtlanmalıdır.
2. **ALCOA+ Veri Bütünlüğü İhlali (Kritik Bulgu):** Kötü veya spesifikasyon dışı (OOS) bir sonucu silip "test enjeksiyonu" diye yeniden analiz yapmak (*testing into compliance*) GMP/GLP ve 21 CFR Part 11'in en ağır ihlalidir. Tüm ham elektronik kromatogramlar kilitli/silinemez rol tabanlı sistemde korunur; %92.4 sonucu için resmî **Faz I Laboratuvar OOS Soruşturması** ve gerekiyorsa **Faz II Üretim Soruşturması** açılır, kök neden kanıtlanmadıkça eski sonuç geçersiz kılınamaz ve seri serbest bırakılamaz.

---

## 5. Profesyonel Portfolyo Kontrol Listesi

- [ ] **ICH Q2(R2) Validasyon Protokolü ve Raporu:** Doğrusallık, artık grafiği, LOD/LOQ, geri kazanım ve %RSD hesabı.
- [ ] **Ölçüm Belirsizliği Bütçesi (Eurachem/GUM):** Ishikawa balık kılçığı diyagramı ve birleşik belirsizlik Excel/Python dosyası.
- [ ] **GHS / SDS Örnek Dosyası:** 16 bölümlü Güvenlik Bilgi Formu ve H/P zararlılık ifadeleri kontrolü.
- [ ] **IUPAC ve Spektral Doğrulama Dosyası:** NMR/FTIR/MS pik yorumlu karakterizasyon raporu.

---

## 6. Kimya Kariyer Merdiveni

| Seviye | Unvan Örnekleri | Temel Sorumluluk ve Etki Alanı |
| :--- | :--- | :--- |
| **Giriş (L3–L4)** | QC Analisti / Ar-Ge Kimyageri | Rutin HPLC/GC/titrasyon analizleri, numune hazırlama, kayıt disiplini. |
| **Kıdemli (L5)** | Senior Analytical Chemist / KDU | Metot geliştirme ve validasyon, OOS soruşturması, SDS/KKDİK dosyaları. |
| **Kurmay (L6)** | QA/QC Müdürü / Teknik Yönetici (17025) | Akreditasyon ve otorite denetimleri (FDA/EMA/TÜRKAK), laboratuvar bütçesi. |
| **Üst Düzey (L7+)** | Baş Kimyager / Ar-Ge Direktörü / Profesör | Yeşil proses tasarımı, katalizör/polimer platform liderliği. |

---

## 7. Öz-Değerlendirme ve Sertifikasyon Sınav Soruları

1. Kalibrasyon eğrisinde $R^2 = 0.9995$ elde edilmesine rağmen neden artık (residual) grafiğinin incelenmesi ICH Q2(R2) kapsamında zorunludur?
2. Veri bütünlüğünde **ALCOA+** ilkelerini (*Attributable, Legible, Contemporaneous, Original, Accurate* + *Complete, Consistent, Enduring, Available*) bir HPLC laboratuvarındaki denetim izi (audit trail) örneğiyle açıklayınız.
3. ISO/IEC 17025'e göre bir laboratuvarın yalnızca kendi iç tekrarlanabilirliğini sağlaması neden *doğruluk* (trueness) için yeterli değildir? Yeterlilik testlerinin (PT) ve CRM kullanımının rolünü açıklayınız.
4. GHS/CLP kapsamında **tehlike (hazard)** ile **risk (risk)** kavramları arasındaki farkı bir organik çözücünün SDS belgesi üzerinden açıklayınız.
5. Yeşil kimyada **E-faktörü** ($\text{kg atık}/\text{kg ürün}$) ile **atom ekonomisi** arasındaki farkı belirterek ince kimyasallar/ilaç sanayisinde E-faktörünün neden genellikle petrokimyadan çok daha yüksek olduğunu tartışınız.

---

## 8. Kaynakça

- ISO/IEC (2017). *ISO/IEC 17025:2017 — General requirements for the competence of testing and calibration laboratories*.
- ICH (2023). *Q2(R2) Validation of Analytical Procedures*. International Council for Harmonisation.
- Ellison, S. L. R., & Williams, A. (Eds.). (2012). *Eurachem/CITAC Guide: Quantifying Uncertainty in Analytical Measurement* (3rd ed.).
- IUPAC (2014). *Compendium of Chemical Terminology (Gold Book)* & *Nomenclature of Organic Chemistry (Blue Book)*.
- OECD (2018). *OECD Principles on GLP — Advisory Document on Data Integrity*.
- Anastas, P. T., & Warner, J. C. (1998). *Green Chemistry: Theory and Practice*. Oxford University Press.
