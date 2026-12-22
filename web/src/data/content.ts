// Editorial copy taken from the repository README.

export const QUOTES = [
  { text: "Eğer daha uzağı görebildiysem, bu benden önceki devlerin omuzlarında durduğum içindir.", author: "Sir Isaac Newton" },
  { text: "İlim cesaret ister; cehaletin karanlığını sadece hakikatin sarsılmaz ışığı dağıtabilir.", author: "El-Farabi" },
  { text: "Basitlik, en üst düzeydeki gelişmişliktir.", author: "Leonardo da Vinci" },
];

export type RouteStop = { label: string; faculty: string; dept: string };
export const LEARNING_ROUTES: { title: string; profile: string; stops: RouteStop[] }[] = [
  {
    title: "Yapay Zeka & Bilişsel Sistemler",
    profile: "AI Mimarisi & AGI Araştırmacısı",
    stops: [
      { label: "Matematik", faculty: "fen_fakultesi", dept: "matematik" },
      { label: "Bilgisayar Müh.", faculty: "muhendislik_fakultesi", dept: "bilgisayar_muhendisligi" },
      { label: "Yapay Zeka & Veri Müh.", faculty: "muhendislik_fakultesi", dept: "yapay_zeka_ve_veri_muhendisligi" },
      { label: "Beyin-Bilgisayar Arayüzü", faculty: "disiplinlerarasi_alanlar", dept: "beyin_bilgisayar_arayuzu" },
      { label: "Psikoloji", faculty: "edebiyat_fakultesi", dept: "psikoloji" },
      { label: "Felsefe", faculty: "edebiyat_fakultesi", dept: "felsefe" },
    ],
  },
  {
    title: "Uzay, Havacılık & İleri Enerji",
    profile: "Derin Teknoloji Mühendisi",
    stops: [
      { label: "Fizik", faculty: "fen_fakultesi", dept: "fizik" },
      { label: "Astronomi & Uzay", faculty: "fen_fakultesi", dept: "astronomi_ve_uzay_bilimleri" },
      { label: "Havacılık & Uzay Müh.", faculty: "muhendislik_fakultesi", dept: "havacilik_ve_uzay_muhendisligi" },
      { label: "Kontrol & Otomasyon", faculty: "muhendislik_fakultesi", dept: "kontrol_ve_otomasyon_muhendisligi" },
      { label: "Nükleer Enerji", faculty: "muhendislik_fakultesi", dept: "nukleer_enerji_muhendisligi" },
      { label: "Uzay Madenciliği", faculty: "disiplinlerarasi_alanlar", dept: "uzay_madenciligi_ve_lojistigi" },
    ],
  },
  {
    title: "Siber Egemenlik & Stratejik Savunma",
    profile: "Siber Savunma & Kriptografi Uzmanı",
    stops: [
      { label: "Yazılım Müh.", faculty: "muhendislik_fakultesi", dept: "yazilim_muhendisligi" },
      { label: "Siber Güvenlik Müh.", faculty: "muhendislik_fakultesi", dept: "siber_guvenlik_muhendisligi" },
      { label: "Kuantum Kriptografi", faculty: "disiplinlerarasi_alanlar", dept: "kuantum_iletisim_ve_kriptografi" },
      { label: "Elektronik Harp", faculty: "savunma_ve_guvenlik_bilimleri", dept: "siber_savunma_ve_elektronik_harp" },
      { label: "Açık Kaynak İstihbaratı", faculty: "savunma_ve_guvenlik_bilimleri", dept: "acik_kaynak_istihbarati" },
      { label: "Hukuk & Yapay Zeka Etiği", faculty: "disiplinlerarasi_alanlar", dept: "hukuk_ve_yapay_zeka_etigi" },
    ],
  },
  {
    title: "Biyoteknoloji & Longevity",
    profile: "Hesaplamalı Biyoloji & Hassas Tıp",
    stops: [
      { label: "Biyoloji", faculty: "fen_fakultesi", dept: "biyoloji" },
      { label: "Kimya", faculty: "fen_fakultesi", dept: "kimya" },
      { label: "Moleküler Biyoloji", faculty: "fen_fakultesi", dept: "molekuler_biyoloji_ve_genetik" },
      { label: "Biyoinformatik", faculty: "disiplinlerarasi_alanlar", dept: "biyoinformatik" },
      { label: "Biyomedikal Müh.", faculty: "muhendislik_fakultesi", dept: "biyomedikal_muhendisligi" },
      { label: "Uzun Ömür Bilimi", faculty: "disiplinlerarasi_alanlar", dept: "uzun_omur_bilimi" },
      { label: "Tıp", faculty: "tip_ve_saglik_bilimleri", dept: "tip" },
    ],
  },
  {
    title: "Solopreneur Kaldıraç & Fintek",
    profile: "Bağımsız Kurucu & Sistem Stratejisti",
    stops: [
      { label: "İktisat", faculty: "iktisadi_ve_idari_bilimler_fakultesi", dept: "iktisat" },
      { label: "Finans Müh.", faculty: "muhendislik_fakultesi", dept: "finans_muhendisligi" },
      { label: "Finansal Teknolojiler", faculty: "disiplinlerarasi_alanlar", dept: "finansal_teknolojiler" },
      { label: "Blokzincir & Web3", faculty: "disiplinlerarasi_alanlar", dept: "blokzincir_ve_web3" },
      { label: "Monk Mode", faculty: "ortak_dersler_ve_yetkinlikler", dept: "monk_mode_disiplin_sistemi" },
      { label: "Müzakere & İkna", faculty: "ortak_dersler_ve_yetkinlikler", dept: "muzakere_ve_ikna_sanati" },
    ],
  },
  {
    title: "Medeniyet, Estetik & Mekân",
    profile: "Tasarım Filozofu & Kültürel Mimar",
    stops: [
      { label: "Tarih", faculty: "edebiyat_fakultesi", dept: "tarih" },
      { label: "Zihin Mimarisi", faculty: "ortak_dersler_ve_yetkinlikler", dept: "zihin_mimarisi" },
      { label: "Mimarlık", faculty: "mimarlik_fakultesi", dept: "mimarlik" },
      { label: "Şehir & Bölge Planlama", faculty: "mimarlik_fakultesi", dept: "sehir_ve_bolge_planlama" },
      { label: "Endüstriyel Tasarım", faculty: "mimarlik_fakultesi", dept: "endustriyel_tasarim" },
      { label: "Sanat Tarihi", faculty: "edebiyat_fakultesi", dept: "sanat_tarihi" },
    ],
  },
];

export const MENTAL_MODELS = [
  { name: "İlk İlkeler", en: "First Principles", text: "Bir problemi kabullerden değil, temel doğa gerçeklerinden sıfırdan kurma.", thinker: "Aristoteles, Elon Musk" },
  { name: "İkinci Derece Düşünme", en: "Second-Order Thinking", text: "“Ve sonra ne olacak?” sorusuyla kararların dolaylı ve uzun vadeli sonuçlarını analiz etme.", thinker: "Howard Marks, Frédéric Bastiat" },
  { name: "Tersine Çevirme", en: "Inversion", text: "Başarıyı nasıl elde edeceğini değil, başarısızlıktan nasıl kaçınacağını planlama.", thinker: "Carl Jacobi, Charlie Munger" },
  { name: "Sistem Düşüncesi", en: "Systems Thinking", text: "Parçaları tekil değil, geri besleme döngüleri ve gecikmeler üzerinden anlama.", thinker: "Norbert Wiener, Donella Meadows" },
  { name: "Ockham'ın Usturası", en: "Occam's Razor", text: "Eşit geçerlilikteki hipotezlerden en az varsayım içerenini tercih etme.", thinker: "William of Ockham" },
  { name: "Antikırılganlık", en: "Antifragility", text: "Şok, belirsizlik ve stres altında kırılmak yerine güçlenen yapılar inşa etme.", thinker: "Nassim Nicholas Taleb" },
  { name: "Pareto İlkesi", en: "80/20", text: "Sonuçların %80'inin girdilerin %20'sinden kaynaklandığı yüksek kaldıraç odağı.", thinker: "Vilfredo Pareto" },
  { name: "Yetkinlik Çemberi", en: "Circle of Competence", text: "Gerçekte bildiğin ile bildiğini sandığın arasındaki sınırı dürüstçe çizme.", thinker: "Warren Buffett, Richard Feynman" },
  { name: "Bayesci Güncelleme", en: "Bayesian Updating", text: "Yeni kanıtlar geldikçe inanç ve hipotez olasılıklarını sistematik olarak güncelleme.", thinker: "Thomas Bayes, Pierre-Simon Laplace" },
  { name: "Oyun Kuramı & Nash Dengesi", en: "Game Theory", text: "Çok aktörlü stratejik ortamlarda teşvikleri ve denge noktalarını modelleme.", thinker: "John von Neumann, John Nash" },
  { name: "Entropi & Termodinamik Sınır", en: "Entropy", text: "Her sistemin bakım ve enerji girişi olmadan düzensizliğe sürüklendiğini kavrama.", thinker: "Rudolf Clausius, Ludwig Boltzmann" },
  { name: "Lindy Etkisi", en: "Lindy Effect", text: "Yüzyıllardır ayakta kalan fikir, kitap ve ilkelerin gelecekte de kalıcı olma olasılığı.", thinker: "Benoit Mandelbrot, Nassim Taleb" },
  { name: "Harita Bölge Değildir", en: "The Map Is Not the Territory", text: "Her model gerçeğin basitleştirilmiş bir temsilidir; sınırları unutulmamalıdır.", thinker: "Alfred Korzybski" },
  { name: "Chesterton'ın Çiti", en: "Chesterton's Fence", text: "Bir kurumun veya kuralın neden var olduğunu anlamadan onu yıkmaktan kaçınma.", thinker: "G. K. Chesterton" },
  { name: "Kaldıraç ve Bileşik Etki", en: "Leverage & Compounding", text: "Kod, medya, bilgi ve sermayenin zaman içinde üstel büyüme üreten bileşik dinamikleri.", thinker: "Arşimet, Naval Ravikant" },
  { name: "Yanlışlanabilirlik", en: "Falsifiability", text: "Bir iddianın bilimsel olabilmesi için hangi deneyle çürütülebileceğinin tanımlı olması.", thinker: "Karl Popper" },
];

export const AXIOMS = [
  { title: "Evrensel Bütünlük", text: "Hiçbir disiplin izole bir ada değildir; tüm bilimler, sanatlar ve teknikler aynı hakikat ağacının dallarıdır." },
  { title: "İlk Prensipler Sadakati", text: "Ezberlenmiş analogiler yerine sistemin en temel aksiyomlarına inerek düşünün." },
  { title: "Bimodal Yetkinlik", text: "Analitik kesinliği (kod, matematik, fizik) sentetik derinlikle (felsefe, estetik, dil) birleştirin." },
  { title: "Yüksek Kaldıraç", text: "Zamanınızı sıfır marjinal maliyetle çoğaltılabilen bilgi, kod, medya ve sistem sermayesine yatırın." },
  { title: "Antikırılgan Zihin", text: "Hataları felaket değil, veri kaynağı olarak konumlandırın; belirsizlikten güç kazanın." },
  { title: "Pratik Olmayan Bilgi Ölüdür", text: "Sadece tüketici değil, daima prototipleyen, üreten ve inşa eden bir solopreneur olun." },
  { title: "Zihinsel Netlik ve Sadelik", text: "Bir fikri 10 yaşındaki bir çocuğa basitçe anlatamıyorsanız, onu henüz tam kavramamışsınızdır." },
  { title: "Stoik Zihinsel Hakimiyet", text: "Dış gürültüyü, sosyal onay arayışını ve dikkat tuzaklarını susturun; derin odaklanmaya sığının." },
  { title: "Sürekli Not Alma ve İkinci Beyin", text: "Zihninizi depolama alanı değil, fikir üretme fabrikası olarak kullanın; bilginizi bağlamsal bir ağda arşivleyin." },
  { title: "Alçakgönüllü Merak", text: "Ne kadar çok bilirseniz bilin, bilmediklerinizin okyanusunda bir damla olduğunuzu unutmayın." },
];

export const CHRONOLOGY = [
  { era: "Antik Çağ & Klasik Bilgelik", range: "MÖ 3000 – MS 500", shift: "Geometri, biçimsel mantık, tıp etiği, devlet felsefesi", names: "Thales, Pisagor, Hipokrat, Sokrates, Platon, Aristoteles, Öklid, Arşimet" },
  { era: "İslam Altın Çağı & Beytü'l-Hikme", range: "8. – 14. yüzyıl", shift: "Cebir, algoritmik düşünce, deneysel optik, sibernetik mekanizmalar, tarih sosyolojisi", names: "El-Hârizmî, El-Kindî, El-Fârâbî, İbn-i Heysem, El-Bîrûnî, İbn-i Sînâ, El-Cezerî, İbn-i Haldun" },
  { era: "Rönesans & Bilimsel Devrim", range: "15. – 17. yüzyıl", shift: "Gözlemsel astronomi, kalkülüs, mekanik yasalar, sanat-bilim sentezi", names: "Ali Kuşçu, Leonardo da Vinci, Mimar Sinan, Kopernik, Galileo, Kepler, Descartes, Newton, Leibniz" },
  { era: "Aydınlanma & Endüstriyel Çağ", range: "18. – 19. yüzyıl", shift: "Termodinamik, elektromanyetizma, evrim teorisi, modern kimya ve iktisat", names: "Euler, Gauss, Lavoisier, Faraday, Maxwell, Darwin, Mendel, Ada Lovelace, Nikola Tesla" },
  { era: "Kuantum & Bilişim Çağı", range: "20. yüzyıl", shift: "Görelilik, kuantum mekaniği, hesaplama kuramı, enformasyon teorisi, moleküler biyoloji", names: "Einstein, Dirac, Turing, von Neumann, Shannon, Wiener, Feynman, Cahit Arf, Aziz Sancar" },
  { era: "Polimatik Yapay Zeka Çağı", range: "21. yüzyıl", shift: "Büyük dil modelleri, nöroteknoloji, sentetik biyoloji, kuantum hesaplama ve bireysel kaldıraç", names: "Açık bilim toplulukları, otonom araştırma sistemleri ve Solopreneur Polymath mimarisi" },
];

export const POLYMATH_MODELS = [
  { name: "Leonardo da Vinci", model: "Bütüncül görsel & mekanik zeka", text: "Curiosità, Dimostrazione ve Connessione: kesintisiz merak, bilgiyi deneyimle sınama ve anatomi, hidrolik, resim, müzik gibi alakasız görünen alanlar arasında yapısal örüntüler kurma." },
  { name: "İbn-i Sînâ", model: "Ansiklopedik epistemoloji & sentez", text: "Tıbbi gözlemi Aristo mantığı ve metafizikle sentezleyerek dönemin bilgisini El-Kânûn fî't-Tıbb ve Kitâbü'ş-Şifâ ile modülerleştirdi." },
  { name: "El-Bîrûnî", model: "Karşılaştırmalı ampirik doğrulama", text: "Astronomi, jeodezi, farmakoloji ve kültür tarihini önyargısız gözlem, hassas ölçüm ve çapraz kaynak doğrulamasıyla birleştirdi." },
  { name: "Gottfried Wilhelm Leibniz", model: "Evrensel karakteristika", text: "Kalkülüsü, monadolojiyi ve ikili sayı sistemini tek bir evrensel sembolik dil potasında eritti." },
  { name: "Johann Wolfgang von Goethe", model: "Morfolojik düşünce", text: "Edebiyat şaheserleri üretirken bitki morfolojisi, anatomi ve renk teorisi üzerine çığır açan bilimsel eserler verdi." },
  { name: "Nikola Tesla", model: "Zihinsel simülasyon & prototipleme", text: "Fikirleri fiziksel olarak üretmeden önce zihninde üç boyutlu çalıştırıp aşınma paylarına kadar test etti." },
];

export const METHODS = [
  { name: "Zettelkasten & İkinci Beyin", text: "Notları izole depolamak yerine çift yönlü bağlantılarla birbirine bağlayarak disiplinlerarası yeni sentezler üretin." },
  { name: "Feynman Tekniği", text: "Bir konuyu gerçekten anlamak için onu en temel diliyle, analojilerle, 10 yaşındaki birine anlatır gibi açıklayın." },
  { name: "Aralıklı Tekrar", text: "Ebbinghaus unutma eğrisini yenmek için bilgiyi genişleyen zaman aralıklarında aktif olarak geri çağırın." },
  { name: "İlk Prensiplerden Çözümleme", text: "Karmaşık sistemleri en temel doğrularına ve fizik kanunlarına indirgeyip sıfırdan inşa edin." },
  { name: "Derin Çalışma & Monk Mode", text: "Dikkat dağıtıcı uyaranları tamamen susturarak akış durumunda kesintisiz odak blokları oluşturun." },
  { name: "Solopreneur Kaldıraç Matrisi", text: "Öğrendiğiniz her soyut teoriyi sıfır marjinal maliyetle çoğaltılabilen yazılıma, açık kaynak araca veya dijital esere dönüştürün." },
];

export const WEEKLY_RHYTHM = [
  { block: "Pazartesi – Çarşamba · sabah", mode: "Deep Work (90+90 dk)", tiers: "01 – 02", goal: "Ana dikey disiplinde kuram, problem çözümü ve kod/laboratuvar pratiği" },
  { block: "Perşembe – Cuma · sabah", mode: "Sentez & prototipleme", tiers: "03 – 04", goal: "Açık kaynak PoC, simülasyon veya araştırma monografı taslağı" },
  { block: "Cumartesi · sabah", mode: "Yatay polimatik keşif", tiers: "00 – 01", goal: "İkincil bir fakülteden çapraz okuma: felsefe, hukuk, biyoloji, iktisat" },
  { block: "Pazar · akşam", mode: "Arşivleme & retrospektif", tiers: "05 – 06", goal: "Zettelkasten bağlantıları, Anki kartları ve haftalık bilgi denetimi" },
];

export const EXPERTISE_SHAPES = [
  { glyph: "I", name: "Dar Uzman", structure: "Tek dikey sütun", uaos: "1 disiplin (00–06)", edge: "Standart kurumsal rol; teknolojik kırılmalara karşı kırılgan." },
  { glyph: "T", name: "Genelci Uzman", structure: "1 derin dikey + geniş yatay", uaos: "1 ana + 5 yardımcı (00–01)", edge: "Disiplinlerarası iletişim ve sistem mimarisi kurma gücü." },
  { glyph: "Π", name: "Çift Çekirdekli Polimat", structure: "2 derin dikey + geniş yatay", uaos: "2 tam disiplin (00–06) + sentez", edge: "Alanların kesişiminde tekel değer üretimi." },
  { glyph: "M", name: "Solopreneur Polymath", structure: "Çoklu derin sütun + otomasyon", uaos: "3+ disiplin + CLI & araştırma", edge: "Tek başına bir Ar-Ge enstitüsü ölçeğinde çıktı." },
];

export const LEVERAGE_LAYERS = [
  { name: "Kod & Otomasyon", text: "Sıfır marjinal maliyetli yazılımlar." },
  { name: "Açık Bilim & Medya", text: "Monograflar, teknik makaleler, eğitim serileri." },
  { name: "Epistemik Sermaye", text: "Zettelkasten ağları, patent ve standart üretimi." },
  { name: "Topluluk & Kurumsal Mimari", text: "Açık kaynak ekosistemler." },
];

export const DATASETS = [
  { name: "MIT OpenCourseWare Ders Kataloğu", records: 2585, license: "CC BY-NC-SA 4.0" },
  { name: "OpenAlex Küresel Bilgi Taksonomisi", records: 4516, license: "CC0 1.0" },
  { name: "OpenAlex En Çok Atıf Alan Açık Erişim Makaleleri", records: 4200, license: "CC0 metadata / OA" },
  { name: "Wikipedia (TR) Disiplin Korpusu", records: 357, license: "CC BY-SA 4.0" },
  { name: "Wikipedia (EN) Disiplin Korpusu", records: 312, license: "CC BY-SA 4.0" },
  { name: "OpenStax Hakemli Açık Ders Kitapları", records: 130, license: "CC BY 4.0 / CC BY-NC-SA" },
  { name: "OpenLibrary Ders Kitabı Bibliyografyası", records: 2792, license: "CC0 / Public Metadata" },
  { name: "arXiv Bilimsel Ön Baskı Makaleleri", records: 1794, license: "arXiv / Open Metadata" },
];

export const FAQ = [
  { q: "Neden bu kadar geniş ve çok disiplinli bir yapı kuruldu?", a: "Gerçek dünya ve çığır açan keşifler tek bir alana sıkışmış değildir. Tıbbı yapay zekayla, hukuku bilişimle, mühendisliği felsefeyle sentezleyebilen T-Tipi, Π-Tipi ve M-Tipi polimat zihinler geleceğin egemen bireyleri olacaktır." },
  { q: "İçerikler tamamen açık kaynak ve ücretsiz mi?", a: "Evet. Tüm sistem MIT Lisansı altındadır; bilgiye erişim evrensel bir insanlık hakkıdır." },
  { q: "Bir disiplini çalışırken 7 kademeyi nasıl takip etmeliyim?", a: "00 ile terminoloji ve dil hazırlığını tamamlayın; 01 ve 02 ile teorik ve çekirdek müfredatı hazmedin; 03 ile niş alanlarda derinleşip 04 ve 06 ile somut açık kaynak projeler ve endüstriyel sertifikasyonlarla süreci taçlandırın." },
  { q: "CLI araçlarını çalıştırmak için ekstra paket kurmam gerekiyor mu?", a: "Hayır. scripts/search_curriculum.py ve scripts/manage_repo.py yalnızca Python standart kütüphanesiyle, sıfır bağımlılıkla çalışacak şekilde tasarlanmıştır." },
  { q: "Yeni bir disiplin veya araştırma monografı nasıl ekleyebilirim?", a: "İlgili disiplinin 04_Arastirma_ve_Bitirme/ klasörüne arastirma_<konu>.md formatında monografınızı ekleyin, ardından python scripts/manage_repo.py --build-all komutuyla indeksleri ve bütünlük testlerini güncelleyip Pull Request gönderin." },
  { q: "Bu depoyu Obsidian veya Notion gibi araçlarla kullanabilir miyim?", a: "Evet. Depo tamamen düz Markdown dosyalarından oluştuğu için doğrudan bir Obsidian kasası olarak açılabilir, graf görünümünde gezilebilir ve kişisel notlarınızla çatallanarak özelleştirilebilir." },
  { q: "Akademik çalışmalarımda UAOS'a nasıl atıf verebilirim?", a: "Depo kök dizinindeki CITATION.cff dosyasını veya bu sayfanın sonundaki BibTeX kaydını doğrudan kullanabilirsiniz." },
];

export const BIBTEX = `@dataset{cetin_2026_uaos,
  author    = {Çetin, Bahattin Yunus},
  title     = {University Courses (UC): Evrensel Akademik İşletim Sistemi \\& Solopreneur Bilgi Mimarisi},
  year      = {2026},
  version   = {5.5.0},
  publisher = {GitHub},
  url       = {https://github.com/bahattinyunus/solopreneur-ai-knowledge-os},
  license   = {MIT}
}`;
