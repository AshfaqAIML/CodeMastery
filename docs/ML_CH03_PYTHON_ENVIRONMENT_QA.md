# Chapter 3 — Python and the ML Development Environment: QA Report

> Working branch: `content/ml-ch03-python-environment`  
> Draft location: `courses/artificial-intelligence/machine-learning/expansion-drafts/03-python-and-ml-development-environment/`  
> Status: **review** — six staged manuscripts; not yet registered or published.

## Scope and prior-course audit

The repository already contains general Python teaching and more extensive NumPy/pandas material in the Advanced Python, AI/ML Engineer, AI/ML Handbook and Data Analyst courses. This chapter deliberately does not repeat Python syntax, full NumPy API coverage or end-to-end pandas data cleaning.

The scope here is applied setup and tool literacy needed by the ML course: isolated environments, notebook/script decisions, ML array conventions, first-pass table inspection, basic plotting and the scikit-learn estimator pattern.

## Deliverables

- 1 chapter overview
- 6 complete learner-facing lesson manuscripts
- 18 original SVG diagrams
- 6 unique staged lesson identifiers
- Exercises, answer guidance, common mistakes, summaries, terminology, knowledge checks and further reading in every lesson

## Lesson coverage

1. **Setting Up a Python Environment for ML** — virtual environments, package installation, interpreter verification, dependency recording and notebook kernels.
2. **Notebooks, Scripts and Project Structure** — execution state, restart-and-run-all, source/data/output separation and simple project organisation.
3. **NumPy Arrays for Machine Learning** — feature matrices, shapes, dtypes, indexing, vectorisation and broadcasting.
4. **Inspecting Tabular Data with pandas** — DataFrame/Series, CSV loading, structural inspection, feature/target separation and prediction-time availability.
5. **Visualising Data with Matplotlib** — figures/axes, line plots, histograms, scatter plots and box plots.
6. **Your First scikit-learn Workflow** — X/y, train/test split, fit/predict, baseline comparison, MAE and RMSE.

## Manual and executable checks

- The scikit-learn example was executed locally against the bundled diabetes dataset. Its feature matrix shape was `(442, 10)`; the fixed 20% split yielded 353 training rows and 89 test rows.
- The baseline and linear-regression comparison ran successfully. In this local run, the baseline produced MAE 64.01 / RMSE 73.22 and linear regression produced MAE 42.79 / RMSE 53.85. These numbers are illustrative for the documented code and should not be treated as universal expected scores.
- The NumPy shape, centring and broadcasting examples were checked.
- The Matplotlib box-plot labelling example was executed with a separate tick-label call to avoid depending on a renamed boxplot keyword.
- The chapter uses official documentation links for Python virtual environments, NumPy, pandas, Matplotlib and scikit-learn.

## Repository and status safeguards

- This chapter is staged under `expansion-drafts/` because the original canonical chapter numbering still has to be migrated to the approved 20-chapter structure.
- Lesson IDs use the distinct `MACHINE-LEARNING-ENV-CH03` prefix to avoid collision with existing `MACHINE-LEARNING-CH03` lesson IDs.
- No existing chapter, lesson, published lesson, course registration or generated content seed has been moved or overwritten.
- No website registration, content-seed generation or live-route verification has been performed.
- PR #70 (Mathematics) was still open and unmerged when this chapter branch was created. This Chapter 3 draft was therefore created on its own branch from the then-current `main`; it does not depend on PR #70 being merged.

## Review required before canonical integration

- Run the complete Markdown link and SVG path audit against the branch tree.
- Validate SVG XML and render each asset in the website and document-export pipeline.
- Verify Python commands on Windows PowerShell, macOS and Linux.
- Run the example scripts in the project's documented supported Python/package environment.
- Complete the lesson migration map and stabilise final canonical IDs and paths.
- After migration, run the project content importer, tests, type checks, build and live route checks.

## Verdict

The six-lesson chapter and 18 original diagrams have been authored. The principal example workflows were executed and the key calculation results checked. The chapter remains **review**, not completed or published, until the full repository tree audit, visual review and canonical website integration succeed.
