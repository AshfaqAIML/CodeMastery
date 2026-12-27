---
lesson_id: AIML-ENGINEER-CH04-L05
title: "Naive Bayes"
chapter_id: AIML-ENGINEER-CH04
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 38
order: 5
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-41-naive-bayes"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Naive Bayes

### Learning Objectives

By the end of this chapter you will be able to:

- Understand Bayes Theorem deeply and apply it to classification

- Grasp the Naive independence assumption and why it works despite being wrong

- Implement Gaussian, Multinomial, and Bernoulli Naive Bayes from scratch

- Understand Laplace smoothing and why it is essential

- Apply Naive Bayes professionally for text classification and spam detection

- Know when Naive Bayes outperforms far more complex models

- Answer Naive Bayes interview questions confidently at all levels

### Introduction

Naive Bayes is one of the oldest, simplest, and most misunderstood algorithms in machine learning. Engineers who dismiss it as "too simple" miss the point entirely.

Naive Bayes classifies a new email as spam or not spam faster than any neural network. It was the backbone of Gmail's spam filter for years. It works remarkably well on text classification with tiny amounts of data. It trains in milliseconds and scales to millions of documents. And when someone asks you in an interview why the "naive" assumption works in practice despite being mathematically wrong, you need a deep answer — not just "it assumes feature independence."

This chapter covers Naive Bayes from its probabilistic foundations through three implementations and real-world NLP applications. By the end you will understand not just how it works, but why it works, when it fails, and why it still matters in 2026.

### Bayes Theorem — The Foundation

### The Formula

P(A|B) = P(B|A) · P(A) / P(B)

In classification terms:

P(class | features) = P(features | class) · P(class) / P(features)

Named components:
  P(class | features)  → Posterior:  what we want to know
  P(features | class)  → Likelihood: how probable are these features given this class
  P(class)             → Prior:      how common is this class overall
  P(features)          → Evidence:   overall probability of seeing these features

### Intuition with a Medical Example

```py
# Bayes Theorem: Medical Diagnosis Example
# Disease prevalence: 1% of population
# Test accuracy: 95% (sensitivity and specificity)
# Question: If test is positive, what is actual probability of disease?

def bayes_medical(prevalence, sensitivity, specificity):
    """
    Compute posterior probability of disease given positive test.

    P(Disease | Positive) = P(Positive | Disease) · P(Disease)
                            ─────────────────────────────────────
                                     P(Positive)

    P(Positive) = P(Pos|Disease)·P(Disease) + P(Pos|No Disease)·P(No Disease)
    """
    # Prior
    p_disease    = prevalence
    p_no_disease = 1 - prevalence

    # Likelihoods
    p_pos_given_disease    = sensitivity          # True positive rate
    p_pos_given_no_disease = 1 - specificity      # False positive rate

    # Evidence (total probability of positive test)
    p_positive = (p_pos_given_disease    * p_disease
                + p_pos_given_no_disease * p_no_disease)

    # Posterior
    p_disease_given_pos = (p_pos_given_disease * p_disease) / p_positive

    return p_disease_given_pos

# The famous base rate neglect example
result = bayes_medical(
    prevalence=0.01,    # 1% have the disease
    sensitivity=0.95,   # 95% true positive rate
    specificity=0.95    # 95% true negative rate
)

print("="*55)
print("  BAYES THEOREM: MEDICAL DIAGNOSIS")
print("="*55)
print(f"\nDisease prevalence:  1%")
print(f"Test sensitivity:    95%")
print(f"Test specificity:    95%")
print(f"\nP(Disease | Positive Test) = {result:.4f} = {result*100:.1f}%")
print(f"\nIntuition: Even with a 95% accurate test,")
print(f"a positive result only means {result*100:.1f}% chance of disease!")
print(f"Why? Because the disease is so rare (1%) that false positives")
print(f"from the healthy 99% outnumber true positives from the sick 1%.")

print("\n--- Sensitivity Analysis ---")
print(f"{'Prevalence':>12} {'P(Disease|Pos)':>16}")
print("-" * 30)
for prev in [0.001, 0.01, 0.05, 0.10, 0.30, 0.50]:
    r = bayes_medical(prev, 0.95, 0.95)
    print(f"{prev:>12.1%} {r:>16.4f}")
```

### Applying Bayes to Classification

```py
import numpy as np

# Toy Example: Email Spam Classification
# Features: contains "FREE", contains "MONEY", contains "MEETING"
# Classes:  SPAM (1), HAM (0)

# Training data counts:
total_spam = 100
total_ham  = 200

# Word counts in spam emails
spam_free    = 80   # "FREE" appears in 80 spam emails
spam_money   = 70   # "MONEY" appears in 70 spam emails
spam_meeting = 5    # "MEETING" appears in 5 spam emails

# Word counts in ham emails
ham_free    = 10
ham_money   = 20
ham_meeting = 150

# New email: contains "FREE" and "MONEY", does NOT contain "MEETING"
# What is P(spam | FREE, MONEY, ¬MEETING)?

def naive_bayes_manual(total_spam, total_ham,
                        spam_counts, ham_counts, features_present):
    """
    Manual Naive Bayes calculation.
    Demonstrates the full computation step by step.
    """
    total = total_spam + total_ham

    # Priors
    p_spam = total_spam / total
    p_ham  = total_ham  / total

    print(f"\nPriors:")
    print(f"  P(Spam) = {total_spam}/{total} = {p_spam:.4f}")
    print(f"  P(Ham)  = {total_ham}/{total}  = {p_ham:.4f}")

    # Likelihoods
    print(f"\nLikelihoods:")
    p_features_spam = 1.0
    p_features_ham  = 1.0

    for feature_name, is_present, s_count, h_count in zip(
        ["FREE", "MONEY", "MEETING"],
        features_present,
        spam_counts,
        ham_counts
    ):
        if is_present:
            p_feat_spam = s_count / total_spam
            p_feat_ham  = h_count / total_ham
            symbol = "✓"
        else:
            p_feat_spam = 1 - s_count / total_spam
            p_feat_ham  = 1 - h_count / total_ham
            symbol = "✗"

        p_features_spam *= p_feat_spam
        p_features_ham  *= p_feat_ham

        print(f"  P({feature_name}={symbol}|Spam) = {p_feat_spam:.4f}  |  "
              f"P({feature_name}={symbol}|Ham) = {p_feat_ham:.4f}")

    # Unnormalized posteriors (numerators)
    # We skip P(features) because it cancels when comparing classes
    unnorm_spam = p_features_spam * p_spam
    unnorm_ham  = p_features_ham  * p_ham
    total_unnorm = unnorm_spam + unnorm_ham

    # Normalized posteriors
    p_spam_given_features = unnorm_spam  / total_unnorm
    p_ham_given_features  = unnorm_ham   / total_unnorm

    print(f"\nUnnormalized Posteriors:")
    print(f"  Spam numerator: {unnorm_spam:.8f}")
    print(f"  Ham  numerator: {unnorm_ham:.8f}")

    print(f"\nPosterior Probabilities:")
    print(f"  P(Spam|email) = {p_spam_given_features:.4f}")
    print(f"  P(Ham |email) = {p_ham_given_features:.4f}")
    print(f"\nDecision: {'SPAM' if p_spam_given_features > 0.5 else 'HAM'}")

    return p_spam_given_features

print("="*55)
print("  NAIVE BAYES: SPAM DETECTION EXAMPLE")
print("="*55)

naive_bayes_manual(
    total_spam=100,
    total_ham=200,
    spam_counts=[80, 70, 5],
    ham_counts=[10, 20, 150],
    features_present=[True, True, False]   # FREE=yes, MONEY=yes, MEETING=no
)
```

### The Naive Independence Assumption

### What "Naive" Means

Standard Bayes classifier:
  P(y | x₁, x₂, ..., xₚ) ∝ P(x₁, x₂, ..., xₚ | y) · P(y)

Computing P(x₁, x₂, ..., xₚ | y) is intractable:
  It requires estimating the joint distribution of all p features
  given each class — exponential in p.

The Naive Assumption:
  Features are conditionally independent given the class:

  P(x₁, x₂, ..., xₚ | y) = P(x₁|y) · P(x₂|y) · ... · P(xₚ|y)
                           = Π P(xⱼ|y)

  This reduces estimation to p simple univariate distributions
  instead of one massive joint distribution.

### Why It Works Despite Being Wrong

```py
"""
The naive assumption is almost never true in practice.
"FREE" and "MONEY" are correlated in spam emails.
"meeting" and "agenda" are correlated in work emails.

Yet Naive Bayes often works remarkably well. Why?

Reason 1: DECISION CORRECTNESS vs PROBABILITY CALIBRATION
  Naive Bayes does not need perfect probabilities.
  It only needs the correct CLASS RANKING.
  Even with wrong probabilities, the highest posterior
  often corresponds to the correct class.

Reason 2: PARAMETER EFFICIENCY
  With p features and c classes:
  → Full joint model needs O(2^p * c) parameters
  → Naive Bayes needs only O(p * c) parameters
  → Less parameters = less overfitting with small data

Reason 3: BIAS-VARIANCE TRADEOFF
  The independence assumption is a strong bias.
  But it dramatically reduces variance.
  With small datasets, low-variance models often win.

Reason 4: FEATURE CORRELATIONS MAY CANCEL
  If correlated features give redundant information,
  Naive Bayes double-counts them — but this affects
  all classes equally, so the decision may still be correct.
"""

# Demonstration: NB works even with correlated features
import numpy as np
from sklearn.naive_bayes import GaussianNB
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score
from sklearn.datasets import make_classification

np.random.seed(42)

results = []

for corr in [0.0, 0.3, 0.5, 0.7, 0.9, 0.99]:
    # Generate data with controlled feature correlation
    X, y = make_classification(
        n_samples=500, n_features=10,
        n_informative=5, n_redundant=5,   # redundant = correlated features
        random_state=42
    )

    # Manually add correlation
    X[:, 1] = corr * X[:, 0] + np.sqrt(1 - corr**2) * X[:, 1]

    nb_scores  = cross_val_score(GaussianNB(), X, y, cv=5)
    lr_scores  = cross_val_score(LogisticRegression(max_iter=1000),
                                  X, y, cv=5)

    results.append({
        "correlation": corr,
        "nb_acc":      nb_scores.mean(),
        "lr_acc":      lr_scores.mean()
    })

print(f"\n{'Correlation':>12} {'Naive Bayes':>13} {'Logistic Reg':>14}")
print("-" * 42)
for r in results:
    winner = "NB" if r["nb_acc"] > r["lr_acc"] else "LR"
    print(f"{r['correlation']:>12.2f} {r['nb_acc']:>13.4f} "
          f"{r['lr_acc']:>14.4f}   [{winner} wins]")

print("\nNaive Bayes often remains competitive even with high correlation.")
```

### Three Types of Naive Bayes

### Type 1 — Gaussian Naive Bayes

Used when features are continuous and assumed to follow a Gaussian (Normal) distribution within each class.

```py
P(xⱼ | y=c) = (1 / √(2π·σ²ⱼc)) · exp(-(xⱼ - μⱼc)² / (2σ²ⱼc))

Parameters learned from data:
  μⱼc  = mean of feature j in class c
  σ²ⱼc = variance of feature j in class c
 import numpy as np

class GaussianNaiveBayesScratch:
    """
    Gaussian Naive Bayes from scratch.
    For continuous features — assumes Gaussian distribution per class.
    """

    def __init__(self, var_smoothing=1e-9):
        """
        var_smoothing: added to variances for numerical stability
                       prevents division by zero when variance = 0
        """
        self.var_smoothing = var_smoothing
        self.classes_      = None
        self.priors_       = {}   # P(y=c)
        self.means_        = {}   # μⱼc for each class c, feature j
        self.variances_    = {}   # σ²ⱼc for each class c, feature j

    def fit(self, X, y):
        """
        Learn parameters: priors, per-class means, per-class variances.
        """
        X = np.array(X, dtype=float)
        y = np.array(y)
        n_samples = X.shape[0]

        self.classes_ = np.unique(y)

        for c in self.classes_:
            # Select samples belonging to class c
            X_c = X[y == c]

            # Prior: fraction of training samples in class c
            self.priors_[c] = X_c.shape[0] / n_samples

            # Per-feature mean and variance within class c
            self.means_[c]     = X_c.mean(axis=0)
            self.variances_[c] = X_c.var(axis=0) + self.var_smoothing

        return self

    def _gaussian_log_likelihood(self, x, mean, var):
        """
        Log of Gaussian PDF.
        Using log avoids numerical underflow from multiplying many small probs.

        log P(xⱼ | c) = -0.5 · log(2π·σ²) - (xⱼ - μ)² / (2σ²)
        """
        log_coeff = -0.5 * np.log(2 * np.pi * var)
        log_exp   = -0.5 * ((x - mean) ** 2) / var
        return log_coeff + log_exp

    def _compute_log_posterior(self, x):
        """
        Compute log posterior for each class.
        Returns dict: {class: log_posterior}

        log P(c|x) ∝ log P(c) + Σⱼ log P(xⱼ|c)
        """
        log_posteriors = {}

        for c in self.classes_:
            # Log prior
            log_prior = np.log(self.priors_[c])

            # Sum of log likelihoods across all features
            log_likelihood = np.sum(
                self._gaussian_log_likelihood(
                    x, self.means_[c], self.variances_[c]
                )
            )

            log_posteriors[c] = log_prior + log_likelihood

        return log_posteriors

    def predict(self, X):
        """Predict class with highest log posterior."""
        X = np.array(X, dtype=float)
        predictions = []

        for x in X:
            log_posts = self._compute_log_posterior(x)
            predictions.append(max(log_posts, key=log_posts.get))

        return np.array(predictions)

    def predict_proba(self, X):
        """
        Return class probabilities.
        Convert log posteriors to proper probabilities using softmax.
        """
        X = np.array(X, dtype=float)
        probas = []

        for x in X:
            log_posts = self._compute_log_posterior(x)
            log_vals  = np.array([log_posts[c] for c in self.classes_])

            # Numerically stable softmax
            log_vals -= log_vals.max()          # Shift for stability
            exp_vals  = np.exp(log_vals)
            proba     = exp_vals / exp_vals.sum()
            probas.append(proba)

        return np.array(probas)

    def score(self, X, y):
        return np.mean(self.predict(X) == np.array(y))


# -------------------------------------------------------
# Demonstration: Iris Dataset
# -------------------------------------------------------
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.naive_bayes import GaussianNB as SklearnGNB
from sklearn.metrics import classification_report
import numpy as np

iris = load_iris()
X, y = iris.data, iris.target

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print("="*55)
print("  GAUSSIAN NAIVE BAYES — IRIS DATASET")
print("="*55)

# From scratch
gnb_scratch = GaussianNaiveBayesScratch()
gnb_scratch.fit(X_train, y_train)

print(f"\n[From Scratch]")
print(f"  Train Accuracy: {gnb_scratch.score(X_train, y_train):.4f}")
print(f"  Test  Accuracy: {gnb_scratch.score(X_test,  y_test):.4f}")

# Learned parameters
print(f"\n  Learned Parameters (means per class per feature):")
print(f"  {'Feature':<20} {'Setosa':>10} {'Versicolor':>12} {'Virginica':>10}")
print("  " + "-"*55)
for j, fname in enumerate(iris.feature_names):
    means = [gnb_scratch.means_[c][j] for c in gnb_scratch.classes_]
    print(f"  {fname:<20} {means[0]:>10.3f} {means[1]:>12.3f} {means[2]:>10.3f}")

# Sklearn comparison
gnb_sk = SklearnGNB()
gnb_sk.fit(X_train, y_train)

print(f"\n[Scikit-learn GaussianNB]")
print(f"  Test Accuracy: {gnb_sk.score(X_test, y_test):.4f}")
print(f"\n  Classification Report:")
print(classification_report(y_test, gnb_sk.predict(X_test),
                              target_names=iris.target_names))
```

### Type 2 — Multinomial Naive Bayes

Used for discrete count features — particularly word counts in text classification.

```py
P(xⱼ | y=c) = θⱼc^xⱼ

Where θⱼc = estimated probability of word j in class c
      xⱼ  = count of word j in the document

Log likelihood of a document given class c:
log P(x | c) = Σⱼ xⱼ · log(θⱼc)
 import numpy as np

class MultinomialNaiveBayesScratch:
    """
    Multinomial Naive Bayes from scratch.
    Designed for discrete count features — especially word counts.

    The workhorse for text classification, spam detection,
    and document categorization.
    """

    def __init__(self, alpha=1.0):
        """
        alpha: Laplace smoothing parameter
               alpha=1.0 → Laplace smoothing (add-one smoothing)
               alpha=0.0 → no smoothing (dangerous — zero probabilities)
               alpha→∞   → uniform distribution (ignores data)
        """
        self.alpha     = alpha
        self.classes_  = None
        self.priors_   = {}
        self.log_probs_ = {}   # log P(word j | class c)

    def fit(self, X, y):
        """
        Learn word probabilities per class with Laplace smoothing.

        θⱼc = (count(word j in class c) + alpha)
              / (total words in class c + alpha × vocabulary_size)
        """
        X = np.array(X, dtype=float)
        y = np.array(y)
        n_samples, n_features = X.shape

        self.classes_   = np.unique(y)
        self.n_features = n_features

        for c in self.classes_:
            X_c = X[y == c]

            # Prior: fraction of documents in class c
            self.priors_[c] = X_c.shape[0] / n_samples

            # Word count totals per feature in class c
            feature_counts = X_c.sum(axis=0)       # (n_features,)
            total_count    = feature_counts.sum()   # total words in class c

            # Laplace-smoothed log probabilities
            # log θⱼc = log((count_j + α) / (total + α × V))
            smoothed_probs = (feature_counts + self.alpha) / \
                             (total_count + self.alpha * n_features)
            self.log_probs_[c] = np.log(smoothed_probs)

        return self

    def _log_posterior(self, x):
        """Compute log posterior for each class."""
        log_posts = {}
        for c in self.classes_:
            # log P(c) + Σⱼ xⱼ · log P(wordⱼ | c)
            log_posts[c] = np.log(self.priors_[c]) + x @ self.log_probs_[c]
        return log_posts

    def predict(self, X):
        X = np.array(X, dtype=float)
        predictions = []
        for x in X:
            log_posts = self._log_posterior(x)
            predictions.append(max(log_posts, key=log_posts.get))
        return np.array(predictions)

    def predict_proba(self, X):
        X = np.array(X, dtype=float)
        probas = []
        for x in X:
            log_posts = self._log_posterior(x)
            log_vals  = np.array([log_posts[c] for c in self.classes_])
            log_vals -= log_vals.max()
            exp_vals  = np.exp(log_vals)
            probas.append(exp_vals / exp_vals.sum())
        return np.array(probas)

    def score(self, X, y):
        return np.mean(self.predict(X) == np.array(y))

    def get_top_features(self, class_label, feature_names, top_n=10):
        """
        Return top N most discriminative words for a class.
        Based on log probability — higher = more characteristic.
        """
        log_probs = self.log_probs_[class_label]
        top_idx   = np.argsort(log_probs)[::-1][:top_n]
        return [(feature_names[i], np.exp(log_probs[i]))
                for i in top_idx]


# -------------------------------------------------------
# Text Classification Demo — News Category Classifier
# -------------------------------------------------------
from sklearn.datasets import fetch_20newsgroups
from sklearn.feature_extraction.text import CountVectorizer, TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
from sklearn.metrics import classification_report, accuracy_score
import numpy as np

print("\n" + "="*55)
print("  MULTINOMIAL NAIVE BAYES — NEWS CLASSIFICATION")
print("="*55)

# Load subset of 20 Newsgroups (4 categories)
categories = ["sci.space", "rec.sport.hockey",
               "talk.politics.guns", "comp.graphics"]

train_data = fetch_20newsgroups(subset="train", categories=categories,
                                 remove=("headers", "footers", "quotes"))
test_data  = fetch_20newsgroups(subset="test",  categories=categories,
                                 remove=("headers", "footers", "quotes"))

print(f"\nDataset: 20 Newsgroups (4 categories)")
print(f"Training documents: {len(train_data.data)}")
print(f"Test documents:     {len(test_data.data)}")
print(f"Categories: {categories}")

# Pipeline: TF-IDF vectorization → Multinomial NB
pipeline_mnb = Pipeline([
    ("tfidf", TfidfVectorizer(
        max_features=20000,
        ngram_range=(1, 2),        # Unigrams and bigrams
        min_df=2,                  # Ignore very rare words
        stop_words="english"       # Remove common words
    )),
    ("clf", MultinomialNB(alpha=0.1))
])

pipeline_mnb.fit(train_data.data, train_data.target)
y_pred = pipeline_mnb.predict(test_data.data)

print(f"\nTest Accuracy: {accuracy_score(test_data.target, y_pred):.4f}")
print(f"\nClassification Report:")
print(classification_report(test_data.target, y_pred,
                              target_names=categories))

# Top words per category
print("\nTop 10 Most Characteristic Words Per Category:")
vectorizer = pipeline_mnb.named_steps["tfidf"]
clf        = pipeline_mnb.named_steps["clf"]
feature_names = vectorizer.get_feature_names_out()

for cat_idx, cat_name in enumerate(categories):
    log_probs = clf.feature_log_prob_[cat_idx]
    top_idx   = np.argsort(log_probs)[::-1][:10]
    top_words = [feature_names[i] for i in top_idx]
    print(f"\n  {cat_name}:")
    print(f"    {', '.join(top_words)}")

# Our from-scratch implementation
print("\n[From-Scratch Multinomial NB Verification]")
vectorizer_scratch = TfidfVectorizer(max_features=5000, stop_words="english")
X_train_scratch    = vectorizer_scratch.fit_transform(
    train_data.data
).toarray()
X_test_scratch     = vectorizer_scratch.transform(test_data.data).toarray()

mnb_scratch = MultinomialNaiveBayesScratch(alpha=1.0)
mnb_scratch.fit(X_train_scratch, train_data.target)

scratch_acc = mnb_scratch.score(X_test_scratch, test_data.target)
print(f"  Test Accuracy: {scratch_acc:.4f}")
```

### Type 3 — Bernoulli Naive Bayes

Used when features are binary — each feature is 0 (absent) or 1 (present).

```py
P(xⱼ | y=c) = θⱼc^xⱼ · (1 - θⱼc)^(1-xⱼ)

Where θⱼc = P(feature j = 1 | class c)

Key difference from Multinomial:
  Bernoulli explicitly models ABSENCE of features
  Multinomial ignores absent words (count = 0 contributes nothing)
  This makes Bernoulli better for short texts and binary features
 import numpy as np

class BernoulliNaiveBayesScratch:
    """
    Bernoulli Naive Bayes from scratch.
    For binary features — explicitly models presence AND absence.

    Better than Multinomial NB for:
    - Short texts (tweets, SMS, titles)
    - Binary feature vectors
    - Sentiment analysis with word presence/absence
    """

    def __init__(self, alpha=1.0):
        self.alpha    = alpha
        self.classes_ = None
        self.priors_  = {}
        self.log_p1_  = {}   # log P(feature=1 | class)
        self.log_p0_  = {}   # log P(feature=0 | class)

    def fit(self, X, y):
        X = np.array(X, dtype=float)
        y = np.array(y)
        n_samples, n_features = X.shape
        self.classes_ = np.unique(y)

        for c in self.classes_:
            X_c = X[y == c]
            n_c = X_c.shape[0]

            # Prior
            self.priors_[c] = n_c / n_samples

            # Smoothed probability that feature j = 1 in class c
            # P(xⱼ=1 | c) = (count(xⱼ=1 in class c) + α) / (n_c + 2α)
            p1 = (X_c.sum(axis=0) + self.alpha) / (n_c + 2 * self.alpha)
            p0 = 1.0 - p1

            self.log_p1_[c] = np.log(p1)
            self.log_p0_[c] = np.log(p0)

        return self

    def _log_posterior(self, x):
        """
        log P(c|x) ∝ log P(c) + Σⱼ [xⱼ·log P(1|c) + (1-xⱼ)·log P(0|c)]

        Key: both presence (xⱼ=1) AND absence (xⱼ=0) contribute.
        """
        log_posts = {}
        for c in self.classes_:
            log_prior = np.log(self.priors_[c])
            # Bernoulli likelihood: handle each feature
            log_lik = np.sum(
                x * self.log_p1_[c] + (1 - x) * self.log_p0_[c]
            )
            log_posts[c] = log_prior + log_lik
        return log_posts

    def predict(self, X):
        X = np.array(X, dtype=float)
        return np.array([
            max(self._log_posterior(x), key=self._log_posterior(x).get)
            for x in X
        ])

    def score(self, X, y):
        return np.mean(self.predict(X) == np.array(y))


# -------------------------------------------------------
# Comparison: Multinomial vs Bernoulli on text data
# -------------------------------------------------------
from sklearn.naive_bayes import BernoulliNB, MultinomialNB
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.datasets import fetch_20newsgroups
from sklearn.metrics import accuracy_score
import numpy as np

print("\n" + "="*55)
print("  MULTINOMIAL vs BERNOULLI NB COMPARISON")
print("="*55)

# Use all 20 categories
train_all = fetch_20newsgroups(subset="train",
                                remove=("headers", "footers", "quotes"))
test_all  = fetch_20newsgroups(subset="test",
                                remove=("headers", "footers", "quotes"))

# Vectorize with counts (for Multinomial) and binary (for Bernoulli)
count_vec  = CountVectorizer(max_features=30000, stop_words="english")
binary_vec = CountVectorizer(max_features=30000, stop_words="english",
                              binary=True)   # binary=True → Bernoulli

X_train_count  = count_vec.fit_transform(train_all.data)
X_test_count   = count_vec.transform(test_all.data)

X_train_binary = binary_vec.fit_transform(train_all.data)
X_test_binary  = binary_vec.transform(test_all.data)

results = {}

for alpha in [0.01, 0.1, 0.5, 1.0, 2.0]:
    mnb = MultinomialNB(alpha=alpha)
    mnb.fit(X_train_count, train_all.target)
    mnb_acc = accuracy_score(test_all.target, mnb.predict(X_test_count))

    bnb = BernoulliNB(alpha=alpha)
    bnb.fit(X_train_binary, train_all.target)
    bnb_acc = accuracy_score(test_all.target, bnb.predict(X_test_binary))

    results[alpha] = {"mnb": mnb_acc, "bnb": bnb_acc}

print(f"\n{'Alpha':>8} {'Multinomial':>13} {'Bernoulli':>11} {'Winner':>8}")
print("-" * 44)
for alpha, res in results.items():
    winner = "MNB" if res["mnb"] > res["bnb"] else "BNB"
    print(f"{alpha:>8.2f} {res['mnb']:>13.4f} {res['bnb']:>11.4f} {winner:>8}")

print(f"\nConclusion:")
print(f"  Multinomial: better for longer documents (word counts matter)")
print(f"  Bernoulli:   better for short texts (word presence/absence matters)")
```

### Laplace Smoothing — Why It Is Essential

```py
import numpy as np

def demonstrate_laplace_smoothing():
    """
    Show why zero probabilities destroy Naive Bayes
    and how Laplace smoothing fixes it.
    """
    print("="*55)
    print("  LAPLACE SMOOTHING DEMONSTRATION")
    print("="*55)

    # Training data: spam vs ham word frequencies
    vocab = ["free", "money", "meeting", "agenda",
             "discount", "click", "project", "deadline"]

    # Word counts in training
    spam_counts = np.array([80, 70, 2,  1,  60, 75, 5,  3])
    ham_counts  = np.array([5,  10, 80, 70, 8,  3,  90, 85])

    n_spam = 100
    n_ham  = 200
    V      = len(vocab)

    # New email: contains "discount" and "project"
    # "project" appears in some spam training emails (count=5)
    # But what if we get a new word that appears ZERO times in spam?

    # Simulate: "webinar" appears in test email but never in spam training
    print("\nProblem: 'webinar' never seen in spam training data")
    print("Without smoothing:")

    p_webinar_spam_no_smooth = 0 / n_spam   # = 0.0
    p_webinar_ham_no_smooth  = 50 / n_ham   # = 0.25

    print(f"  P('webinar'|spam) = 0/100 = {p_webinar_spam_no_smooth}")
    print(f"  P('webinar'|ham)  = 50/200 = {p_webinar_ham_no_smooth}")
    print(f"\n  ANY email containing 'webinar' will ALWAYS be classified as HAM")
    print(f"  regardless of all other words!")
    print(f"  One unseen word completely overrides all other evidence.")
    print(f"  This is catastrophic for real-world text classification.")

    print(f"\nWith Laplace Smoothing (alpha=1):")
    print(f"  θⱼc = (count(word j in class c) + α)")
    print(f"        ─────────────────────────────────")
    print(f"        (total words in class c + α × V)")

    total_spam_words = spam_counts.sum()
    total_ham_words  = ham_counts.sum()

    for alpha in [0.0, 0.01, 0.1, 1.0, 10.0]:
        if alpha == 0.0:
            p_ws = 0.0
        else:
            p_ws = (0 + alpha) / (total_spam_words + alpha * V)
        p_wh = (50 + alpha) / (total_ham_words + alpha * V)

        print(f"\n  alpha={alpha}:")
        print(f"    P('webinar'|spam) = {p_ws:.6f}")
        print(f"    P('webinar'|ham)  = {p_wh:.6f}")
        if alpha > 0:
            ratio = p_wh / p_ws
            print(f"    Ham/Spam ratio: {ratio:.2f}× (still favors ham)")

    print(f"\nLaplace smoothing ensures:")
    print(f"  1. No probability is ever exactly zero")
    print(f"  2. Unseen words still influence the posterior")
    print(f"  3. The relative ordering of probabilities is preserved")
    print(f"  4. alpha controls strength: small α → trust data more")
    print(f"                              large α → uniform distribution")

demonstrate_laplace_smoothing()
```

### Complete Spam Classifier

```py
import numpy as np
import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB, BernoulliNB
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import (classification_report, confusion_matrix,
                              roc_auc_score, ConfusionMatrixDisplay)
import matplotlib.pyplot as plt


class SpamClassifier:
    """
    Complete spam email classifier using Naive Bayes.
    Demonstrates real-world NLP pipeline with NB.
    """

    def __init__(self, model_type="multinomial", alpha=0.1):
        self.model_type = model_type
        self.alpha      = alpha
        self.pipeline   = None

    def _build_pipeline(self):
        """Build the text → vector → classifier pipeline."""
        if self.model_type == "multinomial":
            clf = MultinomialNB(alpha=self.alpha)
            vec = TfidfVectorizer(
                max_features=20000,
                ngram_range=(1, 2),
                min_df=2,
                strip_accents="unicode",
                analyzer="word",
                stop_words="english"
            )
        elif self.model_type == "bernoulli":
            clf = BernoulliNB(alpha=self.alpha)
            vec = TfidfVectorizer(
                max_features=20000,
                binary=True,        # Binary features for Bernoulli
                stop_words="english"
            )
        else:
            raise ValueError(f"Unknown model: {self.model_type}")

        return Pipeline([("vectorizer", vec), ("classifier", clf)])

    def fit(self, texts, labels):
        self.pipeline = self._build_pipeline()
        self.pipeline.fit(texts, labels)
        return self

    def predict(self, texts):
        return self.pipeline.predict(texts)

    def predict_proba(self, texts):
        return self.pipeline.predict_proba(texts)

    def evaluate(self, X_test, y_test):
        y_pred = self.predict(X_test)
        y_prob = self.predict_proba(X_test)[:, 1]

        print(f"\n{'='*55}")
        print(f"  SPAM CLASSIFIER EVALUATION ({self.model_type.upper()})")
        print(f"{'='*55}")
        print(classification_report(y_test, y_pred,
                                     target_names=["Ham", "Spam"]))
        print(f"AUC-ROC: {roc_auc_score(y_test, y_prob):.4f}")
        return y_pred, y_prob

    def explain_prediction(self, text, label_names=("Ham", "Spam")):
        """
        Explain why a specific email was classified as spam or ham.
        Shows top contributing words.
        """
        proba    = self.predict_proba([text])[0]
        pred_idx = np.argmax(proba)
        pred     = label_names[pred_idx]

        print(f"\n{'='*55}")
        print(f"  PREDICTION EXPLANATION")
        print(f"{'='*55}")
        print(f"  Email: '{text[:80]}...'")
        print(f"  Prediction:  {pred}")
        print(f"  Confidence:  {proba[pred_idx]:.4f}")
        print(f"  P(Ham)  = {proba[0]:.4f}")
        print(f"  P(Spam) = {proba[1]:.4f}")

        # Show top features
        vectorizer = self.pipeline.named_steps["vectorizer"]
        clf        = self.pipeline.named_steps["classifier"]

        X_vec     = vectorizer.transform([text]).toarray()[0]
        feat_names= vectorizer.get_feature_names_out()

        # Words that appear in this email
        present_idx = np.where(X_vec > 0)[0]

        if len(present_idx) == 0:
            print("\n  No known vocabulary words found.")
            return

        # Get log probability ratio: log P(word|spam) - log P(word|ham)
        log_ratio = (clf.feature_log_prob_[1, present_idx]
                   - clf.feature_log_prob_[0, present_idx])

        # Sort by absolute contribution
        sorted_idx = np.argsort(np.abs(log_ratio))[::-1][:10]

        print(f"\n  Top Contributing Words:")
        print(f"  {'Word':<20} {'Log Ratio':>10} {'Direction'}")
        print(f"  {'-'*45}")
        for i in sorted_idx:
            word  = feat_names[present_idx[i]]
            ratio = log_ratio[i]
            direction = "→ SPAM" if ratio > 0 else "→ HAM"
            print(f"  {word:<20} {ratio:>10.4f}  {direction}")


# -------------------------------------------------------
# Synthetic Spam Dataset Demo
# -------------------------------------------------------
def generate_spam_dataset(n_spam=500, n_ham=500, random_state=42):
    """Generate synthetic spam/ham emails for demonstration."""
    np.random.seed(random_state)

    spam_words = ["free", "money", "winner", "congratulations",
                  "click", "offer", "discount", "prize", "cash",
                  "urgent", "limited", "exclusive", "guaranteed",
                  "income", "rich", "million", "credit", "loan",
                  "cheap", "buy now", "earn", "investment", "bonus"]

    ham_words  = ["meeting", "project", "agenda", "report", "deadline",
                  "review", "budget", "conference", "schedule", "update",
                  "team", "discuss", "analysis", "presentation", "client",
                  "proposal", "invoice", "quarterly", "strategy", "research",
                  "document", "feedback", "approval", "workflow", "data"]

    emails, labels = [], []

    for _ in range(n_spam):
        n_words = np.random.randint(10, 50)
        words   = np.random.choice(spam_words, n_words, replace=True)
        # Add some ham words too (realistic noise)
        n_ham_noise = np.random.randint(0, 5)
        if n_ham_noise > 0:
            words = np.append(words,
                              np.random.choice(ham_words, n_ham_noise))
        np.random.shuffle(words)
        emails.append(" ".join(words))
        labels.append(1)   # Spam

    for _ in range(n_ham):
        n_words = np.random.randint(15, 60)
        words   = np.random.choice(ham_words, n_words, replace=True)
        n_spam_noise = np.random.randint(0, 3)
        if n_spam_noise > 0:
            words = np.append(words,
                              np.random.choice(spam_words, n_spam_noise))
        np.random.shuffle(words)
        emails.append(" ".join(words))
        labels.append(0)   # Ham

    return np.array(emails), np.array(labels)


# Generate and split data
texts, labels = generate_spam_dataset(n_spam=500, n_ham=500)
X_train, X_test, y_train, y_test = train_test_split(
    texts, labels, test_size=0.2, random_state=42, stratify=labels
)

print("Dataset:")
print(f"  Total emails: {len(texts)}")
print(f"  Spam: {labels.sum()} | Ham: {(labels==0).sum()}")

# Compare both variants
for model_type in ["multinomial", "bernoulli"]:
    clf = SpamClassifier(model_type=model_type, alpha=0.1)
    clf.fit(X_train, y_train)
    clf.evaluate(X_test, y_test)

# Explanation demo
clf_best = SpamClassifier(model_type="multinomial", alpha=0.1)
clf_best.fit(X_train, y_train)

clf_best.explain_prediction(
    "free money winner congratulations click offer guaranteed income"
)
clf_best.explain_prediction(
    "meeting agenda project deadline quarterly report schedule update"
)
```

### Choosing the Right Naive Bayes Variant

```py
NAIVE_BAYES_GUIDE = {

    "Gaussian NB": {
        "feature_type":  "Continuous (real-valued)",
        "assumption":    "Features ~ Normal distribution within each class",
        "best_for":      [
            "Medical data (blood pressure, temperature)",
            "Sensor readings",
            "Standardized numerical features",
            "When features are truly Gaussian"
        ],
        "avoid_when":    [
            "Features are heavily skewed",
            "Features are counts or binary",
            "Many features are 0 (sparse data)"
        ],
        "sklearn":       "GaussianNB(var_smoothing=1e-9)"
    },

    "Multinomial NB": {
        "feature_type":  "Discrete counts (non-negative integers)",
        "assumption":    "Features follow Multinomial distribution",
        "best_for":      [
            "Word count features (Bag-of-Words)",
            "TF-IDF features",
            "Long documents where word frequency matters",
            "Multi-class text classification",
            "Spam detection"
        ],
        "avoid_when":    [
            "Negative features (requires non-negative values)",
            "Short texts (binary presence more informative)"
        ],
        "sklearn":       "MultinomialNB(alpha=1.0)"
    },

    "Bernoulli NB": {
        "feature_type":  "Binary (0 or 1)",
        "assumption":    "Features follow Bernoulli distribution",
        "best_for":      [
            "Binary feature vectors",
            "Short texts (tweets, SMS, titles)",
            "Word PRESENCE/ABSENCE (not frequency)",
            "Sentiment analysis on short reviews",
            "Document retrieval"
        ],
        "avoid_when":    [
            "Long documents (ignores frequency information)",
            "When word count matters more than presence"
        ],
        "sklearn":       "BernoulliNB(alpha=1.0)"
    }
}

print("="*60)
print("  NAIVE BAYES VARIANT SELECTION GUIDE")
print("="*60)
for variant, info in NAIVE_BAYES_GUIDE.items():
    print(f"\n{variant}:")
    print(f"  Feature type: {info['feature_type']}")
    print(f"  Best for:     {info['best_for'][0]}")
    print(f"  Sklearn:      {info['sklearn']}")
```

### When Naive Bayes Beats Complex Models

```py
"""
Despite its simplicity, Naive Bayes wins in these scenarios:

1. VERY SMALL DATASETS
   → Low parameter count = low variance = less overfitting
   → Complex models overfit; NB stays robust

2. HIGH-DIMENSIONAL TEXT DATA
   → Millions of features (vocabulary)
   → NB scales linearly: O(n × p) training
   → SVM, Neural Nets need careful tuning to match NB performance

3. REAL-TIME CLASSIFICATION REQUIREMENTS
   → NB prediction = one dot product + prior
   → Nanosecond latency — unbeatable
   → Used in spam filters, content moderation, real-time feeds

4. ONLINE LEARNING (STREAMING DATA)
   → Can update parameters one sample at a time
   → No need to retrain from scratch
   → Ideal for evolving data streams

5. BASELINE MODELS
   → Always the right first model to try for text classification
   → Fast to implement, easy to interpret, surprisingly strong

6. WHEN FEATURES TRULY ARE INDEPENDENT
   → Domain-specific cases where independence holds
   → Some medical diagnostic features
   → Specific sensor combinations
"""

# Benchmark: NB vs complex models on small datasets
from sklearn.naive_bayes import MultinomialNB
from sklearn.linear_model import LogisticRegression
from sklearn.svm import LinearSVC
from sklearn.ensemble import RandomForestClassifier
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.pipeline import Pipeline
from sklearn.model_selection import cross_val_score
from sklearn.datasets import fetch_20newsgroups
import numpy as np
import time

categories = ["sci.space", "rec.sport.hockey",
               "talk.politics.guns", "comp.graphics"]

print("="*65)
print("  BENCHMARK: NB vs Complex Models (Text Classification)")
print("="*65)

for n_train in [50, 200, 1000, "all"]:
    data = fetch_20newsgroups(
        subset="train", categories=categories,
        remove=("headers", "footers", "quotes")
    )

    if n_train != "all":
        # Use only n_train samples per class
        idx = []
        for c in np.unique(data.target):
            class_idx = np.where(data.target == c)[0][:n_train // 4]
            idx.extend(class_idx)
        texts  = [data.data[i]   for i in idx]
        labels = [data.target[i] for i in idx]
    else:
        texts  = data.data
        labels = data.target

    n_actual = len(texts)

    models = {
        "Naive Bayes":   Pipeline([("tfidf", TfidfVectorizer(
                                       max_features=10000,
                                       stop_words="english")),
                                    ("clf", MultinomialNB(alpha=0.1))]),
        "Log Regression":Pipeline([("tfidf", TfidfVectorizer(
                                       max_features=10000,
                                       stop_words="english")),
                                    ("clf", LogisticRegression(
                                        max_iter=1000, C=1.0))]),
        "Linear SVM":    Pipeline([("tfidf", TfidfVectorizer(
                                       max_features=10000,
                                       stop_words="english")),
                                    ("clf", LinearSVC(C=1.0,
                                                       max_iter=2000))]),
    }

    print(f"\nTraining size: {n_actual} documents")
    print(f"  {'Model':<16} {'CV Acc':>8} {'Time(s)':>9}")
    print(f"  {'-'*36}")

    for name, pipeline in models.items():
        t0 = time.time()
        scores = cross_val_score(pipeline, texts, labels,
                                  cv=3, scoring="accuracy", n_jobs=-1)
        elapsed = time.time() - t0
        print(f"  {name:<16} {scores.mean():>8.4f} {elapsed:>9.2f}")
```

### Common Mistakes

Not applying Laplace smoothing. Without smoothing, any word that appears in test data but not in training for a particular class produces zero probability — which zeroes out the entire posterior for that class. Always use alpha > 0.

Using Gaussian NB on count/text data. Gaussian NB assumes features follow a Normal distribution. Word counts are decidedly non-Gaussian. Use Multinomial NB for count features and Bernoulli NB for binary features.

Forgetting that features must be non-negative for Multinomial NB. TF-IDF values can be negative after certain transformations. If using Multinomial NB, ensure all features are non-negative.

Using raw counts with Bernoulli NB. Bernoulli NB expects binary features. Pass binary=True to CountVectorizer or binarize features manually before training.

Over-interpreting probabilities. Because of the naive independence assumption, Naive Bayes probabilities are typically poorly calibrated — they are often pushed toward 0 and 1. The class predictions are usually correct; the probabilities themselves are not. Use CalibratedClassifierCV if you need calibrated probabilities.

### Interview Questions

### Beginner Level

What is Naive Bayes and why is it called "naive"?

Naive Bayes is a probabilistic classifier based on Bayes Theorem. It is called naive because it makes the simplifying assumption that all features are conditionally independent given the class label. This is almost never true in practice — words in a document are clearly correlated — but the assumption makes the computation tractable and surprisingly the classifier often works well despite the incorrect assumption.

What is Laplace smoothing and why is it needed?

Laplace smoothing adds a small constant alpha (typically 1) to every feature count before computing probabilities. Without it, any feature that was never seen in training for a particular class gets probability zero. When this feature appears in test data, the zero probability propagates through the product of likelihoods, making the posterior for that class exactly zero regardless of all other evidence. Laplace smoothing ensures no probability is ever exactly zero, preventing this catastrophic failure.

What is the difference between Gaussian, Multinomial, and Bernoulli Naive Bayes?

Gaussian NB assumes each feature follows a Normal distribution within each class — used for continuous features like medical measurements. Multinomial NB models features as counts drawn from a Multinomial distribution — used for word count features in text classification. Bernoulli NB models each feature as a binary Bernoulli variable — used when features indicate presence or absence rather than frequency. The key practical difference: Bernoulli explicitly penalizes the absence of features while Multinomial treats zero-count features as contributing nothing.

### Intermediate Level

Why does Naive Bayes work well despite the independence assumption being wrong?

Several reasons. First, Naive Bayes only needs to rank classes correctly — not estimate perfectly calibrated probabilities. Even if the independence assumption distorts the probability values, the class with the highest posterior is often still the correct one. Second, the naive assumption dramatically reduces the number of parameters from exponential to linear in the number of features, which reduces variance and overfitting — especially valuable with small training datasets. Third, when correlated features provide redundant evidence, Naive Bayes double-counts it — but this affects all classes equally, often preserving the correct decision.

How does Naive Bayes handle the log probability computation and why?

Naive Bayes computes the posterior as a product of many probabilities — one per feature. With thousands of features each having probabilities less than 1, the product becomes numerically zero (floating point underflow). Working in log space converts products to sums: log P(y|x) ∝ log P(y) + Σ log P(xⱼ|y). Sums of log probabilities never underflow. The class with the highest log posterior is the same as the class with the highest posterior, so the classification decision is identical.

What is the computational complexity of training and prediction in Naive Bayes?

Training: O(n × p × c) — iterate over n samples, p features, c classes to accumulate counts and compute parameters. Prediction for one sample: O(p × c) — compute p likelihoods for each of c classes and sum them. This makes Naive Bayes one of the fastest classifiers available — training on millions of documents takes seconds. By comparison, training a neural network on the same data takes hours. This is why Naive Bayes is used in production systems requiring real-time classification.

### Advanced Level

Prove that Naive Bayes is equivalent to a linear classifier for text data.

For Multinomial NB the log posterior ratio for binary classification is: log[P(spam|x)/P(ham|x)] = log[P(spam)/P(ham)] + Σⱼ xⱼ log[P(xⱼ|spam)/P(xⱼ|ham)]

This is exactly a linear function of the features x: a bias term (log prior ratio) plus a weighted sum of features where weights are log likelihood ratios. This means Multinomial NB is a linear classifier — its decision boundary is a hyperplane in feature space. Logistic Regression also learns a linear classifier but discriminatively (maximizing conditional likelihood) while NB is generative (modeling joint probability). When the NB independence assumption is correct, NB is the optimal linear classifier.

What is the relationship between Naive Bayes and Logistic Regression?

Both are linear classifiers for binary classification. The key theoretical result (Ng & Jordan, 2002) is that Naive Bayes and Logistic Regression learn the same model family but estimate it differently. NB is generative — it models the joint distribution P(x, y) and derives the conditional from it. LR is discriminative — it models P(y|x) directly. With infinite data both converge to the same solution when the NB independence assumption holds. With finite data, the generative NB has lower variance (converges faster) but higher asymptotic bias. The practical implication: NB beats LR with small datasets; LR beats NB with large datasets. This is empirically verified — NB is often the best classifier when training data is scarce.

### Practical Exercises

Exercise 1: Implement all three Naive Bayes variants from scratch and verify they match scikit-learn's output on the same dataset within numerical tolerance. Test on Iris (Gaussian), 20 Newsgroups (Multinomial), and a binary text dataset (Bernoulli).

Exercise 2: Demonstrate the effect of alpha (Laplace smoothing) on Multinomial NB. Train on 20 Newsgroups with alpha values from 0.001 to 100. Plot test accuracy vs alpha on a log scale. Where does the optimal alpha lie? What happens at very small and very large alpha?

Exercise 3: Build a Naive Bayes spam filter on the UCI SMS Spam Collection dataset. Evaluate with precision, recall, F1, and AUC-ROC. Then evaluate the effect of using unigrams only vs unigrams+bigrams on performance.

Exercise 4: Compare Naive Bayes vs Logistic Regression vs SVM on the 20 Newsgroups dataset across different training set sizes (50, 100, 500, 1000, 5000 samples). Plot accuracy vs training size for all three. Verify that NB wins at small sizes and is overtaken at larger sizes.

Exercise 5: Implement Complement Naive Bayes from scratch. CNB computes the likelihood of each class as the probability under all OTHER classes (complement), which often outperforms standard MNB on imbalanced text datasets. Compare standard MNB vs CNB on an imbalanced version of 20 Newsgroups.

### Mini Project: Real-Time News Category Classifier

```py
# news_classifier.py
# Production-ready Naive Bayes news classifier
# with explanation, confidence calibration, and evaluation dashboard

import numpy as np
import matplotlib.pyplot as plt
import time
from sklearn.datasets import fetch_20newsgroups
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB, ComplementNB
from sklearn.linear_model import LogisticRegression
from sklearn.calibration import CalibratedClassifierCV
from sklearn.pipeline import Pipeline
from sklearn.model_selection import cross_val_score, learning_curve
from sklearn.metrics import (classification_report, confusion_matrix,
                              ConfusionMatrixDisplay, roc_auc_score,
                              accuracy_score)
import warnings
warnings.filterwarnings("ignore")


class NewsClassifier:
    """
    Production-ready news category classifier.
    Uses Naive Bayes with:
    - Multiple vectorization strategies
    - Probability calibration
    - Prediction explanation
    - Full evaluation dashboard
    """

    # 8 news categories (a realistic subset)
    CATEGORIES = [
        "sci.space",        "sci.med",
        "rec.sport.hockey", "rec.autos",
        "comp.graphics",    "comp.os.ms-windows.misc",
        "talk.politics.guns","soc.religion.christian"
    ]

    def __init__(self, model_type="complement"):
        self.model_type    = model_type
        self.pipeline      = None
        self.cat_names     = [c.split(".")[-1] for c in self.CATEGORIES]

    def load_data(self):
        """Load 20 Newsgroups dataset."""
        print("Loading 20 Newsgroups dataset...")
        self.train = fetch_20newsgroups(
            subset="train", categories=self.CATEGORIES,
            remove=("headers", "footers", "quotes")
        )
        self.test  = fetch_20newsgroups(
            subset="test",  categories=self.CATEGORIES,
            remove=("headers", "footers", "quotes")
        )
        print(f"  Train: {len(self.train.data)} documents")
        print(f"  Test:  {len(self.test.data)} documents")
        print(f"  Categories: {len(self.CATEGORIES)}")
        return self

    def build(self):
        """Build the classification pipeline."""
        if self.model_type == "multinomial":
            clf = MultinomialNB(alpha=0.1)
        elif self.model_type == "complement":
            clf = ComplementNB(alpha=0.1)   # Often better than standard MNB
        else:
            clf = MultinomialNB(alpha=0.1)

        # Calibrate probabilities for better uncertainty estimates
        calibrated_clf = CalibratedClassifierCV(clf, cv=3, method="isotonic")

        self.pipeline = Pipeline([
            ("tfidf", TfidfVectorizer(
                max_features=50000,
                ngram_range=(1, 2),
                min_df=2,
                sublinear_tf=True,       # Apply log(1 + tf)
                strip_accents="unicode",
                stop_words="english"
            )),
            ("clf", calibrated_clf)
        ])
        return self

    def train_model(self):
        """Train the model and run cross-validation."""
        print(f"\nTraining {self.model_type} Naive Bayes...")

        t0 = time.time()
        self.pipeline.fit(self.train.data, self.train.target)
        train_time = time.time() - t0

        # Cross-validation
        cv_scores = cross_val_score(
            self.pipeline, self.train.data, self.train.target,
            cv=5, scoring="accuracy", n_jobs=-1
        )

        print(f"  Training time:    {train_time:.2f}s")
        print(f"  CV Accuracy:      {cv_scores.mean():.4f} "
              f"± {cv_scores.std():.4f}")
        return self

    def evaluate(self):
        """Full evaluation on test set."""
        y_pred = self.pipeline.predict(self.test.data)
        y_prob = self.pipeline.predict_proba(self.test.data)

        test_acc = accuracy_score(self.test.target, y_pred)
        test_auc = roc_auc_score(
            self.test.target, y_prob, multi_class="ovr", average="macro"
        )

        print(f"\n{'='*60}")
        print(f"  TEST SET EVALUATION")
        print(f"{'='*60}")
        print(f"  Test Accuracy:    {test_acc:.4f}")
        print(f"  Test AUC-ROC:     {test_auc:.4f}")
        print(f"\n  Classification Report:")
        print(classification_report(
            self.test.target, y_pred,
            target_names=self.cat_names
        ))
        return y_pred, y_prob

    def explain_prediction(self, text, top_n=10):
        """
        Explain which words drove the classification decision.
        """
        pred_idx  = self.pipeline.predict([text])[0]
        pred_prob = self.pipeline.predict_proba([text])[0]
        pred_name = self.cat_names[pred_idx]

        print(f"\n{'='*60}")
        print(f"  PREDICTION EXPLANATION")
        print(f"{'='*60}")
        print(f"  Text: '{text[:80]}...'")
        print(f"\n  Prediction: {pred_name} "
              f"(confidence: {pred_prob[pred_idx]:.4f})")
        print(f"\n  All class probabilities:")
        for i, (cat, prob) in enumerate(zip(self.cat_names, pred_prob)):
            bar = "█" * int(prob * 30)
            marker = " ←" if i == pred_idx else ""
            print(f"    {cat:<20} {prob:.4f}  {bar}{marker}")

    def plot_dashboard(self, y_pred):
        """Complete evaluation dashboard."""
        fig, axes = plt.subplots(1, 2, figsize=(16, 6))
        fig.suptitle(f"News Classifier Dashboard — {self.model_type.title()} NB",
                     fontsize=13)

        # Plot 1: Confusion Matrix
        cm  = confusion_matrix(self.test.target, y_pred)
        disp = ConfusionMatrixDisplay(
            confusion_matrix=cm,
            display_labels=self.cat_names
        )
        disp.plot(ax=axes[0], cmap="Blues", colorbar=False)
        axes[0].set_title("Confusion Matrix")
        axes[0].set_xticklabels(axes[0].get_xticklabels(),
                                 rotation=45, ha="right")

        # Plot 2: Per-class accuracy bar chart
        per_class_acc = cm.diagonal() / cm.sum(axis=1)
        colors = ["tomato" if acc < 0.85 else "steelblue"
                  for acc in per_class_acc]

        axes[1].barh(self.cat_names, per_class_acc, color=colors)
        axes[1].axvline(x=0.85, color="red", linestyle="--",
                         label="0.85 threshold")
        axes[1].set_xlabel("Accuracy")
        axes[1].set_title("Per-Class Accuracy")
        axes[1].set_xlim(0, 1)
        axes[1].legend()

        for i, acc in enumerate(per_class_acc):
            axes[1].text(acc + 0.01, i, f"{acc:.3f}", va="center")

        plt.tight_layout()
        plt.savefig("news_classifier_dashboard.png", dpi=150)
        plt.show()
        print("\nDashboard saved to news_classifier_dashboard.png")

    def run(self):
        """Execute the full pipeline."""
        self.load_data()
        self.build()
        self.train_model()
        y_pred, y_prob = self.evaluate()
        self.plot_dashboard(y_pred)

        # Example predictions
        test_articles = [
            "NASA launched a new rocket to the moon yesterday with astronauts",
            "The hockey team scored three goals to win the championship game",
            "Windows operating system has a new graphics driver update available",
            "Congress debated new gun control legislation in heated session"
        ]

        for article in test_articles:
            self.explain_prediction(article)


if __name__ == "__main__":
    classifier = NewsClassifier(model_type="complement")
    classifier.run()
```

### Chapter Summary

- Naive Bayes applies Bayes Theorem with the conditional independence assumption: P(x₁,...,xₚ|y) = Π P(xⱼ|y)

- The "naive" independence assumption is almost always violated in practice but the classifier often works well because it only needs correct class ranking, not perfect probabilities

- Three variants: Gaussian (continuous features), Multinomial (word counts), Bernoulli (binary presence/absence)

- Laplace smoothing is essential — it adds alpha to all counts preventing zero probabilities that would destroy the posterior

- Multinomial NB is a linear classifier — its decision boundary is a hyperplane equivalent to a weighted sum of log likelihood ratios

- NB trains in O(n·p·c) time and predicts in O(p·c) time — among the fastest classifiers

- NB beats complex models when training data is small, features are high-dimensional (text), real-time inference is required, or features are truly independent

- NB probabilities are poorly calibrated — use CalibratedClassifierCV when you need reliable probability estimates

- Complement NB (ComplementNB) often outperforms standard MultinomialNB on imbalanced text datasets

### Cheat Sheet

# Scikit-learn Naive Bayes
from sklearn.naive_bayes import GaussianNB, MultinomialNB, BernoulliNB, ComplementNB

# Gaussian NB — continuous features
gnb = GaussianNB(var_smoothing=1e-9)

# Multinomial NB — word counts / TF-IDF (non-negative)
mnb = MultinomialNB(alpha=1.0)    # alpha = Laplace smoothing

# Bernoulli NB — binary features
bnb = BernoulliNB(alpha=1.0)

# Complement NB — often best for imbalanced text
cnb = ComplementNB(alpha=1.0)

# Standard text pipeline
from sklearn.pipeline import Pipeline
from sklearn.feature_extraction.text import TfidfVectorizer

pipeline = Pipeline([
    ("tfidf", TfidfVectorizer(max_features=50000,
                               ngram_range=(1, 2),
                               stop_words="english")),
    ("clf",   MultinomialNB(alpha=0.1))
])
pipeline.fit(train_texts, train_labels)

# Bayes Theorem
# P(c|x) ∝ P(c) × Π P(xⱼ|c)
# Log space: log P(c|x) ∝ log P(c) + Σ log P(xⱼ|c)

# Laplace Smoothing
# θⱼc = (count_jc + α) / (total_c + α × V)

# Variant selection
# Continuous features     → GaussianNB
# Word counts / TF-IDF    → MultinomialNB or ComplementNB
# Binary word presence    → BernoulliNB
# Imbalanced text classes → ComplementNB

### Revision Notes

- Bayes Theorem: P(c|x) = P(x|c)·P(c) / P(x)

- Naive assumption: features are conditionally independent given class

- Works despite being wrong: only needs correct ranking, fewer params = less overfit

- Log space prevents underflow: sum of log probs instead of product of probs

- Gaussian NB: learns mean and variance per feature per class

- Multinomial NB: learns word probability per class from counts; Laplace smoothing essential

- Bernoulli NB: learns P(feature=1|class); explicitly penalizes absent features

- Laplace smoothing: add α to numerator, α×V to denominator

- NB = linear classifier for text; equivalent decision boundary to logistic regression

- NB wins small data; LR/SVM win large data

- Probabilities uncalibrated — use CalibratedClassifierCV for reliable probabilities

### Further Reading

- Ng & Jordan (2002) — On Discriminative vs Generative Classifiers: https://ai.stanford.edu/~ang/papers/nips01-discriminativegenerative.pdf

- Scikit-learn Naive Bayes Docs: https://scikit-learn.org/stable/modules/naive_bayes.html

- Manning et al. — Introduction to Information Retrieval (Chapter 13): https://nlp.stanford.edu/IR-book/

- Rennie et al. — Tackling the Poor Assumptions of NB (Complement NB): https://people.csail.mit.edu/jrennie/papers/icml03-nb.pdf

### Assignment

Build a Production Multi-Label Document Classifier that:

- Loads the 20 Newsgroups dataset with all 20 categories

- Trains and evaluates all four variants: GaussianNB (on TF-IDF), MultinomialNB, BernoulliNB, ComplementNB

- For each variant: report accuracy, macro F1, AUC-ROC, training time, and prediction time per document

- Plots a full confusion matrix heatmap for the best model

- Generates a per-class performance bar chart with categories sorted by F1 score

- Implements probability calibration and shows reliability diagrams before vs after calibration

- Builds a word importance visualization: for each category show the top 20 most characteristic words as a horizontal bar chart of their log probability ratios

- Creates an interactive prediction function: takes any raw text, returns predicted category, confidence, and top 10 words that drove the decision

CHECKPOINT: Current Position: Part 7 → Chapter 42 Complete Next: Part 7 → Chapter 43: Decision Trees

Type "Continue" to proceed to Chapter 43.

