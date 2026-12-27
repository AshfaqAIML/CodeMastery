---
lesson_id: AIML-ENGINEER-CH09-L02
title: "Other ML System Design Cases"
chapter_id: AIML-ENGINEER-CH09
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 32
order: 2
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-98-other-ml-system-design-cases"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Other ML System Design Cases

### Learning Objectives

By the end of this chapter you will be able to:

- Design a fraud detection system with appropriate handling of extreme class imbalance and label delay

- Design a content moderation system balancing precision, recall, and human review capacity

- Understand the layered architecture of an autonomous driving ML stack at a conceptual level

- Design a real-time anomaly detection system for streaming data

- Design a multi-modal AI system combining vision, text, and structured signals

- Apply Chapter 97's framework fluently across genuinely novel, unrehearsed system design prompts

### Introduction

Chapters 98-100 went deep on three of the most commonly asked ML system design topics — recommendation, search, and RAG — because they appear disproportionately often in interviews and have well-established architectural patterns. But real interviews (and real jobs) don't limit themselves to these three. This chapter covers five more system types that appear regularly: fraud detection, content moderation, autonomous driving perception, real-time anomaly detection, and multi-modal systems.

The goal here is different from the previous three chapters: rather than building one deep architectural pattern per topic, this chapter demonstrates that the same Chapter 97 framework — applied with genuine reasoning about each domain's specific constraints — handles genuinely novel prompts you haven't specifically rehearsed. That adaptability, not memorized architectures, is what these interviews are actually testing.

### Fraud Detection System

### Why Fraud Detection Is a Distinct Design Problem

Fraud detection has three characteristics that make it meaningfully different from a typical classification problem: extreme class imbalance (fraud is often well under 1% of transactions), adversarial dynamics (fraudsters actively adapt to evade whatever the current model catches, unlike a static data distribution), and asymmetric, business-defined costs (a missed fraud case and a wrongly blocked legitimate customer have very different, and context-dependent, costs).

### Applying the Framework

Requirements. Real-time decisioning is often required (approve/decline before the transaction completes), typically under a 100-300ms budget. Clarify: what's the transaction volume, what payment types are covered, and critically — what happens after a "flag" (auto-decline, or route to human review)?

Success Metrics. Business metric: net financial impact (fraud losses prevented minus cost of false-positive customer friction and lost legitimate revenue). ML metric: precision-recall trade-off at a specific, business-chosen operating threshold — not a single "accuracy" number, which is nearly meaningless under 1% class imbalance (a model that predicts "not fraud" for everything achieves 99%+ accuracy while being completely useless).

Data Strategy. The central data challenge is label delay — confirmed fraud (via chargeback) often isn't known for weeks. This means the most recent transactions are effectively unlabeled at training time, and a naive time-based train/test split can leak information if not handled carefully (a transaction confirmed as fraud 3 weeks after the fact needs to be attributed back to its original transaction time, not the confirmation time, when constructing training windows).

```py
def handle_label_delay_in_training_split(transactions, confirmation_delay_days=21):
    """
    Illustrates the core data strategy challenge: only include transactions
    old enough that their fraud/not-fraud label has had time to be confirmed.
    """
    import datetime
    cutoff_date = datetime.date.today() - datetime.timedelta(days=confirmation_delay_days)

    # Only transactions before the cutoff have had enough time for labels to stabilize
    labelable_transactions = [t for t in transactions if t["transaction_date"] < cutoff_date]
    still_pending = [t for t in transactions if t["transaction_date"] >= cutoff_date]

    print(f"Usable for training: {len(labelable_transactions)}")
    print(f"Still pending label confirmation: {len(still_pending)}")
    return labelable_transactions, still_pending
```

Model Selection. Start with gradient-boosted trees (XGBoost/LightGBM) on engineered features — transaction velocity (count/sum of transactions in the last N minutes for this account), device/location consistency with account history, merchant risk category. Gradient boosting is favored here for the same reasons outlined in Chapter 97: strong performance on tabular data, reasonable training speed, and better interpretability than a deep model for a domain where flagged decisions may require human justification. Class imbalance is typically handled via class weighting, SMOTE-style oversampling, or simply choosing an appropriately imbalance-robust evaluation threshold rather than resampling at all.

System Architecture.

Real-time Feature Computation:
  - Some features need sub-second computation (transaction velocity
    in the last 5 minutes) -> requires a low-latency feature store
    with streaming updates, not a nightly batch job

Model Serving:
  - Strict latency SLA (Chapter 90's FastAPI patterns) — model must
    return a decision before the payment can complete

Decision Routing:
  - High-confidence fraud -> auto-decline
  - High-confidence legitimate -> auto-approve
  - Ambiguous/borderline score -> route to human review queue
    (this three-way split is the standard resolution to the
    precision/recall trade-off — see below)

Feedback Loop:
  - Confirmed fraud (delayed, weeks later) feeds back into training data
  - Human review decisions also feed back — a valuable additional label source

Scalability & Trade-offs. The precision/recall trade-off is explicitly a business decision here, not a technical one: the three-way decision split (auto-approve / human review / auto-decline) lets the business tune how aggressively to flag borderline cases based on human review team capacity, rather than forcing a single binary threshold.

Monitoring. Given the adversarial nature of fraud, drift detection (Chapter 94) must run more aggressively than in typical ML systems — fraud patterns evolve deliberately to evade the current model, unlike typical data drift, which is usually incidental rather than adversarial. This motivates a shorter monitoring/retraining cycle than most other ML systems.

### Content Moderation System

### The Core Tension

Content moderation systems must balance precision (don't wrongly remove legitimate content — a major user trust and free-expression concern) against recall (don't miss genuinely harmful content — a safety and liability concern), while operating at a scale where human review of every single piece of content is impossible.

### Applying the Framework

Requirements. Clarify: what content types (text, image, video)? What harm categories (spam, harassment, graphic violence, misinformation — each may need a different model/approach)? What's the acceptable latency (pre-publish blocking requires near-real-time; post-publish review can tolerate more delay)?

Success Metrics. Business/safety metric: reduction in user-reported harmful content, platform trust/safety scores, regulatory compliance. ML metric: precision and recall tracked separately per harm category, since a single blended metric hides important differences (a model might excellently catch spam while badly missing graphic violence, and averaging those together obscures the actual gap).

Data Strategy. Labeled training data typically comes from a combination of human moderator decisions (high quality, expensive, limited volume) and user reports (higher volume, noisier — many reports are themselves bad-faith or mistaken). A critical consideration: harm categories evolve over time (new slang, new evasion tactics, new forms of harmful content), meaning this is a domain requiring continuous retraining, not a "train once" problem.

Model Selection. Typically a multi-stage system rather than one model: a fast, cheap first-pass classifier (or even keyword/rule-based filters) catches obvious/high-confidence cases automatically, while a more expensive model or human review handles ambiguous cases. For text, this often builds on the classification techniques from Chapter 70; for images, on the classification pipeline from Chapter 61.

Content submitted
      │
Fast, cheap filters (keyword lists, hash-matching against known
harmful content, simple classifier) — catches obvious cases instantly
      │
   High confidence?
      │           │
     Yes          No (ambiguous)
      │           │
Auto-action    More expensive model (e.g., fine-tuned classifier,
(remove/allow)  or a multimodal model for image+caption context)
                     │
                Still ambiguous?
                     │           │
                    Yes          No
                     │           │
              Human review    Auto-action based on model confidence
              queue (final,
              authoritative
              decision)

System Architecture. The layered "fast filter → model → human review" cascade above is the standard architectural pattern — it exists specifically to route the vast majority of clearly-obvious content through cheap, fast paths, reserving expensive human review capacity for the genuinely ambiguous fraction, which is almost always a small percentage of total volume despite requiring most of the design attention.

Scalability & Trade-offs. Precision vs. recall is explicitly tunable per harm category and per confidence threshold — a platform might set a much lower auto-removal threshold (higher recall, accepting more false positives) for categories with severe safety implications (e.g., content facilitating real-world violence) than for lower-stakes categories (e.g., mild spam), reflecting that the cost of a false negative varies dramatically by category.

Monitoring. Track precision/recall per category over time (since harm patterns evolve, degradation can be category-specific), monitor human reviewer queue depth and latency (a backlog indicates either a capacity problem or a sudden shift in content patterns overwhelming the auto-classification layer), and track appeal/reversal rates (a proxy for false-positive rate, since users appeal wrongly-removed legitimate content).

### Autonomous Driving ML Stack

### Why This Is Presented Conceptually, Not Deeply

Full autonomous driving perception is one of the most complex ML systems in existence, spanning multiple specialized subsystems that could each be its own chapter. This section covers the architectural shape at a level sufficient for interview discussion, not implementation depth.

### The Layered Perception-to-Action Pipeline

Sensor Input (cameras, LiDAR, radar, ultrasonic — sensor fusion)
      │
Perception Layer:
  - Object Detection (Chapter 62) — other vehicles, pedestrians, cyclists
  - Semantic Segmentation (Chapter 63) — drivable surface, lane markings
  - Depth Estimation — distance to detected objects
      │
Tracking Layer:
  - Associate detections across frames into consistent object tracks
  - Predict object trajectories (where is that pedestrian likely heading?)
      │
Prediction Layer:
  - Predict other agents' future behavior (will that car change lanes?)
      │
Planning Layer:
  - Decide the vehicle's own trajectory given predicted surroundings
      │
Control Layer:
  - Translate planned trajectory into actual steering/acceleration/braking

### Key Design Considerations Worth Naming in an Interview

Sensor fusion redundancy. Cameras, LiDAR, and radar have different failure modes (cameras struggle in poor lighting/weather; radar handles adverse weather better but has lower resolution) — combining them provides redundancy that no single sensor type alone can match, directly analogous to the multimodal fusion concept from Chapter 64, applied to safety-critical redundancy rather than representation richness.

Latency is a hard safety constraint, not a UX preference. Unlike a recommendation system where a slow response degrades experience, a slow perception-to-control loop in an autonomous vehicle is a safety failure — this fundamentally shapes model selection toward efficient architectures (connecting back to Chapter 61's EfficientNet-style efficiency discussion) even at some accuracy cost.

The long tail of rare, safety-critical scenarios. The hardest part of this system isn't the common case (clear road, normal traffic) — it's rare edge cases (unusual object on the road, unexpected pedestrian behavior, sensor degradation) that are, by definition, underrepresented in training data. This motivates simulation-based training augmentation and deliberate, targeted data collection for known edge-case categories, rather than relying purely on naturally collected driving data.

Extreme evaluation rigor before deployment. Given the safety stakes, this domain requires evaluation practices far beyond typical ML systems — extensive simulation testing, staged rollout with safety drivers, and formal verification approaches for at least some subsystems — reflecting that the cost of a false negative (missing a pedestrian) is categorically different from a typical ML system's cost of an error.

### Real-Time Anomaly Detection

### The Core Design Problem

Real-time anomaly detection systems (used for infrastructure monitoring, industrial sensors, network security, fraud alerting) must flag unusual patterns in streaming data as they happen, typically with very few or zero labeled examples of what "anomalous" actually looks like — since anomalies are, by definition, rare and often previously unseen.

### Applying the Framework

Requirements. Clarify: what's the data stream (server metrics, sensor readings, network traffic)? What's the acceptable detection latency (seconds for critical infrastructure, minutes for less time-sensitive monitoring)? Is there any labeled anomaly data at all, or is this a purely unsupervised problem?

Success Metrics. Business metric: reduced downtime/incident response time, reduced false alarm fatigue for the on-call team. ML metric: precision/recall on known historical incidents, but with explicit awareness that unlabeled anomaly detection has no clean way to measure recall on genuinely novel anomaly types.

Data Strategy. This is usually a scenario with abundant "normal" data and scarce or absent labeled "anomalous" data — directly connecting back to the autoencoder-based anomaly detection approach from Chapter 57: train a model to reconstruct normal patterns well, then flag high reconstruction error as anomalous, without needing labeled anomaly examples at all.

Model Selection. Common approaches, roughly in increasing complexity: statistical thresholding (flag values beyond N standard deviations from a rolling mean — simple, interpretable, a strong baseline), classical unsupervised methods (Isolation Forest, clustering-based outlier detection), and autoencoder-based reconstruction error (Chapter 57) for more complex, high-dimensional data (e.g., multivariate sensor readings, not just a single metric).

```py
import numpy as np

def statistical_anomaly_detection(stream_values, window_size=50, threshold_std=3):
    """
    The simplest, often-first-choice baseline: rolling statistical thresholding.
    Always propose this before a more complex model — same 'start simple' 
    principle from Chapter 97.
    """
    anomalies = []
    for i in range(window_size, len(stream_values)):
        window = stream_values[i - window_size:i]
        mean, std = np.mean(window), np.std(window)

        current_value = stream_values[i]
        z_score = abs(current_value - mean) / (std + 1e-8)

        if z_score > threshold_std:
            anomalies.append({
                "index": i,
                "value": current_value,
                "z_score": round(z_score, 2),
                "expected_range": (round(mean - threshold_std*std, 2),
                                    round(mean + threshold_std*std, 2))
            })
    return anomalies


# Simulated sensor stream with an injected anomaly
np.random.seed(42)
normal_stream = list(np.random.normal(50, 5, 100))
normal_stream[75] = 95   # Injected anomaly

detected = statistical_anomaly_detection(normal_stream, window_size=30, threshold_std=3)
for anomaly in detected:
    print(anomaly)
```

System Architecture. Streaming systems typically require a fundamentally different infrastructure pattern than the batch-heavy architectures in earlier chapters: data flows through a stream processing framework (e.g., Kafka + a stream processor) rather than being read from a static store, with the anomaly detection model scoring each event (or windowed aggregate) as it arrives, and alerts routed to an on-call system when anomaly scores cross a threshold.

Scalability & Trade-offs. Alert threshold tuning is a direct precision/recall trade-off with a very concrete cost: too sensitive, and on-call engineers experience alert fatigue and start ignoring alerts entirely (a well-documented, serious failure mode); too conservative, and real incidents go undetected. This threshold should be tuned with direct input from the team who will actually receive the alerts, not set by the ML team in isolation.

Monitoring. Somewhat recursive but important: the anomaly detection system itself needs monitoring — track alert volume over time (a sudden spike might indicate a genuine system-wide issue, or a broken anomaly detector), and track the ratio of alerts that were confirmed as real incidents versus dismissed as false alarms, feeding this back to threshold tuning.

### Multi-Modal AI System

### Why Multi-Modal Systems Are Architecturally Distinct

A multi-modal system combines information from genuinely different data types — text, images, structured/tabular data — into a single decision or output. The central design challenge isn't any single modality's modeling (covered extensively in Parts 8-10), but fusion: how and when to combine signals from different modalities.

### Fusion Strategies

Early fusion — combine raw or lightly-processed features from each modality before any significant modeling, feeding a single combined representation into one model. Simple, but can let one modality (often whichever has more raw features) dominate, and doesn't allow modality-specific architectural choices (e.g., a CNN for images, a Transformer for text).

Late fusion — process each modality with its own independent model, then combine the outputs (predictions or embeddings) at the end, typically via concatenation followed by a small combining layer, or simple averaging/voting. More modular (each modality's model can be developed, trained, and even swapped independently), but can miss cross-modal interactions that only become apparent when jointly processing raw signals together.

Intermediate/joint fusion — combine modality-specific embeddings (not raw features, not final predictions) at an intermediate stage, then continue joint processing — this is the approach used by CLIP-style dual-encoder architectures (Chapter 64) and modern multimodal LLMs, generally offering the best balance between modularity and cross-modal interaction modeling.

Early Fusion:
  [raw image pixels] + [raw text tokens] + [tabular features]
              │
      Single combined model

Late Fusion:
  [Image] -> Image Model -> prediction_A  ┐
  [Text]  -> Text Model  -> prediction_B  ├─► Combine (vote/average/small model)
  [Tabular] -> Tabular Model -> prediction_C ┘

Intermediate Fusion (most common in modern systems):
  [Image] -> Image Encoder -> image_embedding  ┐
  [Text]  -> Text Encoder  -> text_embedding    ├─► Joint layer -> Final prediction
  [Tabular] -> Tabular Encoder -> tab_embedding ┘

### A Worked Example: Multi-Modal Product Categorization

Requirements: Categorize e-commerce products using product images,
text descriptions, AND structured seller-provided attributes (price,
brand, category hints) — connecting directly to Chapter 64's CLIP
material and Chapter 99's e-commerce search case study.

Model Selection:
  - Image: pretrained ViT or CNN backbone (Chapter 61/64), fine-tuned
  - Text: pretrained sentence embedding model (Chapter 67/69)
  - Tabular: simple embedding layers for categorical seller attributes
  - Fusion: intermediate fusion — concatenate the three embeddings,
    pass through a small MLP for final category prediction

Why intermediate fusion here specifically: each modality benefits from
its own specialized, pretrained architecture (an image Transformer and
a text Transformer have very different optimal designs), but the final
categorization genuinely depends on cross-modal signal — a product
titled "vintage leather jacket" with an image that looks clearly
synthetic/new might indicate a mislabeled listing, a signal only
visible when both modalities are considered jointly, not independently.

### Common Multi-Modal Design Considerations

Missing modality handling. Real-world systems often have incomplete data — not every product has a high-quality image, not every listing has a detailed text description. The architecture needs an explicit strategy for missing modalities (a learned "missing" embedding, or a fallback to available modalities only) rather than assuming all inputs are always present.

Modality imbalance in training signal. One modality (often text, since it's cheaper to collect and process) may dominate the learned representation if not carefully balanced during training — this connects to the general principle from Chapter 61's transfer learning discussion, that imbalanced training signal produces imbalanced learned reliance.

### Common Mistakes

Applying a single evaluation metric across dramatically different content/harm/fraud categories. As emphasized in the content moderation section, blending metrics across categories with very different characteristics and cost profiles hides important, actionable differences.

Treating precision/recall thresholds as a purely technical decision. Across fraud detection, content moderation, and anomaly detection alike, these thresholds have direct business and human consequences (blocked legitimate users, missed harmful content, alert fatigue) and should be explicitly framed as business decisions made with stakeholder input, not something the ML system decides in isolation.

Ignoring adversarial dynamics where they exist. Fraud and content moderation both face active adversaries adapting to evade detection — treating these domains with the same "train once, monitor for incidental drift" mindset as a typical ML system misses that drift here can be deliberately induced by bad actors, requiring more aggressive monitoring and retraining cadence.

Assuming a single-modality architecture generalizes trivially to multi-modal problems. Multi-modal systems require explicit reasoning about fusion strategy (early/late/intermediate) — simply concatenating raw features from different modalities without considering this trade-off is a common, underspecified design.

For autonomous driving and other safety-critical systems, applying standard ML evaluation rigor rather than safety-critical evaluation rigor. A typical "good enough" validation accuracy threshold is categorically insufficient for systems where failure has severe real-world safety consequences — this domain requires acknowledging that standard ML system design practices need substantial augmentation for safety-critical contexts.

### Interview Questions

### Beginner Level

Why is accuracy a poor metric for a fraud detection system?

Fraud is typically well under 1% of all transactions, so a model that simply predicts "not fraud" for every transaction would achieve over 99% accuracy while catching zero actual fraud — accuracy is dominated by the overwhelming majority class and doesn't reflect the model's actual usefulness. Precision and recall (and the trade-off between them at a chosen operating threshold) are the meaningful metrics for extremely imbalanced problems like this.

Why does content moderation typically use a multi-stage system (fast filter → model → human review) rather than a single model making every decision?

The volume of content is far too large for human review of everything, but the stakes of getting a decision wrong (removing legitimate content, or missing genuinely harmful content) are high enough that full automation for every case isn't acceptable either. The layered cascade routes the large majority of clear-cut cases through fast, automated paths, reserving limited and expensive human review capacity specifically for the smaller fraction of genuinely ambiguous cases.

What is the core challenge in anomaly detection that doesn't typically apply to standard supervised classification?

Anomalies are, by definition, rare and often represent previously unseen patterns — there's usually little to no labeled training data specifically for "what anomalous looks like," unlike standard classification where labeled examples of every class are assumed to exist. This is why anomaly detection often relies on modeling what "normal" looks like (via statistical baselines or reconstruction-based methods like autoencoders) and flagging deviations, rather than directly training a supervised classifier on labeled anomaly examples.

### Intermediate Level

Explain why label delay is a particularly severe data strategy challenge for fraud detection specifically, more so than for many other ML systems.

Confirmed fraud (via chargeback) often isn't known for days or weeks after a transaction, meaning the most recent transactions — which are often the most relevant for capturing current fraud patterns, especially given fraud's adversarial, fast-evolving nature — are effectively unlabeled at any given training time. This creates tension between wanting to train on the freshest possible data (to keep pace with evolving fraud tactics) and needing to wait for reliable labels, and requires careful handling of transaction-time versus confirmation-time when constructing training windows to avoid label leakage.

Compare early, late, and intermediate fusion for multi-modal systems, and explain why intermediate fusion is generally preferred in modern architectures.

Early fusion combines raw features before modeling, which is simple but doesn't allow modality-specific architectures and can let one modality's raw feature volume dominate. Late fusion processes each modality independently and combines only final outputs, which is modular but can miss meaningful cross-modal interactions that are only visible when combining signal before the final decision. Intermediate fusion combines modality-specific embeddings (after each modality's specialized encoder, but before final prediction), generally offering the best balance — each modality gets an architecture suited to its structure, while the joint layer can still learn genuine cross-modal interactions, which is why this is the pattern used by CLIP-style architectures and most modern multimodal systems.

Why does real-time anomaly detection often start with simple statistical thresholding rather than a more sophisticated model, and when would you justify moving beyond it?

Consistent with the general "start simple" principle from Chapter 97, statistical thresholding (e.g., flagging values beyond N standard deviations from a rolling mean) is fast, fully interpretable, requires no training data or labels, and often catches the majority of genuinely obvious anomalies in a single-metric stream. Moving beyond it is justified when the data is high-dimensional or multivariate (where simple per-metric thresholds miss anomalies that only appear in the combination of several metrics), when normal behavior has complex, non-stationary patterns that a fixed statistical baseline can't capture well, or when false alarm rates from the simple baseline are unacceptably high for the team receiving the alerts.

### Advanced Level

Design the decision routing logic for a fraud detection system that must balance auto-decline, human review, and auto-approve, and explain how you would set the thresholds between these three tiers.

The model outputs a continuous fraud probability score; two thresholds partition this into three tiers — below a low threshold, auto-approve (high confidence of legitimacy); above a high threshold, auto-decline (high confidence of fraud); between the two thresholds, route to human review. These thresholds should be set based on: the human review team's actual capacity (the review-tier width directly determines review team workload, so it can't be set purely by statistical confidence without considering operational capacity), the relative business cost of a false decline (lost legitimate revenue, customer friction) versus a false approval (fraud loss), and should be tuned iteratively using real outcome data (confirmed fraud/legitimate labels arriving with delay) rather than set once and left static, given fraud's adversarial and evolving nature discussed throughout this chapter.

A content moderation system shows strong aggregate precision/recall, but investigation reveals it performs significantly worse on content in a specific minority language. Diagnose likely causes and propose an architectural response.

Likely causes include underrepresentation of that language in training data (both in volume and in the diversity of harmful content examples specific to that language's cultural/linguistic context), and possibly a shared multilingual model whose capacity is dominated by majority-language patterns, similar to the modality-imbalance concern discussed for multi-modal systems in this chapter. Architectural responses include deliberately oversampling or specifically collecting labeled training data for the underperforming language, considering a language-specific model or fine-tuning branch rather than relying purely on a single shared multilingual model, and — critically — tracking precision/recall broken out by language (or other relevant subgroups) as a standard, ongoing monitoring practice rather than only checking blended aggregate metrics, since aggregate metrics can mask exactly this kind of subgroup-specific failure, as also discussed in the content moderation section's category-specific metric tracking.

For the autonomous driving perception stack, explain why the long tail of rare edge cases is considered the central engineering challenge, and describe two concrete strategies for addressing it.

Naturally collected driving data is dominated by common, unremarkable scenarios (clear roads, normal traffic, typical weather), so rare but safety-critical scenarios (unusual objects, atypical pedestrian behavior, sensor degradation, unusual lighting) are severely underrepresented purely by the statistics of how driving data accumulates — yet these rare scenarios are disproportionately where failures have the most severe consequences, making them the actual bottleneck for safety, not the common case the model already handles well. Two concrete strategies: simulation-based training data generation, which can deliberately construct rare scenarios that would take enormous real-world mileage to naturally encounter (and can safely include scenarios too dangerous to intentionally create in the real world); and targeted, deliberate data collection campaigns specifically designed around known edge-case categories (informed by incident reports, near-miss logging, and domain expert knowledge of failure modes), rather than assuming that simply collecting more driving data in general will proportionally improve rare-case performance.

### Practical Exercises

Exercise 1: For the fraud detection case study, write out the specific features you would engineer for a "transaction velocity" signal, and explain what time windows (1 minute, 1 hour, 1 day) would be most useful and why.

Exercise 2: Using the statistical_anomaly_detection function, generate a synthetic data stream with a gradual (not sudden) drift in the mean value over time, and observe whether the rolling-window approach correctly avoids flagging the drift itself as an anomaly (since the rolling window should adapt) — discuss what this reveals about the difference between drift and anomalies.

Exercise 3: For the content moderation cascade, propose specific confidence thresholds (as percentages) for the "auto-action" versus "human review" split for two different harm categories with very different cost profiles (e.g., spam versus content facilitating real-world harm), and justify why the thresholds should differ.

Exercise 4: Design the missing-modality handling strategy for the multi-modal product categorization example — specifically, propose what the system should do when a product listing has text and tabular attributes but no image at all.

Exercise 5: Choose one of this chapter's five systems and write out, in your own words, which of Chapter 97's six trade-off axes is most central to that system's design, and defend your choice in 3-4 sentences.

### Mini Project: Multi-Category Content Moderation Simulator

```py
# content_moderation_simulator.py
# Simulates the layered fast-filter -> model -> human-review cascade
# from this chapter, with per-category threshold tuning

import random

class ContentModerationSystem:
    """
    Simulates a multi-tier content moderation cascade with category-specific
    thresholds, reflecting that different harm categories warrant different
    precision/recall trade-offs.
    """

    CATEGORY_THRESHOLDS = {
        # (auto_allow_below, auto_remove_above) — narrower gap = more auto-decisions
        "spam": (0.3, 0.7),
        "harassment": (0.2, 0.8),
        "graphic_violence": (0.1, 0.6),   # Lower auto-remove threshold — higher stakes
    }

    def __init__(self):
        self.stats = {
            "auto_allowed": 0,
            "auto_removed": 0,
            "human_review": 0,
        }
        self.review_queue = []

    def fast_filter(self, content_text):
        """Cheap first-pass — obvious keyword-based catches"""
        obvious_spam_markers = ["buy now!!!", "click here for free money"]
        if any(marker in content_text.lower() for marker in obvious_spam_markers):
            return {"category": "spam", "score": 0.95, "source": "fast_filter"}
        return None   # Not caught by fast filter — needs model scoring

    def model_score(self, content_text, category):
        """
        Simulated model scoring — in production this would be a real
        fine-tuned classifier (Chapter 70) or multimodal model.
        """
        random.seed(hash(content_text + category) % (2**32))
        return round(random.uniform(0, 1), 3)

    def moderate(self, content_id, content_text, category):
        fast_result = self.fast_filter(content_text)
        if fast_result:
            self.stats["auto_removed"] += 1
            return {"content_id": content_id, "decision": "removed", **fast_result}

        score = self.model_score(content_text, category)
        allow_threshold, remove_threshold = self.CATEGORY_THRESHOLDS[category]

        if score < allow_threshold:
            self.stats["auto_allowed"] += 1
            decision = "allowed"
        elif score > remove_threshold:
            self.stats["auto_removed"] += 1
            decision = "removed"
        else:
            self.stats["human_review"] += 1
            self.review_queue.append({
                "content_id": content_id, "text": content_text,
                "category": category, "score": score
            })
            decision = "pending_human_review"

        return {
            "content_id": content_id, "category": category,
            "score": score, "decision": decision, "source": "model"
        }

    def summary_report(self):
        total = sum(self.stats.values())
        print(f"\n{'='*60}")
        print("  MODERATION SUMMARY")
        print(f"{'='*60}")
        for outcome, count in self.stats.items():
            pct = (count / total * 100) if total > 0 else 0
            print(f"  {outcome:20s}: {count:4d} ({pct:.1f}%)")
        print(f"\n  Human review queue depth: {len(self.review_queue)}")


def main():
    system = ContentModerationSystem()

    sample_content = [
        ("c1", "Check out my new blog post about gardening tips", "spam"),
        ("c2", "buy now!!! click here for free money", "spam"),
        ("c3", "I disagree with your opinion but respect your view", "harassment"),
        ("c4", "You are worthless and should just disappear", "harassment"),
        ("c5", "Here's a photo from my vacation last summer", "graphic_violence"),
        ("c6", "Educational content about historical events", "graphic_violence"),
        ("c7", "Another completely normal product review", "spam"),
        ("c8", "A borderline comment that could go either way", "harassment"),
    ]

    print("Running content moderation simulation...\n")
    for content_id, text, category in sample_content:
        result = system.moderate(content_id, text, category)
        print(f"[{result['decision']:20s}] {content_id} ({category}) "
              f"score={result.get('score', 'N/A')}")

    system.summary_report()

    print(f"\n{'='*60}")
    print("  ITEMS AWAITING HUMAN REVIEW")
    print(f"{'='*60}")
    for item in system.review_queue:
        print(f"  {item['content_id']} | {item['category']} | score={item['score']}")


if __name__ == "__main__":
    main()
```

What this project teaches:

- The concrete, working shape of the layered fast-filter → model → human-review cascade described conceptually in this chapter

- Category-specific threshold tuning made tangible — directly demonstrating why "graphic_violence" has a lower auto-remove threshold than "spam" in the code, not just in prose

- A directly extensible foundation for Exercise 3's threshold-tuning exercise

### Chapter Summary

- Fraud detection's central challenges are extreme class imbalance, label delay, and adversarial dynamics requiring more aggressive monitoring/retraining than typical ML systems

- Content moderation uses a layered fast-filter → model → human-review cascade, with precision/recall thresholds tuned explicitly per harm category based on differing cost profiles

- Autonomous driving's perception-to-action pipeline (perception → tracking → prediction → planning → control) treats latency as a hard safety constraint and the long tail of rare edge cases as the central engineering challenge, requiring simulation and targeted data collection

- Real-time anomaly detection typically starts with simple statistical thresholding before progressing to unsupervised methods (Isolation Forest) or reconstruction-based approaches (autoencoders from Chapter 57), given the general scarcity of labeled anomaly data

- Multi-modal systems require an explicit fusion strategy — early, late, or intermediate — with intermediate fusion (combining modality-specific embeddings) generally preferred for balancing modularity with cross-modal interaction modeling

- Across all five system types, the same Chapter 97 framework applies, but genuine domain-specific reasoning about each system's unique constraints (label delay, adversarial evolution, safety criticality, fusion strategy) is what separates a strong answer from a generic one

### Cheat Sheet

Fraud Detection:      Extreme imbalance + label delay + adversarial drift
                       -> gradient boosting + 3-tier decision routing (approve/review/decline)

Content Moderation:   Precision/recall trade-off, per-category thresholds
                       -> fast filter -> model -> human review cascade

Autonomous Driving:   Perception -> Tracking -> Prediction -> Planning -> Control
                       -> sensor fusion redundancy, latency as safety constraint,
                          long-tail edge cases via simulation

Anomaly Detection:    Scarce/no labeled anomalies -> model "normal", flag deviation
                       -> statistical threshold (baseline) -> Isolation Forest ->
                          autoencoder reconstruction error (Chapter 57)

Multi-Modal Systems:  Fusion strategy is the central design decision
                       Early fusion:        raw features combined early, simple, less flexible
                       Late fusion:          independent models, combine outputs, modular
                       Intermediate fusion:  combine embeddings, best modularity+interaction balance

### Revision Notes

- Accuracy is meaningless under extreme class imbalance (fraud, rare anomalies) — use precision/recall at a chosen threshold instead

- Label delay requires careful train/test window construction using transaction time, not confirmation time

- Content moderation thresholds are a business decision per harm category, not a single global technical setting

- Autonomous driving treats latency as a safety constraint, not a UX metric — this changes model selection priorities

- The long tail of rare events (autonomous driving, anomaly detection, fraud) is the actual engineering bottleneck, not the common case

- Anomaly detection usually has little/no labeled anomaly data — model normal behavior, flag deviations, rather than training a direct classifier

- Fusion strategy (early/late/intermediate) is the central multi-modal design decision; intermediate fusion (CLIP-style) is generally preferred

- Adversarial domains (fraud, content moderation) need more aggressive monitoring/retraining cadence than typical incidental-drift ML systems

- The same 7-step framework from Chapter 97 applies across all novel system types — domain-specific reasoning within that framework is what's actually being evaluated

### Recommended Free Resources

- Stripe Engineering — Fraud detection systems writing: https://stripe.com/blog/engineering

- Meta AI — Content moderation and integrity systems research: https://ai.meta.com/blog/

- Waymo/Cruise engineering blogs — Autonomous driving perception stack overviews: https://waymo.com/research/

- Evidently AI — Anomaly and drift detection guides: https://www.evidentlyai.com/ml-in-production

- CLIP paper (Chapter 64 reference) — for intermediate fusion architecture grounding: https://arxiv.org/abs/2103.00020

### Assignment

Choose two of the five system types in this chapter and write complete, full-prose design responses following the Chapter 97 framework, then:

- For each, explicitly name the single most distinctive domain-specific challenge (label delay for fraud, fusion strategy for multi-modal, etc.) and explain how it shapes at least two separate stages of your design (e.g., both data strategy AND monitoring)

- Extend the ContentModerationSystem mini project (or write an analogous simulator for your second chosen system) to include a basic monitoring function that would detect the specific failure mode most relevant to that system (e.g., threshold drift for fraud, queue backlog for content moderation, alert fatigue rate for anomaly detection)

- For one of your two chosen systems, write a paragraph specifically addressing how you would explain a significant design trade-off to a non-technical stakeholder (e.g., product manager, legal/compliance, safety team) — translating the technical precision/recall trade-off into business/human terms

- Time yourself delivering both design responses verbally in under 30 minutes each, continuing the interview rehearsal practice established in Chapter 97

CHECKPOINT: Current Position: Part 13 → Chapter 101 Complete — 🎉 Part 13: AI System Design is now finished! Next: Part 14 → Chapter 102: Beginner Projects (10)

Type "Continue" to proceed to Chapter 102.

