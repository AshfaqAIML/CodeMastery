---
lesson_id: MACHINE-LEARNING-EXP15-L02
title: "Feature Engineering and Representation Learning"
chapter_id: MACHINE-LEARNING-EXP15
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 60
order: 2
tags: "feature-engineering,representation-learning,feature-maps,embeddings"
---

# Feature Engineering and Representation Learning

## Why this matters

A model does not receive a business problem in its original form. It receives numbers, categories, pixels, tokens or other encoded inputs. How those inputs are represented can matter as much as the prediction algorithm.

In classical machine learning, practitioners often build useful features before fitting the model. In deep learning, a network can learn intermediate representations from the training objective. These approaches are not enemies: a good neural system still uses careful input design, and a classical pipeline can use sophisticated feature maps.

## Learning objectives

- Explain the difference between raw inputs, engineered features and learned representations.
- Describe a feature map as a transformation of the original input.
- Explain why feature construction must be fitted without using held-out data.
- Recognise cases where manually engineered features are useful.
- Explain the role of an embedding in a later prediction task.

## Prerequisites

You should understand tabular feature columns, preprocessing pipelines, model fitting and train/test separation.

## From input to useful features

Suppose a shop stores a timestamp for each order. A raw timestamp is not always the most useful input. The model may benefit from the hour, weekday, month, whether the date is a holiday or the time since the customer's previous order.

A **feature** is an input variable supplied to a model. **Feature engineering** is the process of constructing or selecting useful features from raw data using domain knowledge and data transformations.

A **representation** is the form in which information is encoded for a model. A representation can be manually engineered, produced by a mathematical transformation or learned by a model.

![A raw data source can pass through cleaning and feature construction before a predictor is trained.](./02-feature-engineering-pipeline.svg)

## A feature map

A transformation from the original input space into another feature space is often written as:

`x → φ(x)`

The symbol φ simply means “the chosen transformation”. For example, if x contains two measurements, a transformation could add their squares and their product. A linear predictor working on these new columns can then describe some curved patterns in the original input space.

A neural network learns many transformations in sequence. Early layers can detect simple patterns; later layers can combine them into more task-specific features. The exact features are determined by the architecture, data and training objective.

![A learned representation transforms an input into intermediate features that a later prediction layer uses.](./02-representation-learning.svg)

## A small example: make a curved feature space

The following example uses two-dimensional points arranged in circles. Logistic regression on the original coordinates cannot easily represent the circular boundary. Adding quadratic polynomial features gives the linear model a more useful feature space.

```bash
python -m pip install numpy scikit-learn
```

```python
from sklearn.datasets import make_circles
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import PolynomialFeatures, StandardScaler

X, y = make_circles(
    n_samples=1400,
    noise=0.12,
    factor=0.35,
    random_state=22,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=42,
)

models = {
    "original coordinates": make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=2000),
    ),
    "quadratic feature map": make_pipeline(
        PolynomialFeatures(
            degree=2,
            include_bias=False,
        ),
        StandardScaler(),
        LogisticRegression(max_iter=2000),
    ),
}

for name, model in models.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    score = balanced_accuracy_score(y_test, predictions)
    print(f"{name:24s} balanced accuracy: {score:.3f}")
```

With scikit-learn 1.8.0 and the fixed seed, the original-coordinate model scores about 0.466 and the quadratic feature-map model about 0.997. This artificial example is designed so that the square terms reveal the circular structure. It does not mean that quadratic expansion is useful for every dataset.

The pipeline ensures that the scaler is fitted on training data only. Any transformation that learns statistics from data, such as scaling, imputation, feature selection or dimensionality reduction, must follow the same rule.

## Learned representations and embeddings

An **embedding** is a vector representation designed to place similar or useful items in a numerical space. A text encoder may represent a sentence as a vector. An image encoder may represent an image as a vector. A neural model can learn these vectors from labelled, self-supervised or multimodal training tasks.

Once an embedding has been created, a second model can use it. For example, a logistic regression or tree-based classifier may operate on frozen image embeddings. The encoder and predictor do not need to be trained together.

A representation is only useful relative to a task. A text embedding trained to group topics may not be ideal for detecting sarcasm or extracting a precise date.

## Three ways to obtain a representation

| Approach | Who determines the transformation? | Example |
|---|---|---|
| Manual feature engineering | Practitioner and domain rules | Age bands, rolling counts, ratios and calendar features |
| Fixed mathematical map | A specified transformation | Polynomial features, TF-IDF, random Fourier features |
| Learned representation | Model parameters trained from data | CNN image features, transformer text embeddings |

The choice is not strictly one or the other. A production pipeline may combine all three.

## Common mistakes

- **Calling every transformed column a learned representation.** Some transformations are fixed or manually designed.
- **Fitting a transformation on the full dataset.** This leaks information from evaluation data.
- **Assuming embeddings are universally useful.** Their quality depends on pretraining, domain and task.
- **Ignoring the feature's meaning.** A mathematically valid feature can still encode leakage or an inappropriate proxy.
- **Believing deep learning removes feature design.** Input quality, labels and data collection remain important.

## Practical exercise

A dataset contains order timestamps, item prices, product categories and customer IDs.

1. Propose five useful engineered features.
2. Identify one feature that could leak the future.
3. Describe an embedding that might help represent product descriptions.
4. Explain when a classical model could operate on the embedding.
5. State which transformations must be fitted on training data only.

### Answer guidance

Useful features could include weekday, hour, basket total, prior order count and category frequency calculated using past records only. Future return status or a post-delivery timestamp could leak the target. A text encoder could produce product-description embeddings, with logistic regression or a tree model as a downstream predictor. Any learned or data-dependent transformations must be fitted using training data only.

## Summary

Feature engineering and representation learning both shape the inputs a predictor receives. Practitioners can build features using domain knowledge, mathematical maps can create useful spaces, and neural models can learn intermediate representations from data. Good representation design is part of the modelling task, not a step that disappears when deep learning is used.

## Key terminology

| Term | Meaning |
|---|---|
| Feature engineering | Constructing or selecting input variables for a model. |
| Feature map | A transformation that maps inputs into another feature space. |
| Representation | The encoded form of information used by a model. |
| Embedding | A vector representation in which geometry is intended to carry useful information. |
| Learned representation | Features whose transformation is learned from data. |
| Data leakage | Use of information that would not legitimately be available at prediction time. |

## Knowledge check

1. What is feature engineering?
2. What does a feature map change?
3. How is a learned representation different from a manually engineered feature?
4. Why must a scaler be fitted on training data only?
5. Can a classical predictor use neural embeddings?

### Answers

1. Constructing or selecting useful model inputs from raw data.
2. It changes the representation of the input, potentially making a pattern easier to model.
3. A learned representation has transformation parameters learned from data and a training objective.
4. To prevent evaluation data influencing preprocessing.
5. Yes. The feature extractor and final predictor can be separate components.

## Further reading

- [Scikit-learn: Polynomial features](https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.PolynomialFeatures.html)
- [Scikit-learn: Feature extraction](https://scikit-learn.org/stable/modules/feature_extraction.html)
- [PyTorch: Learn the Basics](https://pytorch.org/tutorials/beginner/basics/intro.html)
