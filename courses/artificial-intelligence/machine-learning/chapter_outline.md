# Machine Learning — Chapter Outline

> Course ID `MACHINE-LEARNING` · domain `artificial-intelligence` · 12 chapters · 48 lessons (4 published, 44 completed manuscripts, 0 planned).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

From linear regression to neural networks. Learn how machines learn — supervised, unsupervised, and the math behind it. Teaching computers to learn from data. The course is designed as a complete beginner-to-competency journey: A Tour of Machine Learning → Data: The Raw Material → Your First Learning Algorithms → Classification, Properly → Evaluation, Properly → Neural Networks, Gently → Learning without Labels → The Practical Workflow → Pitfalls and Debugging → Machine Learning in the Wild → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what learning from data means and which problems genuinely call for machine learning.
- Train, evaluate and improve the core models — regression, classification, clustering — with honest measurements.
- Run a real end-to-end workflow: question, data cleaning, split, baseline, model, evaluation and presentation.
- Diagnose the classic failures — leakage, overfitting, imbalance — before they fool anyone.

## Complete Chapter Index

### Chapter 1 — A Tour of Machine Learning

- **Directory:** `chapters/01-a-tour-of-machine-learning`
- **Purpose:** Preview the whole craft through its four published pillars — the idea, regression, classification and evaluation — before the course rebuilds each from the ground up.
- **Learning objectives:**
  - Explain learning from data with everyday analogies and name the main task families.
  - Explain how machine learning differs from ordinary programming and what it can realistically do.
  - Explain fitting a line to data at preview level and what its errors mean.
  - Explain predicting categories at preview level and the everyday problems it solves.
  - …plus 2 more lesson objectives recorded in the chapter file.
- **Concepts:** what learning means; regression preview; classification preview; evaluation preview.
- **Lessons:**
  - 1. What Is Machine Learning? *(completed)*
  - 2. Introduction to Machine Learning *(published)*
  - 3. Linear Regression *(published)*
  - 4. Classification *(published)*
  - 5. Model Evaluation and Cross-Validation *(published)*
  - 6. How This Course Is Organized *(completed)*
- **Practical work:** Learners classify five everyday apps as rule-based or learned, and hand-fit a line to a tiny scatter plot.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain learning from data with everyday analogies and name the main task families?

### Chapter 2 — Data: The Raw Material

- **Directory:** `chapters/02-data-the-raw-material`
- **Purpose:** Learn what learning-ready data looks like, how to select legitimate model inputs, how to clean records responsibly, and how to evaluate on genuinely unseen examples.
- **Learning objectives:**
  - Read tabular data as rows of examples and columns of properties, and identify the table's grain.
  - Separate input features from the label a supervised model must predict.
  - Handle missing values, duplicates, inconsistent formats and invalid values without inventing results.
  - Choose random, stratified, grouped or chronological splits to match the prediction setting.
  - Keep validation and test information outside fitted preprocessing and development decisions.
- **Concepts:** dataset structure and data types; features and labels; data quality and cleaning; training, validation and test partitions; leakage prevention.
- **Lessons:**
  - 1. What Data Looks Like *(completed)*
  - 2. Features and Labels *(completed)*
  - 3. Cleaning Real Data *(completed)*
  - 4. Splitting Data Honestly *(completed)*
- **Practical work:** Learners turn a messy shop or library spreadsheet into a documented modelling-ready table, define features and a target, create an appropriate split, and defend every correction, flag or removed row.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (A Tour of Machine Learning)
- **Expected competencies:** Can you explain what one row represents, define X and y, defend every cleaning decision, and justify a split strategy that protects unseen evaluation data?

### Chapter 3 — Your First Learning Algorithms

- **Directory:** `chapters/03-your-first-learning-algorithms`
- **Purpose:** Build an intuitive, mathematical and practical understanding of nearest-neighbour regression and linear regression before using both to make predictions with Python.
- **Learning objectives:**
  - Predict numerical targets by hand with k-nearest neighbours and explain how k changes the prediction.
  - Calculate simple distances and explain why feature scale and irrelevant columns affect neighbour selection.
  - Fit a one-feature least-squares line by hand and interpret its slope and intercept with correct units.
  - Calculate residuals, SSE, MSE, RMSE and MAE, and explain why squared error penalises large misses.
  - Recognise underfitting and overfitting by comparing training and validation errors as model flexibility changes.
- **Concepts:** k-nearest-neighbour regression; distance metrics and feature scaling; simple and multiple linear regression; least squares; residuals and regression losses; model complexity, generalisation, underfitting and overfitting.
- **Lessons:**
  - 1. Nearest-Neighbour Learning *(completed)*
  - 2. Linear Regression, Properly *(completed)*
  - 3. Squared Error and What Minimising It Means *(completed)*
  - 4. Seeing Underfit and Overfit *(completed)*
- **Practical work:** Learners estimate a house price by hand with kNN, fit and interpret a linear regression line, calculate error metrics on sample predictions, then use scikit-learn and a small polynomial experiment to compare model complexity.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Data: The Raw Material)
- **Expected competencies:** Can you calculate a nearest-neighbour prediction, fit and explain a least-squares line, measure regression errors, and use validation performance to recognise when a model is too simple or too flexible?

### Chapter 4 — Classification, Properly

- **Directory:** chapters/04-classification-properly
- **Purpose:** Build practical classification skills using logistic regression and decision trees, then judge their predictions with class-aware metrics and realistic decision costs.
- **Learning objectives:**
  - Explain how logistic regression turns a weighted feature score into a probability and then a class decision.
  - Distinguish the probability estimate from the decision threshold and explain why a threshold depends on the cost of errors.
  - Grow, read and control a decision tree using impurity, depth limits, minimum leaf sizes and pruning.
  - Read a confusion matrix and calculate precision, recall, specificity, accuracy and F1.
  - Explain how thresholds change false positives and false negatives, and choose an operating point using validation data and error costs.
  - Compare a baseline, logistic regression and a decision tree on the same split, using consistent metrics and an untouched final test set.
- **Concepts:** binary classification; positive and negative classes; logistic score and sigmoid probability; threshold and calibration; decision-tree nodes, splits, leaves and impurity; Gini impurity; pre-pruning and post-pruning; confusion matrix; precision, recall, specificity, accuracy and F1; validation-based model selection.
- **Lessons:**
  - 1. Logistic Regression: Scoring into Categories *(completed)*
  - 2. Decision Trees *(completed)*
  - 3. Precision, Recall and the Trade-Off *(completed)*
  - 4. Comparing Classifiers *(completed)*
- **Practical work:** Learners train logistic regression and a decision tree on the same synthetic classification dataset, compare each with a simple baseline, calculate precision/recall/F1 and confusion matrices, and explain a threshold choice using the costs of false positives and false negatives.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Your First Learning Algorithms)
- **Expected competencies:** Can you explain a probability-to-class decision, read and control a decision tree, calculate class-aware metrics, and defend a classifier choice using validation results and the real cost of mistakes?

### Chapter 5 — Evaluation, Properly

- **Directory:** `chapters/05-evaluation-properly`
- **Purpose:** Take the published evaluation preview to professional depth: cross-validation, the confusion matrix and leakage detection.
- **Learning objectives:**
  - Use k-fold validation to spend data fairly and report variance with scores.
  - Read every cell of the matrix and derive each metric from it.
  - Interpret ranking quality across thresholds without jargon.
  - Detect future information and target leaks that make scores too good to be true.
- **Concepts:** cross-validation; confusion matrix; ROC and AUC; data leakage.
- **Lessons:**
  - 1. Cross-Validation, Properly *(completed)*
  - 2. The Confusion Matrix *(completed)*
  - 3. ROC and AUC, Gently *(completed)*
  - 4. Leakage: The Silent Killer *(completed)*
- **Practical work:** Learners break a pipeline with leakage deliberately, watch the score inflate, then fix it and document the honest score.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Classification, Properly)
- **Expected competencies:** Can you, in your own words and without notes, use k-fold validation to spend data fairly and report variance with scores?

### Chapter 6 — Neural Networks, Gently

- **Directory:** `chapters/06-neural-networks-gently`
- **Purpose:** Build the neural-network idea from a single weighted calculator to a small trained multilayer perceptron, then make an evidence-based choice about when a neural approach is worthwhile.
- **Learning objectives:**
  - Calculate weighted sums, biases and activations for a single artificial neuron.
  - Explain input, hidden and output layers, and the role of non-linear activation functions.
  - Distinguish ReLU, sigmoid, tanh and softmax at an introductory level.
  - Explain forward pass, loss, backpropagation, gradient descent, learning rate, epochs and mini-batches.
  - Train a small neural network, monitor validation behaviour and evaluate on an untouched test set.
  - Choose between classical and neural approaches using evidence and operational constraints.
- **Concepts:** artificial neurons; weights and biases; weighted sums; input, hidden and output layers; ReLU, sigmoid, tanh and softmax; non-linear representations; forward and backward passes; loss and gradients; gradient descent; mini-batches and epochs; validation and early stopping; baseline and model selection.
- **Lessons:**
  - 1. A Neuron as a Simple Calculator *(completed)*
  - 2. Layers and Activation Functions *(completed)*
  - 3. Training a Tiny Network *(completed)*
  - 4. When to Reach for Neural Networks *(completed)*
- **Practical work:** Learners calculate a neuron by hand, explain a small 2–4–1 network, train a multilayer perceptron on two-moons data with fitting/validation/test separation, read its learning curve and compare a neural model with classical baselines on a synthetic tabular dataset.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Evaluation, Properly)
- **Expected competencies:** Can you calculate a neuron output, explain why activation functions matter, train a tiny network with an honest validation process, and justify when a neural network is worth its complexity?

### Chapter 7 — Learning without Labels

- **Directory:** `chapters/07-learning-without-labels`
- **Purpose:** Discover structure when no answers exist: clustering, dimensionality reduction and anomaly detection, while learning to interpret unsupervised results carefully.
- **Learning objectives:**
  - Explain the difference between supervised learning and unsupervised learning.
  - Identify clustering, dimensionality reduction and anomaly detection as different tasks.
  - Carry out k-means assignment and centroid updates by hand.
  - Compare candidate cluster counts with inertia, silhouette, cluster size and domain interpretation.
  - Explain principal components and cumulative explained variance.
  - Scale numerical features thoughtfully and fit PCA without including test information.
  - Explain distance-based and local-density anomaly detection.
  - Distinguish outlier detection from novelty detection and review alerts responsibly.
- **Concepts:** unlabelled data; unsupervised learning; clustering; k-means; centroids; inertia; elbow inspection; silhouette score; dimensionality reduction; Principal Component Analysis; principal components; explained variance; outlier detection; novelty detection; Local Outlier Factor; Isolation Forest; contamination and review thresholds.
- **Lessons:**
  - 1. Learning without Labels *(completed)*
  - 2. Clustering with k-Means *(completed)*
  - 3. Seeing Structure: PCA, Gently *(completed)*
  - 4. Anomaly Detection *(completed)*
- **Practical work:** Learners explore unlabelled customer or sensor data, compare k-means solutions, project a multi-feature dataset into two PCA components, and use a novelty detector to flag unusual new examples for review.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Neural Networks, Gently)
- **Expected competencies:** Can you discover groups, compress a dataset and identify unusual observations without treating an algorithm's output as an unquestionable real-world label?

### Chapter 8 — The Practical Workflow

- **Directory:** `chapters/08-the-practical-workflow`
- **Purpose:** Assemble the professional workflow from problem framing to reproducible project handoff.
- **Learning objectives:**
  - Turn a vague request into a measurable prediction task with a clear prediction unit, target and prediction time.
  - Identify features that are unavailable at prediction time and prevent target leakage.
  - Build leakage-safe preprocessing pipelines for numerical and categorical data.
  - Use cross-validation with learned preprocessing steps fitted separately inside each training fold.
  - Track datasets, features, model settings, metrics, seeds, code and environment details.
  - Compare models against a baseline and report honest results.
  - Deliver a small end-to-end project with code, data notes and limitations.
- **Concepts:** project framing; prediction unit; target and feature availability; target leakage; imputation; scaling; one-hot encoding; Pipeline; ColumnTransformer; cross-validation; experiment tracking; reproducible handoff.
- **Lessons:**
  - 1. Starting a Project: Question, Data, Model *(completed)*
  - 2. Preprocessing Pipelines *(completed)*
  - 3. Tracking Experiments *(completed)*
  - 4. A Complete Mini-Project *(completed)*
- **Practical work:** Learners define a prediction task, create a leakage-safe mixed-data pipeline, compare tracked experiments and deliver a documented customer-inactivity mini-project.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Learning without Labels)
- **Expected competencies:** Can you define a prediction task, keep learned preprocessing inside an honest evaluation workflow, reproduce a comparison and explain the limitations of the final result?

### Chapter 9 — Pitfalls and Debugging

- **Directory:** `chapters/09-pitfalls-and-debugging`
- **Purpose:** Build the diagnostic instincts needed to recognise misleading scores, diagnose training failures, handle rare classes and evaluate decisions using the consequences of errors.
- **Learning objectives:**
  - Establish a sensible baseline for regression or classification and compare it fairly with a candidate model.
  - Interpret training and validation behaviour as evidence about underfitting, overfitting, data errors and optimisation.
  - Diagnose common problems in data, labels, loss functions, feature scales, learning rates and model capacity.
  - Explain class imbalance and recognise why accuracy can hide poor minority-class performance.
  - Compare class weighting, oversampling and undersampling while avoiding leakage.
  - Select metrics and decision thresholds based on the task and the consequences of false positives and false negatives.
  - Choose a threshold using validation data and evaluate it once on untouched test data.
- **Concepts:** baselines; debugging data and labels; loss and optimisation; learning rates; underfitting and overfitting; class imbalance; class weighting; oversampling and undersampling; confusion matrix; precision; recall; F1; balanced accuracy; ROC-AUC; average precision; decision thresholds; expected error cost.
- **Lessons:**
  - 1. Baselines First *(completed)*
  - 2. Debugging a Model That Won't Learn *(completed)*
  - 3. Class Imbalance *(completed)*
  - 4. Choosing the Metric That Matters *(completed)*
- **Practical work:** Learners compare baseline and candidate models, diagnose deliberately broken training runs, evaluate class-imbalance strategies and select a decision threshold using stated validation error costs.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (The Practical Workflow)
- **Expected competencies:** Can you verify that a model adds value, diagnose common training failures, handle rare classes without corrupting evaluation, and justify metrics and thresholds using the real consequences of errors?

### Chapter 10 — Machine Learning in the Wild

- **Directory:** `chapters/10-machine-learning-in-the-wild`
- **Purpose:** Explore practical applications and their real constraints through recommendation systems, text classification, forecasting and documented public failures.
- **Learning objectives:**
  - Explain how popularity-based, content-based and collaborative recommenders use different evidence.
  - Build a simple item-based recommender and evaluate top-K recommendations with held-out interactions.
  - Explain how text is converted into numerical features using tokens and TF-IDF.
  - Build a spam-versus-ham classifier with a pipeline and honest class-aware evaluation.
  - Create lagged features and a forecasting baseline using only information available at prediction time.
  - Evaluate time-series forecasts using chronological splits and explain the forecast horizon.
  - Analyse documented public machine-learning failures involving historical data, proxy targets and changing environments.
  - Prepare a basic risk register with monitoring, human review and fallback controls.
- **Concepts:** recommendation systems; explicit and implicit feedback; popularity, content-based and collaborative filtering; retrieval and ranking; cold start; top-K evaluation; text classification; tokens; bag of words; TF-IDF; spam filtering; time series; trend; seasonality; lagged features; chronological validation; proxy targets; historical bias; data drift; feedback loops.
- **Lessons:**
  - 1. Recommendation Systems *(completed)*
  - 2. Text Classification in Practice *(completed)*
  - 3. Forecasting Numbers *(completed)*
  - 4. Where ML Fails in Public *(completed)*
- **Practical work:** Learners build an item-based recommender, train an SMS spam classifier, evaluate a one-day-ahead forecast against a seasonal baseline, and prepare a risk review based on documented public cases.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Pitfalls and Debugging)
- **Expected competencies:** Can you build and evaluate small recommenders, text classifiers and forecasting models, and explain the limitations and risks of real-world ML systems?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Own the complete machine-learning workflow on a real dataset, from a precise question to a reproducible model, honest evaluation and a clear presentation.
- **Learning objectives:**
  - Pick data and a question with a defensible success metric.
  - Document the source, licence, row meaning, features, target and limitations of a dataset.
  - Run an end-to-end workflow and compare a candidate model with an honest baseline.
  - Keep model selection inside development data and preserve an untouched final test set.
  - Present findings, errors, limitations and next steps to a non-technical audience.
  - Deliver a reproducible project folder with code, requirements, data notes, saved outputs and a report.
- **Concepts:** end-to-end ownership; dataset selection; licence and attribution; project brief; prediction unit; features and target; dataset cards; baseline comparison; development/test separation; pipeline; cross-validation; model selection; error analysis; reproducible handoff; honest reporting and presentation.
- **Lessons:**
  - 1. Choose a Real Dataset and Question *(completed)*
  - 2. Build and Evaluate *(completed)*
  - 3. Present the Results *(completed)*
- **Practical work:** Learners prepare a dataset card and project brief, build a leakage-safe baseline/model workflow, select settings with cross-validation, evaluate once on an untouched test set, and create a report and short presentation.
- **Assessment:** A 100-point capstone rubric assesses problem definition, dataset understanding, workflow, evaluation, error analysis, reproducibility, presentation and limitations. The final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Machine Learning in the Wild)
- **Expected competencies:** Can you select a permitted dataset, define a measurable question, build and evaluate a model against a baseline, and present an honest, reproducible result with limitations and next steps?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Review the complete course, demonstrate understanding through a consolidated assessment and choose a next learning direction based on evidence and interests.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Distinguish recognition, explanation and independent application.
  - Complete a consolidated 100-point mock assessment sampling all 12 chapters.
  - Use answer guidance and practical evidence to plan targeted revision.
  - Continue into Deep Learning or Data Science with an honest self-read.
- **Concepts:** consolidated assessment; evidence-based self-assessment; retrieval practice; targeted revision; integrated examination; marking rubrics; Deep Learning; Data Science; further specialisation.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(completed)*
  - 2. Mock Final Assessment *(completed)*
  - 3. Where Machine Learning Takes You Next *(completed)*
- **Practical work:** Learners rate all chapters, complete a 90-minute/100-point mock examination, use the worked key and rubrics to identify gaps, retest weak skills and create a four-week learning plan for Deep Learning or Data Science.
- **Assessment:** The 100-point mock comprises 24 multiple-choice questions (48 points), six short answers (30 points) and one integrated case study (22 points). A suggested practice benchmark is 70; it is not an external certification pass mark.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you explain and apply the course's core skills, demonstrate them in a consolidated assessment, identify weak areas and choose a suitable next learning direction?

## Course Progression Map

```text
START
  ↓ 1. A Tour of Machine Learning
  ↓ 2. Data: The Raw Material
  ↓ 3. Your First Learning Algorithms
  ↓ 4. Classification, Properly
  ↓ 5. Evaluation, Properly
  ↓ 6. Neural Networks, Gently
  ↓ 7. Learning without Labels
  ↓ 8. The Practical Workflow
  ↓ 9. Pitfalls and Debugging
  ↓ 10. Machine Learning in the Wild
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners classify five everyday apps as rule-based or learned, and hand-fit a line to a tiny scatter plot.
- Chapter 2: Learners turn a messy real spreadsheet into a modelling-ready table and defend every dropped row.
- Chapter 3: Learners predict house prices by hand with kNN and a fitted line, then verify both with library code.
- Chapter 4: Learners train two classifiers on the same churn dataset and tune the decision threshold for a stated business cost.
- Chapter 5: Learners break a pipeline with leakage deliberately, watch the score inflate, then fix it and document the honest score.
- Chapter 6: Learners train a tiny network on 2-D data and watch its decision boundary bend to fit the shape.
- Chapter 7: Learners cluster a real customer dataset, name the clusters from their features and flag outliers.
- Chapter 8: Learners run one complete mini-project end to end with every step logged and reproducible.
- Chapter 9: Learners debug three deliberately broken modelling exercises and write the post-mortem for each.
- Chapter 10: Learners write a one-page design for a chosen real application and name its two biggest risks.
- Chapter 11: Learners deliver a complete project: baseline, model, evaluation, failure analysis and presentation.
- Chapter 12: Learners complete the consolidated assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Machine Learning terminology (for example: dataset structure and grain, feature and label, data cleaning, train/validation/test splits, k-nearest neighbours) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- An Introduction to Statistical Learning (statlearning.com) — free, the classic beginner-friendly text.
- scikit-learn official documentation and examples (scikit-learn.org).
- Kaggle's Intro to Machine Learning micro-course (kaggle.com/learn) — free practice with feedback.
- The Machine Learning Foundations course in this repository for a first taste, and the AI/ML Handbooks for depth.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches classical machine learning end to end. Neural networks belong to the Deep Learning course; LLM-based work belongs to the LLMs course. The Machine Learning Foundations course in this library is a lighter 7-lesson treatment of the same subject.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
