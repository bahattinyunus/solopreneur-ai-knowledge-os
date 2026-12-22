[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# ⚙️ Açık Kaynak İstihbaratı (OSINT): Çekirdek Kuram ve Uygulama
### *Açık Kaynak İstihbaratı (OSINT) · Kademe 02 Ders ve Uygulama Modülü*

> *“Adalet ve stratejik öngörü, devletlerin ve medeniyetlerin kalıcılığını belirleyen iki temel sütundur.” — **İbn-i Haldun***

Normatif hukuk çerçevesi, çok aktörlü strateji, yapılandırılmış istihbarat analizi ve kamu politikası tasarımını bütünleştirir. Bu modül, **Açık Kaynak İstihbaratı (OSINT)** bölümünün zorunlu alan omurgasını 14 haftalık yapılandırılmış ders ve teslimat planıyla sunar.

---

## 1. 14 Haftalık Çekirdek Müfredat Planı

| Hafta | Ana Konu Başlığı | Biçimsel Kavramlar ve Yöntemler | Uygulama / Laboratuvar Çıktısı |
| :---: | :--- | :--- | :--- |
| 1–2 | Kuramsal ve Normatif Temeller | Devlet teorisi, hukukun kaynakları ve analiz okuryazarlığı | Birincil belge çözümlemesi |
| 3–4 | Kurumsal Yapı ve Anayasal Düzen | Yasama-yürütme-yargı dengesi, idari yapı ve kamu politikası | Kurumsal yetki matrisi |
| 5–6 | Uluslararası Hukuk ve Rejimler | BM Şartı, deniz/hava/siber hukuk, antlaşmalar ve tahkim | Antlaşma ve vaka özeti |
| 7–8 | Strateji, Güvenlik ve Caydırıcılık | Realizm/liberalizm, oyun teorisi, kriz yönetimi ve harp doktrini | Stratejik senaryo değerlendirmesi |
| 9–10 | Bilgi Toplama, OSINT ve Analiz | Yapılandırılmış analiz teknikleri (ACH), teyit ve önyargı önleme | Doğrulanmış açık kaynak brifingi |
| 11–12 | Ekonomi Politik ve Teknoloji Yönetişimi | Yaptırımlar, enerji/hammadde güvenliği, AI/siber egemenlik | Politika etki raporu |
| 13–14 | Müzakere, Kriz Simülasyonu ve Etik | Diplomasi, çok aktörlü masa başı tatbikatı ve insan hakları | Karar verici politika belgesi |

<!-- uaos:gorsel -->
![Arama motoru](../../../assets/lessons/web_search_engine.webp)

> **🔎 Kavram Odağı · Arama motoru** — Web arama motoru veya internet arama motoru, web'de sistematik bir şekilde internet kullanıcılarının istedikleri bilgilere anında erişebilmek için sıkça kullandıkları bir yazılım türüdür. Birincil işlevi internette veya internetin bir kısmında bulunmuş olan verileri bir araya getirmek ve raporlamaktır. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Arama_motoru)
>
> *Görsel: Mplungjan · CC BY-SA 4.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Google_search_result_for_Magic_Flute_opera.png)*
<!-- /uaos:gorsel -->

---

## 2. Çekirdek Süreç ve Sistem Mimarisi

```mermaid
flowchart LR
    A["Stratejik / Hukuki Soru"] --> B["Birincil Mevzuat & Kaynak"]
    B --> C["Hipotez & Aktör Analizi (ACH)"]
    C --> D["Senaryo & Risk Değerlendirmesi"]
    D --> E["Politika / Hukuki Görüş"]
    E -->|"Geri Bildirim & Uygulama"| A
```

---

## 3. Uygulamalı Yapılandırılmış Analiz: Rakip Hipotezler Matrisi (ACH)

1. **Soru Tanımı:** Kriz veya uyuşmazlığın kapsamı, zaman ufku ve kilit karar vericileri netleştirilir.
2. **Hipotez Seti:** Birbirini dışlayan en az 3 alternatif açıklama/senaryo ($H_1, H_2, H_3$) yazılır.
3. **Kanıt ve Tutarlılık:** Doğrulanmış her birincil belge/veri, her hipotezle tutarlı (`+`), tutarsız (`-`) veya nötr (`0`) olarak işaretlenir.
4. **Teşhis Edicilik:** Tüm hipotezleri destekleyen kanıt değil, yalnızca hipotezleri birbirinden ayıran *tutarsız* (`-`) kanıtlar belirleyici kabul edilir.
5. **Önerilen Politika ve Tetikleyiciler:** En düşük tutarsızlığa sahip hipoteze göre eylem seçenekleri, hukuki sınırlar ve erken uyarı göstergeleri (indicators) raporlanır.

---

## 4. Çekirdek Değerlendirme Ağırlıkları

| Bileşen | Ağırlık | Beklenen Kanıt |
| :--- | :---: | :--- |
| **Kuram ve Normatif Temeller (%25)** | — | Hukuk kaynakları, devlet kuramları ve ilkeler. |
| **Strateji ve Uluslararası Sistem (%25)** | — | Aktör analizi, oyun teorisi ve kriz yönetimi. |
| **Analiz Metodolojisi ve OSINT (%25)** | — | ACH, kaynak doğrulama ve önyargı kontrolü. |
| **Politika ve Müzakere (%25)** | — | Vaka çözümü, hukuki görüş ve iletişim. |

---

## 5. Kanonik Ders Kitapları

- **K. N. Waltz / J. J. Mearsheimer** — *Theory of International Politics*: Yapısal realizm ve sistem teorisi.
- **M. Shaw** — *International Law*: Uluslararası hukuk kanonu.
- **R. J. Heuer Jr.** — *Psychology of Intelligence Analysis*: Bilişsel önyargılar ve ACH yöntemi.
- **C. von Clausewitz** — *On War (Savaş Üzerine)*: Strateji ve siyaset ilişkisinin klasiği.
