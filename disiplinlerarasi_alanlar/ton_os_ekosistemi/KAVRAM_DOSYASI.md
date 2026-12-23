[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 TON OS Ekosistemi — Kavram Dosyası

> Bu dosya bölümün 1 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Kripto para cüzdanı** | Cryptocurrency wallet | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["TON OS Ekosistemi"])
    B --> K1["Kripto para cüzdanı"]
    K1 -.-> K1_1("Kripto para")
    K1 -.-> K1_2("Para")
```

---

## 1. Kripto para cüzdanı

![Kripto para cüzdanı](../../assets/lessons/cryptocurrency_wallet.webp)

Kripto para cüzdanı, internet üzerinde bir dijital para olarak kabul edilen Bitcoin ile hayatımızda yerini almıştır. Kripto para cüzdanları, halka açık ve özel anahtarları depolayan, kripto para transferine izin veren fiziksel, yazılım veya donanım araçlardır. Halka açık anahtar, tıpkı bankalar aracılığı ile verilen IBAN benzeri, kullanıcıların ödeme kabul etmek için kullanabileceği rakam ve sayılardan oluşan bir adrestir. Halka açık ve özel anahtarlar, blokzincir üzerinde bir kullanıcı hesap kimliğidir. Bu kimlik sayesinde kişiler P2P (Peer to Peer) eşler arası iletişim sağlayarak birbirlerine dijital varlık (para) olarak bilinen Bitcoin vb. diğer kripto para transferlerini gerçekleştirebilir. Özel anahtar, yazılım cüzdanlar ve donanım cüzdanlar gibi farklı kripto para cüzdanı türlerinde depolanır. Bu cüzdanlar kullanıcının özel anahtarı ile blok zincir üzerinde transfer işlemlerini gerçekleştirmesini sağlar. Bitcoin ağında onaylanan transferleri geri çevirmek mümkün değildir. Ancak henüz madenciler tarafından onaylanmamış transferler daha yüksek transfer ücreti ile çifte harcama yapılarak geri çevrilebilir.

### 🔎 Sıcak ve soğuk cüzdan

İnternete bağlı kripto para cüzdanlarına sıcak cüzdan adı verilir. Kağıt cüzdan ile Bitcoin adresine Bitcoin gönderilebilir ve harcamak istenilen özel anahtar, bir Bitcoin cüzdanına aktarılabilir. Kripto para saklamak için kullanabilecek birçok masaüstü ve mobil cüzdanlar bulunmaktadır. Bu cüzdanlar seçilirken güvenirlik, hacim, miktar gibi birçok şeylere dikkat edilmelidir.

Bitcoin, Ripple, Litecoin, Ethereum ve Bitcoin Cash gibi önde gelen kripto varlık cüzdan anahtarlarının internete bağlı olmayan donanımsal bir cihaz içerisinde saklanması yöntemi ise soğuk cüzdan olarak adlandırılır. Soğuk cüzdanlar internet erişimi olmaması nedeniyle sıcak cüzdana göre daha güvenlidir. Soğuk cüzdan oluşturmak için herhangi bir kripto para biriminin cüzdan adresini oluşturmak ve bilgileri internet ortamından arındırılmış bir cihaz içerisinde saklamak gerekir.

**Maddenin ana başlıkları:** Sıcak ve soğuk cüzdan

**Komşu kavramlar:**

- [Kripto para](https://tr.wikipedia.org/wiki/Kripto_para) — Kripto para veya kısaca kripto (Antik Yunancadan, κρυπτός, kruptós, lit. "gizlenmiş, şifreli"), bir değişim aracı olarak çalışmak üzere, işlemleri güvence altına almak için matematiğin bir dalı olan kriptografi…
- [Para](https://tr.wikipedia.org/wiki/Para) — Para, mal ve hizmetlerin değiş-tokuşu için kullanılan araçlardan en yaygın olanı.
- [Bitcoin](https://tr.wikipedia.org/wiki/Bitcoin) — Bitcoin, Satoshi Nakamoto adını kullanmış bilinmeyen bir kişi veya grup tarafından 2008'de icat edilmiş bir kripto paradır.
- [IBAN](https://tr.wikipedia.org/wiki/IBAN) — IBAN (International Bank Account Number), para transferlerinin yanlış hesap numaralarına yapılmasını önlemek amacıyla ilk olarak Avrupa Birliği ülkelerinde ortaya çıkmış bir hesap numarası standardıdır.
- [P2p](https://tr.wikipedia.org/wiki/P2p) — Eşten eşe ya da eşlerarası, İngilizcesiyle Peer-to-peer (P2P), iki veya daha fazla istemci arasında veri paylaşmak için kullanılan bir ağ protokolüdür.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Kripto_para_c%C3%BCzdan%C4%B1) · CC BY-SA 4.0 — Görsel: FlippyFlink · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:An_actual_Bitcoin_transaction_from_the_Kraken_cryptocurrency_exchange_to_a_hardware_LedgerWallet.jpg)*

---

## 📝 Çalışma Soruları

1. **Kripto para cüzdanı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Kripto para cüzdanı** maddesinin «Sıcak ve soğuk cüzdan» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Kripto para cüzdanı** ile **Kripto para** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — TON OS Ekosistemi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — TON OS Ekosistemi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — TON OS Ekosistemi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — TON OS Ekosistemi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — TON OS Ekosistemi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — TON OS Ekosistemi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — TON OS Ekosistemi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
