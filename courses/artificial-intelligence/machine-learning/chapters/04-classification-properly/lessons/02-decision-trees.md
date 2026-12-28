---
lesson_id: MACHINE-LEARNING-CH04-L02
title: "Decision Trees"
chapter_id: MACHINE-LEARNING-CH04
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 40
order: 2
tags: "decision-trees,classification,gini,impurity,pruning"
---

# Decision Trees

## Why this matters

Think about deciding whether to take an umbrella. You might ask: Is rain expected? If yes, take the umbrella. If no, ask whether you will be outside for a long time. Each answer leads to another question or a decision.

A **decision tree** uses a similar sequence of questions to reach a prediction. It is a model that divides examples into smaller groups by asking questions about their features. The final group, called a leaf, provides the predicted class.

Decision trees are useful because you can often read their rules in plain language. They also have a risk: a very large tree can memorise details of its training data. You will learn how trees grow, how to read them, and how to control their size.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain a decision tree using an everyday sequence of questions.
- Identify the root, split, branch, leaf and predicted class.
- Follow a tree to make a prediction.
- Explain why a tree chooses splits that make the resulting groups more orderly.
- Calculate Gini impurity for a simple node.
- Train and visualise a decision tree classifier with scikit-learn.
- Explain how depth limits, minimum leaf size and pruning can reduce overfitting.

## Prerequisites

Lesson 1 — Logistic Regression: Scoring into Categories, and Chapter 3 — Your First Learning Algorithms. You should know what a classification target is and understand training and validation data.

## A tree is a sequence of questions

A decision tree begins with a group of training examples. It asks a question about one feature, separates the examples according to their answers, and may ask further questions inside each resulting group.

The first question is at the **root**. Each split creates **branches**. A final endpoint is a **leaf**. A leaf contains the model's final prediction and, in a classifier, information about the class counts or class probabilities in that group.

![A small classification tree asks feature questions and ends in predicted classes.](./02-decision-tree-structure.svg)

Consider a simple loan-review example. This is only a teaching illustration, not a real lending recommendation:

- Is the application missing required documents?
- If yes, send it for manual review.
- If no, is the applicant's verified income above a stated threshold?
- If yes, continue to the next step.
- If no, request additional information.

A trained decision tree learns its questions and split points from labelled training examples. A programmer does not need to write every rule by hand.

## A small classification tree

Suppose a service wants to predict whether a customer will renew a subscription. The training table contains features such as months subscribed and support contacts during the last month.

A small tree might contain rules like:

1. Is the number of support contacts greater than 3?
2. If yes, predict "May not renew".
3. If no, is subscription length at least 6 months?
4. If yes, predict "Likely to renew".
5. If no, predict "Needs review".

To classify a new example, start at the root and follow the branch that matches its feature value. Continue until reaching a leaf.

A decision tree is therefore a collection of if/then questions. A short tree is often easier for people to inspect than a long one.

## How does the tree choose a question?

A tree-building algorithm considers candidate questions and tries to find a split that separates the classes more clearly.

Imagine sorting a basket of red and blue marbles. A basket containing only red marbles is pure. A basket containing half red and half blue is mixed. A good split produces child baskets that are more orderly than the original one.

In classification trees, this idea is measured with **impurity**. Impurity is a number that describes how mixed the classes are inside a node.

### Gini impurity

One common measure is **Gini impurity**:

\[
Gini = 1 - \sum_{k=1}^{K} p_k^2
\]

Here, \(p_k\) is the proportion of examples belonging to class k, and K is the number of classes.

For a binary node:

- If every example belongs to one class, Gini impurity is 0.
- If the node contains half positive and half negative examples, Gini impurity is 0.5.
- A lower value means the node contains a more concentrated mix of classes.

### Work it out

Suppose a node contains 10 subscription records:

- 6 renewed.
- 4 did not renew.

The proportions are 0.6 and 0.4:

\[
Gini = 1 - (0.6^2 + 0.4^2)
= 1 - (0.36 + 0.16)
= 0.48
\]

Now consider a candidate split that creates two groups:

- Left group: 4 renewals and 1 non-renewal. Its Gini is \(1-(0.8^2+0.2^2)=0.32\).
- Right group: 2 renewals and 3 non-renewals. Its Gini is \(1-(0.4^2+0.6^2)=0.48\).

The split's weighted child impurity is:

\[
\frac{5}{10}(0.32) + \frac{5}{10}(0.48) = 0.40
\]

The impurity has fallen from 0.48 to 0.40. The split has made the groups somewhat more orderly.

A tree-building algorithm compares many possible questions and seeks a split that reduces impurity. The exact search and stopping rules depend on the algorithm and its settings.

## Gini is not the only measure

Another common measure is **entropy**, which also describes how mixed a node is. Both Gini impurity and entropy are used to evaluate classification splits. You do not need to calculate entropy by hand in this lesson.

The important idea is that a tree prefers questions that produce child groups with clearer class patterns. A split is not chosen because the question sounds sensible to a person; it is chosen because the training data supports it according to the algorithm's criterion.

## Numerical and categorical features

A tree can ask questions about numerical values, such as:

- Is account age less than 12 months?
- Is the number of support calls greater than 3?

For categorical values, the data must be represented in a form that the implementation can handle. In scikit-learn, common workflows convert categories into indicator columns using one-hot encoding before fitting the tree.

A tree does not normally need numerical features to be standardised in the way kNN or many linear models do. A threshold such as "age less than 12" remains the same regardless of whether age is represented in months or years, although the threshold number changes with the unit.

Missing values also need a documented treatment and support depends on the implementation and version. For this course's examples, prepare the features before fitting the tree.

## Train a decision tree with scikit-learn

scikit-learn provides DecisionTreeClassifier. We will create a synthetic two-class dataset so you can practise without using personal or business data.

Install the packages if needed:

~~~bash
python -m pip install numpy matplotlib scikit-learn
~~~

Run the complete example:

~~~python
import matplotlib.pyplot as plt

from sklearn.datasets import make_classification
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, plot_tree
from sklearn.metrics import classification_report

X, y = make_classification(
    n_samples=300,
    n_features=2,
    n_informative=2,
    n_redundant=0,
    n_clusters_per_class=1,
    class_sep=1.1,
    random_state=42,
)

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y,
)

feature_names = ["feature_1", "feature_2"]
class_names = ["class_0", "class_1"]

tree_model = DecisionTreeClassifier(
    max_depth=3,
    min_samples_leaf=5,
    random_state=42,
)

tree_model.fit(X_train, y_train)
predictions = tree_model.predict(X_test)

print(classification_report(y_test, predictions, zero_division=0))

plt.figure(figsize=(14, 8))
plot_tree(
    tree_model,
    feature_names=feature_names,
    class_names=class_names,
    filled=True,
    rounded=True,
)
plt.tight_layout()
plt.show()
~~~

The model is deliberately limited to a maximum depth of 3 and at least 5 training examples in each leaf. Those settings make the tree smaller and easier to inspect. They are starting choices for this example, not universal best values.

The diagram shows the questions selected from the training data. Follow one path from the top to a leaf to see how a prediction is made.

## How to read a scikit-learn tree plot

A plotted node can display:

- The feature and threshold used for the split.
- The impurity of the node.
- The number of training examples reaching the node.
- The number of examples from each class.
- The predicted class for that node.

Each branch corresponds to whether the feature value satisfies the displayed condition. In scikit-learn's standard tree plot, the left branch follows the condition shown at the node (for example, feature value less than or equal to the threshold); the right branch follows the other outcome.

The colours indicate the class that is most common at the node. A more strongly coloured node usually means the class mix is more concentrated, but colour should not replace reading the numerical counts.

## Why trees can overfit

A tree can keep splitting until it isolates very small groups. It may then describe individual training records rather than a pattern that works on new examples.

A very deep tree can have excellent training performance and much worse validation performance. This is another form of overfitting, which you studied in Chapter 3.

Common ways to control the size of a tree include:

- max_depth: the greatest number of split levels allowed.
- min_samples_split: the minimum number of examples a node must contain before it can be split.
- min_samples_leaf: the minimum number of examples allowed in a leaf.
- max_leaf_nodes: an upper limit on the number of leaves.
- ccp_alpha: a cost-complexity pruning setting. Larger values generally produce a smaller pruned tree.

**Pruning** means removing branches that add too much complexity for the predictive value they provide.

Some settings limit growth while the tree is being built. This is often called pre-pruning. Cost-complexity pruning can grow a tree and then select a smaller subtree; this is often called post-pruning.

Choose these settings using training and validation data. Do not decide how deep to grow the tree by repeatedly looking at the final test score.

## A second example: a simple rule path

Imagine a tree that predicts whether a parcel needs a manual delivery review:

- Root: Is the route interruption count greater than 2?
  - Yes: Is the promised time already passed?
    - Yes: Review urgently.
    - No: Monitor.
  - No: Is the destination outside the normal service zone?
    - Yes: Review.
    - No: Normal processing.

To classify a record, follow only the path that matches the values. This illustrates the form of a tree, not a trained operational policy. Real thresholds must be learned from appropriate records and validated before use.

## Strengths and limitations

### Strengths

- A small tree can be explained as a sequence of questions.
- Trees can model non-linear relationships and interactions between features.
- Numerical features usually do not need standardisation.
- Trees can handle mixed patterns without assuming a straight-line relationship.

### Limitations

- Deep trees can overfit.
- Small changes in the training data can produce a different tree.
- A single tree may not predict as accurately as an ensemble of many trees.
- A tree's split rules do not prove a real-world cause.
- A complicated tree is not automatically understandable simply because it is drawn as branches.

## Practical exercise

A small training node contains 8 records:

- 5 customers renewed.
- 3 customers did not renew.

A candidate split produces two child groups:

- Left: 4 renewed, 0 did not renew.
- Right: 1 renewed, 3 did not renew.

Complete the tasks:

1. Calculate the parent Gini impurity.
2. Calculate the Gini impurity of the left child.
3. Calculate the Gini impurity of the right child.
4. Calculate the weighted impurity after the split.
5. Has the split reduced impurity?
6. Explain why a tree with too many branches may perform poorly on new records.
7. Name two settings that can limit tree complexity.

### Answer guidance

1. Parent proportions are 5/8 and 3/8. Gini is \(1-(5/8)^2-(3/8)^2 = 0.46875\).
2. The left child has only one class, so its Gini is 0.
3. The right child has proportions 1/4 and 3/4. Its Gini is \(1-(1/4)^2-(3/4)^2=0.375\).
4. The left child contains 4 records and the right child also contains 4: weighted impurity is \(4/8\times0 + 4/8\times0.375=0.1875\).
5. Yes. The impurity falls from 0.46875 to 0.1875.
6. It may memorise unusual details of the training examples rather than learn a pattern that applies to new examples.
7. Examples include max_depth, min_samples_leaf, min_samples_split, max_leaf_nodes and ccp_alpha.

## Common mistakes

- **Calling the root a leaf.** The root is the starting node; a leaf is an endpoint.
- **Thinking every split is a yes/no question written by a programmer.** The model learns feature thresholds from training examples.
- **Assuming a low impurity proves a good model.** It describes the training node, not performance on unseen data.
- **Growing the deepest possible tree.** More branches can increase overfitting.
- **Assuming trees need feature scaling.** Standardisation is usually unnecessary for ordinary threshold-based decision trees.
- **Reading colour but ignoring node counts.** Always inspect the feature, threshold and samples.
- **Tuning with the test set.** Use validation data to choose tree settings.

## Summary

A decision tree predicts a class by asking a sequence of questions about the features. It begins at the root, follows branches and ends at a leaf that supplies a prediction.

The tree chooses questions that make the resulting groups more orderly. Gini impurity is one measure used to compare splits. A very deep tree can memorise training details, so settings such as maximum depth and minimum leaf size, or pruning, can control its complexity. Evaluate the final choice on data not used to fit or tune the model.

## Key terminology

- **Decision tree:** A model that predicts by following a sequence of feature questions.
- **Root:** The first node of a tree.
- **Node:** A point in the tree containing a group of examples or a decision.
- **Split:** Dividing a node into child groups using a feature condition.
- **Branch:** A path from one node to another.
- **Leaf:** A final node that provides a prediction.
- **Impurity:** A measure of how mixed the classes are within a node.
- **Gini impurity:** A classification impurity measure equal to one minus the sum of squared class proportions.
- **Entropy:** Another measure of class mixture used when choosing splits.
- **Pruning:** Removing branches to control tree complexity.
- **Pre-pruning:** Limiting tree growth while the model is being built.
- **Post-pruning:** Growing a tree and then selecting a smaller subtree.
- **Overfitting:** Fitting training details that do not generalise to new examples.

## Knowledge assessment

1. What is a decision tree, and how does it make a prediction?
2. Identify the root, branch and leaf in a small tree.
3. What does Gini impurity measure?
4. What is the Gini impurity of a node containing only one class?
5. Why does a tree compare the weighted impurity of child nodes?
6. Name two ways to limit tree complexity.
7. What is pruning?
8. Why must tree settings be selected without repeatedly checking the test set?

## Further reading

- scikit-learn, [Decision Trees user guide](https://scikit-learn.org/stable/modules/tree.html)
- scikit-learn, [DecisionTreeClassifier API](https://scikit-learn.org/stable/modules/generated/sklearn.tree.DecisionTreeClassifier.html)
- scikit-learn, [Post-pruning decision trees with cost-complexity pruning](https://scikit-learn.org/stable/auto_examples/tree/plot_cost_complexity_pruning.html)
