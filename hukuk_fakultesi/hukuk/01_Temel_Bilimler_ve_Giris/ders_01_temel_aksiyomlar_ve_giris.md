[← Kademe](./README.md) · [📚 Bölüm](../README.md) · [🌌 ZEHRA Ana Sayfa](../../../readme.md)

# 🏛️ Hukukun Temel Aksiyomları: Normlar Hiyerarşisi, Hukuk Kuramı ve Mantık

### *Hukuk · Kademe 01 Ders ve Uygulama Modülü*

> *“Hukuk düzeni, birbirinin yanında duran eşdeğer normların toplamı değil; basamaklar halinde üst üste kurulmuş bir normlar piramididir.”* — **Hans Kelsen**

---

## 🎯 Modülün Amacı

Kademe 01, hukuku yalnızca yürürlükteki maddelerin ezberi olarak değil; tutarlı bir **normatif sistem**, felsefi bir meşruiyet zemini ve biçimsel bir **akıl yürütme disiplini** olarak temellendirir. Hans Kelsen'in Saf Hukuk Kuramı, H. L. A. Hart'ın birincil-ikincil kurallar ayrımı, normlar hiyerarşisi ve tümdengelimli hukuki tasım (*syllogism*) bu modülün çekirdeğini oluşturur.

<!-- uaos:gorsel -->
![Justitia](../../../assets/lessons/lady_justice.webp)

> **🔎 Kavram Odağı · Justitia** — Justitia, Roma mitolojisinde adalet tanrıçasıdır. Yunan mitolojisinde Themis ve Mısır mitolojisinde Ma'at'a denk gelmektedir. Daha çok ahlaki değerlerle güçlendirilmiş bir adalet anlayışını betimlemektedir. Rönesans'tan beri Justitia, bir elinde kılıç diğer elinde terazi bulunan bir kadın olarak tasvir edilmektedir. [Vikipedi'de oku](https://tr.wikipedia.org/wiki/Justitia)
>
> *Görsel: www.Gernot-Keller.com (User: Gernot Keller), London · CC BY 3.0 · [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2007-09-01_Germany_Heidelberg_AlteBruecke_Justitia.jpg)*
<!-- /uaos:gorsel -->

---

## ⚖️ Hukuk Biliminin Temel Aksiyomları

### 1. Normlar Hiyerarşisi (*Stufenbau der Rechtsordnung*)
Hans Kelsen ve Adolf Merkl'in geliştirdiği normlar hiyerarşisine göre her alt norm geçerliliğini bir üst normdan alır ve ona aykırı olamaz. Türk hukuk düzeninde (Anayasa m. 11 ve m. 90/5) bu piramit şu şekilde kurulur:

```mermaid
flowchart TB
    A["Anayasa (1982)\nÜstün ve Bağlayıcı Temel Norm"] --> B["Usulüne Göre Yürürlüğe Konulmuş\nTemel Haklara İlişkin Milletlerarası Antlaşmalar (AY m. 90/5)"]
    B --> C["Kanunlar ve Cumhurbaşkanlığı Kararnameleri\n(Kanun Hükmünde Düzenlemeler)"]
    C --> D["Yönetmelikler\n(Cumhurbaşkanı, Bakanlıklar ve Kamu Tüzel Kişileri)"]
    D --> E["Adsız Düzenleyici İşlemler\n(Tebliğ, Genelge, Yönerge)"]
    E --> F["Bireysel İdari İşlemler ve Yargı Kararları"]
```

### 2. Hukuki Pozitivizm ve Kurallar Sistemi (Kelsen vs. Hart)
- **Hans Kelsen:** Hukuku ahlak, siyaset ve sosyolojiden arındırır. Tüm pozitif hukuk sisteminin geçerliliğini varsayımsal bir **Temel Norm (*Grundnorm*)** üzerinde temellendirir.
- **H. L. A. Hart:** *The Concept of Law* (1961) eserinde hukuku **birincil kurallar** (yükümlülük yükleyen davranış kuralları) ile **ikincil kuralların** (tanıma kuralı — *rule of recognition*, değiştirme kuralı, yargılama kuralı) birleşimi olarak tanımlar.
- **Doğal Hukuk ve Radbruch Formülü:** Pozitif kanun, adalete tahammül edilemeyecek ölçüde aykırılaştığında (örneğin ağır insan hakları ihlallerinde) hukuk niteliğini yitirir (*lex iniusta non est lex*).

### 3. Biçimsel Hukuki Tasım (*Legal Syllogism*) ve Yorum Yöntemleri
Klasik kıta Avrupası yargılamasında hukuk kuralının somut olaya uygulanması tümdengelimli mantık yapısıyla ifade edilir:

$$\text{Büyük Önerme (Norm): } \forall x \; (T(x) \rightarrow R(x))$$
$$\text{Küçük Önerme (Somut Vakıa): } T(a)$$
$$\therefore \text{Hüküm (Hukuki Sonuç): } R(a)$$

Burada $T(x)$ kanundaki soyut vakıa unsurlarını (*Tatbestand*), $R(x)$ hukuki sonucu (*Rechtsfolge*), $a$ ise somut olayı gösterir. Küçük önermenin büyük önermeye uyarlanması (*subsumption / altlama*) sürecinde dört klasik yorum yöntemi birlikte kullanılır: **Sözel (lafzi)**, **Sistematik**, **Tarihsel** ve **Amaçsal (teleolojik)** yorum.

---

## 🔬 Çözümlü Hukuki Muhakeme Uygulaması: Haksız Fiil Altlama Analizi

**Somut Olay:** A, trafik ışığında kırmızı ışıkta geçerek yaya geçidindeki B'ye çarpar; B'nin bacağı kırılır ve 45.000 TL hastane masrafı ile 2 ay iş gücü kaybı doğar.

1. **Büyük Önerme (TBK m. 49/1):** *"Kusurlu ve hukuka aykırı bir fiille başkasına zarar veren, bu zararı gidermekle yükümlüdür."* Unsurlar: (i) Fiil, (ii) Hukuka aykırılık, (iii) Zarar, (iv) Kusur, (v) Uygun illiyet bağı.
2. **Küçük Önerme (Altlama / Subsumption):**
   - *Fiil & Hukuka Aykırılık:* A'nın kırmızı ışıkta geçmesi Karayolları Trafik Kanunu'nu ihlal eden aktif bir davranıştır.
   - *Zarar:* B'nin tedavi giderleri ve kazanç kaybı (TBK m. 54) somut maddi zarardır; bedensel bütünlük ihlali manevi tazminat (TBK m. 56) doğurur.
   - *Kusur & İlliyet Bağı:* A'nın kırmızı ışıkta durmaması en azından ağır ihmaldir; kaza ile yaralanma arasında uygun nedensellik bağı kuruludur.
3. **Hüküm:** $T(a)$ tüm unsurlarıyla gerçekleştiğinden $R(a)$ doğar; A, B'nin maddi ve manevi zararını tazminle yükümlüdür.

---

## 📚 Temel Kaynaklar

- **Gözler, K.**, *Hukuka Giriş* — Hukuk kuralları, kaynaklar, yorum ve mantık.
- **Kelsen, H.**, *Pure Theory of Law (Saf Hukuk Kuramı)* — Normatif pozitivizmin kurucu metni.
- **Hart, H. L. A.**, *The Concept of Law (Hukuk Kavramı)* — Analitik hukuk felsefesi standardı.
- **Işıktaç, Y. & Metin, S.**, *Hukuk Metodolojisi* — Yorum, boşluk doldurma ve hukuki argümantasyon.

---

## 🧪 Çözümlü Hesap Laboratuvarı: Kanuni Faiz Hesabı (Oran Değişikliği Olan Dönem)

Hukuki tasım yalnızca sözel değildir; faiz, süre ve tazminat hesapları da aynı altlama disiplinini ister. **Olay:** 100.000 TL'lik adi (ticari olmayan) bir para borcunda borçlu 1 Mart 2024'te temerrüde düşmüş, borç 1 Mart 2025'te ödenmiştir. Sözleşmede faiz oranı kararlaştırılmamıştır. 3095 sayılı Kanun m. 1 uyarınca kanuni faiz oranı 1 Haziran 2024'e kadar yıllık %9, bu tarihten itibaren yıllık %24'tür (8485 sayılı Cumhurbaşkanı Kararı). Oran dönem ortasında değiştiği için hesap iki döneme bölünür; faiz basit yürütülür.

```python
# UAOS-ornek: yasal-faiz
from datetime import date
ana = 100_000
donemler = [
    (date(2024, 3, 1), date(2024, 6, 1), 0.09),
    (date(2024, 6, 1), date(2025, 3, 1), 0.24),
]
faiz = sum(ana * oran * (bitis - baslangic).days / 365 for baslangic, bitis, oran in donemler)
print(f"Faiz: {faiz:.2f} TL | Toplam: {ana + faiz:.2f} TL")
```

**Beklenen çıktı:** `Faiz: 20219.18 TL | Toplam: 120219.18 TL`

### Sık yapılan hatalar

- Tüm döneme tek oran uygulamak: oran değişikliği yürürlük tarihinden sonraki günlere uygulanır, önceki günler eski oranla hesaplanır.
- Faize faiz yürütmek: 3095 sayılı Kanun m. 3 bileşik faizi yasaklar; işlemiş faiz anaparaya eklenip yeniden faizlendirilmez.
- Ticari işi adi iş gibi hesaplamak: ticari işlerde alacaklı, m. 2/2 uyarınca avans faizi oranını talep edebilir; önce işin niteliği altlanmalıdır.

### Uygulama görevi

Aynı olayı borcun ticari iş olduğu varsayımıyla yeniden kurun: TCMB'nin ilgili dönemlerde ilan ettiği avans faizi oranlarını bulun, dönemlere bölün ve iki sonucu tablo hâlinde karşılaştırın. Hangi olgunun değişmesi hukuki nitelendirmeyi değiştirdi?

### Bu bölümün kaynakları

- 3095 sayılı Kanuni Faiz ve Temerrüt Faizine İlişkin Kanun, m. 1–3.
- 8485 sayılı Cumhurbaşkanı Kararı, 21 Mayıs 2024 tarihli ve 32552 sayılı Resmî Gazete (kanuni faiz oranının 1/6/2024'ten itibaren yıllık %24 uygulanması).
- 6098 sayılı Türk Borçlar Kanunu, m. 88, m. 117–120.
