---
lesson_id: MACHINE-LEARNING-CLF-CH08-L04
title: "Kernel Support Vector Machines"
chapter_id: MACHINE-LEARNING-CLF-CH08
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 50
order: 4
tags: "svm,kernel,rbf,gamma,nonlinear-classification"
---

# Kernel Support Vector Machines

## Why this matters

A straight fence can separate two groups when they occupy opposite sides of a field. But imagine one group stands in a ring around the other. No single straight line can separate them correctly. A nonlinear boundary is needed.

A kernel SVM can learn a nonlinear decision boundary without explicitly writing every transformed feature. It uses a kernel function to compare examples as if they had been represented in a richer feature space.

## Learning objectives

- Explain why a linear boundary may fail.
- Describe the kernel idea in plain language.
- Identify the radial-basis-function (RBF) kernel.
- Explain how C and gamma affect an RBF SVM.
- Fit and compare linear and RBF SVMs in a leakage-safe pipeline.
- Recognise the computational and overfitting risks of kernel methods.

## Prerequisites

Complete the linear SVM lesson. You should understand margins, feature scaling and train/validation/test separation.

## From a straight boundary to a curved boundary

A linear model draws one flat boundary in the feature space it receives. Some datasets contain curved, circular or interleaving patterns. A straight line may underfit even after its regularisation setting has been adjusted.

A kernel function measures similarity between two examples. The SVM uses these similarities to construct a boundary that corresponds to a linear separation in an implicit transformed space.

![A kernel compares examples through a similarity function, enabling a nonlinear boundary.](./04-kernel-similarity-intuition.svg)

The word “implicit” is important. A kernel method does not necessarily create and store every transformed coordinate. It works through pairwise similarity calculations.

## The RBF kernel

The radial-basis-function kernel, often called the Gaussian kernel, measures similarity based on distance:

\[
K(x,z)=\exp(-\gamma\lVert x-z\rVert^2)
\]

When two examples are close, their kernel similarity is near 1. When they are far apart, the similarity approaches 0.

The parameter gamma controls how quickly similarity falls with distance:
- Small gamma gives a broader influence around each example. Boundaries tend to be smoother.
- Large gamma gives a more local influence. The boundary can become very detailed and may fit noise.

![RBF gamma controls the distance over which one training example influences the kernel similarity.](./04-rbf-gamma-boundary.svg)

Gamma is not a universal complexity dial independent of the data. It interacts with feature scaling, C, the sample size and the shape of the dataset.

## C and gamma work together

C controls the penalty for margin violations, as described in the linear SVM lesson. Gamma controls the reach of each example's influence in the RBF similarity.

A very small gamma combined with a small C may produce an overly smooth boundary. A very large gamma with a large C may create a boundary that follows individual training points. Both can perform poorly on new data.

Choose candidate settings using cross-validation on the training portion. Scaling must be fitted inside each fold. A Pipeline ensures this happens in the right order.

## Compare a linear and RBF SVM

The two-moons dataset creates two curved classes. A linear boundary is deliberately limited, while an RBF SVM can model curvature.

~~~python
from sklearn.datasets import make_moons
from sklearn.metrics import accuracy_score
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.svm import SVC

X, y = make_moons(n_samples=900, noise=0.25, random_state=42)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=42
)

candidates = {
    "linear": make_pipeline(
        StandardScaler(), SVC(kernel="linear", C=1.0)
    ),
    "rbf": make_pipeline(
        StandardScaler(), SVC(kernel="rbf", C=1.0, gamma="scale")
    ),
}

for name, model in candidates.items():
    model.fit(X_train, y_train)
    predictions = model.predict(X_test)
    print(name, round(accuracy_score(y_test, predictions), 3))
~~~

The exact scores depend on the split and noise. Do not conclude that RBF is always better. The dataset was designed with a curved shape, so it favours a method capable of representing that shape. Real tasks need a comparison on representative validation data.

## Kernel methods have costs

Kernel SVM training can become expensive as the number of training examples grows, because many pairwise similarities may need to be considered. Memory and computation can grow quickly. A linear SVM is often more practical for very large datasets or high-dimensional sparse inputs.

Kernel SVMs also need careful scaling and tuning. A highly flexible boundary can fit small irregularities that do not repeat in future data.

## Practical exercise

1. Run the two-moons comparison.
2. Try gamma values 0.01, 0.1, 1 and 10.
3. Try C values 0.1, 1 and 10.
4. Use cross-validation on training data to choose candidates.
5. Record the setting with the strongest average validation result.
6. Explain why a complex-looking boundary is not evidence that the model will generalise.
7. Describe when a linear SVM may be preferable even if an RBF SVM scores slightly higher.

### Answer guidance

Keep the preprocessing inside a pipeline and do not use the final test set to tune gamma or C. Smaller gamma spreads influence over a broader area; larger gamma makes influence more local. The practical choice should account for validation stability, computation and the future prediction setting.

## Common mistakes

- Treating the kernel as a magical feature creator that removes the need for validation.
- Forgetting scaling before applying an RBF kernel.
- Choosing the highest-gamma model because its boundary looks detailed.
- Tuning on the test set.
- Assuming RBF SVM is always appropriate for a large dataset.
- Ignoring the interaction between C and gamma.

## Summary

A kernel lets an SVM model nonlinear relationships through similarities between examples. The RBF kernel is a common choice; gamma controls the distance scale of those similarities, while C controls the penalty for margin violations. Use scaling and cross-validation, and consider computation before choosing a nonlinear kernel.

## Key terminology

- **Kernel:** A function that measures similarity in a way that corresponds to an inner product in a feature space.
- **Kernel trick:** Using kernel similarities without explicitly constructing all transformed coordinates.
- **RBF kernel:** A distance-based kernel with an exponential similarity function.
- **Gamma:** A parameter controlling how quickly RBF similarity decreases with distance.
- **Nonlinear boundary:** A decision boundary that is not a single straight line or hyperplane.
- **Kernel matrix:** A matrix of pairwise kernel similarities between examples.

## Knowledge check

1. Why can a linear boundary fail on two interleaving groups?
2. What does a kernel function compare?
3. What does a small RBF gamma usually produce?
4. What can happen with a very large gamma?
5. Why do C and gamma need to be tuned together?
6. Give one reason to prefer a linear SVM over an RBF SVM.

**Answers:** 1. The groups are not separable by one straight boundary. 2. Similarity between pairs of examples. 3. Broader influence and often smoother boundaries. 4. Highly local, complex boundaries that may overfit. 5. They control different but interacting aspects of model flexibility and margin violations. 6. Better scalability on very large or sparse high-dimensional data.

## Further reading

- Scikit-learn, [SVM kernels](https://scikit-learn.org/stable/modules/svm.html#kernel-functions).
- Scikit-learn, [RBF SVC API](https://scikit-learn.org/stable/modules/generated/sklearn.svm.SVC.html).
