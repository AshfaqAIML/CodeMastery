---
lesson_id: AIML-ENGINEER-CH09-L03
title: "Beginner Projects (10)"
chapter_id: AIML-ENGINEER-CH09
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 21
order: 3
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-99-beginner-projects-10"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Beginner Projects (10)

### Learning Objectives

By the end of this chapter you will be able to:

- Build ten complete, portfolio-ready beginner ML projects spanning regression, classification, and basic analytics

- Apply the full workflow from Parts 1-7 (Python, math, SQL, classical ML) to real, self-contained projects

- Structure each project professionally for a GitHub portfolio

- Write resume-ready descriptions for each project

- Recognize which foundational skills each project reinforces, connecting back to earlier parts of this handbook

### Introduction

This chapter marks a shift from deep-dive technical chapters to a curated build list — ten complete beginner projects that turn everything from Parts 1 through 7 into tangible portfolio evidence. These are intentionally the first rung of Part 14's four-tier project ladder (beginner → intermediate → advanced → research-level), designed to be achievable within a single sitting to a few days each, using classical ML and foundational tooling rather than deep learning.

Each project specification follows the same format established in Chapter 65: architecture, tech stack, dataset, folder structure, and a resume-ready description. Completing even four or five of these ten builds real, demonstrable breadth for an AI/ML internship or fresher application.

### Project 1: House Price Prediction (Linear Regression)

### Overview

Predict house sale prices from structured features (square footage, bedrooms, location, age) using linear regression — the canonical first regression project, directly reinforcing Chapter 5's linear regression material end-to-end.

### Architecture

Raw housing data (CSV)
      │
EDA + Feature Engineering (handle missing values, encode categoricals, scale numerics)
      │
Train/Test Split
      │
Linear Regression (scikit-learn) + Regularized variants (Ridge/Lasso for comparison)
      │
Evaluation: RMSE, MAE, R²
      │
Simple Streamlit form: input house features -> predicted price

### Tech Stack

### Dataset

The Kaggle "House Prices — Advanced Regression Techniques" dataset (Ames Housing) is the standard, well-documented starting point.

### Folder Structure

house_price_prediction/
├── data/
├── notebooks/
│   └── eda.ipynb
├── src/
│   ├── preprocess.py
│   ├── train.py
│   └── evaluate.py
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a house price prediction model using linear regression with Ridge/Lasso regularization, achieving an R² of [X] on the Ames Housing dataset; deployed as an interactive Streamlit price estimator.

### Project 2: Titanic Survival Prediction (Classification)

### Overview

Predict passenger survival from the classic Titanic dataset — the canonical first classification project, reinforcing Chapter 5's logistic regression, decision trees, and evaluation metrics (precision, recall, F1) together.

### Architecture

Raw passenger data (age, class, fare, family size, etc.)
      │
Feature engineering (extract title from name, family size, cabin deck)
      │
Compare multiple classifiers: Logistic Regression, Decision Tree, Random Forest
      │
Evaluation: Accuracy, Precision, Recall, F1, Confusion Matrix
      │
Model comparison report

### Tech Stack

### Dataset

The Kaggle "Titanic — Machine Learning from Disaster" dataset — the most widely used entry-level classification dataset, ideal for demonstrating feature engineering skill on a small, well-understood problem.

### Folder Structure

titanic_survival_prediction/
├── data/
├── notebooks/
│   └── feature_engineering.ipynb
├── src/
│   ├── preprocess.py
│   ├── train_models.py
│   └── compare_models.py
├── requirements.txt
└── README.md

### Resume Description

Built and compared three classification models (Logistic Regression, Decision Tree, Random Forest) on the Titanic dataset, with custom feature engineering (title extraction, family size) improving F1-score by [X]% over a baseline model.

### Project 3: MNIST Handwritten Digit Recognition

### Overview

Classify handwritten digits (0-9) — the canonical "hello world" of image classification, implemented twice: once with a classical ML baseline and once with a simple neural network, directly demonstrating the classical-vs-deep-learning comparison from Chapter 61's philosophy.

### Architecture

MNIST images (28x28 grayscale)
      │
Baseline: Flatten + Logistic Regression / SVM (classical ML)
      │
Comparison: Simple feedforward neural network (PyTorch, Chapter 51-52 style)
      │
Evaluation: Accuracy, confusion matrix, misclassified example inspection

### Tech Stack

### Dataset

MNIST, available directly via torchvision.datasets.MNIST — no manual download required.

### Folder Structure

mnist_digit_recognition/
├── src/
│   ├── baseline_classical.py
│   ├── neural_network.py
│   └── compare_results.py
├── models/
├── requirements.txt
└── README.md

### Resume Description

Implemented and compared classical ML (logistic regression) and neural network approaches to MNIST digit classification, achieving [X]% accuracy with the neural network — a [Y] percentage point improvement over the classical baseline.

### Project 4: Spam Email Detector

### Overview

Classify emails/SMS messages as spam or legitimate using classical NLP preprocessing (Chapter 66) combined with a Naive Bayes classifier — a genuinely production-relevant pattern still used in real spam filters today.

### Architecture

Raw text messages
      │
Text preprocessing (Chapter 66): lowercase, tokenize, remove stop words
      │
TF-IDF vectorization (Chapter 67)
      │
Naive Bayes classifier (Chapter 68)
      │
Evaluation: Precision, Recall, F1 (recall on spam is the priority metric —
missing spam is more tolerable than blocking legitimate messages)
      │
Simple CLI or Streamlit: paste a message -> spam/not spam

### Tech Stack

### Dataset

The "SMS Spam Collection" dataset (UCI/Kaggle) — a small, clean, well-labeled starting point.

### Folder Structure

spam_email_detector/
├── data/
├── src/
│   ├── preprocess.py
│   ├── train.py
│   └── predict.py
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a spam detection classifier using TF-IDF vectorization and Naive Bayes, achieving [X]% precision and [Y]% recall on the SMS Spam Collection dataset; deployed as an interactive Streamlit demo.

### Project 5: Customer Churn Predictor

### Overview

Predict which customers are likely to cancel a subscription/service, using a real, business-relevant tabular classification problem — directly reinforcing feature engineering, class imbalance handling, and business-metric framing from Chapter 97's system design material, applied at project scale.

### Architecture

Customer data (tenure, monthly charges, contract type, service usage)
      │
EDA: identify churn-correlated features
      │
Handle class imbalance (churners are typically a minority class)
      │
Train: Logistic Regression + Random Forest + XGBoost comparison
      │
Evaluation: ROC-AUC, Precision-Recall curve (accuracy alone is misleading
here — same principle as Chapter 101's fraud detection material)
      │
Feature importance analysis: which factors drive churn?

### Tech Stack

### Dataset

The "Telco Customer Churn" dataset (Kaggle/IBM) — realistic business features and a genuinely imbalanced target.

### Folder Structure

customer_churn_predictor/
├── data/
├── notebooks/
│   └── eda_churn_drivers.ipynb
├── src/
│   ├── preprocess.py
│   ├── train.py
│   └── feature_importance.py
├── requirements.txt
└── README.md

### Resume Description

Built a customer churn prediction model using XGBoost with class-imbalance handling, achieving a [X] ROC-AUC score; identified top churn drivers via feature importance analysis to inform retention strategy.

### Project 6: Movie Recommendation System (Collaborative Filtering)

### Overview

A simplified, self-contained version of Chapter 98's recommendation system material — item-based collaborative filtering on a real public ratings dataset, without the full two-tower/production infrastructure.

### Architecture

User-movie ratings data
      │
Build user-item interaction matrix
      │
Item-based collaborative filtering (cosine similarity, per Chapter 98)
      │
Generate top-N recommendations for a given user
      │
Evaluate: hold out some ratings, measure precision@K on held-out items

### Tech Stack

### Dataset

MovieLens 100K or 1M dataset — the standard, well-documented public recommendation dataset.

### Folder Structure

movie_recommendation_system/
├── data/
├── src/
│   ├── build_matrix.py
│   ├── collaborative_filtering.py
│   └── evaluate.py
├── requirements.txt
└── README.md

### Resume Description

Built an item-based collaborative filtering movie recommender using the MovieLens dataset, achieving a Precision@10 of [X] on held-out ratings.

### Project 7: Iris Flower Classification with EDA

### Overview

The classic multi-class classification problem, used here specifically as an EDA and visualization showcase — demonstrating strong exploratory data analysis practice (Chapter 1's foundational data-handling skills, Chapter 5's classification) rather than modeling sophistication, since the dataset itself is intentionally simple.

### Architecture

Iris dataset (4 features, 3 species)
      │
Thorough EDA: pairplots, correlation analysis, distribution plots per class
      │
Compare classifiers: KNN, Decision Tree, SVM (Chapter 5)
      │
Decision boundary visualization (2D projections)
      │
Model comparison summary

### Tech Stack

### Dataset

The Iris dataset, built directly into scikit-learn (sklearn.datasets.load_iris) — no download needed.

### Folder Structure

iris_classification_eda/
├── notebooks/
│   └── full_eda_and_modeling.ipynb
├── src/
│   └── train_compare.py
├── requirements.txt
└── README.md

### Resume Description

Conducted exploratory data analysis and built a multi-class classifier comparison (KNN, Decision Tree, SVM) on the Iris dataset, including PCA-based decision boundary visualization to illustrate model behavior differences.

### Project 8: Stock Price EDA Dashboard

### Overview

An analytics-focused (not prediction-focused) project — a dashboard exploring historical stock price data, moving averages, volatility, and correlations between stocks, demonstrating data analysis and visualization skill rather than modeling.

### Architecture

Historical stock price data (via API or CSV)
      │
Compute: moving averages, daily returns, volatility (rolling std)
      │
Correlation analysis between multiple stocks/sectors
      │
Interactive Streamlit dashboard: select ticker(s), date range, view charts

### Tech Stack

### Dataset

Live-pulled data via yfinance — no static dataset needed, which also demonstrates comfort working with an external API (Chapter 1's API material).

### Folder Structure

stock_price_eda_dashboard/
├── src/
│   ├── data_fetch.py
│   └── analysis.py
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built an interactive stock market analytics dashboard using Streamlit and the yfinance API, featuring moving averages, volatility analysis, and cross-stock correlation visualizations.

### Project 9: Text Sentiment Analyzer

### Overview

A sentiment classification project distinct from Project 4's spam detector — this one uses a labeled sentiment dataset (positive/negative/neutral) and specifically practices the negation-preserving preprocessing decisions covered in Chapter 66, making it a direct, practical follow-up to that chapter's assignment.

### Architecture

Labeled text reviews (positive/negative)
      │
Preprocessing with careful negation handling (Chapter 66)
      │
TF-IDF or simple embedding-based features
      │
Logistic Regression or Naive Bayes classifier
      │
Evaluation + qualitative error analysis (which reviews are misclassified, and why)
      │
Simple Streamlit demo: type a review -> sentiment prediction + confidence

### Tech Stack

### Dataset

IMDB Movie Reviews (50K labeled reviews) or Amazon Product Reviews — both are standard, well-labeled sentiment datasets.

### Folder Structure

text_sentiment_analyzer/
├── data/
├── src/
│   ├── preprocess.py
│   ├── train.py
│   └── error_analysis.py
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a sentiment analysis classifier on IMDB movie reviews with negation-aware text preprocessing, achieving [X]% accuracy; conducted qualitative error analysis to identify systematic misclassification patterns.

### Project 10: SQL Analytics Dashboard

### Overview

A project deliberately centered on Part 3's SQL material rather than modeling — writing analytical SQL queries (joins, window functions, CTEs) against a realistic business database, then visualizing the results, demonstrating that not every "AI/ML project" needs a trained model to be valuable and interview-relevant.

### Architecture

Relational database (e.g., a sample e-commerce/sales schema)
      │
Analytical SQL queries: 
  - Revenue by month (window functions)
  - Customer cohort retention (CTEs)
  - Top products by category (joins + aggregation)
      │
Python (via SQLAlchemy/sqlite3) pulls query results
      │
Visualization dashboard (Streamlit + Plotly)

### Tech Stack

### Dataset

The Chinook sample database (a small digital media store) or Northwind (a classic sample retail database) — both are free, well-documented, and specifically designed for practicing realistic business SQL queries.

### Folder Structure

sql_analytics_dashboard/
├── data/
│   └── chinook.db
├── sql/
│   ├── revenue_by_month.sql
│   ├── customer_cohorts.sql
│   └── top_products.sql
├── src/
│   └── query_runner.py
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a SQL-driven analytics dashboard using window functions and CTEs to compute monthly revenue trends and customer cohort retention on a sample e-commerce database, visualized with an interactive Streamlit + Plotly interface.

### Common Mistakes Across All Ten Projects

Treating classical ML projects as "less impressive" than deep learning projects. For tabular and small-scale problems, classical ML is often the correct engineering choice (Chapter 97's "start simple" principle) — a well-executed logistic regression project with strong EDA and evaluation is more impressive than a poorly-justified neural network applied where it wasn't needed.

Skipping the "why does this metric matter" discussion. For Project 5 (churn) and Project 4 (spam), accuracy alone is misleading due to class imbalance — always name the appropriate metric (ROC-AUC, precision/recall, F1) and explain why, exactly as emphasized in Chapters 5 and 101.

Not connecting a project like Project 10 to "real" AI/ML skill. SQL fluency is explicitly listed as a core hiring requirement in this handbook's Part 3 — undervaluing a SQL-only project in a portfolio misunderstands what recruiters are actually screening for.

Weak or missing EDA. Especially for Projects 1, 2, and 7, skipping exploratory analysis and jumping straight to modeling misses a chance to demonstrate a skill interviewers specifically probe on — "walk me through how you explored this data" is a common early interview question.

Not testing on genuinely new, unseen examples before claiming a project works. As emphasized in Chapter 65, testing the spam detector (Project 4) or sentiment analyzer (Project 9) only on examples that closely resemble training data overstates real-world readiness.

### Interview Questions

### Beginner Level

Why might a recruiter value a well-executed classical ML project (like Titanic survival prediction) as much as a deep learning project?

Classical ML projects demonstrate foundational skills — feature engineering, appropriate metric selection, model comparison, and honest evaluation — that are directly transferable and arguably more broadly applicable day-to-day than deep learning expertise alone, especially for tabular business data, which remains extremely common in real industry roles. A poorly justified deep learning project can actually signal weaker judgment than a well-reasoned classical ML one.

Why is accuracy alone insufficient for the Customer Churn Predictor project (Project 5)?

Churn is typically a minority class — most customers don't churn in a given period — so a model predicting "no churn" for everyone could achieve high accuracy while being completely useless for the actual business goal of identifying at-risk customers. ROC-AUC or precision/recall at a chosen threshold are more meaningful metrics under this kind of class imbalance.

### Intermediate Level

Why does Project 9 (Sentiment Analyzer) specifically call for negation-aware preprocessing, and how would you verify it's working correctly?

As covered in Chapter 66, naive stop-word removal often strips negation words ("not," "never"), which can flip a sentence's true sentiment during preprocessing, before the model ever sees it. To verify this is handled correctly, you'd construct specific test cases containing negations (e.g., "not good," "never disappoints") and confirm the preprocessed tokens preserve the negation and that the model's predictions reflect the correct sentiment, rather than relying only on aggregate accuracy which could mask this specific failure mode.

What's the value of Project 8's approach — building an analytics dashboard with no predictive model at all — in an ML engineering portfolio?

It demonstrates that data analysis, visualization, and working with external APIs (yfinance) are core, employable skills independent of modeling — many real "AI/ML" job responsibilities involve exploratory analysis and building tools for others to explore data, not exclusively training models. It also shows comfort with time-series-specific operations (rolling windows, returns calculations) that reappear in many real business contexts.

### Advanced Level

For Project 6 (Movie Recommendation System), why is precision@K a more appropriate evaluation metric than a simple rating-prediction error metric like RMSE?

The actual end-user task is receiving a short list of good recommendations, not receiving accurate rating predictions for every possible movie — a model could have low RMSE on rating prediction while still producing a poor top-N recommendation list (or vice versa), since RMSE weights all rating errors equally regardless of whether they affect what actually gets recommended. Precision@K directly measures what matters operationally: of the top K items recommended, how many were genuinely relevant (e.g., items the user actually rated highly in held-out data) — this connects directly to the ranking-aware evaluation philosophy introduced in Chapter 99.

How would you extend Project 5 (Churn Predictor) to address the business need for actionable insight, not just a churn probability score?

Beyond just producing a churn probability per customer, extend the project with feature importance or SHAP-based explanation for individual predictions, so a retention team understands why a specific customer is flagged as high-risk (e.g., "high monthly charges + short tenure + no long-term contract" versus "poor customer service interactions"), enabling targeted intervention rather than a generic response to all flagged customers. This connects the technical output back to the business metric framing emphasized throughout Chapter 97 — a prediction score alone is rarely the actual deliverable a business needs.

### Practical Exercises

Exercise 1: Complete Project 2 (Titanic) first if starting from scratch — it has the richest feature engineering opportunity of the ten projects for the least data-cleaning overhead, making it an efficient entry point.

Exercise 2: For Project 4 (Spam Detector) and Project 9 (Sentiment Analyzer), deliberately test both with 5 adversarial inputs each (misspellings, sarcasm, unusual phrasing) and document how each model handles them — this is directly useful material for an interview "what are the limitations of your project" question.

Exercise 3: For Project 10 (SQL Dashboard), write at least one query using a window function and one using a CTE, and explain in your own words (connecting back to Chapter 3's SQL material) why each was the right tool for that specific analytical question.

Exercise 4: For Project 7 (Iris EDA), extend the pairplot analysis to identify which single feature is most discriminative between species, and verify this matches which feature the trained Decision Tree splits on first (connecting EDA insight directly to model behavior).

Exercise 5: Choose any three of these ten projects and write the 60-90 second verbal walkthrough for each, following the same practice pattern established in Chapter 65's assignment — building your interview-answer library incrementally, project by project.

### Mini Project: Beginner Project Tracker

Since this chapter is itself a curated list of ten projects, the mini project is a lightweight tracker to manage progress across all ten — reinforcing the study-tracking habit first introduced in Chapter 1's mini project, now applied specifically to portfolio building.

```py
# beginner_project_tracker.py
# Tracks progress, status, and key metrics across this chapter's 10 projects

import json
import os
from datetime import date

PROJECTS = [
    "House Price Prediction (Linear Regression)",
    "Titanic Survival Prediction (Classification)",
    "MNIST Handwritten Digit Recognition",
    "Spam Email Detector",
    "Customer Churn Predictor",
    "Movie Recommendation System (Collaborative Filtering)",
    "Iris Flower Classification with EDA",
    "Stock Price EDA Dashboard",
    "Text Sentiment Analyzer",
    "SQL Analytics Dashboard",
]

TRACKER_FILE = "project_tracker.json"

def load_tracker():
    if os.path.exists(TRACKER_FILE):
        with open(TRACKER_FILE) as f:
            return json.load(f)
    return {name: {"status": "not_started", "metric": None, "notes": "", "date_completed": None}
            for name in PROJECTS}

def save_tracker(tracker):
    with open(TRACKER_FILE, "w") as f:
        json.dump(tracker, f, indent=2)

def update_project(tracker, project_name, status=None, metric=None, notes=None):
    if project_name not in tracker:
        print(f"Unknown project: {project_name}")
        return tracker

    if status:
        tracker[project_name]["status"] = status
        if status == "completed":
            tracker[project_name]["date_completed"] = date.today().isoformat()
    if metric:
        tracker[project_name]["metric"] = metric
    if notes:
        tracker[project_name]["notes"] = notes

    save_tracker(tracker)
    return tracker

def print_progress_report(tracker):
    status_counts = {"not_started": 0, "in_progress": 0, "completed": 0}

    print("\n" + "=" * 70)
    print("  BEGINNER PROJECT PORTFOLIO PROGRESS")
    print("=" * 70)

    for name, info in tracker.items():
        status = info["status"]
        status_counts[status] += 1
        icon = {"not_started": "○", "in_progress": "◐", "completed": "●"}[status]
        metric_str = f" | {info['metric']}" if info["metric"] else ""
        print(f"  {icon} {name}{metric_str}")

    total = len(tracker)
    completed = status_counts["completed"]
    print(f"\n  Progress: {completed}/{total} completed "
          f"({completed/total:.0%})")
    print(f"  In progress: {status_counts['in_progress']} | "
          f"Not started: {status_counts['not_started']}")


def main():
    tracker = load_tracker()

    # Example usage — update as you actually complete projects
    tracker = update_project(tracker, "Titanic Survival Prediction (Classification)",
                              status="completed", metric="F1: 0.81",
                              notes="Random Forest outperformed Logistic Regression")
    tracker = update_project(tracker, "Spam Email Detector",
                              status="in_progress")

    print_progress_report(tracker)


if __name__ == "__main__":
    main()
```

What this project teaches:

- Applying the same persistent-tracking discipline from Chapter 1's mini project to a concrete, multi-week portfolio-building goal

- A practical habit — logging the specific metric achieved per project — that directly feeds into writing accurate, specific resume bullets rather than vague claims

- A reusable pattern extensible to Part 14's intermediate, advanced, and research-level project chapters as you progress through them

### Chapter Summary

- Ten complete beginner projects were specified, spanning regression, classification, NLP, recommendation, analytics, and SQL — deliberately covering breadth across Parts 1-7's foundational material

- Classical ML projects remain highly valuable portfolio evidence, often more so than an unjustified deep learning project on the same tabular-scale problem

- Metric selection must match the problem's actual characteristics — class imbalance (churn, spam) requires precision/recall/ROC-AUC over plain accuracy, and ranking-style problems (recommendation) require precision@K over prediction error metrics

- Not every strong AI/ML portfolio project requires a trained model — Project 8 and Project 10 demonstrate that analytics and SQL fluency are independently valuable, hireable skills

- Each project should be tested against genuinely new/adversarial inputs before being described as "working," and should connect its metric choice explicitly to the underlying business or evaluation question

### Cheat Sheet

Project 1  - House Price Prediction:     Linear/Ridge/Lasso Regression, RMSE/R²
Project 2  - Titanic Survival:            LogReg/DecisionTree/RandomForest, F1/Precision/Recall
Project 3  - MNIST Digits:                Classical baseline vs simple NN, Accuracy
Project 4  - Spam Detector:               TF-IDF + Naive Bayes, Precision/Recall (recall priority)
Project 5  - Customer Churn:              XGBoost + imbalance handling, ROC-AUC
Project 6  - Movie Recommender:           Item-based CF, Precision@K
Project 7  - Iris EDA + Classification:   KNN/DecisionTree/SVM, EDA-focused
Project 8  - Stock EDA Dashboard:         yfinance + Streamlit, no model — analytics-focused
Project 9  - Sentiment Analyzer:          TF-IDF + LogReg/NB, negation-aware preprocessing
Project 10 - SQL Analytics Dashboard:     Window functions + CTEs, no model — SQL-focused

Portfolio checklist per project (same as Chapter 65):
[ ] Clear README with overview, setup, results, limitations
[ ] Correct metric chosen and justified (not just accuracy by default)
[ ] Tested on new/adversarial inputs, not just training-like data
[ ] 60-90 second verbal walkthrough rehearsed

### Revision Notes

- Start-simple principle applies to portfolio projects too — classical ML is often the right, demonstrable choice, not a weaker fallback

- Class imbalance (Projects 4, 5) demands precision/recall/ROC-AUC, not accuracy

- Ranking-style outputs (Project 6) demand precision@K, not prediction error metrics

- Analytics/SQL-only projects (8, 10) are legitimate, valuable portfolio pieces — not every project needs a trained model

- Negation-aware preprocessing (Project 9) is a direct, practical callback to Chapter 66 — worth testing explicitly

- EDA quality (Projects 1, 2, 7) is itself an interview-relevant, demonstrable skill, not just a preliminary step to skip past

### Recommended Free Resources

- Kaggle — House Prices, Titanic, Telco Churn datasets and starter notebooks: https://www.kaggle.com/datasets

- MovieLens Datasets (GroupLens): https://grouplens.org/datasets/movielens/

- UCI Machine Learning Repository — SMS Spam Collection: https://archive.ics.uci.edu/dataset/228/sms+spam+collection

- Chinook Sample Database: https://github.com/lerocha/chinook-database

- yfinance Documentation: https://pypi.org/project/yfinance/

### Assignment

Complete four of the ten projects in this chapter (aim for variety — at least one regression, one classification, one NLP, and either the recommendation or one of the two non-modeling analytics projects), then:

- Use the beginner_project_tracker.py script to log the actual metric achieved for each completed project

- Push all four to GitHub with complete READMEs following the checklist established in Chapter 65

- Write and rehearse the 60-90 second verbal walkthrough for each of the four

- For your NLP project choice (Project 4 or 9), explicitly document at least 2 adversarial test cases and their results in the README's limitations section

- Identify which of the four projects you'd lead with in an interview if only allowed to discuss one, and write 2-3 sentences justifying that choice — directly continuing the practice pattern from Chapter 65's assignment

CHECKPOINT: Current Position: Part 14 → Chapter 102 Complete Next: Part 14 → Chapter 103: Intermediate Projects (10)

Type "Continue" to proceed to Chapter 103.

