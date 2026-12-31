---
lesson_id: MACHINE-LEARNING-ENV-CH03-L05
title: "Visualising Data with Matplotlib"
chapter_id: MACHINE-LEARNING-ENV-CH03
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 40
order: 5
tags: "matplotlib,visualization,histogram,scatter-plot,box-plot,eda"
---

# Visualising Data with Matplotlib

## Why this matters

A table can contain thousands of numbers. A well-chosen chart can make a pattern easier to notice: perhaps most values are small, two features move together, or a few observations are far from the rest.

Matplotlib is a Python library for creating graphs. In machine learning, plots help us ask questions about a dataset before choosing or evaluating a model.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a figure and axes represent in Matplotlib.
- Create a labelled line plot, histogram and scatter plot.
- Choose a chart that matches the question being asked.
- Interpret a basic distribution and relationship plot.
- Save a chart to a file.
- Identify plotting choices that can mislead a reader.

## Prerequisites

Lessons 3 and 4 — NumPy arrays and pandas table inspection.

## Figure and axes

A **figure** is the overall drawing area. An **axes** is the area inside the figure where the data are plotted.

A common starting pattern is:

~~~python
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.plot([1, 2, 3], [2, 4, 3])
plt.show()
~~~

The axes object `ax` provides methods to set titles, labels, limits and plot types. This object-oriented style makes it easier to create and manage several charts.

![A Matplotlib figure contains an axes area where values are plotted.](./05-figure-and-axes.svg)

## Line plot: values across an order

A line plot connects observations in a meaningful order. It is useful for time or another continuous sequence where adjacent values should be connected.

~~~python
import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5]
sales = [12, 15, 14, 19, 23]

fig, ax = plt.subplots()
ax.plot(days, sales, marker="o")
ax.set_title("Daily sales")
ax.set_xlabel("Day")
ax.set_ylabel("Sales (items)")
ax.grid(True, alpha=0.3)
plt.show()
~~~

Do not use a line plot to connect unrelated categories unless the ordering has meaning.

## Histogram: shape of a distribution

A histogram groups numerical values into intervals called bins. The height of each bar shows how many values fall into that interval.

~~~python
import matplotlib.pyplot as plt

delivery_times = [18, 21, 22, 24, 25, 27, 28, 31, 34, 42, 48, 65]

fig, ax = plt.subplots()
ax.hist(delivery_times, bins=6, edgecolor="black")
ax.set_title("Distribution of delivery times")
ax.set_xlabel("Delivery time (minutes)")
ax.set_ylabel("Number of deliveries")
plt.show()
~~~

Changing the number of bins changes the appearance of the histogram. A very small number may hide detail; too many may make random variation look like a pattern. Choose bins that make the distribution understandable and state the units.

![A histogram groups numerical observations into intervals to show the distribution.](./05-histogram-bins.svg)

## Scatter plot: relationship between two numerical features

A scatter plot places one feature on the horizontal axis and another on the vertical axis. Each point is one observation.

~~~python
import matplotlib.pyplot as plt

study_hours = [1, 2, 2, 3, 4, 4, 5, 6]
quiz_score = [42, 48, 55, 57, 66, 71, 74, 84]

fig, ax = plt.subplots()
ax.scatter(study_hours, quiz_score)
ax.set_title("Practice time and quiz score")
ax.set_xlabel("Practice hours")
ax.set_ylabel("Quiz score (points)")
ax.grid(True, alpha=0.3)
plt.show()
~~~

The points show a positive association in this small example. They do not prove that practice alone caused the scores to rise. Other variables may be involved.

![A scatter plot places one observation at the intersection of its two feature values.](./05-scatter-plot-relationship.svg)

## Box plot: compare spread and unusual values

A box plot gives a compact view of the median, quartiles and values beyond the whiskers under the plotting convention.

~~~python
import matplotlib.pyplot as plt

north = [18, 20, 22, 23, 24, 25, 28, 39]
south = [14, 16, 18, 19, 20, 21, 22, 24]

fig, ax = plt.subplots()
ax.boxplot([north, south], tick_labels=["North", "South"])
ax.set_title("Delivery time by region")
ax.set_ylabel("Delivery time (minutes)")
plt.show()
~~~

Some older Matplotlib releases use the keyword `labels` where current releases use `tick_labels`. Check the documentation for the version installed in your environment if this line raises a keyword error. The statistical interpretation is unchanged.

A point displayed beyond a whisker is not automatically a bad record. Investigate it before deciding what to do.

## A complete small plotting script

This example creates a synthetic dataset and saves two plots:

~~~python
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(42)
study_hours = rng.uniform(0, 8, size=80)
score = 35 + 6 * study_hours + rng.normal(0, 8, size=80)
score = np.clip(score, 0, 100)

fig, ax = plt.subplots()
ax.scatter(study_hours, score, alpha=0.75)
ax.set_title("Synthetic practice data")
ax.set_xlabel("Study hours")
ax.set_ylabel("Score (points)")
ax.grid(True, alpha=0.25)
fig.tight_layout()
fig.savefig("study-score-scatter.png", dpi=160)

fig, ax = plt.subplots()
ax.hist(score, bins=10, edgecolor="black")
ax.set_title("Synthetic score distribution")
ax.set_xlabel("Score (points)")
ax.set_ylabel("Number of observations")
fig.tight_layout()
fig.savefig("score-histogram.png", dpi=160)

plt.show()
~~~

The random generator uses a fixed seed so the same synthetic values are generated again in the same compatible environment. The plotted data are artificial; they are for practising the plotting workflow, not evidence about real learners.

## Make charts honest and readable

Before sharing a chart, check:

- Does the chart type match the question?
- Are the axes labelled with both variable names and units?
- Does the scale hide important values or exaggerate a small difference?
- Are categories and colours explained?
- Is the title informative?
- Is the chart based on the correct subset of data?
- Are synthetic or sampled data clearly identified?

A chart can be technically correct and still encourage the wrong conclusion if its scale or labels are unclear.

## Practical exercise

Create a DataFrame with these columns: `month`, `orders`, `average_basket_value`.

1. Draw a line plot of orders by month.
2. Draw a histogram of average basket value.
3. Draw a scatter plot of orders against average basket value.
4. Label all axes with units.
5. Save the scatter plot as `reports/figures/orders-vs-basket-value.png`.
6. Write two observations and one limitation. Do not claim cause and effect from the plots alone.

### Answer guidance

A correct answer uses a line plot for the ordered months, a histogram for the distribution of basket values, and a scatter plot for the relationship between two numerical variables. The saved file should be created only after ensuring the destination folder exists. Interpret patterns cautiously and distinguish observations from explanations.

## Common mistakes

- Drawing a line through unrelated observations.
- Forgetting axis labels or measurement units.
- Using a histogram for category names instead of numerical data.
- Treating a scatter association as proof of causation.
- Changing bin counts until a desired pattern appears.
- Removing unusual points without checking their meaning.
- Saving figures to a path that does not exist.

## Summary

Matplotlib creates figures and axes for charts. Line plots show ordered values, histograms show numerical distributions, scatter plots show relationships between two numerical features, and box plots summarise spread. Choose the plot based on the question, label it clearly, and avoid claiming more than the chart supports.

## Key terminology

- **Matplotlib:** A Python plotting library.
- **Figure:** The overall drawing area containing plots.
- **Axes:** The plotting area with data coordinates.
- **Histogram:** A chart that groups numerical values into bins.
- **Scatter plot:** A chart where each point represents a pair of numerical values.
- **Box plot:** A chart summarising median, quartiles and spread.
- **Bin:** An interval used to group values in a histogram.
- **Association:** A pattern in which two variables vary together; it does not by itself establish causation.

## Knowledge check

1. What is the difference between a figure and an axes?
2. Which plot would you use to inspect the distribution of house prices?
3. Which plot would you use to inspect the relationship between area and price?
4. Why should a line plot not connect unrelated records?
5. Why is a labelled axis important?
6. Does a positive scatter pattern prove that one feature causes another?

**Answers:** 1. Figure is the overall canvas; axes is the plotting area. 2. Histogram. 3. Scatter plot. 4. The connecting line suggests an order or continuity that may not exist. 5. It identifies what is measured and the units. 6. No, association alone does not establish cause.

## Further reading

- [Matplotlib Quick Start](https://matplotlib.org/stable/users/explain/quick_start.html)
- [Matplotlib Tutorials](https://matplotlib.org/stable/tutorials/index.html)
