# Otomat Teorisi ve Biçimsel Diller

Bu ders, bilgisayar mühendisliği lisans müfredatının kuramsal temelini oluşturan çekirdek alan dersidir. Biçimsel diller, otomat modelleri, hesaplanabilirlik sınırları ve karar verilebilirlik kavramları matematiksel kesinlikle incelenir.

## 1. Dersin Amacı, Önkoşullar ve Öğrenme Çıktıları

**Dersin Amacı:** Öğrencilerin hesaplama modellerini (sonlu durum makineleri, yığıtlı otomatlar ve Turing makineleri) biçimsel olarak tanımlamalarını, dilleri Chomsky hiyerarşisine göre sınıflandırmalarını, pompa önsözü (pumping lemma) gibi araçlarla dil üyeliği sınırlarını kanıtlamalarını ve karar verilemezlik kavramını mühendislik bağlamında yorumlamalarını sağlamaktır.

**Önkoşullar:** Ayrık Matematik (kümeler, bağıntılar, tümevarım, çizge teorisi) ve Veri Yapıları ve Algoritmalar temelleri.

**Öğrenme Çıktıları:**
1. Deterministik (DFA) ve deterministik olmayan (NFA) sonlu otomatlar ile düzenli ifadeler arasında eşdeğerlik dönüşümleri kurar ve durum minimizasyonu uygular.
2. Düzenli dillerin kapanış özelliklerini ve Pompa Önsözü'nü kullanarak bir dilin düzenli olmadığını matematiksel olarak ispatlar.
3. Bağlamdan bağımsız gramerler (CFG) tasarlar, belirsizliği (ambiguity) analiz eder, Chomsky Normal Formu'na (CNF) dönüşüm yapar ve yığıtlı otomatlar (PDA) inşa eder.
4. Turing makineleri ve Church-Turing tezini açıklar; durma problemi (Halting Problem) üzerinden karar verilemezlik indirgemeleri kurar.
5. $\mathcal{P}$, $\mathcal{NP}$ ve $\mathcal{NP}$-tamlık kavramlarına giriş düzeyinde hâkim olur.

## 2. 14 Haftalık Müfredat Planı

| Hafta | Konu Başlığı | Kuramsal İçerik ve Anahtar Kavramlar |
| :---: | :--- | :--- |
| 1 | Biçimsel Kavramlar ve Alfabeler | Alfabe ($\Sigma$), dizge, $\Sigma^*$, dil, birleştirme, Kleene yıldızı, tümevarım ispatları |
| 2 | Deterministik Sonlu Otomatlar (DFA) | Beşli tanım, geçiş fonksiyonu $\delta$, genişletilmiş $\hat{\delta}$, dil kabulü |
| 3 | Deterministik Olmayan Sonlu Otomatlar (NFA) | $\varepsilon$-geçişleri, altküme inşası (subset construction), DFA–NFA eşdeğerliği |
| 4 | Düzenli İfadeler ve Kleene Teoremi | Düzenli ifade cebiri, NFA'dan düzenli ifadeye durum eleme yöntemi |
| 5 | Düzenli Dillerin Özellikleri ve Minimizasyon | Kapanış özellikleri, Pompa Önsözü, Myhill-Nerode teoremi ve DFA minimizasyonu |
| 6 | Bağlamdan Bağımsız Gramerler (CFG) | Türetme ağaçları, en sol/en sağ türetme, belirsizlik ve doğal dil/derleyici örnekleri |
| 7 | CFG Sadeleştirme ve Normal Formlar | $\varepsilon$/birim/erişilemeyen üretimlerin elenmesi, CNF ve GNF dönüşümleri |
| 8 | Ara Sınav Değerlendirmesi | Düzenli diller, DFA/NFA dönüşümleri ve CFG tasarımı |
| 9 | Yığıtlı Otomatlar (PDA) | Yığın belleği, boş yığın/son durum kabulü, DPDA ve NPDA farkı |
| 10 | CFL Özellikleri ve CYK Algoritması | Bağlamdan bağımsız diller için Pompa Önsözü, kapanış özellikleri, $O(n^3)$ üyelik testi |
| 11 | Turing Makineleri (TM) | Şerit mimarisi, konfigürasyon, çok şeritli ve deterministik olmayan TM eşdeğerliği |
| 12 | Karar Verilebilirlik ve Enumerabilite | Rekürsif ve rekürsif sayılabilir diller, köşegenleme (diagonalization), $A_{TM}$ |
| 13 | İndirgeme ve Rice Teoremi | Haritalama indirgemesi ($\le_m$), Durma Problemi, Post Yazışma Problemi (PCP) |
| 14 | Hesaplama Karmaşıklığına Giriş | Zaman karmaşıklığı, $\mathcal{P}$, $\mathcal{NP}$, polinom indirgeme, Cook-Levin özeti |

## 3. Çekirdek Kuram, Matematiksel Modeller ve Diyagramlar

### 3.1 Sonlu Otomat ve Turing Makinesi Modelleri

Bir deterministik sonlu otomat $M = (Q, \Sigma, \delta, q_0, F)$ beşlisi ile tanımlanır; burada $Q$ sonlu durum kümesi, $\Sigma$ giriş alfabesi, $\delta: Q \times \Sigma \to Q$ geçiş fonksiyonu, $q_0 \in Q$ başlangıç durumu ve $F \subseteq Q$ kabul durumları kümesidir. Genişletilmiş geçiş fonksiyonu özyinelemeli olarak:

$$\hat{\delta}(q, \varepsilon) = q, \qquad \hat{\delta}(q, wa) = \delta(\hat{\delta}(q, w), a)$$

biçimindedir ve kabul edilen dil $L(M) = \{ w \in \Sigma^* \mid \hat{\delta}(q_0, w) \in F \}$ şeklinde yazılır.

### 3.2 Chomsky Hiyerarşisi

```mermaid
flowchart TB
    T0["Tip-0: Kısıtsız Gramerler / Turing Makinesi (RE)"]
    T1["Tip-1: Bağlama Duyarlı Gramerler / Doğrusal Sınırlı Otomat (LBA)"]
    T2["Tip-2: Bağlamdan Bağımsız Gramerler (CFG) / Yığıtlı Otomat (PDA)"]
    T3["Tip-3: Düzenli Gramerler / Sonlu Otomat (DFA / NFA)"]
    T0 --> T1 --> T2 --> T3
```

### 3.3 Düzenli Diller İçin Pompa Önsözü

$L$ düzenli bir dil ise öyle bir $p \ge 1$ pompalama sayısı vardır ki $|s| \ge p$ koşulunu sağlayan her $s \in L$ dizgesi $s = xyz$ biçiminde ayrıştırılabilir:

1. $|y| > 0$,
2. $|xy| \le p$,
3. Her $i \ge 0$ için $xy^iz \in L$.

### 3.4 Turing Makinesi Şerit Mimarisi

```text
+---+---+---+---+---+---+---+---+---+
| B | a | a | b | b | B | B | B |...|   B: Boş sembol
+---+---+---+---+---+---+---+---+---+
              ^
         Okuma/Yazma Kafası
              |
         [ Sonlu Kontrol ]  (q ∈ Q)
```

Bir Turing makinesi $M = (Q, \Sigma, \Gamma, \delta, q_0, q_{\text{accept}}, q_{\text{reject}})$ yedilisidir; $\delta: Q \times \Gamma \to Q \times \Gamma \times \{L, R\}$ geçiş fonksiyonu ile kafa tek adımda durum değiştirir, sembol yazar ve sola/sağa hareket eder.

## 4. Çözümlü Mühendislik Problemi ve Uygulama

### 4.1 Çözümlü Problem: Düzenli Olmama İspatı

**Soru:** $L = \{ 0^n 1^n \mid n \ge 0 \}$ dilinin düzenli olmadığını Pompa Önsözü ile gösteriniz.

**Çözüm:**
1. Çelişki amacıyla $L$'nin düzenli olduğunu ve pompalama sayısının $p \ge 1$ olduğunu varsayalım.
2. $|s| = 2p \ge p$ koşulunu sağlayan $s = 0^p 1^p \in L$ dizgesini seçelim.
3. $|xy| \le p$ şartı nedeniyle $xy$ önekinde yalnızca $0$ sembolleri bulunur; dolayısıyla $y = 0^k$ olup $|y| > 0$ şartından $k \ge 1$'dir.
4. $i = 2$ seçildiğinde $xy^2z = 0^{p+k} 1^p$ elde edilir. $k \ge 1$ olduğundan $0$ sayısı $1$ sayısından fazladır; bu nedenle $xy^2z \notin L$.
5. Bu çelişki varsayımımızı çürütür; $L$ düzenli değildir.

### 4.2 Doğrulanmış Kısa Python Simülasyonu (DFA Çalıştırıcı)

```python
class DFA:
    def __init__(self, states, alphabet, delta, start, accepts):
        self.states = states
        self.alphabet = alphabet
        self.delta = delta
        self.start = start
        self.accepts = accepts

    def accepts_word(self, word):
        state = self.start
        for ch in word:
            if ch not in self.alphabet:
                return False
            state = self.delta[(state, ch)]
        return state in self.accepts

delta = {
    ("q0", "0"): "q1", ("q0", "1"): "q0",
    ("q1", "0"): "q1", ("q1", "1"): "q2",
    ("q2", "0"): "q1", ("q2", "1"): "q0",
}
dfa = DFA({"q0", "q1", "q2"}, {"0", "1"}, delta, "q0", {"q2"})
for test in ["01", "1101", "0010", "100"]:
    print(test, "->", dfa.accepts_word(test))
```

Bu otomat `"01"` ile biten tüm ikili dizgeleri kabul eder (`01 -> True`, `1101 -> True`, `0010 -> False`, `100 -> False`).

### 4.3 Laboratuvar Senaryosu: Sözcüksel Analizör (Lexer) Tasarımı

Öğrenciler küçük bir aritmetik ve atama dili için (tanımlayıcılar, tamsayı/ondalık sabitler, anahtar kelimeler, işleçler) düzenli ifadeler yazar, bunları Thompson inşasıyla $\varepsilon$-NFA'ya, altküme inşasıyla DFA'ya ve Myhill-Nerode denklik sınıflarıyla minimal DFA'ya dönüştürür. Son aşamada JFLAP veya Python betiği ile en uzun eşleşme (maximal munch) kuralı test edilir.

## 5. Temel Ders Kitapları ve Akademik Kaynakça

- Sipser, M. (2012). *Introduction to the Theory of Computation* (3. Baskı). Cengage Learning.
- Hopcroft, J. E., Motwani, R., & Ullman, J. D. (2006). *Introduction to Automata Theory, Languages, and Computation* (3. Baskı). Pearson.
- Linz, P., & Rodger, S. H. (2022). *An Introduction to Formal Languages and Automata* (7. Baskı). Jones & Bartlett Learning.
- Kozen, D. C. (1997). *Automata and Computability*. Springer.
- Rodger, S. H., & Finley, T. W. (2006). *JFLAP: An Interactive Formal Languages and Automata Package*. Jones & Bartlett.

## 6. Öz-Değerlendirme ve Sınav Hazırlık Soruları

1. $\Sigma = \{a, b\}$ üzerinde $a$ sayısının çift ve $b$ sayısının 3 ile bölünebildiği dizgelerin dilini kabul eden minimal DFA'nın kaç durumu vardır? Geçiş tablosunu çiziniz.
2. $\varepsilon$-geçişli bir NFA'nın altküme inşası sırasında durum sayısı en kötü durumda neden $2^{|Q|}$ seviyesine çıkabilir? Örnek bir dil üzerinden açıklayınız.
3. $S \to SS \mid (S) \mid \varepsilon$ gramerinin belirsiz (ambiguous) olduğunu iki farklı ayrıştırma ağacı ile gösterip eşdeğer belirsiz olmayan bir CFG öneriniz.
4. $L = \{ a^i b^j c^k \mid i = j \text{ veya } j = k \}$ dilinin neden deterministik olmayan PDA ile kabul edilebildiğini, ancak deterministik PDA tasarımının neden mümkün olmadığını tartışınız.
5. Durma Problemi'nin ($HALT_{TM}$) karar verilemez olduğunu $A_{TM}$ probleminden indirgeme yaparak kanıtlayınız.
