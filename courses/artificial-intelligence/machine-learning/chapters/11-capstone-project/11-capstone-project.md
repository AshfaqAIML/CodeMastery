---
chapter_id: MACHINE-LEARNING-CH11
chapter_number: 11
title: "Capstone Project"
course_id: MACHINE-LEARNING
status: completed
difficulty: intermediate
order: 11
---

# Chapter 11 — Capstone Project

## Chapter Overview

Own the complete machine-learning workflow on a real dataset, from a precise question to a reproducible model, honest evaluation and a clear presentation. The capstone brings together the skills developed across the course: data understanding, problem framing, baselines, preprocessing, model selection, evaluation, error analysis and responsible reporting.

## Why This Chapter Matters

A model that runs successfully is not yet a complete project. A useful capstone must explain why the question matters, what the data can and cannot represent, how the model was selected, what the final evaluation showed and what evidence is still missing. This chapter turns separate technical skills into one piece of work another person can inspect and reproduce.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Pick data and a question with a defensible success metric.
- Document the source, licence, row meaning, features, target and limitations of a dataset.
- Run an end-to-end workflow and compare a candidate model with an honest baseline.
- Keep model selection inside development data and preserve an untouched final test set.
- Present findings, errors, limitations and next steps to a non-technical audience.
- Deliver a reproducible project folder with code, requirements, data notes, saved outputs and a report.

## Prerequisites

Chapter 10 (Machine Learning in the Wild). Learners should understand problem framing, preprocessing pipelines, baselines, cross-validation, classification and regression metrics, class imbalance, forecasting, and model limitations.

## Chapter Concepts

1. End-to-end project ownership
2. Dataset selection and licensing
3. Project brief, prediction unit, features and target
4. Dataset cards and data dictionaries
5. Baseline comparison and development/test separation
6. Pipeline construction and model selection
7. Cross-validation and final test evaluation
8. Error analysis and model persistence
9. Reproducible project handoff
10. Honest reporting and non-technical presentation

## Lessons

1. [Choose a Real Dataset and Question](./lessons/01-choose-a-real-dataset-and-question.md) — completed manuscript
2. [Build and Evaluate](./lessons/02-build-and-evaluate.md) — completed manuscript
3. [Present the Results](./lessons/03-present-the-results.md) — completed manuscript

## Worked Capstone

The guided project uses the Wine dataset provided by scikit-learn. Learners classify the recorded cultivar label from 13 chemical measurements, compare a logistic-regression pipeline with a majority-class baseline, select regularisation using stratified cross-validation, evaluate once on a held-out test set and generate a report from the saved evaluation record.

This is a reproducible educational exercise. It does not assess wine quality, safety, authenticity, health effects or commercial suitability.

## Practical Activities

Learners will:

1. Select a real, permitted dataset and write a project brief.
2. Create a dataset card and data dictionary.
3. Define the prediction unit, target, feature set and prediction time.
4. Build a baseline and a candidate model using a leakage-safe pipeline.
5. Compare candidate settings with development cross-validation.
6. Evaluate the chosen workflow on a final untouched test set.
7. Save the model and its machine-readable evaluation record.
8. Generate a project report and confusion-matrix image.
9. Prepare a six-slide presentation explaining the question, data, method, results, limitations and next steps.

## Required Capstone Deliverables

A completed capstone submission contains:

- A concise problem statement and project brief.
- A dataset card and data-source/ licence notes.
- A clear data dictionary and target definition.
- A runnable training and evaluation script.
- A baseline and a documented model-selection procedure.
- A final test evaluation with suitable metrics and error analysis.
- A saved model artifact and evaluation record, where appropriate.
- A project README and environment requirements.
- A final report and presentation.
- A limitations section with realistic next steps.

## Chapter Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- How do you decide whether a dataset is suitable and permitted for a capstone?
- What information belongs in a project brief and dataset card?
- Why must the prediction unit, target and prediction time be clear?
- How do you choose a metric and baseline before training?
- Why should the final test set remain separate during model selection?
- How does a pipeline help keep preprocessing inside cross-validation?
- What belongs in a reproducible project handoff?
- How should a confusion matrix be explained?
- How can a result be presented without overclaiming?
- What evidence is needed before an educational model could be used in a real process?

## Key Takeaways

- Start with a precise question and a dataset you are allowed to use.
- Document what one row represents and when each feature becomes available.
- Decide on the metric and baseline before comparing complex models.
- Use development data for model selection and the final test set only for the final evaluation.
- Keep learned preprocessing inside a pipeline.
- Save the workflow, software details and evaluation record.
- Explain errors and limitations, not just the most attractive score.
- A complete capstone is a reproducible project and an honest explanation, not simply a trained model.

## Assessment Rubric

The capstone is assessed on problem definition (10 points), dataset understanding (15), workflow and baseline (15), model selection and evaluation (20), error analysis (10), reproducibility (10), presentation and honest reporting (10), and risks and next steps (10), for a total of 100 points.

## Further Reading

- Scikit-learn, [Wine dataset loader](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_wine.html).
- UCI, [Wine dataset](https://archive.ics.uci.edu/dataset/109/wine).
- Scikit-learn, [Pipelines](https://scikit-learn.org/stable/modules/compose.html).
- Scikit-learn, [GridSearchCV](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.GridSearchCV.html).
- Scikit-learn, [Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- NIST, [AI Risk Management Framework 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf).
