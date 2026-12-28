---
lesson_id: MACHINE-LEARNING-CH03-L02
title: "Linear Regression, Properly"
chapter_id: MACHINE-LEARNING-CH03
course_id: MACHINE-LEARNING
status: completed
difficulty: beginner
estimated_minutes: 40
order: 2
tags: "linear-regression,least-squares,coefficients,intercept,prediction"
---

# Linear Regression, Properly

## Why this matters

A shop owner may notice that sales tend to rise when more people visit the shop. A school may notice that students who complete more practice questions often achieve higher scores. A housing analyst may notice that larger homes often sell for higher prices.

These relationships are not perfect. Other factors also matter. But a simple line can describe the average direction of a relationship and give a useful starting prediction.

**Linear regression** is a method for predicting a numerical value by fitting a line, or a higher-dimensional linear relationship, to examples. You will build a line with a hand calculation before using Python. That helps you understand what the model is doing instead of treating the library as a magic box.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain linear regression as a method for predicting a numerical target.
- Interpret the slope and intercept of a simple fitted line.
- Calculate a simple least-squares line by hand.
- Use a fitted line to make a prediction and recognise extrapolation risk.
- Train and interpret a scikit-learn LinearRegression model.
- Explain why a coefficient describes a fitted relationship, not automatic proof of cause.

## Prerequisites

Chapter 2 — Data: The Raw Material, and Lesson 1 of this chapter — Nearest-Neighbour Learning. You should understand features, targets, training data and the idea of numerical prediction.

## A line as a prediction rule

A **linear regression model** uses a line to describe how a numerical target changes with one or more input features.

For one feature, the prediction equation is:

\\[
\hat{y} = b_0 + b_1x
\\]

Read the symbols as follows:

- x is the input feature.
- ( hat{y} ) (said “y hat”) is the predicted value.
- (b_0) is the intercept: the predicted value when x is zero.
- (b_1) is the slope: how much the prediction changes when x increases by one unit.

Imagine a taxi fare made from a fixed starting charge plus a charge for every kilometre. The starting charge is like the intercept. The per-kilometre charge is like the slope. This analogy explains the equation; a real taxi fare may also have waiting time, zones and other rules.

![A fitted straight line, showing its intercept and slope.](./02-linear-regression-line.svg)

If a model is:

\\[
\hat{y} = 1.5 + 0.8x
\\]

then increasing x by one unit increases the predicted y by 0.8 units. When x is zero, the model predicts 1.5.

The units matter. If x is study hours and y is a score out of 100, the slope is 0.8 score points per additional study hour. It is not automatically a causal effect; the data may include many other influences.

## What does “best-fitting line” mean?

Many lines can pass near a collection of points. Least squares provides a precise rule for choosing one.

For each training example:

1. The model makes a prediction.
2. The actual value is compared with the predicted value.
3. The difference is called the **residual**.
4. The fitting process chooses line parameters that make the squared residuals small overall.

This lesson focuses on how the line is formed and interpreted. The next lesson studies the squared-error calculation in detail.

## Fit a line by hand

Suppose we record the number of hours four learners spent practising and their quiz scores.

| Learner | Practice hours (x) | Quiz score (y) |
|---|---:|---:|
| A | 1 | 2 |
| B | 2 | 3 |
| C | 3 | 5 |
| D | 4 | 4 |

The values are a small teaching example, not a claim about real student performance.

We will find a line:

\\[
\hat{y} = b_0 + b_1x
\\]

### Step 1: Calculate the means

The mean is the ordinary average.

\\[
\bar{x} = \frac{1+2+3+4}{4} = 2.5
\\]

\\[
\bar{y} = \frac{2+3+5+4}{4} = 3.5
\\]

The fitted line will pass through the point formed by the two means: (2.5, 3.5).

### Step 2: Calculate the slope

For simple least-squares regression, the slope can be calculated using:

\\[
b_1 =
\frac{\sum (x_i-\bar{x})(y_i-\bar{y})}
{\sum (x_i-\bar{x})^2}
\\]

This formula compares how x and y move together, then divides by the variation in x.

| x | y | x − 2.5 | y − 3.5 | Product of deviations | Squared x deviation |
|---:|---:|---:|---:|---:|---:|
| 1 | 2 | -1.5 | -1.5 | 2.25 | 2.25 |
| 2 | 3 | -0.5 | -0.5 | 0.25 | 0.25 |
| 3 | 5 | 0.5 | 1.5 | 0.75 | 0.25 |
| 4 | 4 | 1.5 | 0.5 | 0.75 | 2.25 |
| **Total** | | | | **4.00** | **5.00** |

So:

\\[
b_1 = \frac{4}{5} = 0.8
\\]

The slope is 0.8 score points per practice hour.

### Step 3: Calculate the intercept

We know that the line passes through the mean point. Rearranging the line equation gives:

\\[
b_0 = \bar{y} - b_1\bar{x}
\\]

Substitute the values:

\\[
b_0 = 3.5 - (0.8 \times 2.5)
= 3.5 - 2
= 1.5
\\]

Our fitted line is:

\\[
\hat{y} = 1.5 + 0.8x
\\]

### Step 4: Make a prediction

For a learner who practised for five hours:

\\[
\hat{y} = 1.5 + (0.8 \times 5)
= 1.5 + 4
= 5.5
\\]

The model predicts a score of 5.5 in the teaching example's score units.

Notice that five hours is beyond the largest observed value, four hours. This is **extrapolation**: using a model outside the range of input values it was trained on. A straight line may not remain sensible outside that range, so treat the prediction cautiously.

## Interpret the coefficients carefully

The equation ( hat{y}=1.5+0.8x ) has two parts:

- Intercept 1.5: the model's predicted score when practice hours are zero.
- Slope 0.8: the predicted score increases by 0.8 for each additional practice hour.

The intercept is mathematically part of the equation, but it may not always have a useful real-world meaning. If zero hours is outside the observed range or impossible in the setting, do not give the intercept a strong practical interpretation.

A coefficient is also not proof of cause. Suppose students who practise more also have more access to tutoring or prior knowledge. The fitted slope describes the relationship in the recorded data; it does not isolate the effect of practice by itself.

## More than one feature

A model can use several features. For example, a house-price model may use area, number of bedrooms and distance from a town centre:

\\[
\hat{y} = b_0 + b_1x_1 + b_2x_2 + b_3x_3
\\]

Each coefficient describes the model's change in prediction when that feature increases by one unit while the other included features stay fixed.

For example, if area is measured in square metres, the area coefficient represents the change in predicted price for one additional square metre, holding the other included features constant.

Real features can be related to one another. If larger houses also tend to have more bedrooms, their coefficients may be hard to interpret independently. This does not stop the model from making predictions, but it is a reason to be cautious about simple explanations of coefficients.

## Train linear regression with scikit-learn

The scikit-learn library provides LinearRegression. Install the libraries if needed:

~~~bash
python -m pip install numpy scikit-learn
~~~

Here is a complete example using the four teaching records:

~~~python
import numpy as np
from sklearn.linear_model import LinearRegression

# One feature: practice hours.
X_train = np.array([[1], [2], [3], [4]], dtype=float)

# Numerical target: quiz score.
y_train = np.array([2, 3, 5, 4], dtype=float)

model = LinearRegression()
model.fit(X_train, y_train)

print("Intercept:", model.intercept_)
print("Slope:", model.coef_[0])

new_hours = np.array([[5]], dtype=float)
prediction = model.predict(new_hours)

print("Predicted score for 5 hours:", prediction[0])
~~~

The output should be close to:

- Intercept: 1.5
- Slope: 0.8
- Prediction for five hours: 5.5

The fit method learns the coefficients from training data. The predict method applies the fitted equation to new feature values.

## Fit a house-price line

You can use the same process for a one-feature house-price example. The following program uses floor area to estimate sale price. It is intentionally small so the coefficient is easy to inspect.

~~~python
import numpy as np
from sklearn.linear_model import LinearRegression

areas = np.array([[50], [60], [70], [80], [90]], dtype=float)
prices = np.array([20, 24, 28, 31, 35], dtype=float)  # lakh rupees

model = LinearRegression()
model.fit(areas, prices)

print(f"Intercept: {model.intercept_:.3f}")
print(f"Price change per square metre: {model.coef_[0]:.3f} lakh")

new_area = np.array([[75]], dtype=float)
estimated_price = model.predict(new_area)[0]

print(f"Estimated sale price: ₹{estimated_price:.2f} lakh")
~~~

This line uses only area. A real model would need additional relevant features and proper evaluation on unseen records. The example demonstrates how to fit and interpret a one-feature line, not how to build a complete property valuation service.

## What linear regression can and cannot do

Linear regression is useful when a roughly linear relationship is a reasonable starting point. It is fast, often easy to interpret and provides a strong baseline for many numerical prediction problems.

But it has limits:

- A straight line cannot naturally represent every curved relationship.
- A few extreme records can influence the fitted line.
- Missing, incorrect or poorly measured features can damage predictions.
- Related features can make coefficients harder to interpret.
- Predictions far outside the observed range may be unreliable.
- A fitted relationship does not prove one feature causes another.

A useful model is not simply one with a line through the points. It must make reasonable predictions on examples it did not use for fitting. Chapter 2 described how to protect that evaluation.

## Practical exercise

A delivery team records the number of kilometres travelled and the delivery charge (in rupees):

| Delivery | Distance (km) | Charge (₹) |
|---|---:|---:|
| A | 1 | 30 |
| B | 2 | 40 |
| C | 3 | 50 |
| D | 4 | 60 |

Complete these tasks:

1. Write the simple linear equation that fits the four examples exactly.
2. State the intercept and explain its meaning in this teaching example.
3. State the slope and its units.
4. Predict the charge for a 5 km delivery.
5. Explain why the prediction is extrapolation.
6. Give one reason the same straight-line rule might fail for very long deliveries in a real company.

### Answer guidance

1. The equation is ( hat{y}=20+10x ).
2. The intercept is ₹20. In this example, it represents the model's starting charge when distance is zero.
3. The slope is ₹10 per kilometre.
4. For 5 km, the prediction is 20 + 10 × 5 = ₹70.
5. The observed distances range from 1 to 4 km, so 5 km lies outside the training range.
6. A company may add zones, tolls, minimum charges, distance bands or other fees. A single straight line may not describe those rules.

## Common mistakes

- **Calling the slope the predicted value.** The slope is the change in prediction for a one-unit change in x.
- **Forgetting units.** A slope without units is difficult to interpret.
- **Treating the intercept as a meaningful real-world fact.** It is the value predicted at x = 0, which may be outside the data.
- **Assuming a coefficient proves causation.** Regression describes a fitted relationship in the data.
- **Trusting extrapolation.** A line fitted to observed values may fail outside that range.
- **Using only training performance.** A line must be evaluated on examples kept separate from fitting.

## Summary

Linear regression predicts a numerical target using a line or a linear combination of features. In a one-feature model, the slope tells how the prediction changes for each additional unit of x, and the intercept gives the predicted value at x = 0.

Least squares chooses coefficients by minimising the total squared residuals. You can calculate a simple line by hand and then reproduce it with scikit-learn. Interpret coefficients with their units, remember that fitted relationships do not prove cause, and be careful when predicting outside the observed data range.

## Key terminology

- **Linear regression:** A method for predicting a numerical value using a linear relationship.
- **Predicted value ((\hat{y})):** The value returned by the model.
- **Slope / coefficient:** The change in the prediction for a one-unit change in a feature, with other features fixed.
- **Intercept:** The predicted value when all features are zero in the model's equation.
- **Least squares:** A fitting method that minimises the sum of squared residuals.
- **Residual:** Actual target minus predicted target for one example.
- **Extrapolation:** Predicting outside the range of feature values used to fit the model.
- **Feature:** An input measurement or property used by the model.
- **Target:** The numerical quantity the model is trained to predict.
- **Coefficient interpretation:** Explaining a model coefficient in terms of the feature's units and the fitted relationship.

## Knowledge assessment

1. What does linear regression predict?
2. In ( hat{y}=1.5+0.8x ), what do 1.5 and 0.8 represent?
3. Why does the slope need units?
4. What is a residual?
5. Why does a least-squares line pass through the means of x and y in simple linear regression with an intercept?
6. What is extrapolation, and why can it be risky?
7. Does a positive slope prove that increasing x causes y to increase? Explain.
8. Name two limits of a simple straight-line model.

## Further reading

- scikit-learn, [Linear Models — Ordinary Least Squares](https://scikit-learn.org/stable/modules/linear_model.html)
- scikit-learn, [LinearRegression API](https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LinearRegression.html)
- An Introduction to Statistical Learning, [Free book and resources](https://www.statlearning.com/)
