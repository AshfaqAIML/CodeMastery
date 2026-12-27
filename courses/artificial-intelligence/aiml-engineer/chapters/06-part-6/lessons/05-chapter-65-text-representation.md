---
lesson_id: AIML-ENGINEER-CH06-L05
title: "Text Representation"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 66
order: 5
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-65-text-representation"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Text Representation

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why text representation is the foundational problem of NLP

- Build Bag of Words and TF-IDF representations from scratch and with scikit-learn

- Understand and implement n-gram models

- Grasp the mathematics of Word2Vec (CBOW and Skip-gram) and train embeddings

- Use pre-trained GloVe and FastText embeddings in real NLP pipelines

- Compute and work with sentence-level embeddings

- Know exactly when to use which representation for which task

- Recognize how classical representations connect to modern transformer embeddings

### Introduction

Every NLP algorithm, from the simplest spam detector to the most sophisticated LLM, faces the same fundamental question: how do you turn words into numbers?

Computers operate on numbers. Language is not numbers. Bridging this gap — converting the infinite richness of human language into mathematical objects that algorithms can process — is the text representation problem. It is arguably the most important problem in NLP, and the history of NLP is largely the history of increasingly powerful solutions to it.

This chapter covers the complete evolution: from sparse, high-dimensional Bag of Words vectors that treat every word independently, through TF-IDF's elegant weighting scheme, to dense Word2Vec embeddings that capture semantic relationships, to modern sentence embeddings that encode meaning in a few hundred dimensions. Each step solves a specific failure of the previous approach. Understanding why each method exists makes you a far better engineer than simply knowing how to call the API.

Every representation in this chapter connects directly to production systems: TF-IDF powers BM25 retrieval in RAG pipelines, word embeddings are the input layer of every language model, and sentence embeddings are the foundation of vector databases.

### 67.1 Bag of Words (BoW)

### The Core Idea

Bag of Words is the simplest possible text representation. It ignores word order, grammar, and context entirely. It treats a document as an unordered collection (a "bag") of words and represents it as a vector of word counts.

```py
Corpus:
  Doc 1: "the cat sat on the mat"
  Doc 2: "the cat sat on the hat"
  Doc 3: "the dog sat on the log"

Vocabulary: {cat, dog, hat, log, mat, on, sat, the}
             [  0,   1,   2,   3,   4,  5,   6,   7]

BoW Vectors:
  Doc 1: [1, 0, 0, 0, 1, 1, 1, 2]  ← 'the' appears twice
  Doc 2: [1, 0, 1, 0, 0, 1, 1, 2]
  Doc 3: [0, 1, 0, 1, 0, 1, 1, 2]

Similarity: Doc 1 ↔ Doc 2 are more similar than Doc 1 ↔ Doc 3
            (they share more word counts)
```

### BoW From Scratch

```py
import numpy as np
import re
from collections import Counter, defaultdict
from typing import List, Dict, Tuple, Optional
import matplotlib.pyplot as plt
import seaborn as sns

class BagOfWords:
    """
    Bag of Words vectorizer built from scratch.
    
    Mirrors scikit-learn's CountVectorizer interface
    so you understand exactly what the library does internally.
    
    Pipeline:
    raw text → tokenize → build vocabulary → encode → count vector
    """

    def __init__(self,
                 min_df: int = 1,
                 max_df: float = 1.0,
                 max_features: Optional[int] = None,
                 stop_words: Optional[List[str]] = None,
                 ngram_range: Tuple[int,int] = (1, 1)):
        """
        min_df:       minimum document frequency (ignore rarer words)
        max_df:       maximum document frequency as fraction
                      (ignore too-common words like stopwords)
        max_features: keep only top N most frequent words
        stop_words:   list of words to exclude
        ngram_range:  (1,1)=unigrams, (1,2)=unigrams+bigrams
        """
        self.min_df       = min_df
        self.max_df       = max_df
        self.max_features = max_features
        self.stop_words   = set(stop_words or [])
        self.ngram_range  = ngram_range

        self.vocabulary_  = {}       # word → index
        self.idx_to_word_ = {}       # index → word
        self.doc_freq_    = {}       # word → num documents containing it
        self.fitted_      = False

    @staticmethod
    def tokenize(text: str) -> List[str]:
        """Simple tokenizer: lowercase and split on non-alphanumeric"""
        text   = text.lower()
        tokens = re.findall(r'\b[a-z][a-z0-9]*\b', text)
        return tokens

    def _extract_ngrams(self, tokens: List[str]) -> List[str]:
        """Extract n-grams from token list based on ngram_range"""
        ngrams = []
        min_n, max_n = self.ngram_range

        for n in range(min_n, max_n + 1):
            for i in range(len(tokens) - n + 1):
                ngram = '_'.join(tokens[i: i + n])
                ngrams.append(ngram)

        return ngrams

    def fit(self, corpus: List[str]) -> 'BagOfWords':
        """
        Build vocabulary from corpus.
        
        Steps:
        1. Tokenize every document
        2. Count document frequency for each token
        3. Filter by min_df, max_df
        4. Sort by frequency, keep top max_features
        5. Assign index to each token
        """
        n_docs    = len(corpus)
        doc_freq  = Counter()
        term_freq = Counter()   # Total frequency across all docs

        for doc in corpus:
            tokens    = self.tokenize(doc)
            ngrams    = self._extract_ngrams(tokens)
            # Remove stop words
            ngrams    = [g for g in ngrams
                         if g not in self.stop_words]
            # Document frequency: count each unique ngram once per doc
            unique_ng = set(ngrams)
            for ng in unique_ng:
                doc_freq[ng] += 1
            for ng in ngrams:
                term_freq[ng] += 1

        # Filter by min_df and max_df
        max_df_count = int(self.max_df * n_docs) \
                       if isinstance(self.max_df, float) \
                       else self.max_df

        valid_words = {
            word for word, freq in doc_freq.items()
            if self.min_df <= freq <= max_df_count
        }

        # Sort by total frequency descending,
        # keep top max_features
        sorted_words = sorted(
            valid_words,
            key=lambda w: term_freq[w],
            reverse=True
        )

        if self.max_features:
            sorted_words = sorted_words[:self.max_features]

        # Build vocabulary: word → index (sorted alphabetically
        # within frequency tiers for reproducibility)
        sorted_words = sorted(sorted_words)  # stable, alphabetical
        self.vocabulary_  = {w: i for i, w in enumerate(sorted_words)}
        self.idx_to_word_ = {i: w for w, i in self.vocabulary_.items()}
        self.doc_freq_    = dict(doc_freq)
        self.fitted_      = True

        print(f"Vocabulary size: {len(self.vocabulary_):,}")
        return self

    def transform(self, corpus: List[str]) -> np.ndarray:
        """
        Convert documents to BoW matrix.
        
        Returns: matrix of shape [n_docs, vocab_size]
        Each row is a document, each column is a word count.
        """
        if not self.fitted_:
            raise RuntimeError("Call fit() before transform()")

        V      = len(self.vocabulary_)
        matrix = np.zeros((len(corpus), V), dtype=np.int32)

        for doc_idx, doc in enumerate(corpus):
            tokens = self.tokenize(doc)
            ngrams = self._extract_ngrams(tokens)
            ngrams = [g for g in ngrams if g not in self.stop_words]

            for ng in ngrams:
                if ng in self.vocabulary_:
                    word_idx = self.vocabulary_[ng]
                    matrix[doc_idx, word_idx] += 1

        return matrix

    def fit_transform(self, corpus: List[str]) -> np.ndarray:
        return self.fit(corpus).transform(corpus)

    def get_feature_names(self) -> List[str]:
        return [self.idx_to_word_[i]
                for i in range(len(self.vocabulary_))]

    def inverse_transform(self,
                           matrix: np.ndarray) -> List[List[str]]:
        """Convert BoW matrix back to token lists"""
        result = []
        for row in matrix:
            tokens = []
            for idx, count in enumerate(row):
                if count > 0:
                    tokens.extend([self.idx_to_word_[idx]] * count)
            result.append(tokens)
        return result


# ── Test BoW from scratch ─────────────────────────────────────────
corpus = [
    "machine learning is a subset of artificial intelligence",
    "deep learning uses neural networks for machine learning",
    "natural language processing is part of artificial intelligence",
    "neural networks are used in deep learning and machine learning",
    "artificial intelligence includes machine learning and deep learning",
]

bow = BagOfWords(min_df=1, max_features=20)
X   = bow.fit_transform(corpus)

print(f"\nBoW Matrix shape: {X.shape}")
print(f"Feature names: {bow.get_feature_names()}")
print(f"\nBoW Matrix:")
print(X)

# Visualize BoW matrix
fig, ax = plt.subplots(figsize=(14, 4))
sns.heatmap(X, annot=True, fmt='d', cmap='Blues',
            xticklabels=bow.get_feature_names(),
            yticklabels=[f'Doc {i+1}' for i in range(len(corpus))],
            ax=ax)
ax.set_title('Bag of Words Matrix', fontweight='bold')
ax.set_xlabel('Vocabulary')
ax.tick_params(axis='x', rotation=45)
plt.tight_layout()
plt.savefig('bow_matrix.png', dpi=150, bbox_inches='tight')
plt.show()


# ── Cosine similarity between documents ───────────────────────────
def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    """Cosine similarity between two vectors"""
    norm_a = np.linalg.norm(a)
    norm_b = np.linalg.norm(b)
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return np.dot(a, b) / (norm_a * norm_b)


def similarity_matrix(X: np.ndarray) -> np.ndarray:
    """Compute pairwise cosine similarity matrix"""
    n      = X.shape[0]
    sim    = np.zeros((n, n))
    for i in range(n):
        for j in range(n):
            sim[i, j] = cosine_similarity(X[i], X[j])
    return sim


sim = similarity_matrix(X.astype(float))
print("\nDocument Similarity Matrix (Cosine):")
print(np.round(sim, 3))


# ── Scikit-learn CountVectorizer (production) ─────────────────────
from sklearn.feature_extraction.text import CountVectorizer

# Equivalent to our BagOfWords class
vectorizer = CountVectorizer(
    min_df=1,
    max_features=20,
    stop_words='english',
    ngram_range=(1, 1),
    token_pattern=r'\b[a-z][a-z0-9]*\b'
)

X_sklearn = vectorizer.fit_transform(corpus)
print(f"\nScikit-learn shape: {X_sklearn.shape}")
print(f"Note: returns sparse matrix → {type(X_sklearn)}")
print(f"Dense:\n{X_sklearn.toarray()}")
```

### BoW Limitations

"""
BoW has three fundamental limitations that motivated every
subsequent representation method:

1. HIGH DIMENSIONALITY
   A typical English vocabulary is 50,000–500,000 words.
   A BoW vector is mostly zeros — extremely sparse.
   This wastes memory and makes distance computations slow.

2. NO SEMANTIC INFORMATION
   'king' and 'queen' have zero similarity in BoW space,
   even though they are semantically very close.
   'good' and 'excellent' are orthogonal (no overlap).
   The representation has no concept of word meaning.

3. NO WORD ORDER
   "The dog bit the man" == "The man bit the dog" in BoW.
   Both have the same word counts, the same vector,
   but completely different meanings.

These three failures motivated:
  High dimensionality → TF-IDF (better weighting, still sparse)
                      → Word2Vec (dense, low-dimensional)
  No semantics       → Word2Vec, GloVe (semantic geometry)
  No order           → N-grams (partial fix), RNNs, Transformers (full fix)
"""

### 67.2 TF-IDF

### The Core Idea

TF-IDF (Term Frequency - Inverse Document Frequency) improves on raw counts by down-weighting words that appear in many documents (they are less informative) and up-weighting words that appear frequently in a specific document but rarely across the corpus (they are more informative for that document).

TF-IDF(t, d, D) = TF(t, d) × IDF(t, D)

TF(t, d)    = count of term t in document d
               ────────────────────────────────
               total terms in document d

IDF(t, D)   = log( N / (1 + df(t)) ) + 1
where N     = total number of documents
      df(t) = number of documents containing term t

The +1 inside log prevents division by zero.
The +1 outside log (smooth IDF) prevents zero-weighting of
terms that appear in all documents.

Intuition:
- 'the', 'is', 'a' appear in every document → IDF ≈ 0 → TF-IDF ≈ 0
- 'quantum' appears in 3 of 10,000 docs → IDF is high
- If 'quantum' also appears many times in doc → TF is high
- TF-IDF is high → this word characterizes this document

### TF-IDF From Scratch

```py
import numpy as np
from collections import Counter
import re
import math
from typing import List, Optional

class TFIDF:
    """
    TF-IDF vectorizer built from scratch.
    
    Understanding the math at this level is essential for:
    - BM25 (the retrieval function used in RAG keyword search)
    - Understanding why certain documents rank higher in search
    - Debugging retrieval systems
    - Implementing custom weighting schemes
    """

    def __init__(self,
                 min_df: int = 1,
                 max_df: float = 1.0,
                 max_features: Optional[int] = None,
                 smooth_idf: bool = True,
                 sublinear_tf: bool = False,
                 norm: str = 'l2',
                 stop_words: Optional[List[str]] = None):
        """
        smooth_idf:    add 1 to df to prevent division by zero
        sublinear_tf:  use log(1+tf) instead of tf
                       dampens the effect of very high frequencies
        norm:          'l2' (unit vector), 'l1', or None
        """
        self.min_df       = min_df
        self.max_df       = max_df
        self.max_features = max_features
        self.smooth_idf   = smooth_idf
        self.sublinear_tf = sublinear_tf
        self.norm         = norm
        self.stop_words   = set(stop_words or [])

        self.vocabulary_  = {}
        self.idf_         = {}
        self.fitted_      = False

    @staticmethod
    def tokenize(text: str) -> List[str]:
        return re.findall(r'\b[a-z][a-z0-9]*\b', text.lower())

    def fit(self, corpus: List[str]) -> 'TFIDF':
        """
        Compute IDF values from corpus.
        IDF is a corpus-level statistic — fixed after fitting.
        TF is document-level — computed per document at transform time.
        """
        n_docs   = len(corpus)
        doc_freq = Counter()

        for doc in corpus:
            tokens     = self.tokenize(doc)
            tokens     = [t for t in tokens if t not in self.stop_words]
            unique_tok = set(tokens)
            for tok in unique_tok:
                doc_freq[tok] += 1

        # Filter vocabulary
        max_df_count = (int(self.max_df * n_docs)
                        if isinstance(self.max_df, float)
                        else self.max_df)

        valid_words = {
            w for w, f in doc_freq.items()
            if self.min_df <= f <= max_df_count
        }

        # Sort by doc frequency descending (most informative first)
        sorted_words = sorted(
            valid_words,
            key=lambda w: doc_freq[w],
            reverse=True
        )

        if self.max_features:
            sorted_words = sorted_words[:self.max_features]

        sorted_words      = sorted(sorted_words)
        self.vocabulary_  = {w: i for i, w in enumerate(sorted_words)}
        self.idx_to_word_ = {i: w for w, i in self.vocabulary_.items()}

        # Compute IDF for each word
        # scikit-learn formula (smooth=True):
        # IDF(t) = log((1+N)/(1+df(t))) + 1
        for word, idx in self.vocabulary_.items():
            df = doc_freq[word]
            if self.smooth_idf:
                idf = math.log((1 + n_docs) / (1 + df)) + 1
            else:
                idf = math.log(n_docs / df) + 1
            self.idf_[word] = idf

        self.fitted_  = True
        self.n_docs_  = n_docs
        print(f"Vocabulary: {len(self.vocabulary_):,} terms")
        print(f"IDF range: [{min(self.idf_.values()):.3f}, "
              f"{max(self.idf_.values()):.3f}]")
        return self

    def transform(self, corpus: List[str]) -> np.ndarray:
        """
        Compute TF-IDF matrix.
        
        For each document:
        1. Count term frequencies (TF)
        2. Apply sublinear TF if configured: log(1+TF)
        3. Multiply by IDF (pre-computed at fit time)
        4. Normalize the vector (L2 by default)
        """
        if not self.fitted_:
            raise RuntimeError("Call fit() first")

        V      = len(self.vocabulary_)
        matrix = np.zeros((len(corpus), V), dtype=np.float64)

        for doc_idx, doc in enumerate(corpus):
            tokens = self.tokenize(doc)
            tokens = [t for t in tokens if t not in self.stop_words]

            if not tokens:
                continue

            # TF: count occurrences / total tokens
            term_counts = Counter(tokens)
            total_terms = len(tokens)

            for term, count in term_counts.items():
                if term not in self.vocabulary_:
                    continue

                word_idx = self.vocabulary_[term]

                # Term Frequency
                tf = count / total_terms

                # Sublinear TF dampening
                if self.sublinear_tf:
                    tf = 1 + math.log(count) if count > 0 else 0

                # IDF
                idf = self.idf_[term]

                matrix[doc_idx, word_idx] = tf * idf

            # Normalize
            if self.norm == 'l2':
                row_norm = np.linalg.norm(matrix[doc_idx])
                if row_norm > 0:
                    matrix[doc_idx] /= row_norm
            elif self.norm == 'l1':
                row_sum = np.sum(np.abs(matrix[doc_idx]))
                if row_sum > 0:
                    matrix[doc_idx] /= row_sum

        return matrix

    def fit_transform(self, corpus: List[str]) -> np.ndarray:
        return self.fit(corpus).transform(corpus)

    def get_feature_names(self) -> List[str]:
        return [self.idx_to_word_[i]
                for i in range(len(self.vocabulary_))]

    def get_top_terms(self, doc_vector: np.ndarray,
                       n: int = 10) -> List[Tuple[str, float]]:
        """Return top n terms by TF-IDF weight for a document"""
        top_idx = np.argsort(doc_vector)[-n:][::-1]
        return [(self.idx_to_word_[i], doc_vector[i])
                for i in top_idx if doc_vector[i] > 0]

    def analyze_idf(self, n_highest: int = 10,
                    n_lowest: int = 10) -> None:
        """Show most and least informative terms"""
        sorted_by_idf = sorted(self.idf_.items(),
                                key=lambda x: x[1], reverse=True)

        print("\n--- Most informative terms (highest IDF) ---")
        for word, idf in sorted_by_idf[:n_highest]:
            print(f"  {word:<20}: {idf:.4f}")

        print("\n--- Least informative terms (lowest IDF) ---")
        for word, idf in sorted_by_idf[-n_lowest:]:
            print(f"  {word:<20}: {idf:.4f}")


# ── Test TF-IDF ───────────────────────────────────────────────────
nlp_corpus = [
    "machine learning algorithms learn patterns from training data",
    "deep learning neural networks process images and text data",
    "natural language processing analyzes human language and text",
    "reinforcement learning agents learn from environment rewards",
    "convolutional neural networks excel at image recognition tasks",
    "transformer models revolutionized natural language processing tasks",
    "random forests and gradient boosting are ensemble machine learning methods",
    "generative adversarial networks create realistic synthetic images",
    "BERT and GPT are large language models for natural language understanding",
    "support vector machines classify data using optimal decision boundaries",
]

tfidf = TFIDF(min_df=1, max_features=30, smooth_idf=True,
               sublinear_tf=True, norm='l2')
X_tfidf = tfidf.fit_transform(nlp_corpus)

tfidf.analyze_idf()

print(f"\nTF-IDF Matrix shape: {X_tfidf.shape}")
print(f"\nTop terms per document:")
for i, doc in enumerate(nlp_corpus):
    top = tfidf.get_top_terms(X_tfidf[i], n=5)
    top_str = ', '.join(f'{t}({s:.3f})' for t, s in top)
    print(f"  Doc {i+1}: {top_str}")


# ── Scikit-learn TfidfVectorizer ──────────────────────────────────
from sklearn.feature_extraction.text import TfidfVectorizer

sk_tfidf = TfidfVectorizer(
    max_features  = 30,
    min_df        = 1,
    smooth_idf    = True,
    sublinear_tf  = True,
    norm          = 'l2',
    stop_words    = 'english',
    ngram_range   = (1, 2)    # Include bigrams
)

X_sk = sk_tfidf.fit_transform(nlp_corpus)
print(f"\nScikit-learn TF-IDF shape: {X_sk.shape}")
print(f"Sparsity: {1 - X_sk.nnz/(X_sk.shape[0]*X_sk.shape[1]):.1%}")


# ── TF-IDF for Document Search (mini search engine) ──────────────
def search(query: str, corpus: List[str],
           tfidf: TFIDF, X: np.ndarray,
           top_k: int = 3) -> List[Tuple[int, float, str]]:
    """
    TF-IDF based document search.
    This is the foundation of BM25 retrieval used in RAG pipelines.
    
    Process:
    1. Transform query using fitted TF-IDF vectorizer
    2. Compute cosine similarity with all document vectors
    3. Return top-k most similar documents
    """
    query_vec   = tfidf.transform([query])[0]
    similarities = np.array([
        cosine_similarity(query_vec, X[i])
        for i in range(len(corpus))
    ])
    top_indices  = similarities.argsort()[-top_k:][::-1]

    results = []
    for idx in top_indices:
        if similarities[idx] > 0:
            results.append((idx, similarities[idx], corpus[idx]))

    return results


queries = [
    "image recognition with neural networks",
    "language model for text understanding",
    "ensemble methods for classification"
]

for query in queries:
    print(f"\nQuery: '{query}'")
    results = search(query, nlp_corpus, tfidf, X_tfidf, top_k=3)
    for rank, (idx, score, doc) in enumerate(results, 1):
        print(f"  {rank}. [score={score:.4f}] {doc[:60]}...")
```

### BM25 — The Production TF-IDF

```py
class BM25:
    """
    BM25 (Best Match 25) — the standard retrieval function
    used in production search engines and RAG pipelines.
    
    BM25 improves on TF-IDF with two key mechanisms:
    
    1. TF SATURATION: after a term appears many times in a document,
       additional occurrences contribute less (diminishing returns).
       TF-IDF grows linearly with count; BM25 saturates.
    
    2. LENGTH NORMALIZATION: longer documents naturally contain more
       words, giving them higher TF. BM25 normalizes by doc length
       relative to average doc length.
    
    BM25 score:
    
    score(q, d) = Σ IDF(t) × [ TF(t,d) × (k1+1) ]
                             / [ TF(t,d) + k1×(1-b+b×|d|/avgdl) ]
    
    k1 ∈ [1.2, 2.0]: controls TF saturation (higher = less saturation)
    b  ∈ [0, 1]:     controls length normalization (0=none, 1=full)
    
    Default: k1=1.5, b=0.75 (empirically validated across many corpora)
    
    Used in: Elasticsearch, Solr, Lucene, most RAG keyword search
    """

    def __init__(self, k1: float = 1.5, b: float = 0.75):
        self.k1 = k1
        self.b  = b

    def fit(self, corpus: List[str]) -> 'BM25':
        self.corpus    = corpus
        self.n_docs    = len(corpus)
        self.doc_freq  = Counter()   # df: docs containing term
        self.doc_lens  = []
        self.doc_tokens = []

        for doc in corpus:
            tokens = re.findall(r'\b\w+\b', doc.lower())
            self.doc_tokens.append(tokens)
            self.doc_lens.append(len(tokens))
            for term in set(tokens):
                self.doc_freq[term] += 1

        self.avg_dl = np.mean(self.doc_lens)
        return self

    def _idf(self, term: str) -> float:
        """BM25 IDF formula"""
        df = self.doc_freq.get(term, 0)
        return math.log(1 + (self.n_docs - df + 0.5) / (df + 0.5))

    def score(self, query: str, doc_idx: int) -> float:
        """BM25 score for a single (query, document) pair"""
        terms   = re.findall(r'\b\w+\b', query.lower())
        tokens  = self.doc_tokens[doc_idx]
        dl      = self.doc_lens[doc_idx]
        tf_map  = Counter(tokens)
        score   = 0.0

        for term in terms:
            tf  = tf_map.get(term, 0)
            idf = self._idf(term)

            # BM25 TF with saturation and length normalization
            numerator   = tf * (self.k1 + 1)
            denominator = tf + self.k1 * (1 - self.b
                          + self.b * dl / self.avg_dl)

            score += idf * (numerator / denominator)

        return score

    def search(self, query: str,
               top_k: int = 5) -> List[Tuple[int, float]]:
        """Search corpus with BM25 ranking"""
        scores  = [(i, self.score(query, i))
                   for i in range(self.n_docs)]
        scores.sort(key=lambda x: x[1], reverse=True)
        return scores[:top_k]


# ── BM25 vs TF-IDF comparison ────────────────────────────────────
bm25 = BM25(k1=1.5, b=0.75).fit(nlp_corpus)

query = "neural network image classification"
print(f"\nQuery: '{query}'")
print(f"\n{'Rank':<6} {'Score':>8}  {'Document'}")
print("-" * 75)

bm25_results = bm25.search(query, top_k=5)
for rank, (idx, score) in enumerate(bm25_results, 1):
    print(f"{rank:<6} {score:>8.4f}  {nlp_corpus[idx][:60]}...")
```

### 67.3 N-grams

### The Core Idea

N-grams are contiguous sequences of n tokens. They partially address BoW's loss of word order by capturing local context — the words that appear together.

```py
Sentence: "the cat sat on the mat"

Unigrams (n=1): [the, cat, sat, on, the, mat]
Bigrams  (n=2): [the_cat, cat_sat, sat_on, on_the, the_mat]
Trigrams (n=3): [the_cat_sat, cat_sat_on, sat_on_the, on_the_mat]

"not good" as unigrams: {not: 1, good: 1}  → positive?
"not good" as bigrams:  {not_good: 1}       → clearly negative ✓

N-grams capture:
- Word order (local context)
- Phrases and collocations
- Negations: "not happy" vs "happy"
- Named entities: "New York" vs "New" + "York"
 from collections import Counter, defaultdict
import numpy as np
import re
from typing import List, Dict, Tuple

class NGramModel:
    """
    N-gram language model.
    
    Two uses:
    1. As features for text classification (BoW of n-grams)
    2. As a statistical language model to estimate
       P(word | previous words) — foundational to understanding LLMs
    
    The language modeling use directly motivates why
    transformers were invented: n-gram models fail at
    long-range dependencies.
    """

    def __init__(self, n: int = 2, smoothing: str = 'laplace'):
        """
        n:         n-gram size
        smoothing: 'laplace' (add-1) or 'none'
        """
        self.n         = n
        self.smoothing = smoothing
        self.ngram_counts = defaultdict(Counter)  # context → {word: count}
        self.vocab        = set()
        self.fitted       = False

    @staticmethod
    def tokenize(text: str) -> List[str]:
        tokens = re.findall(r'\b\w+\b', text.lower())
        return ['<BOS>'] + tokens + ['<EOS>']   # Add sentence markers

    def fit(self, corpus: List[str]) -> 'NGramModel':
        """Build n-gram counts from corpus"""
        for doc in corpus:
            tokens = self.tokenize(doc)

            for word in tokens:
                self.vocab.add(word)

            # Extract n-grams
            for i in range(len(tokens) - self.n + 1):
                context = tuple(tokens[i: i + self.n - 1])
                target  = tokens[i + self.n - 1]
                self.ngram_counts[context][target] += 1

        self.fitted   = True
        self.V        = len(self.vocab)   # Vocabulary size for smoothing
        print(f"Vocabulary size: {self.V}")
        print(f"Unique {self.n-1}-grams (contexts): "
              f"{len(self.ngram_counts)}")
        return self

    def probability(self, word: str,
                    context: Tuple[str, ...]) -> float:
        """
        Compute P(word | context) with optional smoothing.
        
        Laplace (add-1) smoothing:
        P(w|c) = (count(c, w) + 1) / (count(c) + V)
        
        Without smoothing, any unseen n-gram gets probability 0,
        which breaks perplexity and generation.
        Smoothing assigns small probability to unseen events.
        """
        context_counts = self.ngram_counts.get(context, Counter())
        word_count     = context_counts.get(word, 0)
        total_count    = sum(context_counts.values())

        if self.smoothing == 'laplace':
            return (word_count + 1) / (total_count + self.V)
        else:
            if total_count == 0:
                return 0.0
            return word_count / total_count

    def log_probability(self, tokens: List[str]) -> float:
        """Compute log probability of a sequence"""
        total_log_prob = 0.0
        for i in range(self.n - 1, len(tokens)):
            context = tuple(tokens[i - (self.n - 1): i])
            word    = tokens[i]
            prob    = self.probability(word, context)
            if prob > 0:
                total_log_prob += math.log(prob)
            else:
                return float('-inf')
        return total_log_prob

    def perplexity(self, test_corpus: List[str]) -> float:
        """
        Perplexity measures how well the model predicts the test corpus.
        Lower = better. Random guessing = vocabulary size.
        
        PP = 2^(-1/N * Σ log₂ P(wᵢ|context))
        
        Perplexity intuition: 'the model is as confused as if it
        had to choose uniformly among PP words at each step'.
        """
        total_log_prob = 0.0
        total_tokens   = 0

        for doc in test_corpus:
            tokens          = self.tokenize(doc)
            total_log_prob += self.log_probability(tokens)
            total_tokens   += len(tokens) - (self.n - 1)

        if total_tokens == 0:
            return float('inf')

        avg_log_prob = total_log_prob / total_tokens
        return math.exp(-avg_log_prob)

    def generate(self, seed: str = None,
                 max_tokens: int = 20,
                 temperature: float = 1.0) -> str:
        """
        Generate text by sampling from the n-gram distribution.
        
        Temperature controls randomness:
        - Low (0.1): very deterministic, picks most likely word
        - High (2.0): very random, more creative but less coherent
        
        This directly motivates transformer temperature sampling.
        """
        if seed:
            context = tuple(self.tokenize(seed)[-(self.n-1):])
        else:
            context = ('<BOS>',) * (self.n - 1)

        generated = list(context)

        for _ in range(max_tokens):
            ctx_counts = self.ngram_counts.get(context, Counter())

            if not ctx_counts:
                break

            # Get all possible next words and their counts
            words  = list(ctx_counts.keys())
            counts = np.array([ctx_counts[w] for w in words],
                               dtype=float)

            # Apply temperature
            if temperature != 1.0:
                counts = counts ** (1.0 / temperature)

            probs  = counts / counts.sum()

            # Sample next word
            next_word = np.random.choice(words, p=probs)

            if next_word == '<EOS>':
                break

            generated.append(next_word)
            context = tuple(generated[-(self.n-1):])

        # Remove BOS/EOS markers
        result = [w for w in generated
                  if w not in ('<BOS>', '<EOS>')]
        return ' '.join(result)


# ── Test N-gram model ─────────────────────────────────────────────
import math

ai_corpus = [
    "machine learning models learn from training data",
    "deep learning uses many layers of neural networks",
    "neural networks are inspired by biological neurons",
    "training data is essential for machine learning models",
    "gradient descent optimizes neural network parameters",
    "backpropagation computes gradients through neural networks",
    "language models predict the next word in a sequence",
    "transformer models use attention to process sequences",
    "attention mechanisms allow models to focus on relevant parts",
    "large language models are trained on massive text datasets",
]

# Bigram model
bigram_model = NGramModel(n=2, smoothing='laplace')
bigram_model.fit(ai_corpus)

# Probabilities
test_contexts = [
    ('neural', 'networks'),
    ('machine', 'learning'),
    ('deep',   'learning'),
]

print("\nBigram probabilities P(word | context):")
for ctx in test_contexts:
    context_str = ' '.join(ctx[:-1])
    word        = ctx[-1]
    context     = ctx[:-1]
    prob        = bigram_model.probability(word, context)
    print(f"  P({word} | {context_str}) = {prob:.4f}")

# Perplexity
test_docs = [
    "neural networks learn from training data",
    "random words that make no sense together blah"
]

print("\nPerplexity comparison:")
for doc in test_docs:
    pp = bigram_model.perplexity([doc])
    print(f"  '{doc[:40]}...' → PP = {pp:.2f}")

# Text generation
print("\nGenerated text (temperature=0.5):")
for _ in range(3):
    text = bigram_model.generate(seed="neural", max_tokens=12,
                                  temperature=0.5)
    print(f"  '{text}'")


# ── N-grams as features ───────────────────────────────────────────
def extract_character_ngrams(text: str, n: int) -> List[str]:
    """
    Character-level n-grams.
    
    Critical for:
    - Handling misspellings (FastText uses character n-grams)
    - Morphologically rich languages
    - Out-of-vocabulary words
    - Code and technical text with unusual tokens
    """
    text    = text.lower()
    padded  = f"{'#' * (n-1)}{text}{'#' * (n-1)}"
    return [padded[i:i+n] for i in range(len(padded) - n + 1)]


print("\nCharacter n-grams of 'learning':")
print(f"  trigrams: {extract_character_ngrams('learning', 3)}")
print(f"  4-grams:  {extract_character_ngrams('learning', 4)}")
```

### 67.4 Word2Vec (CBOW and Skip-gram)

### The Distributional Hypothesis

Word2Vec is built on a profound insight from linguistics:

"You shall know a word by the company it keeps." — J.R. Firth (1957)

Words that appear in similar contexts have similar meanings. "king" and "queen" both appear near "royal", "palace", "throne". "cat" and "dog" both appear near "pet", "fur", "animal". Word2Vec exploits this by training a neural network to predict context from a word (Skip-gram) or a word from its context (CBOW). The learned hidden layer weights become the word embeddings.

Why dense embeddings beat sparse BoW:

BoW space (50,000 dimensions, one-hot):
  king  = [0, 0, ..., 1, ..., 0]  ← 50,000-dimensional
  queen = [0, 0, ..., 0, ..., 1]  ← orthogonal to king!
  distance(king, queen) = √2      ← maximum distance

Word2Vec space (300 dimensions, dense):
  king  = [0.2, -0.4, 0.8, ...]  ← 300-dimensional
  queen = [0.3, -0.3, 0.7, ...]  ← very close to king!
  distance(king, queen) ≈ 0.1    ← small distance

Word2Vec geometry:
  king - man + woman ≈ queen     (analogical reasoning)
  Paris - France + Italy ≈ Rome  (capital relationships)
  bigger - big + small ≈ smaller (morphological relationships)

### Skip-gram Model — Math and Implementation

```py
import torch
import torch.nn as nn
import torch.optim as optim
import numpy as np
from collections import Counter
import re
from typing import List, Tuple, Dict
import random

class Word2VecSkipGram(nn.Module):
    """
    Skip-gram Word2Vec implementation in PyTorch.
    
    Architecture:
    Input (one-hot) → Embedding (W_in) → Context (W_out)
    
    But we never use one-hot explicitly — nn.Embedding
    is a lookup table that returns the center word embedding.
    
    Objective: maximize probability of context words
               given the center word.
    
    Loss (Negative Sampling):
    L = -log σ(v_c · u_o) - Σ log σ(-v_c · u_k)
    
    where:
    v_c = center word embedding
    u_o = positive context word embedding
    u_k = negative sample embeddings (random words)
    σ   = sigmoid function
    
    Negative sampling makes training tractable —
    instead of softmax over 50,000 words, we only
    compute gradients for the target + k random words.
    """

    def __init__(self, vocab_size: int, embed_dim: int):
        super().__init__()
        # Two embedding matrices:
        # W_in:  embeddings for center words
        # W_out: embeddings for context words
        # At inference we typically use W_in only
        self.W_in  = nn.Embedding(vocab_size, embed_dim,
                                   sparse=True)
        self.W_out = nn.Embedding(vocab_size, embed_dim,
                                   sparse=True)

        # Initialize with small uniform values
        nn.init.uniform_(self.W_in.weight,  -0.5/embed_dim,
                                              0.5/embed_dim)
        nn.init.uniform_(self.W_out.weight, -0.5/embed_dim,
                                              0.5/embed_dim)

    def forward(self,
                center: torch.Tensor,
                context: torch.Tensor,
                negatives: torch.Tensor) -> torch.Tensor:
        """
        center:    [batch_size]         — center word indices
        context:   [batch_size]         — positive context word indices
        negatives: [batch_size, k]      — negative sample indices
        
        Returns: scalar loss
        """
        # Center word embeddings: [batch, embed_dim]
        v_c = self.W_in(center)

        # Positive context embeddings: [batch, embed_dim]
        u_o = self.W_out(context)

        # Negative context embeddings: [batch, k, embed_dim]
        u_k = self.W_out(negatives)

        # Positive score: dot product of center with context
        # [batch, embed_dim] → [batch]
        pos_score = torch.sum(v_c * u_o, dim=1)
        pos_loss  = -torch.mean(torch.log(torch.sigmoid(pos_score)
                                           + 1e-10))

        # Negative scores: dot product of center with negatives
        # [batch, embed_dim] @ [batch, embed_dim, k] → [batch, k]
        neg_scores = torch.bmm(u_k,
                                v_c.unsqueeze(2)).squeeze(2)
        neg_loss   = -torch.mean(
            torch.sum(torch.log(torch.sigmoid(-neg_scores) + 1e-10),
                      dim=1)
        )

        return pos_loss + neg_loss

    def get_embeddings(self) -> np.ndarray:
        """Return learned embedding matrix"""
        return self.W_in.weight.detach().cpu().numpy()


class Word2VecTrainer:
    """
    Complete Word2Vec training pipeline.
    
    Steps:
    1. Tokenize and build vocabulary
    2. Subsample frequent words (reduce dominance of 'the', 'is')
    3. Build training pairs (center, context) with sliding window
    4. Build negative sample distribution P(w)^0.75
    5. Train Skip-gram model
    6. Evaluate with analogy tasks and nearest neighbors
    """

    def __init__(self,
                 embed_dim: int = 100,
                 window_size: int = 5,
                 min_count: int = 2,
                 n_negative: int = 5,
                 subsample_threshold: float = 1e-3):
        self.embed_dim            = embed_dim
        self.window_size          = window_size
        self.min_count            = min_count
        self.n_negative           = n_negative
        self.subsample_threshold  = subsample_threshold

    @staticmethod
    def tokenize(text: str) -> List[str]:
        return re.findall(r'\b[a-z]+\b', text.lower())

    def build_vocab(self, corpus: List[str]) -> None:
        """Build vocabulary with frequency counts"""
        all_tokens  = []
        for doc in corpus:
            all_tokens.extend(self.tokenize(doc))

        freq = Counter(all_tokens)
        freq = {w: c for w, c in freq.items()
                if c >= self.min_count}

        # Sort by frequency (most common first)
        sorted_vocab = sorted(freq.items(),
                               key=lambda x: x[1], reverse=True)

        self.word2idx   = {w: i for i, (w, _) in enumerate(sorted_vocab)}
        self.idx2word   = {i: w for w, i in self.word2idx.items()}
        self.word_freq  = {w: c for w, c in freq.items()}
        self.vocab_size = len(self.word2idx)
        self.total_words = sum(freq.values())

        print(f"Vocabulary: {self.vocab_size:,} words")
        print(f"Total tokens: {self.total_words:,}")

    def subsample_prob(self, word: str) -> float:
        """
        Probability of KEEPING a word during subsampling.
        
        Frequent words are downsampled to improve quality.
        Formula from original Word2Vec paper:
        P(keep) = (√(t/f) + 1) × (t/f)  where f = word frequency ratio
        
        Effect: 'the' (freq=10%) gets kept ~10% of the time
                'neural' (freq=0.01%) gets kept ~95% of the time
        """
        f = self.word_freq.get(word, 0) / self.total_words
        if f == 0:
            return 0.0
        t    = self.subsample_threshold
        prob = (math.sqrt(t / f) + 1) * (t / f)
        return min(1.0, prob)

    def build_training_pairs(self, corpus: List[str]) -> List[Tuple]:
        """
        Generate (center, context) training pairs using sliding window.
        
        Window size is randomized per word (1 to max_window)
        to give closer words more weight — original paper trick.
        """
        pairs = []

        for doc in corpus:
            tokens   = self.tokenize(doc)
            # Subsample frequent words
            tokens   = [t for t in tokens
                        if t in self.word2idx
                        and random.random() < self.subsample_prob(t)]

            for i, center in enumerate(tokens):
                c_idx  = self.word2idx[center]
                # Random window size
                window = random.randint(1, self.window_size)
                left   = max(0, i - window)
                right  = min(len(tokens), i + window + 1)

                for j in range(left, right):
                    if i == j:
                        continue
                    context_word = tokens[j]
                    ctx_idx      = self.word2idx[context_word]
                    pairs.append((c_idx, ctx_idx))

        return pairs

    def build_negative_sampler(self) -> None:
        """
        Build negative sampling distribution.
        
        Words sampled proportionally to f(w)^0.75.
        The 0.75 power is empirically validated:
        - Raw frequency: frequent words sampled too often
        - Uniform:       rare words sampled too often
        - 0.75 power:    good balance between the two
        
        This distribution is stored as a cumulative array
        for fast O(log V) sampling.
        """
        freqs      = np.array([
            self.word_freq.get(self.idx2word[i], 0)
            for i in range(self.vocab_size)
        ], dtype=np.float64)

        adjusted   = freqs ** 0.75
        self.neg_probs = adjusted / adjusted.sum()

    def sample_negatives(self,
                          center: int,
                          context: int,
                          k: int) -> List[int]:
        """Sample k negative words, excluding center and context"""
        negatives = []
        while len(negatives) < k:
            candidate = np.random.choice(self.vocab_size,
                                          p=self.neg_probs)
            if candidate != center and candidate != context:
                negatives.append(candidate)
        return negatives

    def train(self, corpus: List[str],
               epochs: int = 5,
               lr: float = 0.025,
               batch_size: int = 512) -> 'Word2VecTrainer':
        """Full training loop"""
        self.build_vocab(corpus)
        self.build_negative_sampler()

        pairs  = self.build_training_pairs(corpus)
        print(f"Training pairs: {len(pairs):,}")

        self.model = Word2VecSkipGram(self.vocab_size,
                                       self.embed_dim)
        optimizer  = optim.SparseAdam(
            list(self.model.parameters()),
            lr=lr
        )

        device = torch.device('cuda' if torch.cuda.is_available()
                              else 'cpu')
        self.model.to(device)

        for epoch in range(1, epochs + 1):
            random.shuffle(pairs)
            total_loss    = 0.0
            n_batches     = 0
            start         = time.time()

            for i in range(0, len(pairs), batch_size):
                batch       = pairs[i: i + batch_size]
                if not batch:
                    continue

                centers   = torch.tensor([p[0] for p in batch],
                                          dtype=torch.long).to(device)
                contexts  = torch.tensor([p[1] for p in batch],
                                          dtype=torch.long).to(device)
                negatives = torch.tensor(
                    [self.sample_negatives(p[0], p[1],
                                            self.n_negative)
                     for p in batch],
                    dtype=torch.long
                ).to(device)

                optimizer.zero_grad()
                loss = self.model(centers, contexts, negatives)
                loss.backward()
                optimizer.step()

                total_loss += loss.item()
                n_batches  += 1

            avg_loss = total_loss / max(n_batches, 1)
            elapsed  = time.time() - start
            print(f"Epoch {epoch}/{epochs}  "
                  f"Loss: {avg_loss:.4f}  "
                  f"Time: {elapsed:.1f}s")

        self.embeddings_ = self.model.get_embeddings()
        return self

    def most_similar(self, word: str,
                      top_k: int = 10) -> List[Tuple[str, float]]:
        """Find most similar words using cosine similarity"""
        if word not in self.word2idx:
            return []

        idx       = self.word2idx[word]
        query_vec = self.embeddings_[idx]

        # Normalize all embeddings for cosine similarity
        norms     = np.linalg.norm(self.embeddings_, axis=1,
                                    keepdims=True) + 1e-10
        normed    = self.embeddings_ / norms
        q_normed  = query_vec / (np.linalg.norm(query_vec) + 1e-10)

        similarities = normed @ q_normed
        top_indices  = similarities.argsort()[-top_k-1:][::-1]

        results = []
        for i in top_indices:
            w = self.idx2word[i]
            if w != word:
                results.append((w, float(similarities[i])))
        return results[:top_k]

    def analogy(self,
                word_a: str, word_b: str,
                word_c: str,
                top_k: int = 5) -> List[Tuple[str, float]]:
        """
        Solve word analogies: a is to b as c is to ?
        
        Uses vector arithmetic:
        result = b - a + c
        
        Classic examples:
        king - man + woman = queen
        Paris - France + Italy = Rome
        """
        for word in [word_a, word_b, word_c]:
            if word not in self.word2idx:
                print(f"'{word}' not in vocabulary")
                return []

        def get_vec(w):
            idx = self.word2idx[w]
            v   = self.embeddings_[idx]
            return v / (np.linalg.norm(v) + 1e-10)

        result_vec  = get_vec(word_b) - get_vec(word_a) + get_vec(word_c)
        result_vec /= (np.linalg.norm(result_vec) + 1e-10)

        norms       = np.linalg.norm(self.embeddings_, axis=1,
                                      keepdims=True) + 1e-10
        normed      = self.embeddings_ / norms
        sims        = normed @ result_vec
        top_indices = sims.argsort()[-top_k-3:][::-1]

        exclude = {word_a, word_b, word_c}
        results = []
        for i in top_indices:
            w = self.idx2word[i]
            if w not in exclude:
                results.append((w, float(sims[i])))
            if len(results) == top_k:
                break

        return results


# ── Visualize embeddings with t-SNE ──────────────────────────────
def visualize_embeddings(embeddings: np.ndarray,
                          words: List[str],
                          title: str = "Word Embeddings") -> None:
    """
    Visualize word embeddings in 2D using t-SNE.
    t-SNE is the standard tool for embedding visualization
    — it preserves local neighborhood structure.
    """
    from sklearn.manifold import TSNE

    # Reduce to 2D
    tsne        = TSNE(n_components=2, random_state=42,
                        perplexity=min(30, len(words)-1),
                        max_iter=1000)
    embeddings_2d = tsne.fit_transform(embeddings)

    fig, ax = plt.subplots(figsize=(14, 10))
    ax.scatter(embeddings_2d[:, 0], embeddings_2d[:, 1],
               alpha=0.7, s=50, c='steelblue')

    for i, word in enumerate(words):
        ax.annotate(word, xy=(embeddings_2d[i, 0],
                               embeddings_2d[i, 1]),
                    fontsize=9, alpha=0.8)

    ax.set_title(title, fontweight='bold', fontsize=14)
    ax.set_xlabel("t-SNE Dimension 1")
    ax.set_ylabel("t-SNE Dimension 2")
    plt.tight_layout()
    plt.savefig('embeddings_tsne.png', dpi=150, bbox_inches='tight')
    plt.show()
```

### 67.5 GloVe Embeddings

### How GloVe Differs from Word2Vec

```py
"""
GloVe (Global Vectors for Word Representation) — Pennington et al. 2014

Word2Vec: learns embeddings by predicting local context windows.
          Processes one window at a time — does not use global statistics.

GloVe:    builds a global word-word co-occurrence matrix first,
          then factorizes it to produce embeddings.
          Combines the strengths of:
          - Matrix factorization (uses global corpus statistics)
          - Local context window methods (captures local context)

Objective:
  Minimize: Σ f(X_ij) × (u_i · v_j + b_i + b_j - log X_ij)²

  where:
  X_ij = number of times word j appears in context of word i
  f()  = weighting function that down-weights very frequent pairs
  u_i  = center word vector
  v_j  = context word vector
  b_i, b_j = bias terms

Final embedding = u_i + v_i (sum of both matrices)

In practice: pre-trained GloVe > training your own on small corpus.
Use pre-trained for most applications.
"""

import numpy as np
from typing import Dict, List, Tuple, Optional
import os

class GloVeLoader:
    """
    Load and use pre-trained GloVe embeddings.
    
    Available dimensions: 50, 100, 200, 300
    Available training corpora:
    - Wikipedia 2014 + Gigaword 5 (6B tokens, 400K vocab)
    - Common Crawl (42B or 840B tokens)
    - Twitter (27B tokens, 1.2M vocab)
    
    Download: https://nlp.stanford.edu/projects/glove/
    """

    def __init__(self, embed_dim: int = 100):
        self.embed_dim   = embed_dim
        self.word2vec    = {}
        self.loaded      = False

    def load(self, glove_path: str) -> 'GloVeLoader':
        """Load GloVe vectors from text file"""
        print(f"Loading GloVe vectors from {glove_path}...")
        count = 0

        with open(glove_path, 'r', encoding='utf-8') as f:
            for line in f:
                parts   = line.strip().split()
                word    = parts[0]
                vector  = np.array(parts[1:], dtype=np.float32)

                if len(vector) == self.embed_dim:
                    self.word2vec[word] = vector
                    count              += 1

        self.loaded = True
        print(f"Loaded {count:,} vectors of dimension {self.embed_dim}")
        return self

    def get_vector(self, word: str,
                    oov_strategy: str = 'zero') -> np.ndarray:
        """
        Get vector for a word.
        
        oov_strategy: how to handle out-of-vocabulary words
        - 'zero':   return zero vector
        - 'random': return small random vector
        - 'mean':   return mean of all embeddings (slow first call)
        """
        word = word.lower()
        if word in self.word2vec:
            return self.word2vec[word]

        if oov_strategy == 'zero':
            return np.zeros(self.embed_dim, dtype=np.float32)
        elif oov_strategy == 'random':
            return np.random.uniform(-0.1, 0.1, self.embed_dim)\
                             .astype(np.float32)
        elif oov_strategy == 'mean':
            if not hasattr(self, '_mean_vec'):
                vecs = np.array(list(self.word2vec.values()))
                self._mean_vec = vecs.mean(axis=0)
            return self._mean_vec
        else:
            return np.zeros(self.embed_dim, dtype=np.float32)

    def embed_text(self, text: str,
                   aggregation: str = 'mean') -> np.ndarray:
        """
        Convert text to a single vector by aggregating word vectors.
        
        aggregation:
        - 'mean': average of word vectors (most common, robust)
        - 'sum':  sum of word vectors
        - 'max':  element-wise max (captures strongest signal per dim)
        
        This is the simplest form of sentence embedding.
        For better sentence embeddings, use Sentence-BERT (Section 67.7).
        """
        tokens  = re.findall(r'\b[a-z]+\b', text.lower())
        vectors = [self.get_vector(t) for t in tokens]

        if not vectors:
            return np.zeros(self.embed_dim, dtype=np.float32)

        matrix = np.array(vectors)

        if aggregation == 'mean':
            return matrix.mean(axis=0)
        elif aggregation == 'sum':
            return matrix.sum(axis=0)
        elif aggregation == 'max':
            return matrix.max(axis=0)

    def build_embedding_matrix(self,
                                vocabulary: Dict[str, int],
                                oov_strategy: str = 'random'
                                ) -> np.ndarray:
        """
        Build embedding matrix for a specific vocabulary.
        Used to initialize the Embedding layer of a neural network.
        
        This is how pre-trained GloVe is used in PyTorch/TensorFlow:
        1. Build embedding matrix indexed by your vocabulary
        2. Initialize nn.Embedding with this matrix
        3. Fine-tune or freeze during training
        """
        vocab_size = len(vocabulary)
        matrix     = np.zeros((vocab_size, self.embed_dim),
                               dtype=np.float32)

        found     = 0
        not_found = 0

        for word, idx in vocabulary.items():
            if word.lower() in self.word2vec:
                matrix[idx] = self.word2vec[word.lower()]
                found       += 1
            else:
                # Initialize OOV words randomly
                if oov_strategy == 'random':
                    matrix[idx] = np.random.uniform(
                        -0.1, 0.1, self.embed_dim
                    )
                not_found += 1

        coverage = found / vocab_size * 100
        print(f"Embedding matrix: {vocab_size:,} words, "
              f"{found:,} found ({coverage:.1f}%), "
              f"{not_found:,} OOV")

        return matrix

    def most_similar(self, word: str,
                      top_k: int = 10) -> List[Tuple[str, float]]:
        """Find most similar words"""
        if word.lower() not in self.word2vec:
            return []

        query = self.word2vec[word.lower()]
        query_normed = query / (np.linalg.norm(query) + 1e-10)

        scores = {}
        for w, vec in self.word2vec.items():
            if w == word.lower():
                continue
            normed = vec / (np.linalg.norm(vec) + 1e-10)
            scores[w] = float(np.dot(query_normed, normed))

        return sorted(scores.items(), key=lambda x: x[1],
                       reverse=True)[:top_k]

    def analogy(self, a: str, b: str, c: str,
                top_k: int = 5) -> List[Tuple[str, float]]:
        """Solve analogies: a:b :: c:?"""
        for word in [a, b, c]:
            if word.lower() not in self.word2vec:
                return []

        def nv(w):
            v = self.word2vec[w.lower()]
            return v / (np.linalg.norm(v) + 1e-10)

        target  = nv(b) - nv(a) + nv(c)
        target /= (np.linalg.norm(target) + 1e-10)
        exclude = {a.lower(), b.lower(), c.lower()}

        scores  = {}
        for w, vec in self.word2vec.items():
            if w in exclude:
                continue
            normed   = vec / (np.linalg.norm(vec) + 1e-10)
            scores[w] = float(np.dot(target, normed))

        return sorted(scores.items(), key=lambda x: x[1],
                       reverse=True)[:top_k]


# ── Using GloVe in PyTorch ────────────────────────────────────────
def create_pretrained_embedding_layer(
        embedding_matrix: np.ndarray,
        freeze: bool = False) -> nn.Embedding:
    """
    Create a PyTorch Embedding layer initialized with GloVe vectors.
    
    freeze=True:  embeddings are not updated during training
                  (good for small datasets, preserves pre-trained info)
    freeze=False: embeddings are fine-tuned
                  (good for large datasets or domain-specific text)
    """
    vocab_size, embed_dim = embedding_matrix.shape
    embedding             = nn.Embedding(vocab_size, embed_dim)
    embedding.weight      = nn.Parameter(
        torch.FloatTensor(embedding_matrix),
        requires_grad=not freeze
    )
    return embedding


# Demonstration (without actual GloVe file)
def demo_glove_usage():
    """
    Demonstrates how GloVe would be used.
    In practice: download glove.6B.zip from Stanford NLP.
    """
    # Simulate loaded embeddings
    vocab_size = 100
    embed_dim  = 50

    # Mock GloVe loader with random embeddings
    glove = GloVeLoader(embed_dim=embed_dim)
    words = ['king', 'queen', 'man', 'woman', 'dog', 'cat',
             'neural', 'network', 'learning', 'machine']
    for w in words:
        glove.word2vec[w] = np.random.randn(embed_dim).astype(np.float32)

    # Build embedding matrix for a vocabulary
    vocab = {w: i for i, w in enumerate(words)}
    matrix = glove.build_embedding_matrix(vocab)
    print(f"Embedding matrix shape: {matrix.shape}")

    # Create PyTorch embedding layer
    layer  = create_pretrained_embedding_layer(matrix, freeze=False)
    tokens = torch.tensor([0, 1, 2, 3])  # king, queen, man, woman
    embeds = layer(tokens)
    print(f"Embedded tokens shape: {embeds.shape}")

    return glove, matrix

glove, matrix = demo_glove_usage()
```

### 67.6 FastText

```py
"""
FastText — Bojanowski et al. (Facebook AI) 2017

Key innovation: represent each word as the SUM of its
character n-gram embeddings.

Word2Vec/GloVe: each word = one embedding vector
FastText:       "learning" = embed("<learn") + embed("learn") +
                              embed("earni") + embed("arnin") +
                              embed("rning") + embed("ning>")
                              (using trigrams as example)

Benefits:
1. HANDLES OOV WORDS: "unlearning" → sum of shared n-grams
                      with "learning", "relearning", etc.

2. MORPHOLOGICAL AWARENESS: "run", "runs", "running", "runner"
                             all share character n-grams →
                             similar embeddings automatically.

3. RARE WORDS: rare words share subword components with
               common words → better embeddings.

4. MULTILINGUAL: especially powerful for morphologically rich
                 languages (Turkish, Finnish, Arabic) where
                 words have many inflected forms.

In production:
- fasttext.load_model('cc.en.300.bin')  ← pre-trained 300D
- fasttext.get_word_vector('unlearning') ← works even for OOV
"""

import numpy as np
from collections import defaultdict, Counter
import re
from typing import List, Dict, Tuple

class FastTextEmbedding:
    """
    Simplified FastText-style character n-gram embeddings.
    Demonstrates the core concept without full training.
    """

    def __init__(self,
                 embed_dim: int = 100,
                 min_n: int = 3,
                 max_n: int = 6):
        self.embed_dim  = embed_dim
        self.min_n      = min_n
        self.max_n      = max_n
        self.ngram_vecs = {}

    def get_char_ngrams(self, word: str,
                         include_word: bool = True) -> List[str]:
        """
        Extract character n-grams from a word.
        
        Word is padded with '<' and '>' to mark boundaries:
        "learning" → "<learning>"
        Trigrams: <le, lea, ear, arn, rni, nin, ing, ng>
        """
        word    = f"<{word}>"
        ngrams  = set()

        for n in range(self.min_n, self.max_n + 1):
            for i in range(len(word) - n + 1):
                ngrams.add(word[i: i + n])

        # Also include the whole word token
        if include_word:
            ngrams.add(f"<{word}>")

        return list(ngrams)

    def get_word_vector(self, word: str) -> np.ndarray:
        """
        Get word vector as sum of character n-gram vectors.
        Works for ANY word — even OOV.
        """
        ngrams = self.get_char_ngrams(word.lower())
        vecs   = []

        for ng in ngrams:
            if ng not in self.ngram_vecs:
                # Random initialization for unseen n-grams
                self.ngram_vecs[ng] = np.random.randn(
                    self.embed_dim
                ).astype(np.float32) * 0.1

            vecs.append(self.ngram_vecs[ng])

        if not vecs:
            return np.zeros(self.embed_dim, dtype=np.float32)

        # Sum of n-gram vectors
        word_vec = np.sum(vecs, axis=0)
        return word_vec

    def similarity(self, word1: str, word2: str) -> float:
        """Cosine similarity between two word vectors"""
        v1 = self.get_word_vector(word1)
        v2 = self.get_word_vector(word2)
        n1 = np.linalg.norm(v1) + 1e-10
        n2 = np.linalg.norm(v2) + 1e-10
        return float(np.dot(v1/n1, v2/n2))


# Demonstrate FastText OOV handling
ft = FastTextEmbedding(embed_dim=50, min_n=3, max_n=6)

print("FastText character n-grams:")
for word in ['learning', 'unlearning', 'learned', 'learns']:
    ngrams = ft.get_char_ngrams(word)
    print(f"  {word:<15}: {len(ngrams)} n-grams")
    print(f"    Sample: {sorted(ngrams)[:8]}")

# Morphologically related words share n-grams →
# their initialized vectors are more similar than random
words_group = ['run', 'running', 'runner', 'runs', 'ran']
print("\nSimilarity between morphological variants (random init):")
for w1 in words_group[:2]:
    for w2 in words_group[2:]:
        sim = ft.similarity(w1, w2)
        print(f"  {w1} ↔ {w2}: {sim:.4f}")


# ── Using official fasttext library ───────────────────────────────
"""
pip install fasttext

import fasttext

# Download pre-trained model:
# https://fasttext.cc/docs/en/crawl-vectors.html
# model = fasttext.load_model('cc.en.300.bin')

# Get word vectors
# vec = model.get_word_vector('machine')  # [300]
# vec_oov = model.get_word_vector('bioNLP2026')  # works for OOV!

# Sentence vector
# sent_vec = model.get_sentence_vector('machine learning')

# Nearest neighbors
# model.get_nearest_neighbors('machine')

# Word analogies
# model.get_analogies('king', 'man', 'woman')

FastText pre-trained models available for 157 languages.
For production NLP, fasttext is often better than GloVe for:
- Domain-specific text (medical, legal, code)
- Languages with rich morphology
- Text with typos or informal writing
- Real-time inference (fast lookup)
"""
```

### 67.7 Sentence Embeddings

### The Limitations of Word Averaging

"""
Problem with averaging word vectors:

"The movie was not bad"   → avg([the, movie, was, not, bad])
"The movie was very bad"  → avg([the, movie, was, very, bad])

These two sentences have nearly identical word-averaged vectors
but opposite meanings!

Word averaging:
- Loses word order information
- Cannot capture negation
- Treats all words equally (function words dilute content words)
- Fails on compositional meaning

Solutions:
1. Sentence-BERT (SBERT):  fine-tuned BERT for sentence similarity
2. Universal Sentence Encoder (USE): DAN/Transformer architecture
3. SimCSE:                  contrastive learning for sentence embeddings
4. OpenAI text-embedding-3: current state-of-the-art for many tasks
"""

### Sentence-BERT and Modern Sentence Embeddings

```py
import numpy as np
import torch
from typing import List, Dict, Tuple, Union
import time

class SentenceEmbedder:
    """
    Sentence embedding wrapper that supports multiple backends:
    1. HuggingFace sentence-transformers (SBERT)
    2. OpenAI Embeddings API
    3. Simple TF-IDF averaging (fallback)
    
    In production, use sentence-transformers for
    local/private inference or OpenAI API for highest quality.
    """

    def __init__(self, backend: str = 'tfidf',
                 model_name: str = None):
        """
        backend: 'sbert', 'openai', or 'tfidf'
        model_name: specific model to load
        """
        self.backend    = backend
        self.model_name = model_name
        self.model      = None
        self._setup()

    def _setup(self):
        if self.backend == 'sbert':
            self._setup_sbert()
        elif self.backend == 'openai':
            self._setup_openai()
        else:
            self._setup_tfidf()

    def _setup_sbert(self):
        """
        Load a Sentence-BERT model from HuggingFace.
        
        Popular models (ordered by speed vs quality tradeoff):
        all-MiniLM-L6-v2:     384d, fast, good quality (default choice)
        all-mpnet-base-v2:    768d, slower, better quality
        multi-qa-MiniLM-L6:   384d, optimized for QA retrieval
        paraphrase-MiniLM-L6: 384d, optimized for paraphrase detection
        """
        try:
            from sentence_transformers import SentenceTransformer
            model_name  = self.model_name or 'all-MiniLM-L6-v2'
            self.model  = SentenceTransformer(model_name)
            self.dim    = self.model.get_sentence_embedding_dimension()
            print(f"Loaded SBERT model: {model_name} "
                  f"(dim={self.dim})")
        except ImportError:
            print("sentence-transformers not installed. "
                  "pip install sentence-transformers")
            self.backend = 'tfidf'
            self._setup_tfidf()

    def _setup_openai(self):
        """
        Use OpenAI's text-embedding-3-small/large.
        
        Models:
        text-embedding-3-small: 1536d, $0.02/1M tokens
        text-embedding-3-large: 3072d, $0.13/1M tokens
        text-embedding-ada-002: 1536d, legacy
        """
        self.dim = 1536
        print("OpenAI embedding backend configured.")
        print("Set OPENAI_API_KEY environment variable.")

    def _setup_tfidf(self):
        """Simple TF-IDF averaging fallback"""
        from sklearn.feature_extraction.text import TfidfVectorizer
        from sklearn.decomposition import TruncatedSVD

        self.vectorizer  = None
        self.reducer     = None
        self.fitted      = False
        self.dim         = 128
        print("Using TF-IDF + SVD sentence embeddings (fallback).")

    def fit(self, corpus: List[str]) -> 'SentenceEmbedder':
        """Fit TF-IDF backend on corpus"""
        if self.backend == 'tfidf':
            from sklearn.feature_extraction.text import TfidfVectorizer
            from sklearn.decomposition import TruncatedSVD

            self.vectorizer = TfidfVectorizer(max_features=5000,
                                               ngram_range=(1, 2))
            X               = self.vectorizer.fit_transform(corpus)

            n_components    = min(self.dim, X.shape[1] - 1,
                                  X.shape[0] - 1)
            self.reducer    = TruncatedSVD(n_components=n_components,
                                            random_state=42)
            self.reducer.fit(X)
            self.dim        = n_components
            self.fitted     = True
            print(f"TF-IDF + SVD fitted: dim={self.dim}")
        return self

    def encode(self,
               texts: Union[str, List[str]],
               batch_size: int = 64,
               show_progress: bool = True,
               normalize: bool = True) -> np.ndarray:
        """
        Encode texts to embeddings.
        
        Returns: np.ndarray of shape [n_texts, embed_dim]
        """
        if isinstance(texts, str):
            texts = [texts]

        if self.backend == 'sbert':
            embeddings = self.model.encode(
                texts,
                batch_size=batch_size,
                show_progress_bar=show_progress,
                normalize_embeddings=normalize,
                convert_to_numpy=True
            )

        elif self.backend == 'openai':
            embeddings = self._encode_openai(texts)

        else:   # tfidf
            if not self.fitted:
                raise RuntimeError("Call fit() first for tfidf backend")
            X_tfidf    = self.vectorizer.transform(texts)
            embeddings = self.reducer.transform(X_tfidf)

            if normalize:
                norms      = np.linalg.norm(embeddings, axis=1,
                                             keepdims=True) + 1e-10
                embeddings = embeddings / norms

        return embeddings.astype(np.float32)

    def _encode_openai(self, texts: List[str]) -> np.ndarray:
        """Encode using OpenAI API"""
        import openai
        import os

        client     = openai.OpenAI(api_key=os.getenv('OPENAI_API_KEY'))
        model_name = self.model_name or 'text-embedding-3-small'
        all_embeds = []

        # Batch requests to stay within API limits
        batch_size = 100
        for i in range(0, len(texts), batch_size):
            batch    = texts[i: i + batch_size]
            response = client.embeddings.create(
                model=model_name,
                input=batch
            )
            batch_embeds = [item.embedding
                            for item in response.data]
            all_embeds.extend(batch_embeds)

        return np.array(all_embeds, dtype=np.float32)

    def similarity(self,
                   text1: Union[str, np.ndarray],
                   text2: Union[str, np.ndarray]) -> float:
        """Cosine similarity between two texts"""
        if isinstance(text1, str):
            e1 = self.encode([text1])[0]
        else:
            e1 = text1

        if isinstance(text2, str):
            e2 = self.encode([text2])[0]
        else:
            e2 = text2

        return float(np.dot(e1, e2) / (
            np.linalg.norm(e1) * np.linalg.norm(e2) + 1e-10
        ))

    def semantic_search(self,
                         query: str,
                         corpus: List[str],
                         corpus_embeddings: np.ndarray = None,
                         top_k: int = 5) -> List[Dict]:
        """
        Semantic search over a corpus.
        This is the core of every RAG retrieval system.
        
        If corpus_embeddings is pre-computed, search is O(n)
        (or O(log n) with FAISS approximate nearest neighbors).
        """
        query_embedding   = self.encode([query],
                                         show_progress=False)[0]

        if corpus_embeddings is None:
            corpus_embeddings = self.encode(corpus,
                                             show_progress=False)

        # Cosine similarities (embeddings already normalized)
        similarities  = corpus_embeddings @ query_embedding

        top_indices   = similarities.argsort()[-top_k:][::-1]

        results = []
        for idx in top_indices:
            results.append({
                'text':       corpus[idx],
                'score':      float(similarities[idx]),
                'rank':       len(results) + 1
            })

        return results


# ── Full sentence embedding pipeline demonstration ────────────────
def demonstrate_sentence_embeddings():
    """
    Shows the complete sentence embedding workflow
    used in production RAG systems.
    """
    # Sample knowledge base (would be your documents in production)
    knowledge_base = [
        "PyTorch is an open-source machine learning framework based on tensors",
        "TensorFlow is developed by Google and used for deep learning",
        "Transformers use attention mechanisms to process sequential data",
        "BERT is a bidirectional transformer model pre-trained on Wikipedia",
        "GPT is a generative pre-trained transformer for text generation",
        "RAG combines retrieval with generation for knowledge-intensive tasks",
        "Vector databases store embeddings for fast similarity search",
        "Fine-tuning adapts pre-trained models to specific downstream tasks",
        "LoRA enables parameter-efficient fine-tuning of large models",
        "Attention allows models to focus on relevant parts of the input",
        "Word embeddings represent words as dense vectors in semantic space",
        "Tokenization splits text into subword units for language models",
        "Gradient descent optimizes model parameters by following gradients",
        "Backpropagation computes gradients through the computation graph",
        "Dropout regularizes neural networks by randomly zeroing activations",
    ]

    queries = [
        "How do transformers work?",
        "What is used to retrieve relevant documents in RAG?",
        "How to fine-tune models efficiently without updating all parameters?",
    ]

    print("Setting up sentence embedder...")
    embedder = SentenceEmbedder(backend='tfidf')
    embedder.fit(knowledge_base)

    print("\nPre-computing corpus embeddings...")
    corpus_embeddings = embedder.encode(
        knowledge_base, show_progress=False
    )
    print(f"Corpus embeddings shape: {corpus_embeddings.shape}")

    print(f"\n{'='*65}")
    for query in queries:
        print(f"\nQuery: '{query}'")
        results = embedder.semantic_search(
            query,
            knowledge_base,
            corpus_embeddings,
            top_k=3
        )
        for r in results:
            print(f"  [{r['score']:.4f}] {r['text'][:65]}...")

    # Show sentence similarity matrix
    print(f"\n{'='*65}")
    print("Sentence similarity analysis:")
    test_sentences = [
        "machine learning is amazing",
        "deep learning is fantastic",
        "I love pizza and pasta",
        "Italian food is delicious",
        "gradient descent optimizes models",
    ]

    test_embeds = embedder.encode(test_sentences, show_progress=False)
    sim_matrix  = test_embeds @ test_embeds.T

    print("\nCosine Similarity Matrix:")
    labels = [s[:25] for s in test_sentences]
    print(f"{'':>27}", "  ".join(f"{l[:8]:>8}" for l in labels))
    for i, label in enumerate(labels):
        row = "  ".join(f"{sim_matrix[i,j]:>8.3f}"
                        for j in range(len(labels)))
        print(f"{label:>27}  {row}")

    return embedder, corpus_embeddings


embedder, corpus_embeddings = demonstrate_sentence_embeddings()
```

### 67.8 Implementation — Complete NLP Representation Pipeline

```py
# nlp_representation_pipeline.py
# Complete text representation pipeline for ML classification

import numpy as np
import re
import time
from collections import Counter
from typing import List, Dict, Tuple, Optional
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import TruncatedSVD
from sklearn.preprocessing import normalize
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split, cross_val_score


class TextRepresentationBenchmark:
    """
    Benchmarks different text representations for classification.
    
    Compares: BoW, TF-IDF, TF-IDF+SVD (LSA),
              char n-grams, and averaged word embeddings.
    
    This is the evaluation you should run at the start
    of every NLP project to choose the right representation.
    """

    def __init__(self, random_state: int = 42):
        self.random_state = random_state
        self.results      = {}

    @staticmethod
    def generate_synthetic_data(n_samples: int = 1000,
                                 n_classes: int = 4) -> Tuple[List, List]:
        """Generate synthetic multi-class text classification data"""
        topics = {
            0: {
                'name':  'Technology',
                'words': ['python', 'machine', 'learning', 'neural',
                          'network', 'data', 'algorithm', 'model',
                          'training', 'deep', 'tensorflow', 'pytorch',
                          'gradient', 'optimization', 'transformer']
            },
            1: {
                'name':  'Sports',
                'words': ['football', 'basketball', 'player', 'team',
                          'game', 'score', 'match', 'championship',
                          'league', 'coach', 'athlete', 'stadium',
                          'tournament', 'win', 'goal']
            },
            2: {
                'name':  'Finance',
                'words': ['market', 'stock', 'investment', 'portfolio',
                          'trading', 'revenue', 'profit', 'bank',
                          'interest', 'asset', 'dividend', 'equity',
                          'bond', 'inflation', 'economy']
            },
            3: {
                'name':  'Health',
                'words': ['medical', 'treatment', 'patient', 'doctor',
                          'hospital', 'disease', 'clinical', 'therapy',
                          'diagnosis', 'medicine', 'drug', 'vaccine',
                          'surgery', 'health', 'symptom']
            }
        }

        texts  = []
        labels = []
        np.random.seed(42)

        per_class = n_samples // n_classes
        for class_idx in range(n_classes):
            words = topics[class_idx]['words']

            for _ in range(per_class):
                n_words = np.random.randint(10, 30)
                doc     = ' '.join(np.random.choice(words, n_words))
                texts.append(doc)
                labels.append(class_idx)

        # Shuffle
        combined = list(zip(texts, labels))
        np.random.shuffle(combined)
        texts, labels = zip(*combined)

        print(f"Generated {len(texts)} documents, "
              f"{n_classes} classes")
        label_dist = Counter(labels)
        for cls, cnt in sorted(label_dist.items()):
            print(f"  Class {cls} ({topics[cls]['name']}): {cnt}")

        return list(texts), list(labels)

    def evaluate_representation(self,
                                  name: str,
                                  X_train: np.ndarray,
                                  X_test: np.ndarray,
                                  y_train: List,
                                  y_test: List) -> Dict:
        """Evaluate a representation with Logistic Regression"""
        clf      = LogisticRegression(
            max_iter=1000,
            random_state=self.random_state,
            C=1.0
        )
        clf.fit(X_train, y_train)
        y_pred   = clf.predict(X_test)
        accuracy = accuracy_score(y_test, y_pred)

        print(f"\n{name}:")
        print(f"  Feature dim:  {X_train.shape[1]:,}")
        print(f"  Test accuracy: {accuracy:.4f} ({accuracy:.1%})")

        self.results[name] = {
            'accuracy':  accuracy,
            'dim':       X_train.shape[1],
            'clf':       clf
        }

        return self.results[name]

    def run_benchmark(self, texts: List[str],
                       labels: List[int]) -> None:
        """Run full benchmark across all representations"""
        X_train_text, X_test_text, y_train, y_test = train_test_split(
            texts, labels,
            test_size=0.2,
            random_state=self.random_state,
            stratify=labels
        )

        print(f"\n{'='*60}")
        print("TEXT REPRESENTATION BENCHMARK")
        print(f"{'='*60}")
        print(f"Train: {len(X_train_text)}, Test: {len(X_test_text)}")

        # ── 1. Bag of Words ───────────────────────────────────────
        bow_vec = CountVectorizer(max_features=5000,
                                   min_df=2)
        X_train_bow = bow_vec.fit_transform(X_train_text).toarray()
        X_test_bow  = bow_vec.transform(X_test_text).toarray()
        self.evaluate_representation(
            "Bag of Words (5K features)",
            X_train_bow, X_test_bow, y_train, y_test
        )

        # ── 2. TF-IDF ─────────────────────────────────────────────
        tfidf_vec = TfidfVectorizer(
            max_features=5000, min_df=2,
            sublinear_tf=True, norm='l2'
        )
        X_train_tfidf = tfidf_vec.fit_transform(X_train_text).toarray()
        X_test_tfidf  = tfidf_vec.transform(X_test_text).toarray()
        self.evaluate_representation(
            "TF-IDF (5K features)",
            X_train_tfidf, X_test_tfidf, y_train, y_test
        )

        # ── 3. TF-IDF + LSA (Latent Semantic Analysis) ────────────
        pipe_lsa = Pipeline([
            ('tfidf', TfidfVectorizer(max_features=10000,
                                       sublinear_tf=True)),
            ('svd',   TruncatedSVD(n_components=200,
                                    random_state=self.random_state))
        ])
        X_train_lsa = pipe_lsa.fit_transform(X_train_text)
        X_test_lsa  = pipe_lsa.transform(X_test_text)
        X_train_lsa = normalize(X_train_lsa)
        X_test_lsa  = normalize(X_test_lsa)
        self.evaluate_representation(
            "TF-IDF + LSA (200d)",
            X_train_lsa, X_test_lsa, y_train, y_test
        )

        # ── 4. Character n-gram TF-IDF ────────────────────────────
        char_vec = TfidfVectorizer(
            analyzer    = 'char_wb',   # character n-grams within words
            ngram_range = (3, 5),
            max_features = 5000,
            min_df       = 2,
            sublinear_tf = True
        )
        X_train_char = char_vec.fit_transform(X_train_text).toarray()
        X_test_char  = char_vec.transform(X_test_text).toarray()
        self.evaluate_representation(
            "Char n-gram TF-IDF (3-5)",
            X_train_char, X_test_char, y_train, y_test
        )

        # ── 5. Word + Char TF-IDF combined ────────────────────────
        from scipy.sparse import hstack

        X_train_combined = hstack([
            tfidf_vec.transform(X_train_text),
            char_vec.transform(X_train_text)
        ]).toarray()
        X_test_combined  = hstack([
            tfidf_vec.transform(X_test_text),
            char_vec.transform(X_test_text)
        ]).toarray()
        self.evaluate_representation(
            "Word + Char TF-IDF",
            X_train_combined, X_test_combined, y_train, y_test
        )

        self._plot_results()

    def _plot_results(self):
        """Visualize benchmark results"""
        names     = list(self.results.keys())
        accs      = [self.results[n]['accuracy'] * 100 for n in names]
        dims      = [self.results[n]['dim'] for n in names]

        fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(16, 6))
        fig.suptitle('Text Representation Benchmark',
                      fontweight='bold', fontsize=14)

        # Accuracy comparison
        colors = ['#d73027' if a < max(accs) - 2 else
                  '#1a9850' if a == max(accs) else
                  '#fc8d59'
                  for a in accs]
        bars   = ax1.barh(names, accs, color=colors, alpha=0.85)
        ax1.set_xlabel('Test Accuracy (%)')
        ax1.set_title('Accuracy by Representation', fontweight='bold')
        ax1.set_xlim([0, 105])
        for bar, acc in zip(bars, accs):
            ax1.text(bar.get_width() + 0.5,
                     bar.get_y() + bar.get_height()/2,
                     f'{acc:.1f}%', va='center', fontweight='bold')
        ax1.axvline(x=max(accs), color='green', linestyle='--',
                    alpha=0.5, label='Best')
        ax1.legend()

        # Dimensionality comparison
        ax2.barh(names, [math.log10(d+1) for d in dims],
                 color='steelblue', alpha=0.7)
        ax2.set_xlabel('log₁₀(Feature Dimensions)')
        ax2.set_title('Feature Dimensionality', fontweight='bold')
        for i, (d, name) in enumerate(zip(dims, names)):
            ax2.text(0.1, i, f'{d:,}', va='center',
                     fontsize=9, fontweight='bold')

        plt.tight_layout()
        plt.savefig('representation_benchmark.png', dpi=150,
                    bbox_inches='tight')
        plt.show()


# ── Run benchmark ─────────────────────────────────────────────────
from sklearn.feature_extraction.text import CountVectorizer
import math

benchmark = TextRepresentationBenchmark(random_state=42)
texts, labels = benchmark.generate_synthetic_data(
    n_samples=2000, n_classes=4
)
benchmark.run_benchmark(texts, labels)
```

### 67.9 Interview Questions

### Beginner Level

What is the fundamental limitation of Bag of Words?

Bag of Words has three core limitations. First, it loses all word order — "the dog bit the man" and "the man bit the dog" have identical BoW representations despite opposite meanings. Second, it has no semantic information — "king" and "queen" are orthogonal vectors with zero similarity even though they are semantically related. Third, it produces extremely high-dimensional sparse vectors — for a 50,000-word vocabulary, each document is a 50,000-dimensional vector that is almost entirely zeros. These limitations motivated TF-IDF (better weighting), n-grams (partial order), and Word2Vec (dense semantic representations).

What does IDF measure and why does it matter?

IDF (Inverse Document Frequency) measures how rare or informative a term is across the corpus. A term that appears in every document — like "the", "is", "and" — has IDF close to zero because it is not discriminative. A term that appears in only three out of ten thousand documents has high IDF because its presence is informative. TF-IDF multiplies term frequency (how often the term appears in the specific document) by IDF, giving high weight to terms that are both frequent in the document AND rare across the corpus. This is exactly what makes a term characteristic of a specific document.

What is the distributional hypothesis and why does it underpin Word2Vec?

The distributional hypothesis states that words that occur in similar contexts tend to have similar meanings. "Dog" and "cat" both appear near words like "pet", "fur", "feed", "animal", so they should have similar representations. Word2Vec exploits this by training a neural network to predict context words from a center word (Skip-gram) or a center word from context words (CBOW). The model is forced to learn representations that encode contextual similarity — words with similar contexts get similar embedding vectors. This is why arithmetic like "king - man + woman ≈ queen" works: the geometry of the embedding space encodes semantic relationships.

### Intermediate Level

Explain the difference between Skip-gram and CBOW. When do you use each?

Both are Word2Vec architectures but they optimize opposite objectives. Skip-gram takes a single center word as input and predicts all context words in the surrounding window. CBOW takes the context words as input and predicts the center word. Skip-gram typically produces better representations for rare words because it treats each (center, context) pair as a separate training example, giving rare words more gradient updates relative to their frequency. CBOW is faster to train because it averages context vectors before prediction. In practice: use Skip-gram when your corpus has many rare domain-specific terms; use CBOW when training speed matters and your vocabulary is relatively common. For most downstream tasks, the difference is minor.

What is negative sampling in Word2Vec and why is it necessary?

The naive Word2Vec objective requires computing a softmax over the entire vocabulary at each training step to normalize probabilities. For a vocabulary of 50,000 words, this means 50,000 dot products per training example — prohibitively expensive. Negative sampling replaces the full softmax with a binary classification task: for the correct (center, context) pair, maximize the sigmoid of their dot product; for k randomly sampled (center, negative) pairs, minimize the sigmoid. With k=5–20 negatives, training is 1000× faster. The negative words are sampled from a distribution proportional to f(w)^0.75 — the 0.75 exponent is empirically shown to produce better embeddings by reducing the dominance of very frequent words.

What is the key advantage of FastText over Word2Vec?

FastText represents each word as the sum of its character n-gram embeddings rather than as a single vector. This gives three main advantages. First, it handles out-of-vocabulary words — "unlearning" can be represented as the sum of shared n-grams with "learning", "relearning" even if "unlearning" never appeared in training. Second, it captures morphological relationships — "run", "running", "runner", "runs" all share character n-grams, so their embeddings are naturally similar. Third, it is more robust to misspellings — "recieved" and "received" share most character n-grams and get similar representations. For English, the advantage over Word2Vec is modest; for morphologically rich languages like Turkish or Finnish where words have many inflected forms, FastText is dramatically better.

### Advanced Level

How do sentence embeddings like SBERT differ from averaging word vectors? What problem does SBERT solve?

Simple word vector averaging has several failure modes: it treats all words equally (function words like "the", "is" dilute content words), it loses word order entirely, and it cannot capture compositional meaning — "not bad" averaged is very similar to "bad". Sentence-BERT fine-tunes a BERT model using a siamese network architecture with a contrastive objective: similar sentence pairs are trained to have high cosine similarity, dissimilar pairs to have low similarity. This produces embeddings that encode sentence-level meaning rather than just word-level meaning. SBERT embeddings capture negation, paraphrase relationships, and semantic similarity in a way that word averaging cannot. Practically, SBERT is 30–100× faster for semantic search than using raw BERT (which requires running forward passes for all pairs), because SBERT embeddings can be pre-computed and indexed.

Describe the complete text representation pipeline for a production RAG system.

A production RAG text representation pipeline operates in two phases. At indexing time: documents are split into chunks of 512–1024 tokens using a text splitter that respects sentence boundaries, each chunk is encoded using a sentence embedding model (SBERT or OpenAI text-embedding-3) to produce dense vectors, and optionally also converted to sparse TF-IDF/BM25 representations. Both representations are stored in a vector database (Qdrant, Pinecone, Weaviate) with the dense vectors in an HNSW index and sparse vectors in an inverted index. At query time: the query is encoded with both the dense model and BM25 tokenizer, dense similarity search retrieves top-k semantically similar chunks, sparse BM25 retrieves top-k keyword-matched chunks, the results are fused using Reciprocal Rank Fusion or a learned reranker (Cohere Reranker, cross-encoder), and the top-k final documents are passed to the LLM as context. This hybrid retrieval outperforms either pure dense or pure sparse search alone because it combines semantic understanding with exact keyword matching.

### Practical Exercises

Exercise 1: Implement a DeltaTFIDF class that computes the change in TF-IDF scores between two time periods of a corpus. Given documents from Period A and Period B, identify terms whose importance increased most — this reveals emerging topics. Apply it to a synthetic corpus simulating two news cycles.

Exercise 2: Build a PolyglotBoW vectorizer that handles text in multiple languages by: (a) detecting language using simple heuristics (most common words), (b) applying language-specific stop word lists, (c) building a shared vocabulary across languages with frequency-based filtering. Test on mixed English/Spanish corpus.

Exercise 3: Implement PMI (Pointwise Mutual Information) word embeddings from scratch. PMI(w1, w2) = log[P(w1,w2) / (P(w1) × P(w2))]. Build a word-word PMI matrix from a corpus, apply SVD to reduce dimensionality, and compare the resulting embeddings' nearest neighbors against those from TF-IDF. PMI embeddings should show stronger semantic clustering.

Exercise 4: Write a SubwordTokenizer that implements byte-pair encoding (BPE) from scratch. BPE starts with character-level vocabulary and iteratively merges the most frequent adjacent pair into a new token. Run for 500 merge operations on a small corpus and show how the vocabulary evolves. This is the tokenization algorithm used by GPT-2, LLaMA, and most modern LLMs.

Exercise 5: Build a RepresentationEvaluator that measures the quality of any text representation method on three tasks: (a) document clustering quality using silhouette score, (b) semantic similarity correlation with human judgments using a synthetic paired dataset, (c) classification accuracy with Logistic Regression. Compare BoW, TF-IDF, and sentence embeddings on all three.

### Mini Project: Multi-Representation Semantic Search Engine

```py
# semantic_search_engine.py
# A search engine that queries across multiple representation methods
# and fuses results — directly replicates RAG retrieval architecture

import numpy as np
import re
import math
from collections import Counter, defaultdict
from typing import List, Dict, Tuple, Optional
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.decomposition import TruncatedSVD
from sklearn.preprocessing import normalize
import matplotlib.pyplot as plt
import seaborn as sns


class HybridSearchEngine:
    """
    Multi-representation search engine combining:
    1. BM25 (sparse keyword search)
    2. TF-IDF + LSA (sparse + semantic)
    3. Character n-gram TF-IDF (robustness to typos)
    
    Results fused with Reciprocal Rank Fusion (RRF).
    
    This directly mirrors production RAG retrieval.
    """

    def __init__(self,
                 bm25_k1: float = 1.5,
                 bm25_b: float  = 0.75,
                 lsa_dim: int   = 128,
                 rrf_k: int     = 60):
        self.bm25_k1  = bm25_k1
        self.bm25_b   = bm25_b
        self.lsa_dim  = lsa_dim
        self.rrf_k    = rrf_k     # RRF constant
        self.corpus   = []
        self.fitted   = False

    def fit(self, corpus: List[str]) -> 'HybridSearchEngine':
        self.corpus  = corpus
        self.n_docs  = len(corpus)

        self._fit_bm25(corpus)
        self._fit_tfidf_lsa(corpus)
        self._fit_char_ngram(corpus)

        self.fitted = True
        print(f"\nSearch engine indexed {self.n_docs} documents")
        print(f"  BM25:         ready")
        print(f"  TF-IDF + LSA: {self.lsa_dim}d")
        print(f"  Char n-gram:  ready")
        return self

    def _fit_bm25(self, corpus: List[str]) -> None:
        """Fit BM25 index"""
        self.bm25_doc_freq  = Counter()
        self.bm25_doc_tokens = []
        self.bm25_doc_lens  = []

        for doc in corpus:
            tokens = re.findall(r'\b\w+\b', doc.lower())
            self.bm25_doc_tokens.append(tokens)
            self.bm25_doc_lens.append(len(tokens))
            for term in set(tokens):
                self.bm25_doc_freq[term] += 1

        self.bm25_avg_dl = np.mean(self.bm25_doc_lens)

    def _bm25_score(self, query: str, doc_idx: int) -> float:
        terms   = re.findall(r'\b\w+\b', query.lower())
        tokens  = self.bm25_doc_tokens[doc_idx]
        dl      = self.bm25_doc_lens[doc_idx]
        tf_map  = Counter(tokens)
        score   = 0.0

        for term in terms:
            tf  = tf_map.get(term, 0)
            df  = self.bm25_doc_freq.get(term, 0)
            if df == 0:
                continue

            idf = math.log(1 + (self.n_docs - df + 0.5) / (df + 0.5))
            num = tf * (self.bm25_k1 + 1)
            den = tf + self.bm25_k1 * (
                1 - self.bm25_b + self.bm25_b * dl / self.bm25_avg_dl
            )
            score += idf * (num / den)

        return score

    def _fit_tfidf_lsa(self, corpus: List[str]) -> None:
        """Fit TF-IDF + LSA index"""
        self.tfidf_vec = TfidfVectorizer(
            max_features=10000, sublinear_tf=True,
            ngram_range=(1, 2)
        )
        X              = self.tfidf_vec.fit_transform(corpus)
        n_comp         = min(self.lsa_dim, X.shape[1]-1,
                              X.shape[0]-1)
        self.svd       = TruncatedSVD(n_components=n_comp,
                                       random_state=42)
        self.corpus_lsa = normalize(self.svd.fit_transform(X))

    def _fit_char_ngram(self, corpus: List[str]) -> None:
        """Fit character n-gram TF-IDF index"""
        self.char_vec = TfidfVectorizer(
            analyzer='char_wb',
            ngram_range=(3, 5),
            max_features=5000,
            sublinear_tf=True
        )
        self.corpus_char = self.char_vec.fit_transform(corpus).toarray()
        norms = np.linalg.norm(self.corpus_char, axis=1, keepdims=True)
        self.corpus_char = self.corpus_char / (norms + 1e-10)

    def _search_bm25(self, query: str) -> np.ndarray:
        """BM25 scores for all documents"""
        return np.array([self._bm25_score(query, i)
                          for i in range(self.n_docs)])

    def _search_lsa(self, query: str) -> np.ndarray:
        """LSA cosine similarities"""
        q_tfidf = self.tfidf_vec.transform([query])
        q_lsa   = normalize(self.svd.transform(q_tfidf))
        return (self.corpus_lsa @ q_lsa.T).flatten()

    def _search_char(self, query: str) -> np.ndarray:
        """Character n-gram similarities"""
        q_char  = self.char_vec.transform([query]).toarray()
        q_norm  = q_char / (np.linalg.norm(q_char) + 1e-10)
        return (self.corpus_char @ q_norm.T).flatten()

    def _reciprocal_rank_fusion(self,
                                  rank_lists: List[np.ndarray]
                                  ) -> np.ndarray:
        """
        Reciprocal Rank Fusion (RRF).
        
        Combines rankings from multiple retrieval systems.
        Each document's score = Σ 1 / (k + rank_i)
        where rank_i is the document's rank in system i.
        
        k=60 is empirically shown to be robust across many tasks.
        RRF outperforms weighted score combinations because it
        is robust to score scale differences between systems.
        
        Used in production hybrid search at Microsoft, Cohere, etc.
        """
        n_docs       = len(rank_lists[0])
        fused_scores = np.zeros(n_docs)

        for scores in rank_lists:
            # Convert scores to ranks (higher score = lower rank number)
            ranks = n_docs - scores.argsort().argsort()

            for doc_idx in range(n_docs):
                rank = ranks[doc_idx]
                fused_scores[doc_idx] += 1.0 / (self.rrf_k + rank)

        return fused_scores

    def search(self,
               query: str,
               top_k: int = 5,
               method: str = 'hybrid') -> List[Dict]:
        """
        Search the corpus.
        
        method: 'bm25', 'lsa', 'char', or 'hybrid'
        """
        if not self.fitted:
            raise RuntimeError("Call fit() first")

        if method == 'bm25':
            scores = self._search_bm25(query)
        elif method == 'lsa':
            scores = self._search_lsa(query)
        elif method == 'char':
            scores = self._search_char(query)
        else:   # hybrid
            bm25_scores = self._search_bm25(query)
            lsa_scores  = self._search_lsa(query)
            char_scores = self._search_char(query)
            scores      = self._reciprocal_rank_fusion(
                [bm25_scores, lsa_scores, char_scores]
            )

        top_indices = scores.argsort()[-top_k:][::-1]

        results = []
        for rank, idx in enumerate(top_indices, 1):
            results.append({
                'rank':     rank,
                'doc_idx':  int(idx),
                'score':    float(scores[idx]),
                'text':     self.corpus[idx]
            })

        return results

    def compare_methods(self,
                         query: str,
                         top_k: int = 5) -> None:
        """Show how different methods rank the same documents"""
        methods = ['bm25', 'lsa', 'char', 'hybrid']

        print(f"\nQuery: '{query}'")
        print(f"{'='*70}")

        for method in methods:
            results = self.search(query, top_k=top_k, method=method)
            print(f"\n[{method.upper()}]")
            for r in results[:3]:
                print(f"  {r['rank']}. [{r['score']:.4f}] "
                      f"{r['text'][:60]}...")

    def analyze_query_coverage(self, queries: List[str]) -> None:
        """
        Show which retrieval method finds relevant docs
        for each query — helps choose the right method.
        """
        print("\nQuery Coverage Analysis:")
        print(f"{'Query':>35} {'BM25':>8} {'LSA':>8} "
              f"{'Char':>8} {'Hybrid':>8}")
        print("-" * 70)

        for query in queries:
            scores = {}
            for method in ['bm25', 'lsa', 'char', 'hybrid']:
                results    = self.search(query, top_k=1, method=method)
                top_score  = results[0]['score'] if results else 0.0
                scores[method] = top_score

            print(f"{query[:35]:>35} "
                  f"{scores['bm25']:>8.4f} "
                  f"{scores['lsa']:>8.4f} "
                  f"{scores['char']:>8.4f} "
                  f"{scores['hybrid']:>8.4f}")


# ── Build and test the search engine ─────────────────────────────
knowledge_base = [
    # Technology
    "PyTorch is a dynamic deep learning framework for Python developers",
    "TensorFlow enables scalable machine learning across devices",
    "Transformer architecture uses self-attention for sequence modeling",
    "BERT pre-trains bidirectional representations from unlabeled text",
    "GPT models generate coherent text through autoregressive generation",
    "Gradient descent iteratively minimizes the loss function",
    "Backpropagation computes partial derivatives through neural networks",
    "Convolutional networks extract spatial features from images",
    "Recurrent networks model sequential data with hidden states",
    "Attention allows models to weigh different input positions",

    # Retrieval and RAG
    "RAG retrieves relevant documents to augment language model generation",
    "Vector databases enable fast approximate nearest neighbor search",
    "FAISS indexes dense embeddings for billion-scale similarity search",
    "BM25 ranks documents using term frequency and inverse document frequency",
    "Hybrid search combines dense semantic search with sparse keyword search",
    "Reranking refines retrieval results using cross-encoder models",
    "Sentence embeddings encode semantic meaning in dense vector space",
    "Chunking splits long documents into passages for retrieval",

    # MLOps
    "Docker containers package machine learning models for deployment",
    "Kubernetes orchestrates containerized workloads at scale",
    "MLflow tracks experiments and manages model lifecycle",
    "CI/CD pipelines automate testing and deployment of ML models",
    "FastAPI serves machine learning models as REST APIs",
    "Model monitoring detects data drift and performance degradation",
]

engine = HybridSearchEngine(lsa_dim=64, rrf_k=60)
engine.fit(knowledge_base)

# Test queries
test_queries = [
    "how does attention work in transformers",
    "deploying ml models with containers",
    "semantic similarity search for documents",
    "train neural network with pytorch",
    "retrieve documents for RAG pipeline",
]

print("\n" + "="*70)
print("HYBRID SEARCH ENGINE DEMO")
print("="*70)

for query in test_queries:
    engine.compare_methods(query, top_k=3)

engine.analyze_query_coverage(test_queries)
```

### Chapter Summary

- Text representation is the foundational problem of NLP — converting words to numbers that preserve meaning

- Bag of Words is simple, interpretable, and effective for many tasks but loses word order, has no semantic information, and produces high-dimensional sparse vectors

- TF-IDF improves BoW by down-weighting common words (low IDF) and up-weighting characteristic words (high TF, high IDF). BM25 extends TF-IDF with saturation and length normalization and is the production standard for keyword retrieval

- N-grams partially restore word order by capturing local context. Bigrams capture two-word phrases and help with negation. Character n-grams enable morphological awareness and typo robustness

- Word2Vec learns dense embeddings by predicting context from words (Skip-gram) or words from context (CBOW). The distributional hypothesis — words that appear in similar contexts have similar meanings — gives embeddings their semantic geometry

- Skip-gram is better for rare words. CBOW is faster. Negative sampling makes training tractable. Subsampling reduces dominance of frequent words

- GloVe factorizes a global word-word co-occurrence matrix, combining global corpus statistics with local context. Pre-trained GloVe vectors are widely used for initializing embedding layers

- FastText represents words as sums of character n-gram embeddings. Handles OOV words, captures morphology, robust to misspellings — dramatically better for morphologically rich languages

- Word vector averaging is a simple sentence embedding baseline but fails on negation and compositional meaning. Sentence-BERT fine-tunes BERT with contrastive objectives to produce true sentence-level embeddings

- In production RAG systems, hybrid search combines BM25 (keyword) with dense embeddings (semantic) and fuses results with Reciprocal Rank Fusion for better retrieval than either method alone

### Cheat Sheet

```py
# ── Bag of Words ──────────────────────────────────────────────────
from sklearn.feature_extraction.text import CountVectorizer
bow = CountVectorizer(max_features=5000, min_df=2, stop_words='english')
X   = bow.fit_transform(corpus)        # sparse matrix [n_docs, vocab]
X   = X.toarray()                       # to dense numpy array

# ── TF-IDF ────────────────────────────────────────────────────────
from sklearn.feature_extraction.text import TfidfVectorizer
tfidf = TfidfVectorizer(max_features=5000, sublinear_tf=True,
                          norm='l2', ngram_range=(1,2))
X     = tfidf.fit_transform(corpus)

# ── LSA (TF-IDF + SVD) ────────────────────────────────────────────
from sklearn.decomposition import TruncatedSVD
from sklearn.preprocessing import normalize
svd  = TruncatedSVD(n_components=200)
X_lsa = normalize(svd.fit_transform(tfidf.fit_transform(corpus)))

# ── BM25 ──────────────────────────────────────────────────────────
# pip install rank-bm25
from rank_bm25 import BM25Okapi
tokenized = [doc.lower().split() for doc in corpus]
bm25      = BM25Okapi(tokenized)
scores    = bm25.get_scores(query.lower().split())

# ── Word2Vec (gensim) ─────────────────────────────────────────────
from gensim.models import Word2Vec
tokenized = [doc.lower().split() for doc in corpus]
w2v       = Word2Vec(tokenized, vector_size=100, window=5,
                      min_count=2, sg=1,  # sg=1: skip-gram
                      negative=5, epochs=10)
vec       = w2v.wv['machine']
similar   = w2v.wv.most_similar('learning', topn=10)
analogy   = w2v.wv.most_similar(
    positive=['king','woman'], negative=['man'])

# ── GloVe ─────────────────────────────────────────────────────────
# Load: glove_dict = {line.split()[0]: np.array(line.split()[1:])
#                     for line in open('glove.6B.100d.txt')}
# Use:  vec = glove_dict.get(word, np.zeros(100))
# Sentence: np.mean([glove_dict.get(w, zeros) for w in tokens], axis=0)

# ── FastText ──────────────────────────────────────────────────────
import fasttext
model = fasttext.load_model('cc.en.300.bin')
vec   = model.get_word_vector('machine')      # 300d
sent  = model.get_sentence_vector('machine learning')

# ── Sentence-BERT ─────────────────────────────────────────────────
from sentence_transformers import SentenceTransformer
sbert  = SentenceTransformer('all-MiniLM-L6-v2')
embeds = sbert.encode(corpus,
                       normalize_embeddings=True)  # [n_docs, 384]
sims   = embeds @ embeds.T                         # similarity matrix

# ── Cosine similarity ─────────────────────────────────────────────
from sklearn.metrics.pairwise import cosine_similarity
sim = cosine_similarity(X_query, X_corpus)   # [1, n_docs]
```

### Revision Notes

- BoW: sparse, high-dimensional, no semantics, no order. Simple but effective baseline

- TF-IDF: TF × IDF, down-weights common words, up-weights characteristic words. sublinear_tf=True and norm='l2' are best practice

- BM25: TF saturation + length normalization. k1∈[1.2,2.0], b∈[0.75]. Production standard for sparse retrieval

- N-grams: capture local context. Bigrams help with negation and phrases. Char n-grams help with OOV and typos

- Word2Vec Skip-gram: predict context from center. Better for rare words. Uses negative sampling (k=5-20) with word^0.75 distribution

- Word2Vec CBOW: predict center from context. Faster training

- GloVe: global co-occurrence matrix factorization. Final vector = u + v (sum of both matrices)

- FastText: word = sum of character n-gram vectors. Handles OOV and morphology automatically

- Word averaging: simple baseline, fails on negation and compositional meaning

- SBERT: siamese BERT with contrastive fine-tuning. True sentence-level semantics

- Hybrid search: BM25 + dense embeddings + RRF fusion = best production retrieval

- Pre-trained > training your own (unless large domain-specific corpus)

### Further Reading

- Word2Vec Paper: Mikolov et al. 2013 — "Distributed Representations of Words"

- GloVe Paper: Pennington et al. 2014 — "GloVe: Global Vectors for Word Representation"

- FastText Paper: Bojanowski et al. 2017 — "Enriching Word Vectors with Subword Information"

- SBERT Paper: Reimers & Gurevych 2019 — "Sentence-BERT"

- Gensim Docs: https://radimrehurek.com/gensim/ — production Word2Vec and FastText

- sentence-transformers Docs: https://www.sbert.net — SBERT and all modern sentence embedding models

- BM25 Explained: https://www.elastic.co/blog/practical-bm25-part-2-the-bm25-algorithm

### Assignment

Build a Domain-Adaptive Text Representation System for a specialized corpus:

- Download any domain-specific corpus of at least 5,000 documents (medical abstracts from PubMed, legal documents, scientific papers, or GitHub READMEs)

- Train a Word2Vec Skip-gram model on this corpus with proper preprocessing (min_count=5, vector_size=200, window=7, negative=10, epochs=20)

- Evaluate embedding quality using: (a) nearest neighbors for 20 domain-specific terms, (b) analogy accuracy on domain-specific analogies you create manually (e.g., "drug : treatment :: disease : diagnosis" for medical), (c) correlation with human similarity judgments using at least 50 pairs you annotate

- Build a DomainTFIDF class that learns domain-specific stop words automatically (top 0.5% most frequent terms) and applies keyword boosting for domain-specific terms

- Implement a RepresentationEnsemble that combines BoW, TF-IDF, and your trained Word2Vec embeddings using learned weights optimized on a downstream classification task

- Compare all methods on classification accuracy, retrieval precision@5, and encoding speed

- Write a 500-word analysis of which representation works best for your domain and why

CHECKPOINT: Current Position: Part 10 → Chapter 67 Complete Next: Part 10 → Chapter 68: Classical NLP Models

Type "Continue" to proceed to Chapter 68.

