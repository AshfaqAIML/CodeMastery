---
chapter_id: MACHINE-LEARNING-CH04
chapter_number: 4
title: "Classification, Properly"
course_id: MACHINE-LEARNING
status: completed
difficulty: "beginner"
order: 4
---

# Chapter 4 — Classification, Properly

## Chapter Overview

Learn two foundational classification models and the measurements needed to judge them. Logistic regression turns weighted feature information into a probability and a decision. Decision trees follow learned questions to a class prediction. Confusion matrices, precision, recall, F1 and threshold choices help you decide whether the errors are acceptable.

## Why This Chapter Matters

Chapter 3 focused on predicting numbers. Many practical questions ask for a category instead: is an order late, is a message spam, will a customer cancel, or should a record be reviewed? A model that predicts categories is a classifier.

A classifier can be wrong in different ways. It may flag a harmless case or miss an important positive case. This chapter teaches you how to build simple classifiers and how to judge their errors instead of trusting a single accuracy score.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain binary classification and define the positive and negative classes.
- Describe how logistic regression turns a weighted score into a probability and a decision.
- Explain why a probability threshold is a decision choice rather than a fixed rule.
- Grow, read and control a decision tree using impurity, depth limits, minimum leaf size and pruning.
- Read a confusion matrix and calculate precision, recall, specificity, accuracy and F1.
- Explain how the decision threshold changes false-positive and false-negative behaviour.
- Choose a classification threshold using validation data and the cost of errors.
- Compare a baseline, logistic regression and a decision tree using the same honest data split.
- Reserve the test set for a final evaluation after model and threshold choices are complete.

## Prerequisites

Chapter 3 — Your First Learning Algorithms. You should know what features and labels are, how to split data, and how training and validation errors differ. The lessons introduce each classification term before using it further.

## Chapter Concepts

1. binary classification and positive/negative class definitions
2. logistic regression scores, sigmoid probabilities and decision thresholds
3. decision-tree roots, splits, branches, leaves and class impurity
4. controlling tree complexity through depth, leaf size and pruning
5. confusion matrices and the four prediction outcomes
6. precision, recall, specificity, accuracy and F1
7. threshold selection based on false-positive and false-negative costs
8. fair comparison of classifiers on identical validation and test partitions

## Lessons

1. [Logistic Regression: Scoring into Categories](./lessons/01-logistic-regression-scoring-into-categories.md) — **completed manuscript**
2. [Decision Trees](./lessons/02-decision-trees.md) — **completed manuscript**
3. [Precision, Recall and the Trade-Off](./lessons/03-precision-recall-and-the-trade-off.md) — **completed manuscript**
4. [Comparing Classifiers](./lessons/04-comparing-classifiers.md) — **completed manuscript**

## Practical Activities

Use the synthetic customer or delivery examples from the lessons:

1. Calculate a logistic score, convert it to a probability and use two different thresholds to show how the final class changes.
2. Follow a small decision tree from its root to a leaf and calculate Gini impurity before and after a proposed split.
3. Train a depth-limited decision tree and inspect its learned questions and leaf predictions.
4. Build a confusion matrix from actual and predicted labels, then calculate precision, recall, specificity, accuracy and F1.
5. Compare at least two thresholds and calculate the cost of false positives and false negatives using stated example costs.
6. Train a baseline, logistic regression and a decision tree on the same training rows; compare them with the same validation rows and positive class.
7. Select a model using a stated metric or cost rule, then report its performance once on the untouched test set.
8. Write a model note explaining the positive class, the chosen metric, the threshold, the main error type and the limitations of the comparison.

## Chapter Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- What is a classification problem, and why must the positive class be defined?
- How does logistic regression turn a weighted score into a probability?
- What is the difference between a probability estimate and a decision threshold?
- Why might a team choose a threshold other than 0.5?
- What are the root, split, branch and leaf of a decision tree?
- What does Gini impurity measure, and how can a split reduce it?
- How can a decision tree be limited or pruned to reduce overfitting?
- What are TP, FP, TN and FN in a confusion matrix?
- How do precision, recall, specificity, accuracy and F1 differ?
- Why can accuracy be misleading when one class is much more common?
- How can the cost of false positives and false negatives guide threshold selection?
- What conditions must remain the same when comparing classifiers?
- Why should model selection use validation data and reserve the test set for a final evaluation?

## Key Takeaways

- Classification predicts categories rather than unrestricted numerical values.
- Logistic regression estimates a class probability from a weighted feature score; the threshold turns that probability into a class decision.
- A threshold is a decision choice shaped by the cost of mistakes, not a universal constant.
- A decision tree follows learned feature questions from root to leaf.
- Gini impurity helps a tree choose splits that make child groups more orderly.
- Depth, minimum leaf size and pruning can control an overly complex tree.
- A confusion matrix separates true positives, false positives, true negatives and false negatives.
- Precision measures the reliability of positive predictions; recall measures how many actual positives are found.
- F1 combines precision and recall, but it does not express every business cost.
- Compare classifiers on the same data, target, positive class and metrics.
- Use validation data for choices and keep the final test set outside repeated tuning.

## Further Reading

- scikit-learn, [Logistic regression user guide](https://scikit-learn.org/stable/modules/linear_model.html#logistic-regression)
- scikit-learn, [Decision Trees user guide](https://scikit-learn.org/stable/modules/tree.html)
- scikit-learn, [Classification metrics](https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics)
- scikit-learn, [Tuning the decision threshold for class prediction](https://scikit-learn.org/stable/modules/classification_threshold.html)
- scikit-learn, [Post-pruning decision trees with cost-complexity pruning](https://scikit-learn.org/stable/auto_examples/tree/plot_cost_complexity_pruning.html)
- scikit-learn, [Cross-validation: evaluating estimator performance](https://scikit-learn.org/stable/modules/cross_validation.html)
