[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 Sağlık ve Tıbbi Güvenlik — Kavram Dosyası

> Bu dosya bölümün 3 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Cerrahi maske** | Surgical mask | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | — |
| 2 | **Biosafety level** | Biosafety level | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | — |
| 3 | **Pandemi** | Pandemic | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 790.132 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["Sağlık ve Tıbbi Güvenlik"])
    B --> K1["Cerrahi maske"]
    K1 -.-> K1_1("Ameliyat")
    K1 -.-> K1_2("Aerosol")
    B --> K2["Biosafety level"]
    K2 -.-> K2_1("Biosafety")
    K2 -.-> K2_2("Biocontainment")
    B --> K3["Pandemi"]
    K3 -.-> K3_1("Salgın")
    K3 -.-> K3_2("Epidemi")
```

---

## 1. Cerrahi maske

![Cerrahi maske](../../assets/lessons/surgical_mask.webp)

Cerrahi maske, aynı zamanda prosedür maskesi, tıbbi maske veya basitçe yüz maskesi olarak da bilinen, sağlık profesyonelleri tarafından ameliyat ve hasta bakımı sırasında, kullanıcının ağzındaki ve burnundaki aerosol ve sıvı damlacıkları tarafından bulaşan bakterileri önlemek için kullanılması amaçlanır. Kullanıcıyı hava yolu ile bulaşan bakteri ve virüs parçacıklarını solumaktan korumak için dizayn edilmemiştir ve N95 ve FFP maskeleri gibi materyalleri, şekli ve sıkılığından dolayı daha iyi koruma sağlayan respiratörlerden daha etkisizdir.

Cerrahi maskeler; Çin, Japonya ve Güney Kore gibi Doğu Asya ülkelerinde diğer insanlara hava yolu ile hastalık bulaştırma riskini düşürmek ve kendilerini hava kirliliğinden dolayı oluşan toz partiküllerini solumaktan korumak için genel halk tarafından sıklıkla kullanılmaktadır.Ek olarak, cerrahi maskeler, özellikle Doğu Asya gençlik kültürü üzerinde büyük etkisi olan Japon ve Kore pop kültüründeki popülaritesi ile çağdaş Doğu Asya kültüründe bir moda ifadesi haline gelmiştir. Cerrahi maske kıtlığı devam eden COVID-19 pandemisinin ana sorunudur.

**Komşu kavramlar:**

- [Ameliyat](https://tr.wikipedia.org/wiki/Ameliyat) — Cerrahi, ilaçla ya da başka tedavi yöntemleriyle iyileştirilemeyen hastalıkların, yaralanmaların, vücuttaki yapı bozukluklarının ameliyatla onarılmasına ya da hastalıklı organı kesip çıkararak iyileştirilmesine dayanır.
- [Aerosol](https://tr.wikipedia.org/wiki/Aerosol) — Aerosol, bir katının veya bir sıvının gaz ortamı içerisinde dağılmasıdır.
- [Bakteri](https://tr.wikipedia.org/wiki/Bakteri) — Bakteri (İngilizce telaffuz: [bækˈtɪəriə] ( dinle); tekil isim: bacterium), tek hücreli mikroorganizma grubudur.
- [Virüs](https://tr.wikipedia.org/wiki/Vir%C3%BCs) — Virüs, canlı hücreleri enfekte edebilen ve böylece kendi kendine çoğalabilen mikroskobik büyüklükte ve hastalıklara yol açan biyolojik yaratıkların genel adıdır.
- [Japonya](https://tr.wikipedia.org/wiki/Japonya) — Japonya, Doğu Asya'da yer alan bir ada ülkesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Cerrahi_maske) · CC BY-SA 4.0 — Görsel: NurseTogether · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Surgical_face_mask.jpg)*

---

## 2. Biosafety level

![Biosafety level](../../assets/lessons/biosafety_level.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A biosafety level (BSL), or pathogen/protection level, is a set of biocontainment precautions required to isolate dangerous biological agents in an enclosed laboratory facility. The levels of containment range from the lowest biosafety level 1 (BSL-1) to the highest at level 4 (BSL-4). In the United States, the Centers for Disease Control and Prevention (CDC) have specified these levels in a publication referred to as Biosafety in Microbiological and Biomedical Laboratories (BMBL). In the European Union (EU), the same biosafety levels are defined in a directive. In Canada the four levels are known as Containment Levels. These are sometimes expressed as equivalent pathogen/protection levels P1 through P4, as in the term P3 laboratory, which is the same as a BSL-3 laboratory.

At the lowest level of biosafety, precautions may consist of regular hand-washing, other hygienic practices, and minimal protective equipment. At higher biosafety levels, precautions may include airflow systems, multiple containment rooms, sealed containers, positive pressure personnel suits, in-lab sterilization or containment equipment, established protocols for all procedures, extensive personnel training, and high levels of security to control access to the facility. Health Canada reports that world-wide until 1999 there were recorded over 5,000 cases of accidental laboratory infections and 190 deaths.

### 🔎 History

The first prototype Class III (maximum containment) biosafety cabinet was fashioned in 1943 by Hubert Kaempf Jr., then a U.S. Army soldier, under the direction of Arnold G. Wedum, Director (1944–1969) of Industrial Health and Safety at the United States Army Biological Warfare Laboratories, Camp Detrick, Maryland. Kaempf was tired of his MP duties at Detrick and was able to transfer to the sheet metal department working with the contractor, the H.K. Ferguson Co.

On 18 April 1955, fourteen representatives met at Camp Detrick in Frederick, Maryland. The meeting was to share knowledge and experiences regarding biosafety, chemical, radiological, and industrial safety issues that were common to the operations at the three principal biological warfare (BW) laboratories of the U.S. Army.

### 🔎 Levels

Biosafety level 1 (BSL-1) is suitable for work with well-characterized agents which do not cause disease in healthy humans. In general, these agents should pose minimal potential hazard to laboratory personnel and the environment. At this level, precautions are limited relative to other levels. Laboratory personnel must wash their hands upon entering and exiting the lab. Research with these agents may be performed on standard open laboratory benches without the use of special containment equipment. However, eating and drinking are generally prohibited in laboratory areas. Potentially infectious material must be decontaminated before disposal, either by adding a chemical such as bleach or isopropanol or by packaging for decontamination elsewhere in the facility. Personal protective equipment is only required for circumstances where personnel might be exposed to hazardous material.

**Maddenin ana başlıkları:** History · Levels · Safety concerns · Global Growth of BSL-3 and BSL-4 facilities

**Komşu kavramlar:**

- [Biosafety](https://en.wikipedia.org/wiki/Biosafety) — Biosafety is the prevention of large-scale loss of biological integrity, focusing both on ecology and human health.
- [Biocontainment](https://en.wikipedia.org/wiki/Biocontainment) — One use of the concept of biocontainment is related to laboratory biosafety and pertains to microbiology laboratories in which the physical containment of pathogenic organisms or agents (bacteria, viruses, and toxins)…
- [Biological agent](https://en.wikipedia.org/wiki/Biological_agent) — Biological agents, also known as biological weapons or bioweapons, are pathogens used as weapons.
- [Centers for Disease Control and Prevention](https://en.wikipedia.org/wiki/Centers_for_Disease_Control_and_Prevention) — The Centers for Disease Control and Prevention (CDC) is the national public health agency of the United States.
- [European Union](https://en.wikipedia.org/wiki/European_Union) — The European Union (EU) is a political and economic union of 27 member states that are located primarily in Europe.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Biosafety_level) · CC BY-SA 4.0 — Görsel: National Institute of Allergy and Infectious Diseases · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Structure_of_NIAID_Integrated_Research_Facility.jpg)*

---

## 3. Pandemi

![Pandemi](../../assets/lessons/pandemic.webp)

Pandemiler veya pandemik hastalıklar, dünyada birden fazla ülkede veya kıtada, çok geniş bir alanda yayılan ve etkisini gösteren salgın hastalıklara (epidemilere) verilen genel isimdir.

Pandemi, Eski Yunanca'da tüm anlamına gelen παν (pan) ile insanlar anlamına gelen δῆμος (demos) kelimelerinden türetilmiştir.

WHO (Dünya Sağlık Örgütü) tanımlamasına göre bir pandemi ancak aşağıdaki 3 koşulu sağladığında başlamış sayılır:

Nüfusun daha önce maruz kalmadığı bir hastalığın ortaya çıkışı

Hastalığa sebep olan etmenin insanlara bulaşması ve tehlikeli bir hastalığa yol açması

Hastalık etmeninin insanlar arasında kolayca ve devamlı olarak yayılması

Bir hastalık veya tıbbi durum sadece yaygın olması ve çok sayıda insanın ölümüne yol açması nedeniyle pandemi olarak nitelendirilemez, aynı zamanda bulaşıcı olması gereklidir. Örneğin kanser, insanlarda çok sayıda ölüme sebep olan bir hastalık olmasına rağmen bulaşıcı olmadığı için pandemi olarak adlandırılmamaktadır (Bazı kanser türlerinin bulaşıcı etmenler tarafından ortaya çıkabildiği unutulmamalıdır).

AIDS küresel bir pandemidir. 2014 yılı itibarıyla, dünyada yaklaşık 36,9 milyon insan HIV virüsüne sahiptir. 2012 yılında, yaklaşık 17,2 milyon erkek, 16,8 milyon kadın ve 3,4 milyon 15 yaşından küçük çocuk AIDS hastasıydı. 2010 yılında 1,8 milyon insan AIDS nedeniyle öldü, bu sayı 2005 yılında 2,2 milyondu.

COVID-19 pandemisi, Aralık 2019'da başlamış, Çin'in Hubei bölgesinin başkenti olan Vuhan kökenli SARS-CoV-2 olarak adlandırılan yeni bir koronavirüsün neden olduğu pandemidir.

Kolera - 19. yüzyıl boyunca tam altı kez pandemi ilan edilmiştir.

### 🔎 Tanım

WHO (Dünya Sağlık Örgütü) tanımlamasına göre bir pandemi ancak aşağıdaki 3 koşulu sağladığında başlamış sayılır:

Nüfusun daha önce maruz kalmadığı bir hastalığın ortaya çıkışı

Hastalığa sebep olan etmenin insanlara bulaşması ve tehlikeli bir hastalığa yol açması

Hastalık etmeninin insanlar arasında kolayca ve devamlı olarak yayılması

Bir hastalık veya tıbbi durum sadece yaygın olması ve çok sayıda insanın ölümüne yol açması nedeniyle pandemi olarak nitelendirilemez, aynı zamanda bulaşıcı olması gereklidir. Örneğin kanser, insanlarda çok sayıda ölüme sebep olan bir hastalık olmasına rağmen bulaşıcı olmadığı için pandemi olarak adlandırılmamaktadır (Bazı kanser türlerinin bulaşıcı etmenler tarafından ortaya çıkabildiği unutulmamalıdır).

### 🔎 Devam eden pandemiler

AIDS küresel bir pandemidir. 2014 yılı itibarıyla, dünyada yaklaşık 36,9 milyon insan HIV virüsüne sahiptir. 2012 yılında, yaklaşık 17,2 milyon erkek, 16,8 milyon kadın ve 3,4 milyon 15 yaşından küçük çocuk AIDS hastasıydı. 2010 yılında 1,8 milyon insan AIDS nedeniyle öldü, bu sayı 2005 yılında 2,2 milyondu.

COVID-19 pandemisi, Aralık 2019'da başlamış, Çin'in Hubei bölgesinin başkenti olan Vuhan kökenli SARS-CoV-2 olarak adlandırılan yeni bir koronavirüsün neden olduğu pandemidir. İlerleyen zamanlarda Avrupa, Kuzey Amerika ve Asya-Pasifik'te yer alan çeşitli ülkelere yayılmış olan salgın, 11 Mart 2020'de Dünya Sağlık Örgütü tarafından pandemi ilan edildi.

**Maddenin ana başlıkları:** Etimoloji · Tanım · Devam eden pandemiler · Tarihi pandemi ve epidemiler

**Komşu kavramlar:**

- [Salgın](https://tr.wikipedia.org/wiki/Salg%C4%B1n) — Epidemiyolojide, salgın (Yunanca epi- üzerinde + demos halk) belli bir insan popülasyonunda, belli bir periyotta, yeni vakalar gibi görülen ancak önceki tecrübelere göre beklenenden fazla etki gösteren hastalıktır,…
- [Epidemi](https://tr.wikipedia.org/wiki/Epidemi) — Epidemi (Yunanca epi "üzerinde" ve demos "insanlar"), bir bulaşıcı hastalığın, belirli bir popülasyondaki çok sayıda insana, kısa bir süre içinde hızla yayılmasıdır.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Pandemi) · CC BY-SA 4.0 — Görsel: Maryland GovPics · CC BY 2.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Field_Hospital_Visit_(49746816753).jpg)*

---

## 📝 Çalışma Soruları

1. **Cerrahi maske** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Cerrahi maske** ile **Ameliyat** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
3. **Biosafety level** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
4. **Biosafety level** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
5. **Biosafety level** ile **Biosafety** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
6. **Pandemi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
7. **Pandemi** maddesinin «Etimoloji» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
8. **Pandemi** ile **Salgın** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
9. **Cerrahi maske**, **Biosafety level**, **Pandemi** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — Sağlık ve Tıbbi Güvenlik Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — Sağlık ve Tıbbi Güvenlik: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — Sağlık ve Tıbbi Güvenlik: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — Sağlık ve Tıbbi Güvenlik: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — Sağlık ve Tıbbi Güvenlik: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — Sağlık ve Tıbbi Güvenlik: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — Sağlık ve Tıbbi Güvenlik: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
