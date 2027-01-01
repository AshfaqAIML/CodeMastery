---
lesson_id: MACHINE-LEARNING-EXP13-L03
title: "Nonlinear Embeddings: t-SNE and UMAP"
chapter_id: MACHINE-LEARNING-EXP13
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 3
tags: "tsne,umap,manifold-learning,nonlinear-embedding,visualisation,neighbourhoods"
---

# Nonlinear Embeddings: t-SNE and UMAP

## Why this matters

PCA finds straight directions that preserve as much input variance as possible. But real data can have curved or complicated structure. A collection of points may lie along a curved surface, or nearby groups may be connected in a way that a linear projection cannot show clearly.

**Nonlinear embedding methods** attempt to place high-dimensional examples into a lower-dimensional space while preserving selected relationships. t-SNE and UMAP are popular for exploratory visualisation.

Their plots can be useful, but they are easy to overinterpret. A colourful island in a two-dimensional embedding is not proof that the original data contains a separate natural category.

![Nonlinear embeddings arrange points to preserve selected neighbourhood relationships, not every original distance.](./03-neighbourhood-embedding.svg)

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why a nonlinear embedding may reveal structure that a linear PCA projection does not display.
- Describe t-SNE as a method focused on preserving local neighbourhood relationships.
- Explain the practical meaning of t-SNE perplexity and learning rate.
- Describe UMAP's neighbourhood-based graph approach at an introductory level.
- Identify limits of interpreting island sizes, gaps and global distances in an embedding.
- Compare embeddings across settings without treating one attractive plot as ground truth.

## Prerequisites

You should understand PCA, standardisation, pairwise distances and the purpose of dimensionality reduction. Revisit Chapter 7, Lesson 3 and Lesson 2 of this chapter.

## Linear versus nonlinear representations

PCA is a linear transformation. Each component is a weighted combination of the original features. It can rotate and compress the feature space, but it does not bend the coordinate system to follow a curved manifold.

A **manifold** is an idea from geometry: data may vary along a lower-dimensional curved structure even when it is recorded using many feature values. For example, a set of images may vary with pose or lighting in ways that follow a curved set of possibilities.

Nonlinear embedding methods try to preserve selected neighbourhood relationships as points are placed into two or three dimensions. They are usually used for visual exploration rather than as general-purpose replacements for the original feature matrix.

## t-SNE: preserve local neighbourhood relationships

**t-distributed Stochastic Neighbour Embedding (t-SNE)** converts similarities between high-dimensional examples into probabilities, then searches for a low-dimensional arrangement whose neighbourhood relationships better match those probabilities.

At a practical level, t-SNE tries to keep nearby examples near each other in the embedding. It is particularly useful for exploratory plots of complicated high-dimensional observations.

Important settings include:

- **Perplexity:** a parameter related to the effective neighbourhood size that t-SNE tries to model. It is not literally the number of clusters.
- **Learning rate:** controls the size of optimisation updates.
- **Initialisation:** determines the starting arrangement, commonly PCA or random coordinates.
- **Iteration limit:** determines how long the optimisation is allowed to run.

Different settings can produce different-looking maps. Run more than one plausible setting before giving an interpretation.

![t-SNE perplexity changes the neighbourhood scale used to construct the low-dimensional representation.](./03-tsne-perplexity-neighbourhoods.svg)

## What a t-SNE plot does not guarantee

Be careful with three common visual interpretations:

1. **Island size:** the area of a cluster in the plot is not a reliable estimate of how large or variable the original group is.
2. **Distance between islands:** global distances between well-separated islands may not correspond to global distances in the original feature space.
3. **Empty gaps:** visible separation can be influenced by the embedding objective and settings; it does not prove that a natural boundary exists.

t-SNE is stochastic and transductive in common implementations. In scikit-learn, the fitted TSNE object does not provide the same general-purpose `transform` workflow as PCA. It is therefore not a simple out-of-sample feature transformer for a production model.

## UMAP: graph-based neighbourhood preservation

**Uniform Manifold Approximation and Projection (UMAP)** builds a weighted graph that represents local neighbourhood relationships in the original space, then optimises a low-dimensional representation of that graph.

Two important settings are:

- **n_neighbors:** controls the approximate neighbourhood scale used to construct the graph.
- **min_dist:** influences how tightly points can pack together in the low-dimensional representation.

UMAP can often transform new examples after fitting, depending on the estimator and configuration, and may be more suitable than t-SNE when an embedding must be reused. However, its output still depends on representation, settings and random initialisation. A UMAP plot is also not a proof of true categories.

UMAP is provided by the separate `umap-learn` package. The core runnable example below uses scikit-learn's t-SNE so that it can be executed in the standard course environment. An optional UMAP example follows it.

## Compare t-SNE settings on handwritten digits

The digits dataset contains 64 pixel features. The example first reduces the features with PCA, which is a common preprocessing step before t-SNE for moderately high-dimensional numerical data. The nonlinear embedding is then run with several perplexity values.

The class labels are used only to colour the final plots. Neither PCA nor t-SNE receives the labels during fitting.

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

~~~python
import matplotlib.pyplot as plt

from sklearn.datasets import load_digits
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

digits = load_digits()
X = digits.data
y = digits.target

# Keep the demonstration manageable.
X, _, y, _ = train_test_split(
    X,
    y,
    train_size=800,
    stratify=y,
    random_state=42,
)

# PCA is fitted for this exploratory visualisation.
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

pca = PCA(
    n_components=30,
    svd_solver="full",
    random_state=42,
)
X_prepared = pca.fit_transform(X_scaled)

fig, axes = plt.subplots(1, 3, figsize=(15, 4))

for ax, perplexity in zip(axes, [5, 30, 50]):
    embedding = TSNE(
        n_components=2,
        perplexity=perplexity,
        learning_rate="auto",
        init="pca",
        max_iter=1000,
        random_state=42,
    ).fit_transform(X_prepared)

    scatter = ax.scatter(
        embedding[:, 0],
        embedding[:, 1],
        c=y,
        s=8,
        cmap="tab10",
    )
    ax.set_title(f"t-SNE perplexity={perplexity}")
    ax.set_xticks([])
    ax.set_yticks([])

fig.colorbar(scatter, ax=axes, label="Digit label")
fig.suptitle("t-SNE embeddings: labels used for colour only")
plt.tight_layout()
plt.show()
~~~

Compare whether local groups remain recognisable across settings. Do not select the setting only because it produces the clearest islands.

## Optional UMAP experiment

Install UMAP separately:

~~~bash
python -m pip install umap-learn
~~~

~~~python
import umap

umap_embedding = umap.UMAP(
    n_neighbors=20,
    min_dist=0.15,
    n_components=2,
    random_state=42,
).fit_transform(X_prepared)

plt.figure(figsize=(7, 5))
plt.scatter(
    umap_embedding[:, 0],
    umap_embedding[:, 1],
    c=y,
    s=8,
    cmap="tab10",
)
plt.title("UMAP embedding of the prepared digit features")
plt.xticks([])
plt.yticks([])
plt.tight_layout()
plt.show()
~~~

This optional block requires `umap-learn`, which is not part of scikit-learn itself. Record the package version and settings when sharing a result.

## Use embeddings for exploration, not as unquestioned truth

A nonlinear embedding may help you:

- Spot possible subgroups that need further investigation.
- Notice examples that do not appear near other observations.
- Communicate complex data visually.
- Select examples for human review.

But the embedding coordinates are newly constructed. If an anomaly detector is meant to work in the original feature space, do not automatically train it on a two-dimensional t-SNE map. The map may distort global distance and discard information.

Before interpreting a plot, inspect the original features, compare multiple settings, check the effect of random initialisation and use independent information where possible.

## Exercise

Two t-SNE plots of the same dataset show similar local groups but very different distances between the groups. A colleague concludes that one plot proves the groups are much more separate.

1. Why is that conclusion unsafe?
2. What does perplexity influence?
3. Why should island area not be treated as cluster size?
4. What does UMAP's `n_neighbors` influence?
5. Why is a t-SNE map not automatically a suitable feature space for anomaly detection?

### Answer guidance

t-SNE focuses on local neighbourhood structure and does not guarantee faithful global distances. Perplexity influences the neighbourhood scale. Island area is shaped by the embedding and does not directly measure the size or variance of an original group. UMAP's `n_neighbors` influences the scale of neighbourhoods used in graph construction. A visual embedding can distort global geometry and discard information important for anomaly scoring.

## Common mistakes

- **Treating t-SNE islands as proven clusters.** A visual separation is a hypothesis to investigate.
- **Interpreting global distances literally.** t-SNE focuses on local relationships.
- **Assuming perplexity equals cluster count.** It is a neighbourhood-scale parameter.
- **Comparing plot coordinates across independent runs as though axes align.** The embedding can rotate, reflect or rearrange.
- **Using embedding area as a group-size estimate.** Area is not a faithful summary of original variation.
- **Using a visual embedding automatically as detector input.** The embedding may discard anomalies or distort distances.

## Summary

t-SNE and UMAP create nonlinear low-dimensional embeddings that emphasise selected neighbourhood relationships. Their visualisations can reveal possible structure that PCA does not show, but the maps are parameter-sensitive and should not be overinterpreted. Compare plausible settings, inspect original features and treat embeddings as exploratory evidence rather than proof of natural categories.

## Key terminology

- **Nonlinear embedding:** a lower-dimensional representation constructed to preserve selected relationships in a potentially nonlinear way.
- **Manifold:** a lower-dimensional structure that may be curved within a higher-dimensional feature space.
- **t-SNE:** a stochastic embedding method focused on local neighbourhood relationships.
- **Perplexity:** a t-SNE setting related to the neighbourhood scale.
- **UMAP:** a graph-based nonlinear embedding method.
- **n_neighbors:** a UMAP setting controlling the local neighbourhood scale.
- **min_dist:** a UMAP setting influencing how closely points can pack in the embedding.
- **Transductive method:** a method whose fitted representation is tied to the dataset used to construct it rather than offering a simple general-purpose transform for arbitrary new inputs.

## Knowledge check

1. Why can nonlinear embedding show patterns not obvious in PCA?
2. What kind of relationships does t-SNE focus on?
3. Name two things that should not be inferred directly from t-SNE island layout.
4. How does UMAP represent neighbourhoods before constructing its embedding?
5. Why should the original features still be inspected?

### Answers

1. It can bend the representation to preserve nonlinear neighbourhood relationships.
2. Local neighbourhood similarities.
3. Exact global distances and cluster sizes/areas.
4. It builds a weighted neighbourhood graph.
5. The embedding can distort or discard information and is only one view of the original data.

## Further reading

- scikit-learn, t-SNE: https://scikit-learn.org/stable/modules/generated/sklearn.manifold.TSNE.html
- scikit-learn, Manifold learning: https://scikit-learn.org/stable/modules/manifold.html
- UMAP documentation: https://umap-learn.readthedocs.io/
