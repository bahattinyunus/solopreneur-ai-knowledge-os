[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Kuantum Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kuantum hesaplama** | Quantum computing | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Kübit** | Qubit | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 69.528 |
| 3 | **Bloch sphere** | Bloch sphere | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 999 |
| 4 | **Dilution refrigerator** | Dilution refrigerator | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 2.161 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Kuantum Mühendisliği"])
    B --> K1["Kuantum hesaplama"]
    K1 -.-> K1_1("Bilgisayar")
    K1 -.-> K1_2("Kuantum dolanıklığı")
    B --> K2["Kübit"]
    K2 -.-> K2_1("Kuantum")
    K2 -.-> K2_2("Elektron")
    B --> K3["Bloch sphere"]
    K3 -.-> K3_1("Quantum mechanics")
    K3 -.-> K3_2("Pure state")
    B --> K4["Dilution refrigerator"]
    K4 -.-> K4_1("Heat of mixing")
    K4 -.-> K4_2("Helium-3")
```

---

## 1. Kuantum hesaplama

![Kuantum hesaplama](../../assets/lessons/quantum_computing.webp)

Kuantum bilgisayarı, süperpozisyon ve kuantum dolanıklığı durumlarını kullanan (gerçek ya da teorik) bir bilgisayardır. Kuantum bilgisayarları, kuantum sistemlerinden örnekleme yapan sistemler olarak da görülebilir. Bu sistemler, çok sayıda olasılık üzerinde aynı anda işlem yapacak şekilde evrimleşir; ancak yine de sıkı hesaplama kısıtlamalarına tabidir. Buna karşılık, sıradan ("klasik") bilgisayarlar deterministik kurallara göre çalışır. (Bir klasik bilgisayar, ilke olarak zaman maliyetinin yalnızca basit bir kat artışıyla klasik bir mekanik aygıt tarafından taklit edilebilir. Öte yandan, genel kanıya göre bir kuantum bilgisayarının klasik olarak simüle edilmesi üstel derecede daha fazla zaman ve enerji gerektirir.) Yaygın görüşe göre, bir kuantum bilgisayarı bazı hesaplamaları herhangi bir klasik bilgisayardan üstel derecede daha hızlı gerçekleştirebilir. Örneğin, büyük ölçekli bir kuantum bilgisayarı yaygın olarak kullanılan bazı açık anahtarlı kriptografi şemalarını kırabilir ve fizikçilerin fiziksel simülasyonlar yapmasına yardımcı olabilir. Ancak günümüzde kuantum hesaplamanın donanım uygulamaları büyük ölçüde deneysel aşamadadır ve yalnızca belirli, özel görevler için uygundur.

Kuantum hesaplamada bilginin temel birimi olan qubit (ya da "kuantum bit"), sıradan yani "klasik" hesaplamadaki bit ile aynı işlevi görür. Ancak bir klasik bit yalnızca iki durumdan birinde (ikili/binary) bulunabilirken, bir qubit kuantum süperpozisyonu olarak bilinen iki durumun doğrusal birleşimi hâlinde var olabilir. Bir qubit'in ölçüm sonucu, olasılıksal bir kurala göre bu iki durumdan biri olur.

**Komşu kavramlar:**

- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Kuantum dolanıklığı](https://tr.wikipedia.org/wiki/Kuantum_dolan%C4%B1kl%C4%B1%C4%9F%C4%B1) — Kuantum dolanıklığı, bir parçacık grubu oluşturulduğunda, etkileşime girdiğinde veya uzamsal yakınlığı paylaştığında, grubun her bir parçacığının kuantum durumunun, parçacıkların büyük bir mesafe ile ayrıldığı durumlar…
- [Doğrusal birleşim](https://tr.wikipedia.org/wiki/Do%C4%9Frusal_birle%C5%9Fim) — Doğrusal birleşim, doğrusal bileşim ya da lineer kombinasyon, matematikte bir kümenin her elemanının birer sabitle çarpılarak sonuca eklendiği ifadedir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kuantum_hesaplama) · CC BY-SA 4.0 — Görsel: Dev Jadiya · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:IBM_Quantum_Computer_Demo_at_ITUWTSA_2024,_Delhi_2.jpg)*

---

## 2. Kübit

![Kübit](../../assets/lessons/qubit.webp)

Kübit (kuantum biti), kuantum hesaplamada kuantum bilgisinin temel birimidir. Klasik bilgisayarlardaki ikili bitin (0 veya 1), kuantum bilgisayarlarındaki karşılığıdır. Bir kübit, iki durumlu (veya iki seviyeli) bir kuantum mekanik sistemdir ve kuantum mekaniğinin özelliklerini gösteren en basit kuantum sistemlerinden biridir. Örnekler arasında, iki seviye olarak yukarı spin ve aşağı spin alınabilecek elektronun spini veya iki spin durumunun yatay ve dikey doğrusal polarizasyon olarak da ölçülebildiği tek bir fotonun polarizasyon durumu kabul edilebilir. Klasik bir sistemde bir bit ya 1 ya da 0 durumunda olmalıdır. Ancak kuantum mekaniği, bir kübitin aynı anda birden fazla durumun tutarlı bir süperpozisyonunda bulunmasına izin verir. Bu özellik, kuantum mekaniğinin ve kuantum hesaplamanın temel özelliklerinden biridir.

### 🔎 Bit ile Kübitin Karşılaştırılması

Klasik bilgisayarlarda bilgiyi temsil etmek için 0 veya 1 olarak ifade edilen ikili basamak kullanılır. Ne olursa olsun, bir bit her zaman ya 0 ya da 1 değerini almaktadır. Buna benzer olarak, bir elektrik anahtarı ise ya kapalı konumda ya da açık konumdadır. Bu sayfada bit ile ikili basamak aynı anlamda kullanılmaktadır.

Klasik bilgisayar teknolojisinde, işlenmiş bir bit, düşük DC voltajının iki seviyesinden biri şeklinde uygulanır ve bu iki mantık seviyesi arasındaki geçişte, elektrik voltajı anında bir seviyeden diğerine geçemediğinden dolayı, iki mantık seviyesi arasındaki "yasak bölge" olarak adlandırılan bölge mümkün olduğunca hızlı bir şekilde geçilmelidir.

Bir kübit ile klasik bit arasında birkaç benzerlik vardır. Bir kübit ölçümünün iki olası sonucu vardır; genellikle bunlar klasik bitte olduğu gibi "0" ve "1" olarak kabul edilir.

### 🔎 Standart Gösterim

Kuantum mekaniğinde, bir kübitin genel kuantum durumu, iki ortonormal taban durumunun (veya taban vektörlerinin) doğrusal bir süperpozisyonu şeklinde temsil edilebilir. Bu vektörler genellikle şu şekilde gösterilir:

Bu vektörler genellikle geleneksel Dirac veya "bra-ket" gösterimiyle yazılır. Bu iki temel hesaplama durumu geleneksel biçimde \|0⟩ ve \|1⟩ olarak yazılır (telaffuzu: "ket 0" ve "ket 1"). Birlikte hesaplama tabanı olarak adlandırılan bu iki vektör, kübitin iki boyutlu doğrusal vektör (Hilbert) uzayını oluşturur. Kübit taban durumları ayrıca tabanların durumlarının tensör çarpımı şeklinde de birleştirilebilir. Birlikte alınan bir kübit kümesine kuantum yazmacı denir. Örneğin, iki kübit aşağıdaki çarpım taban durumları tarafından kapsanan dört boyutlu bir doğrusal vektör uzayında temsil edilebilir:

**Maddenin ana başlıkları:** Bit ile Kübitin Karşılaştırılması · Standart Gösterim · Kübit durumları · Dolaşıklık · Kuantum yazmacı · Kübit çeşitlemeleri · Kübit depolama

**Komşu kavramlar:**

- [Kuantum](https://tr.wikipedia.org/wiki/Kuantum) — Kuantum veya nicem, bir etkileşime dahil olan herhangi bir fiziksel varlığın (fiziksel özellik) minimum miktarıdır.
- [Elektron](https://tr.wikipedia.org/wiki/Elektron) — Elektron (e- veya β- simgeleri ile gösterilir), eksi bir temel elektrik yüküne sahip bir atomaltı parçacıktır.
- [Türkçe](https://tr.wikipedia.org/wiki/T%C3%BCrk%C3%A7e) — Türkçe ya da Türkiye Türkçesi, Güneydoğu Avrupa ve Batı Asya'da konuşulan, Türk dilleri dil ailesine ait sondan eklemeli bir dildir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/K%C3%BCbit) · CC BY-SA 4.0 — Görsel: Clemens Adolphs · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Simple_qubits.svg)*

---

## 3. Bloch sphere

![Bloch sphere](../../assets/lessons/bloch_sphere.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

In quantum mechanics and computing, the Bloch sphere is a geometrical representation of the pure state space of a two-level quantum mechanical system (qubit), named after the physicist Felix Bloch.

Mathematically each quantum mechanical system is associated with a separable complex Hilbert space H. A pure state of a quantum system is represented by a non-zero vector ψ in H. The vectors ψ and λψ (with λ a non-zero complex number) represent the same state. A system with n mutually orthogonal quantum states can be described by a Hilbert space of dimension n. Pure states can be represented as equivalence classes, or, rays in a projective Hilbert space 𝐏(Hn)=ℂ𝐏n−1. For a two-dimensional Hilbert space, the space of all such states is the complex projective line ℂ𝐏1. This is the Bloch sphere, which can be mapped to the Riemann sphere.

The Bloch sphere is a unit 2-sphere, with antipodal points corresponding to a pair of mutually orthogonal state vectors. The north and south poles of the Bloch sphere are typically chosen to correspond to the standard basis vectors \|0⟩ and \|1⟩, respectively, which in turn might correspond e.g. to the spin-up and spin-down states of an electron. This choice is arbitrary, however. The points on the surface of the sphere correspond to the pure states of the system, whereas the interior points correspond to the mixed states. The Bloch sphere may be generalized to an n-level quantum system, but then the visualization is less useful.

### 🔎 Definition

Given an orthonormal basis, any pure state \|ψ⟩ of a two-level quantum system can be written as a superposition of the basis vectors \|0⟩ and \|1⟩, where the coefficient of (or contribution from) each of the two basis vectors is a complex number. This means that the state is described by four real numbers. However, only the relative phase between the coefficients of the two basis vectors has any physical meaning (the phase of the quantum system is not directly measurable), so that there is redundancy in this description. The coefficient of \|0⟩ can therefore be taken to be real and non-negative. This allows the state to be described by only three real numbers, giving rise to the three dimensions of the Bloch sphere.

In addition, the state is normalized, so that the total probability is one:

### 🔎 u, v, w representation

The Bloch vector a→=(u,v,w) can be represented in the following basis, with reference to the density operator ρ:

This basis is often used in laser theory, where w is known as the population inversion. In this basis, the values u,v,w are the expectations of the three Pauli matrices X,Y,Z, allowing one to identify the three coordinates with x y and z axes.

**Maddenin ana başlıkları:** Definition · u, v, w representation · Pure states · Cylindrical coordinates and Born probabilities · Density operators · Rotations

**Komşu kavramlar:**

- [Quantum mechanics](https://en.wikipedia.org/wiki/Quantum_mechanics) — Quantum mechanics, also known as quantum physics, is the fundamental physical theory that describes the behavior of matter and of light; the behaviors it models typically occur at and below the scale of atoms, and have…
- [Pure state](https://en.wikipedia.org/wiki/Pure_state) — In quantum physics, a quantum state is a mathematical entity that represents a physical system.
- [Qubit](https://en.wikipedia.org/wiki/Qubit) — In quantum computing, a qubit  or quantum bit is a basic unit of quantum information, the quantum version of the classic binary bit.
- [Felix Bloch](https://en.wikipedia.org/wiki/Felix_Bloch) — Felix Bloch (23 October 1905 – 10 September 1983) was a Swiss–American theoretical physicist who shared the 1952 Nobel Prize in Physics with Edward Mills Purcell "for their development of new methods for nuclear…
- [Hilbert space](https://en.wikipedia.org/wiki/Hilbert_space) — The mathematical concept of a Hilbert space generalizes the notion of Euclidean space.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Bloch_sphere) · CC BY-SA 4.0 — Görsel: Kilohn limahn · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Diagramme_sph%C3%A8re_de_Poincar%C3%A9_avec_exemples.jpg)*

---

## 4. Dilution refrigerator

![Dilution refrigerator](../../assets/lessons/dilution_refrigerator.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A 3He/4He dilution refrigerator, or simply dilution refrigerator, is a cryogenic device that provides continuous cooling to temperatures as low as 2 mK, with no moving parts in the low-temperature region. The cooling power is provided by the heat of mixing of the helium-3 and helium-4 isotopes.

The dilution refrigerator was first proposed by Heinz London in the early 1950s, and was experimentally realized in 1964 in the Kamerlingh Onnes Laboratorium at Leiden University.

The refrigeration process uses a mixture of the two stable isotopes of helium: helium-3 and helium-4. When cooled below approximately 870 millikelvins, the mixture undergoes spontaneous phase separation to form a 3He-rich phase (the concentrated phase) and a 3He-poor phase (the dilute phase). As shown in the phase diagram, at very low temperatures the concentrated phase is essentially pure 3He, while the dilute phase contains about 6.6% 3He and 93.4% 4He. The working fluid is 3He, which is circulated by vacuum pumps at room temperature. The 3He enters the cryostat at a pressure of a few hundred millibar.

In the classic dilution refrigerator (known as a wet dilution refrigerator), the 3He is precooled and purified by liquid nitrogen at 77 K and a 4He bath at 4.2 K. Next, the 3He enters a vacuum chamber where it is further cooled to a temperature of 1.2–1.5 K by the 1 K bath, a vacuum-pumped 4He bath (as decreasing the pressure of the helium reservoir depresses its boiling point). The 1 K bath liquefies the 3He gas and removes the heat of condensation. The 3He then enters the main impedance, a capillary with a large flow resistance. It is cooled by the still (described below) to a temperature 500–700 mK.

### 🔎 Theory of operation

The refrigeration process uses a mixture of the two stable isotopes of helium: helium-3 and helium-4. When cooled below approximately 870 millikelvins, the mixture undergoes spontaneous phase separation to form a 3He-rich phase (the concentrated phase) and a 3He-poor phase (the dilute phase). As shown in the phase diagram, at very low temperatures the concentrated phase is essentially pure 3He, while the dilute phase contains about 6.6% 3He and 93.4% 4He. The working fluid is 3He, which is circulated by vacuum pumps at room temperature. The 3He enters the cryostat at a pressure of a few hundred millibar.

In the classic dilution refrigerator (known as a wet dilution refrigerator), the 3He is precooled and purified by liquid nitrogen at 77 K and a 4He bath at 4.2 K.

### 🔎 Cooling power

The cooling power (in watts) at the mixing chamber is approximately given by

Q˙m[W]=(n˙3[mol/s])(95(Tm[K])2−11(Ti[K])2)

where n˙3 is the 3He molar circulation rate, Tm is the mixing-chamber temperature, and Ti the temperature of the 3He entering the mixing chamber. There will only be useful cooling when

This sets a maximum temperature of the last heat exchanger, as above this all cooling power is used up only cooling the incident 3He.

Inside of a mixing chamber there is negligible thermal resistance between the pure and dilute phases, Ti≈Tm. and the cooling power reduces to

A low Tm can only be reached if Ti is low. In dilution refrigerators, Ti is reduced by using heat exchangers as shown in the schematic diagram of the low-temperature region above. However, at very low temperatures this becomes more and more difficult due to the so-called Kapitza resistance.

**Maddenin ana başlıkları:** Theory of operation · Cooling power · Limitations

**Komşu kavramlar:**

- [Heat of mixing](https://en.wikipedia.org/wiki/Heat_of_mixing) — In thermodynamics, the enthalpy of mixing (also heat of mixing and excess enthalpy) is the enthalpy liberated or absorbed from a substance upon mixing.
- [Helium-3](https://en.wikipedia.org/wiki/Helium-3) — Helium-3 (3He) is a light, stable isotope of helium with two protons and one neutron in a nucleus called a helion.
- [Helium-4](https://en.wikipedia.org/wiki/Helium-4) — Helium-4 (4He) is a stable isotope of the element helium.
- [Heinz London](https://en.wikipedia.org/wiki/Heinz_London) — Heinz London (7 November 1907 – 3 August 1970) was a German-British physicist.
- [Leiden University](https://en.wikipedia.org/wiki/Leiden_University) — Leiden University (abbreviated as LEI; Dutch: Universiteit Leiden) is a public research university in Leiden, Netherlands.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Dilution_refrigerator) · CC BY-SA 4.0 — Görsel: Mets501 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Helium_phase_diagram.svg)*

---

## 📝 Çalışma Soruları

1. **Kuantum hesaplama** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kuantum hesaplama** ile **Bilgisayar** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Kübit** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Kübit** maddesinin «Bit ile Kübitin Karşılaştırılması» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Kübit** ile **Kuantum** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Bloch sphere** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Bloch sphere** maddesinin «Definition» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Bloch sphere** ile **Quantum mechanics** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Dilution refrigerator** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Dilution refrigerator** maddesinin «Theory of operation» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Dilution refrigerator** ile **Heat of mixing** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Kuantum hesaplama**, **Kübit**, **Bloch sphere**, **Dilution refrigerator** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Kuantum Mühendisliği Terminolojisi, Dirac Notasyonu ve Akademik Hazırlık](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Kuantum Mekaniğinin Postulatları, Bloch Küresi ve Üniter Evrim](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Çekirdek Kuram ve Uygulama: Kuantum Kapıları, Bell Durumları ve Temel Algoritmalar](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İleri Uzmanlık ve Proje Tasarımı: Yüzey Kodları (QEC), Varyasyonel Algoritmalar ve Kriyojenik Kontrol](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Kuantum Hesaplama, Süperiletken Kübit Mimarileri ve Kuantum Hata Düzeltme (QEC)](04_Arastirma_ve_Bitirme/arastirma_kuantum_hesaplama_ve_kubit_mimarileri.md)
- [Lisansüstü ve Akademik Kariyer — Lisansüstü Literatür, Seminal Makaleler ve Kuantum Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Endüstriyel Standartlar, Post-Kuantum Kriptografi ve Kuantum Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
