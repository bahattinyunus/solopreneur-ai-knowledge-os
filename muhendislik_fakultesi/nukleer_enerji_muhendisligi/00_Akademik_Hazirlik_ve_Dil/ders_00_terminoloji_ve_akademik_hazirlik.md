[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ☢️ Nükleer Enerji Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü
### *Nükleer Enerji Mühendisliği · Kademe 00 Ders ve Uygulama Modülü*

> *“Doğadaki hiçbir şeyden korkulmaz; yalnızca anlaşılması gerekir.” — **Marie Curie***

Bu modül, **Nükleer Enerji Mühendisliği** (Nükleer Enerji, Reaktör Fiziği ve Radyasyon Güvenliği) müfredatına giriş yapan öğrencinin temel TR/EN terminolojiye hakim olması, alan notasyonlarını doğru kullanması, birincil kaynakları eleştirel okuyabilmesi ve tekrarlanabilir bir çalışma ortamı kurması için hazırlanmıştır.

---

## 1. Çekirdek TR / EN Terminoloji Sözlüğü

| Türkçe Terim | İngilizce Karşılık | Teknik ve Kavramsal Tanım |
| :--- | :--- | :--- |
| **Empedans** | Impedance | Alternatif akım devrelerinde direnç ile reaktansın karmaşık bileşkesi ($Z = R + jX$). |
| **Fourier Dönüşümü** | Fourier Transform | Zaman domeni sinyalini frekans bileşenlerine ayıran doğrusal integral dönüşümü. |
| **Geri Besleme** | Feedback | Çıkış büyüklüğünün kararlılık ve doğruluk amacıyla girişe oranlanması mekanizması. |
| **Harmonik Distorsiyon** | THD | Doğrusal olmayan yüklerin temel frekans katlarında oluşturduğu bozulma oranı. |
| **Güç Faktörü** | Power Factor | Aktif gücün görünür güce oranı ($\cos \varphi$); şebeke verimlilik ölçütü. |
| **Modülasyon** | Modulation | Taşıyıcı sinyalin genlik, frekans veya fazının bilgi sinyaline göre değiştirilmesi. |
| **Örnekleme Teoremi** | Nyquist–Shannon | Sinyalin kayıpsız geri kazanımı için $f_s \ge 2 f_{\max}$ şartı. |
| **Gürültü Figürü** | Noise Figure | Yükselteç veya alıcı katının SNR değerinde yarattığı bozulma ölçüsü (dB). |
| **Yarıiletken Eklem** | PN Junction | Diyot, BJT ve MOSFET anahtarlama davranışının fiziksel temeli. |
| **S-Parametreleri** | Scattering Parameters | Yüksek frekanslı RF devrelerde yansıma ve iletim katsayıları matrisi. |
| **PLC / SCADA** | Control & Automation | Endüstriyel tesislerde gerçek zamanlı izleme, mantık denetim ve veri toplama. |
| **EMC / EMI** | Electromagnetic Compatibility | Cihazların çevresine bozucu yayım yapmadan ve etkilenmeden çalışma yeteneği. |

<!-- uaos:gorsel -->
![Nükleer reaktör](../../../assets/lessons/nuclear_reactor.webp)

> **🔎 Kavram Odağı · Nükleer reaktör** — Nükleer reaktör, zincirleme çekirdek tepkimesinin başlatılıp sürekli ve denetimli bir biçimde sürdürüldüğü aygıtlardır. Nükleer reaktörler bazen nükleer enerjiyi başka bir tür enerjiye (genelde elektrik enerjisine) çeviren santraller olarak kullanılırlar. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/N%C3%BCkleer_reakt%C3%B6r)
>
> *Görsel: Unknown authorUnknown author or not provided · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Time,_3-22_p.m,_December_2,_1942._Place,_Racquets_Court_under_West_Stands_of_Stagg_Field,_University_of_Chicago...._-_NARA_-_542144.tif)*
<!-- /uaos:gorsel -->

---

## 2. Notasyonel, Biçimsel ve Kaynakça Konvansiyonları

- **Fazör Notasyonu:** Sinüzoidal kararlı durum analizinde büyüklükler RMS fazör ve $j = \sqrt{-1}$ notasyonuyla yazılır.
- **SI ve Desibel Birimleri:** Güç oranları $10\log_{10}$, gerilim/akım oranları $20\log_{10}$ (dB, dBm, dBW) ile ifade edilir.
- **Şema Standartları:** Devre çizimleri IEC 60617 veya IEEE Std 315 sembol standartlarına uyar.
- **Koruma ve Güvenlik:** Alçak/orta gerilim tasarımlarında IEC 60364 ve topraklama kuralları zorunludur.

---

## 3. Teknik ve Akademik Okuma Stratejisi (Üç Geçişli Yöntem)

1. **Birinci Geçiş (5–10 dk — Kuşbakışı):** Başlık, özet, giriş, bölüm başlıkları ve sonuç taranarak *Nükleer Enerji Mühendisliği* bağlamındaki ana problem, yöntem ve katkı belirlenir.
2. **İkinci Geçiş (30–60 dk — Yapısal Kavrama):** Şekiller, tablolar, diyagramlar ve temel bulgular dikkatle incelenir; ana argümanların ispat veya veri zinciri kenar notlarıyla özetlenir.
3. **Üçüncü Geçiş (2–4 saat — Eleştirel Yeniden İnşa):** Varsayımlar, sınırlılıklar ve örneklem/sınır koşulları sorgulanır; bulgu küçük bir özet, hesap veya vaka üzerinde yeniden test edilir.

---

## 4. Kademe 00 Önkoşul ve Ortam Hazırlık Kontrol Listesi

- [ ] **Diferansiyel Denklemler ve Karmaşık Sayılar:** Laplace/Fourier analizi ve fazör cebirine tam hakimiyet.
- [ ] **Temel Laboratuvar Güvenliği:** Multimetre, osiloskop, güç kaynağı kullanımı ve yüksek gerilim kuralları.
- [ ] **Devre Simülasyonu:** SPICE ortamında DC, AC frekans taraması ve geçici rejim analizi.
- [ ] **Gömülü Programlama:** C dili ve temel bit düzeyi yazmaç (register) manipülasyonu.

---

## 5. Kademe 00 Başlangıç Araç Seti

- **Devre & PCB EDA:** `KiCad`, `LTspice`, `ngspice`, `Altium Designer`, `EasyEDA`
- **Simülasyon & Kontrol:** `MATLAB/Simulink`, `GNU Octave`, `Python (scipy.signal, control)`
- **Gömülü & RF:** `STM32Cube`, `Yosys/Verilator`, `GNU Radio`, `OpenEMS`, `Sigrok`
