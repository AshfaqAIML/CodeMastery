---
lesson_id: MACHINE-LEARNING-CH11-L01
title: "Choose a Real Dataset and Question"
chapter_id: MACHINE-LEARNING-CH11
course_id: MACHINE-LEARNING
status: completed
order: 1
---

# Choose a Real Dataset and Question

## Lesson Overview

A capstone project is a complete piece of work that shows what you can do with the knowledge you have gained. Think of building a house: before buying materials or choosing tools, you need a site, a purpose and a plan.

A machine-learning capstone begins in the same way. You do not begin by opening a notebook and trying algorithms. You begin by choosing a data source, understanding what its columns mean and writing a question that the data can answer.

In this lesson, you will prepare a project brief and a dataset card. The worked project for this chapter will classify wine samples by cultivar using a small, real, built-in dataset. You may choose another suitable dataset for your own project.

## Learning Objectives

By the end of this lesson, you should be able to:

- Select a dataset that is suitable, accessible and permitted for your project.
- Explain what one row represents and what every important column means.
- Turn a broad idea into a measurable prediction question.
- Define the target, prediction unit, features and prediction time.
- Choose a success measure and a credible baseline.
- Record data limitations, ethical risks and the project's intended use.

## What Makes a Good Capstone Dataset?

A dataset is a collection of recorded examples. For a project, it is like the raw material used by a craftsperson: material that is incomplete, unsuitable or not permitted to use can prevent the final work from being reliable.

A useful beginner capstone dataset should have:

1. **A clear source:** You can identify who collected or published it.
2. **A permitted use:** The terms allow the learning, research or sharing you intend to do.
3. **Understandable records:** You can explain what one row represents.
4. **A target or measurable outcome:** You can define what the project will predict or analyse.
5. **Enough examples:** The dataset has enough records for a development and evaluation split.
6. **Relevant features:** The columns contain information that could reasonably help answer the question.
7. **Documented limitations:** You can identify who or what the dataset does not represent.

Do not choose a dataset only because it is large or popular. A smaller dataset with a clear meaning is often a better first capstone.

![A dataset selection workflow from project purpose to documented dataset choice](./01-capstone-dataset-selection.svg)

## Where Can You Find Data?

Start with sources that explain how the data was collected and what it represents. Examples include:

- [UCI Machine Learning Repository](https://archive.ics.uci.edu/): datasets for classification, regression and other tasks.
- [OpenML](https://www.openml.org/): datasets and machine-learning experiments.
- [Government open-data portals](https://www.data.gov/): public data from government organisations.
- [World Bank Open Data](https://data.worldbank.org/): development and country indicators.
- [Scikit-learn built-in datasets](https://scikit-learn.org/stable/datasets.html): small teaching datasets available directly through Python.

A public download does not automatically mean the data can be used for every purpose. Read the licence or terms, follow attribution requirements and check whether personal or sensitive information is present. Do not publish private information just because you can download a file.

## Worked Dataset: The Wine Classification Dataset

For the course capstone, we will use the Wine dataset available through scikit-learn. The original UCI dataset contains 178 wine samples, 13 numerical chemical measurements and three cultivar classes. The data describe wines grown in one region of Italy from three different cultivars. Scikit-learn provides a local loader, so the lesson does not need to download the dataset each time. The UCI description notes that it is a relatively easy, well-structured classification dataset; that is an advantage for learning a complete workflow, but a limitation when claiming that a model is ready for a difficult real-world task.

The worked question is:

**Can a model classify the recorded cultivar of a wine sample from its 13 chemical measurements?**

This is a teaching question about a labelled dataset. It is not a method for deciding whether a wine tastes good, is healthy, is authentic or should be purchased.

### Understand the Prediction Unit

One row represents one wine sample. This is the **prediction unit**: the real-world item for which the model will make one prediction.

### Define the Target

The **target** is the answer the model is trained to predict. Here it is the recorded cultivar class. Scikit-learn encodes the three classes as integer labels and provides the corresponding class names.

### Identify the Features

The **features** are the input measurements supplied to the model. In this dataset, they include alcohol, malic acid, ash, magnesium, total phenols, flavanoids, colour intensity, hue and other chemical measurements.

The target is not one of the input features. Mixing the label into the feature table would reveal the answer to the model and create an invalid evaluation.

### State the Prediction Time

For this classroom project, imagine a sample has already been measured in a laboratory and the 13 measurements are available. The prediction is made after those measurements are recorded, but before the cultivar label is revealed to the model.

A feature must be available at the moment the real prediction is expected. If a column is recorded after the outcome, it must not be included as an input.

## Inspect the Data Before Modelling

Install scikit-learn if it is not already available:

~~~bash
python -m pip install scikit-learn pandas
~~~

Run this inspection script:

~~~python
from sklearn.datasets import load_wine

wine = load_wine(as_frame=True)

X = wine.data
y = wine.target

print("Number of rows:", len(X))
print("Number of features:", X.shape[1])
print("Feature names:")
print(list(X.columns))

print("\nFirst five rows:")
print(X.head())

print("\nTarget counts:")
print(y.value_counts().sort_index())

print("\nTarget names:")
print(list(wine.target_names))

print("\nMissing values per feature:")
print(X.isna().sum())
~~~

The dataset contains 178 rows and 13 input columns. It has three target classes with 59, 71 and 48 samples. The inspection code helps confirm those facts in your own environment rather than relying on a remembered description.

Notice that the target is stored separately from the measurements. Keep this separation in your own project.

## Write a Project Brief

A **project brief** is a short written plan that explains the question, the data and the evidence you will use to judge success. It is like a map before a journey: it keeps the project focused when there are many possible directions.

Use this template:

| Field | What to record |
|---|---|
| Project title | A short, descriptive name |
| Problem | What question or decision are you addressing? |
| Intended user | Who may use the result? |
| Prediction unit | What does one row represent? |
| Target | What exact outcome will be predicted? |
| Features | Which columns may be used as inputs? |
| Prediction time | When will the prediction be made? |
| Success measure | Which metric will show useful performance? |
| Baseline | What simple method must the model improve on? |
| Data source | Where did the data come from? |
| Licence and attribution | What use and sharing are permitted? |
| Limitations and risks | Who or what is not represented? |
| Intended use | What may the project result support, and what must it not decide? |

### Worked Project Brief

| Field | Wine capstone answer |
|---|---|
| Project title | Classifying Wine Cultivars from Chemical Measurements |
| Problem | Predict the recorded cultivar class from chemical measurements |
| Intended user | A learner studying a supervised classification workflow |
| Prediction unit | One measured wine sample |
| Target | One of three recorded cultivar classes |
| Features | The 13 chemical measurements supplied by the dataset |
| Prediction time | After measurements are available, before the class label is revealed |
| Success measure | Macro F1 and a confusion matrix, with accuracy as a supporting measure |
| Baseline | DummyClassifier using the most common training class |
| Data source | UCI Wine dataset, loaded through scikit-learn |
| Licence and attribution | Check the current UCI dataset licence and cite the original source |
| Limitations and risks | Small, historical, structured teaching data; not representative of all wines |
| Intended use | Educational demonstration only, not quality, health or purchasing advice |

## Create a Dataset Card

A **dataset card** is a short record describing a dataset, its source, how it was collected, what it contains and what its limitations are. It helps another person understand the data without guessing.

Include:

- Dataset name and source link.
- Version or date obtained.
- Licence and required attribution.
- Number of records and columns.
- Meaning of each feature and target.
- Missing values and known data-quality issues.
- Collection context and intended original purpose.
- Populations, time periods or conditions not represented.
- Privacy and ethical considerations.
- Any transformations you performed.

Do not invent missing details. Write “not documented in the source” when you cannot verify something. A clear statement of uncertainty is better than an unsupported claim.

## Choose a Metric Before You Train

A **metric** is a numerical measurement used to evaluate model performance. It is like the marking scheme for an examination: before you see the score, you should know what counts as a good answer.

For the three-class Wine example, we will use macro F1 as the main cross-validation measure. Macro F1 calculates an F1 score for each class and averages the three results equally. It prevents a larger class from completely dominating the summary. We will also report a confusion matrix, accuracy and balanced accuracy so the reader can see different aspects of performance.

A **baseline** is a simple reference method. We will use a model that predicts the most common class in the training data. The capstone model should improve on this baseline under the same evaluation plan.

The measure should fit your project:

- For numerical predictions, consider MAE or RMSE.
- For balanced classification, accuracy may be useful with class-level measures.
- For rare positive cases, inspect precision, recall, F1 and average precision.
- For forecasting, preserve time and compare with a naive or seasonal baseline.
- For recommendation, consider top-K ranking measures and user outcomes.

Do not select a metric only because it gives the highest number.

## A Second Example: A Different Project Question

Suppose you want to study daily electricity use. One row might represent one day, and the target might be next day's electricity consumption.

This is not a random classification problem. The target is a future number, so the project needs a forecasting approach. You should use past observations to predict later observations and keep the latest time period for evaluation.

A good project question might be:

“Can the previous 7 and 14 days of measured electricity usage help estimate the next day's total usage?”

The dataset, prediction time, target and evaluation split must agree. A random split that allows future records into training would not represent the real forecasting task.

## Common Mistakes

- **Choosing a dataset before a question:** The project becomes a collection of experiments without a clear purpose.
- **Ignoring the licence:** Public access is not the same as permission for every type of use.
- **Not checking the row meaning:** If you do not know what one row represents, the prediction task may be wrong.
- **Using the target as a feature:** This leaks the answer into the model.
- **Choosing a metric after seeing the results:** The project can become biased toward a flattering score.
- **Hiding dataset limitations:** Small or historical data cannot establish broad real-world performance.
- **Making unsupported claims:** Describe what the data can show, not what you wish it showed.

## Practical Exercise

Choose a real dataset for your own capstone. You may use the Wine dataset or another permitted dataset that matches your interests.

1. Write the source and licence.
2. State what one row represents.
3. Identify the target or outcome.
4. List the features that would be available at prediction time.
5. Write one precise project question.
6. Choose a success metric and explain why it fits the task.
7. Define a simple baseline.
8. Record at least three data limitations or risks.
9. Complete the project brief and dataset card.

### Answer Guidance

A strong project brief makes the prediction task unambiguous. Another learner should be able to identify the row, target, features, prediction time, metric and baseline without asking what you intended. The dataset card should distinguish verified facts from unknowns and should include licence and attribution information.

## Knowledge Check

1. What makes a dataset suitable for a beginner capstone?
2. What is a prediction unit?
3. What is the difference between a feature and a target?
4. Why should the prediction time be written in the project brief?
5. What is the purpose of a dataset card?
6. Why is a baseline needed?
7. What should you do when the data source does not document an important detail?
8. Why is the Wine dataset suitable for a reproducible teaching example but insufficient to prove a real-world wine-quality system?

## Summary

A successful capstone begins with a focused question and a dataset you are allowed to use. Understand what each row represents, separate the target from features and state when the prediction is made. Choose a metric and baseline before training. A project brief and dataset card keep the work understandable, honest and reproducible.

## Key Terminology

- **Capstone project:** A substantial final project that combines skills learned across a course.
- **Dataset:** A collection of recorded examples.
- **Prediction unit:** The real-world item represented by one row.
- **Feature:** An input measurement or property supplied to a model.
- **Target:** The outcome that a supervised model is trained to predict.
- **Prediction time:** The moment when the model is expected to produce a prediction.
- **Project brief:** A written plan describing the project's question, data and evaluation.
- **Dataset card:** A record of a dataset's source, contents, collection context, licence and limitations.
- **Baseline:** A simple reference method used to judge whether a more advanced method adds value.
- **Metric:** A numerical measure of model performance.
- **Licence:** Terms that state how a dataset may be used, changed or shared.

## Further Reading

- [Scikit-learn: Wine dataset loader](https://scikit-learn.org/stable/modules/generated/sklearn.datasets.load_wine.html).
- [UCI Machine Learning Repository: Wine](https://archive.ics.uci.edu/dataset/109/wine).
- [Scikit-learn: Dataset loading utilities](https://scikit-learn.org/stable/datasets.html).
- [The Datasheets for Datasets paper](https://arxiv.org/abs/1803.09010).
