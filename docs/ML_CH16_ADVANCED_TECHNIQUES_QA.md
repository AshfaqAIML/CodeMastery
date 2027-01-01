# Machine Learning Chapter 16 — Advanced Techniques QA

## Scope and overlap audit

The chapter adds methods for specialised statistical questions while avoiding duplication with existing course material.

Existing coverage checked:
- Chapter 8: Naive Bayes and kernel support-vector classification. Chapter 16 does not repeat these classifiers; its Gaussian-process lesson focuses on probabilistic regression over functions.
- Chapter 9: ensemble learning, bagging, random forests, Extra Trees, AdaBoost, gradient boosting, voting, stacking and hyperparameter search. Chapter 16 does not add another ensemble or hyperparameter-search lesson.
- Chapter 10: probability calibration, proper scoring rules, bootstrap uncertainty and conformal prediction. Chapter 16 teaches Bayesian and Gaussian-process model-based predictive distributions, with explicit warnings that they are not guaranteed calibrated intervals.
- Chapter 14: positive–unlabelled learning. Chapter 16 distinguishes this specific setting from broader semi-supervised learning using labelled and unlabelled pools.
- Chapter 15: classical models versus neural networks, representations and fair model-family comparisons. Chapter 16 moves to specialised tasks rather than repeating model-family selection.
- The separate Deep Learning course: perceptrons, backpropagation, activations, losses, optimisers and transfer learning are not repeated.

A repository-wide path search found no existing Machine Learning lessons named for Gaussian processes, active learning, causal-effect estimation or survival analysis.

## Files and structure

- 1 chapter overview.
- 1 chapter README.
- 1 lesson index.
- 7 complete learner-facing lesson manuscripts.
- 14 original SVG diagrams: exactly 2 per lesson.
- 1 QA report.

Total planned change set: 25 files.

## Executed Python examples

Environment:
- Python 3.13.5
- NumPy 2.3.5
- pandas 2.2.3
- SciPy 1.17.0
- scikit-learn 1.8.0
- statsmodels 0.14.6

| Lesson | Example | Observed output |
|---|---|---|
| 1 | Bayesian Ridge regression with predictive spread | Test RMSE 14.728; mean predictive standard deviation 14.565; approximate ±1.96 standard-deviation coverage 0.936. |
| 2 | Gaussian Process Regression with RBF and white-noise kernels | Test RMSE 0.266; approximate ±1.96 standard-deviation coverage 0.917; mean predictive standard deviation 0.175. |
| 3 | Supervised-only versus self-training on a partially labelled set | 323 initially labelled of 1,800 training cases; 1,693 final labelled/pseudo-labelled; balanced accuracy 0.838 versus 0.889. |
| 4 | Uncertainty sampling versus five random-labeling runs | Active balanced accuracy 0.845 with 380 labels; random mean 0.841 (standard deviation 0.003), also with 380 labels. |
| 5 | AIPW under known synthetic confounding | Simulated ATE 0.998; naive treated-control difference 2.484; AIPW estimate 1.008. |
| 6 | Kaplan–Meier estimates and Cox proportional-hazards model | 1,580 events and 920 censored cases; survival at time 12: 0.573 for lower feature group and 0.199 for higher; Cox coefficient 0.728, hazard ratio 2.071. |
| 7 | Reproducibility-record helper | Executed successfully and reported runtime/package versions plus user-supplied method and limitation fields. |

All examples executed with fixed random seeds. Results are demonstrations on synthetic data. They are not evidence that a method will achieve similar performance on a real dataset. The active-learning improvement is intentionally small to make clear that active selection is not guaranteed to beat random sampling. The AIPW example is favourable because the measured confounders and functional forms are known by construction. Survival results depend on the stated censoring and proportional-hazards setup.

## Source and manuscript checks planned for this draft

- Each lesson has its own unique lesson identifier and order.
- Every lesson contains two relative SVG references.
- Each lesson contains learning objectives, prerequisites, a practical example, common mistakes, an exercise, answer guidance, summary, terminology, knowledge check and further reading.
- Every Python code block is complete and runnable in the stated environment.
- Causal examples identify the assumptions and limits of observational adjustment.
- Survival examples distinguish censoring from a non-event and interpret hazard ratios correctly.
- Uncertainty examples avoid describing predictive spread as a guarantee.

## SVG structural requirements

All 14 diagrams are authored as standalone SVG source with:
- One SVG root element and a matching closing tag.
- viewBox 0 0 960 500.
- A title and description.
- role="img" and aria-labelledby="title desc".
- No external image, font or stylesheet dependency.

Browser-rendered inspection is still outstanding; source structure and accessibility metadata are checked separately from visual appearance.

## Outstanding review items

- Browser-rendered visual inspection of all diagrams.
- Repository-specific build, frontmatter and content-importer checks.
- Canonical curriculum integration and route registration.
- Editorial review of statistical assumptions and further-reading links.
- Website publication and live route verification.

The chapter remains a review-stage draft. No claim is made that it is published on the live website. The commit does not edit canonical chapter outlines, course registry entries, deployment seeds or stable lesson identifiers/routes.
