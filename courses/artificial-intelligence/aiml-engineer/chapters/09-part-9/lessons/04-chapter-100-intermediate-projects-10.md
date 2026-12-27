---
lesson_id: AIML-ENGINEER-CH09-L04
title: "Intermediate Projects (10)"
chapter_id: AIML-ENGINEER-CH09
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 24
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-100-intermediate-projects-10"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Intermediate Projects (10)

### Learning Objectives

By the end of this chapter you will be able to:

- Build ten intermediate ML/AI projects that combine deep learning, NLP, GenAI, and MLOps basics

- Apply techniques from Parts 8-12 (deep learning, CV, NLP, GenAI, MLOps) to complete, deployable systems

- Recognize the jump in complexity from Chapter 102's classical ML projects to real deep learning and generative AI pipelines

- Structure and document intermediate-complexity projects professionally

- Write resume-ready descriptions calibrated to intermediate-level technical depth

### Introduction

Chapter 102's ten projects proved foundational competence — classical ML, careful evaluation, and honest EDA. This chapter's ten projects raise the bar: real deep learning (fine-tuned CNNs and Transformers), the beginnings of GenAI engineering (RAG, LLM fine-tuning), and the first taste of production concerns (deployment, imbalanced learning at scale). These projects are what typically separate a "promising fresher" portfolio from one that reads as genuinely job-ready for an AI Engineer or ML Engineer role, not just an ML-adjacent internship.

Each project again follows the standard specification format from Chapter 65 and 102: architecture, tech stack, dataset, folder structure, and resume description — but expect each of these to take meaningfully longer (days, not hours) than the Chapter 102 projects.

### Project 11: Face Mask Detection (YOLOv8)

### Overview

A fine-tuned object detection system that identifies whether people in an image are wearing face masks correctly, incorrectly, or not at all — a direct, practical extension of Chapter 62's YOLOv8 material into a genuine multi-class detection fine-tuning task.

### Architecture

Raw images with mask/no-mask/incorrect-mask annotations
      │
YOLOv8 fine-tuning (transfer learning from COCO-pretrained weights)
      │
Evaluation: mAP@0.5, mAP@0.5:0.95, per-class precision/recall
      │
Real-time webcam inference demo (OpenCV + YOLOv8, per Chapter 62)

### Tech Stack

### Dataset

The "Face Mask Detection" dataset (Kaggle) with mask/no-mask/incorrect-mask bounding box annotations — a standard multi-class detection fine-tuning dataset.

### Folder Structure

face_mask_detection/
├── data/
│   └── data.yaml
├── models/
│   └── best.pt
├── src/
│   ├── train.py
│   └── webcam_demo.py
├── requirements.txt
└── README.md

### Resume Description

Fine-tuned YOLOv8 on a custom 3-class face mask detection dataset, achieving [X] mAP@0.5; built a real-time webcam inference demo using OpenCV.

### Project 12: Resume Parser with NER

### Overview

Extract structured information (name, skills, education, experience) from unstructured resume text using Named Entity Recognition — directly building on Chapter 68's classical NER material and Chapter 69's Transformer-based NER, with genuine business relevance (this exact pattern powers real ATS systems).

### Architecture

Raw resume text (PDF -> extracted text)
      │
NER model: spaCy pretrained/fine-tuned, or fine-tuned BERT for custom entities
(entities: NAME, SKILL, EDUCATION, ORGANIZATION, DATE)
      │
Post-processing: structure extracted entities into a JSON schema
      │
Evaluation: entity-level precision/recall against manually labeled test resumes
      │
Simple interface: upload resume PDF -> structured JSON output

### Tech Stack

### Dataset

A small set of manually labeled resumes (10-20, hand-annotated using spaCy's annotation tools or Label Studio) — this project specifically teaches the value of building your own small labeled dataset, a genuinely common real-world task.

### Folder Structure

resume_parser_ner/
├── data/
│   ├── raw_resumes/
│   └── labeled/
├── src/
│   ├── pdf_extraction.py
│   ├── train_ner.py
│   └── parse_resume.py
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a resume parsing system using fine-tuned NER (spaCy/BERT) to extract structured candidate information from unstructured PDF resumes, including custom entity annotation and evaluation on a hand-labeled test set.

### Project 13: PDF Chatbot with RAG (LangChain + ChromaDB)

### Overview

A question-answering system over a user-uploaded PDF, using the complete RAG pipeline from Chapter 76 — this is one of the single highest-value GenAI portfolio projects, since it's the most commonly requested real-world GenAI application pattern.

### Architecture

User uploads PDF
      │
Document loading + chunking (Chapter 76.3-76.4)
      │
Embedding + indexing into ChromaDB (Chapter 75-76)
      │
User question -> retrieve relevant chunks -> augment prompt -> LLM generates answer
      │
Response includes source citations (which chunk/page the answer came from)
      │
Streamlit chat interface

### Tech Stack

### Dataset

No fixed dataset — designed to work with any user-uploaded PDF, which is the actual point of the project.

### Folder Structure

pdf_chatbot_rag/
├── src/
│   ├── document_processing.py
│   ├── rag_pipeline.py
│   └── chat_interface.py
├── chroma_db/
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a RAG-based PDF question-answering chatbot using LangChain and ChromaDB, with source-citation grounding to reduce hallucination; deployed as an interactive Streamlit chat interface.

### Project 14: Fake News Detector (BERT Fine-tuning)

### Overview

A text classification system distinguishing real from fake news articles, using a fine-tuned BERT model — directly reinforcing Chapter 69's Transformer fine-tuning material on a genuinely difficult, high-stakes classification task.

### Architecture

Labeled news articles (real/fake)
      │
Tokenization (BERT tokenizer, Chapter 69)
      │
Fine-tune pretrained BERT for binary classification
      │
Evaluation: Accuracy, F1, confusion matrix; compare against a TF-IDF + Logistic
Regression baseline to explicitly quantify the fine-tuning improvement
      │
Error analysis: which articles are misclassified, and what patterns emerge

### Tech Stack

### Dataset

The "Fake and Real News Dataset" (Kaggle) — a well-labeled, commonly used dataset for this exact task.

### Folder Structure

fake_news_detector/
├── data/
├── src/
│   ├── baseline_tfidf.py
│   ├── finetune_bert.py
│   └── error_analysis.py
├── models/
├── requirements.txt
└── README.md

### Resume Description

Fine-tuned BERT for fake news classification, improving F1-score by [X] points over a TF-IDF + Logistic Regression baseline; conducted systematic error analysis to characterize remaining failure modes.

### Project 15: Credit Card Fraud Detection (Imbalanced Learning)

### Overview

A focused, technically rigorous project on extreme class imbalance — directly implementing the precision/recall-over-accuracy principles from Chapter 101's fraud detection system design material, at project scale with a real, famously imbalanced dataset (fraud is ~0.17% of transactions).

### Architecture

Transaction data (extremely imbalanced: ~0.17% fraud)
      │
Compare imbalance handling strategies:
  - Class weighting
  - SMOTE oversampling
  - Undersampling
  - No handling (baseline, to show why it matters)
      │
Train: Logistic Regression, Random Forest, XGBoost across each strategy
      │
Evaluation: Precision-Recall AUC (NOT ROC-AUC alone — PR-AUC is more
informative under extreme imbalance), confusion matrix at a chosen threshold
      │
Threshold tuning analysis: cost-sensitive threshold selection

### Tech Stack

### Dataset

The "Credit Card Fraud Detection" dataset (Kaggle, ULB) — the standard, famously imbalanced dataset for this exact problem.

### Folder Structure

credit_card_fraud_detection/
├── data/
├── notebooks/
│   └── imbalance_strategy_comparison.ipynb
├── src/
│   ├── train_strategies.py
│   └── threshold_analysis.py
├── requirements.txt
└── README.md

### Resume Description

Built and compared multiple class-imbalance handling strategies (SMOTE, class weighting, undersampling) for credit card fraud detection, evaluating with Precision-Recall AUC and cost-sensitive threshold tuning rather than misleading accuracy metrics.

### Project 16: Image Caption Generator (CNN + LSTM)

### Overview

Generate natural-language captions for images by combining a CNN image encoder with an LSTM text decoder — a classic architecture that bridges Chapter 55's CNNs and Chapter 56's RNN/LSTM material, and a direct conceptual precursor to Chapter 64's BLIP material.

### Architecture

Image -> Pretrained CNN (e.g., ResNet, frozen) -> Image feature vector
                                                         │
                                              Fed as initial hidden state
                                                         │
                                    LSTM Decoder (generates caption word by word,
                                    same autoregressive pattern as Chapter 56)
                                                         │
                                              Generated caption text

### Tech Stack

### Dataset

Flickr8k — a smaller, more tractable captioning dataset than MS-COCO, well-suited to a project of this scope without requiring massive compute.

### Folder Structure

image_caption_generator/
├── data/
│   ├── images/
│   └── captions.txt
├── src/
│   ├── build_vocab.py
│   ├── model.py           # CNN encoder + LSTM decoder
│   ├── train.py
│   └── generate_caption.py
├── requirements.txt
└── README.md

### Resume Description

Built an image captioning system combining a frozen pretrained CNN encoder with an LSTM decoder, trained on Flickr8k to generate natural-language image descriptions; evaluated using BLEU score.

### Project 17: ML Model Deployment API (FastAPI + Docker)

### Overview

Take any previously trained model (a strong candidate: Project 5's churn predictor, or a new simple model) and build a complete, professional deployment layer around it — the direct, project-scale application of Chapter 90 and Chapter 88's material, distinct from the earlier projects by focusing entirely on the serving engineering, not the modeling.

### Architecture

Trained model (.pkl or similar)
      │
FastAPI service:
  - /predict endpoint with Pydantic request/response validation
  - /health endpoint
  - Proper error handling (malformed input, out-of-range values)
      │
Automated tests (pytest + FastAPI TestClient)
      │
Dockerfile + docker-compose
      │
API documentation (auto-generated via FastAPI's Swagger/OpenAPI)

### Tech Stack

### Dataset

Reuses a model from an earlier project (Project 5's churn model is a strong fit) — the focus here is deployment engineering, not new modeling work.

### Folder Structure

ml_model_deployment_api/
├── app/
│   ├── main.py
│   ├── schemas.py
│   └── model_loader.py
├── models/
├── tests/
│   └── test_api.py
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
└── README.md

### Resume Description

Built a production-style FastAPI deployment layer for a trained ML model, with Pydantic input validation, automated pytest test coverage, and Docker containerization — bridging model development and production serving.

### Project 18: Time Series Sales Forecasting

### Overview

Forecast future sales/demand from historical time series data — a genuinely distinct problem type from the classification/regression projects earlier in this chapter, requiring specific handling of temporal structure, seasonality, and trend.

### Architecture

Historical sales time series (daily/weekly, with seasonality)
      │
Time series decomposition: trend, seasonality, residual
      │
Compare forecasting approaches:
  - Classical: ARIMA / SARIMA (statistical baseline)
  - ML: XGBoost with engineered lag/rolling features
  - Deep learning: simple LSTM (Chapter 56) for comparison
      │
Evaluation: MAPE, RMSE on a held-out FUTURE time period (never a random
split — time series requires chronological train/test splitting)
      │
Forecast visualization with confidence intervals

### Tech Stack

### Dataset

The "Store Sales - Time Series Forecasting" dataset (Kaggle) or the classic Walmart sales forecasting dataset — both provide genuine seasonality and multiple store/product series to forecast.

### Folder Structure

sales_forecasting/
├── data/
├── src/
│   ├── decomposition.py
│   ├── arima_baseline.py
│   ├── xgboost_forecast.py
│   └── lstm_forecast.py
├── requirements.txt
└── README.md

### Resume Description

Built and compared three sales forecasting approaches (SARIMA, feature-engineered XGBoost, LSTM) on retail time series data, evaluating with MAPE on a chronologically held-out test period.

### Critical Note on Time Series Evaluation

Unlike every other project in this chapter, a random train/test split is a serious methodological error here — it would let the model "see the future" during training via nearby time points, producing deceptively good but meaningless offline metrics. Always split chronologically: train on earlier periods, test on a later, held-out period.

### Project 19: Customer Segmentation with Clustering

### Overview

An unsupervised learning project — segment customers into meaningful groups based on purchasing behavior, using clustering techniques from Chapter 5, with business-relevant interpretation of the resulting segments rather than treating clustering as purely a technical exercise.

### Architecture

Customer transaction/behavior data (recency, frequency, monetary value — RFM)
      │
Feature engineering: RFM metrics, scaling
      │
Determine optimal cluster count: elbow method, silhouette score
      │
K-Means clustering (+ comparison with hierarchical clustering)
      │
Cluster interpretation: profile each segment (e.g., "high-value loyal
customers," "at-risk churning customers," "new/low-engagement customers")
      │
Visualization: PCA-reduced 2D cluster plot, per-segment behavior summary

### Tech Stack

### Dataset

The "Online Retail" dataset (UCI) — real e-commerce transaction data well-suited to RFM-based customer segmentation.

### Folder Structure

customer_segmentation/
├── data/
├── src/
│   ├── rfm_features.py
│   ├── clustering.py
│   └── segment_profiling.py
├── notebooks/
│   └── cluster_visualization.ipynb
├── requirements.txt
└── README.md

### Resume Description

Segmented e-commerce customers into actionable groups using RFM feature engineering and K-Means clustering, with silhouette-score-validated cluster selection and business-interpretable segment profiling.

### Project 20: AI Code Review Assistant

### Overview

An LLM-powered tool that reviews code diffs/snippets and provides structured feedback (bugs, style issues, potential improvements) — a genuinely practical GenAI application that directly previews the prompt engineering and structured output techniques from Part 11, ahead of the deeper GenAI projects in Chapter 84.

### Architecture

User submits a code snippet/diff
      │
Prompt engineering: structured system prompt instructing the LLM to
review for specific categories (bugs, style, security, performance)
      │
LLM call with structured output (JSON schema: list of issues,
each with severity, line reference, explanation)
      │
Parse and display results in a structured, readable format
      │
(Optional) Compare LLM review against static analysis tool (e.g., pylint)
output for the same code, to see where they agree/disagree

### Tech Stack

### Dataset

No training dataset needed — this project is entirely prompt-engineering and application-layer work, testable immediately with your own or open-source code snippets.

### Implementation Sketch

```py
# code_review_assistant.py
import json
from openai import OpenAI

client = OpenAI()

REVIEW_SYSTEM_PROMPT = """You are a senior software engineer conducting a code review.
Analyze the provided code for: bugs, style issues, security concerns, and performance improvements.

Respond ONLY with valid JSON in this exact format:
{
  "issues": [
    {"category": "bug|style|security|performance", "severity": "low|medium|high",
     "line_reference": "approximate location or line number", "description": "clear explanation"}
  ],
  "overall_assessment": "brief summary"
}"""

def review_code(code_snippet, language="python"):
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": REVIEW_SYSTEM_PROMPT},
            {"role": "user", "content": f"Language: {language}\n\nCode:\n{code_snippet}"}
        ],
        temperature=0.2,
        response_format={"type": "json_object"}
    )
    return json.loads(response.choices[0].message.content)


sample_code = """
def calculate_average(numbers):
    total = 0
    for i in range(len(numbers)):
        total += numbers[i]
    return total / len(numbers)
"""

result = review_code(sample_code)
print(json.dumps(result, indent=2))
# Expect the LLM to flag: no handling of empty list (bug/division by zero),
# and suggest using sum(numbers) instead of manual loop (style/performance)
```

### Folder Structure

ai_code_review_assistant/
├── src/
│   ├── review_engine.py
│   └── static_analysis_compare.py
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built an LLM-powered code review assistant using structured prompt engineering and JSON schema-constrained outputs, categorizing issues by type and severity; benchmarked against static analysis tools for comparison.

### Common Mistakes Across All Ten Projects

Underestimating the time these projects take relative to Chapter 102's beginner tier. Fine-tuning BERT (Project 14) or building a working RAG pipeline (Project 13) genuinely takes days, not hours — budget accordingly rather than rushing and shipping something shallow.

Skipping baseline comparisons. Projects 14 (fake news) and 18 (forecasting) specifically call for baseline comparisons (TF-IDF+LogReg, ARIMA) — without them, a claimed improvement from fine-tuning/deep learning has no reference point, weakening the project's evidentiary value.

Using a random train/test split on time series data (Project 18). This is called out explicitly because it's one of the most common and misleading beginner-to-intermediate mistakes — it silently invalidates the entire evaluation.

For Project 15 (fraud), reporting accuracy or even ROC-AUC as the headline metric. Under ~0.17% class imbalance, Precision-Recall AUC is the metric that actually reflects performance meaningfully — leading with accuracy here signals a specific, checkable gap in understanding.

Treating Project 20 (Code Review Assistant) as "just calling an API." The actual skill being demonstrated is structured prompt engineering and reliable output parsing — a thin wrapper with no thoughtful prompt design or output validation undersells the project significantly.

### Interview Questions

### Beginner Level

Why does Project 15 (Credit Card Fraud) specifically require Precision-Recall AUC instead of ROC-AUC as the primary metric?

Under extreme class imbalance (fraud is roughly 0.17% of transactions), ROC-AUC can look deceptively high because it's influenced by the large number of true negatives (correctly identified non-fraud), which dominate the class distribution and are relatively easy to get right. Precision-Recall AUC focuses specifically on the positive (minority, fraud) class's performance, making it far more sensitive to — and honest about — how well the model actually identifies fraud, which is the metric that matters for this specific business problem.

Why is a chronological train/test split mandatory for Project 18 (Sales Forecasting) but not for most of the other projects in this chapter?

Time series data has temporal dependency — a random split would allow data points from "the future" (relative to other training points) to leak into training, letting the model implicitly learn from information it wouldn't actually have access to at prediction time in a real deployment. A chronological split (train on earlier data, test on a later held-out period) accurately simulates the real-world forecasting scenario: predicting the future using only the past.

### Intermediate Level

In Project 16 (Image Captioning), why is the CNN encoder typically frozen rather than fine-tuned end-to-end with the LSTM decoder?

Freezing the pretrained CNN (using it purely as a fixed feature extractor, per Chapter 61's feature extraction strategy) significantly reduces the number of trainable parameters and computational cost, which matters given a dataset like Flickr8k is relatively small — fine-tuning the full CNN end-to-end on a small dataset risks overfitting and requires substantially more compute and training time than the captioning task's scope typically justifies for a project of this size.

Why does Project 20 (Code Review Assistant) specify a strict JSON output schema in the prompt rather than allowing free-form text review?

A free-form text review is difficult to parse reliably and can't be consistently rendered in a structured UI, aggregated, or compared programmatically against static analysis tool output. Constraining the LLM's output to a specific JSON schema (using structured output features, per Chapter 74) makes the output reliably parseable and directly usable by downstream application logic, which is what separates a genuinely usable application from a chat-window demo.

### Advanced Level

For Project 13 (PDF Chatbot), why does including source citations matter beyond just being a "nice to have" feature?

Source citations directly address the hallucination risk inherent to LLM-generated answers (covered throughout Part 11) — without them, a user has no way to verify whether a generated answer is actually grounded in the source document or is a plausible-sounding fabrication. Citations make the system's outputs auditable and trustworthy, which is often the deciding factor in whether a RAG application is usable in any real (especially professional/legal/medical) context, not just a demo.

How would you extend Project 15's imbalance-handling comparison to determine which strategy (SMOTE, class weighting, undersampling) is actually best for a specific deployment scenario, rather than just reporting which had the highest PR-AUC?

The "best" strategy depends on the deployment context beyond a single aggregate metric — you'd want to examine the full precision-recall curve (not just the AUC summary) to understand the trade-off at the specific operating threshold relevant to the business (e.g., what precision is achievable at the recall level the fraud review team can actually handle), check whether SMOTE's synthetic oversampling introduces any unrealistic synthetic transaction patterns that could mislead the model in ways undersampling or class weighting wouldn't, and validate any candidate strategy's performance stability across multiple random seeds/cross-validation folds, since imbalanced-data evaluation can be noisier and more seed-sensitive than balanced-data evaluation — connecting the model comparison directly back to the three-tier decision routing and threshold-tuning discussion from Chapter 101.

### Practical Exercises

Exercise 1: For Project 17 (Deployment API), deliberately send malformed and out-of-range requests to your /predict endpoint and verify FastAPI's Pydantic validation catches them with clear error messages before they ever reach the model.

Exercise 2: For Project 14 (Fake News), after fine-tuning BERT, run the TF-IDF + Logistic Regression baseline on the exact same test set and report both F1 scores side by side in your README — quantifying the fine-tuning improvement explicitly rather than just describing it.

Exercise 3: For Project 19 (Customer Segmentation), after clustering, write a one-paragraph business-facing "profile" for each discovered segment, as if presenting to a marketing team — practicing the technical-to-business translation skill emphasized throughout Chapter 97 and 101.

Exercise 4: For Project 13 (PDF Chatbot), test it with a question the PDF does NOT contain an answer to, and verify the system correctly indicates it doesn't know rather than hallucinating a plausible-sounding but ungrounded answer.

Exercise 5: Choose any two projects from this chapter and identify, in writing, which specific chapter(s) from Parts 8-12 each project most directly reinforces — building explicit connective tissue between your portfolio and the handbook's technical material for interview storytelling.

### Mini Project: Intermediate Project Complexity Estimator

Since this chapter's projects vary significantly in required time and prerequisite knowledge, the mini project is a planning tool to help sequence which of the ten to tackle first based on your current skill gaps.

```py
# project_complexity_estimator.py
# Helps prioritize which of Chapter 103's ten projects to tackle first,
# based on estimated time investment and prerequisite chapter dependencies

PROJECTS = {
    "Face Mask Detection (YOLOv8)": {
        "est_hours": (8, 15), "prerequisites": ["Chapter 62"], "difficulty": 3,
    },
    "Resume Parser with NER": {
        "est_hours": (10, 20), "prerequisites": ["Chapter 68", "Chapter 69"], "difficulty": 4,
    },
    "PDF Chatbot with RAG": {
        "est_hours": (10, 18), "prerequisites": ["Chapter 76", "Chapter 77"], "difficulty": 3,
    },
    "Fake News Detector (BERT)": {
        "est_hours": (8, 16), "prerequisites": ["Chapter 69"], "difficulty": 4,
    },
    "Credit Card Fraud Detection": {
        "est_hours": (6, 12), "prerequisites": ["Chapter 5"], "difficulty": 3,
    },
    "Image Caption Generator (CNN+LSTM)": {
        "est_hours": (12, 22), "prerequisites": ["Chapter 55", "Chapter 56"], "difficulty": 5,
    },
    "ML Model Deployment API": {
        "est_hours": (6, 12), "prerequisites": ["Chapter 90", "Chapter 88"], "difficulty": 2,
    },
    "Time Series Sales Forecasting": {
        "est_hours": (10, 18), "prerequisites": ["Chapter 5", "Chapter 56"], "difficulty": 4,
    },
    "Customer Segmentation with Clustering": {
        "est_hours": (6, 12), "prerequisites": ["Chapter 5"], "difficulty": 2,
    },
    "AI Code Review Assistant": {
        "est_hours": (6, 10), "prerequisites": ["Chapter 73", "Chapter 74"], "difficulty": 3,
    },
}


def recommend_order(completed_chapters, max_difficulty=5):
    """Recommends projects sorted by feasibility given completed prerequisite chapters"""
    ready_projects = []
    blocked_projects = []

    for name, info in PROJECTS.items():
        missing = [p for p in info["prerequisites"] if p not in completed_chapters]
        if not missing and info["difficulty"] <= max_difficulty:
            ready_projects.append((name, info))
        else:
            blocked_projects.append((name, info, missing))

    ready_projects.sort(key=lambda x: (x[1]["difficulty"], x[1]["est_hours"][0]))

    print("=" * 70)
    print("  READY TO START (prerequisites met, sorted by increasing difficulty)")
    print("=" * 70)
    for name, info in ready_projects:
        hours_range = f"{info['est_hours'][0]}-{info['est_hours'][1]}h"
        print(f"  [Difficulty {info['difficulty']}/5] {name} (~{hours_range})")

    if blocked_projects:
        print("\n" + "=" * 70)
        print("  BLOCKED (missing prerequisites)")
        print("=" * 70)
        for name, info, missing in blocked_projects:
            print(f"  {name} — needs: {', '.join(missing)}")

    total_min_hours = sum(info["est_hours"][0] for _, info in ready_projects)
    total_max_hours = sum(info["est_hours"][1] for _, info in ready_projects)
    print(f"\nTotal estimated time for all ready projects: "
          f"{total_min_hours}-{total_max_hours} hours")


def main():
    # Example: someone who has completed through Part 10 (NLP) plus some MLOps basics
    completed_chapters = ["Chapter 5", "Chapter 55", "Chapter 56", "Chapter 62",
                           "Chapter 68", "Chapter 69", "Chapter 90", "Chapter 88"]

    recommend_order(completed_chapters, max_difficulty=4)


if __name__ == "__main__":
    main()
```

What this project teaches:

- Explicit, honest time estimation as a planning skill — a habit worth carrying into real sprint/project planning in industry

- Making prerequisite dependencies between portfolio projects and handbook chapters concrete and queryable, not just implied

- A directly reusable pattern for planning Chapter 104 and 105's even more demanding advanced and research-level projects later in this Part

### Chapter Summary

- Ten intermediate projects were specified, spanning fine-tuned deep learning (YOLOv8, BERT), GenAI application engineering (RAG chatbot, code review assistant), and production/MLOps basics (deployment API)

- These projects require meaningfully more time investment than Chapter 102's beginner tier and assume solid foundational competence already demonstrated

- Baseline comparisons (TF-IDF vs BERT, ARIMA vs XGBoost vs LSTM) are essential for credibly demonstrating the value of more complex techniques, not optional polish

- Time series forecasting requires chronological (never random) train/test splitting — a critical, commonly-violated methodological rule

- Extreme class imbalance (credit card fraud) requires Precision-Recall AUC, not ROC-AUC or accuracy, as the primary evaluation metric

- GenAI application projects (RAG chatbot, code review assistant) are evaluated as much on prompt engineering rigor and structured output reliability as on raw model capability

- This tier of projects is what typically distinguishes a genuinely AI-Engineer-ready portfolio from a purely ML-fundamentals-focused one

### Cheat Sheet

Project 11 - Face Mask Detection:        YOLOv8 fine-tuning, mAP@0.5
Project 12 - Resume Parser NER:          spaCy/BERT NER, entity-level P/R
Project 13 - PDF Chatbot RAG:            LangChain+ChromaDB, source citations
Project 14 - Fake News Detector:         Fine-tuned BERT vs TF-IDF+LogReg baseline
Project 15 - Credit Card Fraud:          SMOTE/weighting/undersampling, PR-AUC
Project 16 - Image Caption Generator:    Frozen CNN + LSTM decoder, BLEU score
Project 17 - ML Deployment API:          FastAPI+Pydantic+Docker+pytest
Project 18 - Sales Forecasting:          SARIMA vs XGBoost vs LSTM, chronological split
Project 19 - Customer Segmentation:      RFM + K-Means, silhouette score, business profiling
Project 20 - AI Code Review Assistant:   Structured prompt engineering, JSON schema output

Critical rules this tier reinforces:
[ ] Time series -> chronological split, never random
[ ] Extreme imbalance -> PR-AUC, never accuracy/ROC-AUC alone
[ ] Complex model claims -> always paired with a baseline comparison
[ ] RAG systems -> always include source citations
[ ] LLM app projects -> structured output, not free-form text parsing

### Revision Notes

- This tier assumes Parts 8-12 competence — deep learning, NLP, GenAI, and MLOps basics all get applied, not just classical ML

- Baseline comparisons are what make a "fine-tuned X" claim credible — always report both numbers

- Chronological splitting for time series is one of the most commonly violated rules at this skill level — treat it as non-negotiable

- PR-AUC over ROC-AUC/accuracy under extreme imbalance is a direct, testable interview knowledge check

- RAG projects without source citations undersell the project's actual engineering rigor

- Structured/JSON-constrained LLM outputs separate real application engineering from a thin API-calling demo

- Budget realistic time (days, not hours) for this tier — rushing produces shallow versions of genuinely valuable projects

### Recommended Free Resources

- Kaggle — Face Mask Detection, Fake and Real News, Credit Card Fraud datasets: https://www.kaggle.com/datasets

- Flickr8k Dataset (image captioning): https://www.kaggle.com/datasets/adityajn105/flickr8k

- HuggingFace — Fine-tuning BERT tutorial: https://huggingface.co/docs/transformers/training

- statsmodels — SARIMA documentation: https://www.statsmodels.org/stable/generated/statsmodels.tsa.statespace.sarimax.SARIMAX.html

- imbalanced-learn Documentation: https://imbalanced-learn.org

- UCI — Online Retail Dataset: https://archive.ics.uci.edu/dataset/352/online+retail

### Assignment

Complete three of the ten projects in this chapter (recommend: one deep learning/CV project, one GenAI project, and one MLOps/deployment or forecasting project for breadth), then:

- Run the project_complexity_estimator.py tool against your own completed chapter list to verify your project choices matched your actual prerequisite readiness

- For your chosen deep learning project, explicitly document the baseline comparison numbers (classical ML or simpler architecture) alongside your final results in the README

- Push all three to GitHub with complete READMEs, following the same checklist established in Chapters 65 and 102

- Write and rehearse the 60-90 second verbal walkthrough for each of the three, specifically practicing how you'd explain one non-trivial technical trade-off you made in each project (e.g., why you froze the CNN in Project 16, why you chose SMOTE over class weighting in Project 15)

- Write a short paragraph connecting all three completed projects into a coherent portfolio narrative — how do they collectively demonstrate readiness for an AI Engineer or ML Engineer role, not just three disconnected exercises?

CHECKPOINT: Current Position: Part 14 → Chapter 103 Complete Next: Part 14 → Chapter 104: Advanced Projects (10)

Type "Continue" to proceed to Chapter 104.

