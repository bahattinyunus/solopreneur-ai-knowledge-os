import type { Question } from "@/lib/assessment";

/** Editorial questions, tied to the worked examples in the core engineering lessons. */
export const ASSESSMENTS: Record<string, Question[]> = {
  bilgisayar_muhendisligi: [
    { id: "amat", prompt: "Önbellek isabet süresi 1 ns, ıska oranı %5, ıska cezası 80 ns ise AMAT kaçtır?", options: ["4 ns", "5 ns", "81 ns", "0,05 ns"], answer: 1, explanation: "AMAT = 1 + 0,05 × 80 = 5 ns. Iska cezası yalnızca ıska oranıyla ağırlıklandırılır." },
    { id: "speedup", prompt: "Programın %80'i dört kat hızlandırılırsa Amdahl yasasına göre toplam hızlanma nedir?", options: ["4 kat", "3,2 kat", "2,5 kat", "1,25 kat"], answer: 2, explanation: "Hızlanma = 1 / (0,20 + 0,80 / 4) = 2,5. Seri kalan bölüm toplam kazancı sınırlar." },
    { id: "lru", prompt: "Kapasitesi iki olan boş LRU önbelleğine 1, 2, 1, 3 erişimleri yapılır. Son durumda hangi anahtarlar kalır?", options: ["1 ve 3", "2 ve 3", "1 ve 2", "Yalnızca 3"], answer: 0, explanation: "Üçüncü erişim 1'i en güncel yapar. 3 eklenirken en uzun süredir kullanılmayan 2 çıkarılır." },
    { id: "graph", prompt: "Dijkstra'nın standart biçimi için hangi koşul gereklidir?", options: ["Tüm kenarlar aynı ağırlıkta olmalı", "Çizge yönsüz olmalı", "Çizgede döngü olmamalı", "Kenar ağırlıkları negatif olmamalı"], answer: 3, explanation: "Negatif kenarlar açgözlü kesinleştirme değişmezini bozabilir; bu durumda Bellman–Ford gibi bir yöntem gerekir." },
  ],
  elektrik_elektronik_muhendisligi: [
    { id: "ohm", prompt: "12 V kaynağa bağlı 1 kΩ ve 2 kΩ seri dirençlerden geçen akım nedir?", options: ["12 mA", "4 mA", "6 mA", "36 mA"], answer: 1, explanation: "Toplam direnç 3 kΩ'dur. I = 12 / 3000 = 0,004 A = 4 mA." },
    { id: "rc", prompt: "R = 10 kΩ, C = 10 µF için RC zaman sabiti kaçtır?", options: ["1 s", "0,001 s", "0,1 s", "100 s"], answer: 2, explanation: "τ = RC = 10.000 × 10 × 10⁻⁶ = 0,1 s. Bir zaman sabitinde ideal kondansatör son değerin yaklaşık %63,2'sine ulaşır." },
    { id: "nyquist", prompt: "1 kHz ile bant sınırlı bir sinyal için ideal örnekleme teoremi ne söyler?", options: ["Örnekleme frekansı 2 kHz'den büyük olmalı", "1 kHz yeterlidir", "500 Hz yeterlidir", "Örnekleme frekansı önemsizdir"], answer: 0, explanation: "İdeal koşul fs > 2 fmax'tır. Gerçek sistemlerde filtre geçiş bandı için ayrıca pay bırakılır." },
    { id: "power", prompt: "230 V RMS, 5 A RMS ve güç faktörü 0,8 için aktif güç kaçtır?", options: ["1.150 W", "1.437,5 W", "184 W", "920 W"], answer: 3, explanation: "Sinüzoidal tek fazlı sistemde P = Vrms × Irms × cosφ = 230 × 5 × 0,8 = 920 W." },
  ],
  endustri_muhendisligi: [
    { id: "little", prompt: "Kararlı bir sistemde saatte 12 iş tamamlanıyor ve ortalama çevrim süresi 0,5 saat. Ortalama sistemdeki iş sayısı nedir?", options: ["24", "6", "12", "0,5"], answer: 1, explanation: "Little yasası: L = λW = 12 × 0,5 = 6 iş. Hız ve süre aynı zaman biriminde olmalıdır." },
    { id: "eoq", prompt: "Yıllık talep 10.000, sipariş maliyeti 50 ve yıllık birim elde tutma maliyeti 2 ise EOQ yaklaşık kaçtır?", options: ["500", "1.000", "707", "5.000"], answer: 2, explanation: "Q* = √(2DS/H) = √(2 × 10.000 × 50 / 2) ≈ 707. Sabit talep ve anlık ikmal varsayılır." },
    { id: "bottleneck", prompt: "Seri üç istasyonun kapasitesi saatte 20, 12 ve 15 iş. Hattın teorik kapasitesi nedir?", options: ["12 iş/saat", "47 iş/saat", "15 iş/saat", "20 iş/saat"], answer: 0, explanation: "Darboğaz en düşük kapasiteli istasyondur. Ara stok hattın uzun dönem kapasitesini 12'nin üzerine çıkarmaz." },
    { id: "utilization", prompt: "Tek sunuculu M/M/1 kuyruğunda λ = 8 ve μ = 10 iş/saat. Kullanım oranı nedir?", options: ["0,2", "1,25", "2", "0,8"], answer: 3, explanation: "ρ = λ/μ = 0,8 < 1. Kararlı modelde L = ρ/(1−ρ) = 4; bu sonuç Poisson geliş ve üstel hizmet varsayımlarına bağlıdır." },
  ],
};