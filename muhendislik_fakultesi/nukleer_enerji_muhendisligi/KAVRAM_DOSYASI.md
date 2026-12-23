[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Nükleer Enerji Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Nükleer reaktör** | Nuclear reactor | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 31.819 |
| 2 | **Nükleer enerji santrali** | Nuclear power plant | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 54.915 |
| 3 | **Nükleer fisyon** | Nuclear fission | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 10.742 |
| 4 | **Çerenkov radyasyonu** | Cherenkov radiation | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 21.921 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Nükleer Enerji Mühendisliği"])
    B --> K1["Nükleer reaktör"]
    K1 -.-> K1_1("Nükleer enerji")
    K1 -.-> K1_2("Elektrik enerjisi")
    B --> K2["Nükleer enerji santrali"]
    K2 -.-> K2_1("Nükleer fisyon")
    K2 -.-> K2_2("Buhar")
    B --> K3["Nükleer fisyon"]
    K3 -.-> K3_1("Kütle numarası")
    K3 -.-> K3_2("Atom çekirdeği")
    B --> K4["Çerenkov radyasyonu"]
    K4 -.-> K4_1("Radyasyon")
    K4 -.-> K4_2("Yalıtkan")
```

---

## 1. Nükleer reaktör

![Nükleer reaktör](../../assets/lessons/nuclear_reactor.webp)

Nükleer reaktör, zincirleme çekirdek tepkimesinin başlatılıp sürekli ve denetimli bir biçimde sürdürüldüğü aygıtlardır. Nükleer reaktörler bazen nükleer enerjiyi başka bir tür enerjiye (genelde elektrik enerjisine) çeviren santraller olarak kullanılırlar.

2025 yılı itibarıyla, dünya çapında 417 ticari reaktör, 226 araştırma reaktörü ve 200'den fazla deniz tahrik reaktörü faaliyettedir. Ticari reaktörler, küresel elektrik arzının %9'unu sağlar, yenilenebilir kaynaklardan gelen %30'a kıyasla, hepsi birlikte düşük karbonlu elektriği oluşturur.

Yeryüzündeki en büyük nükleer güç üreticisi ABD'dir ve 1998 yılı itibarıyla 676.70 TWh nükleer enerji üretmektedir. ABD aynı zamanda çalışır durumda olan 104 santral ile en fazla santrale sahip olan ülke konumundadır. İkinci en büyük üretici Fransa'dır ve 1998 itibarıyla 368.40 Twh nükleer enerji üretmektedir. Bu ülkeleri Japonya 306.94 Twh, Almanya 145.20 TWh, Rusya 95.38 Twh, Birleşik Krallık 91.14 Twh, Güney Kore 85.19 Twh, Ukrayna 70.64 Twh, İsveç 70.00 Twh, Kanada 67.50 Twh izlemektedir.

Ülke içinde üretilen enerjinin yüzde dağılımı açısından bakıldığında 1988 itibarıyla Litvanya toplam enerjisinin % 77.21'ini nükleer üretimle karşılarken, bu oran Fransa'da % 75.77'dir. Bu ülkeleri Belçika % 55.16, İsveç % 45.75, Ukrayna % 45.42, Slovakya % 43.80, Bulgaristan % 41.50, Güney Kore % 41.39, İsviçre % 41.07 ile izlemektedir.

Yeterli miktarda fisyon reaksiyonu verebilen maddenin, uygun biçimde yerleştirildiği ve bununla da denetim altında zincirleme bir fisyon reaksiyonunun başlatılıp sürdürülebildiği aygıttır. Ağır çekirdeklerin bölünme ürünleri büyük miktarlarda enerji içerirler.

### 🔎 Terminoloji

Füzyon ve fisyon ile çalışan iki farklı nükleer reaktör türü olmasına karşın günümüzde nükleer reaktör derken genlikle fisyon reaktörü kastedilir. Nükleer reaktörlere Manhattan Projesinden önce daha çok atom yığını (atomic pile) deniliyordu, fakat bu projeden sonra reaktör terimi daha çok kullanılmaya başlandı.

### 🔎 Tarih

Nükleer reaktörlerin tarihi 1896'da Henri Becquel'in radyoaktiviteyi keşfetmesine kadar uzanıyor. 1896 ile 1938 yılları arasında Pierre ve Marie Curie'nin radyum ve polonyumu izole etmesi ya da 1932'de James Chadwick'in nötronu keşfetmesi gibi birçok bilimsel gelişme yaşandı. Bunlardan biri de Berlin'de Otto hahn ve Fritz Strassmann'ın 1938'de atomu parçalayarak fisyonu ve 1939'da ise bunun daha fazla nötron ve enerji salınımı oluşturup bu nötronlarında diğer uranyum atomlarını tetikliyerek bir zincirleme reaksiyon oluşturduğunu keşfetmeleriydi. Daha sonra bu Lise Meitner ve yeğeni Otto Frisch tarafından detaylı açıklandı.

1942 yılının başlarında İtalyan fizikçi Enrico Fermi önderliğinde bir grup bilim insanı Dünya'nın ilk nükleer reaktörünü geliştirmek üzere Chicago Üniversitesinde toplandılar.

**Maddenin ana başlıkları:** Terminoloji · Tarih

**Komşu kavramlar:**

- [Nükleer enerji](https://tr.wikipedia.org/wiki/N%C3%BCkleer_enerji) — Nükleer enerji, atomun çekirdeğinden elde edilen bir enerji türüdür.
- [Elektrik enerjisi](https://tr.wikipedia.org/wiki/Elektrik_enerjisi) — Elektrik enerjisi, elektriksel potansiyel enerjiden yeniden türetilen enerjidir.
- [Santral](https://tr.wikipedia.org/wiki/Santral) — Elektrik santrali, elektrik üretilen tesis
- [Fransa](https://tr.wikipedia.org/wiki/Fransa) — Fransa, resmî adıyla Fransız Cumhuriyeti, Batı Avrupa'da yer alan bir ülkedir.
- [Japonya](https://tr.wikipedia.org/wiki/Japonya) — Japonya, Doğu Asya'da yer alan bir ada ülkesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/N%C3%BCkleer_reakt%C3%B6r) · CC BY-SA 4.0 — Görsel: Unknown authorUnknown author or not provided · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Time,_3-22_p.m,_December_2,_1942._Place,_Racquets_Court_under_West_Stands_of_Stagg_Field,_University_of_Chicago...._-_NARA_-_542144.tif)*

---

## 2. Nükleer enerji santrali

![Nükleer enerji santrali](../../assets/lessons/nuclear_power_plant.webp)

Nükleer enerji santrali, ayrıca nükleer santral veya atom santrali olarak da bilinir, ısı kaynağı olarak bir nükleer reaktörün kullanıldığı bir tür termik santraldir. Nükleer enerji santralleri, nükleer fisyon yoluyla üretilen ısı enerjisini kullanarak buhar üretir; bu buhar, bir jeneratöre bağlı buhar türbinini döndürerek elektrik enerjisi üretir. Üretilen enerji endüstriyel bataryalarda depolanır.

Nisan 2026 itibarıyla Uluslararası Atom Enerjisi Kurumu (UAEK), dünya genelinde 31 ülkede faaliyette olan 415 nükleer santral bulunduğunu ve 72 santralin inşa aşamasında olduğunu yayınlamıştır.

Nükleer santraller, işletme, bakım ve yakıt maliyetleri görece düşük olduğu için genellikle baz yük üretimi amacıyla kullanılır. Bununla birlikte, bir nükleer santralin inşası genellikle beş ila on yıl sürer ve bu durum, özellikle ilk yatırımın finansman yöntemine bağlı olarak, önemli ölçüde maliyet doğurabilir.

Nükleer enerjinin karbon ayak izi, güneş enerjisi santrali ve rüzgar enerjisi santrali gibi yenilenebilir enerji kaynakları ile karşılaştırılabilir düzeydedir. Nükleer santraller ayrıca güneş ve rüzgar enerjisi santralleriyle karşılaştırıldığında, istatistiksel olarak en güvenli elektrik üretimi biçimleri arasında yer alır.

### 🔎 Tarihçe

Albert Einstein, 1905 yılında geliştirdiği E=mc² formülüyle, nükleer fisyon (bir atom çekirdeğinin iki veya daha fazla parçaya bölünmesi) süreci sonucunda açığa çıkabilecek enerji miktarına ilişkin teorik bir öngörüde bulunmuştur. Bu kuramsal öngörü, 1938 yılında Otto Hahn, Lise Meitner ve Fritz Strassmann tarafından deneysel olarak doğrulanmıştır.

Dünyadaki ilk nükleer reaktör, 1942 yılında Enrico Fermi tarafından yönetilen Chicago Üniversitesi'ndeki Chicago Pile-1 projesi kapsamında Amerika Birleşik Devletleri'nin Illinois eyaletinde kurulmuştur.

Nükleer enerji kullanılarak üretilen ilk elektrik, Aralık 1951'de ABD'nin Idaho eyaletindeki Arco yakınlarında bulunan Deneysel Üretken Reaktör-I'de (Experimental Breeder Reactor-I, EBR-I) elde edilmiştir. 21 Aralık 1951 tarihinde, bu reaktör ilk kez dört ampulü aydınlatmak için elektrik üretmiştir.

### 🔎 Temel bileşenler

Nükleer santrallerde elektrik enerjisi üretimi, geleneksel termik santrallerde olduğu gibi dolaylı yolla gerçekleşir. Nükleer reaktörde meydana gelen nükleer fisyon süreci, reaktör içindeki soğutucu akışkanı ısıtır. Bu soğutucu, reaktör tipine bağlı olarak su, gaz veya sıvı metal olabilir. Isıtılan soğutucu, buhar üretecine yönlendirilerek burada su buhara dönüştürülür. Elde edilen basınçlı buhar, genellikle çok kademeli bir buhar türbinine gönderilir. Türbinden çıkan düşük basınçlı buhar, bir yoğuşturucuda yoğuşturularak sıvı hâle getirilir. Yoğuşturucu, ikinci bir devreyle çalışan ve genellikle soğutma kulesi ya da doğal bir su kaynağından gelen soğuk suyla ısı alışverişi yapan bir ısı eşleyicisidir. Yoğuşturulan su, yeniden buhar üretecine pompalanır ve çevrim sürdürülür. Bu işlem, Rankine çevrimi olarak adlandırılan termodinamik döngüye karşılık gelir.

**Maddenin ana başlıkları:** Tarihçe · Temel bileşenler · Dünya işletme durumu · Güvenlik sistemleri · Fiziksel temeller · Radyasyon

**Komşu kavramlar:**

- [Nükleer fisyon](https://tr.wikipedia.org/wiki/N%C3%BCkleer_fisyon) — Fisyon, kütle numarası çok büyük bir atom çekirdeğinin parçalanarak kütle numarası küçük iki veya daha fazla çekirdeğe dönüşmesi olayıdır.
- [Buhar](https://tr.wikipedia.org/wiki/Buhar) — Buhar, bir maddenin, kritik noktasından düşük bir sıcaklıktaki gaz fazıdır.
- [Jeneratör](https://tr.wikipedia.org/wiki/Jenerat%C3%B6r) — Elektrik üretiminde jeneratör, harekete dayalı gücü (potansiyel ve kinetik enerji) veya yakıta dayalı gücü (kimyasal enerji) harici bir devrede kullanılmak üzere elektrik gücüne dönüştüren bir cihazdır.
- [Elektrik enerjisi](https://tr.wikipedia.org/wiki/Elektrik_enerjisi) — Elektrik enerjisi, elektriksel potansiyel enerjiden yeniden türetilen enerjidir.
- [Uluslararası Atom Enerjisi Kurumu](https://tr.wikipedia.org/wiki/Uluslararas%C4%B1_Atom_Enerjisi_Kurumu) — Uluslararası Atom Enerjisi Kurumu (UAEK) veya Uluslararası Atom Enerjisi Ajansı (İngilizce: International Atomic Energy Agency; IAEA), 175 ülkenin yer aldığı, Birleşmiş Milletler bünyesinde faaliyet gösteren bağımsız,…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/N%C3%BCkleer_enerji_santrali) · CC BY-SA 4.0 — Görsel: Pilat.Oueb · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Centrale-nucl%C3%A9aire-de-saint-alban-1.jpg)*

---

## 3. Nükleer fisyon

![Nükleer fisyon](../../assets/lessons/nuclear_fission.webp)

Fisyon, kütle numarası çok büyük bir atom çekirdeğinin parçalanarak kütle numarası küçük iki veya daha fazla çekirdeğe dönüşmesi olayıdır. Fisyon reaksiyonlarında radyoaktif elementler kullanılır ve tepkimeler için bir ilk enerjiye (aktiflenme enerjisi) ihtiyaç vardır. Reaksiyon sonucunda kararsız çekirdekler ve nötron oluşur. Oluşan nötronların her biri yeni bir uranyum atomu ile tepkimeye girer. Bu esnada açığa çıkan nötronlar ortamdan uzaklaştırılmazsa tepkime zincirleme olarak devam eder.

Fisyon reaksiyonları kontrollü olarak gerçekleştirilmelidir. Eğer reaksiyonlar kontrol altına alınmazsa açığa çıkan enerji büyük bir patlama oluşturur. Buna nükleer bomba ya da atom bombası denir. Bu olayda büyük miktarda enerji açığa çıkar. Bölünme tepkimeleri atom bombalarının yapımında ve nükleer santrallerde enerji üretiminde kullanılır.

Mesela Uranyum-235 nötron bombardımanına tutulur. Bombardımanda uranyum bir adet nötron alarak Uranyum-236 haline geçer ve kendiliğinden parçalanarak baryum-142 ve kripton-91'e dönüşür. Bununla birlikte üç nötron salar. Eğer salınan 3 nötron ortamdan alınmazsa bu nötronlar diğer Uranyum-235 atomlarının yapısına katılır ve bu tepkime zincirleme olarak devam eder. Her bir Uranyum-236 atomu parçalandığı sırada saldığı 3 nötron yanında enerji de açığa çıkarır. Açığa çıkan bu enerji 20.000 ton TNT'nin enerjisine eşittir. Fisyon tepkimelerinde açığa çıkan enerji, nükleer reaktörlerde kontrollü olarak kullanılarak enerji elde edilebilir. Ayrıca açığa çıkan alfa ve gama ışınları bilimsel deneylerde kullanılır.

**Maddenin ana başlıkları:** Ayırca bakınız

**Komşu kavramlar:**

- [Kütle numarası](https://tr.wikipedia.org/wiki/K%C3%BCtle_numaras%C4%B1) — Kütle numarası, atom çekirdeğindeki proton ve nötron sayılarının toplamına, o atomun kütle numarası denir. "A" harfi ile gösterilir.
- [Atom çekirdeği](https://tr.wikipedia.org/wiki/Atom_%C3%A7ekirde%C4%9Fi) — Atom çekirdeği, atomun merkezinde yer alan, proton ve nötronlardan oluşan küçük ve yoğun bir bölgedir.
- [Enerji](https://tr.wikipedia.org/wiki/Enerji) — Fizikte enerji (Antik Yunanca ἐνέργεια (enérgeia) 'aktivite'den gelir), bir cisime veya fiziksel bir sisteme aktarılan, işin performansında ve ısı ve ışık biçiminde tanınabilen niceliksel özelliktir.
- [Aktiflenme enerjisi](https://tr.wikipedia.org/wiki/Aktiflenme_enerjisi) — Aktivasyon enerjisi, kimyasal bir tepkimenin gerçekleşebilmesi için aşılması gereken enerji değeri.
- [Nötron](https://tr.wikipedia.org/wiki/N%C3%B6tron) — Nötron, sembolü n veya n⁰ olan, bir atomaltı ve nötr bir parçacıktır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/N%C3%BCkleer_fisyon) · CC BY-SA 4.0 — Görsel: Created by Fastfission in Illustrator. The SVG code is valid. This… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nuclear_fission.svg)*

---

## 4. Çerenkov radyasyonu

![Çerenkov radyasyonu](../../assets/lessons/cherenkov_radiation.webp)

Çerenkov ışıması ya da Çerenkov radyasyonu elektrik yüklü bir parçacığın (elektron gibi) bir yalıtkan içerisinden bulunduğu ortamdaki ışık hızından daha büyük bir sabit hızda geçerken ortaya çıkan bir elektromanyetik ışımadır.

Elektrodinamik halihazırda vakum ortamında hareket eden ışığın hızının evrensel bir sabit olan "c" olduğunu söylese de; ışığın içinde ilerlediği ortama göre hızı "c"den daha düşük olabilir. Buna bir örnek olarak ışığın suyun içindeki hızını gösterebiliriz, 0.75c

Nükleer reaktörlerde veya parçacık hızlandırıcılarında; bundan daha hızlı (yine de c hızını aşamayacak kadar) parçacıklar elde edilebilinir. Çerenkov ışıması ise, bu şekilde bir dielektrik ortam (elektriksel olarak polarize edilebilen) içerisinde, ışığın o ortamdaki hızından daha hızlı giden yüklü bir parçacığın -ki genellikle elektrondur- ilerlemesi sonucu oluşur.

Nükleer reaktörlerdeki suda saçılan elektronun hızı, ışığın sudaki bağıl hızını geçtiğinde, uçağın ses duvarını geçmesi gibi elektronda ışık duvarını geçer. Reaktör kalbinden dışarıya doğru saçılan elektronlar maviye kayma denilen Doppler etkisini oluşturur. Nükleer reaktörlerin karakterisitik mavi ışığının kaynağı Çerenkov ışımasıdır. Adını, üzerinde ilk kez titizlikle çalışmış olan ve Nobel Ödüllü (1958) Rus bilim insanı Pavel Alekseyevich Cherenkov'dan almıştır.

P.A.Cherenkov 1934 yılında yaptığı gözlemde saydam bir ortam içindeki yayılma hızlarından büyük olan yüklü taneciklerin ortamda görünür bir ışık meydana getirdiğini söylemiştir. Bu olay radyoaktif bir kaynaktan çıkan yüksek enerjili taneciklerin, örneğin B-ışınları, cam veya mika gibi bir ortamdan geçmesinde rastlanabilir. I.M.FRANK ve I.E.

**Komşu kavramlar:**

- [Radyasyon](https://tr.wikipedia.org/wiki/Radyasyon) — Radyasyon veya ışınım, elektromanyetik dalgalar veya parçacıklar biçimindeki enerji yayımı ya da aktarımıdır. "Radyoaktif maddelerin alfa, beta, gama gibi ışınları yaymasına" veya "Uzayda yayılan herhangi bir…
- [Yalıtkan](https://tr.wikipedia.org/wiki/Yal%C4%B1tkan) — Dielektrik, bir elektrik akımı taşıyabilecek serbest elektronları olmayan, bir elektrik alanıyla kutuplanma özelliği taşıyan, elektrik iletkenliği sıfır veya çok zayıf olan cisim veya madde.
- [Vakum](https://tr.wikipedia.org/wiki/Vakum) — Vakum, içinde hiç atom ya da molekül bulunmayan boşluk.
- [Nükleer reaktör](https://tr.wikipedia.org/wiki/N%C3%BCkleer_reakt%C3%B6r) — Nükleer reaktör, zincirleme çekirdek tepkimesinin başlatılıp sürekli ve denetimli bir biçimde sürdürüldüğü aygıtlardır.
- [Ses duvarı](https://tr.wikipedia.org/wiki/Ses_duvar%C4%B1) — Ses duvarı (İngilizce: sound barrier veya sonic barrier), aerodinamik sürtünmedeki ani artış ve ses hızına yaklaşıldığında bir uçak veya başka bir nesnenin yaşadığı istenmeyen etkilerdendir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C3%87erenkov_radyasyonu) · CC BY-SA 4.0 — Görsel: Argonne National Laboratory · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Advanced_Test_Reactor.jpg)*

---

## 📝 Çalışma Soruları

1. **Nükleer reaktör** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Nükleer reaktör** maddesinin «Terminoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Nükleer reaktör** ile **Nükleer enerji** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Nükleer enerji santrali** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Nükleer enerji santrali** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Nükleer enerji santrali** ile **Nükleer fisyon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Nükleer fisyon** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Nükleer fisyon** maddesinin «Ayırca bakınız» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Nükleer fisyon** ile **Kütle numarası** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Çerenkov radyasyonu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Çerenkov radyasyonu** ile **Radyasyon** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Nükleer reaktör**, **Nükleer enerji santrali**, **Nükleer fisyon**, **Çerenkov radyasyonu** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Nükleer Enerji Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Nükleer Enerji Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Nükleer Enerji Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Nükleer Enerji Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Manyetik Sınırlamalı Nükleer Füzyon, Tokamak & Stellarator Plazma Dinamiği ve Lawson Kriteri](04_Arastirma_ve_Bitirme/arastirma_manyetik_sinirlamali_fuzyon_ve_tokamak_termodinamigi.md)
- [Lisansüstü ve Akademik Kariyer — Nükleer Enerji Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Nükleer Enerji Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
