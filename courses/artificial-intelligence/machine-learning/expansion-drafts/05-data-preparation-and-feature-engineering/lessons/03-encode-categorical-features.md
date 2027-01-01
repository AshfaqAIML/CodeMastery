---
lesson_id: MACHINE-LEARNING-EXP05-L03
title: "Encode Categorical Features"
chapter_id: MACHINE-LEARNING-EXP05
course_id: MACHINE-LEARNING
status: review
difficulty: beginner-to-intermediate
estimated_minutes: 40
order: 3
tags: "categorical-data,one-hot-encoding,ordinal-encoding,unknown-categories"
---

# Encode Categorical Features

## Why this matters

A computer can store the word “North”, but many machine-learning algorithms expect numerical inputs. A tempting shortcut is to replace North with 1, South with 2 and West with 3. That shortcut silently tells the model that West is greater than South and South is greater than North.

Unless the categories truly have an order, the numbers have invented a relationship. Encoding is not just converting text into digits; it is choosing what relationships the representation tells the model.

## Learning objectives

By the end of this lesson, you should be able to:

- Distinguish nominal and ordinal categories.
- Explain how one-hot encoding represents nominal categories.
- Use ordinal encoding only when an order is meaningful and documented.
- Handle missing and previously unseen categories safely.
- Explain why high-cardinality fields need special treatment.
- Recognise the leakage risks of target encoding.

## Two kinds of categorical feature

A **nominal feature** contains categories without a natural order.

Examples: delivery region, payment type, product colour and browser name.

An **ordinal feature** contains categories with a meaningful order.

Examples: satisfaction rating (low, medium, high), education band (where the ordering is explicitly defined) and severity level (minor, moderate, severe).

The difference matters because an encoding method can introduce order or distance that was never present in the original field.

![Nominal categories use separate indicators; ordinal categories use a documented ordered scale.](./03-nominal-vs-ordinal.svg)

## One-hot encoding for nominal categories

**One-hot encoding** creates a separate binary column for each category.

Suppose a region field has three values:

| Original region | region_North | region_South | region_West |
|---|---:|---:|---:|
| North | 1 | 0 | 0 |
| South | 0 | 1 | 0 |
| West | 0 | 0 | 1 |

No region is assigned a higher score. Each column simply records whether its category is present.

~~~python
import pandas as pd
from sklearn.preprocessing import OneHotEncoder

regions = pd.DataFrame({
    "region": ["North", "South", "West", "North"]
})

encoder = OneHotEncoder(
    handle_unknown="ignore",
    sparse_output=False
)

encoded = encoder.fit_transform(regions[["region"]])

print("Columns:", encoder.get_feature_names_out(["region"]))
print(encoded)
~~~

The encoder learns the categories from the data supplied to `fit`. In a real supervised workflow, that fitting must happen on training data only. The Chapter 8 pipeline lesson shows how to keep this step within model fitting and cross-validation.

## Ordinal encoding for genuinely ordered categories

Suppose a service rating is recorded as Low, Medium or High. If the meaning is documented, an explicit mapping can represent the order:

~~~python
import pandas as pd

ratings = pd.Series(["Low", "High", "Medium", "Low"])

rating_order = {
    "Low": 0,
    "Medium": 1,
    "High": 2
}

encoded = ratings.map(rating_order)

print(encoded.tolist())
~~~

The numbers 0, 1 and 2 now carry a deliberate order. However, they also suggest equal numerical spacing between levels. That spacing may not be meaningful. A model that treats the values as numeric may assume the difference from Low to Medium is the same as the difference from Medium to High.

For some models, one-hot encoding an ordinal feature is also reasonable. The choice depends on whether using the order helps and whether the model can represent it appropriately.

Never infer category order from alphabetical sorting or from the arbitrary order in which values appear in a file.

## Missing categories and unknown categories

A missing category is different from a category that was not observed during training.

- **Missing category:** the original record has no region value.
- **Unknown category:** a future record contains a valid value such as East, but East did not appear in the training examples.

Possible approaches:

| Situation | Possible approach | Important caution |
|---|---|---|
| Missing value has a distinct meaning | Fill with a documented category such as Unknown | Do not pretend Unknown is a real region |
| Missing value can be recovered | Correct it from a trusted source | Keep a record of the correction |
| New valid category appears | Use an encoder configured for unknown categories or a defined fallback | The model has not learned the new category's effect |
| Category is a spelling variant | Standardise using a documented mapping | Avoid merging genuinely different categories |

With scikit-learn, `OneHotEncoder(handle_unknown="ignore")` allows transformation to continue when a category was not seen during fitting. It prevents a runtime error; it does not teach the model what the new category means.

~~~python
import pandas as pd
from sklearn.preprocessing import OneHotEncoder

train = pd.DataFrame({"region": ["North", "South", "West", "North"]})
future = pd.DataFrame({"region": ["East", "North"]})

encoder = OneHotEncoder(
    handle_unknown="ignore",
    sparse_output=False
)

train_matrix = encoder.fit_transform(train[["region"]])
future_matrix = encoder.transform(future[["region"]])

print("Learned categories:", encoder.categories_[0].tolist())
print("Future representation:")
print(future_matrix)
~~~

The row for East is represented without an active learned region column. In production, monitor how often unknown categories appear. A rapidly growing unknown-category rate may indicate that the system or the population has changed.

## High-cardinality categories

A feature is **high-cardinality** when it contains many distinct values. Examples include postal codes, product IDs, customer IDs and thousands of merchant names.

One-hot encoding a column with 50,000 distinct values can create a very wide, sparse feature matrix. Some identifiers may not generalise at all: a customer ID can allow the model to memorise the training customers rather than learn behaviour that applies to new customers.

Possible strategies include:

- Remove identifiers that only label a record.
- Group categories into meaningful broader groups when domain rules support it.
- Use frequency or count features calculated from training data, with careful availability checks.
- Use specialised categorical methods when appropriate.
- Consider target encoding only with a leakage-safe training procedure.

Do not group rare categories just because they make a chart look complicated. Define a rule that can also be applied to future data.

## Target encoding is not an ordinary lookup

**Target encoding** replaces a category with a statistic calculated from the target, such as the average delay rate for that region. This can be useful with high-cardinality features, but it is especially vulnerable to leakage.

If a row's target contributes to the encoded value used for that same row, the feature contains information about the answer it is supposed to predict. Small categories are especially dangerous because one or two target outcomes can dominate the estimate.

Safe target encoding normally requires out-of-fold or cross-fitted values for training rows, smoothing for small groups, and a mapping learned from training data for validation, test and future rows. Do not implement target encoding by grouping the entire dataset by category and target before splitting.

## Exercise — select an encoding

Choose a representation and defend it for each feature:

| Feature | Values | Your decision |
|---|---|---|
| Payment method | Cash, Card, UPI | ? |
| Satisfaction | Low, Medium, High | ? |
| Product SKU | 18,000 different identifiers | ? |
| Delivery region | North, South, West, East | ? |
| Vehicle type | Bicycle, Scooter, Van | ? |

**Answer guidance:** Payment method and region are nominal; one-hot encoding is a reasonable baseline. Satisfaction is ordinal if the order is meaningful, though the assumed spacing should be considered. Product SKU is high-cardinality and may be an identifier rather than a generalisable feature. Vehicle type is nominal unless the project has a defensible domain-specific ordering, which is uncommon.

![One-hot encoding converts each nominal category into its own binary indicator column.](./03-one-hot-encoding.svg)

## Knowledge check

1. Why is encoding North=1, South=2 and West=3 usually a poor nominal encoding?
2. When is ordinal encoding defensible?
3. What does `handle_unknown="ignore"` do, and what does it not do?
4. Why can one-hot encoding an identifier create problems?
5. Why is target encoding more leakage-sensitive than one-hot encoding?

## Summary

Categorical encoding expresses assumptions. Use separate indicators for categories with no natural order. Use ordinal codes only when the order is real and documented. Plan for missing and unseen values, and be cautious with high-cardinality fields and any transformation that uses the target.

## Glossary

- **Nominal feature:** a categorical feature without a natural order.
- **Ordinal feature:** a categorical feature with a meaningful order.
- **One-hot encoding:** representing categories with separate binary columns.
- **Cardinality:** the number of distinct categories in a feature.
- **Target encoding:** replacing a category with a target-derived statistic.
- **Unknown category:** a valid category that was not observed during fitting.

## Further reading

- scikit-learn — preprocessing categorical features: https://scikit-learn.org/stable/modules/preprocessing.html#encoding-categorical-features
- scikit-learn — OneHotEncoder: https://scikit-learn.org/stable/modules/generated/sklearn.preprocessing.OneHotEncoder.html
