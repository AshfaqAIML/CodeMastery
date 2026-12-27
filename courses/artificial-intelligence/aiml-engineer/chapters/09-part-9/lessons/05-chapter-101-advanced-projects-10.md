---
lesson_id: AIML-ENGINEER-CH09-L05
title: "Advanced Projects (10)"
chapter_id: AIML-ENGINEER-CH09
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 28
order: 5
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-101-advanced-projects-10"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Advanced Projects (10)

### Learning Objectives

By the end of this chapter you will be able to:

- Build ten advanced ML/AI projects combining multi-agent systems, full MLOps pipelines, and multimodal architectures

- Apply production-grade engineering practices (CI/CD, monitoring, evaluation frameworks) alongside advanced modeling techniques

- Recognize the qualitative jump from intermediate projects (Chapter 103) to genuinely senior-adjacent engineering work

- Combine multiple parts of this handbook (GenAI, MLOps, CV, NLP, System Design) into single, integrated systems

- Write resume-ready descriptions calibrated to advanced technical depth, suitable for competitive AI Engineer roles

### Introduction

If Chapter 103's projects proved you can build real deep learning and GenAI applications, this chapter's ten projects prove you can build systems — integrated, production-minded pipelines that combine multiple advanced techniques the way an actual AI Engineer role would demand. These projects draw directly on Part 11's advanced GenAI material (agents, fine-tuning, evaluation), Part 12's full MLOps stack, and Part 9's advanced CV — often combining several of these within a single project.

This is also the tier where portfolio projects start to closely resemble Chapter 96's MLOps projects and Chapter 97-101's system design case studies made real — the throughline across this entire handbook converges here. Expect each project to take one to several weeks of focused work, not days.

### Project 21: Multi-Agent Research Assistant (LangGraph)

### Overview

A multi-agent system that researches a topic by decomposing it into sub-questions, delegating research to specialized agents, and synthesizing findings into a coherent report — a direct, full-scale implementation of Chapter 78 and 81's multi-agent material.

### Architecture

User research query
      │
Planner Agent: decomposes query into sub-questions
      │
      ├──► Research Agent 1 (web search tool) ──► findings
      ├──► Research Agent 2 (web search tool) ──► findings
      └──► Research Agent 3 (web search tool) ──► findings
      │
Synthesis Agent: combines all findings into a coherent report
      │
Critique Agent: reviews the report for gaps/contradictions, may trigger
additional research rounds (LangGraph cycles, per Chapter 78.5)
      │
Final report with citations

### Tech Stack

### Dataset

No fixed dataset — designed to research arbitrary user-provided topics, tested across at least 5 genuinely different topic domains during development.

### Folder Structure

multi_agent_research_assistant/
├── src/
│   ├── agents/
│   │   ├── planner.py
│   │   ├── researcher.py
│   │   ├── synthesizer.py
│   │   └── critic.py
│   ├── graph.py            # LangGraph state graph definition
│   └── tools.py
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a multi-agent research assistant using LangGraph, with planner/researcher/synthesizer/critic agent roles and cyclical self-critique for iterative report refinement; integrated web search tool use via function calling.

### Project 22: End-to-End MLOps Pipeline (MLflow + DVC + CI/CD)

### Overview

An extended, more rigorous version of Chapter 96's Project 1 and 2 combined — a fully automated pipeline where a code push triggers testing, training, evaluation-gated model promotion, and deployment, with genuine CI/CD (not just local scripts).

### Architecture

Git push (new code or new data version)
      │
GitHub Actions CI Pipeline triggered:
  1. Run unit tests (data validation, preprocessing logic)
  2. Run DVC pipeline (preprocess -> train -> evaluate)
  3. Compare new model metrics against current production model
  4. IF better: register new model version in MLflow, tag as "staging"
  5. Run integration tests against the staging model's API
  6. IF integration tests pass: promote to "production", deploy container
      │
Automated rollback trigger if post-deploy monitoring detects a regression

### Tech Stack

### Dataset

Reuses any earlier tabular project's dataset (Project 5's churn data is a strong fit) — the focus is entirely pipeline engineering, not new modeling.

### Folder Structure

end_to_end_mlops_cicd/
├── .github/workflows/
│   ├── ci_pipeline.yml
│   └── deploy.yml
├── src/
├── tests/
│   ├── test_data_validation.py
│   ├── test_training.py
│   └── test_api_integration.py
├── dvc.yaml
├── Dockerfile
└── README.md

### Resume Description

Built a fully automated CI/CD MLOps pipeline using GitHub Actions, DVC, and MLflow — code pushes trigger automated testing, conditional model promotion based on evaluation gates, and containerized deployment with rollback capability.

### Project 23: Real-Time Object Detection System (YOLOv8 + FastAPI)

### Overview

An extended, production-hardened version of Chapter 62's mini project and Chapter 65's Project 2 — this version adds WebSocket streaming for continuous video, request queuing under load, and genuine latency benchmarking, turning a working demo into a stress-tested service.

### Architecture

Video stream (webcam or uploaded video file)
      │
Frame extraction + queuing (avoid blocking on slow inference)
      │
YOLOv8 inference (batched where possible)
      │
WebSocket connection streams annotated frames back to client in real time
      │
Load testing: simulate concurrent clients, measure p50/p95/p99 latency
      │
Horizontal scaling test: run multiple container replicas behind a load balancer

### Tech Stack

### Dataset

COCO-pretrained weights are sufficient; the focus is systems engineering under load, not new detection accuracy.

### Folder Structure

realtime_detection_system_v2/
├── app/
│   ├── main.py
│   ├── websocket_handler.py
│   └── frame_queue.py
├── load_testing/
│   └── locustfile.py
├── nginx/
│   └── nginx.conf
├── docker-compose.yml
└── README.md

### Resume Description

Extended a YOLOv8 detection service with WebSocket-based real-time video streaming and horizontal scaling behind a load balancer; benchmarked p95 latency under simulated concurrent load using Locust.

### Project 24: LLM Fine-Tuning Pipeline (LoRA + Unsloth)

### Overview

A complete parameter-efficient fine-tuning pipeline — taking an open-weight LLM and fine-tuning it on a custom instruction dataset using LoRA, directly implementing Chapter 82's fine-tuning material end-to-end, including before/after evaluation.

### Architecture

Custom instruction dataset (prompt/response pairs, domain-specific)
      │
Base open-weight model (e.g., Llama 3 8B or Mistral 7B)
      │
LoRA fine-tuning via Unsloth (Chapter 82.9) — efficient, single-GPU feasible
      │
Evaluation:
  - Base model vs fine-tuned model on held-out test prompts
  - LLM-as-judge scoring (Chapter 83.4) for response quality comparison
  - Domain-specific task accuracy if applicable
      │
Merge LoRA adapter + export for serving (via vLLM, per Chapter 95)

### Tech Stack

### Dataset

A custom-built instruction dataset (100-500 examples) for a specific domain (e.g., customer support responses in a particular style, or code explanation in a specific format) — building this dataset is itself a meaningful part of the project.

### Folder Structure

llm_finetuning_lora/
├── data/
│   └── instruction_dataset.jsonl
├── src/
│   ├── prepare_dataset.py
│   ├── finetune_lora.py
│   ├── evaluate_before_after.py
│   └── merge_and_export.py
├── eval_results/
├── requirements.txt
└── README.md

### Resume Description

Fine-tuned Llama 3 8B using LoRA via Unsloth on a custom domain-specific instruction dataset, with LLM-as-judge evaluation showing [X]% preference for fine-tuned responses over the base model; deployed via vLLM.

### Project 25: Medical Image Segmentation (U-Net)

### Overview

An extended, rigorously evaluated version of Chapter 63's mini project — full U-Net training on a real (not synthetic) medical imaging dataset, with proper cross-validation and the kind of honest limitations discussion emphasized in Chapter 65's medical-domain framing guidance.

### Architecture

Real medical imaging dataset (e.g., lung CT scans, skin lesion images)
      │
Data augmentation (domain-appropriate, per Chapter 65's medical note)
      │
U-Net training with combined BCE + Dice loss (Chapter 63)
      │
K-fold cross-validation (not a single train/val split — more rigorous
for a small medical dataset where a single split's results can be noisy)
      │
Evaluation: Dice coefficient, IoU, per-fold variance reporting
      │
Grad-CAM style attention visualization adapted for segmentation output

### Tech Stack

### Dataset

A public medical segmentation dataset (e.g., the "Lung Segmentation" dataset on Kaggle, or ISIC skin lesion segmentation) — a genuinely more complex dataset than the synthetic data used in Chapter 63's mini project.

### Folder Structure

medical_image_segmentation_advanced/
├── data/
├── src/
│   ├── dataset.py
│   ├── unet_model.py
│   ├── train_kfold.py
│   └── evaluate.py
├── results/
│   └── fold_metrics.json
├── requirements.txt
└── README.md

### Resume Description

Trained a U-Net for medical image segmentation with 5-fold cross-validation, achieving a mean Dice coefficient of [X] ± [Y] across folds; included explicit clinical-use limitations documentation per responsible-AI practice.

### Project 26: RAG with Hybrid Search and Reranking

### Overview

A production-grade upgrade of Project 13's PDF chatbot — adding hybrid retrieval (BM25 + semantic, per Chapter 99), a cross-encoder reranking stage, and formal RAGAS evaluation, directly implementing Chapter 76's advanced RAG techniques end-to-end.

### Architecture

Document corpus (multi-document, not single PDF)
      │
Indexing: BM25 inverted index + dense embedding index (Chapter 75-76)
      │
Query -> Hybrid retrieval (BM25 + semantic in parallel, RRF fusion per Chapter 99)
      │
Cross-encoder reranking (Chapter 76.8) of the fused candidate set
      │
LLM generation grounded in reranked top-K chunks
      │
RAGAS evaluation: faithfulness, answer relevance, context precision/recall
(Chapter 76.12, Chapter 83.3)

### Tech Stack

### Dataset

A multi-document corpus with a hand-labeled evaluation set (query + expected answer + relevant source chunks) — building this evaluation set is a core deliverable, not an afterthought.

### Folder Structure

advanced_rag_hybrid_rerank/
├── data/
│   ├── corpus/
│   └── eval_set.jsonl
├── src/
│   ├── indexing.py
│   ├── hybrid_retrieval.py
│   ├── reranking.py
│   ├── generation.py
│   └── ragas_evaluation.py
├── results/
├── requirements.txt
└── README.md

### Resume Description

Built a production-grade RAG system with hybrid BM25+semantic retrieval, cross-encoder reranking, and RAGAS-based evaluation (faithfulness, relevance, context precision), demonstrating [X]% improvement in faithfulness over naive single-retriever RAG.

### Project 27: AI Content Moderation System

### Overview

A working, multi-tier implementation of Chapter 101's content moderation system design case study — a real (not simulated) text/image moderation pipeline with a fast filter, a fine-tuned classifier, and explicit per-category threshold tuning.

### Architecture

Content submission (text and/or image)
      │
Fast filter: keyword/hash-based blocklist (instant, high-confidence catches)
      │
Fine-tuned classifier (text: fine-tuned BERT per-category; image: fine-tuned
CNN/ViT classifier) scores remaining content
      │
Per-category threshold routing (auto-allow / human review / auto-remove,
per Chapter 101's three-tier pattern)
      │
Human review queue simulation with a simple review interface
      │
Metrics dashboard: precision/recall per category, review queue depth

### Tech Stack

### Dataset

A public toxic comment/content moderation dataset (e.g., the "Jigsaw Toxic Comment Classification" dataset) for the text component; a public inappropriate-image-classification dataset for the image component if pursuing the multimodal version.

### Folder Structure

ai_content_moderation_system/
├── data/
├── src/
│   ├── fast_filter.py
│   ├── text_classifier.py
│   ├── image_classifier.py
│   ├── routing_engine.py
│   └── review_queue.py
├── dashboard/
│   └── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a multi-tier content moderation system with fast-filter/classifier/human-review cascading, per-category fine-tuned classifiers, and a Streamlit metrics dashboard tracking precision/recall by harm category and review queue depth.

### Project 28: Multimodal QA System (CLIP + LLM)

### Overview

A visual question-answering system that combines CLIP-based image understanding with an LLM to answer natural-language questions about images — a genuine multimodal fusion project directly implementing Chapter 64's CLIP material combined with Chapter 80's LLM/agent patterns.

### Architecture

User uploads image + asks a natural-language question about it
      │
Option A: CLIP zero-shot classification against candidate answer categories
          (works for simpler, closed-set questions)
      │
Option B: Image -> caption/description (via BLIP, Chapter 64) -> feed
          description + question into an LLM for open-ended reasoning
          (works for more complex, open-ended questions)
      │
Router: classify question complexity/type, dispatch to the appropriate path
      │
Answer generation with confidence indication

### Tech Stack

### Dataset

A subset of the VQA (Visual Question Answering) dataset for evaluation, or a custom small hand-built test set of image/question/answer triples spanning both simple and complex question types.

### Folder Structure

multimodal_qa_system/
├── src/
│   ├── clip_pipeline.py
│   ├── caption_pipeline.py
│   ├── question_router.py
│   └── answer_generator.py
├── eval/
│   └── vqa_test_set.json
├── app.py
├── requirements.txt
└── README.md

### Resume Description

Built a multimodal visual question-answering system combining CLIP zero-shot classification and BLIP-based captioning with LLM reasoning, with a question-complexity router directing simple versus open-ended questions to the appropriate pipeline.

### Project 29: Autonomous AI Agent with Tool Use

### Overview

A single, capable autonomous agent (distinct from Project 21's multi-agent system) that can use multiple tools — web search, code execution, file operations, calculator — to complete complex, multi-step tasks, directly implementing Chapter 80's full agent material including planning and memory.

### Architecture

User task (e.g., "find the current price of X, calculate Y, and save a
summary to a file")
      │
Agent reasoning loop (ReAct pattern, Chapter 80.2):
  Thought -> Action (tool call) -> Observation -> repeat until task complete
      │
Available tools: web search, Python code execution (sandboxed), file
read/write, calculator
      │
Short-term memory: conversation/task history within the session
Long-term memory: persisted key facts across sessions (Chapter 80.5)
      │
Task completion detection + final summary to user

### Tech Stack

### Dataset

No fixed dataset — evaluated against a hand-built set of 10-15 multi-step tasks of varying complexity, explicitly including tasks designed to test tool-selection correctness and failure recovery.

### Folder Structure

autonomous_agent_tool_use/
├── src/
│   ├── agent_loop.py
│   ├── tools/
│   │   ├── web_search.py
│   │   ├── code_executor.py
│   │   ├── file_ops.py
│   │   └── calculator.py
│   ├── memory/
│   │   ├── short_term.py
│   │   └── long_term.py
├── eval/
│   └── task_suite.json
├── requirements.txt
└── README.md

### Resume Description

Built an autonomous ReAct-pattern agent with multi-tool access (web search, sandboxed code execution, file I/O) and persistent long-term memory via vector storage; evaluated against a custom 15-task suite measuring tool-selection accuracy and task completion rate.

### A Critical Safety Note

Code execution tools require careful sandboxing — never execute LLM-generated code with unrestricted system access. Use a properly isolated execution environment (restricted subprocess with resource limits, or a dedicated sandboxing service) and treat this as a first-class security requirement of the project, not an afterthought, directly connecting to the malicious-code caution embedded throughout this handbook's own operating principles.

### Project 30: LLM Evaluation and Monitoring Dashboard

### Overview

A complete, working implementation of the LLMOps evaluation and monitoring concepts from Chapters 83 and 95 — a dashboard that tracks quality, cost, and latency for an LLM application over time, combining RAGAS-style evaluation with Langfuse-style tracing into a single, unified view.

### Architecture

LLM application (reuse Project 13 or 26's RAG chatbot as the monitored system)
      │
Instrumentation layer: logs every request's prompt, response, latency,
token usage, and cost (Chapter 95's tracking patterns)
      │
Periodic evaluation job: samples recent interactions, scores them via
LLM-as-judge (Chapter 83.4) for faithfulness/relevance
      │
Time-series storage (SQLite, per Chapter 96's monitoring dashboard pattern)
      │
Streamlit dashboard:
  - Cost over time, broken down by model/endpoint
  - Latency percentiles (p50/p95/p99)
  - Quality scores over time (with alerting if quality drops)
  - Sample of recent low-scoring interactions for manual review

### Tech Stack

### Dataset

Generated from actual usage of a monitored LLM application (Project 13 or 26) — this project's data is the operational log of another project, reinforcing the full lifecycle view emphasized throughout Part 12.

### Folder Structure

llm_eval_monitoring_dashboard/
├── src/
│   ├── instrumentation.py
│   ├── periodic_evaluator.py
│   └── metrics_storage.py
├── dashboard/
│   └── app.py
├── monitoring.db
├── requirements.txt
└── README.md

### Resume Description

Built an LLM application monitoring dashboard tracking cost, latency percentiles, and LLM-as-judge quality scores over time, with automated alerting on quality degradation — providing full-lifecycle observability for a production RAG system.

### Common Mistakes Across All Ten Projects

Building the advanced technique without the evaluation rigor to prove it works. At this tier, "I fine-tuned a model with LoRA" or "I built a multi-agent system" is not itself evidence of quality — every project in this chapter includes an explicit evaluation component precisely because that's what separates genuine advanced work from an impressive-sounding but unverified claim.

Treating multi-agent/agentic projects (21, 29) as automatically more impressive than a well-executed single-model project. Complexity is not inherently valuable — these projects are valuable specifically because they solve problems that genuinely require that complexity (multi-step reasoning, tool orchestration), not because "agent" sounds more advanced than "classifier."

Skipping cost and safety considerations for agent/LLM-heavy projects (21, 24, 29, 30). Unbounded agent loops, unsandboxed code execution, and unmonitored LLM costs are genuine production risks, not implementation details to defer — Project 29's safety note applies in spirit across every agentic project in this chapter.

Under-scoping the evaluation dataset for fine-tuning or RAG projects (24, 26). A fine-tuning or RAG evaluation with only 5-10 test examples produces noisy, low-confidence conclusions — invest real time in building a genuinely useful evaluation set, since this is often more valuable engineering effort than the model/pipeline configuration itself.

Not connecting these projects back to the system design reasoning from Part 13. Every project in this chapter maps directly to a Chapter 97-101 case study — explicitly articulating that connection (which trade-offs did you navigate, matching the language from those chapters) significantly strengthens how the project reads to an interviewer familiar with that framework.

### Interview Questions

### Beginner Level

Why does Project 22's CI/CD pipeline include an evaluation gate before promoting a new model to production, rather than promoting automatically after training completes?

Training completing successfully only confirms the process ran without errors — it says nothing about whether the resulting model is actually better than what's currently in production. An evaluation gate explicitly compares the new candidate against the current production model's metrics, ensuring only genuine improvements get promoted, directly implementing the principle from Chapter 96's automated retraining pipeline that retraining doesn't guarantee improvement.

Why does Project 25 use k-fold cross-validation instead of a single train/validation split?

Medical imaging datasets are often small, and a single train/validation split's results can vary significantly depending on which specific examples happen to land in each split — this variance can make a single split's reported metric unreliable or misleading. K-fold cross-validation trains and evaluates across multiple different splits and reports the mean and variance, giving a much more statistically reliable estimate of true model performance, which matters especially in a domain where evaluation claims carry real weight.

### Intermediate Level

In Project 26, why is a cross-encoder reranking stage added after hybrid retrieval, rather than just using the RRF-fused ranking directly?

RRF fusion combines two retrieval systems' rank positions using a simple, fixed formula that doesn't have access to deep semantic understanding of the query-document relationship — it's a fast, zero-training heuristic. A cross-encoder reranker jointly processes the query and each candidate document together (rather than encoding them independently, as in the initial retrieval stage), allowing it to capture finer-grained relevance signals that neither BM25 nor independent dense embeddings can, at the cost of being too slow to run over the full corpus — which is exactly why it's applied only to the smaller, already-filtered candidate set from hybrid retrieval, the same two-stage efficiency pattern from Chapter 97.

Why does Project 29's agent architecture require both short-term and long-term memory, rather than just including the full conversation history in every prompt?

Short-term memory (the current session's conversation/task history) is necessary for coherent multi-step reasoning within a single task, but including everything in every prompt doesn't scale — context windows are finite (Chapter 72.4) and cost scales with token count (Chapter 95). Long-term memory, persisted outside the prompt (e.g., in a vector store), allows the agent to recall relevant facts from previous sessions without needing to re-include an ever-growing conversation history in every single call, retrieving only what's relevant to the current task via similarity search rather than brute-force inclusion.

Why does Project 30 track quality scores over time using periodic LLM-as-judge evaluation rather than evaluating every single production request?

Evaluating every request with an LLM-as-judge doubles (at minimum) the LLM API cost and latency of the entire system, since each evaluation is itself an LLM call — this is rarely justified for ongoing production monitoring. Periodic sampling (evaluating a representative subset of recent interactions on a schedule) provides a statistically meaningful signal of quality trends at a small fraction of the cost, which is the standard practical trade-off in real LLMOps monitoring, directly mirroring the sampling-based evaluation approach referenced in Chapter 83.

### Advanced Level

For Project 21's multi-agent research assistant, what failure modes are specific to the multi-agent architecture that wouldn't occur in a single-agent system, and how would you design monitoring to catch them?

Multi-agent-specific failure modes include: agents producing contradictory findings that the synthesis agent fails to reconcile or flag; the critique agent triggering excessive research cycles without converging (an infinite or near-infinite loop risk unique to cyclical multi-agent graphs); and error propagation, where one research agent's flawed finding gets treated as ground truth by downstream agents without independent verification. Monitoring should explicitly track the number of critique-triggered research cycles per query (flagging queries that hit an unusually high cycle count as a signal of non-convergence), log each agent's individual output separately (not just the final synthesized report) to enable tracing which agent introduced an error, and potentially include a final consistency check comparing the synthesis agent's claims against the raw findings from each research agent.

Project 24's fine-tuning pipeline uses LLM-as-judge to compare the base model against the fine-tuned model. What are the risks of this evaluation approach, and how would you mitigate them?

LLM-as-judge evaluation carries several risks: the judge model may have systematic biases (e.g., preferring longer, more verbose responses regardless of actual quality, or being influenced by response ordering/position bias), and if the judge model is from the same family or shares training data characteristics with either model being compared, it may have subtle correlated preferences that don't reflect genuine quality differences. Mitigations include randomizing response order presented to the judge (to control for position bias), using a judge model architecturally distinct from both models under comparison where feasible, supplementing LLM-as-judge scores with a smaller-scale human evaluation on a subset of examples to validate the judge's scores actually correlate with genuine human quality perception, and reporting inter-rater agreement if multiple judge calls or human raters are used, rather than trusting a single judge score as ground truth.

How would you extend Project 27's content moderation system to detect and respond to the specific feedback loop and subgroup-performance-gap failure modes discussed in Chapter 101, using only the components already described in this project?

For the feedback loop risk: track the distribution of harm categories and confidence scores flagged by the fast filter versus the fine-tuned classifier over time — if the fast filter (which uses a static, human-curated blocklist) is catching a growing share of total flagged content relative to the learned classifier, that's a signal the learned classifier's training data may be growing stale relative to evolving evasion patterns, warranting a retraining trigger. For subgroup performance gaps: extend the metrics dashboard already built in this project to break down precision/recall not just by harm category (as originally specified) but also by content language/locale where that metadata is available, explicitly surfacing any language with meaningfully lower recall than the aggregate — reusing the exact per-category threshold and monitoring infrastructure already built for harm categories, just applied along an additional dimension, rather than requiring new architecture.

### Practical Exercises

Exercise 1: For Project 22, deliberately introduce a regression (a change that measurably degrades model quality) and verify your CI/CD evaluation gate correctly blocks promotion to production — testing that your safety mechanism actually works, not just assuming it does.

Exercise 2: For Project 24, before fine-tuning, write out your held-out evaluation prompts FIRST, and resist the temptation to peek at fine-tuned model outputs while writing them — this practices genuine held-out evaluation discipline rather than unconsciously tailoring your test set to flatter your results.

Exercise 3: For Project 29, design and run at least 2 deliberately adversarial or ambiguous tasks (e.g., a task requiring a tool your agent doesn't have) and document how the agent handles the failure — this is exactly the kind of "what are the limitations" material interviewers probe on.

Exercise 4: For Project 26, compute RAGAS metrics separately for naive single-retriever RAG versus your full hybrid+reranking pipeline on the identical evaluation set, and report both numbers side by side — quantifying the improvement explicitly, following the same baseline-comparison discipline established in Chapter 103.

Exercise 5: Choose any two projects from this chapter and explicitly map each back to the corresponding Chapter 97-101 system design case study, writing 2-3 sentences per project on which specific trade-offs from that chapter you navigated in the implementation.

### Mini Project: Advanced Portfolio Narrative Builder

Since this chapter's ten projects are explicitly designed to combine into a coherent, senior-level portfolio story (not just ten disconnected exercises), the mini project is a tool to help construct that narrative explicitly.

```py
# portfolio_narrative_builder.py
# Helps construct a coherent portfolio narrative connecting completed
# advanced projects to specific system design competencies and handbook chapters

PROJECT_COMPETENCY_MAP = {
    "Multi-Agent Research Assistant": {
        "competencies": ["agent orchestration", "cyclical reasoning", "tool use"],
        "system_design_link": "Chapter 97 (framework) + Chapter 80-81 (agents)",
    },
    "End-to-End MLOps CI/CD": {
        "competencies": ["automated evaluation gating", "CI/CD", "rollback safety"],
        "system_design_link": "Chapter 96 (MLOps projects)",
    },
    "Real-Time Object Detection (scaled)": {
        "competencies": ["horizontal scaling", "load testing", "real-time streaming"],
        "system_design_link": "Chapter 97 (scalability patterns)",
    },
    "LLM Fine-Tuning Pipeline": {
        "competencies": ["parameter-efficient fine-tuning", "LLM-as-judge evaluation"],
        "system_design_link": "Chapter 82-83 (fine-tuning + evaluation)",
    },
    "Medical Image Segmentation (advanced)": {
        "competencies": ["cross-validation rigor", "responsible AI framing"],
        "system_design_link": "Chapter 63 (segmentation) + Chapter 65 (honest framing)",
    },
    "Advanced RAG Hybrid+Rerank": {
        "competencies": ["hybrid retrieval", "reranking", "RAGAS evaluation"],
        "system_design_link": "Chapter 99 (search) + Chapter 100 (RAG design)",
    },
    "AI Content Moderation System": {
        "competencies": ["multi-tier decision routing", "per-category thresholds"],
        "system_design_link": "Chapter 101 (content moderation case study)",
    },
    "Multimodal QA System": {
        "competencies": ["multimodal fusion", "query routing"],
        "system_design_link": "Chapter 64 (CLIP/BLIP) + Chapter 101 (fusion strategies)",
    },
    "Autonomous Agent with Tool Use": {
        "competencies": ["ReAct reasoning", "sandboxed execution", "memory systems"],
        "system_design_link": "Chapter 80 (agents)",
    },
    "LLM Eval and Monitoring Dashboard": {
        "competencies": ["LLMOps observability", "cost/latency/quality tracking"],
        "system_design_link": "Chapter 95 (LLMOps) + Chapter 96 (monitoring dashboard)",
    },
}


def build_narrative(completed_projects):
    print("=" * 70)
    print("  PORTFOLIO NARRATIVE SUMMARY")
    print("=" * 70)

    all_competencies = set()
    for project in completed_projects:
        info = PROJECT_COMPETENCY_MAP.get(project)
        if not info:
            print(f"  [Unknown project: {project}]")
            continue

        print(f"\n{project}")
        print(f"  Competencies: {', '.join(info['competencies'])}")
        print(f"  Connects to: {info['system_design_link']}")
        all_competencies.update(info["competencies"])

    print(f"\n{'='*70}")
    print(f"  COMBINED COMPETENCY COVERAGE ({len(all_competencies)} distinct areas)")
    print(f"{'='*70}")
    for comp in sorted(all_competencies):
        print(f"  - {comp}")

    print("\nSuggested narrative framing for interviews:")
    print("  'My portfolio demonstrates end-to-end AI engineering: from")
    print("   agentic reasoning systems, through production MLOps automation,")
    print("   to rigorous evaluation practices across both classical ML and")
    print("   GenAI applications — not just individual model training.'")


def main():
    completed = [
        "Multi-Agent Research Assistant",
        "Advanced RAG Hybrid+Rerank",
        "LLM Eval and Monitoring Dashboard",
    ]
    build_narrative(completed)


if __name__ == "__main__":
    main()
```

What this project teaches:

- Explicitly constructing the "why these projects together" narrative that interviewers respond well to, rather than leaving portfolio coherence implicit

- Reinforcing the connective tissue between Part 14's projects and Part 13's system design framework one more time, at the highest project tier

- A capstone-style tool that naturally extends into Chapter 105's research-level projects and directly into Part 15's interview preparation and Part 16's resume-building material

### Chapter Summary

- Ten advanced projects were specified, spanning multi-agent systems, full CI/CD MLOps pipelines, LLM fine-tuning, advanced RAG, multimodal QA, and LLMOps monitoring — combining multiple parts of this handbook into integrated systems

- This tier is distinguished by production-mindedness: evaluation gates, safety sandboxing, cost/latency monitoring, and rigorous statistical evaluation (cross-validation, held-out test sets) are core requirements, not polish

- Every project in this chapter maps directly to a Part 13 system design case study, and explicitly articulating that connection strengthens how the project reads in an interview

- Complexity (multi-agent, fine-tuning, hybrid retrieval) is valuable specifically because it solves problems that genuinely require it — not as an end in itself

- Safety and cost considerations (sandboxed code execution, bounded agent loops, sampled rather than exhaustive LLM-as-judge evaluation) are explicit, first-class requirements at this tier

- These ten projects are designed to combine into a single, coherent portfolio narrative demonstrating end-to-end AI engineering readiness, not ten disconnected technical exercises

### Cheat Sheet

Project 21 - Multi-Agent Research Assistant:  LangGraph, planner/researcher/synthesizer/critic
Project 22 - End-to-End MLOps CI/CD:          GitHub Actions + DVC + MLflow, evaluation-gated promotion
Project 23 - Real-Time Detection (scaled):    YOLOv8 + WebSockets + load testing + horizontal scaling
Project 24 - LLM Fine-Tuning (LoRA):          Unsloth + custom instruction data + LLM-as-judge eval
Project 25 - Medical Segmentation (advanced): U-Net + k-fold CV + responsible-AI framing
Project 26 - Advanced RAG (hybrid+rerank):    BM25+semantic+cross-encoder+RAGAS
Project 27 - Content Moderation System:       Fast filter + classifier + per-category thresholds
Project 28 - Multimodal QA:                   CLIP + BLIP + LLM + question router
Project 29 - Autonomous Agent (tool use):     ReAct + sandboxed tools + short/long-term memory
Project 30 - LLM Eval/Monitoring Dashboard:   Instrumentation + LLM-as-judge + cost/latency tracking

This tier's non-negotiables:
[ ] Explicit evaluation gate before any "promotion" claim
[ ] Held-out test sets built BEFORE seeing results (no peeking)
[ ] Sandboxed/bounded execution for any agentic/code-execution component
[ ] Baseline comparison numbers reported alongside advanced technique results
[ ] Each project explicitly mapped to its Part 13 system design analog

### Revision Notes

- This tier requires production-mindedness: evaluation gates, safety, cost/latency monitoring are core, not optional polish

- Complexity must be justified by genuine problem requirements — an agent system isn't automatically better than a well-scoped single model

- Cross-validation (not single splits) for small, high-stakes evaluation datasets (Project 25)

- Cross-encoder reranking earns its cost by operating only on a small, pre-filtered candidate set — same two-stage efficiency principle throughout the handbook

- LLM-as-judge evaluation has real biases (verbosity, position, model-family correlation) — mitigate, don't blindly trust

- Every project in this chapter has a direct Part 13 system design analog — use that mapping explicitly in interview narratives

- Sandboxing agentic code execution is a first-class safety requirement, not an implementation detail

### Recommended Free Resources

- LangGraph Documentation (multi-agent patterns): https://langchain-ai.github.io/langgraph/

- Unsloth Documentation (efficient LoRA fine-tuning): https://docs.unsloth.ai

- RAGAS Documentation: https://docs.ragas.io

- Locust (load testing) Documentation: https://locust.io

- Jigsaw Toxic Comment Classification (Kaggle): https://www.kaggle.com/c/jigsaw-toxic-comment-classification-challenge

- VQA Dataset: https://visualqa.org

### Assignment

Complete two of the ten projects in this chapter, selected to be genuinely complementary (e.g., one GenAI-heavy project and one MLOps/systems-heavy project), then:

- Use the portfolio_narrative_builder.py tool (extended with your actual completed projects) to write your own combined competency narrative

- For each project, explicitly document the evaluation methodology used (evaluation gate logic, cross-validation setup, or LLM-as-judge protocol) in a dedicated README section, including any limitations you identified in that methodology itself

- Push both to GitHub with complete READMEs, following the established checklist from Chapters 65, 102, and 103

- Write and rehearse a combined 3-minute narrative (not two separate 90-second walkthroughs) that presents both projects as part of one coherent engineering story

- Identify the single most difficult technical decision you made across both projects, and write a full paragraph explaining the trade-off, the alternatives you considered, and why you chose as you did — this is direct preparation for Part 15's deep technical interview questions

CHECKPOINT: Current Position: Part 14 → Chapter 104 Complete Next: Part 14 → Chapter 105: Research-Level Projects (10)

Type "Continue" to proceed to Chapter 105.

