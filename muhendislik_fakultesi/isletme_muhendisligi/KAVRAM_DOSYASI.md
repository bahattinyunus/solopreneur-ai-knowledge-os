[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 İşletme Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Mühendislik yönetimi** | Engineering management | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 1.304.414 |
| 2 | **Tedarik zinciri** | Supply chain | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 379.878 |
| 3 | **Proje yönetimi** | Project management | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 152.967 |
| 4 | **Yöneylem araştırması** | Operations research | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 1.992.060 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["İşletme Mühendisliği"])
    B --> K1["Mühendislik yönetimi"]
    K1 -.-> K1_1("Endüstri mühendisliği")
    K1 -.-> K1_2("Sistem mühendisliği")
    B --> K2["Tedarik zinciri"]
    K2 -.-> K2_1("Ürün")
    K2 -.-> K2_2("Hizmet")
    B --> K3["Proje yönetimi"]
    K3 -.-> K3_1("Proje")
    K3 -.-> K3_2("Esneklik")
    B --> K4["Yöneylem araştırması"]
    K4 -.-> K4_1("İngilizce")
    K4 -.-> K4_2("Algoritma")
```

---

## 1. Mühendislik yönetimi

![Mühendislik yönetimi](../../assets/lessons/engineering_management.webp)

Mühendislik Yönetimi, mühendislik ilkelerinin iş dünyasına ve örgütsel pratiklere uygulanmasıyla ilgili çok disiplinli bir alandır.

Mühendislik Yönetimi, mühendisliğin teknolojik problem çözme becerisini ve kompleks işletmeleri fikirden sonuca götürmek için yönetimin organizasyonel, yönetimsel ve planlama becerilerini bir araya getiren bir meslektir. Mühendislik yönetimi yüksek lisansı bazen mühendislik yönetimi alanında kariyer yapmak isteyen ve nitelik kazanmak isteyen profesyoneller tarafından İşletme Yönetimi Yüksek Lisansı (MBA) ile karşılaştırılır.

Mühendislik yönetimi Endüstri Mühendisliği / Sistem Mühendisliği tekniğinden ve araçlarından faydalanır. Başarılı mühendislik yöneticileri olmak için genel olarak iş, yönetim ve mühendislikte eğitim ve tecrübe gerekir. Teknik olarak beceriksiz yöneticiler teknik ekiplerinin desteğinden mahrum olma, ticari olmayan yöneticiler ise piyasa ekonomisinde ticari sezgiden yoksun olma eğilimindedirler. Mühendislik yöneticileri büyük ölçüde girişimcilik ruhu olmayan mühendisleri yönetirler, bu nedenle mühendislik yöneticilerinin koçluk, rehberlik ve teknik uzmanları motive eden beceriye ihtiyaçları vardır. İmalat firmalarına katılan mühendislik uzmanları bir süre sonra kendiliğinden mühendislik yöneticileri haline gelirler. Yönetim becerilerini geliştirmede genellikle etkili olmayan bir yol olsa da, mühendislik yöneticileri göreve geldiklerinde nasıl yöneteceklerini öğrenirler.

**Maddenin ana başlıkları:** Tarihçe · Alanları · Eğitim · Mühendislik Yönetim Danışmanlığı · Meslek Kuruluşları

**Komşu kavramlar:**

- [Endüstri mühendisliği](https://tr.wikipedia.org/wiki/End%C3%BCstri_m%C3%BChendisli%C4%9Fi) — Endüstri mühendisliği ya da sanayi mühendisliği (İngilizce: Industrial engineering), insan, malzeme ve makineden oluşan bütünleşik sistemlerin kuruluş ve devamlılığının yönetimi ile ilgilenen mühendislik dalıdır.
- [Sistem mühendisliği](https://tr.wikipedia.org/wiki/Sistem_m%C3%BChendisli%C4%9Fi) — Sistem mühendisliği, karmaşık sistemlerin ve bu sistemleri oluşturan alt sistemlerin tasarımı, üretimi ve bakımını, zaman ve maliyet kısıtlarını dikkate alarak gerçekleştirmeyi amaçlayan bir mühendisliktir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/M%C3%BChendislik_y%C3%B6netimi) · CC BY-SA 4.0 — Görsel: Robert Markowitz · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Robonaut_2%27s_back.jpg)*

---

## 2. Tedarik zinciri

![Tedarik zinciri](../../assets/lessons/supply_chain.webp)

Tedarik zinciri ya da lojistik ağı, ürün(ler) ya da hizmet(ler)in tedarikçiden müşteriye doğru hareket(ler)ini kapsayan ve bu süreç içerisindeki örgütler, insanlar, teknoloji, faaliyetler ve kaynaklar sistemlerinin bütününe verilen isimdir. Tedarik zinciri faaliyetleri sürecinde, doğal kaynaklar, hammaddeler ve bileşenler, nihai ürün haline getirilir ve son müşteriye teslim edilir. Teorik olarak tedarik zinciri sisteminde, kullanılmış ürünler, artık değerin (residual value) geridönüşümü uygun olduğu herhangi bir noktada, tedarik zincirine yeniden girebilirler. Tedarik zincirleri, değer zincirlerine bağ vardır.

Tipik olarak tedarik zinciri doğal kaynakların çevresel ve biyolojik duzenlenmesi ile başlar, hammaddelerin insan tarafından çıkarılması ile devam eder ve depolanma, uzak coğrafik yerleştirmeler ve son olarak müşteriye ulaşmasından önce birçok üretim halkalarını(örneğin parça yapılandırması, montaj ve birleştirme) içerir.

Tedarik zinciri içerisindeki değişimlerin birçoğu farklı şirketler arasında gerçekleşir. Bu şirketler, aynı sınıfa ait şirketler arasında kendi gelirlerini en üst düzeye çıkarmaya gayret gösterirler fakat tedarik zincirlerinde var olan diğer oyunculardan pek haberleri bulunmaz. Yakın zamanlarda, hizmet sunmak ve ürün sağlamak için işbirliği yapmış olan, gevşekçe eşleştirilmiş, kendi kendine örgütlenmiş bu iş ağı "Genişlemiş Girişim" olarak adlandırılmaya başlandı.

**Komşu kavramlar:**

- [Ürün](https://tr.wikipedia.org/wiki/%C3%9Cr%C3%BCn) — Ürün, doğadan elde edilen, üretilen yararlı şey, emtia, mahsul.
- [Hizmet](https://tr.wikipedia.org/wiki/Hizmet) — Hizmet, ekonomide fiziksel özelliğe sahip malın tersine, elle tutulamayan ve saklanması mümkün olmayan, insan ihtiyaçlarının giderilmesine yönelik olarak üretilen veya organize edilen, turizm, haberleşme, danışmanlık…
- [Doğal kaynaklar](https://tr.wikipedia.org/wiki/Do%C4%9Fal_kaynaklar) — Doğal kaynaklar, oluşumunda insanların etkisinin olmadığı ve doğal ortam içerisindeki belirli şartlara bağlı olarak oluşan doğal zenginliklerdir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Tedarik_zinciri) · CC BY-SA 4.0 — Görsel: FlippyFlink · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Supply_and_demand-stacked4.png)*

---

## 3. Proje yönetimi

![Proje yönetimi](../../assets/lessons/project_management.webp)

Proje yönetimi, belirli bir projenin hedef ve amaçlarına ulaşıp bitirilmesi için kaynakların planlanması, organize edilmesi, tedarik edilmesi ve yönetilmesi disiplinidir.

Projeler belirli özgün hedef ve amaçlara ulaşmak, faydalı bir değişim getirmek ya da değer katmak için kullanılır. Projelerin esneklik payı ile birlikte belirli başlangıç ve bitiş tarihi vardır. Projelerin geçici olması; onları kalıcı, sürekli tekrarlanan, üretim ve servis amaçlı her zamanki işletme operasyonlarından farklı yapar. Pratikte, bu iki tür sistemin yönetimi oldukça farklıdır ve farklı teknik beceriler gerektirmektedir.

Proje yönetiminde gösterilen temel çaba, proje hedef ve amaçlarına ulaşmaya çalışırken önceden belirlenmiş proje kısıtlarının da dışına çıkmamaktadır. Tipik proje kısıtları kapsam, zaman ve bütçedir.

**Maddenin ana başlıkları:** Tarihçe · Yaklaşımlar · Aşamalar

**Komşu kavramlar:**

- [Proje](https://tr.wikipedia.org/wiki/Proje) — Proje, bir probleme çözüm bulma ya da beliren bir fırsatı değerlendirmeye yönelik, bir ekibin, başlangıcı ve bitişi belirli bir süre ve sınırlı bir finansman dahilinde, birtakım kaynaklar kullanarak, müşteri…
- [Esneklik](https://tr.wikipedia.org/wiki/Esneklik) — Esneklik, bir cismin üzerine kuvvet uygulandığında cismin şeklinin değişmesi; kuvvet kaldırıldığında cismin ilk haline gelmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Proje_y%C3%B6netimi) · CC BY-SA 4.0 — Görsel: Ninamorrison · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cogs-Baravs-6-Steps-Project-Management_.png)*

---

## 4. Yöneylem araştırması

![Yöneylem araştırması](../../assets/lessons/operations_research.webp)

Yöneylem araştırması (Amerikan İngilizcesiː operations research, İngiliz İngilizcesiː operational research), belirli kısıtların olduğu bir durumda, belirli bir amaca yönelik en uygun çözümün bulunması için geliştirilmiş bir yöntem.

Yöneylem araştırması; bir organizasyon içinde operasyonların koordinasyonu ve yürütmesi ile ilgili dünyanın gerçek karmaşık sorunları için fikir üretmede matematiksel modelleme, istatistik ve algoritma gibi bilimsel yöntemleri kullanan disiplinlerarası bir bilimdir. Organizasyonun doğası maddi değildir. Soruna bilimsel olarak en uygun çözümü sağlamak için bu bilimi kullandıktan sonraki hedef organizasyonun performansını iyileştirmek ve optimize etmektir.

Yöneylem araştırmasının İngilizce adındaki "operation" kavramı II. Dünya Savaşı sırasındaki askerî operasyonları anlatmak için kullanılmıştır. 1969 yılına kadar Harekât Araştırması olarak Türkiye'de öncelikle askerî kurumlarda, daha sonra üniversiteler ile kamu kurumlarında kullanılmıştır. Yöneylem Araştırması Derneği'nin (YAD) kurucuları arasında da yer alan Halim Doğrusöz'ün önerisi ile bu disiplinlerarası bilim dalı Yöneylem Araştırması olarak tanınır hale gelmiştir.

Kavramsal açıdan Yöneylem Araştırması ile Yönetim Bilimi (Management Science) modern bilim açısından aynı anlamdadır. Yönetim Bilimi (ya da Yöneylem Araştırması), işletmecilik alanındaki örgütsel çalışmaları ele alan Yönetim Bilimleri ile birbirlerinden kuramsal olarak ayrılan dallar olarak ele alınmaktadır.

Yöneylem araştırması endüstri mühendisliği ile yakından ilişkilidir. Endüstri mühendisliği mühendis bakış açısıyla yöneylem araştırması tekniklerini başlıca araç olarak düşünürler.

**Maddenin ana başlıkları:** Yöneylem araştırmasının kapsamı · Tarihçe · Matematiksel modeller · Topluluklar · Makaleler

**Komşu kavramlar:**

- [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) — İngilizce (Modern İngilizce, ana dili farklı olan insanların konuştuğu ilk "küresel ortak dil" olarak tanımlanmaktadır.
- [Algoritma](https://tr.wikipedia.org/wiki/Algoritma) — Algoritma, belli bir problemi çözmek veya belirli bir amaca ulaşmak için tasarlanan yol.
- [Halim Doğrusöz](https://tr.wikipedia.org/wiki/Halim_Do%C4%9Frus%C3%B6z) — Halim Doğrusöz (14 Şubat 1922, Malkara, Tekirdağ, 9 Mart 2019, Ankara), Türk makine mühendisi ve akademisyen.
- [Science](https://tr.wikipedia.org/wiki/Science) — Science, Amerikan Bilimde İlerleme Derneği'nin akademik dergisidir ve dünyanın en prestijli bilimsel dergilerinden biri olarak kabul edilmektedir.
- [Endüstri mühendisliği](https://tr.wikipedia.org/wiki/End%C3%BCstri_m%C3%BChendisli%C4%9Fi) — Endüstri mühendisliği ya da sanayi mühendisliği (İngilizce: Industrial engineering), insan, malzeme ve makineden oluşan bütünleşik sistemlerin kuruluş ve devamlılığının yönetimi ile ilgilenen mühendislik dalıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Y%C3%B6neylem_ara%C5%9Ft%C4%B1rmas%C4%B1) · CC BY-SA 4.0 — Görsel: Wiki4des at English Wikipedia · CC BY-SA 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Design_Management_in_brief.jpg)*

---

## 📝 Çalışma Soruları

1. **Mühendislik yönetimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Mühendislik yönetimi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Mühendislik yönetimi** ile **Endüstri mühendisliği** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Tedarik zinciri** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Tedarik zinciri** ile **Ürün** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Proje yönetimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Proje yönetimi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Proje yönetimi** ile **Proje** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Yöneylem araştırması** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
10. **Yöneylem araştırması** maddesinin «Yöneylem araştırmasının kapsamı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
11. **Yöneylem araştırması** ile **İngilizce** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
12. **Mühendislik yönetimi**, **Tedarik zinciri**, **Proje yönetimi**, **Yöneylem araştırması** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — İşletme Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — İşletme Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — İşletme Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — İşletme Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — İşletme Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — İşletme Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — İşletme Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
