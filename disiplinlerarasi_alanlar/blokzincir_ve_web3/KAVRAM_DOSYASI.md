[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Blokzincir ve Web3 — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Blok zinciri** | Blockchain | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 110.877 |
| 2 | **Bitcoin** | Bitcoin | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Ethereum** | Ethereum | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | — |
| 4 | **Merkle ağacı** | Merkle tree | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 3.803 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Blokzincir ve Web3"])
    B --> K1["Blok zinciri"]
    K1 -.-> K1_1("Kriptografi")
    K1 -.-> K1_2("Kayıt")
    B --> K2["Bitcoin"]
    K2 -.-> K2_1("Satoshi Nakamoto")
    K2 -.-> K2_2("Kripto para")
    B --> K3["Ethereum"]
    K3 -.-> K3_1("Kripto para")
    K3 -.-> K3_2("Blok zinciri")
    B --> K4["Merkle ağacı"]
    K4 -.-> K4_1("Büyük veri")
    K4 -.-> K4_2("Merkle İmza Algoritması")
```

---

## 1. Blok zinciri

![Blok zinciri](../../assets/lessons/blockchain.webp)

Blok zinciri, blokzincir ya da özgün İngilizce tabiriyle blockchain, kriptografi kullanılarak bağlanan ve güvenli hale getirilen, bloklar adı verilen, sürekli büyüyen bir kayıt listesidir.

"Bilgisayar (düğüm (node)) bir kayıt listesi (muhasebe defteri - ya da orijinal tabirle ledger) barındırdığını varsayalım. İki müfettiş (PoW kullanıldığında madenci düğümler) onlar da ayni dosyanın birer kopyasını kendi bilgisayarlarında (yani dosya merkezsiz / dağınık) barındırıyor olsunlar. Sen bir para devir işlemi yaptığında bilgisayarın, bu iki müfettişlerin ikisine birden, aynı anda, onları bilgilendiren birer e-posta yollar. Her müfettiş aceleyle harekete geçer ve hem bu işlem için, hem de müfettiş ücretinin kripto para olarak ödenebilmesi için yeterli bakiye olup olmadığını kontrol eder. Bu işi ilk başaran "herkese cevap ver" düğmesine basar ve kontrolü nasıl yaptığını anlatan bir belgeyi (ispatlanmış emek) cevaba ekler. Eğer diğer müfettiş de onay verirse herkes kayıt listelerini yeni durumu yansıtacak şekilde günceller."

Her blok tipik olarak işlem verilerini, önceki blokun bir kriptografik hash fonksiyonunu 'nu, bir zaman damgasını içerir. Tasarım gereği, bir blok zinciri, kayıtların sonradan değiştirilmesine dirençlidir. Kullanılan kayıt listesi, “iki taraf arasındaki işlemleri verimli, doğrulanabilir ve kalıcı bir şekilde kaydedebilen açık, dağıtılmış bir defterdir”. Dağıtılmış bir defter olarak kullanmak için, bir blok zinciri tipik olarak, topluca bir protokole bağlı düğümler arası iletişim ve yeni blokları onaylamak için bir eşler arası (peer-to-peer) ağ tarafından yönetilir.

### 🔎 Tarihi

Kriptograf David Chaum, ilk olarak 1982 tarihli "Karşılıklı Şüpheli Gruplar Tarafından Kurulan, Korunan ve Güvenilen Bilgisayar Sistemleri" adlı tezinde blockchain benzeri bir protokol önerdi.

Kriptografik olarak güvenli bloklar zincirindeki ilk çalışma 1991 yılında Stuart Haber ve W. Scott Stornetta tarafından açıklanmıştır. 1992 yılında Bayer, Haber ve Stornetta, Merkle ağaçlarını tasarıma dahil etti ve bu da birkaç belgenin bir blok halinde toplanmasına olanak sağlayarak verimliliğini artırdı. (bkz: Merkle tree)

İlk blok zincir 2008 yılında Satoshi Nakamoto olarak bilinen bir kişi (veya bir grup insan) tarafından kavramsallaştırılmıştır. Nakamoto tarafından ertesi yıl, kripto-para birimi bitcoin'in çekirdek bir bileşeni olarak uygulandı ve burada ağdaki tüm işlemler için kamu defteri olarak görev yaptı.

### 🔎 Yapı

Bir blok zinciri, birçok bilgisayardaki işlemleri kaydetmek için kullanılan merkezi olmayan, dağıtılmış ve halka açık bir dijital defterdir. Böylece, tüm sonraki blokların değişmesi ve ağın anlaşılması dışında kayıt geriye dönük olarak değiştirilemez. Bu, katılımcıların işlemleri ucuza doğrulamasına ve denetlemesine izin verir. Bir blok zincir veritabanı, bir peer-to-peer ağı ve dağıtılmış zaman damgası sunucusu kullanılarak bağımsız olarak yönetilir. Toplu öz çıkarlarla desteklenen kitle işbirliği ile doğrulanırlar. Sonuç, katılımcıların veri güvenliği konusundaki belirsizliğinin marjinal olduğu sağlam bir iş akışıdır. Bir blok zinciri kullanımı, dijital bir varlıktan sonsuz yeniden üretilebilirlik özelliğini kaldırır. Her bir birim değerinin sadece bir kez aktarıldığını ve double spending 'in uzun süredir devam eden problemini çözdüğünü doğrular.

**Maddenin ana başlıkları:** Tarihi · Yapı · Kullanımlar · Blok zincir çeşitleri · Çalışma

**Komşu kavramlar:**

- [Kriptografi](https://tr.wikipedia.org/wiki/Kriptografi) — Kriptografi, kriptoloji ya da şifreleme (Eski Yunancadan: κρυπτός, romanlaştırılmış: kryptós "gizli, saklı" ve γράφειν graphein, "yazma" veya -λογία -logia, "çalışma"), okunabilir durumdaki bir verinin içerdiği…
- [Kayıt](https://tr.wikipedia.org/wiki/Kay%C4%B1t) — Kayıt, verilerin bir biçimden diğerine dönüştürülerek belirli bir veri depolama aygıtında saklanması işlemidir.
- [Bilgisayar](https://tr.wikipedia.org/wiki/Bilgisayar) — Bilgisayar, aritmetik veya mantıksal işlem dizilerini (berim) otomatik olarak yürütmek üzere programlanabilen dijital bir elektronik makinedir.
- [Madenci](https://tr.wikipedia.org/wiki/Madenci) — Madenci, maden ocaklarında çalışan işçi.
- [E-posta](https://tr.wikipedia.org/wiki/E-posta) — e-posta ya da e-mail, İnternet üzerinden gönderilen dijital mektup.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Blok_zinciri) · CC BY-SA 4.0 — Görsel: Alexandr Gromov · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%9E%D0%B1%D0%BE%D1%80%D1%83%D0%B4%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5_HashCoins.jpg)*

---

## 2. Bitcoin

![Bitcoin](../../assets/lessons/bitcoin.webp)

Bitcoin, Satoshi Nakamoto adını kullanmış bilinmeyen bir kişi veya grup tarafından 2008'de icat edilmiş bir kripto paradır. 2009'da bir açık kaynak kodlu yazılım olarak piyasaya sürüldüğünde insanlar tarafından kullanılmaya başlandı. Herhangi bir merkez bankasına veya tek bir yöneticiye bağlı olmamasıyla da bilinen Bitcoin, aracılara ihtiyaç duyulmadan Bitcoin ağında kullanıcıdan kullanıcıya transfer edilebilen, merkezi olmayan bir dijital para birimidir. İşlemler, kriptografi yoluyla düğümler tarafınca doğrulanır ve blok zinciri adı verilen halka açık bir ana deftere kaydedilir. El Salvador, 8 Haziran 2021 tarihinde senatodan geçen tasarı sayesinde Bitcoin'i resmi para birimi ilan etmiştir.

ABD başkanlık seçim sonuçlarının netleşmesi, Donald Trump'ın yedi kritik eyaleti kazanması ve Kongre'de çoğunluğu elde etmesiyle Bitcoin yine rekor tazeledi. Haftaya 80 bin doları aşarak başlayan Bitcoin'in değeri 87 bin doların üzerine çıktı. Bitcoin bu yıl yüzde 80'den fazla değerlendi. Seçim öncesinde Trump, bir Bitcoin stoğu oluşturmayı ve mali kurumlara, dijital varlıklara olumlu bakan kişilerin atanacağını söylemişti.

### 🔎 Tarihçe

Bütün devrimsel teknolojilerde olduğu gibi Bitcoin öncülleri ve oluşturucusunun makalesinde atıfta bulunduğu kaynaklar vardır. Wei Dai B-Cash, Nick Szabo BitGold, David Chaum Digicash'ı dijital paraların en ilkel ve devletler tarafından engellenen ilk versiyonlarıdır. Satoshi Nakamoto öncüllerinin yaşadığı bu olumsuz deneyimlerden dolayı kimliğini gizli tutmayı başarmıştır.

Bitcoin ağı 3 Ocak 2009'da hayata geçmiştir. Makalenin yazarı Satoshi Nakamoto'dur. Gerçek ismi, mahlası veya bir ekibe ait unvan olduğu konusunda tartışmalar vardır. Üretilebilecek en fazla Bitcoin sayısı genesis blokta belirtilerek 21 milyonla sınırlandırılmıştır. İlk Bitcoin transferi Satoshi Nakamoto'ya geliştirmesi için ona yardım sağlayan kriptograf Hal Finney arasında gerçekleşmiştir. İlk alışveriş 22 Mayıs 2010 tarihinde 10.000 Bitcoin karşılığında pizza alımı ile gerçekleşmiştir.

### 🔎 Teknoloji

Herhangi bir merkezden üretilmeyen Bitcoin, BitTorrent ağlarına benzer şekilde noktadan noktaya dağıtık bir ağ özelliği gösterir. Bu ağda gerçekleşen işlemler diğer noktalara hızla ulaşır, böylece hangi adresten hangi adrese işlem yapıldığı kayıtlara geçer. Toplanan kayıtlar, blok adı verilen yapıların içinde yer alır. Her bir blok üzerinde yüksek işlem gücü gerektiren bir hash algoritması uygulanarak, belli bir sıfır sayısıyla başlayan ifadenin bulunması istenir. Yaklaşık 10 dakikada bire tekabül eden bu işlemi gerçekleştiren ilk kullanıcıya sıfırdan 50 BTC (şu anda 6.25 BTC) ödül olarak verilir. Böylece Bitcoin'ler emisyona sürülmüş olur. Her bir blok kendisinden önce gelen son bloğun da hash ifadesini içerir. Böylece bozulması oldukça zor (%51 saldırısı hariç) bir blok zinciri oluşur. Bundaki amaç da, çifte harcamayı önlemek ve gönderimleri kayıt altında tutmaktır.

**Maddenin ana başlıkları:** Tarihçe · Teknoloji · Ekonomi · Hukuki durumu, vergi ve yönetmelik · Suç Aktiviteleri · Güvenlik · Blok zincirindeki veri · Medya ve Eğlence

**Komşu kavramlar:**

- [Satoshi Nakamoto](https://tr.wikipedia.org/wiki/Satoshi_Nakamoto) — Satoshi Nakamoto, Bitcoin'in yaratıcısı olarak bilinen kişiye veya gruba verilen takma isimdir.
- [Kripto para](https://tr.wikipedia.org/wiki/Kripto_para) — Kripto para veya kısaca kripto (Antik Yunancadan, κρυπτός, kruptós, lit. "gizlenmiş, şifreli"), bir değişim aracı olarak çalışmak üzere, işlemleri güvence altına almak için matematiğin bir dalı olan kriptografi…
- [Açık kaynak kodlu yazılım](https://tr.wikipedia.org/wiki/A%C3%A7%C4%B1k_kaynak_kodlu_yaz%C4%B1l%C4%B1m) — Açık kaynak yazılım ya da açık kaynak kodlu yazılım, telif hakkı sahibinin kullanıcılara yazılımı ve kaynak kodunu herhangi bir amaç için kullanma, inceleme, değiştirme ve dağıtma haklarını verdiği bir lisans…
- [Merkez bankası](https://tr.wikipedia.org/wiki/Merkez_bankas%C4%B1) — Merkez bankası (rezerv bankası, para otoritesi), bir ülkenin ya da ülkeler grubunun para politikasından sorumlu kurumdur.
- [Kriptografi](https://tr.wikipedia.org/wiki/Kriptografi) — Kriptografi, kriptoloji ya da şifreleme (Eski Yunancadan: κρυπτός, romanlaştırılmış: kryptós "gizli, saklı" ve γράφειν graphein, "yazma" veya -λογία -logia, "çalışma"), okunabilir durumdaki bir verinin içerdiği…

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Bitcoin) · CC BY-SA 4.0 — Görsel: Bitcoin Developers · MIT · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Bitcoin-core-v0.10.0.png)*

---

## 3. Ethereum

![Ethereum](../../assets/lessons/ethereum.webp)

Ethereum, ERC-20 kod sistemi sayesinde birçok kripto para biriminin altyapısını oluşturan merkeziyetsiz ve açık kaynak kodlu bir blok zinciridir. Ethereum blok zincirinin kurumsal kripto para birimi ise Ether'dir. Ether, Bitcoin'den sonra en büyük piyasa değerine sahip sanal paradır.

Ethereum, 2013 yılının sonlarında kripto para araştırmacısı ve programcısı Vitalik Buterin tarafından yeni nesil bir blok zinciri olarak önerilmiştir. Ethereum'un geliştirilmesi için gereken maddi kaynak 2014 Temmuz ve Ağustos aylarında kitle fonlaması yöntemiyle internet üzerinden toplanmıştır. Ethereum, 30 Temmuz 2015'te, 11.9 milyon sanal birime karşılık gelecek şekilde “ön madencilik” yöntemiyle hayata geçirilmiştir.

Ether ya da kısa adıyla ETH, Ethereum platformu tarafından üretilen kripto para birimidir. Ether, kripto cüzdanlar arasında takas edilebilir ve madencilik hesaplamalarını karşılamak için kullanılabilir. Ethereum, merkeziyetsiz Turing sanal makinesinin [Ethereum Virtual Machine (EVM)] kullanımına olanak verir. Bu sanal makine komutları uluslararası internet ağını kullanarak çalıştırabilir. “Gas”, kendi içinde fiyat hesaplama mekanizmasıdır, spam riskini azaltmak ve kaynakları İnternete yüklemek için kullanılır.

2016 yılında, DAO projesinin çöküşünün sonucu olarak, Ethereum 2 farklı blok zincire ayrılmıştır. Yeni oluşan versiyon Ethereum (ETH) olarak bilinmektedir. Platformun özgün sürümü ise Ethereum Classic (ETC) adıyla yoluna devam etmiştir. Ethereum'un piyasa değeri 2017 yılında %13,000 büyümüştür.

Ocak 2016 itibarıyla, Ethereum protokolü saniyede 25 işlem yapabilir hale gelmiştir. 19 Aralık 2016'da ise Ethereum ilk defa bir gün içinde bir milyon işlemi aşmıştır.

### 🔎 Etimoloji

Vitalik Buterin, Ethereum adını bilimkurgu romanlarından esinlenerek seçmiştir. O bu hususta şunları söylemektedir:Bu ismi gördüğümde fark ettim ki, diğer alternatif isimlere göre bu ad bana çok daha güzel gelmişti. Bu durumun Ethereum kelimesinin kulağa güzel gelmesi ve "ether" kelimesini içermesinden dolayı olduğunu düşünüyorum. Ether, evrene nüfuz eden ve ışığın hareket etmesini sağlayan teorik bir olgudur.

### 🔎 Tarih

Vitalik Buterin, Ethereum'u piyasaya sürme sürecinden önce Bitcoin'in kripto paralarla ilgili kuramsal bir altyapı oluşturmaktan uzak olduğunu düşünmüştür. İşte bu görüş Ethereum'un ortaya çıkmasını sağlamıştır.

Ethereum'un oluşturulma sürecinde çalışan kişiler Vitalik Buterin, Mihai Alisie, Anthony Di Iorio ve Charles Hoskinson'dur. Ethereum projesinin resmi olarak geliştirilmesi 2014 yılının başlarına tekabül etmektedir. Geliştirme aşamasından sonra blok zincirin işlerliğini sağlamak üzere kâr amacı gütmeyen, Ethereum Vakfı kurulmuştur. Ethereum'a ilk sermaye girişleri 2014 yılının temmuz ayında çevrimiçi talep toplama yöntemiyle sağlanmıştır. Bu noktada Ether alımları Bitcoin ile takas yolu ile yapılmıştır.

Mart 2017'de, çeşitli blok zincir kuruluşları, araştırma grupları ve 500 firma temsilcisi Kurumsal Ethereum İttifakı'nı desteklediğini açıklamıştır.

**Maddenin ana başlıkları:** Etimoloji · Tarih · Ether · Akıllı sözleşmeler · Ethereum forkları

**Komşu kavramlar:**

- [Kripto para](https://tr.wikipedia.org/wiki/Kripto_para) — Kripto para veya kısaca kripto (Antik Yunancadan, κρυπτός, kruptós, lit. "gizlenmiş, şifreli"), bir değişim aracı olarak çalışmak üzere, işlemleri güvence altına almak için matematiğin bir dalı olan kriptografi…
- [Blok zinciri](https://tr.wikipedia.org/wiki/Blok_zinciri) — Blok zinciri, blokzincir ya da özgün İngilizce tabiriyle blockchain, kriptografi kullanılarak bağlanan ve güvenli hale getirilen, bloklar adı verilen, sürekli büyüyen bir kayıt listesidir.
- [Bitcoin](https://tr.wikipedia.org/wiki/Bitcoin) — Bitcoin, Satoshi Nakamoto adını kullanmış bilinmeyen bir kişi veya grup tarafından 2008'de icat edilmiş bir kripto paradır.
- [Vitalik Buterin](https://tr.wikipedia.org/wiki/Vitalik_Buterin) — Vitaly Dmitriyevich "Vitalik" Buterin (Rusça: Виталий Дмитриевич Бутерин) Ethereum'un ve Bitcoin Magazine'in kurucu ortağı olan Rus asıllı Kanadalı bilgisayar programcısı, girişimci ve kripto-hayırsever.
- [Ethereum Classic](https://tr.wikipedia.org/wiki/Ethereum_Classic) — Ethereum Classic, akıllı sözleşme işlevselliğine sahip açık kaynaklı, blok zinciri tabanlı dağıtılmış bir bilgi işlem platformudur.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Ethereum) · CC BY-SA 4.0 — Görsel: Ethereum Foundation · CC BY 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Eth-diamond-(color).svg)*

---

## 4. Merkle ağacı

![Merkle ağacı](../../assets/lessons/merkle_tree.webp)

Kriptografi ve bilgisayar bilimlerinde, Hash ağacı ya da Merkle ağacında her yaprak düğümü veri blokunun özet değerini, her yaprak olmayan düğüm ise kendi alt düğümlerinin kriptografik özet değerlerini içerir. Merkle ağacı büyük veri yapılarının verimli ve güvenli bir şekilde doğrulanmasını sağlar. Merkle ağaçları, özet listeleri ve özet zincirlerinin genelleştirilmiş halidir. Aynı isimdeki Merkle İmza Algoritması, Merkle özet değeri ağacını kullanmaktadır.

Bir yaprak düğümün verilen Merkle ağacının bir parçası olduğunu göstermek için, ağaçtaki yaprak düğümü sayısının logaritması kadar bir takım hesaplama yapılması gerekmektedir; bu da yaprak düğümü sayısı kadar işlem gerektiren özet listeleriyle çelişir.

Merkle ağacı kavramı adını 1979 yılında Ralph Merkle'in patentiyle almıştır.

### 🔎 Kullanım

Merkle ağaçları bilgisayarlar arası transfer edilen ya da bilgisayarlarda saklanan, işlenen her türlü verinin doğrulanmasında kullanılabilir. Kişiden kişiye (P2P) ağlarda alınan veri bloklarının hasarsız, değiştirilmemiş ve hatta sahte olup olmadığını anlamamıza yardımcı olurlar.

Merkle ağaçları kriptografik hash fonksiyonlarında kullanılmaktadır. Merkle ağaçları aynı zamanda IPFS, Btrfs ve ZFS dosya sistemlerinde (veri bozulmalarını saymak için), Dat protokolünde, Apache Wave protokolünde, Git ve Mercurial dağıtık versiyon kontrol sistemlerinde, Tahoe-LAFS yedek sisteminde, Zeronet, Bitcoin ve Ethereum P2P ağlarında, seritfika şeffaflığı sisteminde ve Apache Cassandra, Riak, Dynamo gibi birçok NoSql sisteminde kullanılmaktadır.

### 🔎 Genel bakış

Merkle ağaçları bir dosya veya dosya grubu örneğinde olduğu gibi yaprakları veri bloklarının özeti olan bir özet ağacıdır. Ağaçta bulunan düğümler altlarındaki kendi ilgili çocuklarının özet değerleri alınmış halidir. Örneğin, resimde görüldüğü gibi özet değeri 0, altından barındırdığı özet değeri 0-0 ve özet değeri 0-1 birleşiminin özet değerinin hesaplanması sonucudur. Yani, + işaretinin birleştirme olduğu özet 0 = özet(özet 0-0 + özet 0-1) ifadesi ile anlatımı ifade edebiliriz.

Çoğu Merkle ağacı uygulaması ikilidir (her düğüm altındaki iki alt düğüm); ancak her düğümün altında çok daha fazla alt düğümde kullanılabilir.

Genellikle, özet değeri için SHA-2 gibi bir kriptografik özet fonksiyonu kullanılır. Merkle ağacı yalnızca istem dışı hasarlara karşı korunması gerekiyorsa, CRC’ler gibi daha az güvenli checksumlar kullanılabilir.

**Maddenin ana başlıkları:** Kullanım · Genel bakış · Başvurular

**Komşu kavramlar:**

- [Büyük veri](https://tr.wikipedia.org/wiki/B%C3%BCy%C3%BCk_veri)
- [Merkle İmza Algoritması](https://tr.wikipedia.org/wiki/Merkle_%C4%B0mza_Algoritmas%C4%B1) — Merkle imzası, anahtarlama ağaçları ve sayısal imza şemalarını birleştiren bir veri doğrulama yapısıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Merkle_a%C4%9Fac%C4%B1) · CC BY-SA 4.0 — Görsel: Azaghal · CC0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hash_Tree.svg)*

---

## 📝 Çalışma Soruları

1. **Blok zinciri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Blok zinciri** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Blok zinciri** ile **Kriptografi** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Bitcoin** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Bitcoin** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Bitcoin** ile **Satoshi Nakamoto** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Ethereum** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Ethereum** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Ethereum** ile **Kripto para** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Merkle ağacı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Merkle ağacı** maddesinin «Kullanım» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Merkle ağacı** ile **Büyük veri** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Blok zinciri**, **Bitcoin**, **Ethereum**, **Merkle ağacı** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Blokzincir ve Web3 Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Blokzincir ve Web3: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Blokzincir ve Web3: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Blokzincir ve Web3: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Sıfır Bilgi İspatları (zk-SNARKs & zk-STARKs), PLONK Mimarisi ve zk-Rollup Ölçeklemesi](04_Arastirma_ve_Bitirme/arastirma_sifir_bilgi_ispatlari_zk_snark_ve_rolluplar.md)
- [Lisansüstü ve Akademik Kariyer — Blokzincir ve Web3: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Blokzincir ve Web3: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
