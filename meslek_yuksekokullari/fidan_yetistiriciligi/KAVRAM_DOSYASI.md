[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Fidan Yetiştiriciliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Fidanlık** | Plant nursery | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Fide** | Seedling | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 149.821 |
| 3 | **Aşı** | Grafting | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 57.434 |
| 4 | **Ağaç dikimi** | Tree planting | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 9.931 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Fidan Yetiştiriciliği"])
    B --> K1["Fidanlık"]
    K1 -.-> K1_1("Fidan")
    K1 -.-> K1_2("Fide")
    B --> K2["Fide"]
    K2 -.-> K2_1("Tohum")
    K2 -.-> K2_2("Sporofit")
    B --> K3["Aşı"]
    K3 -.-> K3_1("Bitki")
    K3 -.-> K3_2("Dal")
    B --> K4["Ağaç dikimi"]
    K4 -.-> K4_1("Ağaç")
    K4 -.-> K4_2("Odun")
```

---

## 1. Fidanlık

![Fidanlık](../../assets/lessons/plant_nursery.webp)

Fidanlık, fidan, fide, bitkilerin çoğaltıldığı ve yetiştirildiği bir yerdir. Fidanlıklar güneş ışığı ve su kaynağına, besin maddeleri ile zengin topraklara sahip ve rüzgardan korunmuş alanlarda kurulmalıdır.

**Komşu kavramlar:**

- [Fidan](https://tr.wikipedia.org/wiki/Fidan) — Ağaç, genellikle odunsu bir gövdeye sahip, çok yıllık bir bitkidir.
- [Fide](https://tr.wikipedia.org/wiki/Fide) — Fide tohumdan bitki embriyosundan gelişen genç bir sporofittir.
- [Bitki](https://tr.wikipedia.org/wiki/Bitki) — Bitkiler, ağırlıklı olarak fotosentetik ökaryot canlılardır.
- [Güneş ışığı](https://tr.wikipedia.org/wiki/G%C3%BCne%C5%9F_%C4%B1%C5%9F%C4%B1%C4%9F%C4%B1) — Güneş ışığı ya da Güneş ışını, Güneş'ten gelen toplam elektromanyetik ışınımdır.
- [Su kaynağı](https://tr.wikipedia.org/wiki/Su_kayna%C4%9F%C4%B1) — Su kaynağı, örneğin içme suyu veya sulama suyu kaynağı olarak insanlar için yararlı olabilecek doğal su kaynaklarıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fidanl%C4%B1k) · CC BY-SA 4.0 — Görsel: C. G. P. Grey · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cutchogue_-_Oregon_Road_-_Plant_Nursery.jpg)*

---

## 2. Fide

![Fide](../../assets/lessons/seedling.webp)

Fide tohumdan bitki embriyosundan gelişen genç bir sporofittir. Fide gelişimi tohumun çimlenmesiyle başlar. Tipik bir genç fide üç ana bölümden oluşur: kök (embriyonik kök), hipokotil (embriyonik sürgün) ve kotiledonlar (tohum yaprakları). İki çiçekli bitki sınıfı (kapalı tohumlular), tohum yapraklarının sayılarıyla ayırt edilir: monokotiledonlar (monokotlar) bıçak şeklinde bir kotiledona sahipken, dikotiledonlar (dikotlular) iki yuvarlak kotiledona sahiptir.

Açık tohumlular daha çeşitlidir. Örneğin, çam fidelerinde sekiz taneye kadar kotiledon bulunur. Bazı çiçekli bitkilerin fidelerinde kotiledon yoktur. Bunların akotiledon olduğu söyleniyor.

**Komşu kavramlar:**

- [Tohum](https://tr.wikipedia.org/wiki/Tohum) — Tohum, koruyucu bir dış kaplama içine alınmış bir embriyonik bitkidir.
- [Sporofit](https://tr.wikipedia.org/wiki/Sporofit) — Bir sporofitPloitlik, bitki veya alglerin yaşam döngüsünde diploid çok hücreli bir evreleridir.
- [Çimlenme](https://tr.wikipedia.org/wiki/%C3%87imlenme) — Çimlenme, tohumda bulunan embriyonun uygun şartlar bulunca gelişerek ana bitkiye benzer bitkiyi vermek üzere tohumdan çıkarak serbest hale geçmesine denir.
- [Kapalı tohumlular](https://tr.wikipedia.org/wiki/Kapal%C4%B1_tohumlular) — Kapalı tohumlular, çiçekli bitkiler, anjiyospermler veya bilimsel ismiyle angiospermae ya da magnoliophyta; 64 takım, 416 familya ve bilinen yaklaşık 13,000 cins ve 300,000 tür ile kara bitkilerinin en çeşitli grubunu…
- [Açık tohumlular](https://tr.wikipedia.org/wiki/A%C3%A7%C4%B1k_tohumlular) — Açık tohumlular (Gymnospermae), çoğunlukla ağaç ya da ağaççık, seyrek de olsa çalı biçiminde olan bitkileri kapsayan taksonomik grup.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Fide) · CC BY-SA 4.0 — Görsel: Amphis · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Quercus_robur_-_sprouting_acorn.jpg)*

---

## 3. Aşı

![Aşı](../../assets/lessons/grafting.webp)

Aşılama, bitkilerde uygulanan eşeysiz bir üreme biçimidir. Çoğaltılması istenilen çeşitten, bir gözün ya da aşı kalemi adı verilen bir dal parçasının anaç adı verilen diğer bir bitki üzerine yerleştirilip tutturulmasıdır.

Meyve çeşitleri, genel olarak, tohumla üretildiklerinde çeşit niteliklerini kaybederek, yabanileşmeye doğru yönelmektedirler. Üreticiler, kalıtsal özelliklerin korunumu için, aşı yöntemi ile üretmek zorunda kalırlar. Üretilmesi istenilen, nitelikli, bol verimli ve hastalıklara dayanıklı meyve çeşitlerini, aşılamak yoluyla çoğaltmak olanağı sağlanmaktadır.

Bağ-bahçe tarımında kullanılan birçok aşılama biçimi vardır. Bunlardan en çok kullanılanları, göz ve kalem aşılarıdır.

### 🔎 Tarihi

Bitki aşılarının tarihi oldukça eskilere dayanır. MÖ 1000'li yılların Çin kaynaklarında ağaç aşılamanın bilindiğine ve sanatsal amaçlar için kullanıldığına dair bilgiler vardır. Aristo'un yazılarında Antik Yunanistan'da aşılama konusunda önemli bir bilgi birikimi olduğundan bahsedilir.

### 🔎 Göz aşıları

Göz aşıları, meyve ağaçlarının çoğaltılmasında kalem aşılarına oranla daha çok uygulanmaktadır. Göz aşıları, küçük fidanlarda kullanılmaktadır. Yapıldıkları zamana göre biri sürgün (yaprak aşısı), diğeri de durgun aşı olmak üzere ikiye ayrılır:

Sürgün göz aşısında, göz anaca takıldığı yıl uyanır ve aynı yıl sürgün verir. Aşıya, yerine göre, Mayıs sonu veya Haziranın ilk haftalarında başlanır ve Temmuza kadar devam edilir. Aşı sürgünlerinin, kışın şiddetli soğuklardan zarar görmeleri tehlikesi vardır. Onun için, sürgün göz aşısı, kışları ılık geçen yerlerde yapılır.

Durgun göz aşılarında; anaç üzerine takılan göz, aynı yıl tutar, fakat kışa girildiğinden uyanmayıp, ertesi ilkbaharda sürer. Daha çok, kışları soğuk geçen yerlerde uygulanır. Durgun göz aşısı, yaz sonlarında (Ağustos-Eylül) yapılır.

**Maddenin ana başlıkları:** Tarihi · Göz aşıları · Kalem aşıları

**Komşu kavramlar:**

- [Bitki](https://tr.wikipedia.org/wiki/Bitki) — Bitkiler, ağırlıklı olarak fotosentetik ökaryot canlılardır.
- [Dal](https://tr.wikipedia.org/wiki/Dal) — Derinlemesine Araştırma Laboratuvarı (DAL): 12 Eylül Darbesi sonrası dönemde Ankara Emniyet Müdürlüğü içinde "D Grubu" olarak anılan siyasi şube
- [Meyve](https://tr.wikipedia.org/wiki/Meyve) — Botanikte meyve çiçeklenmeden sonra yumurtalıktan oluşan, çiçekli bitkilerde (anjiyosperm olarak da bilinir) tohum taşıyan yapıdır.
- [Bahçe](https://tr.wikipedia.org/wiki/Bah%C3%A7e)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/A%C5%9F%C4%B1_%28botanik%29) · CC BY-SA 4.0 — Görsel: No machine-readable author provided. Kobako assumed (based on… · CC BY-SA 2.5 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Zweij%C3%A4hrige-Gei%C3%9Ffu%C3%9Fveredelu.jpg)*

---

## 4. Ağaç dikimi

![Ağaç dikimi](../../assets/lessons/tree_planting.webp)

Ağaç dikimi, genellikle arborikültür, odun üretimi, toprak ıslahı veya peyzaj amacıyla ağaç fidelerinin dikilmesi işlemidir. Ağaçlar, hava kalitesini, iklimi iyileştirerek, suyu muhafaza ederek, toprağı koruyarak ve yaban hayatını destekleyerek uzun süreler boyunca çevrelerine katkıda bulunur. Fotosentez işlemi sırasında ağaçlar karbondioksit alır ve oksijen üretir.

**Komşu kavramlar:**

- [Ağaç](https://tr.wikipedia.org/wiki/A%C4%9Fa%C3%A7) — Ağaç, genellikle odunsu bir gövdeye sahip, çok yıllık bir bitkidir.
- [Odun](https://tr.wikipedia.org/wiki/Odun) — Odun, ağaçlardan yakıt için toplanan ve kullanılan herhangi bir ahşap malzemedir.
- [Toprak ıslahı](https://tr.wikipedia.org/wiki/Toprak_%C4%B1slah%C4%B1) — Toprak ıslahı, okyanus ile nehir ya da göl yataklarında yeni bir toprak arazi oluşturma sürecidir.
- [Peyzaj](https://tr.wikipedia.org/wiki/Peyzaj) — Peyzaj, belirli bir coğrafi alanın doğal ve insan faaliyetleri sonucunda oluşmuş özelliklerinin bir arada meydana getirdiği çevresel bütündür.
- [Fide](https://tr.wikipedia.org/wiki/Fide) — Fide tohumdan bitki embriyosundan gelişen genç bir sporofittir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/A%C4%9Fa%C3%A7_dikimi) · CC BY-SA 4.0 — Görsel: Dewi · CC BY-SA 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Tree_planting_-_geograph.org.uk_-_389349.jpg)*

---

## 📝 Çalışma Soruları

1. **Fidanlık** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Fidanlık** ile **Fidan** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Fide** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Fide** ile **Tohum** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
5. **Aşı** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
6. **Aşı** maddesinin «Tarihi» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
7. **Aşı** ile **Bitki** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
8. **Ağaç dikimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
9. **Ağaç dikimi** ile **Ağaç** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Fidanlık**, **Fide**, **Aşı**, **Ağaç dikimi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Fidan Yetiştiriciliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Fidan Yetiştiriciliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Fidan Yetiştiriciliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Fidan Yetiştiriciliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Fidan Yetiştiriciliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Fidan Yetiştiriciliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Fidan Yetiştiriciliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
