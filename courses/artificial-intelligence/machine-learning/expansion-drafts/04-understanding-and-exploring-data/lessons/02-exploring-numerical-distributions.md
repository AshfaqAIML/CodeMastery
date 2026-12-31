---
lesson_id: MACHINE-LEARNING-EDA-CH04-L02
title: "Exploring Numerical Distributions"
chapter_id: MACHINE-LEARNING-EDA-CH04
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 45
order: 2
tags: "eda,numerical-data,distribution,histogram,box-plot,skew"
---

# Exploring Numerical Distributions

## Why this matters

Imagine two delivery companies. Both report an average delivery time of 30 minutes. In one company, nearly every delivery takes between 25 and 35 minutes. In the other, many deliveries take 10 minutes while a smaller number take more than an hour. The same average hides two very different situations.

A numerical distribution shows how values are spread. Looking at the shape, centre, spread and unusual observations helps you understand what a single average cannot tell you.

## Learning objectives

By the end of this lesson, you should be able to:

- Describe the shape of a numerical distribution.
- Combine summary statistics with histograms and box plots.
- Recognise skew, clusters, gaps and possible unusual observations.
- Compare distributions across a small number of groups.
- Explain why a plot does not automatically identify the cause of a pattern.
- Choose a suitable next check when a distribution looks unusual.

## Prerequisites

Chapter 2 — Mathematics for Machine Learning, Descriptive Statistics and Distributions. Chapter 3 — NumPy, pandas and Matplotlib basics.

## Start with a numerical column

A **numerical feature** records a count or measurement, such as price, distance, age, delivery duration or number of purchases.

Before plotting, check what one value represents and which unit is used. A column containing delivery duration in minutes should not be described as if it were hours. Mixed units can create a distribution that looks unusual for the wrong reason.

A first summary might include:

~~~python
import pandas as pd

delivery_minutes = pd.Series([18, 22, 25, 27, 29, 30, 31, 33, 37, 65])

print(delivery_minutes.describe())
print("Median:", delivery_minutes.median())
print("Skewness:", delivery_minutes.skew())
~~~

The summary gives several views of the values. The median and quantiles help describe the centre and spread. Skewness is a numerical description of asymmetry, but it should not replace the plot or be interpreted as a complete explanation.

## Use a histogram to see the shape

A histogram groups values into intervals called **bins**. The bar heights show how many observations fall within each interval.

~~~python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.hist(delivery_minutes, bins=6, edgecolor="black")
ax.set_title("Distribution of delivery duration")
ax.set_xlabel("Delivery duration (minutes)")
ax.set_ylabel("Number of deliveries")
fig.tight_layout()
plt.show()
~~~

A histogram can reveal:

- a concentration around one typical range;
- a long tail towards high or low values;
- several clusters;
- gaps in the observed range;
- possible extreme observations.

The chosen bin count affects what appears visible. Too few bins can hide structure; too many can make random variation look meaningful. Try a small number of sensible bin settings and describe whether the main conclusion changes.

![A histogram shows the counts of observations in numerical intervals.](./02-numerical-histogram-shape.svg)

## Symmetry and skew

A distribution is approximately **symmetric** when its left and right sides have a similar shape around the centre.

A distribution is **right-skewed** when it has a longer tail towards larger values. Household income and order values are often right-skewed in practice: many values may be moderate while a smaller number are much larger.

A distribution is **left-skewed** when the longer tail extends towards smaller values.

Skew does not mean that the data are wrong. It describes the shape. Do not remove large observations merely to make a histogram look symmetric.

![Symmetric, right-skewed and left-skewed distributions have different tail shapes.](./02-distribution-skew-shapes.svg)

A box plot provides another view of the centre and spread. Its whisker rule depends on the plotting convention, so a point beyond a whisker should be investigated rather than automatically removed.

![A box plot labels the quartiles, median, whiskers and a possible outlier.](./02-boxplot-elements.svg)

## Box plots and unusual values

A box plot gives a compact summary of a distribution. It typically displays the median, lower and upper quartiles, and whiskers. Depending on the plotting convention, individual points beyond the whiskers may be displayed separately.

~~~python
fig, ax = plt.subplots()
ax.boxplot(
    [delivery_minutes],
    tick_labels=["All deliveries"],
)
ax.set_title("Delivery duration summary")
ax.set_ylabel("Minutes")
plt.show()
~~~

In older Matplotlib versions, the keyword used for tick labels may differ. For wider compatibility:

~~~python
fig, ax = plt.subplots()
ax.boxplot([delivery_minutes])
ax.set_xticks([1], ["All deliveries"])
ax.set_ylabel("Minutes")
plt.show()
~~~

A point beyond a whisker is a possible outlier under the box-plot rule. It is not automatically invalid. It may be a real long delivery, a special case, an incorrect unit or a recording mistake. Investigate before changing the data.

## Compare groups carefully

A single distribution may hide differences between groups. For instance, delivery duration may differ by region.

~~~python
import pandas as pd
import matplotlib.pyplot as plt

orders = pd.DataFrame({
    "region": ["North"] * 5 + ["South"] * 5,
    "delivery_minutes": [20, 22, 25, 28, 31, 24, 29, 35, 40, 75],
})

grouped = [
    orders.loc[orders["region"] == region, "delivery_minutes"]
    for region in ["North", "South"]
]

fig, ax = plt.subplots()
ax.boxplot(grouped)
ax.set_xticks([1, 2], ["North", "South"])
ax.set_title("Delivery duration by region")
ax.set_ylabel("Minutes")
plt.show()
~~~

The box plots let you compare the centre and spread. However, a group with five observations provides limited evidence. Report group sizes and avoid strong claims from tiny samples.

## Check summary changes when unusual values are included

Suppose a column contains nine values near 20–35 and one value of 250. The mean may move substantially while the median changes less.

This difference is a signal to investigate, not permission to delete the largest value. Ask whether the value is possible, whether the unit is consistent, and whether it belongs to the population and time period being studied.

Use the chapter's existing statistics foundations to calculate summaries, but always keep the raw record and its context available.

## Practical exercise

A shop records order values in rupees:

~~~python
order_values = [120, 150, 160, 175, 180, 190, 205, 220, 260, 1250]
~~~

1. Calculate the mean and median.
2. Draw a histogram.
3. Draw a box plot.
4. Describe the distribution's likely shape.
5. Explain why the value 1250 should be investigated rather than automatically deleted.
6. Compare the story told by the mean with the story told by the median.

### Answer guidance

The mean is 291 rupees and the median is 185 rupees. The large value pulls the mean upwards, while the median remains closer to the centre of the other observations. The distribution is strongly right-skewed in this example. The value 1250 may represent a legitimate large purchase or a recording error; check the original transaction and business context.

## Common mistakes

- Using only the mean to describe a distribution.
- Changing bin counts until a desired shape appears.
- Treating every point beyond a box-plot whisker as invalid.
- Comparing groups without reporting their sample sizes.
- Forgetting units or mixing measurements in different units.
- Assuming skew tells you why the data have that shape.
- Removing an observation before verifying it.

## Summary

A numerical distribution is understood through its centre, spread, shape and unusual values. Histograms reveal the overall shape, box plots summarise spread, and grouped plots help compare distributions across categories. These tools identify questions for further investigation; they do not explain causes by themselves.

## Key terminology

- **Distribution:** The pattern of how numerical values are spread.
- **Histogram:** A chart that counts observations in numerical intervals.
- **Bin:** An interval used to group values in a histogram.
- **Symmetric:** Having broadly similar shape on both sides of the centre.
- **Skew:** Asymmetry in a distribution, often described by the direction of its longer tail.
- **Box plot:** A chart summarising median, quartiles and spread.
- **Possible outlier:** A value unusually distant from much of the data under a chosen rule.

## Knowledge check

1. What can a histogram show that a mean cannot?
2. What does right-skew describe?
3. Does a box-plot outlier have to be deleted?
4. Why should group sizes be reported when comparing distributions?
5. Why might mean and median tell different stories?
6. What should you check before treating a value as invalid?

**Answers:** 1. Shape, clusters, gaps and tails. 2. A longer tail towards higher values. 3. No; investigate it. 4. Small groups produce less stable summaries. 5. The mean is more affected by extreme values. 6. Its source, unit, plausibility and context.

## Further reading

- [pandas: Descriptive statistics](https://pandas.pydata.org/docs/user_guide/basics.html#descriptive-statistics)
- [Matplotlib: Histograms](https://matplotlib.org/stable/gallery/statistics/hist.html)
