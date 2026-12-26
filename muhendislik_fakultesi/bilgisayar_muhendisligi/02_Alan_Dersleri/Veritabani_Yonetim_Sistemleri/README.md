# Veritabanı Yönetim Sistemleri

Bu ders, ilişkisel veritabanlarının kuramsal temelini (ilişkisel cebir, fonksiyonel bağımlılıklar, normalizasyon), SQL dilini, disk tabanlı depolama/indeksleme motorlarını, sorgu iyileştirmeyi ve işlem (transaction) yönetimini kapsar.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin gerçek dünya bilgi sistemlerini ER/EER diyagramlarıyla kavramsal olarak modellemelerini, kayıpsız ve bağımlılık koruyucu ilişkisel şemalar tasarlamalarını, yüksek performanslı SQL sorguları ve B+ ağaç indeksleri oluşturmalarını ve ACID güvencelerini sağlayan eşzamanlılık ile kurtarma mekanizmalarını kavramalarını sağlamaktır.

**Önkoşullar:** Veri Yapıları ve Algoritmalar, Ayrık Matematik (kümeler ve bağıntılar).

**Öğrenme Çıktıları:**
1. Varlık-İlişki (ER) diyagramlarını ilişkisel şemaya dönüştürür; birincil/yabancı anahtar ve bütünlük kısıtlarını tanımlar.
2. İlişkisel cebir ifadeleri yazar ve karmaşık SQL (alt sorgular, pencere fonksiyonları, CTE) sorguları geliştirir.
3. Fonksiyonel bağımlılık kümesi kapanışını hesaplar; şemaları 1NF, 2NF, 3NF ve BCNF düzeylerine ayrıştırır.
4. B+ ağacı ve özet indeks yapılarının disk I/O maliyetlerini hesaplayarak sorgu yürütme planlarını (`EXPLAIN ANALYZE`) yorumlar.
5. Çakışma serileştirilebilirliğini (conflict serializability) öncelik çizgesiyle test eder; 2PL, MVCC ve ARIES kurtarma mantığını açıklar.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | VTYS Mimarisi ve Veri Modelleri | ANSI/SPARC üç şema mimarisi, veri bağımsızlığı, ilişkisel model |
| 2 | ER ve EER Modelleme | Varlık kümeleri, kardinalite, zayıf varlık, genelleme/özelleme |
| 3 | İlişkisel Cebir ve Hesap | $\sigma, \pi, \bowtie, \cup, -, \div$ işleçleri, cebirsel eşdeğerlikler |
| 4 | SQL DDL ve Temel Sorgulama | Kısıtlar, JOIN türleri, toplama (GROUP BY/HAVING), alt sorgular |
| 5 | İleri SQL | CTE (`WITH`), özyinelemeli sorgular, pencere fonksiyonları, görünümler, tetikleyiciler |
| 6 | Fonksiyonel Bağımlılıklar | Armstrong aksiyomları, nitelik kapanışı ($X^+$), minimal örtü |
| 7 | Normalizasyon Kuramı | 1NF, 2NF, 3NF, BCNF, kayıpsız birleşim (lossless join), bağımlılık koruma |
| 8 | Ara Sınav Değerlendirmesi | ER modelleme, ilişkisel cebir, SQL ve normalizasyon |
| 9 | Fiziksel Depolama ve Dosya Düzeni | Sayfa/slotted-page yapısı, tampon havuzu (buffer pool), değiştirme politikaları |
| 10 | İndeksleme Mimarisi | B+ ağacı ekleme/bölünme, kümelenmiş/kümelenmemiş indeks, hash/bitmap indeks |
| 11 | Sorgu İşleme ve Eniyileme | Dış sıralama, Nested-Loop/Hash/Sort-Merge Join, maliyet tabanlı planlayıcı |
| 12 | İşlem Yönetimi ve ACID | Atomiklik, tutarlılık, yalıtım, kalıcılık, anomali türleri (dirty/phantom read) |
| 13 | Eşzamanlılık Kontrolü | Çakışma serileştirilebilirliği, 2PL, zaman damgası, MVCC, yalıtım düzeyleri |
| 14 | Hata Kurtarma ve Dağıtık/NoSQL | WAL günlüğü, checkpoint, ARIES özeti, CAP teoremi ve NoSQL aileleri |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Normalizasyon Karar Koşulları

$R$ ilişkisinde her önemsiz olmayan fonksiyonel bağımlılık $X \to A$ ($A \notin X$) için:
- **BCNF:** $X$ bir süper anahtar olmalıdır.
- **3NF:** $X$ bir süper anahtar **veya** $A$ bir asal nitelik (bir aday anahtarın üyesi) olmalıdır.

İki alt şemaya ayrıştırmanın ($R = R_1 \cup R_2$) **kayıpsız birleşim** (lossless-join) özelliği taşıması için gerekli ve yeterli koşul:

$$(R_1 \cap R_2) \to R_1 \quad \text{veya} \quad (R_1 \cap R_2) \to R_2$$

### 3.2 Sorgu İşleme ve Depolama Motoru Mimarisi

```mermaid
flowchart TB
    Q["SQL Sorgusu"] --> P["Ayrıştırıcı ve Mantıksal Plan"]
    P --> O["Maliyet Tabanlı Eniyileyici (Optimizer)"]
    O --> E["Yürütme Motoru (Join/Scan Operatörleri)"]
    E --> B["Tampon Havuzu (Buffer Pool) ve Kilit/İşlem Yöneticisi"]
    B --> D["Disk: B+ Ağacı İndeksler + Veri Sayfaları + WAL"]
```

### 3.3 B+ Ağacı Yapısı

```text
Kök:              [  30  |  60  ]
                 /       |       \
Yapraklar: [10|20] <-> [30|40|50] <-> [60|70|80]  (Çift bağlı aralık tarama)
```

Tüm kayıt işaretçileri/satırlar yaprak düzeyinde sıralı tutulur; yapraklar arası bağlı liste sayesinde `BETWEEN` gibi aralık sorguları $O(\log_d N + K)$ I/O ile tamamlanır.

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Aday Anahtar ve BCNF Ayrıştırması

**Soru:** $R(A, B, C, D)$ şeması üzerinde $F = \{ A \to B, \; B \to C, \; C \to D \}$ bağımlılıkları verilmiştir. Aday anahtarı bulunuz, 3NF/BCNF durumunu test ediniz ve kayıpsız BCNF ayrıştırması yapınız.

**Çözüm:**
1. Sağ taraflarda hiç yer almayan tek nitelik $A$'dır. Kapanış: $A^+ = \{A, B, C, D\} = R$. Tek aday anahtar $\{A\}$'dır.
2. $B \to C$ ve $C \to D$ bağımlılıklarında sol taraflar ($B$ ve $C$) süper anahtar değildir, sağ taraflar da asal nitelik değildir; şema 2NF'tedir ancak 3NF ve BCNF değildir.
3. $C \to D$ ihlalinden bölme: $R_1(C, D)$ ve $R_2(A, B, C)$.
4. $R_2$'de $B \to C$ ihlalinden bölme: $R_3(B, C)$ ve $R_4(A, B)$.
5. Sonuç: $\{ R_4(A, B), R_3(B, C), R_1(C, D) \}$. Her alt şema BCNF'tedir, tüm bağımlılıklar korunur ve ortak sütunlar anahtar olduğundan ayrıştırma kayıpsızdır.

### 4.2 Doğrulanmış Kısa SQL Örneği: Pencere Fonksiyonu ile Sıralama

```sql
WITH bolum_ozet AS (
    SELECT ogrenci_id, bolum_kodu, gno,
           DENSE_RANK() OVER (PARTITION BY bolum_kodu ORDER BY gno DESC) AS sira
    FROM ogrenciler
    WHERE durum = 'AKTIF'
)
SELECT ogrenci_id, bolum_kodu, gno, sira
FROM bolum_ozet
WHERE sira <= 3
ORDER BY bolum_kodu, sira;
```

### 4.3 Laboratuvar Senaryosu: PostgreSQL İndeks ve Plan İyileştirme

Öğrenciler PostgreSQL üzerinde 1 milyon satırlık bir sipariş tablosu oluşturur. İndekssiz sorgu (`Seq Scan`), tekil B-ağacı indeksi ve bileşik `(musteri_id, tarih DESC)` indeksi için `EXPLAIN (ANALYZE, BUFFERS)` çıktılarını karşılaştırıp tampon okuma (shared hit/read) ve çalışma süresi iyileşmesini raporlar.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Silberschatz, A., Korth, H. F., & Sudarshan, S. (2019). *Database System Concepts* (7. Baskı). McGraw-Hill.
- Elmasri, R., & Navathe, S. B. (2016). *Fundamentals of Database Systems* (7. Baskı). Pearson.
- Ramakrishnan, R., & Gehrke, J. (2003). *Database Management Systems* (3. Baskı). McGraw-Hill.
- Kleppmann, M. (2017). *Designing Data-Intensive Applications*. O'Reilly.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. BCNF ayrıştırmasının her zaman kayıpsız birleşimli olmasına karşın neden her zaman bağımlılık koruyucu olmadığını bir örnekle gösteriniz.
2. Hash Join ile Sort-Merge Join algoritmalarının bellek ($M$) ve tablo büyüklükleri ($N_R, N_S$) açısından hangi durumlarda birbirine tercih edileceğini açıklayınız.
3. Öncelik çizgesi (precedence graph) çevrim içerdiğinde çizelge neden çakışma serileştirilebilir değildir? Bu durum görünüm serileştirilebilirliğini de kesin olarak dışlar mı?
4. PostgreSQL'de MVCC yaklaşımının okuyucu-yazıcı bloklamalarını nasıl azalttığını ve `VACUUM` işleminin neden gerekli olduğunu açıklayınız.
5. Önden yazmalı günlükleme (Write-Ahead Logging - WAL) protokolünde kirli bir veri sayfası diske yazılmadan önce neden ilgili günlük kaydı kalıcı belleğe aktarılmalıdır?
