---
lesson_id: MACHINE-LEARNING-EXP16-L02
title: "Gaussian Processes: Learning Functions with Uncertainty"
chapter_id: MACHINE-LEARNING-EXP16
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 60
order: 2
tags: "gaussian-processes,kernels,regression,predictive-uncertainty"
---

# Gaussian Processes: Learning Functions with Uncertainty

## Why this matters

Many regression problems involve a smooth relationship between an input and an outcome. We might want to estimate how electricity use changes with temperature, how a material responds to pressure or how demand changes over a small operating range.

A Gaussian process (GP) is a probabilistic model over functions. Rather than selecting one fixed curve before learning, it describes a distribution over possible curves. After observing data, the distribution changes and expresses which functions remain plausible.

Gaussian processes are powerful for small and medium-sized regression problems where uncertainty matters, but exact standard implementations can become expensive as the number of training observations grows.

## Learning objectives

- Explain a Gaussian process as a distribution over functions.
- Describe the role of a kernel in expressing similarity between inputs.
- Distinguish a prior function distribution from the posterior after observing data.
- Fit a Gaussian Process Regressor in scikit-learn.
- Interpret predictive uncertainty and the computational cost of exact GP regression.

## Prerequisites

You should understand regression, probability distributions, covariance and the Bayesian update from Lesson 1. Chapter 8 already introduces kernel methods for classification; this lesson focuses on Gaussian-process regression.

## A distribution over functions

A usual regression model returns a fitted function. A Gaussian process instead specifies how function values are distributed jointly at a collection of input points.

A Gaussian process is often written:

f(x) follows GP(mean function, covariance function).

The covariance function is also called a **kernel**. It expresses how strongly the model expects function values at two inputs to vary together. A common radial-basis function (RBF) kernel gives nearby input values stronger correlation than distant input values.

![A Gaussian-process prior represents many possible functions before observations constrain them.](./02-gaussian-process-function-prior.svg)

After the training observations are supplied, the prior becomes a posterior distribution over functions. Near observed points, the posterior is usually more constrained. Far from observations, uncertainty often increases, depending on the kernel and prior settings.

![The posterior distribution over functions narrows near observations and can widen where data are scarce.](./02-gaussian-process-posterior.svg)

## Fit a Gaussian Process Regressor

The example creates a smooth nonlinear function with noise. The Gaussian process uses an RBF kernel to model smooth changes and a white-noise component to represent observation noise.

Install:

~~~bash
python -m pip install numpy scipy scikit-learn
~~~

Run:

~~~python
import numpy as np

from sklearn.gaussian_process import GaussianProcessRegressor
from sklearn.gaussian_process.kernels import (
    ConstantKernel,
    RBF,
    WhiteKernel,
)
from sklearn.metrics import mean_squared_error
from sklearn.model_selection import train_test_split

rng = np.random.default_rng(202)
X = np.sort(rng.uniform(-3, 3, 45))[:, None]
y = np.sin(1.5 * X[:, 0]) + 0.25 * np.cos(3 * X[:, 0])
y += rng.normal(0, 0.12, len(X))

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=17,
)

kernel = (
    ConstantKernel(1.0, (0.1, 5.0))
    * RBF(length_scale=1.0, length_scale_bounds=(0.1, 5.0))
    + WhiteKernel(noise_level=0.05, noise_level_bounds=(1e-3, 0.5))
)

model = GaussianProcessRegressor(
    kernel=kernel,
    normalize_y=True,
    n_restarts_optimizer=2,
    random_state=17,
)
model.fit(X_train, y_train)

mean_prediction, predictive_std = model.predict(
    X_test,
    return_std=True,
)

rmse = mean_squared_error(y_test, mean_prediction) ** 0.5
coverage = np.mean(
    np.abs(y_test - mean_prediction) <= 1.96 * predictive_std
)

print("Test RMSE:", round(rmse, 3))
print("Mean predictive standard deviation:", round(predictive_std.mean(), 3))
print("Approximate 95% interval coverage:", round(coverage, 3))
print("Fitted kernel:", model.kernel_)
~~~

With the fixed seed and SciPy 1.17.0 / scikit-learn 1.8.0, test RMSE is about 0.266, approximate interval coverage is 0.917 and mean predictive standard deviation is about 0.175. The optimised kernel is approximately 1.16 squared times an RBF length scale of 0.898 plus a white-noise level of 0.0313.

## What the kernel controls

The RBF length scale controls how quickly correlation decreases as two inputs become separated. A shorter length scale permits faster changes in the function. A longer length scale favours smoother, slower-changing functions.

The kernel is an assumption about the shape of the relationship. If the true process contains sharp jumps or discontinuities, an RBF kernel may smooth over them. Other kernels encode different patterns, such as periodicity or linear trends.

## Computational cost and practical limits

In common exact Gaussian-process implementations, factorising the training covariance matrix is cubic in the number of training observations, and storing the matrix is quadratic. This becomes expensive as the dataset grows.

A GP is therefore often useful when:
- the training dataset is relatively small,
- smooth interpolation is plausible,
- uncertainty across the input range is useful,
- and the cost of fitting is acceptable.

For very large datasets, sparse or approximate GP methods may be more practical. They are not covered as implementation details here.

## Common mistakes

- **Treating the kernel as a cosmetic choice.** It encodes assumptions about the function.
- **Assuming uncertainty always increases with distance.** The behaviour depends on kernel, noise and training geometry.
- **Ignoring input scaling.** Kernel length scales are affected by feature units.
- **Using exact GP regression for huge datasets without a cost estimate.** Matrix operations can become expensive.
- **Treating the predictive spread as a guarantee.** Check calibration and performance on representative held-out data.

## Practical exercise

Create a one-dimensional dataset with a smooth trend and noise.

1. Fit a GP with an RBF kernel.
2. Fit another GP with a periodic kernel or a different length scale.
3. Compare predictive means and standard deviations.
4. Explain which kernel assumption better matches the data.
5. Identify where the model is extrapolating beyond observed inputs.
6. Explain why exact GP regression may not be appropriate for a dataset with hundreds of thousands of rows.

### Answer guidance

The best kernel depends on the underlying process. Compare held-out error as well as the plotted predictions. Uncertainty should be interpreted under the selected kernel. Exact GP regression can become impractical because of the covariance matrix factorisation and storage requirements.

## Summary

A Gaussian process defines a distribution over functions. Its kernel expresses how function values relate across inputs. Observed data update the prior to a posterior, giving both a predictive mean and uncertainty. Exact GP regression can be valuable for small regression datasets but has substantial computational costs as the number of observations increases.

## Key terminology

| Term | Meaning |
|---|---|
| Gaussian process | A probability distribution over functions, defined through means and covariances. |
| Kernel | A function measuring similarity or covariance between inputs. |
| Prior function | Distribution over possible functions before observing the current data. |
| Posterior function | Updated distribution over functions after conditioning on observations. |
| Length scale | Kernel parameter controlling how quickly correlation changes with input distance. |
| Exact GP | A Gaussian-process method that uses the full training covariance matrix. |

## Knowledge check

1. What does a Gaussian process place a distribution over?
2. What role does the kernel play?
3. Why can uncertainty be larger away from observed points?
4. What does the RBF length scale control?
5. Why does exact GP regression become expensive on large datasets?

### Answers

1. Possible functions.
2. It describes covariance or similarity between function values at input locations.
3. There may be less nearby evidence constraining the function, depending on the model assumptions.
4. How quickly correlation falls as input points move apart.
5. It commonly requires a covariance-matrix factorisation with cubic time and quadratic storage in the number of observations.

## Further reading

- [Scikit-learn: Gaussian Processes](https://scikit-learn.org/stable/modules/gaussian_process.html)
- [Scikit-learn: GaussianProcessRegressor API](https://scikit-learn.org/stable/modules/generated/sklearn.gaussian_process.GaussianProcessRegressor.html)
