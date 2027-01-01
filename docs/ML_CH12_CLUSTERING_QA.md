# Chapter 12 — Unsupervised Learning and Clustering QA Report

> **Review state:** Draft PR validation · **Environment:** Python 3.13.5, NumPy 2.3.5, scikit-learn 1.8.0, SciPy 1.17.0, Matplotlib 3.10.8, pandas 2.2.3  
> **Scope:** Seven manuscripts, fourteen original SVGs, chapter overview and indexes  
> **Canonical integration:** Not performed. No course registry, chapter outline, lesson routes, generated deployment seeds or live-site files were changed.

## Deliverable inventory

| Asset | Count | State |
|---|---:|---|
| Chapter overview manuscript | 1 | Drafted |
| Learner-facing lesson manuscripts | 7 | Drafted |
| Original topic-specific SVGs | 14 | Drafted |
| Chapter README | 1 | Drafted |
| Lesson index README | 1 | Drafted |
| QA report | 1 | Drafted |
| **Total changed files** | **25** | **Review draft** |

Every lesson contains learning objectives, prerequisites, concept explanations, runnable Python examples, exercises with answer guidance, common mistakes, a summary, terminology, a knowledge check and further reading. Each lesson links to two distinct SVG assets.

## Scope and overlap review

The following existing material was inspected before authoring:

- Existing Chapter 7, Lesson 1 introduces unlabelled data and clustering as one of three unsupervised tasks.
- Existing Chapter 7, Lesson 2 teaches k-means, centroid assignment and updates, inertia, the elbow method and an introductory silhouette score. Chapter 12 refers back to k-means as a comparison baseline and does not repeat its hand-calculation tutorial.
- Existing Chapter 7, Lesson 3 teaches PCA. Chapter 12 does not reteach PCA or use a two-dimensional projection as proof of cluster quality.
- Existing Chapter 7, Lesson 4 teaches anomaly detection. DBSCAN's noise label is presented as an algorithm-specific cluster assignment, not as a replacement anomaly-detection course.
- Chapter 10 — Model Evaluation and Validation covers predictive evaluation, uncertainty and distribution shift. Chapter 12 focuses on internal/external cluster evaluation, geometric limitations and stability.
- Chapter 13 in the proposed curriculum owns the deeper treatment of dimensionality reduction and anomaly detection.

## Python smoke tests

All seven lesson code examples were executed successfully in the environment listed above. The recorded numbers below are for the synthetic datasets and random seeds in the lesson code.

### Lesson 1 — Representation and scaling

The same four observations were compared with Euclidean distance before and after standardisation. The nearest neighbour of row 0 changed from row 1 before scaling to row 2 after scaling. This verifies the lesson's point that feature scaling changes the similarity geometry.

### Lesson 2 — Hierarchical linkage

The SciPy dendrogram code and scikit-learn agglomerative comparison ran for single, complete, average and Ward linkage.

| Linkage | Silhouette |
|---|---:|
| Single | 0.887 |
| Complete | 0.887 |
| Average | 0.887 |
| Ward | 0.887 |

The flat assignments happen to agree on this simple, well-separated synthetic dataset. The dendrograms still encode different merge rules and should not be assumed to match on other data.

### Lesson 3 — DBSCAN

With `eps=0.22` and `min_samples=6` on the standardised two-moons data:

- Clusters found: 2
- Noise examples: 2
- Cluster sizes: 248 and 250

Parameter sensitivity:

| eps | Clusters | Noise examples |
|---:|---:|---:|
| 0.12 | 18 | 53 |
| 0.16 | 2 | 14 |
| 0.20 | 2 | 5 |
| 0.24 | 2 | 0 |
| 0.28 | 2 | 0 |
| 0.32 | 2 | 0 |

The output shows that DBSCAN's grouping and noise rate depend on the neighbourhood radius.

### Lesson 4 — Gaussian mixture models

The full-covariance Gaussian mixture BIC results for one to six components were:

| Components | BIC (lower is preferred among candidates) |
|---:|---:|
| 1 | 3329.64 |
| 2 | 1392.66 |
| 3 | 746.07 |
| 4 | 778.40 |
| 5 | 811.70 |
| 6 | 839.13 |

The minimum BIC was at three components in this synthetic run. The first three membership probability rows summed to 1.0, as expected. BIC is a model-comparison aid under the mixture assumptions, not proof of three real-world categories.

### Lesson 5 — Cluster evaluation and stability

On the compact, well-separated comparison data, k-means and Ward produced the same assignments and metrics:

| Method | Silhouette | Calinski–Harabasz | Davies–Bouldin | External ARI |
|---|---:|---:|---:|---:|
| K-means | 0.867 | 12264.8 | 0.187 | 1.000 |
| Ward | 0.867 | 12264.8 | 0.187 | 1.000 |

For the repeated-subsample stability example, 20 k-means fits used different 150-row subsets and predicted the same 150 anchor examples. The 190 pairwise ARI comparisons had:

- Mean pairwise ARI: 0.891
- Minimum pairwise ARI: 0.747
- 10th / 50th / 90th percentiles: 0.817 / 0.896 / 0.960

This is a descriptive stability result under the specified resampling design, not a confidence interval for model performance.

### Lesson 6 — Cluster profiles

The synthetic customer activity profile produced:

| Cluster ID | Count | Median visits/month | Median basket value | Median items/basket | Share |
|---:|---:|---:|---:|---:|---:|
| 0 | 127 | 10.17 | 41.06 | 8.15 | 0.35 |
| 1 | 110 | 6.03 | 95.70 | 13.04 | 0.31 |
| 2 | 123 | 2.95 | 17.84 | 4.14 | 0.34 |

The values are reported in original feature units. Cluster IDs are arbitrary and can change if the fitted assignment order changes.

### Lesson 7 — End-to-end comparison

The lesson uses three overlapping synthetic groups centred at `[-2, 0]`, `[2, 0]` and `[0, 3]`. The generator labels are not passed into fitting and are used only after fitting for the external Adjusted Rand Index.

DBSCAN internal scores exclude noise examples; the noise count is reported separately.

| Method | Clusters | Noise | Silhouette (non-noise) | Davies–Bouldin (non-noise) | External ARI |
|---|---:|---:|---:|---:|---:|
| K-means | 3 | 0 | 0.512 | 0.648 | 0.779 |
| Ward | 3 | 0 | 0.474 | 0.708 | 0.697 |
| DBSCAN | 2 | 26 | 0.016 | 0.985 | 0.002 |
| Gaussian mixture | 3 | 0 | 0.510 | 0.651 | 0.779 |

This deliberately illustrates that DBSCAN is not automatically suitable for every dataset. A single global density radius may not fit overlapping groups with different local densities. The result is not a ranking of these algorithms for real-world use.

## Structural and content checks

- [x] Seven sequential lesson manuscripts exist.
- [x] Every lesson links to exactly two separate SVG assets.
- [x] Every SVG source includes one root `<svg>`, one closing tag, one `<title>`, one `<desc>`, `aria-labelledby="title desc"` and `viewBox="0 0 960 500"`.
- [x] All relative SVG references resolve to files in the chapter lesson directory.
- [x] Each lesson contains objectives, a runnable Python example, summary, key terminology and a knowledge check.
- [x] DBSCAN reports noise counts separately from non-noise cluster metrics.
- [x] External reference labels are used only after fitting in the demonstration examples.
- [x] Profiles are reported in original feature units.
- [x] Synthetic results are labelled as illustrative rather than real-world performance.
- [x] No canonical chapter outline, registration, route, stable lesson ID or generated content seed was changed.

## Remaining review items

- [ ] Run full XML parsing for all fourteen SVGs in the repository validation environment.
- [ ] Inspect the diagrams in a browser at desktop and mobile widths for clipping, label readability and contrast.
- [ ] Run repository-specific Markdown/frontmatter checks and the relevant automated test/build commands.
- [ ] Integrate chapter metadata and routes only after the full curriculum migration map and stable-ID plan are approved.
- [ ] Run the website build and verify lesson routes after canonical integration.
- [ ] Verify live publication separately; this draft does not publish the chapter.

## Verdict

All seven Python examples executed successfully in the stated environment. The chapter manuscripts and fourteen SVG sources are staged for editorial review. Full SVG XML parsing and rendered visual inspection, repository build checks, canonical integration and website publication remain outstanding. No live publication is claimed.
