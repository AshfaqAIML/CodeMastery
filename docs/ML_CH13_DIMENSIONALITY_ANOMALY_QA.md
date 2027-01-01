# Chapter 13 — Dimensionality Reduction and Anomaly Detection QA Report

> **Review state:** Draft PR validation · **Environment:** Python 3.13.5, NumPy 2.3.5, scikit-learn 1.8.0, SciPy 1.17.0, Matplotlib 3.10.8  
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

Each lesson contains objectives, prerequisites, explanatory material, a runnable Python example, exercises with answer guidance, common mistakes, summary, terminology, knowledge checks and further reading. Each lesson embeds two separate SVG diagrams.

## Scope and overlap review

The existing introductory material was inspected before authoring:

- Chapter 7, Lesson 3 already introduces PCA, principal components, explained variance, scaling and train/test-safe fitting. Chapter 13 extends it with component selection, loadings, reconstruction error and whitening.
- Chapter 7, Lesson 4 already introduces distance/density anomaly detection, outlier versus novelty detection, LOF novelty mode and Isolation Forest. Chapter 13 compares detector-family assumptions, score semantics and threshold policies rather than repeating those introductions.
- Proposed Chapter 12 handles clustering methods and cluster validation. Chapter 13 does not re-teach k-means, hierarchical clustering, DBSCAN or Gaussian mixture clustering.
- The proposed Chapter 13 scope deliberately does not teach neural autoencoders; those architectures belong in Deep Learning material.

## Python smoke tests

The seven base-environment lesson examples were executed. The optional UMAP code block requires the separate `umap-learn` package; that optional extension was not executed as part of this validation.

### Lesson 1 — High-dimensional distance concentration

The synthetic uniform-hypercube experiment sampled 8,000 point pairs from 1,500 observations at each dimension count.

| Dimensions | Mean pairwise distance | Distance coefficient of variation |
|---:|---:|---:|
| 2 | 0.527 | 0.473 |
| 5 | 0.882 | 0.283 |
| 10 | 1.263 | 0.196 |
| 25 | 2.019 | 0.121 |
| 50 | 2.879 | 0.083 |
| 100 | 4.073 | 0.060 |

The relative spread of distances shrank as dimensions increased in this particular distribution. This is an illustration of distance concentration, not a universal law for every real dataset.

### Lesson 2 — PCA components and reconstruction

Using the digits dataset with a fixed stratified split and transformations fitted on the training partition:

- Components required for 90% cumulative explained variance: 31.
- Components required for 95%: 40.

| Components | Explained variance retained | Training reconstruction MSE |
|---:|---:|---:|
| 5 | 0.415 | 0.5577 |
| 10 | 0.591 | 0.3899 |
| 20 | 0.791 | 0.1987 |
| 30 | 0.895 | 0.0997 |
| 40 | 0.953 | 0.0450 |
| 50 | 0.984 | 0.0155 |
| 60 | 0.999 | 0.0008 |

A 30-component representation produced shapes (1,347 training examples, 30 components) and (450 test examples, 30 components). The test data was transformed with the fitted scaler and PCA; neither object was refitted on test data.

### Lesson 3 — Nonlinear embeddings

The scikit-learn t-SNE example ran on 800 digits after PCA pre-reduction to 30 features. All three configured perplexities (5, 30 and 50) returned a two-dimensional embedding with shape (800, 2).

The optional UMAP code was not run because `umap-learn` is a separate dependency not included in the tested environment. The lesson clearly identifies it as optional. No numerical claims about UMAP output are made.

### Lesson 4 — Sparse and wide data

The example TF-IDF matrix contained:

- Shape: 16 × 157
- Non-zero entries: 181
- Matrix density: 0.0721
- TruncatedSVD output shape: 16 × 5
- Random projection output shape: 16 × 5
- TruncatedSVD explained-variance ratio sum: 0.3303

Both reduction methods ran from the sparse input. The example did not convert the original TF-IDF matrix to a dense matrix.

### Lesson 5 — Detector-family comparison

The shared reference/evaluation experiment used a four-feature Gaussian normal reference set plus 50 injected uniform anomalies in the held-out evaluation set. Hidden labels were not used when fitting detectors.

| Detector | Flagged examples | Precision | Recall |
|---|---:|---:|---:|
| Isolation Forest | 62 | 0.774 | 0.960 |
| LOF (novelty mode) | 61 | 0.803 | 0.980 |
| Elliptic Envelope | 63 | 0.778 | 0.980 |

The synthetic normal distribution is approximately Gaussian and therefore favourable to Elliptic Envelope. This is one controlled test, not a universal detector ranking.

### Lesson 6 — Thresholds and review capacity

The Isolation Forest ranking experiment produced average precision 0.968 on its synthetic held-out test set.

| Review capacity k | Precision@k |
|---:|---:|
| 10 | 1.000 |
| 20 | 1.000 |
| 40 | 0.900 |
| 60 | 0.650 |

The result illustrates how queue quality changes with review capacity. Synthetic injected labels are available only to evaluate the demonstration after scoring.

### Lesson 7 — Integrated workflow

The final workflow used a two-regime synthetic normal reference population, a separate normal calibration set and a held-out test set with injected anomalies. The scaler and Isolation Forest were fitted on reference data only; the threshold used the calibration set.

- Calibrated threshold: 0.0585 on the stated anomaly-score convention.
- Test alerts: 47 of 450 examples.
- Precision: 1.000.
- Recall: 0.940.
- PCA explained variance in the separate two-dimensional visualisation: 0.364.

PCA was fitted on the reference data and used only to display the held-out test points. The Isolation Forest was scored on the full eight-feature scaled representation. The 2D plot is not the detector's input.

## Structural and content checks

- [x] Seven sequential lesson manuscripts exist.
- [x] Every lesson embeds exactly two separate SVGs.
- [x] Each lesson's SVG references are relative and resolve within the chapter lesson directory.
- [x] All lesson manuscripts include objectives, examples, a summary, key terminology and knowledge checks.
- [x] The optional UMAP dependency is clearly identified.
- [x] Sparse text inputs remain sparse through the reduction step.
- [x] The anomaly examples separate fitting, calibration and evaluation as documented.
- [x] Synthetic labels are not used in fitting and are used only after scoring in the evaluation examples.
- [x] No canonical chapter outline, registration, route, stable lesson ID or generated content seed was changed.

## Diagram source checks

- [x] All fourteen SVG files have exactly one opening `<svg>` root and one closing `</svg>` tag.
- [x] Each SVG has exactly one `<title>` and one `<desc>` element.
- [x] Each SVG includes `aria-labelledby="title desc"`.
- [x] Each SVG uses `viewBox="0 0 960 500"`.
- [x] No external HTTP(S) image references were found in the SVG source.
- [ ] Full XML parsing and browser-rendered visual inspection remain outstanding.

## Remaining review items

- [ ] Run full XML parsing for all fourteen SVGs in the repository validation environment.
- [ ] Inspect all diagrams in a browser at desktop and mobile widths for clipping, label readability and contrast.
- [ ] Run repository-specific Markdown/frontmatter checks and relevant automated build/test commands.
- [ ] Integrate chapter metadata and routes only after the complete curriculum migration map and stable-ID plan are approved.
- [ ] Run the website build and verify lesson routes after canonical integration.
- [ ] Verify live publication separately; this draft does not publish the chapter.

## Verdict

All seven base-environment Python examples executed successfully in the stated environment. The optional UMAP extension was not executed. Manuscripts and diagrams are staged for editorial review. SVG structural/XML and browser rendering checks, repository build checks, canonical integration and website publication remain outstanding. No live publication is claimed.
