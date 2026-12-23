[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Elektronörofizyoloji — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Elektroensefalografi** | Electroencephalography | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 347.914 |
| 2 | **Elektromiyografi** | Electromyography | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 153.144 |
| 3 | **Sinir hücresi** | Neuron | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 74.612 |
| 4 | **Aksiyon potansiyeli** | Action potential | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Elektronörofizyoloji"])
    B --> K1["Elektroensefalografi"]
    K1 -.-> K1_1("Beyin")
    K1 -.-> K1_2("Hans Berger")
    B --> K2["Elektromiyografi"]
    K2 -.-> K2_1("Sinir")
    K2 -.-> K2_2("Çizgili kas")
    B --> K3["Sinir hücresi"]
    K3 -.-> K3_1("Sinir sistemi")
    K3 -.-> K3_2("Dendrit")
    B --> K4["Aksiyon potansiyeli"]
    K4 -.-> K4_1("Elektrofizyoloji")
    K4 -.-> K4_2("Pankreas")
```

---

## 1. Elektroensefalografi

![Elektroensefalografi](../../assets/lessons/electroencephalography.webp)

Elektroensefalografi (EEG) veya beyin çizgesi yöntemi, beyin dalgaları aktivitesinin elektriksel yöntemle izlenmesini ölçen yöntemdir. Hastaya elektrik akımı verilmediğinden ağrı ya da acı hissedilmez.

Elektroensefalografla elde edilen kayda elektroensefalogram (EEG) denir. Elektroensefalografi ya da halk arasında yaygın deyimle "beyin elektrosu çekme" diye adlandırılan bu teknik, 1929'da Alman ruh hekimi Hans Berger tarafından geliştirilmiştir.

EEG'de çekim küçük elektrotların saçlı deriye yerleştirilmesiyle yani "pasta" denilen iletken bir madde aracılığı ile yapıştırılmasıyla olur. Bu elektrotların ikisi arasındaki elektriksel potansiyel değişiklikleri bilgisayara kayıt edilir ve sonuç uzman tarafından yorumlanarak, hastaya gerekli bilgi verilir. Elde edilen kaydın incelenmesinde, normale oranla sapmalar bulunmasına dayanılarak, beynin birçok çalışma bozukluğu (sara vb.) teşhis edilebilir.

İnsanın sinir sistemi, yaklaşık 10 milyar sinir hücresi içerir. Bunların çoğu beyinde, geri kalanı omurgada ve bedenin öbür kesimlerinde, ilgili sinirlerde yer alır. Her beyin hücresi 5.000-50.000 sinir hücresiyle bağlantılıdır. Sinir akıları sinir lifleri boyunca taşınır ve beyinde elektrik dalgalarına yol açar. Bu elektrik dalgaları kafa derisinde ölçülebilir.

Klinik olarak nöbeti olan her hastada EEG anormalliği gösterilemeyebileceği gibi nöbet veya epilepsisi olmayan kişilerde de EEG anormalliği görülebilir. Nöbeti veya epilepsisi olan hastalarda nöbetler arasında EEG'lerde ortalama %70 oranında anormallik gösterilebilir.

Yetişkinlerde çekime gelmeden önce saçın bir gün önceden temizlenmesi gereklidir. Uyku EEG'si çekimi için, hasta kişinin 24 saat uykusuz kalması gerekebilir.

**Maddenin ana başlıkları:** Karşılaştırma Tablosu · Çeşitleri

**Komşu kavramlar:**

- [Beyin](https://tr.wikipedia.org/wiki/Beyin) — Beyin (Eski Türkçede meñi, Orta Türkçede mengi ya da meyin), sinir sisteminin merkezi olarak hizmet eden bir organıdır.
- [Hans Berger](https://tr.wikipedia.org/wiki/Hans_Berger) — Hans Berger (21 Mayıs 1873 - 1 Haziran 1941) bir Alman psikiyatristti.
- [Elektrot](https://tr.wikipedia.org/wiki/Elektrot) — Elektrot, elektrokimyasal tepkimede oluşan elektronları ortamdan uzaklaştırmak ya da gereken elektronları sağlamak için kullanılan artı ya da eksi yüklü iletken maddedir.
- [Deri](https://tr.wikipedia.org/wiki/Deri) — Deri, cilt veya ten, bazı hayvanların vücutlarını kaplayan en üst katman olup, altında barındırdığı kas ve organları koruyan doku tabakalarından oluşan bir örtü sistemi organıdır.
- [Sara](https://tr.wikipedia.org/wiki/Sara) — Epilepsi ya da sara, beyin içinde bulunan sinir hücrelerinin olağan dışı bir elektro-kimyasal boşalma yapması sonucu ortaya çıkan sinirsel bozukluktur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektroensefalografi) · CC BY-SA 4.0 — Görsel: Wikimedia Commons · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Spike-waves.png)*

---

## 2. Elektromiyografi

![Elektromiyografi](../../assets/lessons/electromyography.webp)

EMG veya elektromiyografi, sinir ve çizgili kasların elektrik potansiyelinin incelenmesine dayanan bir nörolojik tetkik yöntemidir. Bu yöntemde kullanılan tıbbi cihaza elektromiyograf, cihazın kaydettiği veriye elektromiyogram denir. Tıbbi anomalikleri, aktivasyon seviyesini teşhis etmek veya insan veya hayvanların biyomekanik hareketini analiz etmek için sinyaller kullanılabilir.

Elektrik kaynağı, kas zar potansiyelidir ve yaklaşık -90 mV'tur. Tetkik edilen kasa bağlı olarak ölçülen EMG potansiyel değerleri asgari 50 μV, azami 20 ile 30 mV arasındadır.

Kas motor birimin tekrarlanan değeri, kasın evvelki aksonal hasar ve diğer faktörlerin büyüklüğüne bağlı olarak yaklaşık 7-20 Hz'dir. Motor birimlerdeki hasar esnasında potansiyel değerinin 450 ile 780 mV arasında olması beklenir.

EMG, iki bölümden oluşan bir tetkiktir. Birinci bölümde; iletim çalışmasında sinirlerin ne kadar hızla iletim yaptığını hesaplar. Kasların üzerine yerleştirilen elektrotla ilgili sinire çok hafif bir elektriksel uyarım verilir. Hastaya hiçbir zararı yoktur. Sadece kalp pili olan hastalarda bu tetkik kalpte ritim bozukluğuna (aritmi) neden olabileceği için yapılmaz. İkinci bölümde ise, çok ince özel olarak yapılmış, sadece bir hastaya kullanılıp atılan "disposable" iğneler kullanılır. Gerekli kaslara girilerek bu kasların aktivitesine bakılır. Bu bölümde elektrik uyarımı yoktur. Bu bölümde ise "Coumadin" adlı kan sulandırıcı kullananlarda dikkatli olunur.

Bel ve boyun fıtıkları, kas hastalıkları, motor nöron hastalığı, nöropatiler, sinir hasarı gibi ön tanısı olan hastalara uygulanır.

### 🔎 Elektriksel karakteristikler

Elektrik kaynağı, kas zar potansiyelidir ve yaklaşık -90 mV'tur. Tetkik edilen kasa bağlı olarak ölçülen EMG potansiyel değerleri asgari 50 μV, azami 20 ile 30 mV arasındadır.

Kas motor birimin tekrarlanan değeri, kasın evvelki aksonal hasar ve diğer faktörlerin büyüklüğüne bağlı olarak yaklaşık 7-20 Hz'dir. Motor birimlerdeki hasar esnasında potansiyel değerinin 450 ile 780 mV arasında olması beklenir.

EMG, iki bölümden oluşan bir tetkiktir. Birinci bölümde; iletim çalışmasında sinirlerin ne kadar hızla iletim yaptığını hesaplar. Kasların üzerine yerleştirilen elektrotla ilgili sinire çok hafif bir elektriksel uyarım verilir. Hastaya hiçbir zararı yoktur. Sadece kalp pili olan hastalarda bu tetkik kalpte ritim bozukluğuna (aritmi) neden olabileceği için yapılmaz. İkinci bölümde ise, çok ince özel olarak yapılmış, sadece bir hastaya kullanılıp atılan "disposable" iğneler kullanılır.

**Maddenin ana başlıkları:** Elektriksel karakteristikler

**Komşu kavramlar:**

- [Sinir](https://tr.wikipedia.org/wiki/Sinir) — Sinir, çevresel sinir sistemindeki kapalı, kablo benzeri sinir lifleri (akson denilen) demetidir.
- [Çizgili kas](https://tr.wikipedia.org/wiki/%C3%87izgili_kas) — Çizgili kas, diğer kas türü olan düz kasın aksine, tekrarlayan işlevsel birimler olan sarkomerler içeren kas dokusu türü.
- [Elektrik potansiyeli](https://tr.wikipedia.org/wiki/Elektrik_potansiyeli) — Elektrik potansiyeli (veya Elektrostatik potansiyel), bir elektriksel alan içerisindeki herhangi bir noktada birim Elektriksel yük (+1 C) başına düşen Elektriksel potansiyel enerji'dir.
- [Nöroloji](https://tr.wikipedia.org/wiki/N%C3%B6roloji) — Nöroloji ya da sinir bilimi, genel olarak beyin, beyin sapı, omurilik ve çevresel sinir sistemiyle kasların hastalıklarını inceleyen, cerrahi dışındaki tedavi uygulamalarını içeren tıp bilimi dalıdır.
- [Biyomekanik](https://tr.wikipedia.org/wiki/Biyomekanik) — Biyomekanik, insan dokularının özellikleri ve mekanik streslere dokuların yanıtı ne olacaktır sorusuyla ilgilenen alandır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Elektromiyografi) · CC BY-SA 4.0 — Görsel: D. Gordon E. Robertson · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:EMG_-_SIMI.jpg)*

---

## 3. Sinir hücresi

![Sinir hücresi](../../assets/lessons/neuron.webp)

Sinir hücresi ya da nöron sinir sisteminin temel fonksiyonel birimidir. Başlıca işlevi bilgi transferini gerçekleştirmektir. İnsan sinir sisteminde yaklaşık olarak 100 milyar nöron olduğu tahmin edilmektedir. Normal bir sinir hücresi 50.000'den 250.000'e kadar başka nöronlarla bağlantılıdır. Yaptıkları özelleşmiş işlere bağlı olarak farklı şekillerde ve çeşitlerde olabilirler. Nöronların büyük çoğunluğu dört farklı yapıya sahiptir: Soma, dendritler, akson ve terminal butonlar.

Soma bölgesinde çekirdek (nucleus) ve hücrenin yaşamsal işlevlerini sağlayan mekanizma bulunur. Dendiritler ise isimlerini Yunanca bir sözcük olan dendrondan almışlardır. Bu şekilde isimlendirilmelerinin sebebi şekillerinin bir ağaca benzemesidir. Dendiritler nöral iletişimin önemli alıcılarıdır. Bir nörondan diğerine geçen mesajlar, mesajı yollayan hücrenin terminal butonlarıyla mesajı alan hücrenin dendirit membranı ya da soma (hücre gövdesi) bölümü arasındaki birleşme yerleri olan sinapslar aracılığıyla iletilir/transfer edilir. Sinapslar işlevlerinden yola çıkılarak isimlerini Yunancada "bir araya gelmek" anlamındaki sunaptein sözcüğünden almışlardır. Sinapstaki iletişim terminal butondan öteki hücrenin membranına kadar olmak üzere tek yönlü bir şekilde gerçekleşir. Nöronun bir diğer bölümü olan akson, çoğu kez miyelin kılıfı ile kaplı uzun ve ince bir tüp şeklindedir. Aksonun temel işlevi bilgiyi hücre gövdesinden terminal butonlara taşımaktır. Aksonun taşıdığı bu temel mesaj aksiyon potansiyeli olarak adlandırılır. Aksiyon potansiyeli, kısa bir nabız atışına benzeyen elektriksel/kimyasal bir olaydır. Bütün aksonlardaki aksiyon potansiyeli her zaman aynı ölçüde ve hızdadır.

### 🔎 Nöronun İç Yapısı

Çift katmanlı lipit moleküllerinden meydana gelen ve içinde özel fonksiyonlara sahip çeşitli protein molekülleri bulunan membran nöronun sınırını oluşturur. Membranda bulunan proteinler bilginin iletimi açısından önemlidir.

Hücre, içinde özelleşmiş küçük yapıları barındıran jölemsi bir maddeyle doludur. Bu maddeye sitoplazma denir. Sitoplazmanın içindeki özelleşmiş küçük yapılardan olan mitokondri, glikoz gibi besinleri parçalar ve böylelikle hücrenin işlevlerini gerçekleştirmesi için gereken enerji sağlanmış olur. Mitokondri, adenozin trifosfat (ATP) denilen kimyasalı üretir. Hücrenin iç kısmında çekirdek (nucleus) bulunur. Adını Latincede "kabuklu yemiş" anlamına gelen nucleustan alan çekirdek, içinde kromozomları barındırır. Kromozomlar uzun DNA dizilerinden oluşur ve protein yapmak için gerekli reçeteleri içermek gibi çok önemli bir işleve sahiptirler.

### 🔎 İşlevlerine Göre Nöron Çeşitleri

Üçe ayrılırlar: Duyusal nöronlar, motor nöronlar ve internöronlar (ara nöronlar). Duyusal nöronlar denilen özelleşmiş hücreler çevreden koku, tat, dokunma ve ses vasıtasıyla aldıkları bilgiyi beyne iletir. Motor nöronlar kasların kasılmasını kontrol ederek hareketi sağlar. Tamamen sinir sistemi içinde bulunan internöronlar (ara nöronlar) ise yanlarındaki nöronların yanında circuit (döngü) oluşturur (circuit lokal internöronlar tarafından gerçekleştirilir). Nakilci internöronlar ise beynin bir bölgesinde bulunan lokal internöronun oluşturduğu döngüyü (circuit) başka bir yerdeki döngüye bağlar. Beyindeki nöron döngüleri bu bağlantılardan yararlanarak öğrenme, algı için gereken işlevleri gerçekleştirir.

**Maddenin ana başlıkları:** Nöronun İç Yapısı · İşlevlerine Göre Nöron Çeşitleri

**Komşu kavramlar:**

- [Sinir sistemi](https://tr.wikipedia.org/wiki/Sinir_sistemi) — Sinir sistemi veya sinir ağı, canlıların içsel ve dışsal çevresini algılamasına yol açan, bilgi elde eden ve elde edilen bilgiyi işleyen, vücut içerisinde hücreler ağı sayesinde sinyallerin farklı bölgelere iletimini…
- [Dendrit](https://tr.wikipedia.org/wiki/Dendrit) — Dendrit (Yunanca déndron, "ağaç"), nöronda diğer nörondan alınan elektrokimyasal uyartının somaya (hücre gövdesine) iletilmesini sağlayan, dal benzeri yapılardır.
- [Akson](https://tr.wikipedia.org/wiki/Akson) — Akson (Yunanca, axis), bir sinir lifi olarak da bilinir, bir sinir hücresinin (nöronun) ince, uzun bir çıkıntısıdır.
- [Terminal butonlar](https://tr.wikipedia.org/wiki/Terminal_butonlar) — Akson uçları (akson terminali), bir aksonun dallarındaki distal uçlardır.
- [Hücre gövdesi](https://tr.wikipedia.org/wiki/H%C3%BCcre_g%C3%B6vdesi) — Soma, perikaryon, nörositon ya da hücre gövdesi, sinir hücresinin gövde kısmıdır ve merkezinde çekirdek bulunur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Sinir_h%C3%BCcresi) · CC BY-SA 4.0 — Görsel: BruceBlaus · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Blausen_0657_MultipolarNeuron.png)*

---

## 4. Aksiyon potansiyeli

![Aksiyon potansiyeli](../../assets/lessons/action_potential.webp)

Elektrofizyolojide, aksiyon potansiyel, bir hücrenin elektriksel zar potansiyelinin kısa bir süre içinde aniden yükselmesi ve azalmasıdır. Aksiyon potansiyeli, zar potansiyeli olarak adlandırılan hayvan hücrelerinde birkaç türde meydana gelir. Bunlar, sinir hücreleri (nöron), kas hücreleri (veya kas lifleri) ve endokrin hücreler ve bazı bitki hücreleridir. Sinir hücrelerinde, hücreler arasındaki iletişimde başrol oynar. Diğer tür hücrelerde ana işlevi hücreler arası süreçleri etkinleştirmektir. Örneğin kas hücrelerinde bir aksiyon potansiyel, kasılmaya yol açan olaylar zincirinin ilk halkasıdır. Pankreastaki beta hücrelerinde, insülinin salınmasını sağlar. Sinir hücrelerindeki aksiyon potansiyeli ("sinir uyartıları" olarak da bilinir) ve aksiyon potansiyelinin geçici sıklığı "çivi treni" (İngilizce "spike train") olarak adlandırılan bir sinir hücresi tarafından oluşturulur. Aksiyon potansiyelini yayan sinir hücresine "ateş" (İngilizce "fire") denir.

Hayvan hücrelerinde iki tür birincil aksiyon potansiyeli vardır. Bir tür gerilim kapılı sodyum kanallar tarafından, diğeri de gerilim kapılı kalsiyum kanalları tarafından açığa çıkartılır. Sodyum tabanlı aksiyon potansiyelleri genellikle bir milisaniyeden daha az sürerken, kalsiyum tabanlı aksiyon potansiyelleri 100 milisaniye veya daha uzun sürebilir.

### 🔎 Önsöz

Hayvanlar, bitkiler ve mantarlardaki hemen hemen tüm hücreler, piller gibi işlev görür. Duyusal olarak, hücrenin içi ve dışı arasında bir gerilim farkı oluşturur. İç kısım pilin negatif kutbu olur. Bir hücredeki gerilim genellikle milivolt (mV) olarak ölçülür. Bir hayvan hücresinde normal gerilim 70 mV'tur. Çünkü hücreler çok küçüktür. Bu büyüklükteki gerilim, hücre zarı içinde çok güçlü elektrik kuvvet oluşturur.

Büyük hücrelerde, potansiyel zamanla çok az değişir. Bazı tür hücreler elektriksel olarak etkindir ve gerilim dalgalanır. Bunların bazılarında gerilim ara sıra, çok hızlı yükselip alçalarak dalgalanır. Böylece tekbiçimli form oluşur. Bu yükselip alçalma çevrimleri aksiyon potansiyeli olarak bilinir. Aksiyon potansiyellerinin süreleri farklılık gösterir. Bu yüzden bunlar analog sinyaldir.

### 🔎 Nörotransmisyon

Bitki hücreleri, kas hücreleri, kalpteki özel hücreler gibi bazı hücre türlerinde aksiyon potansiyeli oluşur. Bununla birlikte ana tetikleyici hücre sinir hücresidir ve aksiyon potansiyeli için en basit mekanizmaya sahiptir.

Sinir hücreleri elektriksel olarak ikazlanmaya müsait hücrelerdir. Genellikle bir veya daha çok dendrit, tek bir hücre gövdesi (soma), bir akson ve bir veya daha fazla akson ucu ikazlanabilir. İki tür kimyasal sinapstan biri dendrit, diğeri akson ucudur.

**Maddenin ana başlıkları:** Önsöz · Nörotransmisyon

**Komşu kavramlar:**

- [Elektrofizyoloji](https://tr.wikipedia.org/wiki/Elektrofizyoloji) — Elektrofizyoloji, vücuttaki merkezi sinir sistemi ve beyindeki sinir hücrelerinin elektrik hareketlerini inceleyen bilim dalı.
- [Pankreas](https://tr.wikipedia.org/wiki/Pankreas) — Pankreas, midenin arka tarafında yerleşimli, hem sindirim için gerekli enzimleri üreterek kanal vasıtasıyla ince bağırsakların ilk kısmı olan duodenuma aktaran, hem de kan şekerinin düzenlenmesi için gerekli hormonları…
- [Sinir hücresi](https://tr.wikipedia.org/wiki/Sinir_h%C3%BCcresi) — Sinir hücresi ya da nöron sinir sisteminin temel fonksiyonel birimidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Aksiyon_potansiyeli) · CC BY-SA 4.0 — Görsel: Christinelmiller · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Resting_Potential.png)*

---

## 📝 Çalışma Soruları

1. **Elektroensefalografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Elektroensefalografi** maddesinin «Karşılaştırma Tablosu» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Elektroensefalografi** ile **Beyin** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Elektromiyografi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Elektromiyografi** maddesinin «Elektriksel karakteristikler» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Elektromiyografi** ile **Sinir** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Sinir hücresi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Sinir hücresi** maddesinin «Nöronun İç Yapısı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Sinir hücresi** ile **Sinir sistemi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Aksiyon potansiyeli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Aksiyon potansiyeli** maddesinin «Önsöz» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Aksiyon potansiyeli** ile **Elektrofizyoloji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Elektroensefalografi**, **Elektromiyografi**, **Sinir hücresi**, **Aksiyon potansiyeli** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Elektronörofizyoloji Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Elektronörofizyoloji: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Elektronörofizyoloji: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Elektronörofizyoloji: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Elektronörofizyoloji: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Elektronörofizyoloji: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Elektronörofizyoloji: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
