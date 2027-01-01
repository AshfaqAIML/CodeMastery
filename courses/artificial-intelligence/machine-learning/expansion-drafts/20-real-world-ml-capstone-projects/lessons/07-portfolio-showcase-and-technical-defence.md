---
lesson_id: MACHINE-LEARNING-EXP20-L07
title: "Portfolio Showcase and Technical Defence"
chapter_id: MACHINE-LEARNING-EXP20
course_id: MACHINE-LEARNING
status: review
difficulty: advanced
estimated_minutes: 90
order: 7
tags: "portfolio-showcase,technical-defence,project-presentation,assessment,career-portfolio"
---

# Portfolio Showcase and Technical Defence

## Why this matters

The final test of a project is not whether its notebook runs. It is whether another person can understand the problem, inspect the evidence, challenge the assumptions and decide what should happen next.

A technical defence is a structured conversation about the decisions made during a project. You should be able to explain why the problem matters, why the dataset is appropriate, why the validation design matches the intended use, what the results mean, where the system fails and what evidence is still missing.

This final lesson turns the three projects into a professional portfolio showcase. It does not teach a generic slide-design course. It gives a defensible structure for presenting technical work and responding to questions.

## Learning objectives

- Present three projects with a consistent evidence-based narrative.
- Explain the design choices and trade-offs for each task type.
- Demonstrate the project from documented run commands and outputs.
- Defend data, model, evaluation and responsible-use decisions.
- Score a portfolio using a transparent rubric.
- Identify the next technical improvement based on evidence rather than fashion.

## Prerequisites

You should have completed Lessons 1–6 and have a portfolio repository containing the three project READMEs, data notes, evaluation reports, audits and verified run instructions.

## The showcase structure

A concise showcase can use this order:

1. **Portfolio overview:** what the projects demonstrate and why these three problem types were selected.
2. **Project A:** service-request classification, review-capacity metric, error analysis and limits.
3. **Project B:** one-day-ahead demand forecasting, seasonal baseline, rolling evaluation and difficult periods.
4. **Project C:** anomaly baseline, calibration, event episodes, false-alert burden and detection delay.
5. **Cross-project audit:** what each project does well, where it fails and what evidence is not available.
6. **Engineering and handoff:** how to reproduce the projects, inspect tests and identify artifacts.
7. **Next steps:** the next improvement that would materially reduce a known limitation.

![The portfolio presentation follows a common story while preserving the different evaluation evidence for each project.](./07-showcase-storyline.svg)

Do not force all three projects onto one headline metric. The point is to show that you understand why different problem types require different validation and error measures.

## Prepare a live demonstration

A short demonstration should prove that the repository is understandable and reproducible. It should not be an improvised notebook tour.

Before the session:
- Test each documented command from a clean environment.
- Select one representative input and one failure case.
- Confirm that generated reports are present and clearly labelled.
- Check that private or restricted data are not shown.
- Record expected run time and any external dependency.
- Prepare a static report in case a live environment fails.

A sensible order is:
1. Open the top-level README and explain the portfolio.
2. Open one project charter and show the target and prediction time.
3. Run a small project command or a focused test.
4. Open the evaluation report and explain the primary metric.
5. Show one failure case or limitation.
6. Show the audit and explain what the project should not be used for.

![A project demonstration moves from question to reproducible run, evidence, limitations and reviewer discussion.](./07-live-demo-sequence.svg)

A live demo is supporting evidence, not the whole project. A good reviewer should still be able to inspect the source and reports without relying on a successful internet connection or an interactive notebook session.

## Prepare to defend the important decisions

Expect questions in six areas.

**Problem and data**
- What does one row represent?
- Who collected the data, under which terms and for what purpose?
- Which people, locations, time periods or operating conditions are not represented?
- What information is available at the moment the prediction is made?

**Baseline and model**
- What simple baseline did you compare against?
- Why was the selected model appropriate?
- What other candidate would you try, and what evidence would justify the additional complexity?

**Evaluation**
- Why does the split strategy match the intended deployment?
- Was the final test set used during model or threshold selection?
- Which metric reflects the real decision cost?
- How sensitive are the results to time period, threshold or data segment?

**Failure analysis**
- Which errors matter most?
- Where does the model fail?
- What is the operational cost of a false alarm or missed event?
- What would cause you to stop or restrict the project?

**Explanation and responsibility**
- What does an explanation method actually establish?
- Which groups or segments were evaluated, and how many examples were available?
- What data or labels are missing?
- Who should review or override a model-assisted result?

**Engineering and handoff**
- Can another person reproduce the reported result?
- Which model, data and configuration versions were used?
- What checks run before using the artifact?
- What remains before a production pilot?

A strong answer cites a file, test, chart or metric. “I think the model is good” is not an answer. “On the final chronological period, the model improved recall at the agreed review budget relative to the baseline; it still missed a particular request category, so I would not automate decisions” is an evidence-based answer.

## Use a transparent assessment rubric

Score each area from 0 to 4:

- **0 — Missing:** no usable evidence.
- **1 — Weak:** partially addressed, with major unsupported claims.
- **2 — Developing:** reasonable work but important gaps remain.
- **3 — Strong:** complete, justified and reproducible evidence.
- **4 — Excellent:** thorough, critically examined and clearly defended.

| Assessment area | Weight | What reviewers examine |
|---|---:|---|
| Problem framing and data provenance | 15% | Clear unit, target, intended use, permission and limitations |
| Evaluation design and baseline | 20% | Valid split, honest baseline, metric fit and untouched final evidence |
| Technical implementation | 20% | Correct code, reproducible run, useful tests and maintainable structure |
| Error analysis and robustness | 15% | Failure modes, segment evidence, sensitivity checks and uncertainty |
| Responsible use and explanation | 15% | Appropriate explanations, fairness review, constraints and safe intended use |
| Communication and defence | 10% | Clear presentation, evidence-backed answers and honest claims |
| Reproducibility and handoff | 5% | Setup, versions, reports, artifacts and readable repository |

A score is a summary for discussion, not a certificate that a project is safe or ready for deployment. Some gaps are blockers regardless of the total: unlawful or unauthorised data use, leakage that invalidates the evaluation, fabricated evidence, exposed private data or a deployment claim that has not been verified.

## Calculate a weighted score

The following small script calculates a weighted result. It also flags critical release blockers separately so that a high numerical score cannot hide them.

~~~python
weights = {
    "problem_and_data": 15,
    "evaluation_and_baseline": 20,
    "implementation": 20,
    "robustness_and_errors": 15,
    "responsible_use": 15,
    "communication": 10,
    "reproducibility": 5,
}

scores = {
    "problem_and_data": 3,
    "evaluation_and_baseline": 3,
    "implementation": 4,
    "robustness_and_errors": 2,
    "responsible_use": 3,
    "communication": 3,
    "reproducibility": 4,
}

if set(weights) != set(scores):
    raise ValueError("Every rubric category needs exactly one score.")
if any(not 0 <= value <= 4 for value in scores.values()):
    raise ValueError("Each score must be between 0 and 4.")
if sum(weights.values()) != 100:
    raise ValueError("Rubric weights must sum to 100.")

weighted_score = sum(
    weights[key] * scores[key] / 4
    for key in weights
)

critical_blockers = [
    # Add verified blockers here, for example:
    # "Unauthorised dataset use",
    # "Test-set leakage invalidates the final metric",
]

print(f"Weighted portfolio score: {weighted_score:.1f}/100")
print("Critical blockers:", critical_blockers or "None recorded")
if critical_blockers:
    print("Decision: NOT READY — resolve blockers before approval.")
else:
    print("Decision: discuss evidence and remaining limitations.")
~~~

The example scores are illustrative. Reviewers should agree on evidence for each score and record their reasoning instead of treating the numeric output as an automatic grade.

## Write the final portfolio summary

For each project, complete a one-page summary:

- Problem and intended user.
- Dataset source and important limitations.
- Baseline and chosen approach.
- Validation design and primary results.
- Two important failure modes.
- Robustness or subgroup findings.
- What the model can responsibly support.
- What it should not be used for.
- Next experiment or data collection step.

Then add a portfolio-level reflection:
- Which project best demonstrates technical depth?
- Which project revealed the greatest limitation?
- Which validation design did you find most difficult?
- What would you improve with another month?
- Which claim would you deliberately avoid making?

## Decide what to improve next

Do not automatically add a neural network, a larger dataset or a web interface. Choose the next step based on the largest unresolved risk.

Examples:
- If labels are unreliable, improve the label definition and collection process.
- If future performance is uncertain, collect a later evaluation period.
- If one group has few observations, obtain sufficient permitted data before drawing conclusions.
- If anomaly alerts create too much workload, review the episode definition and false-alert cost.
- If forecasts fail on promotions, add an approved future-known promotion feature.
- If a model cannot be reproduced, fix the environment and artifact handoff before adding complexity.

## Common mistakes

- Presenting only the best-performing project and hiding the difficult one.
- Reading a metric table without explaining what a metric means for the decision.
- Defending every result instead of acknowledging uncertainty.
- Treating a live demo as a substitute for source code, tests and reports.
- Claiming a project is production-ready when only local checks were performed.
- Adding complexity as a response to every limitation.
- Treating a weighted score as an automatic safety or deployment approval.

## Practical exercise

Prepare a 10-minute portfolio presentation and a 10-minute technical defence. Ask a peer to choose one claim and request the exact evidence supporting it. Record every question that cannot be answered from the repository and create a follow-up issue or experiment. Revise the presentation to distinguish measured results, assumptions and unknowns.

## Knowledge check

1. Why should the showcase preserve task-specific evaluation metrics?
2. What makes a technical defence evidence-based?
3. Why are some critical blockers not suitable for averaging into a rubric score?
4. What should a reviewer be able to reproduce from the repository?
5. Why might the best next step be better data rather than a more complex algorithm?

## Summary

A professional ML portfolio is defended through transparent decisions and verifiable evidence. The final showcase explains each project's question, data, evaluation, failure modes and limitations. A clear technical defence demonstrates that you understand not only how the model works, but also when its conclusions should not be trusted.

## Further reading

- Machine Learning Chapter 11 — Capstone Project.
- Machine Learning Chapter 17 — Responsible ML Governance.
- Machine Learning Chapter 18 — End-to-End ML Engineering.
- Machine Learning Chapter 19 — ML Deployment and MLOps.
