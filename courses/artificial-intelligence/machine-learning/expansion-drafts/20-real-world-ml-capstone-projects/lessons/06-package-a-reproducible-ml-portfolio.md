---
lesson_id: MACHINE-LEARNING-EXP20-L06
title: "Package a Reproducible ML Portfolio"
chapter_id: MACHINE-LEARNING-EXP20
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 75
order: 6
tags: "portfolio-packaging,reproducibility,project-documentation,model-artifacts,release-evidence"
---

# Package a Reproducible ML Portfolio

## Why this matters

A portfolio project should be easy for another person to inspect and reproduce. A collection of notebooks with unclear file names, missing environment details and no explanation of the dataset is difficult to review, even when the analysis is sound.

The earlier Machine Learning chapters on engineering and deployment explain how to structure code, test inference, package artifacts and prepare a local deployment. This lesson does not repeat those implementations. It defines how to assemble the evidence from the three capstones into a coherent portfolio and how to check that the expected project files are present.

## Learning objectives

- Organise three capstone projects under one coherent portfolio.
- Identify the minimum documentation and evidence for each project.
- Keep generated outputs separate from source and data notes.
- Record dataset provenance, environment and evaluation design.
- Validate a project evidence manifest.
- Prepare projects for technical review without exposing restricted data or secrets.

## Prerequisites

You should have completed Lessons 1–5 and understand the project structures from Chapters 18 and 19.

## Portfolio structure

A portfolio repository can contain a shared overview and one folder for each project:

~~~text
ml-portfolio/
├── README.md
├── LICENSE
├── environment/
│   └── requirements-lock.txt
├── shared/
│   ├── project-template.md
│   └── review-rubric.md
├── project-a-service-classification/
│   ├── README.md
│   ├── data/
│   │   └── DATA_SOURCE.md
│   ├── configs/
│   ├── src/
│   ├── tests/
│   ├── reports/
│   │   ├── evaluation.json
│   │   └── audit.md
│   └── artifacts/
├── project-b-demand-forecasting/
│   ├── README.md
│   ├── data/
│   │   └── DATA_SOURCE.md
│   ├── src/
│   ├── tests/
│   └── reports/
└── project-c-rare-event-detection/
    ├── README.md
    ├── data/
    │   └── DATA_SOURCE.md
    ├── src/
    ├── tests/
    └── reports/
~~~

This is a suggested organisation, not a required framework. A project can be smaller when it genuinely has fewer components. Avoid committing large datasets, private records, secrets or generated binaries that should be stored elsewhere.

![The portfolio groups three independent projects beneath one shared README and review standard.](./06-portfolio-repository-structure.svg)

## What every project README should explain

A reviewer should not have to open a notebook to discover the purpose of a project. Each README should contain:

- Problem and intended decision.
- Prediction unit, target, horizon and prediction time.
- Dataset source, licence or permission and collection period.
- What one row represents and important feature definitions.
- Baseline and candidate model.
- Data split and validation strategy.
- Metrics, key results and error analysis.
- Explanation, fairness or robustness evidence where relevant.
- Known limitations and out-of-scope uses.
- Environment setup and exact run commands.
- Outputs and how to interpret them.

A data source note should record the exact source and retrieval information that can be shared, but should not contain credentials or personal data. If a dataset cannot legally be redistributed, describe how an authorised reviewer can obtain it rather than copying the data into the repository.

## Create a portfolio evidence manifest

A manifest gives a reviewer a predictable list of evidence. The example below checks that three project folders contain their main README, evaluation report and audit summary. It checks file presence only; it does not claim that the content is correct.

~~~python
from pathlib import Path
import json

PROJECTS = {
    "project-a-service-classification": [
        "README.md",
        "data/DATA_SOURCE.md",
        "reports/evaluation.json",
        "reports/audit.md",
    ],
    "project-b-demand-forecasting": [
        "README.md",
        "data/DATA_SOURCE.md",
        "reports/evaluation.json",
        "reports/audit.md",
    ],
    "project-c-rare-event-detection": [
        "README.md",
        "data/DATA_SOURCE.md",
        "reports/evaluation.json",
        "reports/audit.md",
    ],
}

def inspect_portfolio(root: Path) -> dict:
    results = {}
    for project, required_files in PROJECTS.items():
        missing = [
            relative
            for relative in required_files
            if not (root / project / relative).is_file()
        ]
        results[project] = {
            "required_count": len(required_files),
            "missing": missing,
            "complete": not missing,
        }

    return {
        "projects": results,
        "all_complete": all(
            result["complete"] for result in results.values()
        ),
    }

root = Path("ml-portfolio")
manifest = inspect_portfolio(root)
print(json.dumps(manifest, indent=2))
~~~

Do not run this check against an empty placeholder tree and claim the portfolio is complete. Build the real project files and use the manifest to identify missing evidence.

## Keep generated artifacts identifiable

For each project, distinguish:
- **Source code:** the functions and scripts used to create results.
- **Configuration:** parameters and evaluation choices for a run.
- **Data notes:** provenance, licence and row/feature meaning.
- **Evaluation output:** metrics and analysis generated by the run.
- **Model artifact:** fitted estimator and required preprocessing, when the project needs one.
- **Review evidence:** limitations, robustness checks and release or handoff notes.

If the model is serialized, follow the trusted-artifact guidance from Chapter 18 and 19. Do not load arbitrary pickle-based files from an untrusted source. Record versions and checksums, and keep secret credentials out of the repository.

![Project evidence flows from code and data notes to evaluation, artifacts and the final review packet.](./06-project-evidence-bundle.svg)

## Reproduction instructions must be tested

A README command is a claim that the project can be run. Test it from a clean environment or a clean checkout. Record:
- Supported Python version.
- Dependency lock or tested requirements.
- Dataset acquisition instructions.
- Exact command to create features and train or score.
- Exact command to run tests.
- Expected output files and their meaning.
- Known nondeterminism and acceptable numerical tolerance.

A random seed helps control some sources of randomness, but does not guarantee identical outputs across all hardware, package versions and numerical libraries.

## Make the portfolio navigable

The top-level README should answer:
1. What does this portfolio demonstrate?
2. Which three projects are included?
3. What is the one-sentence result and limitation of each?
4. How can a reviewer run the projects?
5. Where are the reports, tests and data notes?
6. Which project should a technical reviewer inspect first?

Use a small number of clear links and screenshots that show meaningful outputs. Do not add decorative dashboards that hide the actual experiment evidence.

## Common mistakes

- Creating a portfolio repository that is only a collection of unlinked notebooks.
- Omitting data provenance or licence information.
- Committing private data or secrets.
- Including model artifacts with no version or feature schema.
- Writing setup instructions that have not been tested from a clean checkout.
- Claiming a project is reproducible because it records one random seed.
- Treating an evidence-manifest presence check as content validation.

## Practical exercise

Create the top-level portfolio tree and the three project README files. Add data-source notes and an evaluation report for each project. Run the evidence-manifest script, deliberately remove one required file and confirm that it reports the correct project and missing path. Then test the actual setup and run commands from a clean environment.

## Knowledge check

1. Why should each project have its own README?
2. What information belongs in a data-source note?
3. What does the evidence manifest check, and what does it not check?
4. Why should the portfolio separate source, configuration, reports and artifacts?
5. Why is a random seed alone insufficient to guarantee reproducibility?

## Summary

A strong ML portfolio is a navigable collection of documented projects with clear provenance, executable source, evaluation evidence and honest limitations. A manifest helps reveal missing files, but human review must still examine the content and verify the reproduction instructions.

## Further reading

- Python Packaging User Guide — project structure and dependencies.
- GitHub documentation — repository README and licensing.
- Machine Learning Chapter 18 — End-to-End ML Engineering.
- Machine Learning Chapter 19 — ML Deployment and MLOps.
