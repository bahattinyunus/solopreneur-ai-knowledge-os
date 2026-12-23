[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Power semiconductor device** | Power semiconductor device | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 27.454 |
| 2 | **Silisyum karbür** | Silicon carbide | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 71.628 |
| 3 | **IGBT** | Insulated-gate bipolar transistor | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 19.781 |
| 4 | **Gallium nitride** | Gallium nitride | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 35.338 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği"])
    B --> K1["Power semiconductor device"]
    K1 -.-> K1_1("Semiconductor device")
    K1 -.-> K1_2("Switch")
    B --> K2["Silisyum karbür"]
    K2 -.-> K2_1("Silisyum")
    K2 -.-> K2_2("Kok kömürü")
    B --> K3["IGBT"]
    K3 -.-> K3_1("Elektronik")
    K3 -.-> K3_2("MOSFET")
    B --> K4["Gallium nitride"]
    K4 -.-> K4_1("Gallium")
    K4 -.-> K4_2("Nitride")
```

---

## 1. Power semiconductor device

![Power semiconductor device](../../assets/lessons/power_semiconductor_device.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A power semiconductor device is a semiconductor device used as a switch or rectifier in power electronics (for example in a switched-mode power supply). Such a device is also called a power device or, when used in an integrated circuit, a power IC.

A power semiconductor device is usually used in "commutation mode" (i.e., it is either on or off), and therefore has a design optimized for such usage; it should usually not be used in linear operation. Linear power circuits are widespread as voltage regulators, audio amplifiers, and radio frequency amplifiers.

Power semiconductors are found in systems delivering as little as a few tens of milliwatts for a headphone amplifier, up to around a gigawatt in a high-voltage direct current transmission line.

### 🔎 History

The first electronic device used in power circuits was the electrolytic rectifier – an early version was described by a French experimenter, A. Nodon, in 1904. These were briefly popular with early radio experimenters as they could be improvised from aluminum sheets, and household chemicals. They had low withstand voltages and limited efficiency.

The first solid-state power semiconductor devices were copper oxide rectifiers, used in early battery chargers and power supplies for radio equipment, announced in 1927 by L.O. Grundahl and P. H. Geiger.

The first germanium power semiconductor device appeared in 1952 with the introduction of the power diode by R.N. Hall. It had a reverse voltage blocking capability of 200 V and a current rating of 35 A.

### 🔎 Common devices

Some common power devices are the power MOSFET, power diode, thyristor, and IGBT. The power diode and power MOSFET operate on similar principles to their low-power counterparts, but are able to carry a larger amount of current and are typically able to withstand a larger reverse-bias voltage in the off-state.

Structural changes are often made in a power device in order to accommodate the higher current density, higher power dissipation, and/or higher reverse breakdown voltage. The vast majority of the discrete (i.e., non-integrated) power devices are built using a vertical structure, whereas small-signal devices employ a lateral structure. With the vertical structure, the current rating of the device is proportional to its area, and the voltage blocking capability is achieved in the height of the die.

**Maddenin ana başlıkları:** History · Common devices · Solid-state devices · Classifications · Parameters · Research and development · Notes and references

**Komşu kavramlar:**

- [Semiconductor device](https://en.wikipedia.org/wiki/Semiconductor_device) — A semiconductor device is an electronic component that relies on the electronic properties of a semiconductor material (e.g., silicon, germanium, gallium arsenide, and organic semiconductors) for its function.
- [Switch](https://en.wikipedia.org/wiki/Switch) — In electrical engineering, a switch is an electrical component that can disconnect or connect the conducting path in an electrical circuit, interrupting the electric current or diverting it from one conductor to another.
- [Rectifier](https://en.wikipedia.org/wiki/Rectifier) — A rectifier is an electrical device that converts alternating current (AC), which periodically reverses direction, to direct current (DC), which flows in only one direction.
- [Power electronics](https://en.wikipedia.org/wiki/Power_electronics) — Power electronics is the application of electronics and circuit theory to the control, conversion and conditioning of electric power.
- [Switched-mode power supply](https://en.wikipedia.org/wiki/Switched-mode_power_supply) — A switched-mode power supply (SMPS), also called switching-mode power supply, switch-mode power supply, switched power supply, or simply switcher, is an electronic power supply that incorporates a switching regulator…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Power_semiconductor_device) · CC BY-SA 4.0 — Görsel: Raimond Spekking · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dell_PowerEdge_2800_-_system_board_-_Lattice_ispMACH_LC4128V-8712.jpg)*

---

## 2. Silisyum karbür

![Silisyum karbür](../../assets/lessons/silicon_carbide.webp)

Silisyum karbür, silisyum dioksitin (SiO2) kok kömürü (grafit) ile elektrikli fırında indirgenmesi sonucunda gerçekleşen, saf olarak silisyum eldesi sırasında gerekenden daha fazla karbon kullanılması durumunda oluşan bileşiktir (SiC). Genellikle aşınmayı önleyici olarak kullanılır. Mucidi Edward Goodrich Acheson'dır.

**Komşu kavramlar:**

- [Silisyum](https://tr.wikipedia.org/wiki/Silisyum) — Silisyum, yeryüzünde en çok bulunan elementlerden biridir.
- [Kok kömürü](https://tr.wikipedia.org/wiki/Kok_k%C3%B6m%C3%BCr%C3%BC) — Kok kömürü, bazı yağlı taşkömürlerinin havasız ortamda tüm uçucu bileşenleri uzaklaştırılana kadar ısıtılmasından sonra kalan katı artıktır.
- [Karbon](https://tr.wikipedia.org/wiki/Karbon) — Karbon, doğada yaygın bulunan ametal kimyasal elementtir.
- [Edward Goodrich Acheson](https://tr.wikipedia.org/wiki/Edward_Goodrich_Acheson) — Edward Goodrich Acheson (9 Mart 1856 – 6 Haziran 1931), Amerikalı kimyacı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Silisyum_karb%C3%BCr) · CC BY-SA 4.0 — Görsel: David Monniaux · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SiC_p1390066.jpg)*

---

## 3. IGBT

![IGBT](../../assets/lessons/insulated_gate_bipolar_transistor.webp)

IGBT(Açılımı: insulated-gate bipolar transistor), elektronik devre elemanını sürerken mosfet gibi, (voltaj kontrollü) iş yaparken bipolar transistör (yüksek akım) gibi davranır.

Bir devre yardımıyla açıp kapatabileceğiniz bir diyot gibi, gate ucu ile kontrol edebileceğiniz triak gibi ya da yine gate ile kontrol edebileceğiniz bir mosfet transistor gibi kullanabilirsiniz.

**Komşu kavramlar:**

- [Elektronik](https://tr.wikipedia.org/wiki/Elektronik) — Elektronik, elektronları ve diğer elektrik yüklü parçacıkları yönlendiren cihazları tasarlamak, oluşturmak ve çalıştırmak için fizik prensiplerini inceleyen ve uygulayan bir bilim ve mühendislik disiplinidir.
- [MOSFET](https://tr.wikipedia.org/wiki/MOSFET) — Metal oksit yarı iletken alan etkili transistör (MOSFET, MOS-FET ya da MOS FET), kapısı kanaldan ince bir yalıtkanla ayrılmış alan etkili transistör türüdür.
- [Mosfet](https://tr.wikipedia.org/wiki/Mosfet) — Metal oksit yarı iletken alan etkili transistör (MOSFET, MOS-FET ya da MOS FET), kapısı kanaldan ince bir yalıtkanla ayrılmış alan etkili transistör türüdür.
- [Transistör](https://tr.wikipedia.org/wiki/Transist%C3%B6r) — Transistör veya geçirgeç girişine uygulanan sinyali yükselterek gerilim ve akım kazancı sağlayan, gerektiğinde anahtarlama elemanı olarak kullanılan yarı iletken bir elektronik devre elemanıdır.
- [Diyot](https://tr.wikipedia.org/wiki/Diyot) — Diyot, yalnızca bir yönde akım geçiren devre elemanıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/IGBT) · CC BY-SA 4.0 — Görsel: User:ArséniureDeGallium (2005) · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IGBT_3300V_1200A_Mitsubishi.jpg)*

---

## 4. Gallium nitride

![Gallium nitride](../../assets/lessons/gallium_nitride.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Gallium nitride (GaN) is a binary III/V direct bandgap semiconductor commonly used in blue light-emitting diodes since the 1990s. The compound is a very hard material that has a Wurtzite crystal structure. Its wide band gap of 3.4 eV affords it special properties for applications in optoelectronics, high-power and high-frequency devices. For example, GaN is the substrate that makes violet (405 nm) laser diodes possible, without requiring nonlinear optical frequency doubling.

Its sensitivity to ionizing radiation is low (like other group III nitrides), making it a suitable material for solar cell arrays for satellites. Military and space applications could also benefit as devices have shown stability in high-radiation environments.

Because GaN transistors can operate at much higher temperatures and work at much higher voltages than gallium arsenide (GaAs) transistors, they make ideal power amplifiers at microwave frequencies. In addition, GaN offers promising characteristics for THz devices. Due to high power density and voltage breakdown limits GaN is also emerging as a promising candidate for 5G cellular base station applications. Since the early 2020s, GaN power transistors have come into increasing use in power supplies in electronic equipment, converting AC mains electricity to low-voltage DC, as well as higher-voltage applications such as electric vehicle traction inverters due to their small size, fast switching speed and high efficiency.

### 🔎 Physical properties

GaN is a very hard (Knoop hardness 14.21 GPa), mechanically stable wide-bandgap semiconductor material with high heat capacity and thermal conductivity. In its pure form it resists cracking and can be deposited in thin film on sapphire or silicon carbide, despite the mismatch in their lattice constants. GaN can be doped with silicon (Si) or with oxygen to n-type and with magnesium (Mg) to p-type. However, the Si and Mg atoms change the way the GaN crystals grow, introducing tensile stresses and making them brittle. Gallium nitride compounds also tend to have a high dislocation density, on the order of 108 to 1010 defects per square centimeter.

The U.S. Army Research Laboratory (ARL) provided the first measurement of the high field electron velocity in GaN in 1999.

### 🔎 Developments

One of the earliest syntheses of gallium nitride was at the George Herbert Jones Laboratory in 1932. Another early synthesis of gallium nitride was by Robert Juza and Harry Hahn in 1938.

GaN with a high crystalline quality can be obtained by depositing a buffer layer at low temperatures. Such high-quality GaN led to the discovery of p-type GaN, p–n junction blue/UV-LEDs and room-temperature stimulated emission (essential for laser action). This has led to the commercialization of high-performance blue LEDs and long-lifetime violet laser diodes, and to the development of nitride-based devices such as UV detectors and high-speed field-effect transistors.

High-brightness GaN light-emitting diodes (LEDs) completed the range of primary colors, and made possible applications such as daylight-visible full-color LED displays, white LEDs and blue laser devices.

**Maddenin ana başlıkları:** Physical properties · Developments · Applications · Synthesis · Safety

**Komşu kavramlar:**

- [Gallium](https://en.wikipedia.org/wiki/Gallium) — Gallium is a chemical element; it has symbol Ga and atomic number 31. Discovered by the French chemist Paul-Émile Lecoq de Boisbaudran in Paris, France, 1875,
- [Nitride](https://en.wikipedia.org/wiki/Nitride) — In chemistry, a nitride is a chemical compound of nitrogen.
- [Direct bandgap](https://en.wikipedia.org/wiki/Direct_bandgap) — In semiconductors, the band gap of a semiconductor can be of two basic types, a direct band gap or an indirect band gap.
- [Semiconductor](https://en.wikipedia.org/wiki/Semiconductor) — A semiconductor is a material with electrical conductivity between that of a conductor and an insulator.
- [Light-emitting diode](https://en.wikipedia.org/wiki/Light-emitting_diode) — A light-emitting diode (LED) is an electronic component that uses a semiconductor to emit light when current flows through it. LEDs are transducers of electricity into light.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Gallium_nitride) · CC BY-SA 4.0 — Görsel: https://commons.wikimedia.org/wiki/User:SolidState · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GaN_Wurtzite_polyhedra.png)*

---

## 📝 Çalışma Soruları

1. **Power semiconductor device** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Power semiconductor device** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Power semiconductor device** ile **Semiconductor device** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Silisyum karbür** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Silisyum karbür** ile **Silisyum** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **IGBT** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **IGBT** ile **Elektronik** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Gallium nitride** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Gallium nitride** maddesinin «Physical properties» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
10. **Gallium nitride** ile **Gallium** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
11. **Power semiconductor device**, **Silisyum karbür**, **IGBT**, **Gallium nitride** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Yüksek Güçlü Yarıiletken Bilimi ve Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
