---
lesson_id: MACHINE-LEARNING-EDA-CH04-L07
title: "Building a Reproducible EDA Report"
chapter_id: MACHINE-LEARNING-EDA-CH04
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 60
order: 7
tags: "eda,reporting,reproducibility,python,project,documentation"
---

# Building a Reproducible EDA Report

## Why this matters

An analysis is not finished when a chart appears on your screen. Another person should be able to understand the question, reproduce the calculations, inspect the charts and see what limitations remain.

A good EDA report is not a gallery of colourful plots. It is a short, evidence-led explanation that helps someone decide what to investigate or do next.

## Learning objectives

By the end of this lesson, you should be able to:

- Organise an EDA report around a clear question and dataset description.
- Generate summaries and charts from a reproducible Python script.
- Keep observations, interpretations and recommendations separate.
- Record filtering decisions, data limitations and package assumptions.
- Save charts with readable filenames and labels.
- Produce a concise report that another learner can rerun and review.

## Prerequisites

All previous lessons in this chapter, plus Chapter 3 — Python environment, notebooks, pandas and Matplotlib.

## The sections of an EDA report

A concise report can use the following structure:

1. **Question and purpose:** what decision or investigation is being supported?
2. **Dataset description:** source, time period, unit of observation, row count and relevant columns.
3. **Coverage and limitations:** who or what is represented, what is absent, and what is unknown.
4. **Numerical and categorical summaries:** describe important distributions and category counts.
5. **Relationships and group comparisons:** show only charts and tables that answer the stated questions.
6. **Findings:** list evidence-supported observations and cautious interpretations.
7. **Next steps:** identify what should be verified, collected, cleaned or tested in modelling.

![An EDA report turns a question, dataset checks and charts into findings and next steps.](./07-eda-report-structure.svg)

The report should be generated from documented inputs and a repeatable script, with the charts and notes saved as project outputs.

![A reproducible EDA pipeline records the source, code, analysis, outputs and report.](./07-reproducible-eda-pipeline.svg)

## Use a clearly labelled synthetic dataset

The code below generates fictional shop orders. The dataset is synthetic: no real shop, customer or transaction is being described. Its purpose is to provide repeatable data for a complete EDA workflow.

~~~python
from pathlib import Path

import numpy as np
import pandas as pd
import matplotlib.pyplot as plt


def create_sample_orders(seed: int = 42, rows: int = 240) -> pd.DataFrame:
    rng = np.random.default_rng(seed)

    regions = rng.choice(
        ["North", "South", "East", "West"],
        size=rows,
        p=[0.40, 0.30, 0.20, 0.10],
    )
    categories = rng.choice(
        ["Books", "Home", "Sports", "Electronics"],
        size=rows,
        p=[0.35, 0.30, 0.20, 0.15],
    )
    order_dates = pd.Timestamp("2026-01-01") + pd.to_timedelta(
        rng.integers(0, 180, size=rows),
        unit="D",
    )

    base_values = {
        "Books": 180,
        "Home": 420,
        "Sports": 320,
        "Electronics": 900,
    }
    order_value = np.array(
        [base_values[c] for c in categories],
        dtype=float,
    ) + rng.normal(0, 90, size=rows)
    order_value = np.clip(order_value, 30, None)

    distance_km = rng.gamma(shape=2.0, scale=3.0, size=rows)
    delivery_minutes = (
        18 + distance_km * 3.2 + rng.normal(0, 7, size=rows)
    )
    delivery_minutes = np.clip(delivery_minutes, 8, None)

    customer_age = rng.normal(36, 12, size=rows)
    customer_age = np.clip(customer_age, 18, 80)
    missing_age = rng.random(rows) < 0.08
    customer_age[missing_age] = np.nan

    return pd.DataFrame({
        "order_id": range(1, rows + 1),
        "order_date": order_dates,
        "region": regions,
        "category": categories,
        "order_value_rupees": order_value.round(2),
        "distance_km": distance_km.round(2),
        "delivery_minutes": delivery_minutes.round(1),
        "customer_age": customer_age.round(0),
    })


def main() -> None:
    output_dir = Path("reports/figures")
    output_dir.mkdir(parents=True, exist_ok=True)

    orders = create_sample_orders()

    # First inspection.
    print("Shape:", orders.shape)
    print("Date range:", orders["order_date"].min(), "to", orders["order_date"].max())
    print("Missing values:")
    print(orders.isna().sum())

    # Numerical summaries.
    print("\nNumerical summaries:")
    print(
        orders[
            ["order_value_rupees", "distance_km", "delivery_minutes"]
        ].describe().round(2)
    )

    # Category counts.
    print("\nOrders by region:")
    print(orders["region"].value_counts())

    # Relationship plot.
    fig, ax = plt.subplots()
    ax.scatter(
        orders["distance_km"],
        orders["delivery_minutes"],
        alpha=0.65,
    )
    ax.set_title("Synthetic delivery duration and distance")
    ax.set_xlabel("Distance (km)")
    ax.set_ylabel("Delivery duration (minutes)")
    ax.grid(True, alpha=0.25)
    fig.tight_layout()
    fig.savefig(output_dir / "distance-vs-delivery-duration.png", dpi=160)
    plt.close(fig)

    # Numerical distribution.
    fig, ax = plt.subplots()
    ax.hist(orders["order_value_rupees"], bins=15, edgecolor="black")
    ax.set_title("Synthetic order-value distribution")
    ax.set_xlabel("Order value (₹)")
    ax.set_ylabel("Number of orders")
    fig.tight_layout()
    fig.savefig(output_dir / "order-value-distribution.png", dpi=160)
    plt.close(fig)

    # Group comparison.
    region_summary = (
        orders.groupby("region")["delivery_minutes"]
        .agg(["count", "median", "mean"])
        .sort_values("median")
    )
    print("\nDelivery duration by region:")
    print(region_summary.round(2))


if __name__ == "__main__":
    main()
~~~

The seed ensures the same synthetic sample can be generated again in the same compatible setup. It does not make the data real or represent a real population.

## Read the findings carefully

After running the script, inspect the printed tables and saved charts.

A report should not say “the dataset proves that distance causes longer delivery times.” A more careful statement is:

“Within this synthetic sample, delivery duration tends to increase with distance. The chart also shows variation around the pattern. The data were generated for teaching and do not provide evidence about real delivery operations.”

This wording is accurate about what was observed and the limits of the source.

## Record reproducibility details

A reproducible project should preserve:

- the script or notebook used;
- the random seed if data or splits are random;
- the Python and package versions;
- the source or generation method for the data;
- the filters and exclusions applied;
- the report date and the data period covered;
- the output chart filenames.

A seed makes one random process repeatable, but it does not guarantee identical results across every package version, operating system or future change to the code. The full setup and data-generation method matter.

## A report template

Use this template when writing your own EDA report:

~~~text
# Exploratory Data Analysis Report

## Question and purpose
[State the question.]

## Dataset
[Source, period, row meaning, rows and columns.]

## Coverage and limitations
[Which groups and periods are present or missing?]

## Numerical distributions
[Important summaries and plots.]

## Categories and missingness
[Counts, proportions and missingness patterns.]

## Relationships and group comparisons
[Plots, summaries and cautious interpretation.]

## Findings
[Evidence-supported observations.]

## Limitations
[What cannot be concluded?]

## Recommended next checks
[What should be verified, collected or modelled next?]
~~~

The report should remain concise. Include a chart when it supports a question, not simply because it is available.

## Practical exercise

Run the script and create an EDA report for the synthetic shop-order data.

1. Record the generated row count and date range.
2. Summarise order value, distance and delivery duration.
3. Plot the order-value distribution.
4. Plot distance against delivery duration.
5. Compare median delivery duration by region and include group counts.
6. Calculate the missing percentage for customer age by region.
7. Write three observations, two limitations and two next steps.
8. Label the dataset as synthetic in the report and figure captions.

### Answer guidance

Your exact generated values should match when the same code, seed and compatible package setup are used. There is no single correct interpretation of every chart, but claims must refer to visible or calculated evidence. Do not present the synthetic dataset as real customer behaviour or use it to make a business decision.

## Common mistakes

- Writing a report without stating the analysis question.
- Showing charts without explaining their meaning.
- Omitting the dataset's source, time period or row definition.
- Reporting an overall result while ignoring coverage gaps or small groups.
- Describing an association as a cause.
- Treating a random seed as the only requirement for reproducibility.
- Failing to distinguish synthetic teaching data from real observations.

## Summary

A useful EDA report connects a question to a dataset, explains the coverage, presents summaries and charts, records observations and limitations, and identifies next steps. Reproducibility requires preserving code, data provenance, environment information and analysis decisions. A report should make it easy for another person to check both the evidence and the uncertainty.

## Key terminology

- **EDA report:** A structured account of exploratory data findings and limitations.
- **Reproducibility:** The ability to repeat an analysis under documented conditions.
- **Data provenance:** Information about where data came from and how they were created or collected.
- **Observation:** A finding directly supported by calculations or charts.
- **Limitation:** A factor that restricts what an analysis can establish.
- **Synthetic data:** Artificially generated data used for development, teaching or testing.
- **Output artifact:** A file produced by an analysis, such as a chart or report.

## Knowledge check

1. What should appear before the charts in an EDA report?
2. Why should synthetic data be labelled clearly?
3. Name four details that help another person reproduce an analysis.
4. What is the difference between an observation and an interpretation?
5. Why is a random seed not sufficient on its own for reproducibility?
6. What makes an EDA report useful to a decision-maker?

**Answers:** 1. The question, purpose and dataset description. 2. So it is not mistaken for evidence about real people or events. 3. Code, data source/generation method, environment versions, filters, seed and analysis decisions. 4. An observation is directly supported; an interpretation proposes an explanation. 5. Code, package versions and data sources can also change. 6. It connects evidence to the question and explains limitations and next steps.

## Further reading

- [pandas: User guide](https://pandas.pydata.org/docs/user_guide/index.html)
- [Matplotlib: Tutorials](https://matplotlib.org/stable/tutorials/index.html)
- [scikit-learn: Dataset loading utilities](https://scikit-learn.org/stable/datasets.html)
