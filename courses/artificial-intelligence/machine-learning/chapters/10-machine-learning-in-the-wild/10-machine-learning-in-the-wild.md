---
chapter_id: MACHINE-LEARNING-CH10
chapter_number: 10
title: "Machine Learning in the Wild"
course_id: MACHINE-LEARNING
status: completed
difficulty: intermediate
order: 10
---

# Chapter 10 — Machine Learning in the Wild

## Chapter Overview

Explore how machine learning is used in practical applications: recommending items, classifying messages, forecasting future values and supporting decisions. Learners build small examples, choose appropriate evaluation strategies and examine documented public failures to understand the limits of deployed systems.

## Why This Chapter Matters

A model does not live only in a notebook. It interacts with users, products, organisations and changing environments. A recommender can influence what people discover, a spam classifier can hide legitimate messages, a forecast can affect staffing or stock, and a public decision system can affect people's opportunities. This chapter connects the technical methods to their real use and their risks.

## Learning Objectives

By the end of this chapter, learners should be able to:

- Explain how popularity-based, content-based and collaborative recommenders use different evidence.
- Build a simple item-based recommender and evaluate top-K recommendations with held-out interactions.
- Explain how text is converted into numerical features using tokens and TF-IDF.
- Build a spam-versus-ham classifier with a pipeline and honest class-aware evaluation.
- Create lagged features and a forecasting baseline using only information available at prediction time.
- Evaluate time-series forecasts using chronological splits and explain the forecast horizon.
- Analyse documented public machine-learning failures involving historical data, proxy targets and changing environments.
- Prepare a basic risk register with monitoring, human review and fallback controls.

## Prerequisites

Chapter 9 (Pitfalls and Debugging). Learners should understand baselines, classification, metrics, pipelines, train/test boundaries, class imbalance and the importance of monitoring model behaviour.

## Chapter Concepts

1. Recommender systems, explicit and implicit feedback
2. Popularity-based, content-based and collaborative filtering
3. Retrieval, ranking, cold start and top-K evaluation
4. Text tokens, bag of words and TF-IDF
5. Spam classification, pipelines and error analysis
6. Time series, trend, seasonality and lagged features
7. Chronological forecasting evaluation and naive baselines
8. Proxy targets, historical bias, drift and feedback loops
9. Public case studies and risk management

## Lessons

1. [Recommendation Systems](./lessons/01-recommendation-systems.md) — completed manuscript
2. [Text Classification in Practice](./lessons/02-text-classification-in-practice.md) — completed manuscript
3. [Forecasting Numbers](./lessons/03-forecasting-numbers.md) — completed manuscript
4. [Where ML Fails in Public](./lessons/04-where-ml-fails-in-public.md) — completed manuscript

## Practical Activities

Learners will:

1. Create a small user-item interaction table and build an item-based recommender.
2. Compare a recommendation list with held-out interactions and discuss cold start and feedback-loop risks.
3. Train a spam-versus-ham classifier on the UCI SMS Spam Collection using TF-IDF and a linear classifier.
4. Inspect false positives and false negatives and explain why the errors matter.
5. Build a one-day-ahead sales forecast with lagged features, a seasonal naive baseline and chronological evaluation.
6. Write a one-page analysis of a documented public ML failure and prepare a short risk register for a chosen application.

## Chapter Knowledge Check

A learner has mastered this chapter when they can answer these questions without notes:

- What information can a recommender use to suggest items?
- How do explicit and implicit feedback differ?
- Why can recommendations reinforce their own popularity?
- What is cold start and how might a system respond?
- How does TF-IDF transform text into numerical features?
- Why should the text vectoriser be fitted inside a pipeline?
- What is the difference between a false positive and false negative in a spam filter?
- Why should a forecasting split preserve chronological order?
- How can lagged and rolling features accidentally include future information?
- How can a proxy target cause a model to miss its real purpose?
- What should be monitored after a model is deployed?

## Key Takeaways

- Recommenders use interaction and content data to rank possible items, but a recommendation is not a promise of preference.
- Exposure can shape future interactions, so recommendation quality includes more than clicks.
- Text classification requires a learned numerical representation of text and careful error review.
- A text pipeline prevents vectorisation from learning from held-out messages.
- Forecasts must use information available at the time they are made.
- Lagged features, seasonal baselines and chronological evaluation make forecasting experiments more realistic.
- Public failures often reveal weaknesses in data, proxy targets and deployment processes rather than a single defective algorithm.
- Monitoring, human review, fallbacks and stop conditions are part of responsible use.

## Further Reading

- TensorFlow Recommenders, [official documentation](https://www.tensorflow.org/recommenders).
- Scikit-learn, [Text feature extraction](https://scikit-learn.org/stable/modules/feature_extraction.html).
- UCI, [SMS Spam Collection](https://archive.ics.uci.edu/dataset/228/sms+spam+collection).
- Scikit-learn, [TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html).
- Lazer et al., [The Parable of Google Flu, Science (2014)](https://doi.org/10.1126/science.1248506).
- Obermeyer et al., [Dissecting racial bias in a health algorithm, Science (2019)](https://doi.org/10.1126/science.aax2342).
- NIST, [AI Risk Management Framework 1.0](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf).
