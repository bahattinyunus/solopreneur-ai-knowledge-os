[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 PMP Proje Yönetimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, derinleşme bölümleri, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

## 🗺️ Kavram Haritası

| # | Kavram | İngilizce karşılığı | İşlendiği ders | Dizinlenen yayın |
| ---: | :--- | :--- | :--- | ---: |
| 1 | **Proje yönetimi** | Project management | [Akademik Hazırlık ve Dil](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md) | 152.967 |
| 2 | **Gantt çizelgesi** | Gantt chart | [Temel Bilimler ve Seminerler](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md) | 2.884 |
| 3 | **Work breakdown structure** | Work breakdown structure | [Alan Dersleri ve Pratik](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md) | 4.444 |
| 4 | **Kritik yol metodu** | Critical path method | [Seçmeli ve İleri Uygulama](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md) | 10.868 |

Düz oklar bölümün çekirdek kavramlarını, kesikli oklar her kavramın en yakın komşularını gösterir:

```mermaid
flowchart LR
    B(["PMP Proje Yönetimi"])
    B --> K1["Proje yönetimi"]
    K1 -.-> K1_1("Proje")
    K1 -.-> K1_2("Esneklik")
    B --> K2["Gantt çizelgesi"]
    K2 -.-> K2_1("Çizelge")
    K2 -.-> K2_2("Henry Gantt")
    B --> K3["Work breakdown structure"]
    K3 -.-> K3_1("Project management")
    K3 -.-> K3_2("Systems engineering")
    B --> K4["Kritik yol metodu"]
    K4 -.-> K4_1("Algorithm")
    K4 -.-> K4_2("Program Evaluation and Review Technique")
```

---

## 1. Proje yönetimi

![Proje yönetimi](../../assets/lessons/project_management.webp)

Proje yönetimi, belirli bir projenin hedef ve amaçlarına ulaşıp bitirilmesi için kaynakların planlanması, organize edilmesi, tedarik edilmesi ve yönetilmesi disiplinidir.

Projeler belirli özgün hedef ve amaçlara ulaşmak, faydalı bir değişim getirmek ya da değer katmak için kullanılır. Projelerin esneklik payı ile birlikte belirli başlangıç ve bitiş tarihi vardır. Projelerin geçici olması; onları kalıcı, sürekli tekrarlanan, üretim ve servis amaçlı her zamanki işletme operasyonlarından farklı yapar. Pratikte, bu iki tür sistemin yönetimi oldukça farklıdır ve farklı teknik beceriler gerektirmektedir.

Proje yönetiminde gösterilen temel çaba, proje hedef ve amaçlarına ulaşmaya çalışırken önceden belirlenmiş proje kısıtlarının da dışına çıkmamaktadır. Tipik proje kısıtları kapsam, zaman ve bütçedir.

### 🔎 Tarihçe

Proje yönetimi tarihin ilk medeniyetlerinden itibaren uygulanmıştır. 19. yüzyıla kadar inşaat mühendisliği projeleri genellikle mimar ve mühendislerin kendileri tarafından yönetilmiştir. 1950'lerden itibaren organizasyonlar karmaşık mühendislik projeleri için proje yönetimi araç ve tekniklerini kullanmaya başlamışlardır.

Bir disiplin olarak proje yönetimi, inşaat, mühendislik ve ağır savunma aktivitelerinin uygulamalarından geliştirilmiştir. Proje yönetiminin en önemli fikir babalarından biri, Gantt çizelgesini tasarlamış olması ile ünlü olan Henry Gantt'tır. Diğer bir önemli fikir babası ise proje yönetiminde 5 yönetim fonksiyonunu kullanan Henri Fayol'dur.

1950'li yıllar, temel mühendislik alanlarının birlikte yürütüldüğü modern proje yönetimi döneminin başlangıcını oluşturmuştur.

### 🔎 Yaklaşımlar

Proje aktivitelerini yönetmek için pek çok farklı yaklaşım vardır. Fakat hangi metodoloji kullanılmış olursa olsun, genel olarak projenin hedefleri, zaman çizelgesi ve maliyetine dikkatli bir şekilde özen gösterilmeli, projenin katılımcılarının rol ve sorumlulukları da kesinlikle gözden kaçırılmamalıdır.

Geleneksel bir aşamalı yaklaşımda bir projenin tamamlanması için bitirilmesi gereken adımlar dizisi vardır. Bu tür gelenek yaklaşımda projenin geliştirilmesi için 5 bileşen sayılabilir.

Bütün projeler bu aşamalardan geçmezler, bazı projeler bitirilmeden iptal edilebilir. Bazı projeler bu tür yapılandırılmış planlama ve gözetleme aşamalarından da geçmeyebilirler. Başka projelerde planlama, yürütme ve gözetleme aşamalarından defalarca geçebilirler. Pek çok endüstri bu proje aşamalarının varyasyonlarını kullanmaktadır.

**Maddenin ana başlıkları:** Tarihçe · Yaklaşımlar · Aşamalar

**Komşu kavramlar:**

- [Proje](https://tr.wikipedia.org/wiki/Proje) — Proje, bir probleme çözüm bulma ya da beliren bir fırsatı değerlendirmeye yönelik, bir ekibin, başlangıcı ve bitişi belirli bir süre ve sınırlı bir finansman dahilinde, birtakım kaynaklar kullanarak, müşteri…
- [Esneklik](https://tr.wikipedia.org/wiki/Esneklik) — Esneklik, bir cismin üzerine kuvvet uygulandığında cismin şeklinin değişmesi; kuvvet kaldırıldığında cismin ilk haline gelmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Proje_y%C3%B6netimi) · CC BY-SA 4.0 — Görsel: Ninamorrison · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cogs-Baravs-6-Steps-Project-Management_.png)*

---

## 2. Gantt çizelgesi

![Gantt çizelgesi](../../assets/lessons/gantt_chart.webp)

Gantt çizelgesi, Henry Gantt tarafından tasarlanan, iş yönetiminde planlılığı sağlamaya yönelik grafik tasarımıdır. Gantt çizelgeleri, yükleme ve planlamada yararlı olan görsel yardımcılardır. Grafikler, iş merkezleri ve işgücü gibi kaynakların kullanımını göstermektedir. Yüklemede kullanıldığında, Gantt çizelgeleri çeşitli bölümlerin, makinelerin veya tesislerin yükleme ve boşta kalma sürelerini göstermektedir. Yöneticinin hangi ayarlamaların uygun olduğunu bilmesi için sistemdeki ilgili iş yüklerini görüntülemekle yükümlüdür. Örneğin, bir iş merkezi aşırı yüklendiğinde, iş gücünü artırmak için düşük yüklü bir merkezden çalışanlar geçici olarak transfer edilebilmektedir. Veya bekleyen işler farklı iş merkezlerinde işlenebilirse, yüksek yüklü merkezlerdeki bazı işler düşük yüklü merkezlere aktarılabilmektedir. Çok yönlü ekipman da merkezler arasında transfer edilebilmektedir. Gantt yük çizelgesinin önemli bir sınırlaması vardır: beklenmedik arızalar veya bir işin yeniden işlenmesini gerektiren insan hataları gibi üretim değişkenliğini hesaba katmaz. Sonuç olarak, yeni işleri ve revize edilmiş zaman tahminlerini hesaba katmak için çizelge de düzenli olarak güncellenmelidir. Devam eden işleri izlemek için bir Gantt zaman çizelgesi grafiği kullanılmaktadır. Ayrıca proje zamanlaması için de kullanılmaktadır. Hangi işlerin programa uygun olduğunu ve hangilerinin programın ilerisinde veya gerisinde olduğunu göstermektedir. Uygulamada, grafiğin birçok versiyonu bulunmaktadır.

### 🔎 İşlevleri ve yapısı

Gantt birçok farklı çizelge oluşturmuştur. O çizelgelerini öyle tasarladı ki ustabaşları veya diğer idareciler çabukça; üretimin program dahilinde, programın ilerisinde veya programın arkasında olup olmadığı bilebilir duruma gelmiştir. Bugün modern tasarım yazılımları bile bu önemli işlevi içermektedir.

Gantt (1903) dengeyi iki şekilde açıklar:

"insanın kaydı", her işçinin ne yapması gerektiğini ve yapılan verileri göstermektedir.

"günlük çalışma dengesi", yapılan çalışmanın miktarını ve yapılması gereken ortalamayı göstermektedir.

Gantt, tamamlanması birçok günü gerektirecek olan emirlerden örneklem uzay oluşturmaktadır. Günlük dengeyi, her gün boyunca sıralamaktadır. Her parça veya her çalışma için sütunlar oluşturmaktadır. Her sütunun üstünde ihtiyaç duyulup duyulmadığı tespit edilmektedir.

### 🔎 Proje çizelgesi

Proje çizelgeleme, tüm proje faaliyetlerine zaman ayırmayı ve sıralamayı içermektedir. Bu aşamada yöneticiler, her bir faaliyetin ne kadar süreceğine karar vermektedir. Ayrıca üretimin her aşamasında ihtiyaç duyulan kaynakları hesaplamaktadır. Yöneticiler aynı zamanda beceri türüne (örneğin yönetim, mühendislik veya beton dökme) ve malzeme ihtiyaçlarına göre personel ihtiyaçları için ayrı programlar çizebilmektedir. Popüler bir proje çizelgeleme yaklaşımı Gantt çizelgesidir. Gantt çizelgeleri, yöneticilere (1) faaliyetlerin planlandığından, (2) performans sırasının belgelendiğinden, (3) faaliyet süresi tahminlerinin kaydedildiğinden ve (4) genel proje süresinin geliştirildiğinden emin olmalarına yardımcı olan düşük maliyetli araçlardır. Şekil 3.4'ün gösterdiği gibi, Gantt çizelgelerinin anlaşılması kolaydır.

**Maddenin ana başlıkları:** İşlevleri ve yapısı · Proje çizelgesi · Avantajlar ve sınırlamalar

**Komşu kavramlar:**

- [Çizelge](https://tr.wikipedia.org/wiki/%C3%87izelge) — Çizelge, birbirine bağlanan düz çizgi parçalarının veri noktaları serisinin bilgisini gösteren bir tür çizimdir.
- [Henry Gantt](https://tr.wikipedia.org/wiki/Henry_Gantt) — Henry Laurence Gantt (Türkçe söyleyiş: Hânri Lôvrens Gent), (1861 - 23 Kasım 1919), Amerikan makine mühendisi ve yönetim danışmanı.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Gantt_%C3%A7izelgesi) · CC BY-SA 4.0 — Görsel: GanttChartAnatomy.png: Original uploader was Garrybooker at… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:GanttChartAnatomy.svg)*

---

## 3. Work breakdown structure

![Work breakdown structure](../../assets/lessons/work_breakdown_structure.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

A work-breakdown structure (WBS) in project management and systems engineering is a breakdown of a project into smaller components. It is a key project management element that organizes the team's work into manageable sections. The Project Management Body of Knowledge defines the work-breakdown structure as a "hierarchical decomposition of the total scope of work to be carried out by the project team to accomplish the project objectives and create the required deliverables."

A WBS provides the necessary framework for detailed cost estimation and control while providing guidance for schedule development and control.

### 🔎 Overview

WBS is a hierarchical and incremental decomposition of the project into deliverables (from major ones such as phases to the smallest ones, sometimes known as work packages). It is a tree structure, which shows a subdivision of effort required to achieve an objective, for example, a program, project, and contract. In a project or contract, the WBS is developed by starting with the end objective and successively subdividing it into manageable components in terms of size, duration, and responsibility (e.g., systems, subsystems, components, tasks, subtasks, and work packages) which include all steps necessary to achieve the objective.

### 🔎 History

The concept of work breakdown structure was developed with the Program Evaluation and Review Technique (PERT) by the United States Department of Defense (DoD). PERT was introduced by the U.S. Navy in 1957 to support the development of its Polaris missile program. While the term "work breakdown structure" was not used, this first implementation of PERT did organize the tasks into product-oriented categories.

By June 1962, DoD, NASA, and the aerospace industry published a document for the PERT/COST system, which described the WBS approach. This guide was endorsed by the Secretary of Defense for adoption by all services. In 1968, the DoD issued "Work Breakdown Structures for Defense Materiel Items" (MIL-STD-881), a military standard requiring the use of work breakdown structures across the DoD.

**Maddenin ana başlıkları:** Overview · History · Design principles · Example

**Komşu kavramlar:**

- [Project management](https://en.wikipedia.org/wiki/Project_management) — Project management is the process of supervising the work of a team to achieve all project goals within the given constraints.
- [Systems engineering](https://en.wikipedia.org/wiki/Systems_engineering) — Systems engineering is an interdisciplinary field of engineering and engineering management that focuses on how to design, integrate, and manage complex systems over their life cycles.
- [Project Management Body of Knowledge](https://en.wikipedia.org/wiki/Project_Management_Body_of_Knowledge) — The Project Management Body of Knowledge (PMBOK) is a set of standard terminology and guidelines (a body of knowledge) for project management.
- [Project team](https://en.wikipedia.org/wiki/Project_team) — In a project, a project team or team is defined as "an interdependent collection of individuals who work together towards a common goal and who share responsibility for specific outcomes of their organizations". An…

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Work_breakdown_structure) · CC BY-SA 4.0 — Görsel: US gov · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Work_Breakdown_Structure_of_Aircraft_System.jpg)*

---

## 4. Kritik yol metodu

![Kritik yol metodu](../../assets/lessons/critical_path_method.webp)

> Bu kavramın Türkçe Vikipedi maddesi henüz yok; metin İngilizce Vikipedi'den alınmıştır.

The critical path method (CPM), or critical path analysis (CPA), is an algorithm for scheduling a set of project activities. A critical path is determined by identifying the longest stretch of dependent activities and measuring the time required to complete them from start to finish. It is commonly used in conjunction with the program evaluation and review technique (PERT).

The CPM is a project-modeling technique developed in the late 1950s by Morgan R. Walker of DuPont and James E. Kelley Jr. of Remington Rand. Kelley and Walker related their memories of the development of CPM in 1989. Kelley attributed the term "critical path" to the developers of the PERT, which was developed at about the same time by Booz Allen Hamilton and the U.S. Navy. The precursors of what came to be known as critical path were developed and put into practice by DuPont between 1940 and 1943 and contributed to the success of the Manhattan Project.

Critical path analysis is commonly used with all forms of projects, including construction, aerospace and defense, software development, research projects, product development, engineering, and plant maintenance, among others. Any project with interdependent activities can apply this method of mathematical analysis. CPM was used for the first time in 1966 for the major skyscraper development of constructing the former World Trade Center Twin Towers in New York City. Although the original CPM program and approach is no longer used, the term is generally applied to any approach used to analyze a project network logic diagram.

The essential technique for using CPM is to construct a model of the project that includes:

### 🔎 History

The CPM is a project-modeling technique developed in the late 1950s by Morgan R. Walker of DuPont and James E. Kelley Jr. of Remington Rand. Kelley and Walker related their memories of the development of CPM in 1989. Kelley attributed the term "critical path" to the developers of the PERT, which was developed at about the same time by Booz Allen Hamilton and the U.S. Navy. The precursors of what came to be known as critical path were developed and put into practice by DuPont between 1940 and 1943 and contributed to the success of the Manhattan Project.

Critical path analysis is commonly used with all forms of projects, including construction, aerospace and defense, software development, research projects, product development, engineering, and plant maintenance, among others. Any project with interdependent activities can apply this method of mathematical analysis.

### 🔎 Basic techniques

The essential technique for using CPM is to construct a model of the project that includes:

A list of all activities required to complete the project (typically categorized within a work breakdown structure)

The time (duration) that each activity will take to complete

Logical end points such as milestones or deliverable items

Using these values, CPM calculates the longest path of planned activities to logical end points or to the end of the project, and the earliest and latest that each activity can start and finish without making the project longer. This process determines which activities are "critical" (i.e., on the longest path) and which have no float/slack or "total float" zero (i.e., can not be delayed without making the project longer).

A project can have several, parallel, near-critical paths, and some or all of the tasks could have free float and/or total float.

**Maddenin ana başlıkları:** History · Basic techniques · Usage · In popular culture

**Komşu kavramlar:**

- [Algorithm](https://en.wikipedia.org/wiki/Algorithm) — In mathematics and computer science, an algorithm  is a finite sequence of mathematically rigorous instructions, typically used to solve a class of specific problems or to perform a computation.
- [Program Evaluation and Review Technique](https://en.wikipedia.org/wiki/Program_Evaluation_and_Review_Technique) — The program evaluation and review technique (PERT) is a statistical tool used in project management, which was designed to analyze and represent the tasks involved in completing a given project.
- [Program evaluation and review technique](https://en.wikipedia.org/wiki/Program_evaluation_and_review_technique) — The program evaluation and review technique (PERT) is a statistical tool used in project management, which was designed to analyze and represent the tasks involved in completing a given project.

*Metin: [İngilizce Vikipedi katkıcıları](https://en.wikipedia.org/wiki/Critical_path_method) · CC BY-SA 4.0 — Görsel: Pertchartcolored.gif: Original uploader was Jeremykemp at… · Public domain · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pert_chart_colored.svg)*

---

## 📝 Çalışma Soruları

1. **Proje yönetimi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
2. **Proje yönetimi** maddesinin «Tarihçe» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
3. **Proje yönetimi** ile **Proje** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
4. **Gantt çizelgesi** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
5. **Gantt çizelgesi** maddesinin «İşlevleri ve yapısı» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
6. **Gantt çizelgesi** ile **Çizelge** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
7. **Work breakdown structure** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
8. **Work breakdown structure** maddesinin «Overview» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
9. **Work breakdown structure** ile **Project management** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
10. **Kritik yol metodu** kavramını, bu bölümü hiç bilmeyen birine iki cümleyle anlat; ardından tanımını yukarıdaki metinle karşılaştır.
11. **Kritik yol metodu** maddesinin «History» başlığını oku ve oradaki üç ana fikri kendi cümlelerinle yaz.
12. **Kritik yol metodu** ile **Algorithm** arasındaki ilişkiyi somut bir örnekle açıkla: hangisi diğerini kapsar, hangisi diğerinin aracıdır?
13. **Proje yönetimi**, **Gantt çizelgesi**, **Work breakdown structure**, **Kritik yol metodu** kavramlarını tek bir şemada birleştir ve her oka ilişkiyi adlandıran bir fiil yaz.

## 🔗 Sonraki Adım

- [Akademik Hazırlık ve Dil — PMP Proje Yönetimi Terminolojisi ve Akademik Hazırlık Modülü](00_Akademik_Hazirlik_ve_Dil/ders_00_terminoloji_ve_akademik_hazirlik.md)
- [Temel Bilimler ve Seminerler — PMP Proje Yönetimi: Temel Aksiyomlar ve Kuramsal Giriş](01_Temel_Bilimler_ve_Giris/ders_01_temel_aksiyomlar_ve_giris.md)
- [Alan Dersleri ve Pratik — PMP Proje Yönetimi: Çekirdek Kuram ve Uygulama](02_Alan_Dersleri/ders_02_cekirdek_kuram_ve_uygulama.md)
- [Seçmeli ve İleri Uygulama — PMP Proje Yönetimi: İleri Uzmanlık ve Proje Tasarımı](03_Secmeli_ve_Ileri_Uygulama/ders_03_ileri_uzmanlik_ve_proje_tasarimi.md)
- [Araştırma ve Bitirme — PMP Proje Yönetimi: Araştırma Metodolojisi ve Bitirme Projesi](04_Arastirma_ve_Bitirme/ders_04_arastirma_metodolojisi_ve_bitirme_projesi.md)
- [Lisansüstü ve Akademik Kariyer — PMP Proje Yönetimi: Lisansüstü Literatür ve Araştırma Metodolojisi](05_Lisansustu_ve_Akademik_Kariyer/ders_05_lisansustu_literatur_ve_arastirma_metodolojisi.md)
- [Sertifikasyon ve Endüstriyel Standartlar — PMP Proje Yönetimi: Endüstriyel Standartlar ve Sertifikasyon Rehberi](06_Sertifikasyon_ve_Endustriyel_Standartlar/ders_06_endustriyel_standartlar_ve_sertifikasyon_rehberi.md)
- [Araştırma Gündemi](ARASTIRMA_GUNDEMI.md) — bu kavramlarda en çok atıf alan güncel çalışmalar
- [Öğrenme ve Kanıt Atölyesi](../../OGRENME_VE_KANIT_ATOLYESI.md) — tanım kartı, makale okuma ve uygulama rehberi
- [Bölüm rehberi](README.md)
