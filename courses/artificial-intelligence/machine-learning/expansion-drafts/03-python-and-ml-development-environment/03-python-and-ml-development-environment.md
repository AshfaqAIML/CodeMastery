---
chapter_id: MACHINE-LEARNING-ENV-CH03
chapter_number: 3
title: "Python and the ML Development Environment"
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
order: 3
---

# Chapter 3 — Python and the ML Development Environment

## Chapter Overview

Machine learning is usually practised through a small group of Python tools. Python provides the language, NumPy handles numerical arrays, pandas works with labelled tables, Matplotlib draws charts, and scikit-learn provides a consistent interface for many machine-learning algorithms.

This chapter is not a second general Python course. It assumes that learners can recognise basic Python statements, lists, functions and imports, and shows how to organise a working machine-learning environment. If those Python basics are unfamiliar, complete the introductory Python pathway first.

You will create an isolated project environment, work responsibly with notebooks and scripts, understand the array shapes models expect, inspect tabular data, make useful exploratory plots, and run a first scikit-learn estimator.

## Why This Chapter Matters

A correct model can still fail because the wrong Python interpreter is selected, a package is installed into a different environment, array dimensions do not match, notebook cells run out of order, or the experiment cannot be repeated.

Reliable machine learning begins with a reliable workspace. The goal is not to memorise commands. It is to learn a workflow that keeps code, data, packages, plots and results understandable.

## Prerequisites

- Basic Python: variables, lists, functions, imports and running a script.
- Chapter 2 — Mathematics for Machine Learning, especially vectors, matrices, averages and functions.
- No previous experience with NumPy, pandas, Matplotlib or scikit-learn is assumed.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Create and activate a project-specific virtual environment.
- Install packages using the interpreter that will run the project.
- Explain when to use a notebook and when to use a Python script.
- Organise a small ML project using a clear folder structure.
- Read NumPy array shape and data type information and perform basic vectorised operations.
- Load a tabular dataset with pandas and inspect its rows, columns, data types and missing values.
- Create and label simple plots that help reveal patterns in data.
- Explain the scikit-learn estimator pattern: prepare X and y, split the data, fit, predict and evaluate.
- Re-run an experiment with a controlled split and record the environment and key settings.

## Chapter Concepts

1. Project environments, package installation and interpreter selection
2. Notebooks, scripts and a clean project structure
3. NumPy arrays, shapes, data types and vectorised calculations
4. pandas tables and first-pass dataset inspection
5. Matplotlib plots for numerical data
6. The scikit-learn estimator workflow and a first baseline comparison

## Lessons

1. [Setting Up a Python Environment for ML](./lessons/01-setting-up-a-python-environment-for-ml.md) — **review manuscript**
2. [Notebooks, Scripts and Project Structure](./lessons/02-notebooks-scripts-and-project-structure.md) — **review manuscript**
3. [NumPy Arrays for Machine Learning](./lessons/03-numpy-arrays-for-machine-learning.md) — **review manuscript**
4. [Inspecting Tabular Data with pandas](./lessons/04-inspecting-tabular-data-with-pandas.md) — **review manuscript**
5. [Visualising Data with Matplotlib](./lessons/05-visualising-data-with-matplotlib.md) — **review manuscript**
6. [Your First scikit-learn Workflow](./lessons/06-first-scikit-learn-workflow.md) — **review manuscript**

## Practical Activities

1. Create a virtual environment, install the course packages and verify the interpreter path.
2. Create a notebook for exploration and a Python script for a repeatable run.
3. Construct a small feature matrix and print its shape, dimensions and data type.
4. Load a CSV file, inspect its structure and select the features and target without silently mixing them.
5. Draw a histogram and a scatter plot with meaningful titles, labels and units.
6. Compare a simple baseline with a first regression estimator using a held-out test partition.

## Chapter Assessment

Suggested assessment: 40 points.

- 8 points: environment setup and package verification
- 6 points: notebook/script workflow and project organisation
- 8 points: NumPy array shape and vectorised calculations
- 6 points: pandas dataset inspection
- 4 points: plot selection and interpretation
- 8 points: scikit-learn workflow and honest test evaluation

Learners should submit a reproducible project folder containing source code, a concise README, dependency information and a short result note. The exercise should be runnable from a fresh environment.

## Key Takeaways

- A virtual environment isolates a project's packages from unrelated Python projects.
- The Python interpreter, package installer and notebook kernel must refer to the same environment.
- Notebooks are useful for exploration; scripts are useful for repeatable execution.
- NumPy arrays carry shape and data-type information that must match the intended calculation.
- pandas gives labels and table operations to structured data; the first step is inspection, not immediate modelling.
- Plots should answer a question and make units and axes clear.
- scikit-learn estimators use a consistent fit/predict pattern, but evaluation must remain separate from fitting.
- Reproducibility requires more than one random seed: code, data, package versions and decisions also matter.

## Further Reading

- Python Packaging User Guide, [Install packages in a virtual environment](https://packaging.python.org/en/latest/guides/installing-using-pip-and-virtual-environments/)
- Python documentation, [venv — Creation of virtual environments](https://docs.python.org/3/library/venv.html)
- NumPy, [The absolute basics for beginners](https://numpy.org/doc/stable/user/absolute_beginners.html)
- pandas, [Getting started](https://pandas.pydata.org/docs/getting_started/)
- Matplotlib, [Quick start guide](https://matplotlib.org/stable/users/explain/quick_start.html)
- scikit-learn, [Getting started](https://scikit-learn.org/stable/getting_started.html)

## Integration Note

This chapter is staged under `expansion-drafts/` because the original course chapter numbering has not yet been migrated to the proposed 20-chapter sequence. Its planned canonical position is Chapter 3, after Mathematics for Machine Learning. Existing source chapters and lesson IDs are not changed by this staged draft. This content is not yet registered in the website and is not published.
