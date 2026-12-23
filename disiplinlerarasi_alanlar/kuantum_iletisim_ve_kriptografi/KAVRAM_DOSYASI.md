[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Kuantum İletişim ve Kriptografi — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kuantum kriptografi** | Quantum cryptography | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 17.932 |
| 2 | **Kuantum anahtar dağıtımı** | Quantum key distribution | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 21.350 |
| 3 | **Kuantum dolanıklığı** | Quantum entanglement | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 145.027 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Kuantum İletişim ve Kriptografi"])
    B --> K1["Kuantum kriptografi"]
    K1 -.-> K1_1("Kriptografi")
    K1 -.-> K1_2("Kuantum mekaniği")
    B --> K2["Kuantum anahtar dağıtımı"]
    K2 -.-> K2_1("Secure communication")
    K2 -.-> K2_2("Cryptographic protocol")
    B --> K3["Kuantum dolanıklığı"]
    K3 -.-> K3_1("Parçacık")
    K3 -.-> K3_2("Kuantum durumu")
```

---

## 1. Kuantum kriptografi

![Kuantum kriptografi](../../assets/lessons/quantum_cryptography.webp)

Kuantum kriptografi, kriptografik görevleri gerçekleştirmek için kuantum mekaniği özelliklerinden yararlanma bilimidir. Kuantum kriptografinin en iyi bilinen örneği anahtar değişimi sorununa bilgi teorik açıdan güvenli olan bir çözüm sunan "kuantum anahtar dağıtımı"dır. Kuantum kriptografinin avantajı, yalnızca klasik (yani kuantum olmayan) iletişim kullanılarak imkansız olduğu kanıtlanan veya varsayılan çeşitli kriptografik görevlerin tamamlanmasına izin vermesidir. Örneğin, bir kuantum durumu içinde kodlanmış kopyalanması imkansız veridir. Eğer biri kodlanmış veriyi okumaya çalışırsa, kuantum durumu dalga fonksiyonu çökmesi nedeniyle değişecektir (klonlama yok teoremi). Bu, kuantum anahtar dağıtımında (QKD) gizli dinlemeyi tespit etmek için kullanılabilir.

### 🔎 Giriş

Bundan 2000 yıl önce Sezar'ın mesaj şifreleme için kullandığı 3 harf kaydırmalı kripto tekniği kullanılan ilk şifreleme tekniği olmasa da günümüzde kullanılan şifreleme tekniklerine benzerliğiyle bir ilk sayılabilir. Her dönemde farklı şifreleme teknikleri kullanılsa da kriptografi alanındaki asıl gelişmeler süper bilgisayarların icat edildiği son dönemlere dayanmaktadır. Ama halen uygulanabilirliği kolay fakat çözülmesi imkânsız olan bir şifreleme tekniği geliştirilememiştir. 3DES, AES, RSA gibi popüler algoritmaların çözülmesi her ne kadar evrenin yaşı kadar yıl gerektiriyorsa da matematiksel olarak çözülebilir durumdadır. Kuantum kriptografisi şifrelemede kullanılan anahtar değişim protokolü ile ön plandadır.

Kuantum kriptografi %100 güvenliği şimdilik sağlamaktadır. Yani alıcı ve verici arasındaki anahtar değişim kuralını güvenli hale getirir.

### 🔎 Kuantum mekaniği

Kuantum mekaniği, teorik fiziğin temel dallarından olup, atom ve atom altı seviyelerde klasik mekanik ve klasik elektromanyetizmanın yerini almıştır. Genel görelik kuramı ile birlikte modern fiziğin yapı taşlarındandır. Quantum (Latince: "ne kadar") terimi, teorinin belirli fiziksel nicelikler için kullandığı kesikli birimlere gönderme yapar. Kuantum mekaniğinin temelleri 20. yüzyılın ilk yarısında Max Planck, Albert Einstein, Niels Bohr, Werner Heisenberg, Erwin Schrödinger, Max Born, John von Neumann, Paul Dirac, Wolfgang Pauli gibi bilim insanlarınca atılmıştır. Bugün de halen teorinin bazı temel yönleri üzerinde çalışılmaktadır.

Belki de beklentilerimizin körüklediği sabırsızlık nedeniyle ağır gibi görünen ilerleme, çok farklı iki dünyanın araçlarını birleştirmek gibi güç bir işi başarmak zorunda.

**Maddenin ana başlıkları:** Giriş · Kuantum mekaniği · Kuantum bilgisayarlar · Foton telepatisi · Kuantum kriptografi · BB84 protokolü · Günümüzde kuantum şifreleme uygulamaları · Sonuç

**Komşu kavramlar:**

- [Kriptografi](https://tr.wikipedia.org/wiki/Kriptografi) — Kriptografi, kriptoloji ya da şifreleme (Eski Yunancadan: κρυπτός, romanlaştırılmış: kryptós "gizli, saklı" ve γράφειν graphein, "yazma" veya -λογία -logia, "çalışma"), okunabilir durumdaki bir verinin içerdiği…
- [Kuantum mekaniği](https://tr.wikipedia.org/wiki/Kuantum_mekani%C4%9Fi) — Kuantum mekaniği veya kuantum fiziği, atom altı parçacıkları inceleyen temel bir fizik dalıdır.
- [Kuantum durumu](https://tr.wikipedia.org/wiki/Kuantum_durumu) — Kuantum durumu ya da kuantum hâli, kuantum mekaniğinde, izole edilmiş bir kuantum sistemini ifade etmek için kullanılan terimdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kuantum_kriptografi) · CC BY-SA 4.0 — Görsel: Gauntman1 · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Three_stage_quantum_cryptography_protocol.png)*

---

## 2. Kuantum anahtar dağıtımı

![Kuantum anahtar dağıtımı](../../assets/lessons/quantum_key_distribution.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

Quantum key distribution (QKD) is a secure communication method that implements a cryptographic protocol based on the laws of quantum mechanics, specifically quantum entanglement, the measurement-disturbance principle, and the no-cloning theorem. The goal of QKD is to enable two parties to produce a shared random secret key known only to them, which then can be used to encrypt and decrypt messages. This means, when QKD is correctly implemented, one would need to violate fundamental physical principles to break a quantum protocol. The QKD process should not be confused with quantum cryptography in general.

An important and unique property of QKD is the ability of the two communicating users to detect the presence of any third party trying to gain knowledge of the key. This results from a fundamental aspect of quantum mechanics: the process of measuring a quantum system in general disturbs the system. This means, a third party attempting to eavesdrop on the key must in some way measure it, thus introducing detectable anomalies, thereby revealing the presence of the eavesdropper. This unique property ensures that the distributed keys remain secure, as any attempt at interception will be immediately apparent and will invalidate the exchanged key. By using quantum superpositions or quantum entanglement and transmitting information in quantum states, a communication system can be implemented that detects eavesdropping. If the level of eavesdropping is below a certain threshold, a key can be produced that is guaranteed to be secure (i.e., the eavesdropper has no information about it). Otherwise no secure key is possible, and communication is aborted.

### 🔎 Quantum key exchange

Quantum communication involves encoding information in quantum states, or qubits, as opposed to classical communication's use of bits. Usually, photons are used for these quantum states. Quantum key distribution exploits certain properties of these quantum states to ensure its security. There are several different approaches to quantum key distribution, but they can be divided into two main categories depending on which property they exploit.

A prepare-and-measure protocol is a fundamental technique used to establish a secure cryptographic key between two parties, commonly referred to as Alice and Bob. The parties exploit two communication channels: an insecure quantum channel and an authenticated classical channel. The quantum channel transmits signal states, which an eavesdropper usually has complete control over.

### 🔎 Information reconciliation and privacy amplification

The quantum key distribution protocols described above provide Alice and Bob with nearly identical shared keys, and also with an estimate of the discrepancy between the keys. These differences can be caused by eavesdropping, but also by imperfections in the transmission line and detectors. As it is impossible to distinguish between these two types of errors, guaranteed security requires the assumption that all errors are due to eavesdropping. Provided the error rate between the keys is lower than a certain threshold (27.6% as of 2002), two steps can be performed to first remove the erroneous bits and then reduce Eve's knowledge of the key to an arbitrary small value. These two steps are known as information reconciliation and privacy amplification respectively, and were first described in 1988.

**Maddenin ana başlıkları:** Quantum key exchange · Information reconciliation and privacy amplification · Implementations · Attacks and security proofs · Quantum hacking · Counterfactual quantum key distribution · History · Challenges

**Komşu kavramlar:**

- [Secure communication](https://en.wikipedia.org/wiki/Secure_communication) — Secure communication is when two entities are communicating and do not want a third party to listen in. For this to be the case, the entities need to communicate in a way that is unsusceptible to eavesdropping or…
- [Cryptographic protocol](https://en.wikipedia.org/wiki/Cryptographic_protocol) — A cryptographic protocol is an abstract or concrete protocol that performs a security-related function and applies cryptographic methods, often as sequences of cryptographic primitives.
- [Quantum mechanics](https://en.wikipedia.org/wiki/Quantum_mechanics) — Quantum mechanics, also known as quantum physics, is the fundamental physical theory that describes the behavior of matter and of light; the behaviors it models typically occur at and below the scale of atoms, and have…
- [Quantum entanglement](https://en.wikipedia.org/wiki/Quantum_entanglement) — Quantum entanglement is the phenomenon in which the quantum state of each particle in a group cannot be described independently of the state of the others, even when the particles are separated by a large distance.
- [Messages](https://en.wikipedia.org/wiki/Messages) — A message is a unit of communication that conveys information from a sender to a receiver.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Quantum_key_distribution) · CC BY-SA 4.0 — Görsel: Gpkp · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:9th_Bengaluru_Space_Expo_2026,_Bangalore_International_Exhibition_Centre_251.jpg)*

---

## 3. Kuantum dolanıklığı

![Kuantum dolanıklığı](../../assets/lessons/quantum_entanglement.webp)

Kuantum dolanıklığı, bir parçacık grubu oluşturulduğunda, etkileşime girdiğinde veya uzamsal yakınlığı paylaştığında, grubun her bir parçacığının kuantum durumunun, parçacıkların büyük bir mesafe ile ayrıldığı durumlar da dahil olmak üzere, diğerlerinin durumundan bağımsız olarak tanımlanamayacak şekilde meydana gelen olgudur. Kuantum dolanıklığı konusu, klasik ve kuantum fiziği arasındaki eşitsizliğin merkezinde yer alır: dolanıklık, klasik mekanikte bulunmayan kuantum mekaniğinin birincil özelliğidir.

Dolanık parçacıklar üzerinde gerçekleştirilen konum, momentum, spin ve polarizasyon gibi fiziksel özelliklerin ölçümlerinin bazı durumlarda mükemmel bir şekilde korelasyonlu olduğu bulunabilir. Örneğin, bir çift dolaşık parçacık, toplam dönüşlerinin sıfır olduğu bilinecek şekilde üretilirse ve bir parçacığın birinci eksende saat yönünde dönüşe sahip olduğu bulunursa, o zaman diğer parçacığın aynı eksende ölçülen dönüşünün, saat yönünün tersine olduğu bulunur. Ancak, bu davranış görünüşte paradoksal etkilere yol açar: Bir parçacığın özelliklerinin herhangi bir ölçümü, o parçacığın belirgin ve geri döndürülemez bir dalga işlevinin çöküşü ile sonuçlanır ve orijinal kuantum durumunu değiştirir. Dolanık parçacıklar söz konusu olduğunda, bu tür ölçümler dolanık sistemi bir bütün olarak etkiler.

Bu tür fenomenler, Albert Einstein, Boris Podolsky ve Nathan Rosen tarafından yazılan 1935 tarihli bir makalenin ve kısa bir süre sonra Erwin Schrödinger tarafından yazılan ve EPR paradoksu olarak bilinen şeyi açıklayan birkaç makalenin konusuydu.

### 🔎 Geçmiş

1935'te Albert Einstein, Boris Podolsky ve Nathan Rosen, kuantum mekaniğinin belirli bir şekilde birlikte hazırlanmış nesne çiftleri için yaptığı mantık dışı tahminler üzerine bir makale yayınladılar. Bu çalışmada, üçü, "fiziksel gerçekliğin dalga fonksiyonları tarafından verilen kuantum-mekaniksel açıklamasının tam olmadığını" göstermeye çalışan bir düşünce deneyi olan Einstein-Podolsky-Rosen paradoksunu (EPR paradoksu) formüle etti. Bununla birlikte, üç bilim adamı dolanıklık kelimesini icat etmediler ve dikkate aldıkları Kuantum durumunun özel özelliklerini genelleştirmediler. EPR makalesinin ardından Erwin Schrödinger, Einstein'a Almanca bir mektup yazdı ve burada Verschränkung kelimesini (kendisi tarafından dolanıklık olarak tercüme edildi) "EPR deneyinde olduğu gibi etkileşime giren ve sonra ayrılan iki parçacık arasındaki korelasyonları tanımlamak için" kullandı.

### 🔎 Konsept

Dolanık bir sistem, kuantum durumu, yerel bileşenlerinin durumlarının bir ürünü olarak çarpanlarına ayrılamayan bir sistem olarak tanımlanır; yani ayrı ayrı parçacıklar değil, ayrılmaz bir bütündürler. Dolanıklıkta, bir bileşen diğer(ler)i dikkate alınmadan tam olarak tanımlanamaz. Bileşik bir sistemin durumu her zaman yerel bileşenlerin durumlarının çarpımlarının toplamı veya süperpozisyonu olarak ifade edilebilir; bu toplam tek bir çarpım terimi olarak yazılamıyorsa dolanıktır.

Kuantum sistemleri, çeşitli etkileşim türleri yoluyla dolanık hale gelebilir. Dolanıklığın deneysel amaçlarla elde edilebileceği bazı yollar için, aşağıdaki yöntemler bölümüne bakın. Dolanıklık, dolanık parçacıklar çevre ile etkileşim yoluyla kuantum dekoherans olduğunda bozulur; örneğin, bir ölçüm yapıldığında.

**Maddenin ana başlıkları:** Geçmiş · Konsept · Yerel olmama ve dolanıklık · Kuantum mekanik çerçeve · Kuantum alan teorisi · Uygulamalar · Moleküler Kuantum Dolanıklığı · Doğal olarak dolanık sistemler

**Komşu kavramlar:**

- [Parçacık](https://tr.wikipedia.org/wiki/Par%C3%A7ac%C4%B1k) — Fiziksel bilimlerde parçacık çeşitli hacim ya da kütle gibi fiziksel ya da kimyasal özellikler yüklenmiş küçük yerelleştirilmiş nesnedir.
- [Kuantum durumu](https://tr.wikipedia.org/wiki/Kuantum_durumu) — Kuantum durumu ya da kuantum hâli, kuantum mekaniğinde, izole edilmiş bir kuantum sistemini ifade etmek için kullanılan terimdir.
- [Kuantum fiziği](https://tr.wikipedia.org/wiki/Kuantum_fizi%C4%9Fi) — Kuantum mekaniği veya kuantum fiziği, atom altı parçacıkları inceleyen temel bir fizik dalıdır.
- [Kuantum mekaniği](https://tr.wikipedia.org/wiki/Kuantum_mekani%C4%9Fi) — Kuantum mekaniği veya kuantum fiziği, atom altı parçacıkları inceleyen temel bir fizik dalıdır.
- [Momentum](https://tr.wikipedia.org/wiki/Momentum) — Klasik mekanikte momentum ya da devinirlik (çoğul momenta; SI birimi kg·m/s ya da eşdeğer olarak, N·s), bir nesnenin kütlesi ve hızının çarpımıdır; (p = mv). Hız gibi, momentum da vektörel bir niceliktir, yani…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kuantum_dolan%C4%B1kl%C4%B1%C4%9F%C4%B1) · CC BY-SA 4.0 — Görsel: J-Wiki at English Wikipedia · GFDL · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:SPDC_figure.png)*

---

## 📝 Çalışma Soruları

1. **Kuantum kriptografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kuantum kriptografi** maddesinin «Giriş» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Kuantum kriptografi** ile **Kriptografi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Kuantum anahtar dağıtımı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Kuantum anahtar dağıtımı** maddesinin «Quantum key exchange» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Kuantum anahtar dağıtımı** ile **Secure communication** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Kuantum dolanıklığı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Kuantum dolanıklığı** maddesinin «Geçmiş» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Kuantum dolanıklığı** ile **Parçacık** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kuantum kriptografi**, **Kuantum anahtar dağıtımı**, **Kuantum dolanıklığı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Kuantum İletişim ve Kriptografi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Kuantum İletişim ve Kriptografi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Kuantum İletişim ve Kriptografi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Kuantum İletişim ve Kriptografi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Kuantum İletişim ve Kriptografi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Kuantum İletişim ve Kriptografi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Kuantum İletişim ve Kriptografi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
