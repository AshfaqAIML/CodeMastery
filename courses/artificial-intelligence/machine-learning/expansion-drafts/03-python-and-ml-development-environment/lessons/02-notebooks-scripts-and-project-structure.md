---
lesson_id: MACHINE-LEARNING-ENV-CH03-L02
title: "Notebooks, Scripts and Project Structure"
chapter_id: MACHINE-LEARNING-ENV-CH03
course_id: MACHINE-LEARNING
status: review
difficulty: beginner
estimated_minutes: 40
order: 2
tags: "jupyter,notebooks,python-scripts,project-structure,reproducibility"
---

# Notebooks, Scripts and Project Structure

## Why this matters

A notebook is like a laboratory notebook: you can try an idea, see the result immediately and write observations next to it. A Python script is more like a repeatable recipe: run it from start to finish and it performs the same sequence of steps.

Both are useful in machine learning, but they serve different purposes. A project becomes difficult to maintain when every experiment, data file and final result is mixed into one large notebook.

## Learning objectives

By the end of this lesson, you should be able to:

- Explain what a Jupyter notebook is and when it is useful.
- Explain what a Python script is and when it is preferable.
- Recognise why notebook execution order can create hidden state.
- Organise a small ML project into clear folders.
- Separate source code, raw data, processed data and generated outputs.
- Create a notebook that can be restarted and run from beginning to end.

## Prerequisites

Lesson 1 — Setting Up a Python Environment for ML.

## What is a notebook?

A Jupyter notebook is a document containing cells. A cell may contain code, explanatory text or a displayed result. You can run one cell at a time and inspect the output immediately.

Notebooks are useful when you are:

- exploring a dataset;
- drawing charts;
- comparing a few ideas;
- explaining a calculation;
- documenting an investigation for another learner.

A notebook can contain code and output from different moments. That flexibility has a risk: cells can be run in an order different from the order in which they appear.

![A notebook contains separate cells that execute through a running kernel.](./02-notebook-cells-and-kernel.svg)

## Hidden notebook state

Suppose you run this cell:

~~~python
rate = 0.2
~~~

Then you run a second cell:

~~~python
print(rate)
~~~

It prints 0.2. Now imagine you change the first cell to `rate = 0.5` but do not run it, and then run the second cell. The output still uses the earlier value 0.2 because the kernel holds the previous state.

The notebook page may therefore show code that does not match the output currently visible.

A reliable notebook habit is:

1. Save the notebook.
2. Restart the kernel.
3. Choose **Run All**.
4. Check that every cell completes in order.
5. Save again after the outputs are correct.

![Restart and run all cells to test a notebook from a clean state.](./02-notebook-restart-run-all.svg)

Do not rely on a notebook that only works because of an old variable left in memory.

## What is a Python script?

A Python script is a file ending in `.py`. It normally runs from top to bottom.

For example, save this as `hello_ml.py`:

~~~python
def main():
    message = "The ML project is ready."
    print(message)


if __name__ == "__main__":
    main()
~~~

Run it from the terminal:

~~~bash
python hello_ml.py
~~~

Scripts are useful for repeatable tasks such as preparing a dataset, training a model, evaluating predictions or exporting a report. They can be tested, reused and scheduled more easily than a notebook full of interactive state.

## A sensible project structure

A small project might use this layout:

~~~text
ml-first-project/
├── .venv/                 # Local virtual environment; do not commit
├── data/
│   ├── raw/               # Original source data; keep unchanged
│   └── processed/         # Derived data, if needed
├── notebooks/             # Exploratory notebooks
├── src/                   # Reusable Python source code
├── reports/
│   └── figures/           # Exported charts
├── requirements.txt       # Recorded package versions
├── README.md              # Setup, run instructions and notes
└── .gitignore             # Files Git should ignore
~~~

The exact structure depends on project size. A beginner project does not need every folder on day one, but it should keep original data separate from code and generated outputs.

![Project folders separate raw data, reusable code, notebooks and outputs.](./02-ml-project-folder-layout.svg)

## Keep raw data unchanged

A raw dataset is the original input received from a source. Avoid editing it directly. If you need to clean or transform data, write a new processed file or make the transformation in code so the process can be repeated.

Do not put private data, passwords, access tokens or large restricted datasets into a public repository. Use a suitable secure storage location and record where the data came from and whether it may be shared.

A `.gitignore` file can keep local files out of version control:

~~~gitignore
.venv/
__pycache__/
.ipynb_checkpoints/
*.pyc
.env
data/raw/*
reports/figures/*
~~~

Adjust the rules to your project's data policy. If a tiny public teaching dataset is intentionally committed, make that exception explicit rather than ignoring every data file blindly.

## Move repeated code out of notebooks

During exploration, a notebook may contain a useful function for loading data or drawing a chart. When the logic is stable and reused, move it into a Python module under `src/`.

For example, create `src/summary.py`:

~~~python
def describe_table(frame):
    """Return a compact structural summary of a pandas DataFrame."""
    return {
        "rows": len(frame),
        "columns": len(frame.columns),
        "column_names": list(frame.columns),
        "missing_by_column": frame.isna().sum().to_dict(),
    }
~~~

A notebook can import and use the function:

~~~python
from src.summary import describe_table
~~~

This keeps the notebook focused on the investigation rather than repeating implementation details. For a more advanced package, you may need an `__init__.py` file and installation configuration; this simple example is intended for a small project started from its root directory.

## A practical working rhythm

A useful beginner workflow is:

1. Start in a notebook to understand the question and inspect the dataset.
2. Write down what each row represents and which column is the target.
3. Use charts and small calculations to explore possible patterns.
4. Move repeatable functions into source files.
5. Use a script to run a stable experiment from start to finish.
6. Record the command, configuration and results in the README or experiment notes.
7. Restart and rerun the notebook before sharing it.

A notebook and a script are not competitors. The notebook supports investigation; the script helps turn a stable investigation into a repeatable run.

## Practical exercise

Create the following project:

~~~text
ml-practice/
├── notebooks/
├── src/
├── data/raw/
├── reports/figures/
├── requirements.txt
├── README.md
└── .gitignore
~~~

Then:

1. Create a notebook that prints the current Python interpreter and imports NumPy.
2. Add a Markdown cell explaining the project question.
3. Run all cells after restarting the kernel.
4. Create `src/hello.py` containing a `main()` function.
5. Run the script from the project root.
6. Add `.venv/`, `.env` and notebook checkpoint folders to `.gitignore`.
7. Write three sentences in the README explaining how another person can set up and run the project.

### Answer guidance

The notebook should run from a fresh kernel without relying on variables from earlier sessions. The script should execute with `python src/hello.py` or the equivalent command from the project root. The README should state the environment setup, dependency installation and run command.

## Common mistakes

- Treating notebook cell order as if it were guaranteed to match execution order.
- Sharing a notebook whose outputs were produced by code that is no longer visible.
- Putting raw data, code and exported charts into one folder.
- Editing the only copy of a raw dataset.
- Leaving environment files or private credentials in a public repository.
- Keeping long, repeated helper functions inside several notebooks.
- Assuming every small exercise requires a complex software architecture.

## Summary

Notebooks are valuable for exploration, explanation and visual inspection. Scripts are useful for repeatable end-to-end execution. Notebook state can become misleading if cells are run out of order, so restart and run all cells before sharing. Keep raw data, reusable code, notebooks and generated outputs in clear locations.

## Key terminology

- **Jupyter notebook:** An interactive document containing code, text and outputs in cells.
- **Kernel:** The running process that executes notebook code and stores its state.
- **Python script:** A `.py` file that runs Python statements as a program.
- **Module:** A Python file that can be imported by another Python file.
- **Raw data:** Original data received from a source before transformations.
- **Processed data:** Data created by documented preparation steps.
- **Version control:** A system for recording changes to project files.
- **.gitignore:** A file listing patterns Git should leave untracked.

## Knowledge check

1. Give one task suited to a notebook and one suited to a script.
2. Why can notebook output disagree with the visible cell order?
3. What does restarting and running all cells test?
4. Why should raw data be kept separate from processed data?
5. Name three folders that may be useful in an ML project.
6. Why should `.venv/` and `.env` usually be ignored by Git?

**Answers:** 1. Notebook: exploration; script: repeatable model run. 2. Cells may have been executed out of order. 3. It tests whether the notebook works from a clean state. 4. To preserve the original source and make transformations repeatable. 5. For example, data, notebooks and src. 6. The environment is machine-specific and .env may contain secrets.

## Further reading

- [JupyterLab documentation](https://jupyterlab.readthedocs.io/en/stable/)
- [Python documentation: Modules](https://docs.python.org/3/tutorial/modules.html)
- [GitHub documentation: Ignoring files](https://docs.github.com/en/get-started/git-basics/ignoring-files)
