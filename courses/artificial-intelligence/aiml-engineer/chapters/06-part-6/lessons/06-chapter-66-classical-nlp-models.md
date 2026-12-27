---
lesson_id: AIML-ENGINEER-CH06-L06
title: "Classical NLP Models"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 52
order: 6
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-66-classical-nlp-models"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Classical NLP Models

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the complete classical NLP pipeline from raw text to model-ready features

- Apply Naive Bayes, Logistic Regression, and SVM to text classification problems professionally

- Implement Conditional Random Fields (CRF) for sequence labeling tasks

- Build a production-quality Named Entity Recognition system using classical methods

- Understand when classical NLP models outperform deep learning approaches

- Connect classical NLP foundations to modern transformer-based systems

- Answer classical NLP interview questions confidently at all levels

### Introduction

In 2026, when everyone talks about GPT-4o, Claude, and Gemini, it is tempting to dismiss classical NLP as obsolete. This is a mistake that costs engineers in interviews, in production systems, and in their fundamental understanding of how language models work.

Classical NLP models — Naive Bayes, Logistic Regression, SVM, and CRF — are not museum pieces. They are deployed in production systems at scale today for several compelling reasons: they train in seconds rather than hours, they require kilobytes rather than gigabytes of memory, they are interpretable, they work well on small labeled datasets, and they serve as essential baselines that every NLP engineer must be able to beat before claiming a complex model adds value.

More importantly, understanding classical NLP teaches you the fundamental representation problems that motivated every major architecture innovation — from Word2Vec to BERT to GPT. Every concept in this chapter — sparse representations, feature engineering, sequence labeling, conditional probability — appears again in transformed form in modern deep learning NLP.

This chapter builds the complete classical NLP stack from text preprocessing through production-quality NER.

### The Classical NLP Pipeline

### Overview

```py
"""
Classical NLP Pipeline:

Raw Text
    ↓
1. Text Cleaning     → remove HTML, special chars, normalize
2. Tokenization      → split into words or subwords
3. Normalization     → lowercase, stemming, lemmatization
4. Stop Word Removal → remove uninformative words
5. Feature Extraction → Bag-of-Words, TF-IDF, N-grams
6. Model             → Naive Bayes, LR, SVM, CRF
7. Post-processing   → threshold tuning, label smoothing
8. Evaluation        → accuracy, F1, confusion matrix

Each step is a pipeline stage that transforms the representation.
The critical insight: classical NLP converts variable-length
text into fixed-length numerical feature vectors.
"""

import re
import string
import numpy as np
from collections import Counter

# Full preprocessing pipeline demonstration
class TextPreprocessor:
    """
    Complete classical NLP preprocessing pipeline.
    Production-quality with configurable stages.
    """

    # Common English stop words
    STOP_WORDS = {
        "a", "an", "the", "is", "it", "in", "on", "at", "to", "for",
        "of", "and", "or", "but", "not", "with", "this", "that", "are",
        "was", "were", "be", "been", "being", "have", "has", "had",
        "do", "does", "did", "will", "would", "could", "should", "may",
        "might", "shall", "can", "need", "dare", "ought", "used",
        "i", "me", "my", "myself", "we", "our", "you", "your", "he",
        "him", "his", "she", "her", "they", "them", "their", "what",
        "which", "who", "whom", "when", "where", "why", "how", "all",
        "both", "each", "few", "more", "most", "other", "some", "such",
        "no", "so", "than", "too", "very", "just", "because", "as",
        "until", "while", "about", "against", "between", "into",
        "through", "during", "before", "after", "above", "below",
        "from", "up", "down", "out", "off", "over", "under", "again"
    }

    def __init__(self,
                 lowercase=True,
                 remove_punctuation=True,
                 remove_numbers=False,
                 remove_stopwords=True,
                 stemming=False,
                 lemmatization=False,
                 min_token_length=2):
        self.lowercase          = lowercase
        self.remove_punctuation = remove_punctuation
        self.remove_numbers     = remove_numbers
        self.remove_stopwords   = remove_stopwords
        self.stemming           = stemming
        self.lemmatization      = lemmatization
        self.min_token_length   = min_token_length

        # Initialize stemmer/lemmatizer if needed
        if self.stemming:
            from nltk.stem import PorterStemmer
            self.stemmer = PorterStemmer()

        if self.lemmatization:
            try:
                import spacy
                self.nlp = spacy.load("en_core_web_sm",
                                       disable=["parser", "ner"])
            except Exception:
                self.lemmatization = False
                print("spaCy not available — lemmatization disabled")

    def clean_html(self, text):
        """Remove HTML tags."""
        return re.sub(r"<[^>]+>", " ", text)

    def clean_urls(self, text):
        """Remove URLs."""
        return re.sub(
            r"https?://\S+|www\.\S+", " URL ", text
        )

    def clean_emails(self, text):
        """Replace emails with token."""
        return re.sub(
            r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b",
            " EMAIL ", text
        )

    def normalize_whitespace(self, text):
        """Collapse multiple spaces."""
        return re.sub(r"\s+", " ", text).strip()

    def tokenize(self, text):
        """
        Simple word tokenizer.
        Handles contractions and punctuation correctly.
        """
        # Expand common contractions
        contractions = {
            "n't": " not", "'re": " are", "'ve": " have",
            "'ll": " will", "'d": " would", "'m": " am",
            "won't": "will not", "can't": "cannot",
            "i'm": "i am", "it's": "it is"
        }
        text_lower = text.lower()
        for contraction, expansion in contractions.items():
            text_lower = text_lower.replace(contraction, expansion)

        # Tokenize: split on whitespace and punctuation
        tokens = re.findall(r"\b\w+\b", text_lower)
        return tokens

    def process(self, text):
        """
        Full preprocessing pipeline.
        Returns list of processed tokens.
        """
        # Step 1: Clean
        text = self.clean_html(text)
        text = self.clean_urls(text)
        text = self.clean_emails(text)

        # Step 2: Normalize case
        if self.lowercase:
            text = text.lower()

        # Step 3: Tokenize
        tokens = self.tokenize(text)

        # Step 4: Remove punctuation-only tokens
        if self.remove_punctuation:
            tokens = [t for t in tokens
                      if not all(c in string.punctuation for c in t)]

        # Step 5: Remove numbers
        if self.remove_numbers:
            tokens = [t for t in tokens if not t.isdigit()]

        # Step 6: Remove stop words
        if self.remove_stopwords:
            tokens = [t for t in tokens
                      if t not in self.STOP_WORDS]

        # Step 7: Length filter
        tokens = [t for t in tokens
                  if len(t) >= self.min_token_length]

        # Step 8: Stemming
        if self.stemming:
            tokens = [self.stemmer.stem(t) for t in tokens]

        return tokens

    def process_to_string(self, text):
        """Return processed tokens as a single string."""
        return " ".join(self.process(text))


# -------------------------------------------------------
# Demonstration
# -------------------------------------------------------
preprocessor = TextPreprocessor(
    lowercase=True,
    remove_punctuation=True,
    remove_stopwords=True,
    min_token_length=2
)

sample_texts = [
    "The quick brown FOX jumped over the lazy dog!!!",
    "Visit https://example.com for more info about ML models.",
    "I can't believe it's not butter — it's amazing!",
    "<b>Breaking News:</b> Scientists discover AI that writes code.",
    "Contact us at support@company.com for assistance."
]

print("="*60)
print("  TEXT PREPROCESSING PIPELINE")
print("="*60)

for text in sample_texts:
    processed = preprocessor.process(text)
    print(f"\nOriginal:  {text[:70]}")
    print(f"Processed: {processed}")
```

### Feature Extraction: From Text to Vectors

### Bag of Words

```py
import numpy as np
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer
from sklearn.datasets import fetch_20newsgroups
import matplotlib.pyplot as plt

# -------------------------------------------------------
# Bag of Words from scratch
# -------------------------------------------------------
class BagOfWordsScratch:
    """
    Bag of Words vectorizer implemented from scratch.
    Converts text documents to fixed-size count vectors.
    """

    def __init__(self, max_features=None, min_df=1, max_df=1.0):
        self.max_features = max_features
        self.min_df       = min_df
        self.max_df       = max_df
        self.vocabulary_  = {}
        self.feature_names_ = []

    def fit(self, documents):
        """Build vocabulary from documents."""
        n_docs = len(documents)

        # Count word occurrences across documents
        doc_freq   = Counter()
        word_counts = Counter()

        for doc in documents:
            words = set(doc.lower().split())
            doc_freq.update(words)
            word_counts.update(doc.lower().split())

        # Filter by document frequency
        min_df  = (self.min_df if isinstance(self.min_df, int)
                   else int(self.min_df * n_docs))
        max_df  = (self.max_df if isinstance(self.max_df, int)
                   else int(self.max_df * n_docs))

        filtered = {
            w: c for w, c in word_counts.items()
            if min_df <= doc_freq[w] <= max_df
        }

        # Rank by total frequency and take top max_features
        sorted_words = sorted(filtered,
                               key=filtered.get, reverse=True)
        if self.max_features:
            sorted_words = sorted_words[:self.max_features]

        self.vocabulary_    = {w: i for i, w in enumerate(sorted_words)}
        self.feature_names_ = sorted_words
        return self

    def transform(self, documents):
        """Convert documents to count matrix."""
        n_docs    = len(documents)
        n_features= len(self.vocabulary_)
        X         = np.zeros((n_docs, n_features), dtype=np.int32)

        for i, doc in enumerate(documents):
            for word in doc.lower().split():
                if word in self.vocabulary_:
                    X[i, self.vocabulary_[word]] += 1
        return X

    def fit_transform(self, documents):
        return self.fit(documents).transform(documents)


# Demonstrate BoW
corpus = [
    "I love machine learning and deep learning",
    "Deep learning is a subset of machine learning",
    "Natural language processing uses machine learning",
    "I hate bugs in my machine learning code"
]

bow = BagOfWordsScratch(max_features=15)
X   = bow.fit_transform(corpus)

print("="*60)
print("  BAG OF WORDS REPRESENTATION")
print("="*60)
print(f"\nVocabulary ({len(bow.vocabulary_)} words):")
print(f"  {list(bow.vocabulary_.keys())[:10]}...")
print(f"\nDocument-Term Matrix shape: {X.shape}")
print(f"\nMatrix:")
print(f"  {'Doc':>5}", end="")
for word in bow.feature_names_[:8]:
    print(f"{word:>10}", end="")
print()
for i, row in enumerate(X):
    print(f"  {i:>5}", end="")
    for val in row[:8]:
        print(f"{val:>10}", end="")
    print()

print("\nLimitations of Bag of Words:")
print("  1. Loses word ORDER — 'dog bites man' = 'man bites dog'")
print("  2. High dimensionality — vocabulary can be 100,000+ words")
print("  3. Sparse — most documents use tiny fraction of vocabulary")
print("  4. No semantics — 'good' and 'excellent' are unrelated")
print("  5. No OOV handling — unknown words are simply ignored")
```

### TF-IDF — The Professional Standard

```py
import numpy as np
from collections import Counter
import math

class TFIDFVectorizerScratch:
    """
    TF-IDF Vectorizer from scratch.

    TF-IDF = Term Frequency × Inverse Document Frequency

    TF(t, d)  = count(t in d) / total_words(d)
                (How often does term t appear in document d?)

    IDF(t)    = log((1 + N) / (1 + df(t))) + 1
                (How rare is term t across all documents?)

    TF-IDF(t, d) = TF(t, d) × IDF(t)
                (High weight = appears frequently in d, rare across corpus)
    """

    def __init__(self, max_features=None, ngram_range=(1,1),
                 min_df=1, sublinear_tf=False):
        self.max_features  = max_features
        self.ngram_range   = ngram_range
        self.min_df        = min_df
        self.sublinear_tf  = sublinear_tf
        self.vocabulary_   = {}
        self.idf_          = {}

    def _get_ngrams(self, tokens):
        """Generate n-grams from token list."""
        ngrams = []
        for n in range(self.ngram_range[0], self.ngram_range[1] + 1):
            for i in range(len(tokens) - n + 1):
                ngrams.append(" ".join(tokens[i:i+n]))
        return ngrams

    def fit(self, documents):
        """Compute IDF weights from corpus."""
        N        = len(documents)
        doc_freq = Counter()

        tokenized_docs = []
        for doc in documents:
            tokens  = doc.lower().split()
            ngrams  = self._get_ngrams(tokens)
            unique  = set(ngrams)
            doc_freq.update(unique)
            tokenized_docs.append(ngrams)

        # Filter by min_df
        filtered = {
            term: df for term, df in doc_freq.items()
            if df >= self.min_df
        }

        # Sort by document frequency (descending) for top features
        sorted_terms = sorted(filtered,
                               key=filtered.get, reverse=True)
        if self.max_features:
            sorted_terms = sorted_terms[:self.max_features]

        self.vocabulary_ = {t: i for i, t in enumerate(sorted_terms)}

        # Compute IDF: log((1+N)/(1+df)) + 1  (scikit-learn formula)
        for term in self.vocabulary_:
            df = doc_freq.get(term, 0)
            self.idf_[term] = math.log((1 + N) / (1 + df)) + 1

        return self

    def transform(self, documents):
        """Compute TF-IDF matrix."""
        n_docs    = len(documents)
        n_features= len(self.vocabulary_)
        X         = np.zeros((n_docs, n_features))

        for i, doc in enumerate(documents):
            tokens = doc.lower().split()
            ngrams = self._get_ngrams(tokens)
            tf     = Counter(ngrams)
            total  = len(ngrams) if ngrams else 1

            for term, count in tf.items():
                if term in self.vocabulary_:
                    idx    = self.vocabulary_[term]
                    tf_val = count / total
                    if self.sublinear_tf and tf_val > 0:
                        tf_val = 1 + math.log(tf_val)
                    X[i, idx] = tf_val * self.idf_[term]

        # L2 normalize each row
        norms = np.linalg.norm(X, axis=1, keepdims=True)
        norms = np.where(norms == 0, 1, norms)
        X     = X / norms

        return X

    def fit_transform(self, documents):
        return self.fit(documents).transform(documents)


# Compare BoW vs TF-IDF
corpus = [
    "the cat sat on the mat the cat is happy",
    "the dog ran in the park the dog loves running",
    "machine learning is amazing machine learning models",
    "cats and dogs are common pets at home"
]

print("="*60)
print("  TF-IDF vs BAG OF WORDS COMPARISON")
print("="*60)

tfidf = TFIDFVectorizerScratch(max_features=20)
X_tfidf = tfidf.fit_transform(corpus)

print(f"\nTF-IDF matrix shape: {X_tfidf.shape}")
print(f"\nTop TF-IDF scores for Document 0 "
      f"('{corpus[0][:40]}...'):")

doc0_scores = [(word, X_tfidf[0, idx])
               for word, idx in tfidf.vocabulary_.items()
               if X_tfidf[0, idx] > 0]
doc0_scores.sort(key=lambda x: x[1], reverse=True)

for word, score in doc0_scores[:8]:
    bar = "█" * int(score * 30)
    print(f"  {word:<20} {score:.4f}  {bar}")

print("\nWhy TF-IDF beats pure BoW:")
print("  'the' appears 3× in doc 0 but is in ALL docs → low IDF → low score")
print("  'cat' appears 2× in doc 0 and is rare → high IDF → high score")
print("  TF-IDF automatically downweights common, uninformative words")
```

### N-gram Features

```py
from sklearn.feature_extraction.text import TfidfVectorizer
import numpy as np

def demonstrate_ngrams():
    """
    Show how N-grams capture local word order
    that pure unigrams miss.
    """
    texts = [
        "not good movie terrible waste of time",
        "good movie not terrible waste of time",
        "this was not a good movie",
        "this was a very good movie"
    ]
    labels = [0, 0, 0, 1]   # Negative, Negative, Negative, Positive

    print("="*60)
    print("  N-GRAM FEATURE DEMONSTRATION")
    print("="*60)

    for ngram_range, name in [((1,1), "Unigrams only"),
                               ((1,2), "Unigrams + Bigrams"),
                               ((2,2), "Bigrams only")]:

        vectorizer = TfidfVectorizer(ngram_range=ngram_range,
                                      max_features=20)
        X = vectorizer.fit_transform(texts)
        features = vectorizer.get_feature_names_out()

        print(f"\n{name} ({len(features)} features):")
        print(f"  Features: {list(features)[:15]}")

        # Show why bigrams matter for negation
        neg_features = [f for f in features if "not" in f]
        print(f"  Negation features: {neg_features}")

    print("\nKey insight:")
    print("  'not good' vs 'very good' — unigrams see both as having 'good'")
    print("  Bigrams correctly capture 'not good' as a negative signal")
    print("  Trigrams are useful but sparse — usually (1,2) is optimal")

demonstrate_ngrams()
```

### Naive Bayes for Text Classification

```py
from sklearn.naive_bayes import MultinomialNB, ComplementNB
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.model_selection import (train_test_split, cross_val_score,
                                      GridSearchCV)
from sklearn.datasets import fetch_20newsgroups
from sklearn.metrics import (classification_report, confusion_matrix,
                              roc_auc_score, accuracy_score)
import numpy as np
import matplotlib.pyplot as plt
import time

print("="*60)
print("  NAIVE BAYES TEXT CLASSIFIER")
print("="*60)

# Load 20 Newsgroups (6 diverse categories)
categories = [
    "sci.space", "sci.med",
    "rec.sport.hockey", "comp.graphics",
    "talk.politics.guns", "soc.religion.christian"
]

train_data = fetch_20newsgroups(
    subset="train", categories=categories,
    remove=("headers", "footers", "quotes")
)
test_data = fetch_20newsgroups(
    subset="test", categories=categories,
    remove=("headers", "footers", "quotes")
)

print(f"\nDataset: 20 Newsgroups ({len(categories)} categories)")
print(f"Train: {len(train_data.data):,} | Test: {len(test_data.data):,}")

# Build and tune Naive Bayes pipeline
nb_pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(
        max_features=30000,
        ngram_range=(1, 2),
        min_df=2,
        sublinear_tf=True,
        stop_words="english"
    )),
    ("clf", ComplementNB())   # ComplementNB often best for text
])

# Hyperparameter search
param_grid = {
    "tfidf__max_features": [20000, 50000],
    "tfidf__ngram_range":  [(1, 1), (1, 2)],
    "clf__alpha":          [0.01, 0.1, 0.5, 1.0]
}

print("\nRunning hyperparameter search...")
gs = GridSearchCV(
    nb_pipeline, param_grid,
    cv=5, scoring="accuracy",
    n_jobs=-1, verbose=0
)

t0 = time.time()
gs.fit(train_data.data, train_data.target)
elapsed = time.time() - t0

print(f"Search time: {elapsed:.1f}s")
print(f"Best CV Accuracy: {gs.best_score_:.4f}")
print(f"Best Parameters: {gs.best_params_}")

# Final evaluation
y_pred = gs.predict(test_data.data)
test_acc = accuracy_score(test_data.target, y_pred)

print(f"\nTest Accuracy: {test_acc:.4f}")
print("\nClassification Report:")
cat_names = [c.split(".")[-1] for c in categories]
print(classification_report(
    test_data.target, y_pred, target_names=cat_names
))

# Show most informative features per class
print("\nTop 10 Most Informative Features Per Class:")
best_pipeline  = gs.best_estimator_
vectorizer     = best_pipeline.named_steps["tfidf"]
clf            = best_pipeline.named_steps["clf"]
feature_names  = vectorizer.get_feature_names_out()

for i, cat in enumerate(cat_names):
    log_probs = clf.feature_log_prob_[i]
    top_idx   = np.argsort(log_probs)[::-1][:10]
    top_words = [feature_names[j] for j in top_idx]
    print(f"\n  {cat}:")
    print(f"    {', '.join(top_words)}")
```

### Logistic Regression for Text

```py
from sklearn.linear_model import LogisticRegression, SGDClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.datasets import fetch_20newsgroups
from sklearn.metrics import classification_report, roc_auc_score
import numpy as np
import time

print("="*60)
print("  LOGISTIC REGRESSION TEXT CLASSIFIER")
print("="*60)

"""
Why Logistic Regression excels at text classification:

1. LINEARITY IS SUFFICIENT FOR TEXT
   With TF-IDF features, decision boundaries in high-dimensional
   feature space are often linearly separable.
   Documents about "space" use very different words than "religion."

2. L1/L2 REGULARIZATION
   C parameter controls regularization strength.
   L1 produces sparse weights — automatic feature selection.
   L2 handles correlated features (common in text) well.

3. PROBABILISTIC OUTPUT
   Unlike SVM, gives calibrated probabilities.
   Essential when you need confidence scores.

4. SCALES WELL
   SGD optimizer makes it tractable on millions of documents.
"""

# Dataset
categories = ["sci.space", "rec.sport.hockey",
               "talk.politics.guns", "comp.graphics",
               "sci.med", "soc.religion.christian"]

train_data = fetch_20newsgroups(
    subset="train", categories=categories,
    remove=("headers", "footers", "quotes")
)
test_data = fetch_20newsgroups(
    subset="test", categories=categories,
    remove=("headers", "footers", "quotes")
)

# Pipeline: TF-IDF + Logistic Regression
lr_pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(
        max_features=50000,
        ngram_range=(1, 2),
        min_df=2,
        sublinear_tf=True,
        stop_words="english"
    )),
    ("clf", LogisticRegression(
        C=1.0,
        max_iter=1000,
        solver="saga",         # Best for large sparse problems
        multi_class="ovr",
        penalty="l2",
        n_jobs=-1
    ))
])

print("\nTraining Logistic Regression...")
t0 = time.time()
lr_pipeline.fit(train_data.data, train_data.target)
elapsed = time.time() - t0

y_pred = lr_pipeline.predict(test_data.data)
y_prob = lr_pipeline.predict_proba(test_data.data)
test_acc = (y_pred == test_data.target).mean()

print(f"Training time:  {elapsed:.2f}s")
print(f"Test Accuracy:  {test_acc:.4f}")
print(f"Macro AUC-ROC:  "
      f"{roc_auc_score(test_data.target, y_prob, multi_class='ovr'):.4f}")

cat_names = [c.split(".")[-1] for c in categories]
print("\nClassification Report:")
print(classification_report(
    test_data.target, y_pred, target_names=cat_names
))

# Coefficient analysis — interpretability
print("\nMost Discriminative Features (Logistic Regression):")
vectorizer    = lr_pipeline.named_steps["tfidf"]
clf           = lr_pipeline.named_steps["clf"]
feature_names = vectorizer.get_feature_names_out()

for i, cat in enumerate(cat_names[:3]):
    coefs   = clf.coef_[i]
    top_pos = np.argsort(coefs)[::-1][:8]
    top_neg = np.argsort(coefs)[:8]

    print(f"\n  {cat} (strong positive features):")
    for idx in top_pos:
        print(f"    +{coefs[idx]:6.3f}  {feature_names[idx]}")


# Comparison: Effect of regularization strength C
print("\n\nEffect of Regularization Strength C:")
print(f"{'C':>8} {'Train Acc':>11} {'Val Acc':>9} {'Features Used':>15}")
print("-" * 48)

# Vectorize once for speed
vectorizer_fixed = TfidfVectorizer(max_features=30000,
                                    ngram_range=(1,1),
                                    sublinear_tf=True,
                                    stop_words="english")
X_train = vectorizer_fixed.fit_transform(train_data.data)
X_test  = vectorizer_fixed.transform(test_data.data)

for C in [0.001, 0.01, 0.1, 1.0, 10.0, 100.0]:
    clf = LogisticRegression(C=C, max_iter=1000,
                              solver="saga", penalty="l1",  # L1 for sparsity
                              multi_class="ovr", n_jobs=-1)
    clf.fit(X_train, train_data.target)

    train_acc = clf.score(X_train, train_data.target)
    val_acc   = clf.score(X_test,  test_data.target)

    # Count non-zero features (L1 sparsity)
    n_nonzero = np.sum(np.any(clf.coef_ != 0, axis=0))
    print(f"{C:>8.3f} {train_acc:>11.4f} {val_acc:>9.4f} "
          f"{n_nonzero:>15,}")
```

### Support Vector Machines for Text

```py
from sklearn.svm import LinearSVC, SVC
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.calibration import CalibratedClassifierCV
from sklearn.datasets import fetch_20newsgroups
from sklearn.metrics import classification_report, accuracy_score
import numpy as np
import time

print("="*60)
print("  SVM TEXT CLASSIFIER")
print("="*60)

"""
Why SVM excels at text classification:

1. MAXIMUM MARGIN
   SVM finds the hyperplane that maximizes the margin
   between classes — strong generalization guarantee.

2. HIGH-DIMENSIONAL SPACES
   Text has 10,000-100,000 features.
   SVM is specifically designed to work well when n_features >> n_samples.
   Linear SVM is the gold standard for text.

3. THE KERNEL TRICK
   Non-linear kernels can implicitly map to infinite-dimensional spaces.
   For text: linear kernel almost always sufficient (documents are
   approximately linearly separable in TF-IDF space).

4. SPARSE SOLUTIONS
   Support vectors are a small subset of training points.
   Fast inference — only support vectors matter at prediction time.

HISTORICAL NOTE:
   Before deep learning (pre-2012), Linear SVM + TF-IDF was the
   state-of-the-art for most text classification tasks.
   It remains highly competitive on small-medium datasets.
"""

categories = ["sci.space", "rec.sport.hockey",
               "talk.politics.guns", "comp.graphics",
               "sci.med", "soc.religion.christian"]

train_data = fetch_20newsgroups(
    subset="train", categories=categories,
    remove=("headers", "footers", "quotes")
)
test_data = fetch_20newsgroups(
    subset="test", categories=categories,
    remove=("headers", "footers", "quotes")
)

cat_names = [c.split(".")[-1] for c in categories]

# LinearSVC — most efficient for text (dual formulation)
svm_pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(
        max_features=50000,
        ngram_range=(1, 2),
        min_df=2,
        sublinear_tf=True,
        stop_words="english"
    )),
    # Calibrate to get probabilities (LinearSVC doesn't have predict_proba)
    ("clf", CalibratedClassifierCV(
        LinearSVC(C=1.0, max_iter=2000, dual=True),
        cv=5, method="isotonic"
    ))
])

print("\nTraining Linear SVM...")
t0 = time.time()
svm_pipeline.fit(train_data.data, train_data.target)
elapsed = time.time() - t0

y_pred = svm_pipeline.predict(test_data.data)
test_acc = accuracy_score(test_data.target, y_pred)

print(f"Training time:  {elapsed:.2f}s")
print(f"Test Accuracy:  {test_acc:.4f}")
print("\nClassification Report:")
print(classification_report(
    test_data.target, y_pred, target_names=cat_names
))

# Comprehensive model comparison
print("\n" + "="*60)
print("  MODEL COMPARISON: NB vs LR vs SVM")
print("="*60)

from sklearn.naive_bayes import ComplementNB

# Vectorize once
vectorizer = TfidfVectorizer(
    max_features=30000, ngram_range=(1,2),
    sublinear_tf=True, min_df=2, stop_words="english"
)
X_train = vectorizer.fit_transform(train_data.data)
X_test  = vectorizer.transform(test_data.data)

models = {
    "Complement NB":     ComplementNB(alpha=0.1),
    "Logistic Reg (L2)": LogisticRegression(
        C=1.0, max_iter=1000, solver="saga", n_jobs=-1
    ),
    "Logistic Reg (L1)": LogisticRegression(
        C=0.1, max_iter=1000, solver="saga",
        penalty="l1", n_jobs=-1
    ),
    "Linear SVM":        LinearSVC(C=1.0, max_iter=2000),
}

print(f"\n{'Model':<22} {'Train Acc':>10} {'Test Acc':>10} "
      f"{'Time(s)':>8} {'Params':>10}")
print("-" * 65)

for name, clf in models.items():
    t0    = time.time()
    clf.fit(X_train, train_data.target)
    elapsed = time.time() - t0

    train_acc = clf.score(X_train, train_data.target)
    test_acc  = clf.score(X_test,  test_data.target)

    if hasattr(clf, "coef_"):
        n_params = clf.coef_.size
    else:
        n_params = clf.feature_log_prob_.size

    print(f"{name:<22} {train_acc:>10.4f} {test_acc:>10.4f} "
          f"{elapsed:>8.2f} {n_params:>10,}")
```

### Conditional Random Fields (CRF)

CRF is the classical state-of-the-art for sequence labeling tasks — Named Entity Recognition, POS tagging, chunking. Unlike models that classify each token independently, CRF models the entire label sequence jointly, capturing dependencies between consecutive labels.

### Theory

PROBLEM: Given a sequence of tokens x = (x₁, x₂, ..., xₙ)
         Predict a sequence of labels y = (y₁, y₂, ..., yₙ)

INDEPENDENT CLASSIFIER (naive approach):
  P(y|x) = Π P(yᵢ|xᵢ)
  Problem: Labels are not independent!
  "New" followed by "York" → both B-LOCATION, not two separate entities

CRF (models label sequence jointly):
  P(y|x) = (1/Z(x)) · exp(Σₜ Σₖ λₖ · fₖ(yₜ₋₁, yₜ, x, t))

  Where:
    fₖ(yₜ₋₁, yₜ, x, t) = feature functions
    λₖ = weights learned during training
    Z(x) = normalizing partition function

  CRF learns:
    → It is common for B-PERSON to be followed by I-PERSON
    → It is impossible for O to be followed by I-PERSON
    → "Inc." at end of token often signals B-ORG
    → Capital letters mid-sentence often signal B-PERSON

### Feature Engineering for CRF

```py
import re
import numpy as np

class CRFFeatureExtractor:
    """
    Feature extractor for CRF-based NER/POS tagging.

    Feature engineering is the art of CRF — the features
    you design determine how well the model performs.
    These are the standard features used in classical NER.
    """

    def word_features(self, tokens, idx):
        """
        Extract features for token at position idx in context.
        These features are computed for EVERY position independently.
        The CRF then models dependencies between consecutive labels.
        """
        word = tokens[idx]
        features = {
            # -----------------------------------------------
            # WORD FORM FEATURES
            # -----------------------------------------------
            "word.lower()":        word.lower(),
            "word[-3:]":           word[-3:],       # Suffix (last 3 chars)
            "word[-2:]":           word[-2:],       # Suffix (last 2 chars)
            "word[:3]":            word[:3],        # Prefix (first 3 chars)
            "word[:2]":            word[:2],        # Prefix (first 2 chars)

            # -----------------------------------------------
            # SHAPE FEATURES (morphological)
            # -----------------------------------------------
            "word.isupper()":      word.isupper(),  # ALL CAPS → abbreviation
            "word.istitle()":      word.istitle(),  # Title Case → proper noun
            "word.isdigit()":      word.isdigit(),  # 100, 2026
            "word.isalpha()":      word.isalpha(),  # Pure alphabetic
            "word.isalnum()":      word.isalnum(),  # Contains digits+alpha
            "word.has_hyphen":     "-" in word,     # New-York, self-driving
            "word.has_digit":      any(c.isdigit() for c in word),  # 3rd, B52
            "word.has_upper":      any(c.isupper() for c in word),
            "word.length":         len(word),

            # -----------------------------------------------
            # POSITION FEATURES
            # -----------------------------------------------
            "word.bos":            idx == 0,        # Beginning of sentence
            "word.eos":            idx == len(tokens) - 1,  # End of sentence

            # -----------------------------------------------
            # REGEX PATTERN FEATURES
            # -----------------------------------------------
            "word.is_email":       bool(re.match(
                r"[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}",
                word.lower()
            )),
            "word.is_url":         bool(re.match(
                r"https?://|www\.", word.lower()
            )),
            "word.is_phone":       bool(re.match(
                r"\d{3}[-.\s]?\d{3}[-.\s]?\d{4}", word
            )),
            "word.is_date":        bool(re.match(
                r"\d{1,2}[/-]\d{1,2}[/-]\d{2,4}", word
            )),
            "word.currency":       word in {"$", "€", "£", "¥"},
        }

        # -----------------------------------------------
        # CONTEXT WINDOW FEATURES
        # -----------------------------------------------
        # Previous token
        if idx > 0:
            prev = tokens[idx - 1]
            features.update({
                "-1:word.lower()":  prev.lower(),
                "-1:word.istitle()":prev.istitle(),
                "-1:word.isupper()":prev.isupper(),
                "-1:word[-3:]":     prev[-3:],
            })
        else:
            features["BOS"] = True   # Beginning of sentence marker

        # Next token
        if idx < len(tokens) - 1:
            next_word = tokens[idx + 1]
            features.update({
                "+1:word.lower()":      next_word.lower(),
                "+1:word.istitle()":    next_word.istitle(),
                "+1:word.isupper()":    next_word.isupper(),
                "+1:word[-3:]":         next_word[-3:],
            })
        else:
            features["EOS"] = True

        # Two tokens back
        if idx > 1:
            prev2 = tokens[idx - 2]
            features["-2:word.lower()"] = prev2.lower()
            features["-2:word.istitle()"] = prev2.istitle()

        # Two tokens forward
        if idx < len(tokens) - 2:
            next2 = tokens[idx + 2]
            features["+2:word.lower()"] = next2.lower()

        return features

    def sequence_features(self, tokens):
        """Extract features for an entire token sequence."""
        return [self.word_features(tokens, i)
                for i in range(len(tokens))]


# Demonstrate feature extraction
extractor = CRFFeatureExtractor()

sample_tokens = ["Apple", "Inc.", "was", "founded", "by",
                 "Steve", "Jobs", "in", "1976", "in",
                 "Cupertino", ",", "California", "."]

print("="*60)
print("  CRF FEATURE EXTRACTION DEMO")
print("="*60)

print(f"\nTokens: {sample_tokens}")
print(f"\nFeatures for 'Apple' (position 0):")
feats = extractor.word_features(sample_tokens, 0)
for k, v in list(feats.items())[:15]:
    print(f"  {k:<30}: {v}")

print(f"\nFeatures for 'Jobs' (position 6):")
feats = extractor.word_features(sample_tokens, 6)
for k, v in list(feats.items())[:15]:
    print(f"  {k:<30}: {v}")
```

### CRF Training and Inference

```py
# sklearn-crfsuite provides the sklearn interface to CRFsuite
# pip install sklearn-crfsuite

try:
    import sklearn_crfsuite
    from sklearn_crfsuite import metrics as crf_metrics
    CRF_AVAILABLE = True
except ImportError:
    CRF_AVAILABLE = False
    print("sklearn-crfsuite not installed. Showing code structure only.")

import numpy as np
from sklearn.model_selection import cross_val_score

class CRFNamedEntityRecognizer:
    """
    CRF-based Named Entity Recognizer.

    Uses BIO (Beginning-Inside-Outside) tagging scheme:
    B-PERSON:   Beginning of a person entity
    I-PERSON:   Inside a person entity (continuation)
    B-ORG:      Beginning of organization
    I-ORG:      Inside organization
    B-LOCATION: Beginning of location
    I-LOCATION: Inside location
    O:          Outside any entity

    Example:
    Steve    → B-PERSON
    Jobs     → I-PERSON
    founded  → O
    Apple    → B-ORG
    Inc.     → I-ORG
    in       → O
    California → B-LOCATION
    """

    def __init__(self, algorithm="lbfgs", c1=0.1, c2=0.1,
                 max_iterations=100):
        """
        Parameters
        ----------
        algorithm      : CRF optimization algorithm
                         'lbfgs' (L-BFGS), 'l2sgd' (SGD with L2)
        c1             : L1 regularization coefficient
        c2             : L2 regularization coefficient
        max_iterations : maximum training iterations
        """
        self.algorithm      = algorithm
        self.c1             = c1
        self.c2             = c2
        self.max_iterations = max_iterations
        self.extractor      = CRFFeatureExtractor()

        if CRF_AVAILABLE:
            self.crf = sklearn_crfsuite.CRF(
                algorithm=algorithm,
                c1=c1, c2=c2,
                max_iterations=max_iterations,
                all_possible_transitions=True
            )

    def prepare_features(self, sentences):
        """Convert list of token sequences to feature dicts."""
        return [self.extractor.sequence_features(tokens)
                for tokens in sentences]

    def fit(self, sentences, labels):
        """
        Train CRF on labeled sentences.

        sentences : list of token sequences
        labels    : list of label sequences (BIO tags)
        """
        if not CRF_AVAILABLE:
            print("sklearn-crfsuite not available")
            return self

        X = self.prepare_features(sentences)
        self.crf.fit(X, labels)
        return self

    def predict(self, sentences):
        """Predict label sequences for new sentences."""
        if not CRF_AVAILABLE:
            return []
        X = self.prepare_features(sentences)
        return self.crf.predict(X)

    def evaluate(self, sentences, true_labels):
        """
        Full evaluation with per-entity-type metrics.
        Excludes 'O' label from evaluation (standard NER practice).
        """
        if not CRF_AVAILABLE:
            return {}

        pred_labels = self.predict(sentences)

        # Flatten sequences for evaluation
        labels_to_evaluate = [
            label for label in self.crf.classes_
            if label != "O"
        ]

        report = crf_metrics.flat_classification_report(
            true_labels, pred_labels,
            labels=labels_to_evaluate
        )
        print(report)

        # Per-entity accuracy
        accuracy = crf_metrics.flat_accuracy_score(
            true_labels, pred_labels
        )
        return accuracy

    def analyze_transitions(self, top_n=15):
        """
        Show learned transition weights.
        High weights = common transitions.
        Low/negative = forbidden transitions.
        """
        if not CRF_AVAILABLE or not hasattr(self.crf, "transition_features_"):
            return

        print("\nLearned Transition Weights (CRF):")
        print(f"{'From':>15} → {'To':>15} {'Weight':>10}")
        print("-" * 45)

        transitions = sorted(
            self.crf.transition_features_.items(),
            key=lambda x: x[1], reverse=True
        )

        print("\nTop positive transitions (common sequences):")
        for (from_label, to_label), weight in transitions[:top_n]:
            print(f"  {from_label:>15} → {to_label:>15}  {weight:>10.4f}")

        print("\nTop negative transitions (forbidden sequences):")
        for (from_label, to_label), weight in transitions[-top_n:]:
            print(f"  {from_label:>15} → {to_label:>15}  {weight:>10.4f}")


# Synthetic NER dataset for demonstration
def create_synthetic_ner_data():
    """
    Create synthetic NER training data.
    In practice use CoNLL-2003 or OntoNotes.
    """
    examples = [
        (
            ["Apple", "Inc.", "was", "founded", "by",
             "Steve", "Jobs", "in", "Cupertino"],
            ["B-ORG", "I-ORG", "O", "O", "O",
             "B-PER", "I-PER", "O", "B-LOC"]
        ),
        (
            ["Google", "LLC", "is", "headquartered",
             "in", "Mountain", "View", "California"],
            ["B-ORG", "I-ORG", "O", "O",
             "O", "B-LOC", "I-LOC", "I-LOC"]
        ),
        (
            ["Elon", "Musk", "founded", "Tesla",
             "in", "Palo", "Alto"],
            ["B-PER", "I-PER", "O", "B-ORG",
             "O", "B-LOC", "I-LOC"]
        ),
        (
            ["Microsoft", "CEO", "Satya", "Nadella",
             "visited", "London", "last", "week"],
            ["B-ORG", "O", "B-PER", "I-PER",
             "O", "B-LOC", "O", "O"]
        ),
        (
            ["The", "United", "Nations", "met", "in",
             "New", "York", "City"],
            ["O", "B-ORG", "I-ORG", "O", "O",
             "B-LOC", "I-LOC", "I-LOC"]
        ),
        (
            ["Amazon", "acquired", "Whole", "Foods",
             "for", "13", "billion", "dollars"],
            ["B-ORG", "O", "B-ORG", "I-ORG",
             "O", "O", "O", "O"]
        ),
        (
            ["Barack", "Obama", "was", "born",
             "in", "Honolulu", "Hawaii"],
            ["B-PER", "I-PER", "O", "O",
             "O", "B-LOC", "I-LOC"]
        ),
        (
            ["The", "World", "Health", "Organization",
             "is", "based", "in", "Geneva"],
            ["O", "B-ORG", "I-ORG", "I-ORG",
             "O", "O", "O", "B-LOC"]
        )
    ]
    return zip(*examples)


sentences, labels = create_synthetic_ner_data()
sentences = list(sentences)
labels    = list(labels)

print("\n" + "="*60)
print("  CRF NAMED ENTITY RECOGNIZER")
print("="*60)

print(f"\nSynthetic dataset: {len(sentences)} sentences")
print("\nSample training example:")
for token, label in zip(sentences[0], labels[0]):
    print(f"  {token:<15} {label}")

# Demonstrate feature extraction
extractor = CRFFeatureExtractor()
X_features = [extractor.sequence_features(sent) for sent in sentences]

print(f"\nFeature dimensions:")
print(f"  Sentences:  {len(X_features)}")
print(f"  Tokens[0]:  {len(X_features[0])}")
print(f"  Features per token: {len(X_features[0][0])}")

if CRF_AVAILABLE:
    ner = CRFNamedEntityRecognizer(c1=0.1, c2=0.1, max_iterations=200)
    ner.fit(sentences, labels)

    test_sentence = ["Tim", "Cook", "is", "the", "CEO",
                     "of", "Apple", "in", "Cupertino"]
    pred = ner.predict([test_sentence])[0]

    print("\nTest prediction:")
    for token, tag in zip(test_sentence, pred):
        print(f"  {token:<15} {tag}")
else:
    print("\n[CRF prediction would appear here with sklearn-crfsuite installed]")
    print("\nSimulating predicted output:")
    test_sentence = ["Tim", "Cook", "is", "the", "CEO",
                     "of", "Apple", "in", "Cupertino"]
    simulated_pred = ["B-PER", "I-PER", "O", "O", "O",
                      "O", "B-ORG", "O", "B-LOC"]
    for token, tag in zip(test_sentence, simulated_pred):
        print(f"  {token:<15} {tag}")
```

### BIO Tagging Scheme in Depth

```py
"""
BIO (Begin-Inside-Outside) tagging is the standard representation
for sequence labeling in NLP. Understanding it deeply is essential.

SCHEME:
  B-TYPE = Beginning of an entity of TYPE
  I-TYPE = Inside (continuation) of an entity of TYPE
  O      = Outside any entity

EXAMPLES:

Sentence: "Barack Obama visited New York City yesterday"

Token      Tag
Barack     B-PERSON      ← Start of person entity
Obama      I-PERSON      ← Continuation of person entity
visited    O             ← Not an entity
New        B-LOCATION    ← Start of location entity
York       I-LOCATION    ← Continuation
City       I-LOCATION    ← Continuation
yesterday  O             ← Not an entity

WHY BIO MATTERS:
  Without BIO: "New York City" → three separate "LOCATION" predictions
               Can't tell if adjacent LOC tokens are same or different entity
  With BIO:    B-LOC I-LOC I-LOC → clearly one entity "New York City"
               O B-LOC → two separate location entities

ALTERNATIVE SCHEMES:
  BIOES (Begin-Inside-Other-End-Single):
    E-TYPE = End of multi-token entity
    S-TYPE = Single-token entity
    Often better for CRF (richer label context)

  IOB1 (original Ramshaw & Marcus 1995):
    B-TYPE only used when adjacent to same-type entity
    More complex — rarely used today
"""

def extract_entities_from_bio(tokens, tags):
    """
    Convert BIO tag sequence to entity spans.

    Parameters
    ----------
    tokens : list of strings
    tags   : list of BIO tags

    Returns
    -------
    list of (entity_text, entity_type, start_idx, end_idx)
    """
    entities = []
    current_entity_tokens = []
    current_entity_type   = None
    current_start         = None

    for idx, (token, tag) in enumerate(zip(tokens, tags)):

        if tag.startswith("B-"):
            # Save previous entity if exists
            if current_entity_tokens:
                entities.append((
                    " ".join(current_entity_tokens),
                    current_entity_type,
                    current_start,
                    idx - 1
                ))

            # Start new entity
            current_entity_tokens = [token]
            current_entity_type   = tag[2:]   # Remove "B-" prefix
            current_start         = idx

        elif tag.startswith("I-"):
            entity_type = tag[2:]

            # Valid continuation: same type as current entity
            if (current_entity_type == entity_type
                    and current_entity_tokens):
                current_entity_tokens.append(token)
            else:
                # Invalid I-tag (no preceding B-tag or type mismatch)
                # Save any current entity and start fresh
                if current_entity_tokens:
                    entities.append((
                        " ".join(current_entity_tokens),
                        current_entity_type,
                        current_start,
                        idx - 1
                    ))
                # Treat as B-tag (error recovery)
                current_entity_tokens = [token]
                current_entity_type   = entity_type
                current_start         = idx

        else:  # O tag
            # Save current entity if exists
            if current_entity_tokens:
                entities.append((
                    " ".join(current_entity_tokens),
                    current_entity_type,
                    current_start,
                    idx - 1
                ))
                current_entity_tokens = []
                current_entity_type   = None
                current_start         = None

    # Don't forget last entity
    if current_entity_tokens:
        entities.append((
            " ".join(current_entity_tokens),
            current_entity_type,
            current_start,
            len(tokens) - 1
        ))

    return entities


# Demonstration
print("="*60)
print("  BIO ENTITY EXTRACTION DEMO")
print("="*60)

examples = [
    (
        ["Barack", "Obama", "visited", "New", "York",
         "City", "and", "met", "Angela", "Merkel"],
        ["B-PER", "I-PER", "O", "B-LOC", "I-LOC",
         "I-LOC", "O", "O", "B-PER", "I-PER"]
    ),
    (
        ["Apple", "Inc.", "and", "Microsoft", "Corp.",
         "both", "reported", "earnings"],
        ["B-ORG", "I-ORG", "O", "B-ORG", "I-ORG",
         "O", "O", "O"]
    ),
    (
        ["The", "Eiffel", "Tower", "in", "Paris",
         "was", "built", "in", "1889"],
        ["O", "B-LOC", "I-LOC", "O", "B-LOC",
         "O", "O", "O", "O"]
    )
]

for tokens, tags in examples:
    entities = extract_entities_from_bio(tokens, tags)
    print(f"\nSentence: {' '.join(tokens)}")
    print(f"Entities found ({len(entities)}):")
    for entity_text, entity_type, start, end in entities:
        print(f"  [{entity_type}] '{entity_text}' "
              f"(positions {start}-{end})")


# Evaluation metrics for NER
def evaluate_ner(true_entities_list, pred_entities_list):
    """
    Compute precision, recall, F1 for NER.
    Evaluates at the ENTITY SPAN level (not token level).
    A prediction is correct only if BOTH the span AND the type match.
    """
    true_positive  = 0
    false_positive = 0
    false_negative = 0

    for true_entities, pred_entities in zip(
        true_entities_list, pred_entities_list
    ):
        true_set = set((text, etype) for text, etype, _, _ in true_entities)
        pred_set = set((text, etype) for text, etype, _, _ in pred_entities)

        true_positive  += len(true_set & pred_set)
        false_positive += len(pred_set - true_set)
        false_negative += len(true_set - pred_set)

    precision = (true_positive / (true_positive + false_positive)
                 if (true_positive + false_positive) > 0 else 0)
    recall    = (true_positive / (true_positive + false_negative)
                 if (true_positive + false_negative) > 0 else 0)
    f1        = (2 * precision * recall / (precision + recall)
                 if (precision + recall) > 0 else 0)

    return {
        "precision": precision,
        "recall":    recall,
        "f1":        f1,
        "tp":        true_positive,
        "fp":        false_positive,
        "fn":        false_negative
    }
```

### Complete Classical NLP Pipeline

```py
import numpy as np
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.svm import LinearSVC
from sklearn.naive_bayes import ComplementNB
from sklearn.model_selection import (train_test_split,
                                      cross_val_score,
                                      StratifiedKFold)
from sklearn.metrics import (classification_report,
                              confusion_matrix,
                              roc_auc_score,
                              accuracy_score)
from sklearn.calibration import CalibratedClassifierCV
from sklearn.datasets import fetch_20newsgroups
import matplotlib.pyplot as plt
import time
import warnings
warnings.filterwarnings("ignore")


class ClassicalNLPSystem:
    """
    Complete classical NLP classification system.

    Implements the full pipeline:
    preprocessing → vectorization → classification → evaluation

    Supports multiple algorithms with automatic tuning
    and comprehensive reporting.
    """

    def __init__(self, categories=None):
        self.categories = categories or [
            "sci.space", "sci.med",
            "rec.sport.hockey", "comp.graphics",
            "talk.politics.guns", "soc.religion.christian"
        ]
        self.cat_names = [c.split(".")[-1] for c in self.categories]
        self.pipelines = {}
        self.results   = {}

    def load_data(self):
        """Load and split dataset."""
        print("Loading dataset...")
        self.train = fetch_20newsgroups(
            subset="train", categories=self.categories,
            remove=("headers", "footers", "quotes")
        )
        self.test = fetch_20newsgroups(
            subset="test", categories=self.categories,
            remove=("headers", "footers", "quotes")
        )
        print(f"  Train: {len(self.train.data):,} docs")
        print(f"  Test:  {len(self.test.data):,} docs")
        print(f"  Categories: {self.cat_names}")
        return self

    def build_vectorizer(self, ngram_range=(1, 2),
                          max_features=50000):
        """Shared TF-IDF vectorizer for all models."""
        return TfidfVectorizer(
            max_features=max_features,
            ngram_range=ngram_range,
            min_df=2,
            sublinear_tf=True,
            strip_accents="unicode",
            analyzer="word",
            stop_words="english"
        )

    def build_pipelines(self):
        """Define all model pipelines."""
        self.pipelines = {

            "Complement NB": Pipeline([
                ("tfidf", self.build_vectorizer()),
                ("clf",   ComplementNB(alpha=0.1))
            ]),

            "Logistic Reg": Pipeline([
                ("tfidf", self.build_vectorizer()),
                ("clf",   LogisticRegression(
                    C=1.0, max_iter=1000,
                    solver="saga", n_jobs=-1
                ))
            ]),

            "LR + L1 (sparse)": Pipeline([
                ("tfidf", self.build_vectorizer()),
                ("clf",   LogisticRegression(
                    C=0.5, max_iter=1000,
                    solver="saga", penalty="l1", n_jobs=-1
                ))
            ]),

            "Linear SVM": Pipeline([
                ("tfidf", self.build_vectorizer()),
                ("clf",   CalibratedClassifierCV(
                    LinearSVC(C=1.0, max_iter=2000),
                    cv=3, method="sigmoid"
                ))
            ]),

            "SVM (bigrams)": Pipeline([
                ("tfidf", self.build_vectorizer(ngram_range=(1, 3))),
                ("clf",   CalibratedClassifierCV(
                    LinearSVC(C=0.5, max_iter=2000),
                    cv=3, method="sigmoid"
                ))
            ]),
        }
        return self

    def train_all(self):
        """Train all models and collect results."""
        print(f"\n{'='*65}")
        print(f"  TRAINING ALL MODELS")
        print(f"{'='*65}")
        print(f"\n{'Model':<20} {'Train Acc':>10} {'Test Acc':>10} "
              f"{'AUC-ROC':>9} {'Time(s)':>8}")
        print("-" * 62)

        for name, pipeline in self.pipelines.items():
            t0 = time.time()
            pipeline.fit(self.train.data, self.train.target)
            elapsed = time.time() - t0

            train_acc = pipeline.score(
                self.train.data, self.train.target
            )
            test_acc = pipeline.score(
                self.test.data, self.test.target
            )

            y_pred = pipeline.predict(self.test.data)
            y_prob = pipeline.predict_proba(self.test.data)

            auc = roc_auc_score(
                self.test.target, y_prob,
                multi_class="ovr", average="macro"
            )

            self.results[name] = {
                "pipeline":   pipeline,
                "train_acc":  train_acc,
                "test_acc":   test_acc,
                "auc":        auc,
                "time":       elapsed,
                "y_pred":     y_pred,
                "y_prob":     y_prob
            }

            print(f"{name:<20} {train_acc:>10.4f} {test_acc:>10.4f} "
                  f"{auc:>9.4f} {elapsed:>8.2f}")

        best = max(self.results, key=lambda k: self.results[k]["test_acc"])
        print(f"\nBest model: {best} "
              f"(Test Acc = {self.results[best]['test_acc']:.4f})")
        self.best_model_name = best
        return self

    def detailed_report(self, model_name=None):
        """Print detailed classification report."""
        name   = model_name or self.best_model_name
        result = self.results[name]

        print(f"\n{'='*65}")
        print(f"  DETAILED REPORT: {name}")
        print(f"{'='*65}")
        print(classification_report(
            self.test.target,
            result["y_pred"],
            target_names=self.cat_names
        ))
        return self

    def analyze_errors(self, model_name=None, n_examples=5):
        """Show misclassified examples with analysis."""
        name      = model_name or self.best_model_name
        result    = self.results[name]
        pipeline  = result["pipeline"]
        y_pred    = result["y_pred"]
        y_true    = self.test.target

        print(f"\n{'='*65}")
        print(f"  ERROR ANALYSIS: {name}")
        print(f"{'='*65}")

        # Find misclassified examples
        misclassified_idx = np.where(y_pred != y_true)[0]
        print(f"\nTotal misclassified: {len(misclassified_idx)} / "
              f"{len(y_true)} "
              f"({100*len(misclassified_idx)/len(y_true):.1f}%)")

        # Show examples
        print(f"\nSample misclassifications:")
        for idx in misclassified_idx[:n_examples]:
            text = self.test.data[idx][:200].replace("\n", " ")
            true_label = self.cat_names[y_true[idx]]
            pred_label = self.cat_names[y_pred[idx]]
            confidence = result["y_prob"][idx].max()

            print(f"\n  [True: {true_label} | Predicted: {pred_label} "
                  f"| Confidence: {confidence:.3f}]")
            print(f"  Text: {text[:120]}...")

    def plot_dashboard(self):
        """Comprehensive evaluation dashboard."""
        fig = plt.figure(figsize=(16, 10))
        fig.suptitle("Classical NLP System — Evaluation Dashboard",
                     fontsize=14)

        # Plot 1: Model Comparison Bar Chart
        ax1 = fig.add_subplot(2, 3, 1)
        names     = list(self.results.keys())
        test_accs = [self.results[n]["test_acc"] for n in names]
        colors    = ["tomato" if n == self.best_model_name
                     else "steelblue" for n in names]
        bars      = ax1.barh(names, test_accs, color=colors)
        ax1.set_xlabel("Test Accuracy")
        ax1.set_title("Model Comparison")
        ax1.set_xlim(0.7, 1.0)
        for bar, acc in zip(bars, test_accs):
            ax1.text(acc + 0.002, bar.get_y() + bar.get_height()/2,
                     f"{acc:.4f}", va="center", fontsize=8)

        # Plot 2: Train vs Test Accuracy
        ax2 = fig.add_subplot(2, 3, 2)
        train_accs = [self.results[n]["train_acc"] for n in names]
        x_pos      = np.arange(len(names))
        ax2.bar(x_pos - 0.2, train_accs, 0.4,
                label="Train", color="steelblue", alpha=0.8)
        ax2.bar(x_pos + 0.2, test_accs,  0.4,
                label="Test",  color="tomato",    alpha=0.8)
        ax2.set_xticks(x_pos)
        ax2.set_xticklabels(
            [n.replace(" ", "\n") for n in names], fontsize=7
        )
        ax2.set_ylabel("Accuracy")
        ax2.set_title("Train vs Test Accuracy")
        ax2.legend()
        ax2.set_ylim(0.5, 1.05)

        # Plot 3: Training Time
        ax3 = fig.add_subplot(2, 3, 3)
        times = [self.results[n]["time"] for n in names]
        ax3.barh(names, times, color="green", alpha=0.7)
        ax3.set_xlabel("Training Time (seconds)")
        ax3.set_title("Training Speed Comparison")

        # Plot 4: Confusion Matrix (best model)
        ax4 = fig.add_subplot(2, 3, 4)
        cm  = confusion_matrix(
            self.test.target,
            self.results[self.best_model_name]["y_pred"]
        )
        im  = ax4.imshow(cm, cmap="Blues")
        ax4.set_xticks(range(len(self.cat_names)))
        ax4.set_yticks(range(len(self.cat_names)))
        ax4.set_xticklabels(self.cat_names, rotation=45, ha="right",
                             fontsize=7)
        ax4.set_yticklabels(self.cat_names, fontsize=7)
        ax4.set_title(f"Confusion Matrix\n({self.best_model_name})")
        plt.colorbar(im, ax=ax4)

        # Add counts to confusion matrix
        for i in range(len(self.cat_names)):
            for j in range(len(self.cat_names)):
                ax4.text(j, i, str(cm[i, j]),
                         ha="center", va="center", fontsize=7,
                         color="white" if cm[i, j] > cm.max() * 0.5
                         else "black")

        # Plot 5: Per-class F1 scores
        ax5 = fig.add_subplot(2, 3, 5)
        from sklearn.metrics import f1_score
        f1_scores = f1_score(
            self.test.target,
            self.results[self.best_model_name]["y_pred"],
            average=None
        )
        colors_f1 = ["tomato" if f1 < 0.85 else "steelblue"
                     for f1 in f1_scores]
        ax5.barh(self.cat_names, f1_scores, color=colors_f1)
        ax5.axvline(x=0.85, color="red", linestyle="--",
                    label="0.85 threshold")
        ax5.set_xlabel("F1 Score")
        ax5.set_title("Per-Class F1 Score")
        ax5.legend(fontsize=8)
        ax5.set_xlim(0, 1)

        # Plot 6: AUC-ROC scores
        ax6 = fig.add_subplot(2, 3, 6)
        auc_scores = [self.results[n]["auc"] for n in names]
        ax6.barh(names, auc_scores, color="purple", alpha=0.7)
        ax6.set_xlabel("Macro AUC-ROC")
        ax6.set_title("AUC-ROC Comparison")
        ax6.set_xlim(0.9, 1.0)

        plt.tight_layout()
        plt.savefig("classical_nlp_dashboard.png",
                    dpi=150, bbox_inches="tight")
        plt.show()
        print("\nDashboard saved to classical_nlp_dashboard.png")
        return self

    def run(self):
        """Execute complete pipeline."""
        return (self
                .load_data()
                .build_pipelines()
                .train_all()
                .detailed_report()
                .analyze_errors()
                .plot_dashboard())


if __name__ == "__main__":
    system = ClassicalNLPSystem()
    system.run()
```

### When Classical NLP Beats Deep Learning

```py
"""
Classical NLP wins in these scenarios — know them for interviews:

SCENARIO 1: SMALL LABELED DATASETS
  Deep learning needs thousands of labeled examples.
  Naive Bayes + TF-IDF can work with as few as 50-100 examples.
  Rule of thumb: < 1000 labeled examples → try classical first.

SCENARIO 2: INFERENCE LATENCY REQUIREMENTS
  BERT inference: 50-200ms per document (CPU)
  Linear SVM:     0.1-1ms per document (CPU)
  For real-time spam filters, content moderation at scale,
  search ranking — classical is often the only viable choice.

SCENARIO 3: INTERPRETABILITY REQUIREMENTS
  Legal, medical, financial domains often require explanation.
  "This email was classified as spam because of 'FREE MONEY',
   'CLICK HERE', 'LIMITED OFFER'" — classical gives this easily.
  BERT gives no such explanation without complex post-hoc methods.

SCENARIO 4: DOMAIN-SPECIFIC NARROW TASKS
  "Is this GitHub issue about a crash?" → LR + TF-IDF works great
  "Is this medical code in category X?" → NB + custom features works
  When vocabulary is limited and domain is narrow, classical wins.

SCENARIO 5: RESOURCE CONSTRAINTS
  Embedded systems, mobile apps, edge deployment.
  Classical models: kilobytes. BERT: hundreds of megabytes.

SCENARIO 6: TRAINING SPEED FOR RAPID ITERATION
  TF-IDF + LR trains in seconds.
  Fine-tuning BERT takes hours.
  For rapid prototyping and A/B testing, classical is invaluable.

BENCHMARK: Classical vs BERT on varying dataset sizes
"""

import numpy as np
import matplotlib.pyplot as plt
from sklearn.datasets import fetch_20newsgroups
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score
import time

categories = ["sci.space", "rec.sport.hockey",
               "talk.politics.guns", "comp.graphics"]

train_all = fetch_20newsgroups(
    subset="train", categories=categories,
    remove=("headers", "footers", "quotes")
)
test_data = fetch_20newsgroups(
    subset="test", categories=categories,
    remove=("headers", "footers", "quotes")
)

classical_pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(max_features=30000,
                               ngram_range=(1, 2),
                               sublinear_tf=True,
                               stop_words="english")),
    ("clf",   LogisticRegression(C=1.0, max_iter=1000,
                                  solver="saga", n_jobs=-1))
])

print("="*60)
print("  CLASSICAL NLP: PERFORMANCE vs TRAINING SIZE")
print("="*60)
print(f"\n{'N Train':>8} {'Accuracy':>10} {'Train Time':>12}")
print("-" * 35)

sizes    = [50, 100, 200, 500, 1000, 2000, len(train_all.data)]
accs     = []
times    = []

for n in sizes:
    # Sample n training examples (balanced)
    texts, labels = [], []
    for cat in range(len(categories)):
        cat_idx  = [i for i, y in enumerate(train_all.target) if y == cat]
        n_per_cat = min(n // len(categories), len(cat_idx))
        sampled  = np.random.choice(cat_idx, n_per_cat, replace=False)
        texts.extend([train_all.data[i] for i in sampled])
        labels.extend([train_all.target[i] for i in sampled])

    t0 = time.time()
    classical_pipeline.fit(texts, labels)
    elapsed = time.time() - t0

    acc = classical_pipeline.score(test_data.data, test_data.target)
    accs.append(acc)
    times.append(elapsed)

    print(f"{len(texts):>8,} {acc:>10.4f} {elapsed:>12.3f}s")

print(f"\nKey finding: Even with {sizes[0]} training examples,")
print(f"classical NLP achieves {accs[0]:.1%} accuracy!")
print(f"With full data ({sizes[-1]}): {accs[-1]:.1%}")
```

### Common Mistakes

Not using sublinear TF scaling. Raw TF values over-weight words that appear many times in one document. Always use sublinear_tf=True in TfidfVectorizer — this applies log(1 + tf) which better represents term importance.

Forgetting L2 normalization on TF-IDF vectors. Without normalization, longer documents have higher raw scores than shorter ones simply because they contain more words. TF-IDF vectors should always be L2 normalized (default in scikit-learn).

Using unigrams only for sentiment analysis. Negations like "not good" require bigrams. Always try ngram_range=(1, 2) for sentiment tasks.

Applying CRF without the BIO constraint. Predicting I-PERSON without a preceding B-PERSON is a violation. CRF with all_possible_transitions=True learns to penalize these — ensure this is enabled.

Evaluating NER at token level instead of entity span level. Token-level accuracy for NER is misleading. "New York City" tagged as B-LOC I-LOC O is partially correct at token level but completely wrong as an entity. Always use span-level F1 for NER evaluation.

Not accounting for class imbalance in text classification. Real-world text datasets are often highly imbalanced. Use class_weight="balanced" in LogisticRegression and LinearSVC, and report macro F1 rather than accuracy.

### Interview Questions

### Beginner Level

What is TF-IDF and why is it better than simple word counts?

TF-IDF stands for Term Frequency — Inverse Document Frequency. TF measures how often a word appears in a specific document, while IDF measures how rare a word is across the entire corpus. Their product gives high scores to words that are frequent in a document but rare across the corpus — exactly the words that are most informative and discriminative for that document's topic. Simple word counts fail because common words like "the", "is", "and" appear frequently everywhere and dominate the feature space without carrying meaningful information. TF-IDF automatically downweights these common words and upweights distinctive vocabulary.

What is the BIO tagging scheme and why is it used for NER?

BIO stands for Beginning-Inside-Outside. B-TYPE marks the first token of an entity of a given type, I-TYPE marks continuation tokens, and O marks tokens outside any entity. It is necessary because NER involves identifying multi-word spans — "New York City" is a single location entity spanning three tokens. Without BIO, a model predicting LOCATION for each token cannot distinguish between one entity "New York City" and three separate location entities. The B tag signals the start of a new entity even when it immediately follows another entity of the same type.

Why does Logistic Regression work well for text classification despite the high dimensionality?

Text data in TF-IDF space, despite having 10,000-100,000 features, is effectively linearly separable in most practical tasks. Documents about "space" use fundamentally different vocabulary than documents about "hockey" — the linear decision boundary captures this perfectly. The L1 and L2 regularization in Logistic Regression handles the high dimensionality by penalizing large coefficients, preventing overfitting. L1 additionally performs automatic feature selection by driving many coefficients to exactly zero, leaving only the most discriminative words with non-zero weights.

### Intermediate Level

What is a Conditional Random Field and how does it differ from classifying each token independently?

A CRF models the conditional distribution P(y|x) over the entire label sequence y given the entire input sequence x. It learns not just which features indicate each label, but also which label transitions are likely or unlikely — for example, that I-PERSON almost always follows B-PERSON or I-PERSON, and almost never follows O. An independent classifier predicts each token's label using only features at that position, completely ignoring what label was predicted for adjacent tokens. CRF incorporates these label dependencies through transition features, dramatically improving performance on sequence labeling by enforcing global consistency — for example, preventing the invalid pattern O → I-PERSON.

What is the difference between stemming and lemmatization? When would you choose each?

Stemming uses heuristic rules to strip suffixes, producing a "stem" that may not be a real word — "running", "runs", "runner" all become "run" but "studies" becomes "studi". It is fast and simple but imprecise. Lemmatization uses morphological analysis and a dictionary to produce the canonical base form — "running" → "run", "studies" → "study", "better" → "good". Lemmatization is slower but more accurate. For most production text classification tasks, stemming is sufficient and faster. Lemmatization is preferred when the exact base form matters — machine translation, question answering, or when vocabulary quality is critical. For many tasks neither is necessary when using subword tokenization.

How do you handle out-of-vocabulary words in classical NLP models?

Classical TF-IDF models simply ignore OOV words — if a word was not seen during training, it is not in the vocabulary and contributes nothing to the feature vector. This is a fundamental limitation. Mitigations include: using character n-grams instead of word n-grams (character sequences generalize better to unseen words), using subword tokenization (BPE, WordPiece), hashing trick vectorization where every word maps to a hash bucket (no OOV by definition), minimum document frequency filtering to exclude rare words from training vocabulary (reducing vocabulary while making it more reliable), or using pre-trained word embeddings where even OOV words can be handled by similarity to known words.

### Advanced Level

Derive the CRF objective function and explain how the Viterbi algorithm enables efficient inference.

The CRF models P(y|x) = (1/Z(x)) exp(Σₜ Σₖ λₖfₖ(yₜ₋₁, yₜ, x, t)), where Z(x) = Σᵧ exp(Σₜ Σₖ λₖfₖ(yₜ₋₁, yₜ, x, t)) is the partition function. Training maximizes the log-likelihood log P(y|x) = Σₜ Σₖ λₖfₖ − log Z(x). Computing Z(x) naively requires summing over all possible label sequences, which is exponential in sequence length (|Y|^T). The forward-backward algorithm computes this in O(T|Y|²) time using dynamic programming. At inference, finding the most probable sequence argmax P(y|x) also requires searching exponential space. The Viterbi algorithm solves this efficiently in O(T|Y|²) by maintaining the maximum-score path to each (position, label) pair using the recurrence: δₜ(y) = maxᵧ' [δₜ₋₁(y') + transition(y',y) + emission(y,t)].

Explain the connection between classical NLP feature engineering and the learned representations in Transformer models.

Classical NLP required experts to manually design features: TF-IDF captures word importance, bigrams capture local context, suffix features capture morphology (capitalization → proper noun), position features capture sentence structure. These were domain-expert approximations to the relevant statistical regularities in language. Transformer models learn equivalent representations automatically from data. The attention mechanism learns which context words matter (analogous to TF-IDF weighting). Position encodings capture positional context (analogous to position features). Subword tokenization handles morphology automatically (analogous to suffix features). The key difference is that classical features are sparse, interpretable, and manually specified while transformer representations are dense, distributed, and data-driven. Understanding classical features is therefore essential for understanding what transformers learn to represent — and for diagnosing when they fail to learn specific patterns that classical methods capture easily.

### Practical Exercises

Exercise 1: Build a complete text classification pipeline on the SMS Spam Collection dataset. Compare Naive Bayes, Logistic Regression, and Linear SVM with three vectorization strategies: unigrams, bigrams, and character n-grams. Report accuracy, precision, recall, and F1 for each combination. Which combination gives the best spam detection recall?

Exercise 2: Implement TF-IDF from scratch without using scikit-learn. Verify your implementation matches scikit-learn's output on the same corpus within numerical tolerance. Include proper L2 normalization and sublinear TF scaling.

Exercise 3: Build a classical NLP baseline for multi-label classification. Given a dataset where each document can belong to multiple categories simultaneously, adapt the TF-IDF + LR pipeline using OneVsRestClassifier. Evaluate with Hamming loss and micro/macro F1.

Exercise 4: Demonstrate the effect of preprocessing choices on model performance. On the 20 Newsgroups dataset, systematically ablate: stop word removal, stemming, sublinear TF, and n-gram range. Report test accuracy with each component added or removed. Which preprocessing step matters most?

Exercise 5: Implement a rule-based NER system using regular expressions and gazetteers (dictionaries of known entities). Compare its performance against a CRF model on the same test set. Where does the rule-based system fail? Where does it outperform CRF?

### Mini Project: Production Classical NLP System

```py
# classical_nlp_production.py
# Complete production classical NLP system with:
# - Preprocessing pipeline
# - Multiple model support
# - Hyperparameter optimization
# - Comprehensive evaluation
# - Real-time inference API
# - Error analysis

import re
import time
import numpy as np
import matplotlib.pyplot as plt
from collections import Counter, defaultdict

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.svm import LinearSVC
from sklearn.naive_bayes import ComplementNB
from sklearn.calibration import CalibratedClassifierCV
from sklearn.pipeline import Pipeline
from sklearn.model_selection import (GridSearchCV, cross_val_score,
                                      StratifiedKFold, train_test_split)
from sklearn.metrics import (classification_report,
                              confusion_matrix,
                              roc_auc_score,
                              accuracy_score,
                              f1_score)
from sklearn.datasets import fetch_20newsgroups
import warnings
warnings.filterwarnings("ignore")


class TextCleaner:
    """Production-grade text cleaning."""

    URL_PATTERN   = re.compile(r"https?://\S+|www\.\S+")
    EMAIL_PATTERN = re.compile(r"\S+@\S+\.\S+")
    NUM_PATTERN   = re.compile(r"\b\d+\b")
    WS_PATTERN    = re.compile(r"\s+")

    def clean(self, text):
        text = self.URL_PATTERN.sub(" URL ", text)
        text = self.EMAIL_PATTERN.sub(" EMAIL ", text)
        text = self.NUM_PATTERN.sub(" NUM ", text)
        text = self.WS_PATTERN.sub(" ", text)
        return text.strip()

    def clean_batch(self, texts):
        return [self.clean(t) for t in texts]


class ModelCard:
    """Tracks model metadata and performance."""

    def __init__(self, name, pipeline, description):
        self.name        = name
        self.pipeline    = pipeline
        self.description = description
        self.metrics     = {}
        self.training_time = None
        self.best_params   = None

    def __repr__(self):
        acc = self.metrics.get("test_accuracy", "N/A")
        return f"ModelCard(name={self.name}, test_acc={acc})"


class ProductionNLPSystem:
    """
    Production classical NLP classification system.

    Features:
    - Automatic text cleaning
    - Multiple model comparison
    - Bayesian-style hyperparameter search
    - Confidence calibration
    - Detailed error analysis
    - Real-time inference
    - Model persistence
    """

    def __init__(self, task_name="news_classification",
                 n_classes=None):
        self.task_name    = task_name
        self.n_classes    = n_classes
        self.cleaner      = TextCleaner()
        self.model_cards  = {}
        self.best_model   = None
        self.label_names  = None

    def load_newsgroups(self, n_categories=6):
        """Load 20 Newsgroups as demonstration dataset."""
        all_cats = [
            "sci.space", "sci.med", "rec.sport.hockey",
            "comp.graphics", "talk.politics.guns",
            "soc.religion.christian", "rec.autos",
            "sci.electronics"
        ]
        categories       = all_cats[:n_categories]
        self.label_names = [c.split(".")[-1] for c in categories]

        print(f"Loading 20 Newsgroups ({n_categories} categories)...")
        train = fetch_20newsgroups(
            subset="train", categories=categories,
            remove=("headers", "footers", "quotes")
        )
        test  = fetch_20newsgroups(
            subset="test", categories=categories,
            remove=("headers", "footers", "quotes")
        )

        # Clean texts
        self.X_train = self.cleaner.clean_batch(train.data)
        self.X_test  = self.cleaner.clean_batch(test.data)
        self.y_train = train.target
        self.y_test  = test.target
        self.n_classes = n_categories

        print(f"  Train: {len(self.X_train):,} | "
              f"Test: {len(self.X_test):,}")
        return self

    def _make_tfidf(self, max_features=50000,
                    ngram_range=(1, 2), sublinear=True):
        return TfidfVectorizer(
            max_features=max_features,
            ngram_range=ngram_range,
            min_df=2,
            sublinear_tf=sublinear,
            strip_accents="unicode",
            stop_words="english"
        )

    def register_models(self):
        """Register all model variants to compare."""

        configs = [
            ModelCard(
                "Complement NB",
                Pipeline([
                    ("tfidf", self._make_tfidf(30000, (1,1))),
                    ("clf",   ComplementNB(alpha=0.1))
                ]),
                "Fast baseline, excellent for imbalanced text data"
            ),
            ModelCard(
                "Logistic Reg",
                Pipeline([
                    ("tfidf", self._make_tfidf(50000, (1,2))),
                    ("clf",   LogisticRegression(
                        C=1.0, solver="saga",
                        max_iter=1000, n_jobs=-1
                    ))
                ]),
                "Probabilistic, interpretable coefficients, L2 reg"
            ),
            ModelCard(
                "LR + L1 Sparse",
                Pipeline([
                    ("tfidf", self._make_tfidf(50000, (1,2))),
                    ("clf",   LogisticRegression(
                        C=0.3, solver="saga", penalty="l1",
                        max_iter=1000, n_jobs=-1
                    ))
                ]),
                "Automatic feature selection via L1 sparsity"
            ),
            ModelCard(
                "Linear SVM",
                Pipeline([
                    ("tfidf", self._make_tfidf(50000, (1,2))),
                    ("clf",   CalibratedClassifierCV(
                        LinearSVC(C=1.0, max_iter=3000),
                        cv=3, method="sigmoid"
                    ))
                ]),
                "Maximum margin classifier, best for text"
            ),
            ModelCard(
                "SVM Trigrams",
                Pipeline([
                    ("tfidf", self._make_tfidf(70000, (1,3))),
                    ("clf",   CalibratedClassifierCV(
                        LinearSVC(C=0.5, max_iter=3000),
                        cv=3, method="sigmoid"
                    ))
                ]),
                "SVM with richer trigram features"
            ),
        ]

        for card in configs:
            self.model_cards[card.name] = card

        print(f"Registered {len(configs)} models")
        return self

    def train_all(self):
        """Train and evaluate all registered models."""
        print(f"\n{'='*65}")
        print(f"  TRAINING {len(self.model_cards)} MODELS")
        print(f"{'='*65}")

        cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

        header = (f"{'Model':<18} {'CV Acc':>8} {'Test Acc':>9} "
                  f"{'Macro F1':>9} {'AUC':>7} {'Time':>7}")
        print(f"\n{header}")
        print("-" * 65)

        for name, card in self.model_cards.items():
            # Cross-validation
            cv_scores = cross_val_score(
                card.pipeline, self.X_train, self.y_train,
                cv=cv, scoring="accuracy", n_jobs=-1
            )

            # Full training
            t0 = time.time()
            card.pipeline.fit(self.X_train, self.y_train)
            card.training_time = time.time() - t0

            # Test metrics
            y_pred = card.pipeline.predict(self.X_test)
            y_prob = card.pipeline.predict_proba(self.X_test)

            card.metrics = {
                "cv_accuracy":   cv_scores.mean(),
                "cv_std":        cv_scores.std(),
                "test_accuracy": accuracy_score(self.y_test, y_pred),
                "macro_f1":      f1_score(self.y_test, y_pred,
                                           average="macro"),
                "auc_roc":       roc_auc_score(
                    self.y_test, y_prob,
                    multi_class="ovr", average="macro"
                ),
                "y_pred": y_pred,
                "y_prob": y_prob
            }

            m = card.metrics
            print(f"{name:<18} {m['cv_accuracy']:>8.4f} "
                  f"{m['test_accuracy']:>9.4f} "
                  f"{m['macro_f1']:>9.4f} "
                  f"{m['auc_roc']:>7.4f} "
                  f"{card.training_time:>6.1f}s")

        # Select best model
        best_name   = max(
            self.model_cards,
            key=lambda k: self.model_cards[k].metrics["test_accuracy"]
        )
        self.best_model = self.model_cards[best_name]
        print(f"\nBest: {best_name} "
              f"(acc={self.best_model.metrics['test_accuracy']:.4f})")
        return self

    def error_analysis(self, top_n_errors=3):
        """Deep dive into model errors."""
        card   = self.best_model
        y_pred = card.metrics["y_pred"]
        y_prob = card.metrics["y_prob"]

        print(f"\n{'='*65}")
        print(f"  ERROR ANALYSIS — {card.name}")
        print(f"{'='*65}")

        # Confusion analysis
        cm = confusion_matrix(self.y_test, y_pred)
        print(f"\nConfusion hotspots (most confused pairs):")

        confused_pairs = []
        for i in range(self.n_classes):
            for j in range(self.n_classes):
                if i != j and cm[i, j] > 0:
                    confused_pairs.append((i, j, cm[i, j]))

        confused_pairs.sort(key=lambda x: x[2], reverse=True)
        for true_i, pred_j, count in confused_pairs[:5]:
            print(f"  True '{self.label_names[true_i]}' "
                  f"→ Predicted '{self.label_names[pred_j]}': "
                  f"{count} errors")

        # High-confidence errors (most concerning)
        wrong_idx       = np.where(y_pred != self.y_test)[0]
        conf_of_wrong   = y_prob[wrong_idx].max(axis=1)
        high_conf_wrong = wrong_idx[np.argsort(conf_of_wrong)[::-1]]

        print(f"\nHigh-confidence misclassifications "
              f"(total wrong: {len(wrong_idx)}):")
        for idx in high_conf_wrong[:top_n_errors]:
            text      = self.X_test[idx][:150].replace("\n", " ")
            true_lbl  = self.label_names[self.y_test[idx]]
            pred_lbl  = self.label_names[y_pred[idx]]
            conf      = y_prob[idx].max()
            print(f"\n  True: {true_lbl:<12} "
                  f"Pred: {pred_lbl:<12} "
                  f"Conf: {conf:.3f}")
            print(f"  '{text[:100]}...'")

        return self

    def predict_single(self, text, verbose=True):
        """
        Real-time inference on a single text.
        Returns prediction with confidence scores.
        """
        card        = self.best_model
        cleaned     = self.cleaner.clean(text)
        pred_label  = card.pipeline.predict([cleaned])[0]
        probs       = card.pipeline.predict_proba([cleaned])[0]

        result = {
            "text":        text[:100],
            "prediction":  self.label_names[pred_label],
            "confidence":  float(probs[pred_label]),
            "all_scores":  {
                self.label_names[i]: float(probs[i])
                for i in range(len(self.label_names))
            }
        }

        if verbose:
            print(f"\nInput: '{text[:80]}...'")
            print(f"Prediction: {result['prediction']} "
                  f"(confidence: {result['confidence']:.4f})")
            print("All scores:")
            for label, score in sorted(
                result["all_scores"].items(),
                key=lambda x: x[1], reverse=True
            ):
                bar = "█" * int(score * 25)
                print(f"  {label:<15} {score:.4f}  {bar}")

        return result

    def plot_summary(self):
        """Summary visualization."""
        fig, axes = plt.subplots(1, 3, figsize=(16, 5))
        fig.suptitle(
            f"Classical NLP System — {self.task_name}", fontsize=13
        )

        names     = list(self.model_cards.keys())
        test_accs = [self.model_cards[n].metrics["test_accuracy"]
                     for n in names]
        macro_f1s = [self.model_cards[n].metrics["macro_f1"]
                     for n in names]
        times     = [self.model_cards[n].training_time for n in names]

        # Test accuracy
        colors = ["tomato" if n == self.best_model.name
                  else "steelblue" for n in names]
        axes[0].barh(names, test_accs, color=colors)
        axes[0].set_xlabel("Test Accuracy")
        axes[0].set_title("Test Accuracy")
        axes[0].set_xlim(min(test_accs) - 0.05, 1.0)

        # Macro F1
        axes[1].barh(names, macro_f1s, color="green", alpha=0.7)
        axes[1].set_xlabel("Macro F1")
        axes[1].set_title("Macro F1 Score")
        axes[1].set_xlim(min(macro_f1s) - 0.05, 1.0)

        # Training time
        axes[2].barh(names, times, color="orange", alpha=0.7)
        axes[2].set_xlabel("Training Time (s)")
        axes[2].set_title("Training Speed")

        plt.tight_layout()
        plt.savefig("classical_nlp_summary.png", dpi=150,
                    bbox_inches="tight")
        plt.show()
        print("Summary saved to classical_nlp_summary.png")
        return self

    def run(self):
        """Execute complete production pipeline."""
        return (self
                .load_newsgroups(n_categories=6)
                .register_models()
                .train_all()
                .error_analysis()
                .plot_summary())


def main():
    system = ProductionNLPSystem(task_name="20Newsgroups")
    system.run()

    # Inference demo
    print(f"\n{'='*60}")
    print(f"  REAL-TIME INFERENCE DEMO")
    print(f"{'='*60}")

    test_texts = [
        "NASA launched a new spacecraft to explore the outer planets",
        "The hockey team scored three goals in the final period",
        "New gun control legislation proposed in Congress today",
        "OpenGL rendering pipeline optimization for 3D graphics",
        "Clinical trials show promising results for cancer treatment",
        "Religious leaders gathered to discuss interfaith dialogue"
    ]

    for text in test_texts:
        system.predict_single(text, verbose=True)
        print()


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Classical NLP converts variable-length text into fixed-length numerical vectors through a pipeline of preprocessing, tokenization, and feature extraction

- Bag-of-Words loses word order entirely but provides a simple effective baseline; TF-IDF improves it by downweighting common uninformative words using IDF scores

- N-grams capture local word order — critical for negation ("not good"), named entities ("New York"), and domain phrases

- Naive Bayes is the fastest text classifier — trains in milliseconds, scales to millions of documents, and remains competitive on small datasets where deep learning overfits

- Logistic Regression with TF-IDF is the go-to baseline for text classification — interpretable coefficients, good calibration, strong performance with L1/L2 regularization

- Linear SVM historically achieves state-of-the-art performance on text classification — the maximum margin principle is well-suited to high-dimensional sparse feature spaces

- CRF models the joint probability over label sequences — capturing transitions between consecutive labels — making it far superior to independent token classifiers for NER and POS tagging

- The BIO tagging scheme represents multi-word entities as sequences of Begin-Inside-Outside tags — span-level F1 is the correct evaluation metric for NER, not token-level accuracy

- Classical NLP wins in production when labeled data is scarce, inference latency is critical, interpretability is required, or resources are constrained

- All modern NLP representations — attention weights, contextual embeddings, positional encodings — can be understood as learned generalizations of the manual features classical NLP required engineers to design

### Cheat Sheet

```py
# TF-IDF Pipeline (production standard)
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression

pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(
        max_features=50000,
        ngram_range=(1, 2),        # Unigrams + bigrams
        min_df=2,                  # Min document frequency
        sublinear_tf=True,         # log(1 + tf)
        strip_accents="unicode",
        stop_words="english"
    )),
    ("clf", LogisticRegression(
        C=1.0,                     # Regularization (smaller = more reg)
        solver="saga",             # Best for large sparse data
        max_iter=1000,
        n_jobs=-1
    ))
])

# Model comparison
from sklearn.naive_bayes import ComplementNB
from sklearn.svm import LinearSVC
from sklearn.calibration import CalibratedClassifierCV

models = {
    "NB":  ComplementNB(alpha=0.1),
    "LR":  LogisticRegression(C=1.0, solver="saga"),
    "SVM": CalibratedClassifierCV(LinearSVC(C=1.0))
}

# CRF (sklearn-crfsuite)
import sklearn_crfsuite
crf = sklearn_crfsuite.CRF(
    algorithm="lbfgs", c1=0.1, c2=0.1,
    max_iterations=100, all_possible_transitions=True
)
crf.fit(X_train_features, y_train_bio_tags)
y_pred = crf.predict(X_test_features)

# BIO → entities
def bio_to_entities(tokens, tags):
    # returns (text, type, start, end) tuples

# Evaluation
from sklearn.metrics import classification_report
# For NER: use sklearn_crfsuite.metrics.flat_classification_report
# Exclude "O" from evaluation labels

# Key hyperparameters
# TF-IDF: max_features, ngram_range, sublinear_tf, min_df
# LR:     C (smaller = more regularization), penalty (l1/l2)
# SVM:    C, kernel (always "linear" for text)
# CRF:    c1 (L1), c2 (L2), max_iterations
```

### Revision Notes

- Classical NLP pipeline: clean → tokenize → normalize → vectorize → classify

- BoW: count matrix, loses order; TF-IDF: tf × idf, downweights common words

- N-grams: capture local context; (1,2) is usually optimal for classification

- NB: P(c|x) ∝ P(c) × Π P(xⱼ|c); fast, small data, Laplace smoothing essential

- LR for text: linear decision boundary sufficient; L1 for sparsity, L2 for stability

- SVM for text: maximum margin; LinearSVC for large datasets; calibrate for probabilities

- CRF: joint P(y|x) over label sequence; learns label transition weights; Viterbi for inference

- BIO: B=begin entity, I=continue entity, O=outside; evaluate at span level not token level

- Classical wins: small data, low latency, interpretability, resource constraints

- Feature engineering intuition directly maps to what transformers learn automatically

### Further Reading

- Manning et al. — Introduction to Information Retrieval: https://nlp.stanford.edu/IR-book/

- Jurafsky & Martin — Speech and Language Processing (Chapter 4-8): https://web.stanford.edu/~jurafsky/slp3/

- sklearn-crfsuite Documentation: https://sklearn-crfsuite.readthedocs.io

- Lafferty et al. (2001) — Original CRF Paper: https://repository.cmu.edu/cgi/viewcontent.cgi?article=1185&context=compsci

- Rennie et al. — Complement Naive Bayes: https://people.csail.mit.edu/jrennie/papers/icml03-nb.pdf

### Assignment

Build a Complete Classical NLP Benchmark System that:

- Implements the full preprocessing pipeline with configurable stages and benchmarks the effect of each stage on downstream accuracy

- Trains Naive Bayes, Logistic Regression, SVM, and an ensemble of all three on the 20 Newsgroups dataset with all 20 categories

- Performs automated hyperparameter optimization for each model using GridSearchCV and reports the optimal configuration

- Implements a complete BIO NER system using CRF with the feature extractor from this chapter — train on CoNLL-2003 (or synthetic data) and evaluate with span-level F1

- Builds a learning curve analysis: plots accuracy vs training set size for all models from 50 to 10,000 examples — identify the crossover point where more complex models start beating simpler ones

- Implements a feature importance dashboard: for Logistic Regression, shows the top 20 most positive and negative features per class as a horizontal bar chart

- Packages the best model as a REST API using FastAPI with endpoints for single prediction and batch prediction, including confidence scores and top-3 predictions

CHECKPOINT: Current Position: Part 10 → Chapter 68 Complete Next: Part 10 → Chapter 69: Transformers for NLP

Type "Continue" to proceed to Chapter 69.

================================================

