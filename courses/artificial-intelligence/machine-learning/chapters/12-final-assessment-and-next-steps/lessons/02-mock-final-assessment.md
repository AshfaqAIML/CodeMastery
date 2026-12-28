---
lesson_id: MACHINE-LEARNING-CH12-L02
title: "Mock Final Assessment"
chapter_id: MACHINE-LEARNING-CH12
course_id: MACHINE-LEARNING
status: completed
order: 2
---

# Mock Final Assessment

## Lesson Overview

This mock final assessment brings together the ideas and practical decisions from all 12 chapters. It tests whether you can explain concepts, calculate simple measures, recognise flawed workflows and make sound decisions in unfamiliar situations.

A **mock examination** is a practice test that resembles a final examination. It is like a driving test: knowing the names of the pedals is useful, but you must also choose the right action in a changing situation.

This paper is worth 100 marks and has a suggested duration of 90 minutes. Attempt it before reading the answer guidance. It is a learning tool, not an official university examination, professional certification or guarantee of job readiness.

## Learning Objectives

By the end of this lesson, you should be able to:

- Attempt an integrated assessment sampling all 12 course chapters.
- Explain the reasoning behind multiple-choice answers.
- Calculate basic regression and classification measures.
- Identify leakage, poor split choices and misleading evaluation.
- Design an evaluation workflow for a rare-event prediction task.
- Use marking guidance to plan targeted revision.

## Examination Instructions
![The structure of the 100-mark mock final assessment](./02-mock-exam-structure.svg)


| Item | Guidance |
|---|---|
| Total marks | 100 |
| Suggested time | 90 minutes |
| Section A | 24 multiple-choice questions × 2 = 48 |
| Section B | 6 short-answer questions × 5 = 30 |
| Section C | One integrated case study = 22 |
| Materials | Paper or text editor; basic calculator permitted |
| Marking | Use the answer guidance only after completing the paper |

Section A contains exactly two questions for each chapter. Section B tests explanation and calculation. Section C checks whether you can combine the course skills in a new problem.

---

## Section A — Multiple Choice (48 marks)

Choose one best answer. Each question is worth 2 marks.

### Chapter 1 — A Tour of Machine Learning

**1.** A developer writes a fixed rule: if a temperature sensor reads above 30°C, switch on a fan. Another system learns from past weather records to estimate tomorrow's temperature. What is the main difference?

A. Both systems must use neural networks.  
B. The first follows a hand-written rule; the second learns a pattern from examples.  
C. The first is machine learning because it uses a sensor.  
D. The second does not need data.

**2.** Which task is a regression problem?

A. Predict whether an email is spam.  
B. Group customers without known labels.  
C. Estimate delivery time in minutes.  
D. Identify whether an image contains a cat.

### Chapter 2 — Data: The Raw Material

**3.** A table contains one row per customer and columns for age, city and annual spending. What does the table's *grain* describe?

A. The font size used for column names.  
B. What one row represents—in this case, one customer.  
C. The number of algorithms available.  
D. The highest value in annual spending.

**4.** A dataset contains several records for each patient. The goal is to predict outcomes for patients not seen during training. Which split is usually safer?

A. Randomly split rows, allowing a patient in both sets.  
B. Group the split by patient so each patient's records stay in one partition.  
C. Sort columns alphabetically before splitting.  
D. Duplicate rare rows into the test set.

### Chapter 3 — Your First Learning Algorithms

**5.** In k-nearest-neighbour regression, what usually happens when k is increased substantially?

A. The prediction uses fewer neighbours.  
B. The prediction uses more nearby training targets and may become smoother.  
C. The algorithm automatically becomes a neural network.  
D. Feature scales no longer matter.

**6.** A model predicts 80 when the actual value is 75. If residual is defined as actual minus predicted, what is the residual?

A. -5  
B. 5  
C. 75  
D. 155

### Chapter 4 — Classification, Properly

**7.** In a safety alert system, missing a true positive is especially costly. Which threshold change will often increase recall, while possibly increasing false positives?

A. Raise the positive-class threshold.  
B. Lower the positive-class threshold.  
C. Remove the target column.  
D. Replace recall with training accuracy.

**8.** Which statement about logistic regression is correct?

A. It can estimate class probabilities, and a threshold turns those estimates into class decisions.  
B. It always creates a decision tree.  
C. It is only used for continuous numerical prediction.  
D. Its predicted probabilities are always perfectly calibrated.

### Chapter 5 — Evaluation, Properly

**9.** What is a main benefit of k-fold cross-validation?

A. It guarantees a model will work in production.  
B. It evaluates a model across multiple train/validation partitions of development data.  
C. It removes the need for a final test set in every project.  
D. It automatically fixes incorrect labels.

**10.** A researcher scales the complete dataset before cross-validation. What is the main concern?

A. The model cannot accept numerical data.  
B. Information from validation folds can influence preprocessing.  
C. Scaling always reduces accuracy.  
D. The dataset becomes too small.

### Chapter 6 — Neural Networks, Gently

**11.** A neuron receives inputs x₁ and x₂ with weights w₁ and w₂ and a bias b. What is its weighted input before activation?

A. x₁ + x₂  
B. w₁x₁ + w₂x₂ + b  
C. w₁ + w₂ + b  
D. x₁x₂ only

**12.** Why does a neural network use a non-linear activation function between layers?

A. To make every prediction zero.  
B. To allow stacked layers to represent non-linear relationships.  
C. To remove the need for training data.  
D. To prevent the network from having weights.

### Chapter 7 — Learning without Labels

**13.** What is the main purpose of k-means clustering?

A. Predict a known label using labelled examples.  
B. Divide observations into k groups based on distance to cluster centres.  
C. Calculate a regression slope.  
D. Translate text.

**14.** What does principal component analysis (PCA) do?

A. Finds directions that capture variation and represents data in fewer components.  
B. Guarantees that all outliers are removed.  
C. Adds target labels to the feature table.  
D. Replaces every numeric value with a category.

### Chapter 8 — The Practical Workflow

**15.** Why should a StandardScaler usually be placed inside a scikit-learn pipeline when using cross-validation?

A. So it sees the entire dataset before folds are made.  
B. So it is fitted separately on each training fold and applied to that fold's validation data.  
C. So target labels are scaled with every feature.  
D. So cross-validation can be skipped.

**16.** Which record is most useful for reproducing a machine-learning experiment?

A. Only the best score.  
B. Dataset source, split strategy, random seed, preprocessing, model settings, metrics and software versions.  
C. Only the model's display name.  
D. A screenshot of the desktop.

### Chapter 9 — Pitfalls and Debugging

**17.** A dataset has 1,000 examples: 990 negative and 10 positive. A classifier predicts every example as negative and reports 99% accuracy. What is the most important conclusion?

A. The model is excellent because accuracy is high.  
B. Accuracy hides the failure to identify any positive examples.  
C. The dataset is balanced.  
D. Precision and recall must both equal 99%.

**18.** Training and validation scores are both poor. Which issue should you investigate first?

A. Possible underfitting, unsuitable features or a data/implementation problem.  
B. A model that memorises every training example.  
C. A validation set with too many correct predictions.  
D. A perfect threshold.

### Chapter 10 — Machine Learning in the Wild

**19.** Why can a recommendation system create a feedback loop?

A. It always trains without data.  
B. Recommendations influence what people see and interact with, which then influences future training data.  
C. It cannot rank items.  
D. It uses only regression.

**20.** You forecast next week's demand from daily historical sales. Which practice is most appropriate?

A. Randomly shuffle all dates and ignore chronology.  
B. Use a time-aware split and compare with a suitable naive or seasonal baseline.  
C. Use future sales as input features.  
D. Report only training error.

### Chapter 11 — Capstone Project

**21.** When should the final held-out test set be used?

A. Repeatedly during feature selection.  
B. After important model and analysis choices are complete, for final evaluation.  
C. To choose the best threshold repeatedly.  
D. To fit the scaler before cross-validation.

**22.** Which item makes a capstone easier for another person to reproduce?

A. A screenshot of the score only.  
B. A README, environment requirements, training script, data-source notes and saved evaluation details.  
C. A list of model names without code.  
D. A claim that the result is guaranteed.

### Chapter 12 — Final Assessment and Next Steps

**23.** Which is the strongest evidence that you understand a chapter?

A. You remember its title.  
B. You recognise a definition from four options.  
C. You can solve a new example independently and explain why your approach is suitable.  
D. You watched every video.

**24.** Which statement best distinguishes Data Science from Deep Learning?

A. Data Science always requires neural networks.  
B. Deep Learning is a family of neural-network methods; Data Science is a broader practice that may use statistics, analysis and machine learning.  
C. They are identical terms.  
D. Data Science never uses programming.

---

## Section B — Short Answer (30 marks)

Answer in a few clear sentences. Each question is worth 5 marks. Show your calculations.

**25. Regression error calculation.** A model predicts house prices of 100, 120 and 140 (in thousands). The actual prices are 110, 110 and 150. Calculate the three absolute errors and the mean absolute error (MAE). Explain the result.

**26. Precision and recall.** A fraud detector identifies 40 transactions as suspicious. Twenty-eight are truly fraudulent. There are 35 fraudulent transactions in total. Calculate precision and recall. Explain why both are useful.

**27. Split and leakage.** You are building a model to predict whether a patient will be readmitted within 30 days. A discharge summary is entered after the prediction moment and may contain information about the later outcome. Explain why it should not be used and suggest a safer evaluation plan.

**28. Underfitting and overfitting.** A model has training accuracy of 72% and validation accuracy of 70%. A much more complex model has training accuracy of 99% but validation accuracy of 68%. Interpret the likely behaviour and propose one improvement to investigate.

**29. Unsupervised learning.** A retailer groups customers using purchase frequency, average basket value and time since last purchase. Explain one useful role for clustering, one limitation of the resulting groups and one reason to scale the features.

**30. Responsible project reporting.** Name five items that should appear in a reproducible machine-learning project handoff. Explain why a high test score alone does not prove that a system is ready for real-world use.

---

## Section C — Integrated Case Study (22 marks)

### Predicting Rare Delivery Failures

A delivery company wants to identify orders at risk of arriving late. It has 80,000 historical orders, and 1,200 were recorded as late. Each row represents one order. Available fields include:

- Order creation time.
- Promised delivery date.
- Distance to destination.
- Delivery route.
- Weather observations recorded at order creation.
- Driver assignment.
- Actual delivery time.
- A customer complaint recorded after delivery.

The company wants a prediction immediately after an order is created so it can decide whether to offer an early intervention. The team proposes a random split, uses accuracy as its only measure and includes actual delivery time and the later customer complaint as features.

**31(a). Task definition — 3 marks.** State the prediction unit, target, prediction time and intended use.

**31(b). Feature audit — 4 marks.** Identify the two clearly invalid future-information features. Explain why they are invalid. Name one other feature whose availability should be checked.

**31(c). Evaluation plan — 5 marks.** Propose an appropriate split strategy and explain how you would use development data, cross-validation and a final test period.

**31(d). Baseline and measures — 4 marks.** Suggest a simple baseline and name at least three measures more informative than accuracy alone for this rare-event task. Explain one trade-off.

**31(e). Responsible next step — 6 marks.** Name three risks or limitations to investigate before operational use. Give one realistic next experiment and explain how you would judge whether it helps.

---

# Answer Guidance and Marking Rubric

Do not read this section until you have completed the questions.

## Section A — Multiple-Choice Answers (48 marks)

Each correct answer earns 2 marks.

| Question | Answer | Explanation |
|---:|:---:|---|
| 1 | B | One system follows a fixed human-written rule; the other learns patterns from examples. |
| 2 | C | Delivery time is a numerical quantity, so this is regression. |
| 3 | B | Grain means what one row represents. |
| 4 | B | Grouping by patient prevents a patient's records appearing in both partitions. |
| 5 | B | A larger k uses more neighbours and often smooths predictions. |
| 6 | A | Residual = actual − predicted = 75 − 80 = -5. |
| 7 | B | Lowering the threshold often finds more positives, increasing recall and possibly false alarms. |
| 8 | A | Logistic regression can estimate probabilities; a threshold converts them into decisions. Calibration is not automatic. |
| 9 | B | Cross-validation repeats evaluation over several development-data partitions. |
| 10 | B | The scaler learned from validation-fold information before the fold was evaluated. |
| 11 | B | Weighted input is the sum of input-weight products plus bias. |
| 12 | B | Non-linear activations let stacked layers represent non-linear relationships. |
| 13 | B | k-means assigns observations to one of k groups around learned centres. |
| 14 | A | PCA represents data through directions of variation; it does not establish causal or semantic meaning. |
| 15 | B | Each fold's training portion fits the scaler, which is then applied to that fold's validation portion. |
| 16 | B | Reproduction needs source data, split, transformations, settings, metrics and environment details. |
| 17 | B | The classifier misses every positive case despite high accuracy. |
| 18 | A | Poor training and validation performance can indicate underfitting or broader data/implementation problems. |
| 19 | B | Recommendations influence exposure and behaviour, changing the data collected later. |
| 20 | B | A forecast should be evaluated on a later period than the one used for training. |
| 21 | B | The final test set is the last independent check after choices are complete. |
| 22 | B | Code, environment, data notes and results let another person inspect and reproduce the workflow. |
| 23 | C | Independent transfer to a new example is stronger evidence than recognition or attendance. |
| 24 | B | Deep Learning is a modelling family; Data Science is a broader discipline of data-based inquiry. |

## Section B — Suggested Answers (30 marks)

### 25. Regression error calculation — 5 marks

Absolute errors:

- First: |100 − 110| = 10.
- Second: |120 − 110| = 10.
- Third: |140 − 150| = 10.

MAE = (10 + 10 + 10) / 3 = **10 thousand**.

The predictions differ from the actual prices by an average absolute amount of 10 thousand in this small example.

Marking: 1 mark for each absolute error (3), 1 for MAE, 1 for interpretation.

### 26. Precision and recall — 5 marks

- True positives = 28.
- Predicted positives = 40.
- Actual positives = 35.
- False positives = 40 − 28 = 12.
- False negatives = 35 − 28 = 7.

Precision = 28 / 40 = **70%**.

Recall = 28 / 35 = **80%**.

Precision tells us how many flagged transactions were truly fraudulent. Recall tells us how many of all fraudulent transactions were found. Higher recall may catch more fraud but can increase false alarms and investigation workload.

Marking: 2 marks for precision, 2 for recall, 1 for interpretation.

### 27. Split and leakage — 5 marks

The discharge summary is entered after the prediction moment and may contain information about the outcome. It is not a valid input for an early prediction; including it creates future-information leakage. Define the prediction time precisely, retain only fields available then, and choose a patient-grouped or time-aware split according to the intended use. Fit preprocessing within each development fold and reserve a final untouched evaluation set.

Marking: 2 marks for leakage reasoning, 1 for prediction-time audit, 2 for a defensible evaluation plan.

### 28. Underfitting and overfitting — 5 marks

The first model has similarly modest training and validation accuracy, which may indicate underfitting or insufficient information. The complex model fits training data very closely but performs worse on validation data, suggesting overfitting. Investigate regularisation, lower complexity, better features, more representative data or a more suitable validation design. Make these choices using development data.

Marking: 2 marks for the first model, 2 for the second, 1 for an improvement.

### 29. Unsupervised learning — 5 marks

Clustering can group customers with similar purchasing behaviour so the retailer can explore patterns or design service experiments. The clusters are mathematical groupings, not guaranteed natural customer types; they depend on features, scaling, distance and the chosen number of groups. Scaling matters because frequency, currency and days have different ranges, and a large-range feature may dominate a distance calculation.

Marking: 2 marks for a useful role, 1 for a limitation, 2 for scaling.

### 30. Responsible project reporting — 5 marks

Any five suitable items earn marks:

- Clear problem statement, prediction unit and intended use.
- Dataset source, licence, version and data dictionary.
- Training and evaluation code.
- Package requirements and software versions.
- Split strategy, random seed and model settings.
- Baseline and selected metrics.
- Error analysis and limitations.
- Model and evaluation artifacts, with safe loading guidance.
- Reproduction instructions and a clear README.

A high test score comes from one dataset, split and evaluation design. It does not establish performance on different populations or future periods. It also does not prove fairness, security, usefulness, operational reliability or safe human decision-making.

Marking: 3 marks for five valid items, 2 for explaining limits of test performance.

## Section C — Case Study Marking Guide (22 marks)

### 31(a). Task definition — 3 marks

- Prediction unit: one order.
- Target: whether the order will arrive late, using a clearly defined business rule.
- Prediction time: immediately after order creation.
- Intended use: help operations decide whether to intervene before lateness occurs.

Award up to 3 marks for a complete and consistent definition.

### 31(b). Feature audit — 4 marks

The two clearly invalid features are:

- **Actual delivery time:** known only after delivery.
- **Customer complaint after delivery:** recorded after the prediction moment.

Both are future information. Driver assignment should also be checked: is it known at order creation, or assigned later? Promised date, route, distance and weather may be usable only if they are available and recorded at the stated prediction time.

Marking: 2 marks for both invalid features, 1 for timing explanation, 1 for another audited feature.

### 31(c). Evaluation plan — 5 marks

Use a chronological split: develop on earlier orders and test on a later period. Use cross-validation inside the development period, respecting time where needed. Keep the later final test period untouched until choices are complete. Fit preprocessing, feature selection, resampling and threshold selection only within development folds. If repeated orders from the same customer or route create dependence relevant to the goal, add group-aware checks.

Marking: 2 marks for time-aware split, 1 for cross-validation, 1 for final test, 1 for leakage-safe development.

### 31(d). Baseline and measures — 4 marks

A simple baseline could predict every order as on-time or use a prevalence-aware dummy classifier. More informative measures include precision, recall, F1, PR-AUC/average precision, balanced accuracy and the confusion matrix. Higher recall may identify more late orders but can create more false alarms and intervention costs.

Marking: 1 for baseline, 2 for measures, 1 for trade-off.

### 31(e). Responsible next step — 6 marks

Risks may include changing weather or traffic, uneven performance across routes or areas, an unclear definition of lateness, false alarms causing unnecessary cost, missed late orders, incomplete historical records, automation bias, or privacy/access concerns.

A realistic next experiment is a time-based pilot comparing the baseline and candidate on a later period. Measure precision, recall, false-alert workload and calibration. Where possible, evaluate whether interventions actually reduce late deliveries; better prediction alone does not prove that acting on predictions improves outcomes.

Marking: 3 for three distinct risks, 2 for a sensible experiment, 1 for meaningful success measures.

## Interpreting Your Result

| Score | Suggested study interpretation |
|---:|---|
| 90–100 | Strong performance on this practice assessment; verify it with practical work. |
| 80–89 | Good grasp with some targeted gaps. |
| 70–79 | Reasonable understanding; revise missed applied questions. |
| 50–69 | Important gaps remain; revisit relevant chapters and exercises. |
| 0–49 | Rebuild the foundations in sequence and attempt the mock again later. |

These are practice bands, not official grades or professional certification. Regardless of total score, treat mistakes involving leakage, invalid splits, misleading measures or future information as priority revision items.

## Build a Correction Log

| Question | Topic | Why my answer was weak | Correct idea | Retest evidence |
|---|---|---|---|---|
| Example: 10 | Leakage | I fitted the scaler before cross-validation. | Fit transformations inside each training fold. | Build and explain a safe pipeline. |

Do not just memorise the answer key. Create a new example and solve it. If you missed a threshold question, explain how false positives and false negatives change when the threshold moves. If you missed leakage, draw the split-and-pipeline order and explain which data each step may see.

## Knowledge Check

1. How many marks are available in each section?
2. Why are there two multiple-choice questions for every chapter?
3. Why should you finish the assessment before reading the answer key?
4. Why can 99% accuracy be poor for a rare-event task?
5. Why should the delivery problem use a time-aware evaluation?
6. Why should threshold selection happen before final test evaluation?
7. How is a wrong answer different from a practical knowledge gap?
8. What should you do if a high total score includes a critical leakage mistake?

## Summary

The mock final samples the complete course through multiple-choice, short-answer and applied questions. Mark your work using the explanations and rubrics, then turn mistakes into specific practice tasks. A score is useful only when it helps you understand what you can do independently and what still needs work.

## Key Terminology

- **Mock examination:** A practice assessment designed to resemble a final examination.
- **Marking rubric:** A guide that explains how marks are awarded.
- **Distractor:** An incorrect multiple-choice option designed to test understanding.
- **Integrated case study:** A problem requiring several course skills together.
- **Performance band:** A descriptive range used to interpret an assessment score.
- **Retest:** A later assessment used to check whether a skill has improved.
- **False positive:** A negative case incorrectly predicted as positive.
- **False negative:** A positive case incorrectly predicted as negative.
- **Precision:** The proportion of predicted positives that are truly positive.
- **Recall:** The proportion of actual positives that are correctly found.

## Further Reading

- [Scikit-learn: Model evaluation](https://scikit-learn.org/stable/modules/model_evaluation.html).
- [Scikit-learn: Cross-validation](https://scikit-learn.org/stable/modules/cross_validation.html).
- [Scikit-learn: Precision-recall](https://scikit-learn.org/stable/auto_examples/model_selection/plot_precision_recall.html).
- Revisit the worked examples and end-of-chapter checks throughout this course.
