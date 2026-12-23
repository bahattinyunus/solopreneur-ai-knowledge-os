[📚 Bölüm](README.md) · [🗂️ Kavram Sözlüğü](../../KAVRAM_SOZLUGU.md) · [🌌 ZEHRA Ana Sayfa](../../readme.md)

# 🧩 PMP Proje Yönetimi — Kavram Dosyası

> Bu dosya bölümün 4 çekirdek kavramını tek sayfada toplar: tanım, maddenin ana başlıkları, komşu kavramlar ve çalışma soruları. Metinler `scripts/fetch_concept_dossiers.py` ile Vikipedi'den derlenir (son derleme: 2026-12-23) ve [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.tr) ile paylaşılır.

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

**Maddenin ana başlıkları:** Tarihçe · Yaklaşımlar · Aşamalar

**Komşu kavramlar:**

- [Proje](https://tr.wikipedia.org/wiki/Proje) — Proje, bir probleme çözüm bulma ya da beliren bir fırsatı değerlendirmeye yönelik, bir ekibin, başlangıcı ve bitişi belirli bir süre ve sınırlı bir finansman dahilinde, birtakım kaynaklar kullanarak, müşteri…
- [Esneklik](https://tr.wikipedia.org/wiki/Esneklik) — Esneklik, bir cismin üzerine kuvvet uygulandığında cismin şeklinin değişmesi; kuvvet kaldırıldığında cismin ilk haline gelmesidir.

*Metin: [Türkçe Vikipedi katkıcıları](https://tr.wikipedia.org/wiki/Proje_y%C3%B6netimi) · CC BY-SA 4.0 — Görsel: Ninamorrison · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cogs-Baravs-6-Steps-Project-Management_.png)*

---

## 2. Gantt çizelgesi

![Gantt çizelgesi](../../assets/lessons/gantt_chart.webp)

Gantt çizelgesi, Henry Gantt tarafından tasarlanan, iş yönetiminde planlılığı sağlamaya yönelik grafik tasarımıdır. Gantt çizelgeleri, yükleme ve planlamada yararlı olan görsel yardımcılardır. Grafikler, iş merkezleri ve işgücü gibi kaynakların kullanımını göstermektedir. Yüklemede kullanıldığında, Gantt çizelgeleri çeşitli bölümlerin, makinelerin veya tesislerin yükleme ve boşta kalma sürelerini göstermektedir. Yöneticinin hangi ayarlamaların uygun olduğunu bilmesi için sistemdeki ilgili iş yüklerini görüntülemekle yükümlüdür. Örneğin, bir iş merkezi aşırı yüklendiğinde, iş gücünü artırmak için düşük yüklü bir merkezden çalışanlar geçici olarak transfer edilebilmektedir. Veya bekleyen işler farklı iş merkezlerinde işlenebilirse, yüksek yüklü merkezlerdeki bazı işler düşük yüklü merkezlere aktarılabilmektedir. Çok yönlü ekipman da merkezler arasında transfer edilebilmektedir. Gantt yük çizelgesinin önemli bir sınırlaması vardır: beklenmedik arızalar veya bir işin yeniden işlenmesini gerektiren insan hataları gibi üretim değişkenliğini hesaba katmaz. Sonuç olarak, yeni işleri ve revize edilmiş zaman tahminlerini hesaba katmak için çizelge de düzenli olarak güncellenmelidir. Devam eden işleri izlemek için bir Gantt zaman çizelgesi grafiği kullanılmaktadır. Ayrıca proje zamanlaması için de kullanılmaktadır. Hangi işlerin programa uygun olduğunu ve hangilerinin programın ilerisinde veya gerisinde olduğunu göstermektedir. Uygulamada, grafiğin birçok versiyonu bulunmaktadır.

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
- [Bölüm rehberi](README.md)
