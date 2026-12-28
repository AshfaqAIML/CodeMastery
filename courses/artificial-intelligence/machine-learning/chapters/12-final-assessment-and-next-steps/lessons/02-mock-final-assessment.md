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

A final assessment checks whether you can connect the ideas taught across a course. It is like a driving test: knowing the names of the pedals is useful, but you must also choose the right action in a changing situation.

This mock examination samples all 12 chapters of Machine Learning. It tests basic understanding, calculations, evaluation choices, problem diagnosis and practical judgement. It is designed for practice and self-review. It is not an official university or professional certification examination.

Attempt the questions before reading the answer guidance. Work without lesson notes, record your answers and mark them honestly.

## Learning Objectives

By the end of this lesson, you should be able to:

- Complete a timed assessment sampling all 12 course chapters.
- Answer multiple-choice questions about core machine-learning concepts.
- Calculate and interpret classification metrics.
- Explain data splitting, leakage, baselines and model evaluation.
- Design an appropriate evaluation workflow for an imbalanced prediction problem.
- Use answer explanations to plan further revision.

## Examination Instructions

| Item | Guidance |
|---|---|
| Total marks | 100 |
| Suggested time | 90 minutes |
| Section A | 24 multiple-choice questions, 2 marks each = 48 |
| Section B | 6 short-answer questions, 5 marks each = 30 |
| Section C | One integrated case study = 22 |
| Suggested practice target | 70 marks |
| Materials | Paper or a text editor for working; do not consult course notes |
| Marking | Use the answer key and rubrics after completing every question |

The suggested 70-mark target is a practice benchmark, not an externally recognised pass mark. Also check whether you have a serious weakness in a particular area; a total score alone does not show every gap.

## Section A — Multiple Choice

Choose the one best answer for each question. Each question is worth 2 marks. There are 24 questions, with two questions sampling each course chapter.

### Chapter 1 — A Tour of Machine Learning

**1.** A developer writes a fixed rule: if a temperature sensor reads above 30°C, switch on a fan. Another system learns from past weather records to estimate tomorrow's temperature. What is the main difference?

A. Both systems must use neural networks.

B. The first follows a hand-written rule; the second learns a pattern from examples.

C. The first is machine learning because it uses a sensor.

D. The second does not need data.

**2.** Which task is a regression problem?

A. Predict whether an email is spam or not spam.

B. Group customers without pre-existing group labels.

C. Estimate the delivery time in minutes.

D. Identify whether an image contains a cat.

### Chapter 2 — Data: The Raw Material

**3.** A table contains one row per customer and one column called annual_spend. What does the table's grain describe?

A. The font size used for the column names.

B. What one row represents—in this case, one customer.

C. The number of algorithms available.

D. The highest value in annual_spend.

**4.** A dataset contains several records for each patient, and the goal is to predict outcomes for patients not seen during training. Which split is usually the safer choice?

A. Randomly split rows, allowing the same patient in both sets.

B. Group the split by patient so a patient's records stay in one partition.

C. Sort columns alphabetically before splitting.

D. Duplicate rare rows into the test set.

### Chapter 3 — Your First Learning Algorithms

**5.** In k-nearest-neighbour regression, what usually happens when k is increased substantially?

A. The prediction uses fewer neighbours.

B. The prediction becomes an average of more nearby training targets and may become smoother.

C. The algorithm automatically becomes a neural network.

D. Feature scales no longer matter.

**6.** A regression model predicts 80 when the actual value is 75. If residual is defined as actual minus predicted, what is the residual?

A. -5

B. 5

C. 75

D. 155

### Chapter 4 — Classification, Properly

**7.** In a safety alert system, missing a truly positive case is especially costly. Which threshold change will often increase recall, while possibly increasing false positives?

A. Raise the positive-class threshold.

B. Lower the positive-class threshold.

C. Remove the target column.

D. Replace recall with training accuracy.

**8.** Which statement about logistic regression is correct?

A. It can estimate class probabilities, and a threshold turns those estimates into class decisions.

B. It always creates a decision tree.

C. It is only used for predicting continuous numbers.

D. Its predicted probabilities are always perfectly calibrated.

### Chapter 5 — Evaluation, Properly

**9.** What is a main benefit of k-fold cross-validation?

A. It guarantees that a model will work in production.

B. It evaluates a model across multiple train/validation partitions of the development data.

C. It removes the need for a final test set in every project.

D. It automatically fixes missing values.

**10.** A researcher scales the entire dataset before cross-validation, then reports the validation scores. What is the main concern?

A. The model has too few columns.

B. The scaler has used information from validation folds before evaluation.

C. The labels have become strings.

D. The dataset has too many examples.

### Chapter 6 — Neural Networks, Gently

**11.** A neuron receives inputs x₁ and x₂ with weights w₁ and w₂ and a bias b. What is the weighted input before applying its activation?

A. x₁ + x₂

B. w₁x₁ + w₂x₂ + b

C. w₁ + w₂ + b

D. x₁x₂ only

**12.** Why does a neural network use a non-linear activation function between layers?

A. To make every prediction equal to zero.

B. To allow stacked layers to represent non-linear relationships.

C. To remove the need for training data.

D. To prevent the network from having weights.

### Chapter 7 — Learning without Labels

**13.** What is the main purpose of k-means clustering?

A. Predict a known label using labelled examples.

B. Divide observations into k groups based on distances to cluster centres.

C. Calculate a regression slope.

D. Translate text into another language.

**14.** What does principal component analysis (PCA) do?

A. Finds directions that capture variation and represents data in a smaller number of components.

B. Guarantees that all outliers are removed.

C. Adds the target labels to the feature table.

D. Replaces every numeric value with a category.

### Chapter 8 — The Practical Workflow

**15.** Why should a StandardScaler usually be placed inside a scikit-learn pipeline when using cross-validation?

A. So it can see the entire dataset before the folds are made.

B. So it is fitted separately on each training fold and applied to that fold's validation data.

C. So the target labels are scaled together with all features.

D. So cross-validation can be skipped.

**16.** Which record is most useful for reproducing a machine-learning experiment?

A. Only the best score.

B. The dataset/source, split strategy, random seed, preprocessing, model settings, metrics and software versions.

C. Only the model's display name.

D. A screenshot of the laptop desktop.

### Chapter 9 — Pitfalls and Debugging

**17.** A dataset has 1,000 examples: 990 negative and 10 positive. A classifier predicts every example as negative and reports 99% accuracy. What is the most important conclusion?

A. The model is excellent because accuracy is high.

B. Accuracy hides the failure to identify any positive examples.

C. The dataset is balanced.

D. Precision and recall must both equal 99%.

**18.** You want to choose a classification threshold. Where should you make that choice?

A. On validation data or within the development process, before the final test evaluation.

B. By repeatedly trying thresholds on the final test set.

C. By selecting the threshold that makes training accuracy exactly 100%.

D. By choosing a random threshold after reporting the result.

### Chapter 10 — Machine Learning in the Wild

**19.** A collaborative recommender is primarily based on:

A. Similarities or patterns in interactions among users and items.

B. Only the colour of an item.

C. A chronological train/test split for every task.

D. Hand-written if/else rules exclusively.

**20.** You are forecasting next week's electricity demand from historical daily usage. Which evaluation design is generally most appropriate?

A. Randomly shuffle every day into train and test without regard to time.

B. Train on earlier periods and evaluate on a later chronological period.

C. Use next week's actual demand as an input feature.

D. Evaluate only on the training period.

### Chapter 11 — Capstone Project

**21.** During model selection, what should happen to the final test set?

A. Use it to tune every model parameter.

B. Keep it untouched until the chosen workflow is ready for the final evaluation.

C. Include it in the baseline but not the candidate.

D. Repeatedly inspect it and choose the best-performing model.

**22.** A proposed feature is recorded only after the outcome being predicted. What should you do?

A. Include it because it improves the score.

B. Remove it from inputs or redesign the prediction task because it is unavailable at prediction time and may leak the target.

C. Duplicate it to increase the sample size.

D. Rename the feature to hide its meaning.

### Chapter 12 — Final Assessment and Next Steps

**23.** What is the strongest evidence that you are ready to move to an advanced topic?

A. You recognise all the chapter titles.

B. You can independently explain and apply the core skills, and can identify the remaining gaps honestly.

C. You have memorised the answer key.

D. You have completed the course videos at double speed.

**24.** Your self-assessment shows strong data handling but weak neural-network understanding. What is the most sensible next action?

A. Ignore the gap and claim mastery of every topic.

B. Review neuron calculations, activations and training using practical exercises before starting a heavily neural topic.

C. Start by memorising advanced architecture names.

D. Delete the previous project.

## Section B — Short Answers

Each question is worth 5 marks. Write in complete sentences and show calculations where requested.

**25. Classification metrics**

A classifier produces the following counts:

| | Predicted positive | Predicted negative |
|---|---:|---:|
| Actual positive | 36 | 4 |
| Actual negative | 24 | 136 |

Calculate:

a. Precision.

b. Recall.

c. Explain in one or two sentences what the difference between these two values means for this classifier.

**26. Regression evaluation**

A house-price model has a training MAE of 2,000 currency units and a validation MAE of 18,000. A second model has training MAE of 7,000 and validation MAE of 9,000.

Which model appears to generalise better, and why? Name one further check you would perform before choosing it.

**27. Unsupervised learning**

Explain the difference between clustering and classification. Give one example of a question that could be investigated with PCA. State one reason a cluster should not automatically be treated as a real-world category.

**28. Choosing a split**

A dataset contains several monthly records per shop. Your goal is to predict demand for future months at shops whose records may also appear in the historical data.

Describe a sensible split strategy and explain how you would avoid using future information. State what you would change if the goal were to predict for entirely new shops.

**29. Leakage and experiment design**

A data scientist imputes missing values and scales all records before splitting the dataset. They then use cross-validation to select a model and report the highest score. Identify two problems and describe a safer workflow.

**30. Choosing an application metric**

A text classifier is designed to identify rare spam messages. Explain why accuracy alone may be misleading. Name two class-aware measures and describe what each tells you.

## Section C — Integrated Case Study

**31. A Rare-Event Prediction Project — 22 marks**

A delivery company wants to identify orders that may result in a confirmed delivery failure. It has historical records with one row per order. Only about 2% of orders have a confirmed failure label.

The available columns include:

- order_time
- delivery_region
- carrier
- promised_delivery_date
- actual_delivery_date
- distance_km
- investigation_result
- failure_confirmed

The company wants a prediction early enough to contact a customer or arrange an alternative delivery. The final investigation result is recorded after the delivery outcome is known.

Write a concise project plan that answers all parts below:

a. Define the prediction unit, target and prediction time. Identify at least one feature that must be excluded from an early prediction model and explain why. (4 marks)

b. State two dataset checks you would perform before modelling, including one check concerning labels or missing data. (3 marks)

c. Recommend a train/validation/test strategy that respects the time of the orders. Explain how you would prevent future records from helping predict earlier orders. (3 marks)

d. Define a simple baseline and explain why an always-negative prediction may be misleading. (2 marks)

e. Describe a modelling and preprocessing approach that avoids leakage during validation. (4 marks)

f. Name suitable evaluation measures for the rare positive class and explain the precision/recall trade-off for this business use. (3 marks)

g. Name one failure mode to investigate and one monitoring or human-review control that should exist before operational use. (3 marks)

Do not write code for this question. Focus on the decisions and the reasons for them.

## End of Examination

Stop here before reading the answer guidance. Record your total marks only after marking each response against the explanations and rubrics below.

---

## Answer Key — Section A

| Question | Correct answer | Explanation |
|---:|:---:|---|
| 1 | B | A fixed rule follows instructions written by a person; a learned system uses examples to estimate a pattern. |
| 2 | C | Delivery time is a numerical quantity, so the task is regression. |
| 3 | B | The grain states what one row represents. It is essential to interpret the table correctly. |
| 4 | B | Grouping by patient prevents records from the same patient appearing in both training and test partitions. |
| 5 | B | A larger k averages information from more neighbours and often smooths predictions. |
| 6 | A | Residual = actual − predicted = 75 − 80 = -5. |
| 7 | B | Lowering the threshold usually classifies more examples as positive, which can increase recall and also increase false positives. |
| 8 | A | Logistic regression can produce probability estimates; a chosen threshold converts a probability into a class decision. Calibration is not automatic. |
| 9 | B | Cross-validation repeats the fit-and-score process over multiple folds of development data. |
| 10 | B | The scaler learned from records in validation folds, so validation information influenced preprocessing. |
| 11 | B | A neuron's weighted input is the sum of each input multiplied by its weight, plus the bias. |
| 12 | B | Non-linear activations allow several layers to learn non-linear relationships. |
| 13 | B | k-means assigns observations to one of k groups around learned centres. |
| 14 | A | PCA finds directions of variation and can represent the data with fewer components. |
| 15 | B | Each cross-validation training fold should fit the scaler, then transform its validation fold. |
| 16 | B | Reproduction requires the data source, split, transformations, settings, scores and environment details. |
| 17 | B | A classifier that misses every positive case is not useful for the stated rare-positive task, despite high accuracy. |
| 18 | A | Threshold choice is part of model selection and belongs on development/validation data, not the final test set. |
| 19 | A | Collaborative filtering uses patterns of interaction across users and items. |
| 20 | B | A future forecast should be tested on a later period than the period used for training. |
| 21 | B | The final test set is a last independent check after model choices are complete. |
| 22 | B | A post-outcome field is not available at prediction time and can reveal information about the answer. |
| 23 | B | Readiness means independent explanation and application, not just exposure to titles or videos. |
| 24 | B | Review the specific gap and practise it before progressing into a topic that depends on it. |

## Answer Guidance — Section B

### Question 25 — Classification Metrics (5 marks)

- Precision = TP ÷ (TP + FP) = 36 ÷ (36 + 24) = 36 ÷ 60 = **0.60 or 60%**. (2 marks)
- Recall = TP ÷ (TP + FN) = 36 ÷ (36 + 4) = 36 ÷ 40 = **0.90 or 90%**. (2 marks)
- Interpretation: the classifier finds most actual positives, but 40% of its positive predictions are false positives. It may generate many unnecessary alerts. (1 mark)

### Question 26 — Regression Evaluation (5 marks)

The second model appears to generalise better because its training and validation MAE are closer, and its validation error is lower: 9,000 compared with 18,000. The first model has a large gap between training and validation error, which is evidence of possible overfitting. (3 marks)

Further checks could include cross-validation, reviewing the split, comparing with a simple baseline and checking whether both models use the same target units and held-out records. Do not select a model from training error alone. (2 marks)

### Question 27 — Unsupervised Learning (5 marks)

Classification learns from examples with known labels and predicts a label for new examples. Clustering groups observations without being given those labels. (2 marks)

PCA could reduce many measurements to two or three components so a learner can inspect broad patterns or prepare a smaller feature representation. (1 mark)

A cluster is a mathematical grouping based on the selected features and distance measure. It may not match a meaningful category in the real world; interpretation needs context and validation. (2 marks)

### Question 28 — Choosing a Split (5 marks)

Use a chronological split: train on earlier months, validate on a later block and reserve the latest block for final testing. Create features using only information available by each prediction time. Do not let future demand, future delivery results or later records influence earlier examples. (3 marks)

If the goal is to predict for entirely new shops, also keep shop groups separate—for example, hold out shops during evaluation—so the test represents unseen shops. Depending on the intended use, a time-and-group-aware design may be needed. (2 marks)

### Question 29 — Leakage and Experiment Design (5 marks)

Two issues are present:

- Imputation and scaling were fitted using the complete dataset, including records later used for validation or testing. (2 marks)
- Choosing the highest score after many comparisons can overfit the evaluation process, especially if the same validation results are repeatedly used for decisions. (1 mark)

Safer workflow: split the data first; place imputation, scaling and the model inside a pipeline; perform cross-validation on training data so each fold fits its own transformations; select settings using development data; and evaluate once on an untouched final test set. (2 marks)

### Question 30 — Choosing an Application Metric (5 marks)

Accuracy can appear high when negative examples are common, even if the classifier misses many spam messages. (2 marks)

Suitable measures include:
- **Precision:** Of messages flagged as spam, how many really are spam?
- **Recall:** Of all actual spam messages, how many did the classifier find?

Award up to 3 marks for naming and correctly explaining two measures. F1 or average precision may also be discussed if accurately explained.

## Answer Guidance — Section C

### Question 31 — Rare-Event Prediction Project (22 marks)

A strong answer could include the following:

**a. Prediction unit, target and time (4 marks)**

- Prediction unit: one order.
- Target: whether that order will have a confirmed delivery failure.
- Prediction time: a clearly specified moment early enough for the company to intervene, such as when the order is accepted or dispatched.
- Exclude actual_delivery_date and investigation_result from an early prediction model because they are recorded after the prediction point or after the outcome. Using them would reveal future information.

Award 1 mark for each of these elements, including the explanation of excluded fields.

**b. Dataset checks (3 marks)**

Useful checks include: confirm one row really represents one order; inspect duplicate order IDs; check missingness and invalid dates; verify that failure_confirmed is consistently defined; examine the label delay and whether unresolved orders are incorrectly marked negative; and inspect the time period and regional/carrier coverage.

Award up to 3 marks for two specific, justified checks.

**c. Time-aware split (3 marks)**

Use earlier orders for training, a subsequent time block for validation and the latest block for final testing. Compute every feature as it would have been available at the stated prediction time. Do not shuffle later orders into earlier training periods. If the same customers, routes or carriers create dependence that matters to the intended use, consider additional group-aware evaluation.

Award up to 3 marks for chronological separation and prevention of future information.

**d. Baseline (2 marks)**

Start with a simple DummyClassifier or a fixed policy based on the training prevalence. An always-negative model may achieve about 98% accuracy when only 2% of orders fail, yet it finds no failures. It does not meet the business goal. A useful baseline must be assessed with positive-class measures as well as accuracy.

Award 2 marks for a simple baseline and the explanation of why accuracy alone misleads.

**e. Modelling and preprocessing (4 marks)**

A suitable first model could be logistic regression or a tree-based classifier. Build a pipeline that handles missing values and encodes categorical fields using transformations fitted inside each training fold. Compare candidates using the same time-aware validation plan. If a resampling or class-weighting method is used, apply it only within the training portion of each fold. Keep the final test block unused during selection.

Award up to 4 marks for a reasonable model, leakage-safe preprocessing and correct validation process.

**f. Evaluation measures and threshold (3 marks)**

Use a precision-recall curve, precision, recall, F1 or average precision, together with the confusion matrix and the positive-class count. Precision describes how many flagged orders really fail. Recall describes how many of all failing orders are found. A lower threshold may catch more failures but create more false alerts and unnecessary interventions. Choose the operating threshold using validation evidence and the actual cost of missed failures versus unnecessary contact.

Award up to 3 marks for suitable rare-event measures and a correctly explained trade-off.

**g. Failure mode and controls (3 marks)**

Possible failure modes: new carrier behaviour, seasonal changes, delayed or inaccurate labels, a region with very few examples, changes in order mix or a feedback loop where only flagged orders receive extra investigation. Controls could include monitoring input and error rates, reviewing outcomes by region/carrier, human review before a disruptive intervention, an appeal or correction process and a fallback rule when data are missing or performance deteriorates.

Award up to 3 marks for one concrete failure mode and one justified control.

## Suggested Performance Bands

| Score | Interpretation | Recommended action |
|---:|---|---|
| 90–100 | Strong command of the course concepts and applied judgement. | Complete a fresh project extension and deepen a chosen specialism. |
| 80–89 | Good overall understanding, with a few topics to strengthen. | Review errors and complete one additional end-to-end exercise. |
| 70–79 | A useful working foundation, but some skills remain uncertain. | Revise the weakest chapters before advancing. |
| 60–69 | Partial understanding; important concepts need more practice. | Revisit the relevant lessons and repeat the applied questions. |
| Below 60 | Several foundations are not yet reliable. | Return to the foundational chapters and rebuild the workflow step by step. |

A score is only one piece of evidence. If you lose marks on a critical issue such as leakage, split design or the meaning of the target, revisit that skill even when the total score is high.

## Review Your Mistakes

For every missed question, record:

| Field | What to write |
|---|---|
| Question | The question number and topic |
| My answer | What you selected or wrote |
| Correct idea | The answer and reason |
| Why I missed it | Misunderstanding, forgotten formula, careless reading or weak application |
| Next practice | One specific lesson, calculation or coding exercise |
| Retest evidence | A new example completed without notes |

Do not simply memorise the answer letters. Rewrite the question in your own words and try a different example.

## Practical Exercise

Complete the mock assessment under the suggested 90-minute limit. Mark it using the answer key, then:

1. Calculate your total out of 100.
2. Record your marks for Sections A, B and C separately.
3. List the three concepts that caused the most difficulty.
4. Revisit the related course lessons.
5. Complete one new practical task for the most important gap.
6. Retake only the questions you missed after a few days, using new examples where possible.

### Answer Guidance

A useful retake demonstrates understanding, not recall of the previous answer key. For example, after missing a threshold question, explain how false positives and false negatives change when the threshold moves. After missing a leakage question, draw the correct split-and-pipeline order and explain which data each step may see.

## Knowledge Check

1. How many marks are available in each examination section?
2. Why are there two multiple-choice questions for each course chapter?
3. Why should you answer the assessment before reading the answer key?
4. Why can a 99% accuracy score be poor for a rare-event task?
5. Why should the delivery failure project use time-aware evaluation?
6. Why should threshold selection occur before final test evaluation?
7. What is the difference between a wrong answer and a knowledge gap that requires practical revision?
8. How should you respond to a high total score that still contains a critical leakage mistake?

## Summary

The mock final samples the complete course with multiple-choice, short-answer and applied questions. Mark the work using the explanations and rubrics, then turn mistakes into specific practice tasks. A score is useful only when it helps you understand what you can do independently and what still needs work.

## Key Terminology

- **Mock examination:** A practice assessment designed to resemble a final examination.
- **Marking rubric:** A guide that explains how marks are awarded.
- **Distractor:** An incorrect multiple-choice option designed to test understanding.
- **Integrated case study:** A problem that requires several course skills to be used together.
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
