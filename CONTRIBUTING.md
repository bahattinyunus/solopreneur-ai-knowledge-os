# 🤝 University Courses (ZEHRA v5.5) Katkı Rehberi

> *“Eğer daha uzağı görebildiysem, bu benden önceki devlerin omuzlarında durduğum içindir.”* — **Sir Isaac Newton**

Bu proje, akademik bilgi birikimini organize etmeyi, evrensel standartlara kavuşturmayı ve herkesin özgürce erişimine sunmayı amaçlayan **Zihinsel Etkileşim, Hakikat ve Rehberlik Atlası (ZEHRA v5.5)** deposudur. Katkılarınızla değer kazanır ve büyür! 🌟

---

## 📋 Temel İlkeler ve Standartlar

> *“İlim servetten daha hayırlıdır; zira serveti sen korursun, ilim ise seni korur.”* — **Hz. Ali**

### 1. Dosya ve Klasör İsimlendirme
Proje genelinde **rijit standartlaşma** esastır:
- **Klasörler:** Sadece küçük harf ve alt çizgi (`_`) kullanılmalıdır.
  - ✅ `bilgisayar_muhendisligi`, `yapay_zeka_ve_veri_muhendisligi`
  - ❌ `Bilgisayar Mühendisliği`, `Yapay Zeka`, `yapay-zeka`
- **Dosyalar:** İçerikle uyumlu, küçük harf ve temiz İngilizce/Türkçe ASCII slug kuralları.
  - ✅ `ders_notu_hafta_01.md`, `lab_uygulama.py`, `arastirma_kuantum_hata_duzeltme.md`

### 2. 7-Kademeli Standart Protokol (`00-06`)
Her akademik disiplin aşağıdaki 7 standart kademe dizininden oluşur:
- **`00_Akademik_Hazirlik_ve_Dil`**: Terminoloji, oryantasyon ve hazırlık dökümanları.
- **`01_Temel_Bilimler_ve_Giris`**: Aksiyomatik prensipler, ilkeler ve temel bilimsel kanunlar.
- **`02_Alan_Dersleri`**: Çekirdek alan dersleri, problem çözümleri ve laboratuvar çalışmaları.
- **`03_Secmeli_ve_Ileri_Uygulama`**: Niş alanlar ve derin uzmanlaşma notları.
- **`04_Arastirma_ve_Bitirme`**: İleri araştırma monografları (`arastirma_*.md`), özgün projeler ve sentez çalışmaları.
- **`05_Lisansustu_ve_Akademik_Kariyer`**: Tez hazırlık, literatür taraması ve akademik makale analizleri.
- **`06_Sertifikasyon_ve_Endustriyel_Standartlar`**: Mesleki akreditasyonlar ve sektör normları.

---

## 🚀 ZEHRA v5.5 Katkı İş Akışı (Workflow)

> *“Paylaşılan bilgi çoğalan tek hazinedir.”* — **Farabi**

### 1. 📚 Yeni Ders Notu veya Modül Ekleme
1. İlgili fakülte ya da birim, bölüm ve kademe (`00-06`) dizinine gidin. Yol her zaman `<fakülte veya birim>/<bölüm>/<kademe>/` biçimindedir; tüm bölümlerin listesi [`BOLUMLER.md`](./BOLUMLER.md) dosyasındadır.
2. Kök dizindeki [`templates/COURSE_TEMPLATE.md`](templates/COURSE_TEMPLATE.md) şablonunu temel alın (eski `DERS_SABLONU.md` referanslarını kullanmayın).
3. Şablondaki ZEHRA üstbilgi (metadata) alanlarını, göreli bağlantıları, kuramsal temelleri (LaTeX formülleri ve Mermaid diyagramları dahil), pratik kod örneklerini ve kaynakçayı doldurun.

### 1.1 Mevcut Dersleri Derinleştirme

En değerli katkı, ortak şablonlardan üretilmiş dersleri alana özgü içerikle geliştirmektir:
- Verileri, birimleri ve adımları açık bir çözümlü örnek ekleyin.
- Kod örneklerini çalıştırın; beklenen çıktıyla karşılaştırın.
- Kaynakları yazar ve eser adıyla verin; doğrulanmamış özdeyişler eklemeyin.
- Üstteki gezinme satırını, dosya adını ve tek `#` başlığı koruyun.
- `python scripts/audit_content.py --strict --department <bölüm_klasörü>` ile başlık ve kod bloğu bütünlüğünü kontrol edin. Bu araç içerikleri değiştirmez; kaynak/uygulama eksikliklerini editoryal öneri olarak gösterir.
- Çalıştırılabilir yeni örneklerin çıktıları için `tests/test_content_quality.py` içine bir test ekleyin. Hesabın birimleri ve varsayımları metinde açık olmalıdır.

### 2. 🔬 İleri Araştırma Monografı Yazımı (`arastirma_*.md`)
1. Monografı ilgili disiplinin `04_Arastirma_ve_Bitirme/` kademesi altında `arastirma_<konu_slug>.md` adıyla oluşturun.
2. Dosyanın üst bölümünde mutlaka standart odak alanı etiketini ekleyin:
   ```markdown
   # 🔬 [Monograf Başlığı]

   > **Odak Alanı:** [Kısa, yoğun ve aranabilir disiplinlerarası odak özeti]
   ```
3. Derinlik standardı olarak **en az 2.500 bayt** boyutunda; aksiyomatik temeller, LaTeX matematiksel modelleme, Mermaid sistem/akış diyagramı, karşılaştırmalı tablolar, uygulama kodu/protokolü ve akademik bibliyografya bölümlerini kapsayan bütünsel bir eser hazırlayın.

### 3. ⚙️ Otomatik Derleme, İndeksleme ve Test Doğrulaması
Deponun indeksleri (`assets/curriculum_index.json`), katalogları (`readme.md`, `SUMMARY.md`) ve etkileşimli bilgi grafiği gezgini (`docs/index.html`) deterministik olarak üretilir. Değişikliklerinizi commit etmeden önce mutlaka aşağıdaki adımları çalıştırın:

```bash
# 1. Tüm indeksleri, README/SUMMARY dosyalarını ve docs/index.html gezginini yeniden üretin
python scripts/manage_repo.py --build-all

# 2. Yapısal bütünlük denetimini çalıştırın
python scripts/final_sanity_check.py

# 3. ZEHRA birim ve bütünlük test paketini çalıştırın
python -m unittest discover -s tests -v

# 4. Çalışma ağacının temiz ve senkronize olduğunu doğrulayın
git status --porcelain
```

### 4. Web Sitesi

Site `apps/web/` klasöründedir. Ders değişiklikleri yayın sırasında otomatik yansır; içerik katkısında arayüzü ayrıca değiştirmeniz gerekmez. Arayüz üzerinde çalışmak için [apps/web/README.md](apps/web/README.md) dosyasını okuyun.

### 5. 🐛 Hata Düzeltme & Pull Request Standartları
- Yazım hataları, kırık bağlantılar veya güncellenmesi gereken konular için **Issue** açabilir veya yeni bir dal (branch) üzerinden **Pull Request** gönderebilirsiniz.
- Anlamlı ve konvansiyonel commit mesajları kullanın:
  - `fix: muhendislik_fakultesi/yazilim_muhendisligi link duzeltmesi`
  - `feat: yapay_zeka_ve_veri_muhendisligi/04_Arastirma_ve_Bitirme yeni monograf`
  - `docs: templates/COURSE_TEMPLATE.md guncellemesi`

---

## ⚖️ Hukuki Çekince ve Lisans
Bu depoya eklenen tüm materyaller **MIT Lisansı** kapsamında açık kaynaklıdır. Eklediğiniz içeriklerin telif haklarını ihlal etmediğinden emin olun ve akademik alıntı kurallarına riayet edin.

Katkılarınız için teşekkür ederiz! 🎓

## Yeni bölüm ya da alan eklemek

- Üniversitelerde lisans bölümü olarak açılan bir konu ilgili fakülte klasörüne (`muhendislik_fakultesi/`, `fen_fakultesi/` …), ön lisans programı `meslek_yuksekokullari/` altına girer. Klasör adı bölümün resmî adının küçük harfli, Türkçe karaktersiz hâlidir (`bilgisayar_muhendisligi`).
- Henüz bölümü açılmamış bir konu doğrudan alan adıyla `disiplinlerarasi_alanlar/` (savunma ve güvenlik konuları için `savunma_ve_guvenlik_bilimleri/`) altına eklenir.
- Aynı bölümü ikinci bir adla açmayın; var olan bölümü genişletin. Bir klasörü yeniden adlandırırsanız eski yolu `assets/legacy_paths.json` dosyasına ekleyin ki site eski adresleri yönlendirsin.
- Değişiklikten sonra `python scripts/manage_repo.py --build-all` çalıştırın; fakülte sayfaları, `SUMMARY.md`, `BOLUMLER.md` ve README dosyaları yeniden üretilir.
