# Chapter 17 QA — Explainable AI and Responsible Machine Learning

## Scope

Review-stage expansion draft for Machine Learning Chapter 17. Draft content is stored under:

`courses/artificial-intelligence/machine-learning/expansion-drafts/17-explainable-ai-and-responsible-machine-learning/`

## Deliverables

- [x] Chapter overview and chapter README.
- [x] Seven lesson manuscripts in syllabus order.
- [x] Fourteen original topic-specific SVG diagrams, two per lesson.
- [x] Lesson index and this QA report.

## Curriculum overlap review

- Machine Learning Chapter 10 already covers subgroup evaluation, slice metrics, support counts and evidence-based reporting. This chapter builds on that work to examine fairness definitions, group metrics and trade-offs; it does not repeat the slice-analysis tutorial.
- The Computer Vision course includes a planned lesson on saliency-style interpretation. This chapter does not re-teach gradient saliency or image-specific heatmaps; it focuses on model-agnostic global/local explanations and fairness.
- The MLOps course contains model-card, audit and lineage topics. This chapter connects responsible-ML evidence to release governance, oversight and response decisions rather than duplicating production lineage implementation.
- Data Science includes planned lessons on privacy, bias and responsible reporting. This chapter applies those concerns specifically to model explanations and group-level outcome criteria.

## Python execution checks

All seven learner lesson examples were executed successfully in Python 3.13.5 with NumPy 2.3.5, pandas 2.2.3, scikit-learn 1.8.0 and SciPy 1.17.0. The optional Tree SHAP demonstration was also executed with SHAP 0.50.0.

Selected verification observations:

- Lesson 1: the standardised logistic-regression pipeline fitted and exposed five coefficients.
- Lesson 2: repeated held-out permutation importance completed; baseline balanced accuracy on the seeded synthetic split was 0.977.
- Lesson 3: exact Shapley enumeration returned A=5, B=6 and C=4; the baseline plus attributions equalled the full model output of 15. The Tree SHAP example returned values with shape `(20, 30, 2)` and base values with shape `(20, 2)`.
- Lesson 4: the LIME-inspired local surrogate completed; on the selected synthetic record, weighted local fidelity R-squared was 0.687. The result is reported rather than assumed to be high.
- Lesson 5: the constrained synthetic search found an alternative satisfying the model threshold while leaving the designated immutable feature unchanged.
- Lesson 6: group-level selection rate, TPR, FPR and PPV calculations completed with group support counts.
- Lesson 7: the model-record structure check passed for all 12 required fields.

These are reproducibility checks on synthetic or public teaching data, not evidence about any real population or deployed system. The SHAP demonstration is optional and adds an explicit dependency.

## Source and asset checks

- [x] All seven lesson files have YAML-style frontmatter and balanced fenced-code delimiters.
- [x] All seven lessons contain the required learning, prerequisite, exercise, common-mistake, summary and knowledge-check sections.
- [x] Each lesson contains exactly two relative SVG references; all fourteen referenced assets exist in the staged file set.
- [x] All fourteen SVG sources contain exactly one root SVG element and one closing element, a title, description, `role="img"`, `aria-labelledby` and `viewBox="0 0 960 500"`.
- [x] No SVG source contains an external image, font, script or stylesheet reference.
- [x] The lesson index, overview and README links use the staged chapter structure.

## Remaining integration checks

- [ ] Repository-specific course build and frontmatter-schema validator.
- [ ] Browser-rendered inspection of lesson pages and SVG layout.
- [ ] Website integration and live publication.

These require the repository's full local application environment and rendering path; the GitHub draft review alone does not establish them.

## Publication boundary

No canonical course outline, route, registry, deployment seed or stable lesson identifier is changed by this draft. Repository merge and live-site publication are separate events.
