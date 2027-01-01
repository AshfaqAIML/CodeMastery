---
lesson_id: MACHINE-LEARNING-EXP13-L04
title: "Reducing Sparse and Very Wide Data"
chapter_id: MACHINE-LEARNING-EXP13
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 4
tags: "sparse-data,truncated-svd,random-projection,tfidf,text-features,high-dimensional"
---

# Reducing Sparse and Very Wide Data

## Why this matters

A text collection can contain tens of thousands of possible words. Each document uses only a small fraction of them, so most values in a document-by-word matrix are zero.

This is a **sparse representation**. It is efficient because it stores the non-zero values and their locations instead of allocating memory for every possible word in every document.

Some dimensionality reduction methods centre the full data matrix, which can turn a sparse matrix into a dense one. That can remove the memory advantage and make a large task impractical.

This lesson introduces two methods that can work well with wide sparse data: TruncatedSVD and random projection.

![Sparse high-dimensional features can be compressed into a smaller dense representation without first constructing a full dense input matrix.](./04-sparse-to-compact-representation.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why text and one-hot encoded datasets are often sparse.
- Describe why ordinary centred PCA can be inconvenient for sparse matrices.
- Explain how TruncatedSVD reduces a sparse feature matrix.
- Describe random projection as a distance-preserving approximation.
- Compare the output size and memory implications of the two methods.
- Avoid densifying a wide sparse matrix unnecessarily.
- Explain why downstream quality must be checked after reduction.

## Prerequisites

You should understand sparse and dense matrices from Lesson 1, and the idea of feature extraction from Lesson 2. Basic knowledge of text tokenisation and TF-IDF is useful but not required.

## Sparse text features

A vocabulary may contain 50,000 terms, but a short document uses only a small subset. In a term-document matrix, most entries are zero.

**TF-IDF (Term Frequency–Inverse Document Frequency)** is one way to represent documents numerically. It gives each document a weight for each term, based on how often the term appears and how informative it is across the document collection.

A wide TF-IDF matrix can have many rows and columns, but very few non-zero values in each row. Keeping it sparse saves memory.

## Why TruncatedSVD rather than ordinary PCA?

PCA typically centres the input by subtracting feature means. Centring a sparse matrix can turn many zeros into non-zero negative values, producing a dense matrix.

**Truncated Singular Value Decomposition (TruncatedSVD)** finds a lower-dimensional representation using a truncated decomposition without requiring the same centring step. It is therefore commonly used with sparse text features.

The resulting components are still combinations of the original vocabulary features. Their meaning can be explored by inspecting the largest positive and negative component weights.

TruncatedSVD is sometimes called latent semantic analysis when applied to text. It can capture patterns of term co-occurrence, but it does not automatically understand word meaning the way a language model does.

![TruncatedSVD approximates the sparse term matrix with a small number of latent directions.](./04-truncated-svd-latent-directions.svg)

## Random projection

**Random projection** multiplies the input representation by a random matrix to reduce its dimension. Under suitable conditions, pairwise distances can be approximately preserved with high probability. This idea is connected to the Johnson–Lindenstrauss lemma.

Random projection does not learn component directions from the dataset in the same way PCA or TruncatedSVD does. It uses a random mapping with a chosen output dimension.

The method can be computationally attractive, but a projected feature no longer has a direct human-readable meaning. The approximation quality depends on the target dimension and the data.

## Compare TruncatedSVD and random projection on sparse text

The corpus below is small and deliberately constructed for a reproducible demonstration. A real project should use a sufficiently large and representative collection of documents.

~~~bash
python -m pip install numpy scipy scikit-learn
~~~

~~~python
import numpy as np

from sklearn.decomposition import TruncatedSVD
from sklearn.random_projection import SparseRandomProjection
from sklearn.feature_extraction.text import TfidfVectorizer

documents = [
    "machine learning models learn patterns from training data",
    "machine learning uses features and labels to train a model",
    "data science studies data using statistics and visualisation",
    "statistics describes uncertainty and variation in data",
    "computer vision analyses images with pixels and features",
    "image models can detect objects in a photograph",
    "natural language processing represents text with words",
    "text analytics studies documents and language patterns",
    "database systems store records and query structured data",
    "SQL queries retrieve records from relational tables",
    "neural networks learn numerical representations from examples",
    "deep learning uses layers and optimisation to fit networks",
    "anomaly detection identifies unusual sensor observations",
    "sensor data can reveal changes in machine behaviour",
    "dimensionality reduction compresses high dimensional features",
    "sparse matrices store mostly zero values efficiently",
]

vectorizer = TfidfVectorizer(
    stop_words="english",
    ngram_range=(1, 2),
)
X_sparse = vectorizer.fit_transform(documents)

print("Original shape:", X_sparse.shape)
print("Non-zero values:", X_sparse.nnz)
print("Density:", X_sparse.nnz / np.prod(X_sparse.shape))

# TruncatedSVD preserves sparse input during fitting.
svd = TruncatedSVD(
    n_components=5,
    random_state=42,
)
X_svd = svd.fit_transform(X_sparse)

# SparseRandomProjection accepts sparse input.
projection = SparseRandomProjection(
    n_components=5,
    random_state=42,
)
X_random = projection.fit_transform(X_sparse)

print("TruncatedSVD shape:", X_svd.shape)
print("Random projection shape:", X_random.shape)
print(
    "TruncatedSVD explained variance ratio sum:",
    svd.explained_variance_ratio_.sum(),
)
~~~

The original representation remains sparse. The reduced outputs have only five columns in this example. TruncatedSVD reports an explained-variance ratio; random projection is designed around approximate geometry rather than learned variance components.

## Compare distances carefully

A reduced representation should be assessed against the original task. For example:

- If the goal is document search, compare nearest-neighbour retrieval quality.
- If the goal is classification, compare validation performance with and without reduction.
- If the goal is visualisation, inspect whether local relationships remain useful.
- If the goal is anomaly detection, check whether the reduction removes rare but important signals.

Do not rely only on explained variance when using random projection. It does not optimise the same quantity as PCA.

## Practical memory note

A sparse input may be stored using a data array, an index array and row-pointer information. Its memory use depends on the number of non-zero entries and index format. A dense array instead allocates a value for every row-column pair.

Avoid:

~~~python
# Dangerous for a very wide sparse matrix:
# X_dense = X_sparse.toarray()
~~~

The line is shown only as a warning. Do not use it on a large matrix unless you have estimated memory requirements and deliberately need a dense output.

## Exercise

A corpus has 100,000 documents and 80,000 vocabulary terms. Each document uses about 100 terms.

1. Why is the matrix sparse?
2. Why can centring make ordinary PCA difficult on this representation?
3. What does TruncatedSVD produce?
4. How is random projection different from TruncatedSVD?
5. What downstream test would you use before deciding that the reduced representation is useful?

### Answer guidance

Only around 100 term entries per document are non-zero, so most matrix cells are zero. Centring subtracts a mean from every entry and can turn zeros into non-zero values. TruncatedSVD learns latent directions without requiring the same centring operation. Random projection uses a random mapping intended to approximately preserve distances. The downstream test depends on the purpose: retrieval quality, held-out predictive performance, neighbourhood preservation or anomaly detection sensitivity.

## Common mistakes

- **Converting the full sparse input to dense form.** This can require enormous memory.
- **Assuming TruncatedSVD is identical to centred PCA.** It does not perform the same centring operation.
- **Treating random projection components as interpretable topics.** The mapping is random and features are not learned semantic factors.
- **Using explained variance to evaluate random projection.** The methods optimise different properties.
- **Reducing features without testing the real task.** Compression can remove useful signals.
- **Treating the small demonstration corpus as a production benchmark.** It illustrates APIs, not real-world accuracy.

## Summary

Sparse high-dimensional data should remain sparse as long as practical. TruncatedSVD creates learned latent directions without requiring the same centring step as PCA, while random projection maps data into fewer dimensions using a random matrix with theoretical distance-preservation properties. Both can reduce wide representations, but usefulness must be checked against the downstream task.

## Key terminology

- **TF-IDF:** a document-term weighting method combining term frequency and inverse document frequency.
- **Sparse matrix:** a matrix containing mostly zero values.
- **TruncatedSVD:** a low-rank decomposition that can operate on sparse input without centring it.
- **Latent direction:** a learned axis combining information from original features.
- **Random projection:** dimensionality reduction using a random mapping.
- **Johnson–Lindenstrauss lemma:** a theoretical result showing that suitable random projections can approximately preserve pairwise distances.
- **Densification:** converting a sparse matrix into a dense matrix.
- **Downstream task:** the later analysis or model that uses the reduced representation.

## Knowledge check

1. Why is TF-IDF data commonly sparse?
2. Why can centring a sparse matrix create a dense matrix?
3. What is the key practical difference between PCA and TruncatedSVD for sparse text data?
4. Does random projection learn directions that maximise variance?
5. What must be checked after dimensionality reduction?

### Answers

1. Each document uses only a small subset of the vocabulary.
2. Subtracting non-zero feature means changes many zero entries into non-zero values.
3. TruncatedSVD can operate without the same centring step that makes PCA inconvenient for sparse input.
4. No. It uses a random mapping intended to preserve distances approximately.
5. The downstream objective, information loss and whether important relationships remain useful.

## Further reading

- scikit-learn, TruncatedSVD: https://scikit-learn.org/stable/modules/generated/sklearn.decomposition.TruncatedSVD.html
- scikit-learn, Random projection: https://scikit-learn.org/stable/modules/random_projection.html
- scikit-learn, Text feature extraction: https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction
