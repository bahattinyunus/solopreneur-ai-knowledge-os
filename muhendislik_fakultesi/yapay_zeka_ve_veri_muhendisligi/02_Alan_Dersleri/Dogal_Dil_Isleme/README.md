# Doğal Dil İşleme (Natural Language Processing)

*Yapay Zeka ve Veri Mühendisliği Bölümü · Çekirdek Alan Dersi*

## 1. Dersin Kapsamı, Önkoşulları ve Öğrenme Çıktıları

Doğal Dil İşleme (NLP) dersi, insan dilinin biçimsel ve istatistiksel yapısının hesaplamalı modellerle temsilini, anlaşılmasını ve üretilmesini inceler. Ders, klasik n-gram dil modellerinden ve Türkçe gibi sondan eklemeli (agglutinative) dillerin morfolojik zorluklarından başlayarak yoğun kelime/alt-kelime gömmelerine, Transformer tabanlı büyük dil modellerine (LLM), bilgi destekli üretime (RAG) ve insan tercihleriyle hizalama (RLHF/DPO) yöntemlerine kadar uçtan uca bir mühendislik omurgası sunar.

- **Önkoşullar:** Olasılık ve İstatistik, Doğrusal Cebir, Veri Yapıları ve Algoritmalar, Derin Öğrenme (önerilen eş zamanlı).
- **Öğrenme Çıktıları:**
  1. BPE/Unigram alt-kelime ayrıştırıcılarını ve Türkçe morfolojik analiz boru hatlarını tasarlayıp değerlendirebilir.
  2. İstatistiksel (n-gram, HMM, CRF) ve sinirsel (Transformer) dil modellerini şaşkınlık (perplexity) ve görev metrikleriyle kıyaslayabilir.
  3. Bilgi çıkarımı, adlandırılmış varlık tanıma (NER) ve anlamsal arama tabanlı RAG sistemleri inşa edebilir.
  4. Büyük dil modellerinde halüsinasyon, bağlam kaybı ve veri sızıntısı risklerini nicel değerlendirme protokolleriyle ölçebilir.

---

## 2. 14 Haftalık Ders Planı

| Hafta | Konu Başlığı | Kuramsal Odak | Uygulama / Lab |
| :---: | :--- | :--- | :--- |
| 1 | Dile Hesaplamalı Bakış ve Ön İşleme | Zipf/Heaps yasaları, Unicode normalizasyonu | Türkçe derlem istatistikleri ve temizleme |
| 2 | Alt-Kelime Ayrıştırma ve Morfoloji | BPE, WordPiece, Unigram LM, FST | Sıfırdan BPE tokenizer ve doğurganlık (fertility) analizi |
| 3 | İstatistiksel Dil Modelleri | n-gram, Kneser-Ney yumuşatma, perplexity | Bigram/trigram LM ve OOV deneyi |
| 4 | Metin Sınıflandırma ve Doğrusal Modeller | TF-IDF, Naive Bayes, Lojistik Regresyon | Haber/duygu sınıflandırma baseline'ı |
| 5 | Dağılımsal Anlam ve Kelime Gömmeleri | Word2Vec (SGNS), GloVe, FastText | Alt-kelime gömmelerinde Türkçe analoji testi |
| 6 | Dizi Etiketleme ve Yapısal Tahmin | HMM, Viterbi algoritması, Doğrusal-zincir CRF | POS etiketleme ve NER (BIO şeması) |
| 7 | Dikkat Mekanizması ve Transformer | Çok başlı öz-dikkat, nedensel maske, RoPE | PyTorch ile kodlayıcı-çözücü blokları |
| 8 | Ara Sınav ve Hata Analizi | Kuram, olasılık hesabı ve mimari sorular | Türkçe NER hata taksonomisi sunumu |
| 9 | Ön-Eğitimli Modeller: BERT, T5, GPT | MLM, span corruption, otoregresif hedef | Türkçe BERT ince ayar (fine-tuning) |
| 10 | Parametre-Verimli İnce Ayar (PEFT) | LoRA, QLoRA, önek ayarı (prefix tuning) | Tek GPU'da alan-uyumlu LLM uyarlaması |
| 11 | Bilgi Getirme ve RAG Mimarileri | BM25, yoğun erişim (DPR), hibrit RRF, reranking | Kaynak-atıflı teknik doküman RAG hattı |
| 12 | Hizalama ve Tercih Optimizasyonu | SFT, RLHF (PPO), DPO, ödül modelleme | Sentetik tercih çiftleriyle DPO deneyi |
| 13 | Çıkarım Optimizasyonu ve Değerlendirme | KV-önbelleği, FlashAttention, ROUGE/BERTScore | LLM değerlendirme seti ve yargıç kalibrasyonu |
| 14 | Güvenlik, Çok Dillilik ve Dönem Projesi | Prompt enjeksiyonu, halüsinasyon tespiti | Uçtan uca NLP sistem sunumu |

---

## 3. Çekirdek Matematiksel Temeller

### 3.1 Otoregresif Dil Modelleme ve Şaşkınlık (Perplexity)

$w_{1:T}$ simge (token) dizisinin ortak olasılığı zincir kuralıyla ayrıştırılır:

$$P(w_1, w_2, \ldots, w_T) = \prod_{t=1}^{T} P_\theta\!\left(w_t \mid w_{<t}\right)$$

Modelin test derlemindeki belirsizliği, ortalama negatif log-olabilirliğin üsteli olan şaşkınlık (perplexity) ile ölçülür:

$$\mathrm{PPL}(w_{1:T}) = \exp\!\left(-\frac{1}{T} \sum_{t=1}^{T} \log P_\theta\!\left(w_t \mid w_{<t}\right)\right)$$

### 3.2 Ölçeklenmiş Nokta Çarpım Dikkati (Scaled Dot-Product Attention)

Girdi temsili $X \in \mathbb{R}^{T \times d}$ için $Q = X W_Q$, $K = X W_K$, $V = X W_V$ projeksiyonları ($d_k$ baş boyutu) tanımlandığında dikkat çıktısı:

$$\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{Q K^\top}{\sqrt{d_k}} + M\right) V$$

Burada $M$, nedensel dil modellerinde gelecek konumlara ($j > i$) $-\infty$, diğerlerine $0$ atayan maske matrisidir. $\sqrt{d_k}$ bölmesi, yüksek boyutta iç çarpım varyansının büyümesini engelleyerek softmax'in doymasını önler.

### 3.3 Doğrudan Tercih Optimizasyonu (DPO)

Ayrı bir ödül modeli eğitmeden tercih çiftleri $(x, y_w, y_l)$ üzerinde politika $\pi_\theta$, referans model $\pi_{\text{ref}}$ etrafında şu kayıpla hizalanır:

$$\mathcal{L}_{\mathrm{DPO}}(\theta) = -\mathbb{E}_{(x, y_w, y_l)}\!\left[\log \sigma\!\left(\beta \log \frac{\pi_\theta(y_w \mid x)}{\pi_{\text{ref}}(y_w \mid x)} - \beta \log \frac{\pi_\theta(y_l \mid x)}{\pi_{\text{ref}}(y_l \mid x)}\right)\right]$$

---

## 4. Temel Yöntemler ve Türkçe NLP Mühendisliği

Türkçe gibi sondan eklemeli dillerde tek bir kök onlarca çekim ve yapım eki alabilir (*göz → göz-lük → göz-lük-çü-ler-i-miz-de*). Bu durum üç doğrudan mühendislik sonucu doğurur:
1. **Kelime dağarcığı patlaması:** Kelime düzeyli modellerde bilinmeyen kelime (OOV) oranı yüksektir; BPE veya Unigram tabanlı alt-kelime ayrıştırma zorunludur.
2. **Yüksek simge doğurganlığı (fertility):** İngilizce odaklı tokenizer'lar Türkçe kelimeleri ortalama 2–4 kat daha fazla parçaya böler; bu da hem bağlam penceresini daraltır hem çıkarım maliyetini artırır.
3. **Sözdizimsel esneklik:** Özne-Nesne-Yüklem (SOV) sırası vurgusal nedenlerle değişebildiğinden konum kodlaması ve bağlamsal dikkat kritik önem taşır.

| Görev | Klasik Yöntem | Modern Mimari | Birincil Değerlendirme Metriği |
| :--- | :--- | :--- | :--- |
| Metin Sınıflandırma | TF-IDF + SVM/LR | BERT / RoBERTa ince ayar | Macro-F1, PR-AUC |
| NER / Dizi Etiketleme | CRF (elle özellik) | Token-sınıflandırma Encoder | Span-düzeyi F1 (CoNLL) |
| Anlamsal Erişim | BM25 (leksikal) | Hibrit BM25 + Bi-Encoder + Reranker | Recall@k, MRR, NDCG@10 |
| Özetleme / Üretim | Extractive TextRank | LLM + RAG + doğrulama | BERTScore, atıf doğruluğu |

---

## 5. Çözümlü Problem ve Uygulama Kodu

**Problem:** Bir bigram dil modeli aşağıdaki küçük derlemde eğitilmiştir:
`<s> ali kitap okudu </s>`, `<s> ali okula gitti </s>`, `<s> ayşe kitap aldı </s>`.
Laplace (+1) yumuşatma ve sözlük boyutu $V = 8$ ($\{\text{<s>}, \text{</s>}, \text{ali}, \text{ayşe}, \text{kitap}, \text{okula}, \text{okudu}, \text{gitti}, \text{aldı}\}$ kümesinden `<s>` hariç $8$ hedef simge) varsayımıyla `<s> ali kitap okudu </s>` cümlesinin olasılığını ve şaşkınlığını hesaplayın.

**Çözüm:**
- $C(\text{<s>}) = 3$, $C(\text{<s> ali}) = 2 \implies P(\text{ali} \mid \text{<s>}) = \frac{2+1}{3+8} = \frac{3}{11} \approx 0.2727$.
- $C(\text{ali}) = 2$, $C(\text{ali kitap}) = 1 \implies P(\text{kitap} \mid \text{ali}) = \frac{1+1}{2+8} = \frac{2}{10} = 0.2000$.
- $C(\text{kitap}) = 2$, $C(\text{kitap okudu}) = 1 \implies P(\text{okudu} \mid \text{kitap}) = \frac{1+1}{2+8} = \frac{2}{10} = 0.2000$.
- $C(\text{okudu}) = 1$, $C(\text{okudu </s>}) = 1 \implies P(\text{</s>} \mid \text{okudu}) = \frac{1+1}{1+8} = \frac{2}{9} \approx 0.2222$.
- Ortak olasılık ($T=4$ geçiş): $P = 0.2727 \times 0.2000 \times 0.2000 \times 0.2222 \approx 0.002424$.
- Şaşkınlık: $\mathrm{PPL} = P^{-1/4} \approx 4.507$.

```python
from collections import Counter
import math

def train_bigram_counts(corpus: list[list[str]]) -> tuple[Counter, Counter, set[str]]:
    unigrams: Counter = Counter()
    bigrams: Counter = Counter()
    vocab: set[str] = set()
    for sent in corpus:
        tokens = ["<s>"] + sent + ["</s>"]
        for i in range(len(tokens) - 1):
            unigrams[tokens[i]] += 1
            bigrams[(tokens[i], tokens[i + 1])] += 1
            vocab.add(tokens[i + 1])
    return unigrams, bigrams, vocab

def laplace_perplexity(sent: list[str], unigrams: Counter, bigrams: Counter, vocab_size: int) -> tuple[float, float]:
    tokens = ["<s>"] + sent + ["</s>"]
    log_prob = 0.0
    for i in range(len(tokens) - 1):
        num = bigrams[(tokens[i], tokens[i + 1])] + 1.0
        den = unigrams[tokens[i]] + vocab_size
        log_prob += math.log(num / den)
    t_steps = len(tokens) - 1
    return math.exp(log_prob), math.exp(-log_prob / t_steps)

def main() -> None:
    corpus = [
        ["ali", "kitap", "okudu"],
        ["ali", "okula", "gitti"],
        ["ayşe", "kitap", "aldı"],
    ]
    uni, bi, vocab = train_bigram_counts(corpus)
    prob, ppl = laplace_perplexity(["ali", "kitap", "okudu"], uni, bi, len(vocab))
    print(f"Sozluk boyutu V={len(vocab)} | Olasilik={prob:.6f} | PPL={ppl:.3f}")

if __name__ == "__main__":
    main()
```

---

## 6. Temel Ders Kitapları ve Akademik Kaynakça

- Jurafsky, D., & Martin, J. H. (2025). *Speech and Language Processing* (3rd ed. draft). Stanford University.
- Eisenstein, J. (2019). *Introduction to Natural Language Processing*. MIT Press.
- Tunstall, L., von Werra, L., & Wolf, T. (2022). *Natural Language Processing with Transformers*. O'Reilly.
- Sennrich, R., Haddow, B., & Birch, A. (2016). Neural machine translation of rare words with subword units. *ACL*.
- Lewis, P., et al. (2020). Retrieval-augmented generation for knowledge-intensive NLP tasks. *NeurIPS*.
- Rafailov, R., et al. (2023). Direct preference optimization: Your language model is secretly a reward model. *NeurIPS*.

---

## 7. Öz-Değerlendirme Soruları

1. Laplace (+1) yumuşatması büyük sözlük boyutlarında ($V \approx 50{,}000$) gözlemlenmiş n-gram olasılıklarını neden aşırı baskılar? Kneser-Ney bu sorunu nasıl çözer?
2. `Attention` çıktısı hesaplanırken $Q K^\top$ matrisi neden $\sqrt{d_k}$ ile ölçeklenir? $d_k = 128$ olduğunda ölçekleme kaldırılırsa gradyan davranışı nasıl değişir?
3. Türkçe teknik dokümanlar üzerinde bir RAG sistemi geliştirirken yalnızca yoğun vektör araması (dense retrieval) yerine BM25 + yoğun arama hibrit yaklaşımının hangi sorgu tiplerinde üstün olduğunu açıklayın.
4. LoRA rank değeri $r=8$, giriş/çıkış boyutu $d=4096$ olduğunda tek bir doğrusal katmandaki eğitilebilir parametre sayısını hesaplayın ve tam ince ayara oranını bulun.
5. İki farklı tokenizer kullanan iki LLM'in kelime-bazlı değil simge-bazlı şaşkınlık (perplexity) değerlerini doğrudan karşılaştırmak neden yanıltıcıdır?
