[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Prompt Mühendisliği — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **İstem mühendisliği** | Prompt engineering | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Büyük dil modeli** | Large language model | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Doğal dil işleme** | Natural language processing | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 1.806.977 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Prompt Mühendisliği"])
    B --> K1["İstem mühendisliği"]
    K1 -.-> K1_1("Yapay zekâ")
    K1 -.-> K1_2("Doğal dil işleme")
    B --> K2["Büyük dil modeli"]
    K2 -.-> K2_1("Dil modeli")
    K2 -.-> K2_2("İngilizce")
    B --> K3["Doğal dil işleme"]
    K3 -.-> K3_1("Doğal dil")
    K3 -.-> K3_2("Yapay zekâ")
```

---

## 1. İstem mühendisliği

![İstem mühendisliği](../../assets/lessons/prompt_engineering.webp)

İstem mühendisliği (İngilizce: prompt engineering); yapay zekâda, özellikle de doğal dil işlemede kullanılan bir kavramdır. İstem mühendisliğinde görevin tanımı, girdiye gömülüdür. İstem mühendisliği tipik olarak bir veya daha çok görevi istem tabanlı bir veri kümesine dönüştürerek ve "istem tabanlı öğrenme" veya sadece "istem öğrenme" olarak adlandırılan yöntemle bir dil modelini eğiterek çalışır. İstem mühendisliği, "önek-ayarlama" veya "istem ayarlama" olarak adlandırılan yöntemle yalnızca istem temsilinin öğrenildiği büyük bir "dondurulmuş" ön eğitimli dil modelinden çalışabilir.

GPT-2 ve GPT-3 dil modelleri, istem mühendisliğinde önemli adımlar olmuştur. 2021'de, birden çok DDİ veri kümesi kullanan çok görevli istem mühendisliği, yeni görevlerde iyi performans göstermiştir. Düşünce dizisi içeren istemler, dil modellerinde akıl yürütmenin göstergesidir. İsteme "adım adım düşünelim" ifadesini eklemek çok adımlı akıl yürütme problemleriyle ilgili bir dil modelinin performansını artırabilir.

2022 yılında, hem DALL-E hem de Stable Diffusion makine öğrenimi modelleri son kullanıcılara metinsel istemleri kullanarak görüntü oluşturma olanağı sağlamıştır.

**Komşu kavramlar:** [Yapay zekâ](https://tr.wikipedia.org/wiki/Yapay_zek%C3%A2) · [Doğal dil işleme](https://tr.wikipedia.org/wiki/Do%C4%9Fal_dil_i%C5%9Fleme) · [GPT-2](https://tr.wikipedia.org/wiki/GPT-2) · [GPT-3](https://tr.wikipedia.org/wiki/GPT-3) · [DALL-E](https://tr.wikipedia.org/wiki/DALL-E)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/%C4%B0stem_m%C3%BChendisli%C4%9Fi) · CC BY-SA 4.0 — Görsel: YiVal · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Animal_Story_Generation_Example.png)*

---

## 2. Büyük dil modeli

![Büyük dil modeli](../../assets/lessons/large_language_model.webp)

Büyük dil modeli (BDM) (İngilizce: Large language model; LLM), genel amaçlı olarak dili anlama ve üretme becerisiyle öne çıkan bir yapay zekâ dil modelidir. BDM'ler bu yetenekleri, eğitimleri sırasında milyarlarca parametreyi öğrenebilmek için niceliksel olarak çok büyük miktarda veri kullanarak kazanır. Bu süreçte, aşırı derecede büyük hesaplama kaynakları tüketirler. BDM'ler, gelişmiş yapay sinir ağlarıdır (temelde dönüştürücüler) ve özdenetimli öğrenme veya yarı denetimli öğrenme yöntemleri kullanılarak eğitilirler.

BDM'ler özbağlanımlı dil modelleri olarak, bir giriş metnini alıp bir sonraki belirteci veya sözcüğü tekrar tekrar tahmin ederek çalışır. 2020 yılına kadar, bir modelin belirli görevleri gerçekleştirebilmesi için uyarlanmasının tek yolu ince ayardı. Ancak günümüzde GPT-3 gibi popüler olan daha büyük ölçekli modeller, benzer sonuçlar elde etmek için istem mühendisliğini kullanacak şekilde tasarlanmaya başlandı. BDM'lerin, insan dili derleminde bulunan sözdizimi, anlambilim ve ontoloji hakkında somut bilgi edinebilmenin yanı sıra, aynı zamanda derlemde yer alan hataları ve önyargıları da öğrendikleri düşünülmektedir.

**Maddenin ana başlıkları:** Uygulama alanları · Etik ve eleştiriler · Gelecek perspektifi

**Komşu kavramlar:** [Dil modeli](https://tr.wikipedia.org/wiki/Dil_modeli) · [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce) · [Yapay sinir ağları](https://tr.wikipedia.org/wiki/Yapay_sinir_a%C4%9Flar%C4%B1) · [GPT-3](https://tr.wikipedia.org/wiki/GPT-3) · [Sözdizimi](https://tr.wikipedia.org/wiki/S%C3%B6zdizimi)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/B%C3%BCy%C3%BCk_dil_modeli) · CC BY-SA 4.0 — Görsel: Original: Alisneaky Vector: Zirguezi · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kernel_Machine.svg)*

---

## 3. Doğal dil işleme

![Doğal dil işleme](../../assets/lessons/natural_language_processing.webp)

Doğal Dil İşleme, yaygın olarak NLP (Natural Language Processing) olarak bilinen yapay zekâ ve dilbilim alt kategorisidir. Türkçe, İngilizce, Almanca, Fransızca gibi doğal dillerin işlenmesi ve kullanılması amacı ile araştırma yapan bilim dalıdır.

NLP yani Doğal Dil İşleme, doğal dillerin kurallı yapısının çözümlenerek anlaşılması veya yeniden üretilmesi amacını taşır.Bu çözümlemenin insana getireceği kolaylıklar, yazılı dokümanların otomatik çevrilmesi, soru-cevap makineleri, otomatik konuşma ve komut anlama, konuşma sentezi, konuşma üretme, otomatik metin özetleme, bilgi sağlama gibi birçok başlıkla özetlenebilir. Bilgisayar teknolojisinin yaygın kullanımı, bu başlıklardan üretilen uzman yazılımların gündelik hayatımızın her alanına girmesini sağlamıştır. Örneğin, tüm kelime işlem yazılımları birer imlâ düzeltme aracı taşır. Bu araçlar aslında yazılan metni çözümleyerek dil kurallarını denetleyen doğal dil işleme yazılımlarıdır.

Batı dillerinde SAPI (Microsoft şirketinin konuşma sentezleyici üretmek amacı ile satışa sunduğu geliştirici program) tabanlı Konuşma sentezleyici bileşenleri, yazılımcıların multimedia (çoklu ortam) sunuları hazırlamaları için hizmete sunulmuştur.

Konuşma ve komut anlama yazılımları ise gelecekte insan ve bilgisayar arasındaki klavye, fare gibi veri girişi aygıtlarını ortadan kaldıracak yazılımlardır. Bu gelişmeler makine-insan iletişiminde yeni ve devrimci değişimlere yol açacak ve bilgisayarların daha çok insan tarafından kabul görmesine yol açacaktır.

Gelecekte, konuşma sentezleyiciler ve konuşma anlama alanındaki gelişmeler ve makine-insan iletişiminin gelişmesi, insanın makineden beklentilerini yükseltecektir.

**Maddenin ana başlıkları:** Uzman Sistemler ve Doğal Dil İşleme · Yapay Zekâ ve Doğal Dil İşleme · Dilin Matematik Modeli · Fonetik ve fonoloji · Dilin morfolojisi · Yapay konuşma

**Komşu kavramlar:** [Doğal dil](https://tr.wikipedia.org/wiki/Do%C4%9Fal_dil) · [Yapay zekâ](https://tr.wikipedia.org/wiki/Yapay_zek%C3%A2) · [Dilbilim](https://tr.wikipedia.org/wiki/Dilbilim) · [Türkçe](https://tr.wikipedia.org/wiki/T%C3%BCrk%C3%A7e) · [İngilizce](https://tr.wikipedia.org/wiki/%C4%B0ngilizce)

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Do%C4%9Fal_dil_i%C5%9Fleme) · CC BY-SA 4.0 — Görsel: Siobhán Grayson · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:T-SNE_visualisation_of_word_embeddings_generated_using_19th_century_literature.png)*

---

## 📝 Çalışma Soruları

1. **İstem mühendisliği** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **İstem mühendisliği** ile **Yapay zekâ** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Büyük dil modeli** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Büyük dil modeli** maddesinin «Uygulama alanları» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Büyük dil modeli** ile **Dil modeli** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Doğal dil işleme** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Doğal dil işleme** maddesinin «Uzman Sistemler ve Doğal Dil İşleme» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Doğal dil işleme** ile **Doğal dil** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **İstem mühendisliği**, **Büyük dil modeli**, **Doğal dil işleme** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Prompt Mühendisliği Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Prompt Mühendisliği: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Prompt Mühendisliği: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Prompt Mühendisliği: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Prompt Mühendisliği: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Prompt Mühendisliği: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Prompt Mühendisliği: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Bölüm rehberi](README.md)
