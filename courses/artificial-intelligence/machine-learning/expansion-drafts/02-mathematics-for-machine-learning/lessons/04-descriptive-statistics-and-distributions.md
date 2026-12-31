---
lesson_id: MACHINE-LEARNING-MATH-CH02-L04
title: "Descriptive Statistics and Distributions"
chapter_id: MACHINE-LEARNING-MATH-CH02
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 45
order: 4
tags: "statistics,mean,median,variance,standard-deviation,distribution"
---

# Descriptive Statistics and Distributions

## Why this matters

Imagine two classrooms with the same average test score. In one class, nearly everyone scores close to the average. In the other, some learners score very high and others very low. The average alone makes the classes look similar, even though their results are quite different.

Statistics gives us tools to summarise data. A good summary describes both the centre of the data and how spread out the values are.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain why data summaries are useful and why one number is not enough.
- Calculate mean, median, range and a simple set of quartiles.
- Calculate population variance and standard deviation for a small dataset.
- Distinguish population and sample variance at an introductory level.
- Describe a distribution using its centre, spread, shape and unusual values.
- Explain why statistics must be interpreted in the context of the data.

## Prerequisites

Lessons 1–3. You should be comfortable with averages, fractions and arithmetic.

## What does descriptive statistics do?

**Descriptive statistics** summarises the values we have observed. It does not automatically explain why the values occurred or predict what will happen next.

A useful first description asks:

- Where are the values centred?
- How spread out are they?
- Are they roughly balanced or strongly skewed?
- Are there gaps or unusual values?
- What does each row actually represent?

Always understand the unit of analysis before calculating statistics. If one row represents a customer, the mean is across customers. If one row represents a transaction, the mean is across transactions. Those are different questions.

## Mean: the arithmetic average

The mean is calculated by adding all values and dividing by their count.

For 2, 4, 4 and 6:

[
ar{x}=rac{2+4+4+6}{4}=rac{16}{4}=4
]

The mean uses every value, so an unusually large or small value can move it.

## Median: the middle value

First sort the values from smallest to largest.

For 2, 4, 4, 6, the middle two values are 4 and 4. The median is their average: 4.

For 1, 3, 8, the middle value is 3, so the median is 3.

The median is less affected by a single extreme value than the mean. This can make it useful for income, house prices and other data with a long tail.

## Range and quartiles

The **range** is the maximum minus the minimum.

For 2, 4, 4, 6:

[
	ext{range}=6-2=4
]

Quartiles divide ordered data into four sections. The first quartile (Q1) is around the 25th percentile, the median is Q2, and the third quartile (Q3) is around the 75th percentile. Different textbooks and software can use slightly different interpolation rules, especially for small datasets. Always report the method used when exact quartiles matter.

The **interquartile range** is:

[
IQR=Q3-Q1
]

It describes the spread of the middle half of the observations and is less influenced by extreme values than the full range.

## Variance and standard deviation

The mean describes the centre. Variance and standard deviation describe spread around the mean.

For a population containing all values of interest, population variance is:

[
sigma^2=rac{sum_{i=1}^{N}(x_i-mu)^2}{N}
]

Here, (mu) is the population mean and N is the number of values.

Use the data 2, 4, 4 and 6. The mean is 4.

| Value | Value minus mean | Squared difference |
|---:|---:|---:|
| 2 | -2 | 4 |
| 4 | 0 | 0 |
| 4 | 0 | 0 |
| 6 | 2 | 4 |
| **Total** | | **8** |

The population variance is:

[
sigma^2=rac{8}{4}=2
]

The population standard deviation is the square root of variance:

[
sigma=sqrt{2}approx1.41
]

Standard deviation is expressed in the same units as the original values. Variance uses squared units.

If the four values are a sample used to estimate a larger population, the common sample variance formula divides the squared differences by n − 1 rather than n. Here:

[
s^2=rac{8}{4-1}=rac{8}{3}approx2.67
]

This correction is called Bessel's correction. For this introductory chapter, the important point is to know whether you are describing a complete population or estimating variability from a sample.

![Statistics describe the centre, spread and unusual values of a distribution.](./04-distribution-centre-and-spread.svg)

## What is a distribution?

A **distribution** describes how values are spread across possible values or intervals.

A histogram groups numerical values into bins and shows how many observations fall in each bin. It helps reveal whether the data are:

- concentrated around one region;
- spread widely;
- roughly symmetric;
- skewed towards high or low values;
- grouped into more than one cluster;
- affected by unusually distant observations.

Two datasets can have the same mean and different distributions. This is why visual inspection and multiple statistics are useful.

## Outliers and context

An **outlier** is a value that is unusually far from much of the data. It may be a genuine rare case, a measurement error, a data-entry mistake or evidence that two groups have been mixed together.

Do not automatically delete an outlier. Check the source and the meaning of the record. A very expensive house may be real; a house recorded with 900 bedrooms may be a data-entry error. The correct response depends on evidence and the purpose of the analysis.

## Statistics in machine learning

Statistics helps us understand:

- typical feature values;
- differences in feature scale;
- rare or unusual records;
- class balance;
- target distribution;
- possible data quality problems.

For example, if most house areas lie between 40 and 180 square metres but one record says 18,000 square metres, investigate it before fitting a model. It could be a different unit, such as square feet, or a misplaced decimal.

Statistics does not replace model evaluation. A dataset summary cannot tell you by itself whether a trained model predicts well on new records.

## Practical exercise

A small dataset records the number of books borrowed by six library members in one month:

[
1, 2, 2, 3, 4, 12
]

1. Calculate the mean.
2. Calculate the median.
3. Calculate the range.
4. Which measure of centre better describes a typical member here, and why?
5. Describe the likely shape of the distribution.
6. Give two possible explanations for the value 12 and explain why it should be checked before it is removed.

### Answer guidance

1. Mean = 24 / 6 = 4.
2. Median = (2 + 3) / 2 = 2.5.
3. Range = 12 − 1 = 11.
4. The median is likely more representative of a typical member because the value 12 pulls the mean upward.
5. The distribution is concentrated at low values with one high value; it is right-skewed in this small example.
6. The member may genuinely borrow many books, or there may be a recording error. Check the source rather than deleting the value based only on its size.

## Common mistakes

- Assuming the mean always describes a typical observation.
- Forgetting to sort data before finding the median.
- Confusing variance with standard deviation.
- Mixing population variance and sample variance without stating which formula is used.
- Treating every unusual value as an error.
- Comparing averages from groups with very different sizes or data definitions without checking the context.
- Assuming a histogram reveals the cause of a pattern.

## Summary

The mean and median describe the centre of data in different ways. Range, quartiles, variance and standard deviation describe spread. A distribution shows the overall pattern of values, including skew and possible unusual observations.

Statistics can reveal data quality issues and guide modelling choices, but summaries must be interpreted in context and do not replace evaluation on unseen data.

## Key terminology

- **Descriptive statistics:** Methods for summarising observed data.
- **Mean:** Sum of values divided by their count.
- **Median:** Middle value of ordered data, or the average of the two middle values.
- **Range:** Maximum minus minimum.
- **Quartile:** A cut point dividing ordered data into four parts.
- **IQR:** Third quartile minus first quartile.
- **Variance:** Average squared distance from the mean, using a stated population or sample formula.
- **Standard deviation:** Square root of variance.
- **Distribution:** The pattern of how values occur across a range.
- **Outlier:** An observation unusually distant from much of the data.

## Knowledge check

1. Find the mean and median of 2, 3, 3, 4, 8.
2. What does a high standard deviation suggest?
3. Why is sample variance commonly divided by n − 1?
4. Why can the median be more useful than the mean for skewed data?
5. Should an outlier always be removed? Explain.
6. What can a histogram reveal that the mean cannot?

**Answers:** 1. Mean 4; median 3. 2. Values are more spread out around their mean. 3. It corrects the tendency of the sample mean to underestimate population variability. 4. It is less affected by extreme values. 5. No; investigate whether it is genuine, erroneous or from another population. 6. Shape, clusters, skew and gaps.

## Further reading

- OpenStax, [Introductory Statistics 2e — Descriptive Statistics](https://openstax.org/books/introductory-statistics-2e/pages/2-introduction)
