---
lesson_id: MACHINE-LEARNING-EXP18-L02
title: "Designing a Maintainable ML Project"
chapter_id: MACHINE-LEARNING-EXP18
course_id: MACHINE-LEARNING
status: review
difficulty: intermediate
estimated_minutes: 65
order: 2
tags: "project-structure,software-architecture,python-packaging,separation-of-concerns"
---

# Designing a Maintainable ML Project

## Why this matters

A successful notebook can still be a difficult project to maintain. Data loading, feature preparation, model training, evaluation and plotting may all live in one long sequence of cells. A small change can break an unrelated step, and another person may not know which code produced a saved model.

A maintainable project separates responsibilities into understandable modules. The purpose is not to create the largest folder structure or introduce a framework for every task. It is to make each part easy to locate, test and replace.

This lesson focuses on the local project architecture around model development. It does not teach workflow orchestration, cloud deployment or production monitoring; those topics belong to the MLOps course.

## Learning objectives

- Explain separation of concerns in an ML codebase.
- Design a small source, test, configuration and artifact structure.
- Distinguish reusable project code from exploratory notebooks.
- Define clear inputs and outputs for project modules.
- Avoid circular imports and hidden side effects.
- Select an appropriately small architecture for a project.

## Prerequisites

You should know Python modules, functions, imports, virtual environments and the basics of training a scikit-learn model.

## A useful project shape

A small tabular ML project might use this structure:

```text
delivery-risk/
├── README.md
├── pyproject.toml
├── configs/
│   └── baseline.json
├── data/
│   ├── raw/              # local, immutable source snapshots
│   └── processed/        # generated; normally not committed
├── models/               # generated model bundles
├── reports/
│   └── evaluation/       # generated reports
├── notebooks/
│   └── exploration.ipynb # exploratory work, not the core library
├── src/
│   └── delivery_risk/
│       ├── __init__.py
│       ├── contracts.py
│       ├── data.py
│       ├── features.py
│       ├── training.py
│       ├── evaluation.py
│       └── inference.py
└── tests/
    ├── test_contracts.py
    ├── test_features.py
    └── test_inference.py
```

This is a starting point, not a mandatory template. A small experiment may need only a few files. Add modules when a responsibility becomes distinct, not because a diagram contains a box.

![A maintainable ML project separates source modules, generated artifacts, tests, configuration and exploration.](./02-project-layout.svg)

## Separate responsibilities

A practical division is:

| Module | Responsibility | Example interface |
|---|---|---|
| `contracts.py` | Define input and output expectations | `validate_records(data)` |
| `data.py` | Read approved sources | `load_dataset(path)` |
| `features.py` | Build model-ready features | `build_features(records)` |
| `training.py` | Fit and save a candidate model | `train(config)` |
| `evaluation.py` | Calculate agreed metrics | `evaluate(model, data)` |
| `inference.py` | Load a bundle and score records | `predict_records(bundle, records)` |

One module should not need to know every detail of the others. For example, evaluation code should receive a fitted model and an evaluation dataset rather than reaching into a notebook's global variables.

## Move from cell state to explicit functions

A notebook often works because earlier cells have created variables in memory. A function-based project makes dependencies explicit.

The following tiny example shows the pattern. A function receives its input, performs one task and returns a result. It does not silently read a global variable or write a report as a side effect.

```python
from collections.abc import Sequence

def calculate_quality_summary(
    actual: Sequence[int],
    predicted: Sequence[int],
) -> dict[str, float]:
    if len(actual) != len(predicted):
        raise ValueError("Actual and predicted arrays must match.")
    if len(actual) == 0:
        raise ValueError("At least one prediction is required.")

    correct = sum(a == p for a, p in zip(actual, predicted))
    accuracy = correct / len(actual)
    error_rate = 1.0 - accuracy

    return {
        "accuracy": accuracy,
        "error_rate": error_rate,
    }

summary = calculate_quality_summary(
    actual=[1, 0, 1, 1, 0],
    predicted=[1, 0, 0, 1, 0],
)
print(summary)
```

The example deliberately avoids model-specific metrics so that the module boundary is clear. A real project can call scikit-learn metrics from the evaluation module.

## Keep notebooks useful—but not authoritative

Notebooks are excellent for visual exploration, plots, trying hypotheses and explaining decisions. They are less suitable as the only place where the official training or evaluation procedure lives.

A useful rule is:
- Explore in a notebook.
- Promote stable transformations and model logic into source modules.
- Keep the notebook calling those modules rather than copying their implementation.
- Record the dataset snapshot and configuration used for important results.
- Make the project runnable without relying on notebook execution order.

This reduces the risk of two versions of the same feature logic drifting apart.

![Exploratory notebooks discover ideas, while reusable source modules become the shared implementation.](./02-notebook-to-package.svg)

## Manage dependencies and imports

Use a project-level environment and record the libraries needed to run the project. Do not install packages from inside a training function. Keep imports near the top of each module and avoid circular dependencies.

Prefer a clear dependency direction:

```text
CLI / notebook entry point
          |
          v
training or evaluation workflow
          |
          v
contracts, data, features and metrics
          |
          v
Python and third-party libraries
```

The lower-level modules should not import the command-line entry point. This keeps the project reusable from tests, notebooks and scripts.

## Make side effects visible

Reading a file, writing a model or printing a report is a side effect. It is often necessary, but should occur at a clear boundary. A transformation function should usually accept data and return transformed data. The entry point can decide which file to read and where to save the result.

This makes a function easier to test and avoids unexpected work when a module is imported.

## Common mistakes

- Putting the entire project into one notebook or one enormous script.
- Splitting a tiny project into dozens of unnecessary files.
- Copying feature logic from a notebook into production code instead of reusing it.
- Allowing imports to trigger training or file writes.
- Passing information through hidden global variables.
- Creating circular imports between training, evaluation and inference modules.

## Practical exercise

Take a previous notebook and identify the responsibilities it contains. Sketch a project tree with no more than eight source modules. For each module, write one sentence describing its responsibility and one example function signature. Circle the code that should remain exploratory and underline the code that should become reusable.

## Knowledge check

1. What does separation of concerns mean?
2. Why should module imports avoid triggering model training?
3. What role can a notebook continue to play after reusable code is extracted?
4. Why should project architecture remain proportionate to project size?
5. What is the benefit of explicit function inputs and outputs?

## Summary

A maintainable ML project has clear boundaries between data access, feature construction, training, evaluation and inference. Notebooks remain useful for exploration, while reusable logic lives in source modules with explicit inputs and outputs. A small, understandable architecture is more valuable than an elaborate framework the team cannot maintain.

## Further reading

- Python Packaging User Guide — structuring and packaging Python projects.
- Python documentation, “Modules” — imports and module organisation.
- Cookiecutter Data Science — one example of a conventional data-science project layout.
