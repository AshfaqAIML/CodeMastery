# Chapter 4 — Understanding and Exploring Data: QA Report

> Working branch: `content/ml-ch04-exploratory-data-analysis`  
> Draft location: `courses/artificial-intelligence/machine-learning/expansion-drafts/04-understanding-and-exploring-data/`  
> Status: **review** — complete staged manuscripts; not registered or published.

## Scope and overlap review

The current canonical Machine Learning Chapter 2 already teaches table structure and grain, features and labels, data cleaning, and honest splitting. The Mathematics chapter covers descriptive statistics and distributions. The Python/ML environment chapter introduces NumPy, pandas, Matplotlib and first-pass table inspection.

This chapter therefore concentrates on **applied exploratory data analysis**: planning an investigation, describing numerical and categorical patterns, exploring relationships, comparing groups, checking sample coverage and creating a reproducible EDA report. It does not repeat the full data-cleaning or train/test split lessons.

## Deliverables

- 1 chapter overview and assessment specification
- 7 learner-facing lesson manuscripts
- 17 original SVG diagrams
- 7 unique staged lesson identifiers
- Exercises, answer guidance, common mistakes, summaries, terminology, knowledge checks and further reading in every lesson

### Lesson coverage

1. Planning an Exploratory Data Analysis
2. Exploring Numerical Distributions
3. Exploring Categories and Missingness
4. Exploring Relationships Between Variables
5. Comparing Groups and Multivariable Patterns
6. Sampling Bias and Data Representativeness
7. Building a Reproducible EDA Report

## Structural and reference checks

| Check | Result |
|---|---|
| Recursive Git tree | Complete; not truncated |
| Chapter overview | 1 found |
| Lesson manuscripts | 7 found |
| SVG assets | 17 found |
| Lesson identifiers | 7 unique staged IDs |
| Frontmatter | Present in overview and all lessons |
| Lesson statuses | All set to `review` |
| Chapter lesson links | 7 checked; none missing |
| Embedded SVG references | 17 checked; none missing |
| Descriptive image alt text | Present on all 17 image references |
| SVG root structure | All 17 have one `<svg>` root and closing tag |
| SVG accessibility metadata | All 17 contain `<title>` and `<desc>` |

These SVG checks are structural tag checks. Full XML validation and visual review in the website and document-export pipeline remain pending.

## Worked-example and execution checks

The reproducible synthetic-shop EDA workflow from Lesson 7 was executed locally using NumPy, pandas and Matplotlib.

Observed results for the stated seed and row count:

- Data shape: 240 rows × 8 columns
- Generated date range: 2 January 2026 to 29 June 2026
- Missing customer-age values: 25 of 240
- Region-level delivery summary produced for all four regions
- Two chart files generated: `distance-vs-delivery-duration.png` and `order-value-distribution.png`

The example intentionally uses synthetic data. These values do not describe real customers or a real shop.

Additional arithmetic checks:

- Lesson 2 order-value example: mean ₹291; median ₹185.
- Simpson's paradox illustration: Group A is lower within both subgroups (90% vs 95%, and 10% vs 30%) but higher overall (approximately 82.7% vs 40.8%) because the group mixes differ.

The calculations and subgroup reversal were verified.

## Scope and integration safeguards

- This material is staged under `expansion-drafts/` because the expanded 20-chapter sequence still requires a complete lesson migration ledger and canonical path/ID integration.
- Staged IDs use the distinct `MACHINE-LEARNING-EDA-CH04` prefix.
- No existing ML chapter, lesson, SVG, published content, course registration or generated deployment seed has been moved or overwritten.
- The separate Machine Learning Foundations course remains untouched.
- No live website publication or route verification is claimed.

## Review required before canonical integration

- Review all 17 SVGs visually in the website and document-export pipeline.
- Run SVG XML validation through the project's actual asset pipeline.
- Run the full course Markdown, content importer, type checks, tests and production build after the final 20-chapter migration.
- Verify the canonical lesson IDs and routes once the migration ledger is approved.
- Check that the report outputs and synthetic teaching-data labels are preserved in exported materials.

## Verdict

The seven-lesson chapter and 17 topic-specific diagrams are authored. Structural references and SVG accessibility metadata checks pass. The Lesson 7 synthetic EDA script and selected worked calculations were executed and checked. The chapter remains in **review** until visual rendering, XML validation and canonical website integration are complete.
