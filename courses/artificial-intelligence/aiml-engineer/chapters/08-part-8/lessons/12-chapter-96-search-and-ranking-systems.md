---
lesson_id: AIML-ENGINEER-CH08-L12
title: "Search and Ranking Systems"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 30
order: 12
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-96-search-and-ranking-systems"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Search and Ranking Systems

### Learning Objectives

By the end of this chapter you will be able to:

- Understand the fundamentals of information retrieval and how search differs from recommendation

- Implement lexical search using TF-IDF and BM25

- Understand semantic search and when it outperforms lexical matching

- Understand Learning to Rank (LTR) and the three major training paradigms

- Design a hybrid search architecture combining lexical and semantic retrieval

- Design a complete e-commerce search system as a case study

- Answer search and ranking interview questions with practical and mathematical depth

### Introduction

Search looks deceptively similar to recommendation — both return a ranked list of items — but the underlying problem is fundamentally different. Recommendation answers "what would this user like, generally?" with no explicit query. Search answers "what best matches this specific, explicit query?" — the query itself carries most of the signal, and relevance to that query, not just general user preference, is the primary objective.

This chapter builds on Chapter 75's vector databases and Chapter 98's ranking patterns, applying them specifically to search systems — one of the most universally applicable ML system design topics, since virtually every product with more than a handful of items needs some form of search.

### Information Retrieval Fundamentals

### The Core Search Pipeline

User Query
      │
Query Understanding (spell correction, query expansion, intent detection)
      │
Retrieval (find a candidate set of potentially relevant documents/items)
      │
Ranking (order candidates by relevance)
      │
(Optional) Re-ranking with additional signals (personalization, business rules)
      │
Results returned to user

This mirrors the two-stage candidate generation + ranking pattern from Chapter 97 directly: retrieval is optimized for recall (don't miss relevant documents), ranking is optimized for precision (get the ordering right among what was retrieved).

### Key Terminology

Query — what the user typed or spoke, often short, ambiguous, and requiring interpretation.

Document — the unit being searched over; could be a literal document, a product listing, a job posting, or any other item with searchable content.

Relevance — how well a document satisfies the query's intent; the central, and surprisingly difficult to define precisely, concept in all of search.

Index — a precomputed data structure enabling fast lookup, built offline so that retrieval at query time doesn't require scanning every document.

### Lexical Search (BM25, TF-IDF)

### TF-IDF Recap and Its Role in Search

Chapter 67 introduced TF-IDF as a text representation technique. In search specifically, TF-IDF scores how important a query term is to a specific document relative to the whole corpus — terms that appear frequently in a document but rarely across the corpus score highly, capturing the intuition that rare, document-specific terms are more informative for matching than common ones.

```py
$$\text{TF-IDF}(t, d) = \text{TF}(t, d) \times \log\left(\frac{N}{\text{DF}(t)}\right)$$
```

### BM25: The Standard Lexical Ranking Function

BM25 (Best Matching 25) is the refined, industry-standard evolution of TF-IDF, used as the default ranking function in Elasticsearch, Solr, and most traditional search engines. It improves on raw TF-IDF with two key adjustments:

```py
$$\text{BM25}(d, q) = \sum_{t \in q} \text{IDF}(t) \cdot \frac{f(t, d) \cdot (k_1 + 1)}{f(t,d) + k_1 \cdot \left(1 - b + b \cdot \frac{|d|}{\text{avgdl}}\right)}$$
```

Term frequency saturation — the k_1 parameter caps the benefit of a term appearing many times in a document. Without this, a document that repeats a query term 50 times would score dramatically higher than one that uses it 5 times in a genuinely relevant way — BM25 recognizes that after a point, additional repetitions add diminishing evidence of relevance (and can even indicate keyword stuffing).

Document length normalization — the b parameter penalizes long documents that might match query terms simply by containing more words overall, not because they're more relevant. avgdl is the average document length across the corpus, and |d| is the current document's length.

```py
import math
from collections import Counter

class BM25:
    """
    A from-scratch BM25 implementation over a small tokenized corpus.
    Illustrates exactly what production search engines compute under the hood.
    """
    def __init__(self, corpus, k1=1.5, b=0.75):
        self.corpus = corpus                      # List of tokenized documents
        self.k1 = k1
        self.b = b
        self.doc_lengths = [len(doc) for doc in corpus]
        self.avgdl = sum(self.doc_lengths) / len(corpus)
        self.doc_freqs = [Counter(doc) for doc in corpus]
        self.n_docs = len(corpus)
        self.idf = self._compute_idf()

    def _compute_idf(self):
        df = Counter()
        for doc in self.corpus:
            for term in set(doc):
                df[term] += 1

        idf = {}
        for term, freq in df.items():
            # BM25's IDF variant — smoothed to remain well-behaved for common terms
            idf[term] = math.log((self.n_docs - freq + 0.5) / (freq + 0.5) + 1)
        return idf

    def score(self, query_terms, doc_idx):
        doc_freq = self.doc_freqs[doc_idx]
        doc_len = self.doc_lengths[doc_idx]
        score = 0.0

        for term in query_terms:
            if term not in doc_freq:
                continue
            f = doc_freq[term]
            idf = self.idf.get(term, 0)

            numerator = f * (self.k1 + 1)
            denominator = f + self.k1 * (1 - self.b + self.b * doc_len / self.avgdl)
            score += idf * (numerator / denominator)

        return score

    def search(self, query_terms, top_k=5):
        scores = [(i, self.score(query_terms, i)) for i in range(self.n_docs)]
        scores.sort(key=lambda x: x[1], reverse=True)
        return scores[:top_k]


# Example corpus (already tokenized — lowercase, split on whitespace)
corpus = [
    "wireless bluetooth headphones with noise cancellation".split(),
    "wired gaming headset with microphone".split(),
    "bluetooth speaker portable waterproof".split(),
    "noise cancelling wireless earbuds for running".split(),
    "gaming keyboard mechanical with rgb lighting".split(),
]

bm25 = BM25(corpus)
query = "wireless noise cancelling headphones".split()
results = bm25.search(query, top_k=3)

for doc_idx, score in results:
    print(f"Score: {score:.3f} | Doc: {' '.join(corpus[doc_idx])}")
```

### Why Lexical Search Still Matters in 2026

Despite the rise of semantic/embedding-based search, BM25 remains extremely relevant: it's fast, requires no training, handles exact keyword/product-code/name matching extremely well (something semantic search can actually be worse at), and serves as a strong, cheap baseline and a critical component of the hybrid search architectures covered later in this chapter.

### Semantic Search

### What Lexical Search Misses

BM25 matches on exact (or stemmed) term overlap — it has no notion that "laptop" and "notebook computer" mean roughly the same thing, or that a search for "affordable running shoes" should also surface a product titled "budget-friendly athletic sneakers" despite zero shared vocabulary. Semantic search addresses this by matching based on meaning rather than exact terms, using the dense embedding techniques from Chapter 75.

### How Semantic Search Works

```py
Offline (indexing):
  Every document -> Embedding Model -> Dense Vector -> Stored in ANN index

Online (query time):
  Query -> Embedding Model (SAME model) -> Query Vector
        -> ANN search against document index -> Top-K semantically similar documents
 # Semantic search using sentence embeddings (conceptually — using the
# embedding + ANN patterns established in Chapter 75)
from sentence_transformers import SentenceTransformer
import numpy as np

model = SentenceTransformer("all-MiniLM-L6-v2")

documents = [
    "wireless bluetooth headphones with noise cancellation",
    "wired gaming headset with microphone",
    "bluetooth speaker portable waterproof",
    "noise cancelling wireless earbuds for running",
    "budget-friendly athletic sneakers for daily runs",
]

doc_embeddings = model.encode(documents, normalize_embeddings=True)

def semantic_search(query, doc_embeddings, documents, top_k=3):
    query_embedding = model.encode([query], normalize_embeddings=True)[0]
    similarities = doc_embeddings @ query_embedding   # Cosine similarity (pre-normalized)
    top_indices = np.argsort(similarities)[::-1][:top_k]
    return [(documents[i], similarities[i]) for i in top_indices]


results = semantic_search("affordable running shoes", doc_embeddings, documents)
for doc, score in results:
    print(f"Score: {score:.3f} | {doc}")
# Notice: "budget-friendly athletic sneakers for daily runs" scores highly
# despite sharing almost no exact words with the query — pure BM25 would miss this
```

### Where Semantic Search Falls Short

Semantic search isn't strictly better than lexical search — it can underperform on queries requiring exact matches: product SKUs, model numbers ("iPhone 15 Pro"), proper nouns, or rare technical terms, where embedding similarity can blur precisely the distinctions that matter (e.g., confusing "iPhone 15" with "iPhone 14" as semantically "close enough," when for a search system they're clearly different, non-interchangeable results).

### Lexical vs Semantic — Trade-offs

This complementary trade-off — each method strong exactly where the other is weak — is precisely why production search systems combine both, rather than choosing one exclusively.

### Learning to Rank (LTR)

### Beyond a Single Relevance Score

BM25 and semantic similarity each produce a single relevance signal, but real production ranking incorporates dozens or hundreds of features simultaneously: text relevance, price, popularity, in-stock status, personalization signals, seller rating, freshness. Learning to Rank trains a model to combine all these signals into a final ranking, rather than relying on any single hand-tuned formula.

### The Three LTR Paradigms

Pointwise — treats ranking as a regression/classification problem on individual documents: predict a relevance score for each (query, document) pair independently, then sort by predicted score. Simple to train (standard supervised learning, using any of the models from Chapter 5), but doesn't directly optimize for the relative ordering that actually matters — a model can have low absolute error on relevance scores while still getting the relative ranking wrong.

Pairwise — trains on pairs of documents for the same query, learning to predict which of the two should rank higher. This directly optimizes for relative ordering rather than absolute scores, which is closer to what a ranking system actually needs to get right. RankNet and LambdaMART are well-known pairwise/listwise approaches.

Listwise — optimizes an entire ranked list's ordering directly against a ranking-specific metric like NDCG (Normalized Discounted Cumulative Gain), which is the most directly aligned with the actual evaluation objective, but is also the most complex to implement and train.

```py
# Pointwise LTR — the simplest paradigm, using gradient boosting (Chapter 5)
# Illustrates the core idea: relevance as a supervised learning target

import numpy as np
from sklearn.ensemble import GradientBoostingRegressor

# Simulated training data: (query_id, doc_features, relevance_label)
# relevance_label: 0=irrelevant, 1=somewhat relevant, 2=highly relevant
# Features per (query, doc) pair: [bm25_score, semantic_score, popularity, price_normalized]

training_data = [
    # query 1
    ([8.2, 0.91, 0.7, 0.3], 2),
    ([3.1, 0.65, 0.9, 0.5], 1),
    ([0.5, 0.20, 0.1, 0.8], 0),
    # query 2
    ([6.5, 0.85, 0.4, 0.2], 2),
    ([5.9, 0.70, 0.8, 0.6], 1),
    ([1.2, 0.30, 0.2, 0.9], 0),
]

X = np.array([features for features, label in training_data])
y = np.array([label for features, label in training_data])

ranker = GradientBoostingRegressor(n_estimators=100, max_depth=3, learning_rate=0.1)
ranker.fit(X, y)

def rank_documents(candidate_features, ranker):
    """candidate_features: list of feature vectors for one query's candidate documents"""
    scores = ranker.predict(np.array(candidate_features))
    ranking = np.argsort(scores)[::-1]
    return ranking, scores


# New query's candidates
new_candidates = [
    [7.8, 0.88, 0.6, 0.4],   # Strong BM25 + semantic match
    [2.0, 0.40, 0.9, 0.3],   # Weak text match but very popular
    [4.5, 0.75, 0.3, 0.7],   # Moderate match, less popular, pricier
]

ranking, scores = rank_documents(new_candidates, ranker)
print(f"Ranking order (best first): {ranking}")
print(f"Predicted relevance scores: {scores}")
```

### NDCG: The Standard Ranking Evaluation Metric

NDCG (Normalized Discounted Cumulative Gain) evaluates a ranked list by rewarding highly relevant results near the top of the list more than the same relevant results buried further down — capturing the intuition that ranking position matters, not just whether a relevant item appears somewhere in the results.

```py
$$DCG@k = \sum_{i=1}^{k} \frac{2^{rel_i} - 1}{\log_2(i+1)}, \quad NDCG@k = \frac{DCG@k}{IDCG@k}$$
```

Where IDCG is the DCG of the ideal (perfectly sorted) ranking, used to normalize the score to a 0-1 range for comparability across queries with different numbers of relevant results.

```py
def dcg_at_k(relevance_scores, k):
    relevance_scores = relevance_scores[:k]
    return sum(
        (2**rel - 1) / np.log2(i + 2)   # i+2 because positions are 1-indexed, log2(1+1)=1
        for i, rel in enumerate(relevance_scores)
    )

def ndcg_at_k(relevance_scores, k):
    dcg = dcg_at_k(relevance_scores, k)
    ideal_scores = sorted(relevance_scores, reverse=True)
    idcg = dcg_at_k(ideal_scores, k)
    return dcg / idcg if idcg > 0 else 0.0


# Actual ranking produced by the system (relevance labels in ranked order)
actual_ranking_relevance = [2, 0, 1, 2, 0]   # e.g., highly relevant result buried at position 4

ndcg = ndcg_at_k(actual_ranking_relevance, k=5)
print(f"NDCG@5: {ndcg:.4f}")

# Compare to a better ranking with the same relevant items, better ordered
better_ranking_relevance = [2, 2, 1, 0, 0]
ndcg_better = ndcg_at_k(better_ranking_relevance, k=5)
print(f"NDCG@5 (better ordering): {ndcg_better:.4f}")
```

### Hybrid Search Architecture

### Combining Lexical and Semantic Retrieval

Given their complementary strengths, production search systems typically retrieve candidates from both BM25 and semantic search in parallel, then merge and re-rank the combined candidate set.

Query
  │
  ├──────────────► BM25 Search ──────► Top-N lexical candidates
  │
  └──────────────► Semantic Search ──► Top-N semantic candidates
                                              │
                              Merge (deduplicate by document ID)
                                              │
                    Combined candidate set (union of both)
                                              │
                          LTR Ranking Model (re-ranks using
                          BOTH bm25_score and semantic_score
                          as features, plus other signals)
                                              │
                                    Final ranked results

### Score Fusion Approaches

Reciprocal Rank Fusion (RRF) — a simple, robust method for combining rankings from different retrieval systems without needing to calibrate their raw scores against each other (BM25 scores and cosine similarities are on entirely different scales):

```py
$$RRF(d) = \sum_{\text{system}} \frac{1}{k + \text{rank}_{\text{system}}(d)}$$
```

```py
def reciprocal_rank_fusion(ranked_lists, k=60):
    """
    ranked_lists: list of ranked document ID lists, one per retrieval system
    e.g., [bm25_ranked_ids, semantic_ranked_ids]
    """
    scores = {}
    for ranked_list in ranked_lists:
        for rank, doc_id in enumerate(ranked_list, start=1):
            scores[doc_id] = scores.get(doc_id, 0) + 1 / (k + rank)

    fused_ranking = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    return fused_ranking


bm25_results = ["doc_A", "doc_C", "doc_B", "doc_E"]
semantic_results = ["doc_B", "doc_D", "doc_A", "doc_C"]

fused = reciprocal_rank_fusion([bm25_results, semantic_results])
for doc_id, score in fused:
    print(f"{doc_id}: {score:.4f}")
# doc_A and doc_B, appearing near the top of BOTH lists, get boosted
# above documents that only one system ranked highly
```

Learned fusion (LTR-based) — rather than a fixed formula like RRF, feed both retrieval systems' raw scores (and any other features) as inputs to a Learning to Rank model, letting the model learn the optimal weighting empirically from labeled relevance data. This is generally the higher-quality approach when sufficient training data exists, while RRF is a strong, zero-training baseline.

### Case Study: E-commerce Search

### Applying Chapter 97's Framework

1. Requirements. Millions of products, query volume that spikes heavily during sales events, latency budget typically under 200ms for the full search-to-results experience, and results must respect real-time inventory (never show an out-of-stock item as a top result without clear labeling).

2. Success Metrics. Business metric: search-to-purchase conversion rate, revenue per search. ML metric: NDCG against human-labeled relevance judgments, but explicitly validated against the business metric via A/B testing — a ranking that improves NDCG but doesn't move conversion suggests the relevance labels don't fully capture what actually drives purchases.

3. Data Strategy. Query logs, click-through data, and purchase data are abundant implicit signals; explicit relevance judgments (human raters scoring query-result pairs) are expensive but valuable for LTR training and NDCG evaluation, typically collected for a sample of high-volume queries rather than exhaustively.

4. Model Selection. Hybrid retrieval (BM25 + semantic) for candidate generation, exactly as detailed above — BM25 handles exact product name/SKU queries well, semantic search handles descriptive/exploratory queries ("cozy warm blanket for winter"). A gradient-boosted LTR model (pointwise or pairwise) re-ranks the merged candidates, incorporating business-relevant features beyond pure text relevance: price, ratings, in-stock status, historical conversion rate for this product.

5. System Architecture.

Offline (batch):
  Product catalog -> BM25 inverted index + semantic embeddings -> ANN index
  Query logs + purchases -> LTR training data -> Retrain ranking model periodically

Online (per query):
  Query -> [BM25 search] + [Semantic search] in parallel
        -> Merge candidates (RRF or simple union)
        -> LTR re-ranking (text relevance + price + popularity + inventory + personalization)
        -> Business rule layer (boost sponsored listings, filter out-of-stock, apply diversity)
        -> Final results page

6. Scalability & Trade-offs. The precision-vs-latency trade-off is central here: retrieval (BM25 + ANN) must stay fast even under sale-event traffic spikes, which motivates keeping the candidate set retrieval stage cheap and pushing the more expensive LTR computation to only the merged, much smaller candidate set — the same two-stage pattern reapplied.

7. Monitoring. Track NDCG on a held-out labeled query set over time (catching ranking model degradation), monitor zero-result-rate (queries returning nothing, a direct, measurable failure), and watch for query latency percentiles (p50/p95/p99) especially during traffic spikes.

### Common Mistakes

Assuming semantic search should fully replace lexical search. For exact-match-critical queries (product codes, model numbers, brand names), BM25 often outperforms semantic search — the two are complementary, not a strict upgrade path from lexical to semantic.

Ignoring document length normalization. Without BM25's length normalization (or an equivalent), longer documents systematically score higher purely by containing more words, not because they're more relevant — a subtle but real bias in naive term-frequency scoring.

Evaluating ranking quality with accuracy or simple precision instead of a rank-aware metric. A ranking that places the single most relevant result at position 10 instead of position 1 is a serious failure that accuracy/precision alone won't capture — NDCG (or similar rank-aware metrics) is essential for meaningfully evaluating ranked output.

Optimizing purely for click-through rate in search ranking. As with recommendation (Chapter 98), CTR-only optimization can favor clickbait-style titles/positioning over results that genuinely satisfy the query — search-specific business metrics (conversion, task completion) should anchor the ML metric.

Not handling the zero-results case explicitly. A query that returns nothing is often a worse experience than a query that returns imperfect results — production systems typically need explicit fallback logic (query relaxation, spelling correction, broader category suggestions) for this case.

### Interview Questions

### Beginner Level

What is the difference between retrieval and ranking in a search pipeline?

Retrieval finds a candidate set of documents that might be relevant to a query, optimized for recall (not missing relevant documents) using a fast method over the full corpus. Ranking then orders that smaller candidate set by relevance, optimized for precision, typically using a more expensive model that would be too slow to run over the entire corpus directly.

What problem does BM25's term frequency saturation solve?

Without saturation, a document repeating a query term many times would score proportionally higher no matter how many repetitions occurred, even though additional repetitions beyond a point provide diminishing evidence of genuine relevance (and can indicate keyword stuffing rather than quality). BM25's k1 parameter caps this effect, so scores level off rather than growing unboundedly with term frequency.

Why can semantic search find relevant results that BM25 misses?

BM25 matches based on exact (or stemmed) term overlap between query and document — it has no notion of meaning. Semantic search uses dense embeddings that capture meaning, so a query and a document can be judged relevant even when they share no exact vocabulary, as long as their embeddings are close in the learned semantic space (e.g., "affordable running shoes" matching "budget-friendly athletic sneakers").

### Intermediate Level

Explain the difference between pointwise, pairwise, and listwise Learning to Rank approaches.

Pointwise treats ranking as independent regression/classification on each (query, document) pair, predicting an absolute relevance score and sorting by it — simple but doesn't directly optimize relative ordering. Pairwise trains on pairs of documents for the same query, learning which of two should rank higher — this more directly targets relative order, which is closer to the actual ranking objective. Listwise optimizes an entire ranked list's ordering directly against a ranking metric like NDCG — most aligned with the true objective, but most complex to implement and train.

Why is NDCG preferred over simple accuracy or precision for evaluating search ranking quality?

Accuracy and precision treat all correct/relevant results equally regardless of position, but in a ranked list, position matters enormously — a relevant result buried at position 10 provides far less value to a user than the same result at position 1, since most users don't scroll that far. NDCG explicitly discounts the contribution of relevant results by their position (via the logarithmic discount), directly rewarding rankings that place the most relevant results near the top, which is what actually matters for the user experience.

Why does Reciprocal Rank Fusion work well for combining BM25 and semantic search results despite their scores being on completely different scales?

RRF doesn't use the raw scores from either system at all — it only uses each document's rank position within each system's results list, which is directly comparable across systems regardless of how differently their underlying scores are calibrated (BM25 scores are unbounded and corpus-dependent; cosine similarities range from -1 to 1). This makes RRF a robust, zero-training way to combine heterogeneous ranking systems, at the cost of being less optimal than a learned fusion approach that could exploit more information than just rank position.

### Advanced Level

Design the offline/online split for a hybrid search system's indexing pipeline, and explain why re-embedding the entire catalog on every product update would be problematic.

Offline: BM25's inverted index and the ANN index for semantic embeddings should both be built/updated in batch — the inverted index can typically be updated incrementally as products change relatively cheaply, but re-embedding requires running every updated document through the embedding model and rebuilding (or incrementally updating) the ANN index. Re-embedding the entire catalog on every single product update would be wasteful and slow at scale (millions of products, most of which didn't change) — the practical pattern is to only re-embed and re-index documents that actually changed, batching these updates periodically (e.g., every few hours) rather than synchronously per-update, accepting a small amount of embedding staleness in exchange for dramatically lower computational cost — directly mirroring the batch/real-time trade-off from Chapter 97.

A search system shows strong NDCG scores in offline evaluation, but an A/B test shows no improvement (or a slight decrease) in actual conversion rate. Diagnose possible causes.

Several possibilities: the offline relevance labels (used to compute NDCG) may not actually correlate well with what drives purchases — a result can be topically "relevant" to a query while being a poor purchase candidate (out of stock, poor reviews, mismatched price point) that the relevance labeling process didn't capture; the offline evaluation query set may not represent the true production query distribution (e.g., overrepresenting well-formed queries while underrepresenting the messy, ambiguous queries that dominate real traffic); or the improved ranking might be correct in isolation but interacts poorly with other page elements (e.g., sponsored listings, filters) not present in the offline evaluation setup. This gap is exactly why production search systems treat offline metrics like NDCG as a useful proxy and gate for shipping candidates, but rely on A/B testing against the real business metric as the actual ground truth for whether a ranking change should ship.

How would you design the LTR feature set for an e-commerce ranking model to avoid a feedback loop where already-popular products get recommended more, further entrenching their popularity regardless of true relevance?

Include popularity/historical CTR as a feature but be deliberate about not letting it dominate the model's learned importance — techniques include position-debiasing the training data (since higher-ranked positions get more clicks regardless of true relevance, a naive model trained on raw click data will learn to just prefer whatever was previously ranked highly, a self-reinforcing loop), incorporating randomized exploration into a fraction of live traffic to generate less biased training signal (the same exploration/exploitation principle from Chapter 98), and explicitly monitoring ranking diversity/coverage metrics in production (not just NDCG or conversion) to detect if the catalog of frequently-surfaced products is narrowing over time — the core design principle is recognizing that naively training on your own system's past output creates exactly the kind of feedback loop discussed in Chapter 97's data strategy section, requiring deliberate architectural countermeasures rather than assuming more/better data alone will fix it.

### Practical Exercises

Exercise 1: Extend the BM25 class in this chapter to support multi-word queries with different term weightings (e.g., allowing a query to specify that certain terms are more important), and test it on the example corpus.

Exercise 2: Using the semantic_search function, construct 5 query/document pairs where semantic search should clearly outperform BM25 (synonym-heavy, paraphrased) and 5 where BM25 should clearly outperform semantic search (exact codes, rare proper nouns) — verify your predictions by running both methods.

Exercise 3: Implement the reciprocal_rank_fusion function's output verification: given two ranked lists where one document appears at rank 1 in both lists, mathematically confirm it receives the highest fused score compared to a document appearing only in one list.

Exercise 4: Using the ndcg_at_k function, construct three different orderings of the same 5 relevance-labeled documents (best possible order, a reasonable order, and a poor order) and compare their NDCG@5 scores to build intuition for how the metric responds to ranking quality.

Exercise 5: Write a short design note (4-5 sentences) proposing what LTR features you would add to the e-commerce case study's ranking model beyond the ones mentioned in this chapter, and justify why each addition would plausibly improve conversion, not just topical relevance.

### Mini Project: Hybrid Search Engine (BM25 + Semantic + RRF)

```py
# hybrid_search_engine.py
# Combines BM25 lexical search and semantic embedding search via
# Reciprocal Rank Fusion — the complete hybrid pattern from this chapter

import math
import numpy as np
from collections import Counter

class BM25:
    def __init__(self, tokenized_corpus, k1=1.5, b=0.75):
        self.corpus = tokenized_corpus
        self.k1, self.b = k1, b
        self.doc_lengths = [len(doc) for doc in tokenized_corpus]
        self.avgdl = sum(self.doc_lengths) / len(tokenized_corpus)
        self.doc_freqs = [Counter(doc) for doc in tokenized_corpus]
        self.n_docs = len(tokenized_corpus)
        self.idf = self._compute_idf()

    def _compute_idf(self):
        df = Counter()
        for doc in self.corpus:
            for term in set(doc):
                df[term] += 1
        return {t: math.log((self.n_docs - f + 0.5) / (f + 0.5) + 1) for t, f in df.items()}

    def score(self, query_terms, doc_idx):
        doc_freq, doc_len = self.doc_freqs[doc_idx], self.doc_lengths[doc_idx]
        score = 0.0
        for term in query_terms:
            if term not in doc_freq:
                continue
            f = doc_freq[term]
            idf = self.idf.get(term, 0)
            denom = f + self.k1 * (1 - self.b + self.b * doc_len / self.avgdl)
            score += idf * (f * (self.k1 + 1)) / denom
        return score

    def rank(self, query_terms):
        scores = [(i, self.score(query_terms, i)) for i in range(self.n_docs)]
        scores.sort(key=lambda x: x[1], reverse=True)
        return [doc_idx for doc_idx, _ in scores if _ > 0]


class MockSemanticEmbedder:
    """
    Simplified stand-in for a real sentence embedding model.
    Uses word-overlap-weighted random vectors so semantically similar
    (word-overlapping) sentences land closer together — for demonstration
    without requiring a real embedding model download.
    """
    def __init__(self, dim=32):
        self.dim = dim
        self.word_vectors = {}

    def _get_word_vector(self, word):
        if word not in self.word_vectors:
            np.random.seed(abs(hash(word)) % (2**32))
            self.word_vectors[word] = np.random.normal(0, 1, self.dim)
        return self.word_vectors[word]

    def embed(self, tokens):
        vectors = [self._get_word_vector(t) for t in tokens]
        embedding = np.mean(vectors, axis=0)
        return embedding / (np.linalg.norm(embedding) + 1e-8)


class HybridSearchEngine:
    def __init__(self, tokenized_corpus, raw_corpus):
        self.raw_corpus = raw_corpus
        self.bm25 = BM25(tokenized_corpus)
        self.embedder = MockSemanticEmbedder()
        self.doc_embeddings = np.array([self.embedder.embed(doc) for doc in tokenized_corpus])

    def semantic_rank(self, query_tokens):
        query_emb = self.embedder.embed(query_tokens)
        similarities = self.doc_embeddings @ query_emb
        ranked = np.argsort(similarities)[::-1]
        return [int(i) for i in ranked]

    def reciprocal_rank_fusion(self, ranked_lists, k=60):
        scores = {}
        for ranked_list in ranked_lists:
            for rank, doc_id in enumerate(ranked_list, start=1):
                scores[doc_id] = scores.get(doc_id, 0) + 1 / (k + rank)
        return sorted(scores.items(), key=lambda x: x[1], reverse=True)

    def search(self, query, top_k=5):
        query_tokens = query.lower().split()

        bm25_ranking = self.bm25.rank(query_tokens)
        semantic_ranking = self.semantic_rank(query_tokens)

        fused = self.reciprocal_rank_fusion([bm25_ranking, semantic_ranking])

        results = []
        for doc_id, score in fused[:top_k]:
            results.append({
                "document": " ".join(self.raw_corpus[doc_id]),
                "fused_score": round(score, 5),
                "in_bm25_top": doc_id in bm25_ranking[:top_k],
                "in_semantic_top": doc_id in semantic_ranking[:top_k],
            })
        return results


def main():
    raw_corpus = [
        "wireless bluetooth headphones with active noise cancellation".split(),
        "wired gaming headset with built in microphone".split(),
        "portable bluetooth speaker waterproof design".split(),
        "noise cancelling wireless earbuds ideal for running".split(),
        "mechanical gaming keyboard with rgb backlighting".split(),
        "over ear studio headphones for audio professionals".split(),
    ]

    engine = HybridSearchEngine(raw_corpus, raw_corpus)

    queries = [
        "wireless noise cancelling headphones",
        "gaming accessories with rgb",
    ]

    for query in queries:
        print(f"\n{'='*70}")
        print(f"  QUERY: '{query}'")
        print(f"{'='*70}")
        results = engine.search(query, top_k=4)
        for i, result in enumerate(results, 1):
            flags = []
            if result["in_bm25_top"]:
                flags.append("BM25")
            if result["in_semantic_top"]:
                flags.append("Semantic")
            print(f"{i}. [{result['fused_score']:.5f}] ({', '.join(flags) or 'fusion-only'}) "
                  f"{result['document']}")


if __name__ == "__main__":
    main()
```

What this project teaches:

- A complete, working hybrid search pipeline — BM25 and semantic retrieval running independently, then merged via RRF, exactly matching the architecture diagram earlier in this chapter

- Direct visibility (via the in_bm25_top/in_semantic_top flags) into which retrieval method surfaced each result, reinforcing that the two methods genuinely find different things

- A foundation directly extensible into the LTR re-ranking stage also covered in this chapter, for anyone wanting to complete the full pipeline

### Chapter Summary

- Search's retrieval-then-ranking pipeline mirrors Chapter 97's two-stage pattern: retrieval optimizes for recall, ranking optimizes for precision

- BM25 remains the industry-standard lexical ranking function, improving on raw TF-IDF with term frequency saturation and document length normalization

- Semantic search matches on meaning via dense embeddings, capturing synonyms and paraphrases that lexical search misses, but can underperform on exact-match-critical queries (SKUs, model numbers)

- Learning to Rank combines many relevance signals into a trained ranking model, via pointwise (simplest), pairwise (relative ordering), or listwise (most aligned with the true objective) training paradigms

- NDCG is the standard rank-aware evaluation metric, rewarding relevant results near the top of a ranked list more than the same results buried lower

- Hybrid search combines lexical and semantic retrieval, merged via Reciprocal Rank Fusion (simple, zero-training) or a learned LTR fusion (higher quality, requires training data)

- Production e-commerce search requires explicit handling of business signals (inventory, price, popularity) beyond pure text relevance, and must be validated against business metrics via A/B testing, not offline metrics alone

### Cheat Sheet

# BM25 formula (conceptual)
score = IDF(term) * (freq * (k1+1)) / (freq + k1 * (1 - b + b * doc_len/avgdl))
# k1 controls term frequency saturation; b controls length normalization

# Semantic search
query_embedding = embed(query)
similarity = cosine_similarity(query_embedding, doc_embeddings)

# LTR paradigms
Pointwise:  predict absolute relevance score per (query, doc) pair
Pairwise:   predict which of two docs should rank higher
Listwise:   optimize the full ranked list against NDCG directly

# NDCG
DCG@k  = sum((2^rel_i - 1) / log2(i+1))  for i in ranked positions 1..k
NDCG@k = DCG@k / IDCG@k   (IDCG = DCG of the ideal/perfect ranking)

# Reciprocal Rank Fusion
RRF(doc) = sum over systems of  1 / (k + rank_in_that_system(doc))

# Hybrid search pipeline
BM25 candidates + Semantic candidates -> RRF or LTR fusion -> re-rank -> results

### Revision Notes

- Retrieval = recall-optimized, fast, over the full corpus; Ranking = precision-optimized, over a small candidate set

- BM25 = TF-IDF + term frequency saturation (k1) + document length normalization (b)

- Semantic search catches synonyms/paraphrases; BM25 catches exact codes/names/SKUs — complementary, not a strict replacement

- Pointwise LTR = simplest, doesn't directly optimize ordering; Pairwise = relative ordering; Listwise = full list, most aligned but most complex

- NDCG discounts relevant results by position — rank-aware, unlike plain accuracy/precision

- RRF combines rankings using rank position only (not raw scores) — robust to incomparable score scales

- Offline metrics (NDCG) are a proxy; A/B testing against business metrics (conversion) is the real validation

- Position bias in click data can create feedback loops in LTR training — needs explicit debiasing or exploration

### Recommended Free Resources

- Robertson & Zaragoza, "The Probabilistic Relevance Framework: BM25 and Beyond": https://www.microsoft.com/en-us/research/publication/the-probabilistic-relevance-framework-bm25-and-beyond/

- Elasticsearch — BM25 documentation and practical guide: https://www.elastic.co/guide/en/elasticsearch/reference/current/index-modules-similarity.html

- Sentence-Transformers Documentation (semantic search): https://www.sbert.net

- Cormack, Clarke, Buettcher, "Reciprocal Rank Fusion" (original RRF paper): https://plg.uwaterloo.ca/~gvcormac/cormacksigir09-rrf.pdf

- Microsoft — "From RankNet to LambdaRank to LambdaMART" (LTR overview): https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/

- Eugene Yan — "System Design for Recommendations and Search": https://eugeneyan.com/writing/system-design-for-discovery/

### Assignment

Extend the Hybrid Search Engine mini project into a complete e-commerce search prototype:

- Replace the MockSemanticEmbedder with a real sentence embedding model (e.g., sentence-transformers) and re-run the example queries, comparing results to the mock version

- Add product metadata (price, in-stock status, popularity score) to each document, and implement a simple LTR-style re-ranking step (using GradientBoostingRegressor as in this chapter) that combines the RRF fused score with these business features

- Implement a zero-results fallback: if the hybrid search returns fewer than 3 results above a minimum score threshold, fall back to returning the most popular items in the catalog instead

- Compute NDCG@5 for at least 3 test queries, using manually assigned relevance labels (0/1/2) for each result, comparing BM25-only, semantic-only, and hybrid fused rankings

- Write a short report (5-6 sentences) on which retrieval method performed best for which types of queries in your test set, and connect your findings explicitly back to the lexical-vs-semantic trade-off table from this chapter

CHECKPOINT: Current Position: Part 13 → Chapter 99 Complete Next: Part 13 → Chapter 100: RAG System Design

Type "Continue" to proceed to Chapter 100.

