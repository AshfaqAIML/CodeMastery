# Machine Learning Chapter 15 — Classical-to-Neural Bridge QA

## Scope and overlap audit

The existing Deep Learning course is the implementation destination and already teaches:
- The perceptron.
- Multi-layer networks and forward pass.
- Backpropagation.
- Activation functions.
- Loss functions.
- Optimisers.
- Regularisation, weight initialisation and training stability.
- Mini-framework construction and introductions to PyTorch and JAX.

Chapter 15 does not re-teach these mechanics. It covers the model-selection and conceptual bridge around them: model-family assumptions, feature engineering versus learned representations, inductive bias, input structure, resource planning, hybrid systems and fair model comparisons.

The existing Machine Learning course already teaches baselines, class imbalance, model metrics, generalisation, feature engineering and evaluation. These lessons are referenced as prerequisites rather than recreated. The new material extends those ideas to compare classical and neural candidates.

## Files and structure

- 1 chapter overview.
- 1 chapter README.
- 1 lesson index.
- 7 learner-facing lesson manuscripts.
- 14 original SVG diagrams: exactly 2 per lesson.
- 1 QA report.

Total: 25 changed files.

## Executed Python examples

Environment:
- Python 3.13.5
- NumPy 2.3.5
- pandas 2.2.3
- SciPy 1.17.0
- scikit-learn 1.8.0

| Lesson | Example | Observed result |
|---|---|---|
| 1 | Linear, histogram gradient boosting and MLP on noisy two-moons data | Balanced accuracy: 0.888, 0.950 and 0.888 respectively. |
| 2 | Logistic regression on raw versus quadratic circle features | Balanced accuracy: 0.466 versus 0.997. |
| 3 | Dense versus convolutional parameter count | Dense: 196,672; convolution: 1,792 parameters for the stated example. |
| 4 | Parameter, weight-storage and update-step calculator | 235,146 parameters; 0.90 MiB raw FP32 weights; 391 steps/epoch and 39,100 total steps. |
| 5 | Raw linear predictor versus fixed RBF feature map plus linear head | Balanced accuracy: 0.870 versus 0.950. |
| 6 | Logistic regression, histogram gradient boosting and MLP on the same split | Balanced accuracy: 0.811, 0.913 and 0.834; average precision: 0.808, 0.950 and 0.859. |
| 7 | Validation-based selection among linear, polynomial, tree and MLP candidates | Tree boosting had the highest validation average precision (0.990); final test AP and balanced accuracy were 0.990 and 0.952. |

All code examples ran successfully. Results are fixed-seed synthetic demonstrations. Timings are machine-dependent and are intentionally not treated as stable benchmark values.

## SVG structural checks

All fourteen SVGs were authored as standalone files with:
- One `svg` root and matching closing tag.
- `viewBox="0 0 960 500"`.
- A title and description element.
- `role="img"` and `aria-labelledby="title desc"`.
- No external image, font or stylesheet dependency.

The lesson manuscripts are expected to reference exactly two distinct SVGs each, using relative paths within the lesson directory. Source-level checks are included in this QA pass; browser-rendered visual inspection remains outstanding.

## Manuscript checks

All seven lessons include:
- Unique lesson IDs and ordered frontmatter.
- Learning objectives and prerequisites.
- Concept explanations with two embedded SVG visuals.
- A complete Python example and an interpretation.
- Common mistakes.
- A practical exercise and answer guidance.
- Summary, terminology and knowledge assessment.
- Official documentation or reputable further reading links.

## Methodological notes

- Model-family comparisons use the same fixed split within each example.
- Model-appropriate preprocessing is used; this is more faithful than forcing identical transforms on every algorithm.
- Learned preprocessing is kept inside pipelines so it is fitted from training data.
- The capstone uses validation data for selection and reserves the final test set for one evaluation after selection.
- The RBF feature map in Lesson 5 is explicitly described as a fixed mathematical map, not a pretrained neural encoder.
- Parameter count and raw weight storage are clearly distinguished from total training memory and wall-clock time.
- All reported numerical outcomes are synthetic and must not be described as production benchmarks.

## Outstanding review items

- Full browser-rendered inspection of all diagrams.
- Repository-specific build, lint, frontmatter and importer checks.
- Canonical curriculum integration and stable route registration.
- Live website integration and publication after editorial review.

This is a review-stage expansion draft. It does not claim the chapter is published on the live website and it does not modify the Deep Learning course, canonical chapter outlines, course registry, generated seeds or existing lesson IDs/routes.
