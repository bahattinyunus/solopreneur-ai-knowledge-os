[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🚀 İşletme: İleri Uzmanlık ve Proje Tasarımı
### *İşletme · Kademe 03 Ders ve Uygulama Modülü*

> *“Strateji, ne yapacağınıza olduğu kadar ne yapmayacağınıza karar vermektir.” — **Michael Porter***

Bu modül, temel ve çekirdek kuramı (**Kademe 00–02**) tamamlayan öğrencinin **İşletme** alanında belirli bir uzmanlaşma hattına odaklanarak gerçek dünya kısıtları altında uçtan uca proje tasarlamasını sağlar.

---

## 1. İleri Uzmanlaşma Hatları (Specialization Tracks)

| Uzmanlaşma Hattı | Çekirdek Problem Uzayı | Hedeflenen Başyapıt Çıktısı |
| :--- | :--- | :--- |
| **Kurumsal Strateji & Danışmanlık** | Rekabet analizi, birleşme-devralma ve dönüşüm yönetimi | Yönetim kurulu strateji sunumu |
| **Uluslararası Ticaret & Lojistik** | Çok modlu taşımacılık, gümrük ve tedarik sözleşmeleri | Uçtan uca ihracat/ithalat dosyası |
| **İnsan Kaynakları & Liderlik** | Yetenek mimarisi, ücretlendirme ve örgütsel gelişim | İK politika ve OKR çerçevesi |
| **Girişimcilik & Yenilik Yönetimi** | Ürün-pazar uyumu, yatırım hazırlığı ve büyüme | Yatırımcı sunumu (pitch deck) |

<!-- uaos:gorsel -->
![Fabrika](../../../assets/lessons/factory.webp)

> **🔎 Kavram Odağı · Fabrika** — Fabrika, üretimevi ya da imalathane, içerisinde işlenmemiş veya yarı işlenmiş ürünün işçiler tarafından, makine, araç ve aygıtlar yardımıyla işlenerek tüketime hazır duruma getirildiği sanayi kuruluşu. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Fabrika)
>
> *Görsel: AndreasPraefcke · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wolfsburg_VW-Werk.jpg)*
<!-- /uaos:gorsel -->

---

## 2. Ödünleşim (Trade-Off) ve Tasarım Doğrulama Çerçevesi

İleri düzey **İşletme** projelerinde tek boyutlu optimizasyon yerine aşağıdaki dört kısıt dengelenir:

| Boyut | Temel Soru | Doğrulama Yöntemi |
| :--- | :--- | :--- |
| **Performans / Etki** | Hedeflenen ölçüt ölçülebilir düzeyde karşılanıyor mu? | Kıyaslama, test verisi veya pilot uygulama |
| **Güvenilirlik / Risk** | Kenar durumlar ve olası arıza modları yönetiliyor mu? | Stres testi, FMEA veya duyarlılık analizi |
| **Maliyet / Kaynak** | Zaman, bütçe, enerji veya iş gücü sınırı korunuyor mu? | Bütçe/maliyet tablosu ve alternatif analizi |
| **Etik / Sürdürülebilirlik** | Yasal, çevresel ve toplumsal etki kabul edilebilir mi? | Mevzuat, gizlilik ve yaşam döngüsü kontrolü |

---

## 3. Uygulamalı Proje Geliştirme Aşamaları

1. **Kapsam ve Kısıt Belgesi (Hafta 1–2):** Problem tanımı, ölçülebilir başarı kriterleri ve kapsam dışı maddeler netleştirilir.
2. **Alternatif Tasarım İncelemesi (Hafta 3–5):** En az iki yaklaşım avantaj/dezavantaj matrisiyle karşılaştırılır ve gerekçeli seçim yapılır.
3. **Prototip ve Doğrulama (Hafta 6–11):** Çalışan model, analiz, vaka dosyası veya tasarım iterasyonlarla test edilerek revize edilir.
4. **Final Teslim ve Savunma (Hafta 12–14):** Rapor, yeniden üretilebilir dosyalar ve yönetici özeti akran/jüri değerlendirmesine sunulur.

---

## 4. Önerilen İleri Araç Yığını

- **Analiz & Raporlama:** `Excel/Sheets`, `Power BI/Metabase`, `SQL`, `Python`
- **Proje & İşbirliği:** `Notion`, `Jira/Linear`, `Miro`, `Trello`
- **Süreç & Finans:** `BPMN/Draw.io`, `Odoo/ERPNext`, `Zotero`

---

## 🧪 Çözümlü Hesap Laboratuvarı: Abonelik İş Modelinde Birim Ekonomisi

**Olay:** Bir abonelik girişiminde müşteri başına aylık gelir 200 TL, brüt kâr marjı %70, aylık müşteri kaybı (churn) %4 ve müşteri edinme maliyeti 1.000 TL'dir. Sabit kayıp oranı varsayımıyla beklenen müşteri ömrü $1/\text{churn}$ aydır; yaşam boyu değer aylık brüt katkının bu ömürle çarpımıdır.

```python
# UAOS-ornek: birim-ekonomisi
arpu, marj, churn, cac = 200, 0.70, 0.04, 1_000
aylik_katki = arpu * marj
omur = 1 / churn
ltv = aylik_katki * omur
print(f"Ömür: {omur:.0f} ay | LTV: {ltv:.0f} TL | LTV/CAC: {ltv / cac:.1f} | CAC geri ödeme: {cac / aylik_katki:.1f} ay")
```

**Beklenen çıktı:** `Ömür: 25 ay | LTV: 3500 TL | LTV/CAC: 3.5 | CAC geri ödeme: 7.1 ay`

### Sık yapılan hatalar

- Geliri brüt kâr yerine kullanmak: yaşam boyu değer hizmet maliyeti düşüldükten sonraki katkıyla hesaplanır.
- Ortalama kayıp oranını tüm müşterilere uygulamak: kayıp ilk aylarda yoğunlaşır; kohort bazlı elde tutma eğrisi daha doğru sonuç verir.
- İskonto etmemek: uzun ömürlü müşterilerde gelecekteki katkının bugünkü değeri belirgin biçimde düşer.

### Uygulama görevi

Bitirme projenizdeki iş modeli için üç kohortluk bir elde tutma tablosu kurun, yaşam boyu değeri kohort bazında ve aylık %2 iskonto ile yeniden hesaplayın; sabit kayıp varsayımıyla farkı raporlayın.

### Bu bölümün kaynakları

- Fader, P. & Hardie, B., müşteri yaşam boyu değeri ve elde tutma modelleri üzerine çalışmalar.
- Osterwalder, A. & Pigneur, Y., *Business Model Generation*.
