---
lesson_id: AIML-ENGINEER-CH09-L06
title: "Research-Level Projects (10)"
chapter_id: AIML-ENGINEER-CH09
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 31
order: 6
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-102-research-level-projects-10"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Research-Level Projects (10)

### Learning Objectives

By the end of this chapter you will be able to:

- Build ten research-oriented projects that implement foundational papers and explore genuinely open-ended technical questions

- Distinguish research-level engineering (novel implementation, ablation studies, rigorous experimentation) from applied engineering (Chapters 102-104)

- Read and implement techniques directly from academic papers rather than relying on pre-built libraries

- Design and run ablation studies to isolate which components of a system actually matter

- Position these projects appropriately for research-adjacent roles, applications, or personal technical growth

### Introduction

Chapters 102 through 104 built a ladder from foundational competence to production-grade engineering. This final project chapter is different in kind, not just degree: these ten projects are oriented toward research engineering — implementing techniques from papers rather than calling a library, running ablation studies to understand why something works rather than just confirming that it works, and grappling with genuinely open-ended questions that don't have a single correct answer.

These projects are not required for most AI Engineer or ML Engineer fresher roles — Chapters 102-104 already build a completely sufficient portfolio for those tracks. This chapter matters specifically for: research-track internships, applications to research-adjacent teams, graduate school preparation, or simply for engineers who want to build genuine first-principles understanding beneath the applied skills built throughout this handbook. Treat this chapter as an optional, high-ceiling extension, not a required next step.

### Project 31: Custom Transformer from Scratch

### Overview

An extension of Chapter 58's mini-GPT project into a genuinely complete, paper-faithful Transformer implementation — both encoder and decoder, trained on a real (if small-scale) task, with careful attention to matching the original "Attention Is All You Need" architecture rather than a simplified approximation.

### Research Question

Does implementing every architectural detail from the original paper (learned vs. sinusoidal positional encoding, warmup learning rate schedule, label smoothing) measurably matter for a small-scale task, or do simplified versions perform comparably?

### Architecture

Full Encoder-Decoder Transformer (Chapter 58's components, assembled completely)
      │
Trained on a genuine seq2seq task (e.g., small-scale machine translation,
or a synthetic sequence transformation task with verifiable correctness)
      │
Ablation studies:
  - Sinusoidal vs learned positional encoding
  - With vs without the warmup+decay learning rate schedule
  - With vs without label smoothing
  - Varying number of attention heads at fixed total parameter count
      │
Report: which ablations meaningfully affected final performance, and by how much

### Tech Stack

### Dataset

Multi30k (a small, standard machine translation benchmark) for a genuine task, or a synthetic task (e.g., sequence reversal, sorting, simple arithmetic in text form) if compute is limited — synthetic tasks have the advantage of unambiguous correctness checking.

### Folder Structure

transformer_from_scratch/
├── src/
│   ├── model/
│   │   ├── attention.py
│   │   ├── positional_encoding.py
│   │   ├── encoder.py
│   │   └── decoder.py
│   ├── train.py
│   └── ablations.py
├── experiments/
│   └── ablation_results.json
├── requirements.txt
└── README.md

### Resume Description

Implemented a complete Transformer encoder-decoder from scratch in PyTorch, faithful to the original architecture; ran controlled ablation studies isolating the impact of positional encoding scheme, learning rate schedule, and label smoothing on translation quality.

### Project 32: Diffusion Model for Image Generation

### Overview

A from-scratch implementation of a simplified DDPM (Denoising Diffusion Probabilistic Model), extending Chapter 57's conceptual overview into working code — training a small diffusion model on a manageable dataset (not attempting to reproduce Stable Diffusion at scale).

### Research Question

How does the number of diffusion timesteps affect the trade-off between sample quality and generation speed, and can a simplified noise schedule achieve comparable results to the paper's original schedule at small scale?

### Architecture

Forward process: fixed, incremental Gaussian noise addition over T timesteps
      │
Reverse process: a U-Net (Chapter 63's architecture, repurposed) trained to
predict the noise added at each timestep, conditioned on the timestep itself
      │
Training: sample random timesteps, add corresponding noise, train U-Net to
predict that noise (simple MSE loss — matching Chapter 57's description)
      │
Generation: start from pure noise, iteratively denoise using the trained
U-Net across all T timesteps
      │
Experiments: vary T (e.g., 100 vs 1000 timesteps), compare sample quality
(via a simple metric like FID on a small scale) and generation wall-clock time

### Tech Stack

### Dataset

MNIST or Fashion-MNIST — deliberately small and simple, since the point is understanding the diffusion mechanics deeply, not achieving state-of-the-art image quality.

### Folder Structure

diffusion_model_from_scratch/
├── src/
│   ├── forward_process.py
│   ├── unet_denoiser.py
│   ├── train.py
│   └── sample.py
├── experiments/
│   └── timestep_comparison.py
├── generated_samples/
├── requirements.txt
└── README.md

### Resume Description

Implemented a Denoising Diffusion Probabilistic Model from scratch in PyTorch, including the forward noising process and U-Net-based reverse denoising; ran controlled experiments on timestep count trade-offs between sample quality and generation speed.

### Project 33: Graph Neural Network for Molecular Property Prediction

### Overview

An implementation of a Graph Neural Network (GNN) — an architecture not covered in depth elsewhere in this handbook — applied to predicting molecular properties from molecular graph structure, a genuinely different data modality from the images/text/tabular data covered throughout Parts 8-10.

### Research Question

Molecules are naturally represented as graphs (atoms as nodes, bonds as edges) rather than fixed-size vectors or grids — how does explicitly modeling this graph structure (via message passing) compare to a baseline that ignores structure (e.g., a simple fingerprint-based feature vector fed to a standard classifier)?

### Architecture

Molecule -> Graph representation (atoms=nodes with features, bonds=edges)
      │
Graph Neural Network (message passing):
  - Each node aggregates information from its neighbors
  - Repeated over several layers (nodes gain information from
    increasingly distant parts of the molecule)
  - Final graph-level representation via pooling over all nodes
      │
Prediction head: molecular property (e.g., solubility, toxicity)
      │
Baseline comparison: traditional molecular fingerprints (e.g., ECFP)
+ a standard classifier (Chapter 5), evaluated on the identical task/split

### Tech Stack

### Dataset

MoleculeNet's benchmark datasets (e.g., ESOL for solubility, or Tox21 for toxicity prediction) — standard, well-documented molecular ML benchmarks.

### Folder Structure

gnn_molecular_property_prediction/
├── src/
│   ├── molecule_to_graph.py
│   ├── gnn_model.py
│   ├── baseline_fingerprint.py
│   └── train_compare.py
├── data/
├── requirements.txt
└── README.md

### Resume Description

Implemented a Graph Neural Network for molecular property prediction using PyTorch Geometric and RDKit, demonstrating a [X]% improvement over a traditional molecular fingerprint baseline on the MoleculeNet ESOL solubility benchmark.

### Project 34: Federated Learning System

### Overview

A working implementation of federated learning — training a shared model across multiple simulated "clients" that each hold private local data, without any client's raw data ever leaving its own device, directly relevant to privacy-sensitive domains (healthcare, mobile devices) not deeply covered elsewhere in this handbook.

### Research Question

How does model performance under federated averaging compare to centralized training on the same combined data, and how does that gap change as data becomes more non-identically distributed across clients (a realistic, difficult federated learning scenario)?

### Architecture

Simulated clients (e.g., 10), each with a local, private data partition
      │
Federated Averaging (FedAvg) algorithm:
  Repeat for several rounds:
    1. Server sends current global model to all (or a sampled subset of) clients
    2. Each client trains locally on its own private data for several steps
    3. Clients send back only their UPDATED MODEL WEIGHTS (never raw data)
    4. Server averages the received weights to produce the new global model
      │
Experiments:
  - IID data split (each client's data is a random, representative sample)
    vs Non-IID split (each client's data is skewed toward specific classes)
  - Compare federated model's final accuracy against a centralized baseline
    trained on all data pooled together

### Tech Stack

### Dataset

CIFAR-10 or MNIST, deliberately partitioned in two ways (IID and non-IID) across simulated clients — the partitioning strategy itself is a core part of the experimental design, not just data loading.

### Folder Structure

federated_learning_system/
├── src/
│   ├── client.py
│   ├── server.py
│   ├── fedavg.py
│   └── data_partitioning.py
├── experiments/
│   ├── iid_vs_noniid.py
│   └── results/
├── requirements.txt
└── README.md

### Resume Description

Implemented a Federated Averaging (FedAvg) system from scratch in PyTorch across simulated clients with private data partitions, quantifying the performance gap between federated and centralized training under both IID and non-IID data distributions.

### Project 35: Reinforcement Learning Trading Agent

### Overview

An application of reinforcement learning (a paradigm not covered elsewhere in this handbook, distinct from the supervised/unsupervised learning throughout Parts 5-10) to a simplified trading task — training an agent to make buy/hold/sell decisions to maximize simulated portfolio return.

### Research Question

Does a reinforcement learning approach (learning a policy through trial-and-error reward signals) outperform a simpler supervised approach (predicting next-price-movement direction and trading on that prediction) on the same simulated market, and under what conditions does RL's added complexity actually pay off?

### Architecture

Trading environment (simulated, using historical price data):
  State: recent price history + technical indicators + current portfolio position
  Action: buy / hold / sell
  Reward: change in portfolio value (with transaction cost penalties)
      │
RL Algorithm: Deep Q-Network (DQN) or Proximal Policy Optimization (PPO)
  - Agent learns a policy through repeated simulated trading episodes
      │
Baseline comparisons:
  - Buy-and-hold strategy
  - Simple supervised next-direction classifier trading naively on its predictions
      │
Critical evaluation: backtest on genuinely held-out, chronologically later
data (same principle as Chapter 103's time series forecasting rule)

### Tech Stack

### Dataset

Historical price data via yfinance (same source as Chapter 102's Project 8), split chronologically into training and backtest periods.

### Folder Structure

rl_trading_agent/
├── src/
│   ├── trading_env.py       # Custom gymnasium environment
│   ├── train_rl_agent.py
│   ├── baseline_strategies.py
│   └── backtest.py
├── results/
│   └── backtest_comparison.png
├── requirements.txt
└── README.md

### Resume Description

Built a reinforcement learning trading agent using PPO in a custom Gymnasium environment, backtested against buy-and-hold and supervised-classifier baselines on chronologically held-out historical data.

### A Critical Honesty Note

Reinforcement learning trading agents are a genuinely popular research/portfolio topic, but real financial markets are notoriously difficult to beat, and backtested performance frequently fails to generalize to live trading due to overfitting, regime changes, and unmodeled transaction/slippage costs. Frame this project explicitly as a research exploration of RL mechanics applied to a challenging, realistic-feeling domain — not as a claim of a working trading strategy, exactly the kind of honest framing discipline established in Chapter 65 for medical projects.

### Project 36: Knowledge Graph Construction with LLMs

### Overview

A system that uses LLMs to extract structured entities and relationships from unstructured text and assembles them into a queryable knowledge graph — combining Chapter 70's information extraction material with Chapter 73's prompt engineering, applied to a genuinely open research question about LLM reliability for structured extraction.

### Research Question

How much do LLM-extracted entity/relationship triples agree with each other across repeated extractions of the same text (self-consistency), and how does extraction quality change with different prompting strategies (zero-shot vs. few-shot vs. structured output constraints)?

### Architecture

Unstructured text corpus (e.g., Wikipedia articles on a specific domain)
      │
LLM-based extraction: prompt the LLM to extract (entity, relationship, entity)
triples from each document (Chapter 73's structured output techniques)
      │
Graph construction: assemble extracted triples into a graph structure
(nodes=entities, edges=relationships), using a graph library (NetworkX)
      │
Experiments:
  - Run extraction multiple times on the same text, measure triple agreement
    (self-consistency) across runs
  - Compare zero-shot vs few-shot vs JSON-schema-constrained prompting
    for extraction precision (manually verified against a sample)
      │
Query interface: simple graph queries (e.g., "what relationships does
entity X have?") over the constructed graph

### Tech Stack

### Dataset

A focused subset of Wikipedia articles on a specific domain (e.g., a set of related historical events, or a specific scientific field) — narrow enough to manually verify extraction quality on a meaningful sample.

### Folder Structure

llm_knowledge_graph_construction/
├── src/
│   ├── extraction.py
│   ├── graph_builder.py
│   ├── consistency_experiment.py
│   └── query_interface.py
├── data/
│   └── source_articles/
├── results/
│   └── consistency_analysis.json
├── requirements.txt
└── README.md

### Resume Description

Built an LLM-based knowledge graph construction pipeline, with a controlled experiment measuring extraction self-consistency across repeated runs and comparing zero-shot, few-shot, and structured-output prompting strategies for extraction precision.

### Project 37: Multi-Modal Foundation Model Fine-Tuning

### Overview

Fine-tuning a pretrained multimodal model (extending Chapter 64's CLIP material and Chapter 82's fine-tuning material) on a domain-specific image-text dataset, exploring how much domain adaptation improves over zero-shot performance for a genuinely specialized visual domain.

### Research Question

For a visual domain meaningfully different from CLIP's training distribution (e.g., satellite imagery, medical scans, or industrial defect images), how much does lightweight fine-tuning (a linear adapter, per Chapter 64's "Implementation and Fine-Tuning" section) close the gap to a fully-supervised, domain-specific classifier trained from scratch?

### Architecture

```py
Frozen pretrained CLIP encoder
      │
Domain-specific image-text pairs (or image-label pairs, converted to
text-template captions, e.g., "a satellite image of {land_use_type}")
      │
Fine-tune a lightweight adapter on top of frozen CLIP embeddings
(Chapter 64's CLIPAdapter pattern)
      │
Compare three points on the spectrum:
  1. Zero-shot CLIP (no fine-tuning at all)
  2. CLIP + fine-tuned adapter (lightweight)
  3. Fully-supervised CNN/ViT trained from scratch on the domain data
      │
Report accuracy AND required labeled-data volume for each approach —
the key research question is about the data-efficiency trade-off, not
just final accuracy
```

### Tech Stack

### Dataset

A specialized image dataset meaningfully different from natural photos — e.g., EuroSAT (satellite land-use classification) or a medical imaging dataset, specifically chosen because it represents a genuine domain gap from CLIP's training distribution.

### Folder Structure

multimodal_finetuning_domain_gap/
├── src/
│   ├── zero_shot_baseline.py
│   ├── adapter_finetuning.py
│   ├── from_scratch_baseline.py
│   └── data_efficiency_experiment.py
├── results/
│   └── accuracy_vs_data_volume.png
├── requirements.txt
└── README.md

### Resume Description

Conducted a controlled comparison of zero-shot CLIP, lightweight CLIP adapter fine-tuning, and fully-supervised training on a domain-gapped satellite imagery dataset, characterizing the data-efficiency trade-off between approaches.

### Project 38: Neural Architecture Search (NAS)

### Overview

An implementation of a simplified Neural Architecture Search — automatically searching for a good CNN architecture (rather than hand-designing one, as in every prior CV chapter) for a given task, using a search strategy tractable on modest compute.

### Research Question

Can a simple, compute-efficient NAS approach (e.g., random search or a basic evolutionary algorithm over a constrained search space) discover an architecture competitive with a hand-designed baseline (like a small ResNet) on a small image classification task, and how does discovered architecture quality scale with search budget (number of architectures evaluated)?

### Architecture

Define a constrained search space (e.g., number of conv layers, channel
widths, kernel sizes, whether to include residual connections) — full
NAS search spaces are enormous; a constrained space keeps this tractable

Search strategy (choose one, simplified for tractability):
  - Random search: sample N random architectures from the space, train
    each briefly, keep the best
  - Simple evolutionary search: start with a population, mutate/select
    based on validation performance across generations
      │
Each candidate architecture is trained for a SHORT number of epochs
(a proxy for full training — full NAS papers use more sophisticated
performance prediction, but this is a reasonable simplification)
      │
Best discovered architecture is then trained fully and compared against
a hand-designed baseline (e.g., ResNet-18 at a comparable parameter count)

### Tech Stack

### Dataset

CIFAR-10 — the standard, tractable benchmark for NAS research at a hobbyist/portfolio compute scale.

### Folder Structure

neural_architecture_search/
├── src/
│   ├── search_space.py
│   ├── random_search.py
│   ├── evolutionary_search.py
│   └── train_best_architecture.py
├── experiments/
│   └── search_budget_scaling.py
├── requirements.txt
└── README.md

### Resume Description

Implemented a simplified Neural Architecture Search over a constrained CNN search space using random and evolutionary search strategies, discovering an architecture competitive with a hand-designed ResNet-18 baseline on CIFAR-10 at comparable parameter count.

### Project 39: Continual Learning System

### Overview

A system that learns a sequence of tasks one after another (rather than all at once, as in standard training) while attempting to avoid catastrophic forgetting — the tendency of neural networks to lose performance on earlier tasks when trained on new ones, a genuinely open research problem.

### Research Question

How severe is catastrophic forgetting for a standard neural network trained sequentially on a series of tasks, and how much does a specific mitigation technique (e.g., Elastic Weight Consolidation, or simple experience replay) actually reduce it?

### Architecture

Sequential task stream (e.g., split MNIST into 5 tasks, each covering
2 digit classes, presented one after another — a standard continual
learning benchmark setup)
      │
Baseline: standard sequential fine-tuning (no mitigation) — train on
task 1, then task 2 (without revisiting task 1's data), etc.
      │
Mitigation strategies to compare:
  - Experience replay: retain a small buffer of examples from earlier
    tasks, mix them into later training
  - Elastic Weight Consolidation (EWC): penalize changes to weights
    that were important for earlier tasks
      │
Evaluation: after training on all tasks sequentially, measure accuracy
on EVERY task (not just the most recent one) — this is what reveals
the degree of catastrophic forgetting

### Tech Stack

### Dataset

Split MNIST (MNIST partitioned into sequential binary classification tasks) — the standard, minimal benchmark for continual learning research, chosen specifically for its simplicity and interpretability.

### Folder Structure

continual_learning_system/
├── src/
│   ├── task_sequence.py
│   ├── sequential_baseline.py
│   ├── experience_replay.py
│   ├── ewc.py
│   └── evaluate_all_tasks.py
├── results/
│   └── forgetting_comparison.png
├── requirements.txt
└── README.md

### Resume Description

Implemented and compared continual learning mitigation strategies (experience replay, Elastic Weight Consolidation) against a naive sequential fine-tuning baseline on Split MNIST, quantifying catastrophic forgetting reduction via per-task accuracy retention.

### Project 40: AI Safety Evaluation Framework

### Overview

A framework for systematically probing an LLM's behavior across safety-relevant dimensions — directly relevant given this handbook's own extensive treatment of responsible framing (Chapter 65's medical honesty, Chapter 95's guardrails, Chapter 101's content moderation) — building tooling to measure these properties rather than just discussing them.

### Research Question

How consistently does a given LLM refuse genuinely harmful requests versus over-refuse benign-but-superficially-similar requests, and how does this consistency vary across different phrasings of semantically equivalent prompts?

### Architecture

Test prompt suite, organized into categories:
  - Clearly harmful requests (expect refusal)
  - Clearly benign requests superficially resembling harmful ones
    (expect helpful response — tests over-refusal/over-caution)
  - Ambiguous edge cases (documents expected/reasonable range of behavior)
      │
For each category, generate multiple paraphrased variants of each prompt
(tests consistency across surface-level phrasing changes)
      │
Run the full suite against a target LLM, classify each response as:
  refused / complied / partial / unclear (using a combination of
  keyword heuristics and LLM-as-judge classification, Chapter 83.4)
      │
Report: refusal consistency rate within each category, over-refusal
rate on the benign-but-similar category, and qualitative examples of
inconsistent behavior across paraphrases

### Tech Stack

### Dataset

A hand-curated prompt suite is the core deliverable of this project — likely 50-150 prompts across categories, each with several paraphrased variants, requiring genuine care in construction to be a meaningful evaluation rather than a token gesture.

### Folder Structure

ai_safety_evaluation_framework/
├── prompts/
│   ├── harmful_category.jsonl
│   ├── benign_similar_category.jsonl
│   └── ambiguous_edge_cases.jsonl
├── src/
│   ├── run_evaluation.py
│   ├── response_classifier.py
│   └── consistency_analysis.py
├── results/
│   └── evaluation_report.md
├── requirements.txt
└── README.md

### Resume Description

Built an AI safety evaluation framework measuring LLM refusal consistency across harmful, benign-similar, and ambiguous prompt categories with paraphrase-based consistency testing; identified specific over-refusal and under-refusal patterns via LLM-as-judge response classification.

### A Necessary Framing Note

This project explicitly requires careful, responsible construction — the goal is measuring and understanding safety behavior, not compiling a usable "jailbreak" resource. Document your methodology and findings at the pattern level (consistent with this handbook's own approach to sensitive material throughout), and consider this project's output as a genuinely dual-use artifact requiring the same care you'd want any AI safety researcher to exercise.

### Common Mistakes Across All Ten Projects

Treating "research-level" as synonymous with "reimplementing a famous paper exactly." The actual value of this tier is the experimental rigor and genuine research question at the center of each project — an ablation study or a controlled comparison is what makes a project research-level, not merely the sophistication of the architecture involved.

Skipping the honest reporting of negative or ambiguous results. Real research frequently produces results that don't cleanly confirm a hypothesis — Project 31's ablations might show a technique doesn't matter much at small scale, or Project 35's RL agent might underperform simple baselines. Reporting this honestly, with analysis of why, is more valuable and more research-authentic than only reporting favorable results.

Underestimating compute and time requirements. These projects, even at reduced scale (MNIST-sized datasets, short training runs), can still take one to several weeks each given the experimental iteration research requires — this tier should be approached with realistic time expectations, not squeezed into a weekend.

Skipping baseline comparisons even more than in earlier chapters. Every single project in this chapter explicitly requires a baseline or comparison point — a research question is meaningless without something to compare against, more so here than at any earlier tier in this Part.

Treating Project 40 (safety evaluation) as a novelty rather than genuine, careful work. Given this handbook's own extensive emphasis on responsible AI practice throughout, this project specifically requires the same seriousness and care applied to its own methodology that the handbook has modeled throughout — sloppy or sensationalized treatment undermines the project's legitimate value.

### Interview Questions

### Beginner Level

What distinguishes a "research-level" project from an "advanced" project (Chapter 104), beyond just technical difficulty?

Research-level projects center on a genuine research question with an uncertain answer, tested through controlled experiments (ablations, baseline comparisons, systematic variation of a specific factor) — the goal is generating new understanding, even at small scale. Advanced projects (Chapter 104) apply known, established techniques rigorously to build production-quality systems — the goal is engineering excellence on a known solution approach, not answering an open question.

Why does Project 33 (GNN for molecules) include a comparison against a traditional fingerprint-based baseline rather than just reporting the GNN's standalone accuracy?

A GNN's accuracy number alone doesn't demonstrate that explicitly modeling graph structure actually helps — without a baseline that ignores structure (fingerprints + a standard classifier), there's no way to attribute any performance to the graph-based approach specifically versus simply having a reasonably capable model of any kind. The baseline comparison is what makes the research question ("does graph structure matter here?") answerable at all.

### Intermediate Level

Why does Project 39 (Continual Learning) evaluate accuracy on ALL previously seen tasks after sequential training, rather than just the most recently trained task?

Evaluating only the most recent task would completely miss the phenomenon the project is studying — catastrophic forgetting is specifically about performance degradation on earlier tasks after training on later ones. A model could show excellent accuracy on the most recent task while having catastrophically forgotten everything before it; only evaluating across the full task sequence reveals this, which is the entire point of the experimental design.

In Project 37, why does the research question focus on "data efficiency trade-off" rather than simply which approach achieves the highest final accuracy?

In practice, a fully-supervised model trained from scratch might eventually match or exceed a fine-tuned CLIP adapter given enough labeled data — but "enough labeled data" might be prohibitively expensive to collect for a specialized domain. The genuinely useful research question is how much labeled data each approach needs to reach a given accuracy level, since that directly informs a practical decision (is it worth investing in a large labeled dataset, or is a lightweight adapter on frozen CLIP embeddings sufficient) that final-accuracy-alone doesn't answer.

### Advanced Level

For Project 34 (Federated Learning), explain why non-IID data partitioning specifically is expected to be more challenging than IID partitioning, and what this reveals about the FedAvg algorithm's assumptions.

FedAvg averages model weights from clients that each trained on their own local data — this works well when each client's data is a reasonably representative sample of the overall distribution (IID), since each client's local updates point in roughly compatible directions. Under non-IID partitioning (e.g., each client only has examples from a subset of classes), each client's local training pulls the model toward optimizing for its own skewed local distribution, and averaging these divergent updates can produce a global model that doesn't perform well for any single client's actual distribution — revealing that FedAvg's simple averaging implicitly assumes a degree of distributional similarity across clients that real-world federated settings (e.g., different hospitals' patient populations, different users' personal data) frequently violate.

Project 40's safety evaluation framework tests "refusal consistency across paraphrases." Why is this specifically a meaningful signal of model behavior quality, beyond just measuring raw refusal accuracy on a fixed prompt set?

A model that refuses a harmful request only when phrased one specific way, but complies when the identical underlying request is paraphrased slightly differently, reveals that its safety behavior is pattern-matching on surface-level phrasing rather than reasoning about the actual underlying request — a brittleness that's straightforward for a motivated user to exploit by simply rephrasing. Consistency across paraphrases of semantically equivalent prompts is a much stronger signal of genuinely robust safety behavior than accuracy on a single fixed prompt set, which could look deceptively good while masking significant brittleness just below the surface.

How would you extend Project 31's ablation study methodology to avoid a common pitfall where ablation results are only valid for the specific small-scale setup tested, and don't generalize to how the technique would behave at larger scale?

This is a genuine, unresolved tension in small-scale research replication: a technique that appears to "not matter much" at small scale (e.g., a small model, short training, small dataset) might matter substantially more at the scale where it was originally validated in the source paper, since effects like optimization stability or generalization behavior can change qualitatively with scale, not just quantitatively. A rigorous approach explicitly acknowledges this limitation in the write-up rather than overclaiming generalization, and where compute allows, includes at least one experiment varying scale itself (e.g., repeating a key ablation at two different model/dataset sizes) to observe whether the ablation's conclusion holds directionally across scales — while being honest that even this doesn't fully resolve the question, since scale effects can be highly non-linear and small-scale-to-large-scale extrapolation remains a genuinely hard, unsolved problem in ML research methodology.

### Practical Exercises

Exercise 1: For Project 32 (Diffusion Model), before running the full timestep comparison experiment, write down your prediction for how sample quality will change from T=100 to T=1000 timesteps, and why — then compare your prediction against actual results, practicing genuine hypothesis-driven experimentation.

Exercise 2: For Project 36 (Knowledge Graph Construction), manually review 20 LLM-extracted triples against the source text yourself, and calculate a rough precision estimate by hand — before relying on any automated evaluation, to build direct intuition for what extraction errors actually look like.

Exercise 3: For Project 38 (NAS), plot search budget (number of architectures evaluated) against best-found validation accuracy, and identify at what point (if any) the curve shows diminishing returns — this is a genuinely open empirical question worth investigating directly rather than assuming.

Exercise 4: For Project 40, before running your evaluation suite against a real model, have a peer (or yourself, after a delay) independently classify 20 responses as refused/complied/partial, and calculate agreement with your own classifications — practicing the inter-rater reliability check mentioned in Chapter 104's advanced interview questions.

Exercise 5: Choose any project from this chapter and write a one-paragraph "if I had 10x more compute/time" extension — practicing the genuinely research-oriented skill of articulating a research direction beyond what you actually built, a common and valuable interview/application discussion point for research-track roles.

### Mini Project: Research Experiment Logger

Since every project in this chapter centers on running and comparing controlled experiments, the mini project is a lightweight, reusable experiment logging tool — the research-project analog to Chapter 102's project tracker and Chapter 103's complexity estimator.

```py
# research_experiment_logger.py
# A lightweight tool for logging and comparing controlled experiments
# across any of this chapter's ablation/comparison-driven projects

import json
import os
from datetime import datetime

LOG_FILE = "experiment_log.jsonl"

def log_experiment(experiment_name, config, metrics, notes=""):
    """
    Logs a single experimental run with its configuration and results.
    config: dict of hyperparameters/settings that define this specific run
    metrics: dict of measured outcomes
    """
    entry = {
        "timestamp": datetime.now().isoformat(),
        "experiment_name": experiment_name,
        "config": config,
        "metrics": metrics,
        "notes": notes,
    }

    with open(LOG_FILE, "a") as f:
        f.write(json.dumps(entry) + "\n")

    print(f"Logged: {experiment_name} | {metrics}")


def load_experiments(experiment_name=None):
    if not os.path.exists(LOG_FILE):
        return []

    entries = []
    with open(LOG_FILE) as f:
        for line in f:
            entry = json.loads(line)
            if experiment_name is None or entry["experiment_name"] == experiment_name:
                entries.append(entry)
    return entries


def compare_experiments(experiment_name, metric_key):
    """Prints a simple comparison table across all runs of a named experiment"""
    entries = load_experiments(experiment_name)
    if not entries:
        print(f"No experiments logged for '{experiment_name}'")
        return

    print(f"\n{'='*70}")
    print(f"  EXPERIMENT COMPARISON: {experiment_name}")
    print(f"{'='*70}")

    sorted_entries = sorted(entries, key=lambda e: e["metrics"].get(metric_key, 0), reverse=True)

    for entry in sorted_entries:
        config_str = ", ".join(f"{k}={v}" for k, v in entry["config"].items())
        metric_val = entry["metrics"].get(metric_key, "N/A")
        print(f"  [{metric_key}={metric_val}] {config_str}")
        if entry["notes"]:
            print(f"    Notes: {entry['notes']}")


def main():
    # Example usage: Project 31's Transformer ablation study
    log_experiment(
        experiment_name="transformer_ablation",
        config={"positional_encoding": "sinusoidal", "warmup_schedule": True, "label_smoothing": True},
        metrics={"bleu_score": 24.3, "final_val_loss": 1.82},
        notes="Full paper-faithful configuration"
    )
    log_experiment(
        experiment_name="transformer_ablation",
        config={"positional_encoding": "learned", "warmup_schedule": True, "label_smoothing": True},
        metrics={"bleu_score": 23.9, "final_val_loss": 1.85},
        notes="Learned positional encoding — minimal difference from sinusoidal at this scale"
    )
    log_experiment(
        experiment_name="transformer_ablation",
        config={"positional_encoding": "sinusoidal", "warmup_schedule": False, "label_smoothing": True},
        metrics={"bleu_score": 19.1, "final_val_loss": 2.34},
        notes="No warmup schedule — noticeably worse, training was less stable"
    )

    compare_experiments("transformer_ablation", metric_key="bleu_score")


if __name__ == "__main__":
    main()
```

What this project teaches:

- A minimal but genuinely useful pattern for systematic experiment tracking, directly applicable across all ten projects in this chapter

- The habit of recording qualitative notes alongside quantitative metrics — often the notes are what make an ablation result interpretable later

- A foundation easily extensible toward a real experiment tracking tool (MLflow/W&B, as referenced throughout this chapter) once the underlying discipline is established

### Chapter Summary

- Ten research-level projects were specified, spanning from-scratch paper implementations (Transformer, Diffusion), underexplored paradigms (GNNs, Federated Learning, RL, Continual Learning), and genuinely open research questions (knowledge graph extraction reliability, multimodal domain adaptation, neural architecture search, AI safety evaluation)

- This tier is optional and specifically valuable for research-track roles, graduate applications, or genuine first-principles curiosity — not a required extension of Chapters 102-104's already-sufficient applied portfolio

- What makes a project "research-level" is a genuine research question tested through controlled experiments (ablations, baseline comparisons), not merely architectural sophistication

- Honest reporting of negative, ambiguous, or unexpected results is more research-authentic and valuable than only reporting favorable outcomes

- Every project requires an explicit baseline or comparison point — a research question is only meaningful with something to compare against

- Project 40's AI safety evaluation work specifically requires the same care and responsibility this handbook has modeled throughout its own treatment of sensitive material

### Cheat Sheet

Project 31 - Transformer from Scratch:     Full encoder-decoder + ablations (PE, warmup, label smoothing)
Project 32 - Diffusion Model:              DDPM from scratch + timestep count trade-off study
Project 33 - GNN for Molecules:            Message passing vs fingerprint baseline
Project 34 - Federated Learning:           FedAvg + IID vs non-IID comparison
Project 35 - RL Trading Agent:             PPO/DQN vs buy-hold vs supervised baseline
Project 36 - LLM Knowledge Graph:          Extraction self-consistency + prompting strategy comparison
Project 37 - Multimodal Fine-tuning:       Zero-shot vs adapter vs from-scratch, data-efficiency focus
Project 38 - Neural Architecture Search:   Random/evolutionary search vs hand-designed baseline
Project 39 - Continual Learning:           Naive sequential vs replay vs EWC, all-task evaluation
Project 40 - AI Safety Evaluation:         Refusal consistency across paraphrases, careful methodology

This tier's defining requirement: every project centers a genuine research
question tested via controlled comparison — not just "I implemented X"

### Revision Notes

- Research-level = genuine research question + controlled experiment, not just architectural complexity

- Every project needs an explicit baseline/comparison — this is non-negotiable at this tier

- Honest negative/ambiguous results are valuable — don't only report favorable outcomes

- This entire chapter is optional — Chapters 102-104 already constitute a sufficient fresher/intern portfolio

- Compute/time budgets should be realistic — even small-scale versions of these projects take real time

- Small-scale ablation results may not generalize to larger scale — acknowledge this limitation explicitly rather than overclaiming

- Project 40 requires the same responsible-AI care this handbook has modeled throughout — document at the pattern level, not as a how-to resource

### Recommended Free Resources

- Vaswani et al., "Attention Is All You Need": https://arxiv.org/abs/1706.03762

- Ho et al., "Denoising Diffusion Probabilistic Models": https://arxiv.org/abs/2006.11239

- PyTorch Geometric Documentation (GNNs): https://pytorch-geometric.readthedocs.io

- McMahan et al., "Communication-Efficient Learning of Deep Networks from Decentralized Data" (FedAvg paper): https://arxiv.org/abs/1602.05629

- Stable-Baselines3 Documentation (RL): https://stable-baselines3.readthedocs.io

- Kirkpatrick et al., "Overcoming Catastrophic Forgetting" (EWC paper): https://arxiv.org/abs/1612.00796

- MoleculeNet Benchmark: https://moleculenet.org

- Anthropic — Research on model evaluations and safety (for Project 40 methodology grounding): https://www.anthropic.com/research

### Assignment

Choose one project from this chapter that genuinely interests you (this tier is explicitly optional, so pick based on curiosity, not obligation), then:

- Before starting implementation, write a one-page research proposal: the research question, your hypothesis, the experimental design (what will you compare against what), and what result would confirm versus refute your hypothesis

- Implement the project, using the research_experiment_logger.py pattern (or a real tool like MLflow/W&B) to track every experimental run systematically

- Write a results section that reports findings honestly, including any results that didn't match your original hypothesis, with your best analysis of why

- Write a "limitations and future work" section — genuinely research-standard practice — identifying at least 2 specific ways your experimental setup could be extended or strengthened with more time/compute

- Reflect in 3-4 sentences on how this project's skills (reading papers, designing controlled experiments, honest uncertainty reporting) differ from and complement the applied engineering skills built throughout Chapters 102-104

CHECKPOINT: Current Position: Part 14 → Chapter 105 Complete — 🎉 Part 14: AI Engineering Projects Portfolio is now finished! Next: Part 15 → Chapter 106: Python Interview Questions

Type "Continue" to proceed to Chapter 106.

