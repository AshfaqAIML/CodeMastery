---
chapter_id: MACHINE-LEARNING-EXP17
course_id: MACHINE-LEARNING
title: "Explainable AI and Responsible Machine Learning"
status: review
difficulty: advanced
estimated_minutes: 460
order: 17
tags: "explainable-ai,shap,lime,counterfactuals,fairness,responsible-ml,governance"
---

# Chapter 17 — Explainable AI and Responsible Machine Learning

## Chapter purpose

A predictive score is not the whole story. People affected by machine-learning systems may need to understand why a model behaved as it did, whether its errors are distributed unevenly, what feasible alternatives exist and who is accountable for its use.

This chapter introduces practical methods for inspecting model behaviour and reviewing the consequences of model-assisted decisions. Learners progress from explanation scope and quality to permutation importance, Shapley-based feature attributions, local surrogate explanations, counterfactual recourse, group fairness criteria and responsible-ML governance.

The chapter builds on Chapter 10's subgroup evaluation and previous chapters' model evaluation, validation and model-selection techniques. It does not repeat neural-network saliency implementation from the Computer Vision course or the MLOps course's production documentation and lineage material. Instead, it develops a model-agnostic XAI toolkit and joins that evidence to fairness and release decisions.

## Learning outcomes

By the end of the chapter, learners should be able to:

- Match global, local, behavioural and recourse questions to an appropriate explanation method.
- Evaluate an explanation's fidelity, stability, scope and usefulness.
- Calculate held-out permutation feature importance and explain correlation-related limitations.
- Interpret SHAP values with a documented baseline, background population and output scale.
- Build and evaluate a local surrogate approximation.
- Generate constrained counterfactual examples and assess their actionability.
- Calculate group-level fairness metrics and explain why fairness criteria can conflict.
- Assemble a responsible-ML review packet with limitations, ownership, oversight and monitoring actions.

## Chapter map

| Lesson | Focus | Practical output |
|---|---|---|
| 1. What Explainability Can and Cannot Tell Us | Scope, method choice and explanation quality | A question-to-method plan |
| 2. Permutation Importance and Feature Dependence | Held-out model reliance and correlated predictors | Repeated importance report |
| 3. Shapley Values and SHAP Explanations | Additive attribution and reference populations | Exact Shapley calculation and optional Tree SHAP run |
| 4. Local Surrogate Explanations and LIME | Perturbations, proximity weighting and local fidelity | LIME-inspired local surrogate |
| 5. Counterfactual Explanations and Recourse | Validity, constraints, feasibility and actionability | Constrained counterfactual search |
| 6. Fairness Metrics and Their Trade-offs | Selection rates, error rates and conflicting criteria | Group-metric audit |
| 7. Responsible ML Governance and Capstone Review | Documentation, human oversight and response plans | Release review packet |

## Recommended study sequence

Complete the lessons in order. Lesson 1 establishes the questions and limits that apply to every later method. Lessons 2–4 examine global and local model explanations. Lesson 5 introduces a different kind of explanation: feasible changes to a record. Lesson 6 evaluates group-level outcomes, and Lesson 7 combines the evidence into a documented release decision.

Run each practical example in a clean environment. The examples use synthetic or public teaching data, and none establishes that a method is suitable for a high-impact real-world decision. The optional SHAP demonstration has an additional dependency and should be recorded separately from the dependency-light examples.

## Prerequisites and companion material

Learners should be comfortable with Python, pandas, scikit-learn, supervised learning, held-out evaluation, classification metrics and basic probability. The chapter also reuses:

- Machine Learning Chapter 10 — subgroup evaluation and evidence-based reporting.
- Machine Learning Chapters 14–16 — rare-event learning, model selection and advanced methods.
- Computer Vision — interpreting image predictions and saliency-style techniques.
- MLOps — model documentation, auditing, lineage, privacy and responsible practice.
- Data Science — data bias, privacy, consent and honest reporting.

## Important boundaries

An explanation is not a causal effect. A counterfactual is not a promise about the real world. A fairness metric does not capture every kind of harm. A model card is not a safety certificate. Human oversight is meaningful only when reviewers have authority, time, training and access to evidence. These distinctions must appear in learner reports and capstone recommendations.

## Chapter completion standard

A learner completes the chapter by producing a review packet for a prior model. It must contain predictive evidence, explanation scope and limitations, group-level fairness analysis, a constrained counterfactual example, ownership, oversight, monitoring and an evidence-based release recommendation. The learner should be willing to recommend restrictions or no deployment when evidence is insufficient.

## Source and review note

This is an expansion draft staged for editorial and technical review. It does not change canonical course outlines, stable lesson identifiers, registries, deployment seeds or website publication status.
