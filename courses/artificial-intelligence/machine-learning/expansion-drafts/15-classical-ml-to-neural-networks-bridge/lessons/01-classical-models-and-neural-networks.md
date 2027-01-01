---
lesson_id: MACHINE-LEARNING-EXP15-L01
title: "Two Ways to Learn a Pattern: Classical Models and Neural Networks"
chapter_id: MACHINE-LEARNING-EXP15
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 55
order: 1
tags: "model-families,classical-ml,neural-networks,model-capacity"
---

# Two Ways to Learn a Pattern: Classical Models and Neural Networks

## Why this matters

A learner who has finished several classical machine-learning algorithms may reach a misleading conclusion: neural networks must be the next, better version of every model. That is not how model selection works.

Linear models, decision trees, boosting methods, kernel methods and neural networks are different ways of representing a relationship between input data and an output. Each makes different assumptions, has different strengths and can fail in different ways.

A neural network is valuable when its flexible representation and training process solve a problem that simpler methods do not solve as well. For many structured, tabular datasets, a carefully prepared tree-based or linear model can be a stronger and easier starting point.

## Learning objectives

By the end of this lesson, you should be able to:

- Describe a model as a function mapping input features to predictions.
- Compare linear, tree-based, kernel and neural model families.
- Explain why model flexibility does not guarantee better generalisation.
- Identify situations where a neural network may be a reasonable candidate.
- Use a shared test split to compare different model families.

## Prerequisites

You should understand regression, classification, train/test splits, scaling and the idea of overfitting.

## A model is a function

Suppose the input is a row of information about a customer and the output is whether the customer will renew a subscription. A trained model implements a function:

prediction = model(input features)

The model family determines what kinds of functions are easy or difficult for the training process to represent.

A linear model combines features using learned coefficients. It is often a strong reference when relationships are approximately additive or when interpretability matters.

A decision tree divides the feature space using a sequence of rules. Ensembles such as random forests and gradient-boosted trees combine many trees to represent complex interactions.

A kernel model can represent nonlinear boundaries by comparing examples through a similarity function. The transformed representation may be implicit rather than explicitly constructed.

A neural network composes multiple parameterised transformations. With suitable nonlinear operations and enough data, it can learn complex representations and decision functions. Its flexibility also creates more ways to overfit or become difficult to train.

![Different model families describe relationships using different kinds of functions and assumptions.](./01-model-family-map.svg)

## Complexity is not a quality score

Imagine separating two groups of points shaped like two curved moons. A single straight line cannot follow the curved boundary well. A tree ensemble, a kernel model or a neural network may represent the shape more naturally.

But consider a dataset in which the outcome is almost a weighted sum of a few measurements. A linear model may already describe the useful signal. Adding many hidden layers may increase training time without improving predictions.

The important question is not “Which model is most advanced?” It is “Which model represents the useful pattern with an appropriate level of complexity?”

![A flexible decision boundary can fit a complicated pattern, but extra flexibility is not automatically useful.](./01-boundary-complexity.svg)

## Run a small model-family comparison

The example creates a two-dimensional classification problem with a curved boundary. It compares a linear classifier, a tree-boosting model and a small multilayer perceptron. They all receive the same training and test examples.

Install the packages:

```bash
python -m pip install numpy scikit-learn
```

Run:

```python
from sklearn.datasets import make_moons
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import balanced_accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.neural_network import MLPClassifier
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = make_moons(
    n_samples=1600,
    noise=0.22,
    random_state=21,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    stratify=y,
    random_state=42,
)

candidates = {
    "linear": make_pipeline(
        StandardScaler(),
        LogisticRegression(max_iter=2000),
    ),
    "tree boosting": HistGradientBoostingClassifier(
        max_iter=150,
        l2_regularization=1.0,
        random_state=42,
    ),
    "neural network": make_pipeline(
        StandardScaler(),
        MLPClassifier(
            hidden_layer_sizes=(48, 24),
            max_iter=400,
            early_stopping=True,
            random_state=42,
        ),
    ),
}

for name, model in candidates.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    score = balanced_accuracy_score(y_test, predictions)
    print(f"{name:18s} balanced accuracy: {score:.3f}")
```

With scikit-learn 1.8.0 and the fixed seed, the linear model scores about 0.888, tree boosting about 0.950 and the small neural network about 0.888. This is one noisy synthetic dataset, not a general ranking of the three families. The result shows why the model should be selected by evidence rather than by reputation.

## A practical starting order

For a new supervised problem, a sensible sequence is:

1. Inspect the target, the features and the data collection process.
2. Build a simple baseline.
3. Try a suitable linear or generalised linear model.
4. Try a tree-based model on structured tabular data.
5. Add a kernel or neural candidate when the data structure and experiment justify it.
6. Compare models under the same evaluation rules.

This sequence does not prohibit starting with a neural network. It prevents complexity from being treated as a substitute for a clear problem definition.

## Common mistakes

- **Assuming neural networks always outperform trees.** Performance depends on the dataset, features and experiment.
- **Comparing training accuracy only.** A flexible model can memorise training examples.
- **Ignoring preprocessing requirements.** Distance-based and gradient-based models can be sensitive to feature scales.
- **Using different splits for different candidates.** The comparison becomes less trustworthy.
- **Choosing a model by parameter count.** More parameters do not automatically mean better features or predictions.

## Practical exercise

Choose a small classification dataset and compare a logistic regression, a tree-based model and a neural network.

1. Record the number of rows and columns.
2. Identify whether the inputs are tabular, images, text, audio or sequences.
3. Create one stratified train/test split.
4. Fit each candidate with appropriate preprocessing.
5. Compare balanced accuracy and at least one metric that uses predicted scores.
6. Write down which model you would investigate further and why.

### Answer guidance

A good answer identifies a credible baseline, uses one shared split and explains the model-specific preprocessing. It should not conclude that one family is universally best from one small experiment.

## Summary

Classical models and neural networks are alternative ways to represent input-output relationships. Neural networks can learn flexible representations, but their flexibility brings data, compute and training demands. Begin with the structure of the problem and compare credible candidates fairly. The most suitable model is the one that performs reliably under the constraints of the task.

## Key terminology

| Term | Meaning |
|---|---|
| Model family | A group of algorithms with related assumptions and function forms. |
| Decision boundary | The surface separating predicted classes in feature space. |
| Model capacity | The range of relationships a model can represent. |
| Generalisation | Performance on new data not used to fit the model. |
| Tree ensemble | A collection of decision trees combined into one predictor. |
| Multilayer perceptron | A neural network made of successive dense layers. |

## Knowledge check

1. What does a trained model represent?
2. Why can a linear model be a suitable final model?
3. What is one reason a neural network may overfit?
4. Why should candidates use the same test examples?
5. What should guide a model-family choice?

### Answers

1. A function that maps input features to predictions.
2. The useful relationship may already be approximately linear, and a simpler model may be easier to interpret and maintain.
3. It can have enough flexibility to fit noise when data or regularisation is insufficient.
4. So score differences are not caused by different test samples.
5. Data structure, predictive evidence, reliability, interpretability, compute and operational constraints.

## Further reading

- [Scikit-learn: Supervised learning](https://scikit-learn.org/stable/supervised_learning.html)
- [Scikit-learn: Neural network models](https://scikit-learn.org/stable/modules/neural_networks_supervised.html)
- [An Introduction to Statistical Learning](https://www.statlearning.com/)
