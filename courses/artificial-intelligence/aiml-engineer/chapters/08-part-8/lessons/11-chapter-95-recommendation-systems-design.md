---
lesson_id: AIML-ENGINEER-CH08-L11
title: "Recommendation Systems Design"
chapter_id: AIML-ENGINEER-CH08
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 29
order: 11
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-95-recommendation-systems-design"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Recommendation Systems Design

### Learning Objectives

By the end of this chapter you will be able to:

- Distinguish collaborative filtering, content-based filtering, and hybrid recommendation approaches

- Understand matrix factorization mathematically and implement it from scratch

- Understand two-tower neural architectures and why they dominate large-scale recommendation systems

- Reason about real-time versus batch recommendation trade-offs

- Design a complete recommendation system architecture for a Netflix/Spotify-style case study

- Answer recommendation system interview questions with practical and mathematical depth

### Introduction

Recommendation systems are one of the highest-value, most frequently asked ML system design topics — they power the core product experience at Netflix, Spotify, Amazon, YouTube, and virtually every consumer platform with more content than a user could browse manually. This chapter takes the general framework from Chapter 97 and applies it specifically to recommendation systems, going deep into the algorithms and architectural patterns that appear repeatedly in both production systems and interviews.

The throughline connecting this chapter to earlier material: recommendation is fundamentally a ranking problem built on learned representations — embeddings (Chapter 75), similarity search (Chapter 75's ANN algorithms), and the two-stage candidate generation + ranking pattern introduced in Chapter 97 all reappear here as the concrete architecture, not just abstract concepts.

### Types of Recommendation Systems

### The Three Foundational Approaches

Collaborative Filtering:
  "Users who liked what you liked also liked X"
  Relies purely on user-item interaction patterns — no content needed

Content-Based Filtering:
  "This item is similar in content/attributes to what you've liked before"
  Relies on item features (genre, description, embeddings) — no other users needed

Hybrid:
  Combines both — the standard approach in virtually every production system

### Collaborative Filtering

Collaborative filtering assumes that users who agreed in the past (rated/watched/bought similar things) will likely agree in the future. It comes in two flavors:

User-based CF — find users similar to the target user (based on interaction history), recommend items those similar users liked that the target user hasn't seen.

Item-based CF — find items similar to items the target user already liked (based on which users tend to interact with both), recommend those similar items. Item-based CF is generally more stable in production, since item-item similarities change more slowly over time than user-user similarities (a user's taste can shift day to day; an item's relationship to other items is comparatively stable).

```py
import numpy as np

def item_based_cf_recommend(user_item_matrix, target_user_idx, top_k=5):
    """
    Simplified item-based collaborative filtering.
    user_item_matrix: (num_users, num_items) — ratings or implicit interaction counts
    """
    # Item-item similarity via cosine similarity on the columns (items)
    item_vectors = user_item_matrix.T   # (num_items, num_users)
    norms = np.linalg.norm(item_vectors, axis=1, keepdims=True)
    normalized = item_vectors / (norms + 1e-8)
    item_similarity = normalized @ normalized.T   # (num_items, num_items)

    user_ratings = user_item_matrix[target_user_idx]
    rated_items = np.where(user_ratings > 0)[0]

    scores = np.zeros(user_item_matrix.shape[1])
    for item in rated_items:
        similar_items = item_similarity[item]
        scores += similar_items * user_ratings[item]

    scores[rated_items] = -np.inf   # Don't recommend already-rated items
    top_items = np.argsort(scores)[::-1][:top_k]
    return top_items


# Example: 5 users, 6 items, implicit interaction counts
user_item_matrix = np.array([
    [5, 3, 0, 0, 4, 0],
    [4, 0, 0, 3, 4, 0],
    [0, 0, 5, 4, 0, 3],
    [0, 3, 4, 0, 0, 5],
    [1, 0, 0, 5, 0, 4],
])

recommendations = item_based_cf_recommend(user_item_matrix, target_user_idx=0, top_k=3)
print(f"Recommended item indices: {recommendations}")
```

### Content-Based Filtering

Content-based filtering uses item attributes directly — genre, cast, text description embeddings (connecting directly to Chapter 67's TF-IDF and Chapter 75's dense embeddings) — to find items similar to what a user has previously engaged with.

```py
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

items = [
    "action adventure superhero movie with intense fight scenes",
    "romantic comedy about two strangers falling in love",
    "action thriller with car chases and espionage",
    "animated family film about friendship and courage",
    "superhero action movie with time travel elements",
]

vectorizer = TfidfVectorizer()
item_vectors = vectorizer.fit_transform(items)

item_similarity = cosine_similarity(item_vectors)

def content_based_recommend(liked_item_idx, top_k=2):
    similarities = item_similarity[liked_item_idx]
    similar_indices = np.argsort(similarities)[::-1]
    similar_indices = [i for i in similar_indices if i != liked_item_idx][:top_k]
    return similar_indices

# User liked item 0 (action/superhero movie)
recommendations = content_based_recommend(liked_item_idx=0, top_k=2)
print(f"Content-based recommendations for liking item 0: {recommendations}")
# Likely recommends items 2 and 4 — both share action/superhero themes
```

### Collaborative vs Content-Based — Trade-offs

The cold-start weakness shared by both approaches — for genuinely new users with zero history — is exactly why hybrid systems and fallback strategies (popularity-based defaults, onboarding preference surveys) are standard in production, not an edge case to handle later.

### Matrix Factorization

### The Core Idea

Matrix factorization assumes that the large, sparse user-item interaction matrix can be approximated as the product of two much smaller, dense matrices — a user embedding matrix and an item embedding matrix — such that multiplying a user's embedding by an item's embedding approximates that user's rating/preference for that item.

$$R \approx U \times V^T$$

Where R is the (num_users × num_items) interaction matrix, U is (num_users × k), and V is (num_items × k), with k (the embedding dimension) much smaller than the number of users or items.

Sparse Rating Matrix R (num_users x num_items)
      │
   Factorize into:
      │
User Embeddings U (num_users x k)   +   Item Embeddings V (num_items x k)
      │
Predicted rating for user i, item j:  R[i,j] ≈ U[i] · V[j]   (dot product)

### Why This Works: Latent Factors

The embedding dimensions learned by matrix factorization are latent factors — they aren't manually defined (unlike content-based features), but emerge purely from the interaction patterns. For a movie recommendation system, one learned dimension might implicitly capture "how much action vs. drama" without ever being explicitly labeled as such — the model discovers whatever dimensions best explain the observed rating patterns.

### Implementing Matrix Factorization from Scratch

```py
import numpy as np

class MatrixFactorization:
    """
    Simple matrix factorization via stochastic gradient descent,
    trained only on observed (non-zero) ratings.
    """
    def __init__(self, num_users, num_items, k=10, lr=0.01, reg=0.01):
        self.U = np.random.normal(0, 0.1, (num_users, k))
        self.V = np.random.normal(0, 0.1, (num_items, k))
        self.lr = lr
        self.reg = reg

    def predict(self, user_idx, item_idx):
        return self.U[user_idx] @ self.V[item_idx]

    def train(self, ratings, epochs=100):
        """ratings: list of (user_idx, item_idx, rating) tuples — only observed entries"""
        for epoch in range(epochs):
            total_loss = 0
            for user_idx, item_idx, rating in ratings:
                prediction = self.predict(user_idx, item_idx)
                error = rating - prediction

                # Gradient descent update with L2 regularization
                u_grad = error * self.V[item_idx] - self.reg * self.U[user_idx]
                v_grad = error * self.U[user_idx] - self.reg * self.V[item_idx]

                self.U[user_idx] += self.lr * u_grad
                self.V[item_idx] += self.lr * v_grad

                total_loss += error ** 2

            if (epoch + 1) % 20 == 0:
                print(f"Epoch {epoch+1} | MSE: {total_loss / len(ratings):.4f}")

    def recommend(self, user_idx, num_items, top_k=5, exclude_rated=None):
        scores = [self.predict(user_idx, item_idx) for item_idx in range(num_items)]
        if exclude_rated:
            for item_idx in exclude_rated:
                scores[item_idx] = -np.inf
        return np.argsort(scores)[::-1][:top_k]


# Simulated sparse ratings — only observed (user, item, rating) triples
ratings = [
    (0, 0, 5), (0, 1, 3), (0, 4, 4),
    (1, 0, 4), (1, 3, 3), (1, 4, 4),
    (2, 2, 5), (2, 3, 4), (2, 5, 3),
    (3, 1, 3), (3, 2, 4), (3, 5, 5),
    (4, 0, 1), (4, 3, 5), (4, 5, 4),
]

mf = MatrixFactorization(num_users=5, num_items=6, k=4, lr=0.05, reg=0.02)
mf.train(ratings, epochs=100)

rated_items_for_user_0 = {0, 1, 4}
recommendations = mf.recommend(user_idx=0, num_items=6, top_k=3,
                                 exclude_rated=rated_items_for_user_0)
print(f"\nRecommendations for user 0: {recommendations}")
```

### Handling Implicit Feedback

Explicit ratings (1-5 stars) are relatively rare in practice — most real-world data is implicit feedback: clicks, watch time, purchases, skips. Implicit feedback has no natural "negative" signal (a user not clicking an item doesn't necessarily mean they dislike it — they may simply not have seen it), which requires different loss formulations, most commonly treating all unobserved interactions as weak negative signal combined with a confidence weighting based on interaction strength (e.g., total watch time), an approach popularized by the Alternating Least Squares (ALS) implicit feedback formulation.

### Two-Tower Models

### Why Matrix Factorization Isn't Enough at Scale

Classic matrix factorization has a significant limitation: it can only represent users and items that existed in the training matrix — there's no natural way to incorporate side features (a user's age, device type, time of day; an item's genre, release date, text description) or to generate an embedding for a genuinely new user or item without retraining. Two-tower models solve this by replacing the simple embedding lookup with a full neural network per side.

### The Two-Tower Architecture

User Tower                              Item Tower
─────────────                           ─────────────
User features                           Item features
(ID, age, device,                       (ID, genre, text
 recent history, ...)                    description, ...)
      │                                        │
Neural Network                          Neural Network
(dense layers)                          (dense layers)
      │                                        │
User Embedding (k-dim)                  Item Embedding (k-dim)
      │                                        │
      └────────────── Dot Product ─────────────┘
                            │
                   Predicted affinity score

Each tower independently transforms its raw inputs into a fixed-size embedding, and the final score is simply the dot product (or cosine similarity) between the two embeddings — architecturally, this is directly analogous to CLIP's dual-encoder design from Chapter 64, just applied to users/items instead of images/text.

```py
import torch
import torch.nn as nn

class Tower(nn.Module):
    """A generic tower — used for both user and item sides"""
    def __init__(self, input_dim, hidden_dim=128, embed_dim=32):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(input_dim, hidden_dim),
            nn.ReLU(),
            nn.Linear(hidden_dim, hidden_dim),
            nn.ReLU(),
            nn.Linear(hidden_dim, embed_dim)
        )

    def forward(self, x):
        embedding = self.net(x)
        return nn.functional.normalize(embedding, dim=-1)   # L2-normalize for cosine similarity


class TwoTowerModel(nn.Module):
    def __init__(self, user_feature_dim, item_feature_dim, embed_dim=32):
        super().__init__()
        self.user_tower = Tower(user_feature_dim, embed_dim=embed_dim)
        self.item_tower = Tower(item_feature_dim, embed_dim=embed_dim)

    def forward(self, user_features, item_features):
        user_emb = self.user_tower(user_features)
        item_emb = self.item_tower(item_features)
        scores = (user_emb * item_emb).sum(dim=-1)   # Dot product per pair
        return scores, user_emb, item_emb


# Training with in-batch negative sampling — a standard, efficient training pattern
def train_step(model, user_features, item_features, optimizer):
    """
    user_features, item_features: (batch_size, feature_dim) — matched positive pairs
    Uses other items in the batch as negatives (in-batch negatives),
    directly analogous to CLIP's contrastive training from Chapter 64
    """
    optimizer.zero_grad()
    _, user_emb, item_emb = model(user_features, item_features)

    logits = user_emb @ item_emb.T   # (batch, batch) similarity matrix
    labels = torch.arange(user_features.shape[0])   # Diagonal = true matches

    loss = nn.functional.cross_entropy(logits, labels)
    loss.backward()
    optimizer.step()
    return loss.item()
```

### Why Two-Tower Models Dominate Large-Scale Recommendation

The critical operational advantage: because the two towers are independent (no interaction between them until the final dot product), all item embeddings can be precomputed offline and stored in a vector index (using the ANN techniques from Chapter 75). At serving time, only the user tower needs to run in real time — a single forward pass to get the user embedding, followed by an approximate nearest-neighbor search against the precomputed item index. This is exactly the two-stage candidate generation pattern from Chapter 97, with the two-tower model serving as the candidate generation stage.

OFFLINE (batch, run periodically):
  For every item -> Item Tower -> Item Embedding -> Store in ANN index (Chapter 75)

ONLINE (real-time, per request):
  User features -> User Tower -> User Embedding
                                        │
                          ANN search against precomputed item index
                                        │
                          Top-K candidate items (fast — approximate search)

### Real-time vs Batch Recommendations

### The Trade-off

Batch recommendations — precomputed periodically (e.g., nightly) for all users, stored and served directly from a lookup table at request time. Extremely fast to serve (no model inference at request time at all), but stale — a user's most recent behavior (what they just watched 5 minutes ago) isn't reflected until the next batch run.

Real-time recommendations — computed at request time, incorporating the user's very latest session behavior. Fresher and more responsive, but requires online model inference within the latency budget and more complex serving infrastructure.

### The Standard Production Resolution: A Hybrid Pipeline

Batch Layer (runs nightly/hourly):
  - Precompute item embeddings (expensive, changes slowly)
  - Precompute a baseline candidate list per user based on longer-term history
  - Update the ANN index

Real-time Layer (runs per-request):
  - Compute user embedding incorporating THIS SESSION's recent activity
  - ANN search against the batch-precomputed item index (fast)
  - Optional: lightweight re-ranking incorporating real-time signals
    (e.g., "don't show something they just skipped 30 seconds ago")

This hybrid pattern — expensive computation moved offline wherever possible, with only the minimum necessary computation happening in real time — is the same offline/online split scalability pattern introduced generally in Chapter 97, now applied concretely to recommendations.

### Handling Cold Start in a Hybrid System

```py
def get_recommendations(user_id, session_events, item_index, popularity_fallback):
    """
    Illustrates the layered fallback logic a production recommender typically needs.
    """
    user_history = get_user_history(user_id)   # From batch-computed user profile

    if not user_history and not session_events:
        # True cold start — brand new user, no signal at all yet
        return popularity_fallback.get_trending_items(top_k=20)

    if not user_history and session_events:
        # New user, but has SOME signal from the current session
        # Use session-based content similarity rather than collaborative signal
        return content_based_recommend_from_session(session_events, top_k=20)

    # Established user — full personalized pipeline
    user_embedding = compute_user_embedding(user_id, user_history, session_events)
    candidates = item_index.approximate_search(user_embedding, top_k=200)
    ranked = rerank_candidates(candidates, session_events)
    return ranked[:20]
```

### Case Study: Netflix/Spotify-like System

### Applying Chapter 97's Framework

1. Requirements. Hundreds of millions of users, tens of thousands to millions of items (movies/shows or songs), recommendations must feel responsive (sub-200ms for a homepage load), and freshness matters (a user's viewing session should influence what's shown next, not just yesterday's batch run).

2. Success Metrics. Business metric: watch time / listen time, retention, subscription renewal. ML metric: click-through rate on recommended items, but explicitly connected to downstream engagement (a clickbait recommendation that gets clicked but immediately abandoned is a failure the ML metric alone might miss — this is why many production systems optimize for a longer-horizon signal like "watched >70% of the episode," not just the click).

3. Data Strategy. Implicit feedback dominates (watches, skips, completion rate, replays) over explicit ratings. Feedback loop risk is significant: if the system only ever recommends popular items, it never learns whether niche items would have performed well for a given user — motivating deliberate exploration (Chapter 97's exploration-exploitation trade-off) in production.

4. Model Selection. Two-tower model for candidate generation (as detailed above), trained on implicit feedback with in-batch negatives. A second, more expensive ranking model (potentially a gradient-boosted tree or a deeper neural ranker incorporating many more features) re-ranks the few hundred candidates the two-tower model retrieves — the full two-stage pattern from Chapter 97.

5. System Architecture.

Batch Pipeline (nightly):
  User/Item feature engineering -> Two-Tower model training ->
  Item embeddings precomputed -> ANN index built (Chapter 75's HNSW/IVF)

Real-time Serving Pipeline (per request):
  User's recent session events -> User Tower (real-time inference) ->
  ANN search (candidate generation, ~200 candidates) ->
  Ranking model (re-ranks using richer features + real-time context) ->
  Business logic layer (diversity constraints, content availability, 
  already-watched filtering) -> Final recommendation list

6. Scalability & Trade-offs. ANN search trades small accuracy loss for massive speed gain at this scale (exact search over millions of items per request is infeasible within the latency budget). Caching is viable for the batch-precomputed candidate layer but not for the final personalized, session-aware ranking, which must happen per-request.

7. Monitoring. Track engagement metrics by recommendation slot position (are top-ranked items actually being watched?), monitor for feedback loop effects (is diversity of recommended content shrinking over time?), and watch for staleness in the batch layer if the pipeline fails silently.

### Common Mistakes

Optimizing purely for click-through rate. A system optimized only for clicks tends to favor clickbait-style items over genuinely satisfying recommendations — the business metric (watch time, retention) and the proxy ML metric (CTR) must be deliberately connected, exactly as emphasized in Chapter 97.

Ignoring the cold-start problem until it becomes a production issue. Every recommendation system needs an explicit, designed fallback for new users and new items from day one — treating this as a later refinement rather than a core requirement is a common and costly mistake.

Scoring every item for every user directly at request time. This doesn't scale past a small catalog — the two-stage candidate generation + ranking pattern exists specifically to avoid this, and proposing direct full-catalog scoring in an interview is a strong signal of not having internalized the scalability constraints.

Using only explicit ratings when implicit feedback is far more abundant. Explicit ratings are sparse and biased (people who bother to rate are not representative of all users) — most production systems lean heavily on implicit signals, with appropriate handling for their lack of true negative labels.

Never revisiting the exploration/exploitation balance. A system that always shows its current best guesses reinforces its own blind spots over time — this needs to be a deliberate, monitored design choice, not something left to emerge accidentally.

### Interview Questions

### Beginner Level

What is the difference between collaborative filtering and content-based filtering?

Collaborative filtering recommends items based on patterns in user-item interactions — "users similar to you liked X" — without needing any item metadata. Content-based filtering recommends items similar in content/attributes to what a user has previously liked, without needing data from other users. Collaborative filtering tends to find more serendipitous recommendations but struggles with cold start; content-based filtering handles new items well but tends toward less diverse, more surface-similar recommendations.

What is matrix factorization, and what does it produce?

Matrix factorization approximates a large, sparse user-item interaction matrix as the product of two smaller, dense matrices — a user embedding matrix and an item embedding matrix — such that the dot product of a user's and item's embeddings approximates their interaction/rating. It produces low-dimensional latent factor representations for both users and items, learned purely from interaction patterns rather than manually engineered features.

Why is the cold-start problem difficult for recommendation systems?

New users have no interaction history for collaborative filtering to use, and often no explicit preferences stated yet either, making personalization impossible from pure interaction-based methods. New items similarly have no interaction history, so collaborative filtering can't determine who might like them. This is why production systems typically need explicit fallback strategies — popularity-based defaults, onboarding surveys, content-based recommendations using item metadata — for these cases specifically.

### Intermediate Level

Why do two-tower models scale better than classic matrix factorization for large, real-world recommendation systems?

Two-tower models replace the fixed embedding lookup table (which can only represent users/items seen during training) with neural networks that transform arbitrary input features into embeddings, enabling them to generate embeddings for new users/items using their features without retraining. Critically, because the two towers only interact via a final dot product, item embeddings can be precomputed entirely offline and indexed for fast approximate search, meaning only the user tower needs to run at request time — this offline/online split is what makes two-tower models practical at massive scale, unlike architectures that require joint user-item computation for every prediction.

Explain how in-batch negative sampling works when training a two-tower model, and why it's used instead of explicitly sampling negative examples.

In-batch negative sampling treats every non-matching user-item pair within the same training batch as an implicit negative example — for a batch of N matched (positive) user-item pairs, the N×N similarity matrix has N true positives on the diagonal and N²-N implicit negatives off-diagonal, trained with a contrastive loss (directly analogous to CLIP's training in Chapter 64). It's used instead of explicit negative sampling because it's computationally efficient (negatives come "for free" from the batch, no separate sampling step needed) and because random in-batch items are usually genuinely irrelevant to a given user, making them reasonable negative examples.

Why does the recommendation industry generally lean on implicit feedback rather than explicit ratings for training?

Explicit ratings are sparse in most products — only a small, non-representative fraction of users bother to rate items — introducing significant selection bias. Implicit feedback (clicks, watch time, purchases, skips) is generated automatically at much higher volume by essentially all users, providing a far richer and less biased (though noisier and label-ambiguous) training signal. The trade-off is that implicit feedback has no clean negative label — a user not interacting with an item might mean disinterest, or simply that they never saw it — requiring different loss formulations than straightforward supervised regression on explicit ratings.

### Advanced Level

Design the interface between the batch and real-time layers in a hybrid recommendation system, and explain what could go wrong if the batch layer fails silently.

The batch layer periodically (e.g., nightly) computes and stores item embeddings and an updated ANN index, plus longer-term user profile embeddings; the real-time layer computes a session-aware user embedding at request time and queries the batch-built ANN index for candidates, then applies a real-time re-ranking step. If the batch layer fails silently — the nightly job errors out but doesn't alert anyone, and the serving layer simply continues querying the previous day's (now stale) index — users would receive recommendations based on increasingly outdated item embeddings and user profiles, degrading personalization quality gradually and invisibly, since the system would keep functioning (no errors, no downtime) while quietly serving worse recommendations. This is exactly why monitoring for pipeline staleness (last successful batch run timestamp, freshness of the index) needs to be an explicit, alerted metric, not just success/failure of individual job runs.

A recommendation system's engagement metrics are strong, but a stakeholder raises concern that the platform's content diversity is shrinking over time — fewer distinct items are getting recommended overall. Diagnose the likely cause and propose an architectural response.

This is a classic feedback loop symptom: if the system trains primarily on its own past recommendations' engagement data, items it has never shown (or shown rarely) never get a chance to generate positive engagement signal, so the model's confidence in already-popular items compounds over time while confidence in everything else stagnates or decays — the system is exploiting its current best guesses without exploring alternatives, exactly the exploration-exploitation trade-off from Chapter 97. An architectural response involves deliberately reserving a small fraction of recommendation slots for exploration (randomized or under-shown items, or a formal multi-armed bandit approach), tracking catalog coverage/diversity as an explicit monitored metric (not just engagement), and considering whether the training data collection process itself needs to incorporate randomized exposure (rather than only training on what the current system chose to show) to break the loop at its root cause rather than just patching the symptom at serving time.

How would you decide the embedding dimension k for a two-tower model in a production system, and what are the consequences of choosing it poorly?

The embedding dimension controls a direct trade-off: too small, and the embeddings lack the capacity to capture meaningful distinctions between users/items, leading to underfitting and poor recommendation quality (many genuinely different users/items get mapped to similar embeddings); too large, and beyond diminishing returns in quality, you pay increasing costs in ANN index memory/storage (which scales with embedding dimension × number of items, often in the millions), inference latency, and training time, with real risk of overfitting given the sparsity of interaction data relative to the larger parameter space. In practice this is tuned empirically — starting from a reasonable range (commonly 32-256 dimensions depending on catalog size and available data), evaluating recommendation quality (via offline metrics and eventually online A/B testing) against the embedding dimension, and explicitly weighing the marginal quality gain of a larger dimension against its concrete infrastructure cost at your system's actual scale — this cost-quality trade-off should be named explicitly in an interview answer, not treated as a value to guess.

### Practical Exercises

Exercise 1: Extend the MatrixFactorization class in this chapter to support a predict_for_new_user scenario using a simple average of similar users' embeddings, and discuss in your own words why this is still a fundamentally different (and weaker) capability than a two-tower model's ability to embed genuinely new users from features.

Exercise 2: Implement the in-batch negative sampling training loop for the TwoTowerModel class using synthetic random user/item feature tensors, and verify the loss decreases over training iterations.

Exercise 3: Using the item_based_cf_recommend function, construct a synthetic user_item_matrix where one item has very few interactions (simulating a colder item) and observe how its recommendation score compares to items with more interaction history.

Exercise 4: Write out, in your own words, the full offline/online data flow for a two-tower recommendation system, explicitly labeling which steps happen in batch versus real-time, and why each step is assigned to that layer.

Exercise 5: For the Netflix/Spotify case study in this chapter, write a short paragraph (4-5 sentences) proposing a specific metric you would track to detect the feedback-loop/diversity-shrinking problem described in this chapter's advanced interview question, and explain how you'd compute it from available interaction logs.

### Mini Project: Movie Recommendation System with Matrix Factorization and Cold-Start Fallback

```py
# movie_recommender.py
# A complete recommendation system combining matrix factorization with
# a popularity-based cold-start fallback — demonstrates the layered
# fallback logic real production systems require

import numpy as np

class MovieRecommender:
    def __init__(self, num_users, num_items, k=8, lr=0.05, reg=0.02):
        self.num_users = num_users
        self.num_items = num_items
        self.mf = MatrixFactorization(num_users, num_items, k, lr, reg)
        self.item_popularity = np.zeros(num_items)
        self.trained = False

    def fit(self, ratings, epochs=100):
        """ratings: list of (user_idx, item_idx, rating) tuples"""
        for _, item_idx, rating in ratings:
            self.item_popularity[item_idx] += rating   # Simple popularity proxy

        self.mf.train(ratings, epochs=epochs)
        self.trained = True

    def recommend(self, user_idx, rated_items=None, top_k=5, is_new_user=False):
        rated_items = rated_items or set()

        if is_new_user or user_idx >= self.num_users:
            # Cold start — fall back to popularity, exactly the layered
            # fallback pattern described in this chapter's hybrid system section
            print("[Cold start] Using popularity-based fallback.")
            scores = self.item_popularity.copy()
            for item in rated_items:
                scores[item] = -np.inf
            return np.argsort(scores)[::-1][:top_k]

        print("[Personalized] Using matrix factorization embeddings.")
        return self.mf.recommend(user_idx, self.num_items, top_k=top_k,
                                   exclude_rated=rated_items)


class MatrixFactorization:
    def __init__(self, num_users, num_items, k=10, lr=0.01, reg=0.01):
        self.U = np.random.normal(0, 0.1, (num_users, k))
        self.V = np.random.normal(0, 0.1, (num_items, k))
        self.lr = lr
        self.reg = reg

    def predict(self, user_idx, item_idx):
        return self.U[user_idx] @ self.V[item_idx]

    def train(self, ratings, epochs=100):
        for epoch in range(epochs):
            total_loss = 0
            for user_idx, item_idx, rating in ratings:
                prediction = self.predict(user_idx, item_idx)
                error = rating - prediction

                u_grad = error * self.V[item_idx] - self.reg * self.U[user_idx]
                v_grad = error * self.U[user_idx] - self.reg * self.V[item_idx]

                self.U[user_idx] += self.lr * u_grad
                self.V[item_idx] += self.lr * v_grad
                total_loss += error ** 2

            if (epoch + 1) % 25 == 0:
                print(f"  Epoch {epoch+1} | MSE: {total_loss / len(ratings):.4f}")

    def recommend(self, user_idx, num_items, top_k=5, exclude_rated=None):
        scores = np.array([self.predict(user_idx, i) for i in range(num_items)])
        if exclude_rated:
            for item_idx in exclude_rated:
                scores[item_idx] = -np.inf
        return np.argsort(scores)[::-1][:top_k]


def generate_synthetic_movie_ratings(num_users=20, num_items=15, num_ratings=150):
    """Simulates a realistic sparse rating matrix"""
    np.random.seed(42)
    ratings = []
    seen_pairs = set()

    while len(ratings) < num_ratings:
        u = np.random.randint(0, num_users)
        i = np.random.randint(0, num_items)
        if (u, i) in seen_pairs:
            continue
        seen_pairs.add((u, i))
        rating = np.random.randint(1, 6)
        ratings.append((u, i, rating))

    return ratings


def main():
    num_users, num_items = 20, 15
    ratings = generate_synthetic_movie_ratings(num_users, num_items, num_ratings=150)

    print("Training movie recommender on synthetic ratings...\n")
    recommender = MovieRecommender(num_users, num_items, k=6, lr=0.05, reg=0.02)
    recommender.fit(ratings, epochs=100)

    print(f"\n{'='*60}")
    print("  RECOMMENDATIONS FOR AN EXISTING USER")
    print(f"{'='*60}")
    existing_user_rated = {i for u, i, r in ratings if u == 0}
    recs = recommender.recommend(user_idx=0, rated_items=existing_user_rated, top_k=5)
    print(f"Recommendations for user 0: {recs}")

    print(f"\n{'='*60}")
    print("  RECOMMENDATIONS FOR A BRAND NEW (COLD-START) USER")
    print(f"{'='*60}")
    new_user_recs = recommender.recommend(user_idx=999, top_k=5, is_new_user=True)
    print(f"Recommendations for new user: {new_user_recs}")
    print("(Note: cold-start uses popularity fallback, not personalized embeddings)")


if __name__ == "__main__":
    main()
```

What this project teaches:

- Combining matrix factorization with an explicit, working cold-start fallback — not just describing the concept, but implementing the routing logic

- The concrete difference in behavior (and print output) between the personalized and fallback code paths, making the layered system design from this chapter tangible

- A foundation directly extensible toward the two-tower architecture also covered in this chapter, for anyone wanting to push the mini project further

### Chapter Summary

- Collaborative filtering uses interaction patterns alone; content-based filtering uses item attributes alone; production systems combine both as hybrids

- Matrix factorization approximates a sparse interaction matrix as the product of learned user and item embedding matrices, discovering latent factors purely from data

- Two-tower models generalize matrix factorization by replacing fixed embedding lookups with neural networks per side, enabling feature-based embeddings and, critically, offline precomputation of item embeddings for fast approximate search at serving time

- In-batch negative sampling trains two-tower models efficiently using a contrastive objective directly analogous to CLIP's training approach from Chapter 64

- Real-world systems use a hybrid batch/real-time architecture: expensive computation (item embeddings, ANN index) happens offline, while only user embedding computation and lightweight re-ranking happen at request time

- Cold start (both new users and new items) requires explicit, designed fallback strategies from the start — popularity-based defaults and content-based approaches are the standard mitigations

- The two-stage candidate generation (two-tower, recall-optimized) + ranking (richer model, precision-optimized) pattern from Chapter 97 is the concrete architecture underlying nearly all large-scale production recommendation systems

### Cheat Sheet

# Matrix factorization
R ≈ U @ V.T
predicted_rating(user, item) = U[user] · V[item]

# Two-tower architecture
user_embedding = UserTower(user_features)   # L2-normalized
item_embedding = ItemTower(item_features)   # L2-normalized
score = user_embedding · item_embedding

# In-batch negative training (contrastive, same pattern as CLIP)
logits = user_embeddings @ item_embeddings.T
loss = cross_entropy(logits, diagonal_labels)

# Hybrid serving architecture
OFFLINE: item embeddings -> ANN index (HNSW/IVF)
ONLINE:  user embedding (real-time) -> ANN search -> re-rank -> final list

# Cold-start fallback ladder
No history at all       -> popularity-based trending items
Some session signal only -> content-based on session events
Established user         -> full personalized two-tower + ranking pipeline

# Collaborative vs Content-based
Collaborative: needs interactions, no metadata, poor cold-start, serendipitous
Content-based: needs metadata, no interactions needed, handles new items, less diverse

### Revision Notes

- Item-based CF is generally more production-stable than user-based CF (item relationships change more slowly)

- Matrix factorization = learned latent factors from interaction data alone, no manual feature engineering

- Two-tower models = neural generalization of matrix factorization; independence between towers enables offline item embedding precomputation

- In-batch negatives = free, efficient negative sampling using other batch items — same idea as CLIP's contrastive loss

- Real-time layer should do the MINIMUM necessary work (user embedding + ANN search); push everything else offline

- Cold start needs explicit fallback logic for both new users AND new items, from day one of the design

- CTR alone is a risky optimization target — connect it explicitly to a longer-horizon business metric (watch time, retention)

- Feedback loops silently shrink recommendation diversity over time without deliberate exploration built into the system

### Recommended Free Resources

- Koren, Bell, Volinsky, "Matrix Factorization Techniques for Recommender Systems": https://ieeexplore.ieee.org/document/5197422

- Google's "Two-Tower Model" for Recommendation (research blog): https://research.google/pubs/

- Netflix Tech Blog — Recommendation systems architecture posts: https://netflixtechblog.com

- Spotify Engineering — "How Spotify Recommends"-style posts: https://engineering.atspotify.com

- Eugene Yan — "System Design for Recommendations and Search": https://eugeneyan.com/writing/system-design-for-discovery/

### Assignment

Extend the Movie Recommendation System mini project into a more complete design exercise:

- Add an item-based collaborative filtering fallback (using the item_based_cf_recommend function from earlier in this chapter) as a third tier in the cold-start ladder — specifically for a new user who has rated at least one item but not enough for matrix factorization to have learned a reliable embedding yet

- Implement a simple popularity-decay mechanism, where item_popularity is weighted by recency (recent ratings count more than old ones) rather than treating all historical ratings equally

- Write a short design document (300-500 words) describing how you would convert this offline, in-memory system into the two-tower + ANN production architecture from this chapter — be explicit about what would move to a batch pipeline versus stay in the real-time serving path

- Propose one concrete metric you would monitor in production to detect if the cold-start fallback is being triggered far more often than expected (which could indicate a data pipeline problem, not just genuinely new users)

- Connect your design document explicitly to at least 3 of the 6 trade-off axes from Chapter 97

CHECKPOINT: Current Position: Part 13 → Chapter 98 Complete Next: Part 13 → Chapter 99: Search and Ranking Systems

Type "Continue" to proceed to Chapter 99.

