---
lesson_id: MACHINE-LEARNING-CH11-L03
title: "Present the Results"
chapter_id: MACHINE-LEARNING-CH11
course_id: MACHINE-LEARNING
status: completed
order: 3
---

# Present the Results

## Lesson Overview

You have chosen a question, built a model and evaluated it. The final step is to explain what you learned so another person can understand the work and decide what to do next.

Think of explaining a journey to a friend. A list of coordinates is not enough. Your friend needs to know where you started, where you went, what you discovered and which roads were difficult.

A **project presentation** tells that story using evidence. It should explain the problem, the data, the method, the results, the limitations and the next steps. It should not hide mistakes or promise more than the experiment can prove.

## Learning Objectives

By the end of this lesson, you should be able to:

- Turn a notebook or training script into a clear project report.
- Explain a model's results to a non-technical audience.
- Use a confusion matrix and a small number of meaningful metrics.
- Describe failure cases and limitations without hiding them.
- Provide the code, environment and data notes needed for reproducibility.
- Create a short presentation with a clear conclusion and practical next steps.
- Assess a capstone project using a transparent rubric.

## What Does an Honest Presentation Do?

A good presentation answers five questions:

1. **What problem did you try to solve?**
2. **What evidence and data did you use?**
3. **What did you build and how did you evaluate it?**
4. **What did the evidence show, including errors and limitations?**
5. **What should happen next?**

An audience should be able to understand the conclusion without reading every line of Python. Technical details belong in the report and appendix, but the main message should be simple.

An **honest result** reports the chosen method and its evidence clearly, including results that are weaker than expected. Do not select only the metric that makes your model look best. Do not describe a prediction as a cause, a small test as proof for every situation, or a classroom model as a deployed product.

![The capstone presentation connects the question, data, method, results, limitations and next steps](./03-capstone-presentation-story.svg)

## Step 1: Create a Reproducible Project Handoff

A project handoff is the set of files and notes another person needs to understand and run your work.

A finished Wine capstone could have this structure:

~~~text
wine-capstone/
├── README.md
├── requirements.txt
├── data/
│   └── README.md
├── src/
│   ├── train_and_evaluate.py
│   └── make_report.py
├── outputs/
│   ├── evaluation.json
│   └── model.joblib
└── reports/
    ├── final_report.md
    └── confusion_matrix.png
~~~

The project README should explain the problem and intended use, dataset source and licence, prediction unit and target, training and evaluation procedure, software requirements, run commands, saved outputs and limitations.

The data notes should say how the data was obtained and what one row represents. Do not commit private, restricted or licensed data without permission. In this example, the dataset is loaded by scikit-learn rather than copied into the repository.

## Step 2: Create a Report from the Saved Results

The training script saved its results in `outputs/evaluation.json`. We can use those recorded values to create a Markdown report. This avoids typing a score from memory and accidentally changing it.

Install Matplotlib for the confusion-matrix image:

~~~bash
python -m pip install matplotlib
~~~

Save this as `src/make_report.py`:

~~~python
import json
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np
from sklearn.metrics import ConfusionMatrixDisplay

evaluation_path = Path("outputs/evaluation.json")
evaluation = json.loads(
    evaluation_path.read_text(encoding="utf-8")
)

reports_dir = Path("reports")
reports_dir.mkdir(parents=True, exist_ok=True)

class_names = evaluation["target_names"]
matrix = np.asarray(evaluation["confusion_matrix"])
class_report = evaluation["classification_report"]

# Create the confusion-matrix image from the saved test results.
fig, ax = plt.subplots(figsize=(7, 6))
display = ConfusionMatrixDisplay(
    confusion_matrix=matrix,
    display_labels=class_names
)
display.plot(ax=ax)
ax.set_title("Wine cultivar classification: test set")
fig.tight_layout()
fig.savefig(
    reports_dir / "confusion_matrix.png",
    dpi=180,
    bbox_inches="tight"
)
plt.close(fig)

# Create one row of the report table for each class.
per_class_lines = []
for class_name in class_names:
    values = class_report[class_name]
    per_class_lines.append(
        "| {name} | {precision:.3f} | {recall:.3f} | "
        "{f1:.3f} | {support} |".format(
            name=class_name,
            precision=values["precision"],
            recall=values["recall"],
            f1=values["f1-score"],
            support=int(values["support"])
        )
    )

best_parameters = evaluation["best_parameters"]

report = f"""# Capstone Report: Wine Cultivar Classification

## Executive Summary

This educational project tested whether the chemical measurements in a small
teaching dataset could be used to predict its recorded wine cultivar class.
The selected pipeline achieved a test macro F1 of
{evaluation['test_macro_f1']:.3f}. This result applies to the held-out portion
of this dataset only. It does not establish performance on other wines or a
commercial process.

## Problem and Intended Use

- Question: Predict the recorded cultivar class from 13 measurements.
- Prediction unit: One measured wine sample.
- Target: One of three recorded cultivar classes.
- Intended use: Learning and demonstration only.
- Not intended for quality, health, authenticity or purchase decisions.

## Dataset

- Source: scikit-learn Wine dataset, copied from the UCI Wine dataset.
- Rows: {evaluation['dataset_rows']}
- Features: {evaluation['feature_count']}
- Classes: {', '.join(class_names)}
- Limitations: Small, historical and drawn from a narrow collection context.

## Method

- Baseline: {evaluation['baseline']}
- Candidate: {evaluation['selected_model']}
- Selected settings: {best_parameters}
- Selection: Macro F1 with five-fold stratified cross-validation on training data.
- Final evaluation: One held-out stratified test split.
- Random seed: {evaluation['random_seed']}
- scikit-learn version: {evaluation['scikit_learn_version']}

## Results

| Measure | Result |
|---|---:|
| Baseline CV macro F1 mean | {evaluation['baseline_cv_macro_f1_mean']:.3f} |
| Candidate CV macro F1 mean | {evaluation['model_cv_macro_f1_mean']:.3f} |
| Candidate CV macro F1 standard deviation | {evaluation['model_cv_macro_f1_std']:.3f} |
| Baseline test macro F1 | {evaluation['baseline_test_macro_f1']:.3f} |
| Candidate test accuracy | {evaluation['test_accuracy']:.3f} |
| Candidate test balanced accuracy | {evaluation['test_balanced_accuracy']:.3f} |
| Candidate test macro F1 | {evaluation['test_macro_f1']:.3f} |

### Class-Level Results

| Class | Precision | Recall | F1 | Test examples |
|---|---:|---:|---:|---:|
{chr(10).join(per_class_lines)}

### Confusion Matrix

The training and report-generation scripts create `reports/confusion_matrix.png` from the actual saved evaluation results. It is a generated project output, not a static image bundled with this lesson. Open that file after running `src/make_report.py` to inspect your own model's results.

Rows represent actual classes and columns represent predicted classes.
Off-diagonal cells identify which classes were confused.

## Error Review

Review the confusion matrix and the held-out examples before drawing
conclusions. A small test set can make per-class measurements uncertain.
Record examples of correct and incorrect predictions, and check whether the
labels and source measurements are reliable.

## Limitations

- The dataset contains only 178 records and three classes.
- The samples come from a specific historical collection context.
- The project uses one held-out random split, not a new external dataset.
- Strong performance on this teaching set does not prove generalisation to
  all wines.
- The project does not measure taste, quality, safety, health effects or
  consumer preference.
- Results may vary with library versions or a different split.

## Next Steps

1. Evaluate on a permitted independent dataset if its labels and features
   allow a valid comparison.
2. Inspect errors and feature quality with appropriate domain context.
3. Compare another model using the same development folds and metric.
4. Document how an external dataset differs from this teaching example.
5. Keep the project educational unless separate validation supports another use.

## Reproduction

From the project root:

1. Install the listed packages.
2. Run the training script.
3. Run the report-generation script.
4. Read this report and the saved evaluation.json.

The model file should only be loaded from a trusted source. The training code,
data-source notes, random seed and software version are part of the result.
"""

report_path = reports_dir / "final_report.md"
report_path.write_text(report, encoding="utf-8")

print("Saved:", report_path)
print("Saved:", reports_dir / "confusion_matrix.png")
~~~

Run it after training:

~~~bash
python src/make_report.py
~~~

The script creates a Markdown report and a confusion-matrix image from the saved evaluation file. It uses the actual metrics produced by your run rather than a copied score.

## Step 3: Explain the Confusion Matrix

The confusion matrix helps a reader see which classes were predicted correctly and which were mixed up. In a three-class problem, each row is one actual class and each column is one predicted class.

Do not describe every off-diagonal cell as equally important without context. A wrong prediction between two similar classes may have a different meaning from a wrong prediction involving a very different class. In this educational project, the matrix is used to practise error analysis, not to make claims about product safety or commercial quality.

When presenting results, state:

- How many examples were in the test set.
- Which metric is the main measure and why.
- The baseline score under the same evaluation plan.
- The candidate score and its variation across validation folds.
- Which errors appear in the confusion matrix.
- What information the experiment cannot establish.

## Step 4: Build a Short Presentation

A short presentation of six slides is enough for this capstone.

| Slide | Title | What to explain |
|---|---|---|
| 1 | The Question | The problem, prediction unit and intended use |
| 2 | The Data | Source, number of records, features, target and limitations |
| 3 | The Method | Baseline, pipeline, model selection and evaluation split |
| 4 | The Results | Cross-validation, test metrics and confusion matrix |
| 5 | What Can Go Wrong? | Error review, data limitations and risks |
| 6 | Conclusion and Next Steps | What was learned, what remains uncertain and what to do next |

For a non-technical audience, explain a metric in everyday language before using its abbreviation. Instead of saying only that macro F1 is 0.94, explain that it averages the balance between precision and recall across the three classes. Then explain why that measure was selected.

### A One-Minute Project Summary

Practise explaining the project in about one minute:

> I studied whether the chemical measurements in a small teaching dataset could be used to predict its recorded wine cultivar class. I compared a simple majority-class baseline with a scaled logistic-regression model. I selected the model settings using cross-validation on the training data and kept a separate test set for the final evaluation. The results show how this workflow performed on this dataset, but the sample is small and comes from a narrow collection context. The project does not measure wine quality or prove that the model will work on other wines. A next step would be to evaluate it on a permitted, independent dataset.

Change the summary to match your actual results. If the model did not beat the baseline, say so and explain what you learned.

## Honest Reporting: What Not to Claim

Avoid these statements:

- “The model is accurate everywhere.” A single test split cannot establish performance everywhere.
- “The chemical measurements cause a particular cultivar.” A predictive relationship is not automatically a causal explanation.
- “The model proves which wine is best.” The target is a recorded cultivar label, not quality or preference.
- “The model is production-ready.” The capstone has not completed external validation, operational monitoring or safety review.
- “The model has no errors.” The confusion matrix and held-out predictions should be inspected.

Prefer statements that name the data and evaluation setting:

- “On the held-out test split of this dataset, the model achieved…”
- “The largest observed confusion was between…”
- “This experiment does not test…”
- “The next validation step would be…”

## A Capstone Assessment Rubric

Use this rubric to assess the final submission. The points reward the quality of the process and the honesty of the explanation, not only the highest model score.

| Area | Points | Evidence |
|---|---:|---|
| Problem and project brief | 10 | Clear question, prediction unit, target and intended use |
| Dataset understanding | 15 | Source, licence, data dictionary, dataset card and limitations |
| Workflow and baseline | 15 | Appropriate split, baseline and documented pipeline |
| Model selection and evaluation | 20 | Valid cross-validation, held-out test and suitable metrics |
| Error analysis | 10 | Confusion matrix and meaningful explanation of mistakes |
| Reproducibility | 10 | Code, requirements, version, seed and instructions |
| Presentation and honest reporting | 10 | Clear story, accurate claims and understandable visuals |
| Risks and next steps | 10 | Limitations, intended-use boundaries and realistic follow-up |
| **Total** | **100** | |

A project does not need a perfect score to be a useful capstone. A carefully explained weak result can demonstrate stronger judgement than a high score produced through leakage or an unclear target.

## Common Mistakes

- **Showing every code cell in the presentation:** The audience needs the story and evidence, not a screen full of code.
- **Reporting only the best metric:** Include the baseline, chosen metric, class-level results and limitations.
- **Hiding incorrect predictions:** Error analysis is part of the project.
- **Using a graph with no labels:** Every figure needs a title, axis labels or a clear caption.
- **Confusing correlation with cause:** A predictive model does not automatically explain why an outcome occurred.
- **Leaving out the data source and licence:** A project cannot be responsibly reused without them.
- **Saying a model is ready for deployment:** A teaching capstone has not completed operational validation.
- **Forgetting reproduction instructions:** Another learner should be able to repeat the training and reporting steps.

## Practical Exercise

Prepare your final capstone handoff.

1. Ensure the training script runs from a clean project folder.
2. Generate the evaluation JSON and confusion-matrix image.
3. Create a one-page Markdown report using the actual run results.
4. Prepare six slides using the structure above.
5. Explain the baseline, main metric and one important error.
6. State at least three limitations.
7. Give two realistic next steps.
8. Ask a person who has not studied your code to read the report and explain the main finding back to you.
9. Revise any sentence or chart that the reader misunderstood.

### Answer Guidance

A strong presentation begins with the question, not the algorithm. It identifies the dataset and prediction target, explains how the model was tested and includes the baseline. It reports actual results, shows at least one meaningful error and states what the project cannot prove. The README and scripts should let another person repeat the work.

## Knowledge Check

1. What five questions should a capstone presentation answer?
2. What belongs in a project handoff?
3. Why should the report be generated from the saved evaluation record?
4. What does a confusion matrix show?
5. Why should the baseline appear in the presentation?
6. How can a result be described without overclaiming?
7. Why is a high score not proof of production readiness?
8. What information helps another person reproduce the result?
9. What is the purpose of a capstone assessment rubric?
10. Why can a carefully explained weak result still be valuable?

## Summary

A capstone is complete when another person can understand the question, inspect the data and method, reproduce the work and interpret the results. Use a clear report, a small number of meaningful visuals and a short presentation. Explain errors and limitations, avoid unsupported claims and identify what evidence is still needed. The final deliverable is the complete project and its explanation, not just a score or saved model.

## Key Terminology

- **Project handoff:** The files and instructions needed for another person to understand and reproduce the work.
- **Executive summary:** A short explanation of the problem, result and recommendation.
- **Confusion matrix:** A table of actual and predicted class counts.
- **Error analysis:** The inspection and explanation of incorrect predictions.
- **Limitation:** A boundary on what the data, method or evaluation can establish.
- **Reproducibility:** The ability to repeat the project using recorded code, data information, settings and environment details.
- **Risk register:** A record of possible problems, evidence, controls and owners.
- **Intended use:** The purpose for which a model or result is designed to be used.
- **Model card:** A document describing a model's intended uses, evaluation, limitations and other important information.
- **Honest reporting:** Presenting evidence, uncertainty and limitations without hiding unfavourable results.

## Further Reading

- [Scikit-learn: ConfusionMatrixDisplay](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.ConfusionMatrixDisplay.html).
- [NIST AI Risk Management Framework 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf).
- [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993).
- [The Datasheets for Datasets paper](https://arxiv.org/abs/1803.09010).
