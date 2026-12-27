---
lesson_id: AIML-ENGINEER-CH06-L10
title: "LLM Fundamentals"
chapter_id: AIML-ENGINEER-CH06
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 24
order: 10
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-70-llm-fundamentals"
---

**Summary.** ================================================
**Prerequisites.** None recorded.

---

# LLM Fundamentals

================================================

### Learning Objectives

By the end of this chapter you will be able to:

- Explain what Large Language Models are and how they differ from earlier NLP models

- Understand the full lifecycle of pre-training, fine-tuning, and alignment

- Explain tokenization schemes (BPE, WordPiece, SentencePiece) and their tradeoffs

- Understand context windows, token limits, and their practical implications

- Explain emergent abilities and why scale changes model behavior qualitatively

- Compare the major open and closed source LLMs available in 2026

- Understand the major LLM benchmarks and their limitations

- Apply this foundational knowledge to make informed model-selection decisions

### Introduction

Everything in Part 10 built toward this moment. You now understand transformers, BERT, GPT, and the pre-train/fine-tune paradigm. Large Language Models are what happens when the GPT-style decoder-only architecture is scaled up by orders of magnitude in parameters, training data, and compute — and, as this chapter will show, scale does not just make models "a bit better." It causes genuinely new capabilities to emerge that smaller models simply do not have.

This chapter is the foundation for the rest of Part 11. Every technique that follows — prompt engineering, RAG, agents, fine-tuning — depends on understanding what an LLM fundamentally is, how it was built, and where its capabilities and limitations actually come from. Recruiters in 2026 do not just want engineers who can call an API; they want engineers who understand why the API behaves the way it does.

### What Are Large Language Models

A Large Language Model is a neural network, almost always built on the decoder-only Transformer architecture from Chapter 69, trained on massive amounts of text to predict the next token in a sequence — and scaled to a size (typically billions to hundreds of billions of parameters) where this simple objective produces broad, general-purpose language understanding and generation capabilities.

### The Core Idea Is Deceptively Simple

Given: "The capital of France is"
Predict: "Paris" (highest probability next token)

Given: "def fibonacci(n):\n    if n <= 1:\n        return"
Predict: "n" (highest probability next token in this code context)

Given: "Q: What is 15% of 200?\nA: Let's think step by step."
Predict: "First, we calculate 10% of 200, which is 20..."

The training objective never changes: predict the next token, given everything before it. What changes at scale is the model's ability to internalize grammar, facts, reasoning patterns, coding conventions, and even some ability to follow instructions — all as emergent side effects of getting extremely good at next-token prediction across a vast and diverse training corpus.

### LLM vs Earlier NLP Models

### Pre-training, Fine-tuning, and Alignment

Modern LLM development happens in three distinct stages, each with a different objective, dataset, and cost profile.

### Stage 1: Pre-training

The model is trained from random initialization on a massive, broad corpus (web text, books, code, academic papers) using the next-token prediction objective, at enormous computational cost (often tens of millions of dollars in compute for frontier models).

Objective:  Predict next token
Data:       Trillions of tokens from diverse internet-scale sources
Duration:   Weeks to months on thousands of GPUs/TPUs
Output:     A "base model" — fluent, knowledgeable, but not instruction-following

A raw base model, if prompted with "How do I center a div in CSS?", might just continue with more questions in the same style ("How do I make text bold? How do I add a border?") rather than actually answering — because that pattern is common in its training data (forum question lists). Base models complete patterns; they do not yet inherently want to be helpful.

### Stage 2: Supervised Fine-Tuning (SFT)

The base model is fine-tuned on a smaller, curated dataset of high-quality instruction-response pairs, teaching it the format of being a helpful assistant.

Objective:  Predict the ideal response given an instruction
Data:       Tens of thousands to millions of human-written (instruction, response) pairs
Duration:   Hours to days
Output:     An "instruction-tuned model" — follows instructions, but not yet well-calibrated to preferences

### Stage 3: Alignment (RLHF / DPO)

The instruction-tuned model is further refined using human preference data — humans rank multiple model outputs, and the model is optimized to produce outputs more like the ones humans prefer, while also being trained to refuse harmful requests and communicate with appropriate tone.

Objective:  Maximize alignment with human preferences (helpful, harmless, honest)
Data:       Human preference comparisons (A is better than B)
Technique:  RLHF (Reinforcement Learning from Human Feedback) or DPO (Direct Preference Optimization)
Output:     The final assistant model (e.g., what you interact with via chat interfaces and APIs)

Chapter 82 covers SFT, RLHF, and DPO in full technical depth, including the mathematics and implementation. For now, the key takeaway is: the model you interact with through an API has been shaped by three sequential training stages, each solving a different problem — general knowledge, instruction format, and human preference alignment.

### Tokenization: BPE, WordPiece, SentencePiece

LLMs do not see text as characters or words — they see sequences of tokens, numerical IDs corresponding to subword units. Understanding tokenization is essential because it directly determines cost (API billing is per-token), context window usage, and even subtle model behaviors (like difficulty with character-level tasks such as counting letters).

### Byte Pair Encoding (BPE)

BPE, used by GPT models, builds a vocabulary by iteratively merging the most frequently co-occurring pairs of characters (or bytes) in a training corpus.

```py
import tiktoken

# GPT-4 and GPT-4o use the cl100k_base / o200k_base tokenizers
encoding = tiktoken.encoding_for_model("gpt-4o")

text = "Tokenization is fundamental to understanding LLM costs."
tokens = encoding.encode(text)

print(f"Text: {text}")
print(f"Token count: {len(tokens)}")
print(f"Token IDs: {tokens}")
print(f"Decoded tokens: {[encoding.decode([t]) for t in tokens]}")
```

How BPE is built (conceptually):

- Start with a vocabulary of individual characters/bytes

- Count all adjacent pairs in the training corpus

- Merge the most frequent pair into a new single token

- Repeat steps 2-3 until the desired vocabulary size is reached (typically 50,000-200,000 tokens)

This means common words ("the", "and") often become a single token, while rare or made-up words get split into multiple subword pieces — this is why unusual technical terms or non-English words consume more tokens per word than common English text.

### WordPiece

Used by BERT (Chapter 69), WordPiece is similar to BPE but selects merges based on maximizing the likelihood of the training data under a language model, rather than raw frequency. It marks subword continuations with ##.

from transformers import BertTokenizer

tokenizer = BertTokenizer.from_pretrained("bert-base-uncased")
tokens = tokenizer.tokenize("unbelievable transformerization")
print(tokens)
# ['unbelievable', 'transform', '##eriz', '##ation']

### SentencePiece

Used by T5, Llama, and many multilingual models, SentencePiece treats the input as a raw stream of Unicode characters (including spaces) rather than pre-splitting on whitespace first. This makes it language-agnostic — critical for languages like Japanese or Thai that do not use spaces to separate words.

```py
import sentencepiece as spm

# Conceptual usage — assumes a trained SentencePiece model file
sp = spm.SentencePieceProcessor(model_file="llama_tokenizer.model")
tokens = sp.encode("This works across languages", out_type=str)
print(tokens)
```

### Tokenization Comparison

### Practical Tokenization Rules of Thumb

```py
# Rough estimation rules (English text):
# 1 token ≈ 4 characters ≈ 0.75 words

text = "The quick brown fox jumps over the lazy dog"
word_count = len(text.split())
estimated_tokens = word_count / 0.75
print(f"Words: {word_count}, Estimated tokens: {estimated_tokens:.0f}")

# Always verify with the actual tokenizer for cost-critical applications
import tiktoken
encoding = tiktoken.encoding_for_model("gpt-4o")
actual_tokens = len(encoding.encode(text))
print(f"Actual tokens: {actual_tokens}")
```

Why this matters for engineers: every API call is billed per token (both input and output), and every model has a maximum context window measured in tokens. Underestimating token counts causes unexpected costs and truncated context in production RAG and agent systems.

### Context Window and Token Limits

The context window is the maximum number of tokens (input + output combined, for most models) that an LLM can process in a single request.

### Context Window Evolution

### Practical Implications

```py
# Estimating whether a document fits in context
document_word_count = 45000  # e.g., a full research paper collection
estimated_tokens = document_word_count / 0.75
context_window = 128000

if estimated_tokens > context_window * 0.8:  # Leave room for output + system prompt
    print("Document likely needs chunking or RAG retrieval instead of full context stuffing")
else:
    print("Document can likely fit directly in context")

print(f"Estimated document tokens: {estimated_tokens:.0f}")
print(f"Available context: {context_window}")
```

The "context window is not free" principle: even when a model supports a 1-million-token context window, using it fully has real costs — higher latency, higher API cost (billed per token), and a documented phenomenon called "lost in the middle," where models are empirically less accurate at recalling information placed in the middle of a very long context compared to the beginning or end. This is precisely why RAG (Chapter 76) — retrieving only the most relevant chunks rather than stuffing entire documents into context — remains essential even as context windows grow.

### Emergent Abilities of LLMs

An emergent ability is a capability that is absent in smaller models but appears, often somewhat abruptly, once a model exceeds a certain scale (in parameters and/or training compute) — it cannot be predicted by simply extrapolating smaller models' performance curves.

### Examples of Emergent Abilities

# Illustrating in-context learning — no fine-tuning, just examples in the prompt
prompt = """
Convert the following to a formal tone:

Informal: "hey can u send me that file asap"
Formal: "Could you please send me that file as soon as possible?"

Informal: "this meeting was kinda pointless tbh"
Formal: "This meeting did not seem particularly productive."

Informal: "lemme know if that works for u"
Formal:"""

# A sufficiently large LLM completes this correctly having only seen 2 examples,
# despite never being explicitly trained on "formality conversion" as a task

### Why Emergence Matters for Engineering Decisions

Emergent abilities explain why a smaller, cheaper model sometimes fails catastrophically at a task that a larger model handles easily — it is not simply "somewhat worse," it may be qualitatively unable to perform certain reasoning patterns at all. This is directly relevant to model selection: cost-optimization by downgrading to a smaller model (Chapter 74) must be validated empirically per task, not assumed to degrade gracefully.

An important caveat active in research discussions: some researchers argue that apparent "emergence" is partly an artifact of the metrics used (e.g., exact-match accuracy shows a sharp jump while a smoother metric like token-level probability shows gradual improvement). Regardless of the underlying explanation, the practical engineering reality remains: certain capabilities reliably require certain model scales, and this must be tested rather than assumed.

### Open vs Closed Source LLMs

### The Current Landscape (2026)

Note: specific model names, capabilities, and rankings change frequently — always verify current flagship models and benchmark standings, since this landscape shifts every few months.

### Closed vs Open: The Real Tradeoffs

The professional decision framework: choose closed-source APIs by default for speed of development and lowest operational overhead, unless you have a specific, validated reason to self-host — strict data residency/privacy requirements, extremely high request volume where compute cost undercuts API cost, or a need for deep architectural customization that closed APIs do not expose.

### LLM Benchmarks

Benchmarks provide standardized ways to compare models, though every benchmark has known limitations engineers must understand to avoid over-trusting a leaderboard number.

### Major Benchmarks

```py
# Conceptual illustration of running a HumanEval-style check
def check_generated_code(generated_function_code: str, test_cases: list) -> float:
    """
    HumanEval-style evaluation: execute generated code against test cases
    and measure pass rate. Real implementations run this in a sandboxed environment.
    """
    namespace = {}
    exec(generated_function_code, namespace)

    passed = 0
    for test_input, expected_output in test_cases:
        try:
            result = namespace["solution"](*test_input)
            if result == expected_output:
                passed += 1
        except Exception:
            pass

    return passed / len(test_cases)
```

### Why Benchmarks Are Not the Full Picture

Data contamination: if benchmark questions (or close paraphrases) appeared in a model's training data, its benchmark score overstates its true generalization ability. This is an ongoing, difficult-to-fully-verify concern across the industry.

Benchmark-task mismatch: a model can top the MMLU leaderboard while performing poorly on your specific domain (e.g., legal document analysis, a niche internal API's syntax) simply because that domain is underrepresented in general benchmarks.

Static snapshots vs production reality: benchmarks measure performance on fixed, clean question sets, not on the messy, ambiguous, multi-turn, tool-using scenarios typical of real production applications.

The professional practice: use public benchmarks to build an initial shortlist of candidate models, but always validate the final choice with your own evaluation set built from real examples of your actual task (this is formalized in Chapter 83: LLM Evaluation).

### Common Mistakes

Assuming a larger context window means you should always use full-context stuffing instead of retrieval. Larger context windows increase cost and latency, and the "lost in the middle" phenomenon means relevant information is not always found reliably regardless of window size — RAG remains valuable even at 1M+ token context windows.

Estimating token counts with generic rules of thumb for cost-critical applications. The "1 token ≈ 4 characters" heuristic is a rough English-language approximation; code, non-English text, and text with unusual formatting can deviate significantly — always measure with the actual tokenizer before deploying cost-sensitive systems.

Choosing a model purely based on a benchmark leaderboard ranking. Benchmarks measure specific, sometimes narrow capabilities that may not transfer to your actual use case; always validate with a custom evaluation set reflecting your real task.

Confusing a base (pre-trained only) model with an instruction-tuned/aligned model. Prompting a raw base model as if it were a chat assistant produces unpredictable, often unhelpful completions — always verify which stage of training a given model checkpoint has undergone.

Assuming smaller models will "just be a bit worse" at every task. Emergent abilities mean some capabilities (multi-step reasoning, complex instruction following) can be nearly absent below a certain scale threshold rather than gracefully degraded — always test smaller/cheaper models empirically on your specific task rather than assuming linear degradation.

### Interview Questions

### Beginner Level

What is the fundamental training objective of a Large Language Model?

The fundamental objective is next-token prediction: given a sequence of tokens, predict the most likely next token. This simple, self-supervised objective, applied at massive scale across diverse text and code, produces broad language understanding, world knowledge, and reasoning capabilities as emergent side effects, without requiring explicit labels for those specific capabilities.

What is the difference between a base model and an instruction-tuned model?

A base model is the direct output of pre-training on next-token prediction over a broad corpus — it is fluent and knowledgeable but simply continues text patterns rather than reliably following instructions or acting as a helpful assistant. An instruction-tuned model has undergone additional supervised fine-tuning on curated instruction-response pairs, teaching it to interpret and follow instructions in a helpful, structured way. Most models accessible via chat interfaces and consumer APIs are instruction-tuned (and further aligned via RLHF/DPO), not raw base models.

Why does tokenization matter for API costs?

Commercial LLM APIs bill based on the number of input and output tokens processed, not the number of words or characters. Since tokenization schemes like BPE split text into subword units of varying length, the actual token count for a given piece of text can differ meaningfully from simple word or character counts, especially for non-English text, code, or unusual vocabulary — making it important to measure token counts directly using the provider's tokenizer for accurate cost estimation.

### Intermediate Level

Explain the three-stage training pipeline (pre-training, SFT, alignment) and why each stage alone is insufficient to produce a useful assistant model.

Pre-training alone produces a model that has broad knowledge and fluency but only knows how to continue text patterns, not how to follow instructions in a helpful format — it might continue a question with more questions rather than answering it, since that pattern also appears in training data. Supervised fine-tuning teaches the model the format of being a helpful assistant by training on curated instruction-response pairs, but the resulting model may still produce responses that are technically instruction-following yet not well-calibrated to what humans actually prefer, or may not reliably refuse harmful requests. Alignment (via RLHF or DPO) uses human preference comparisons to further shape the model's outputs toward what humans judge as more helpful, honest, and harmless, completing the pipeline that produces the assistant behavior seen in production chat interfaces.

Why might a benchmark like MMLU fail to predict a model's real-world performance on a specialized domain task, such as analyzing internal legal contracts for a specific company?

MMLU measures broad knowledge across 57 general academic and professional subjects using multiple-choice questions, which tests recall and general reasoning rather than deep, format-specific expertise in a narrow domain. A company's internal legal contracts may use highly specific terminology, formatting conventions, and reasoning patterns (e.g., specific clause structures, jurisdiction-specific language) that are underrepresented in the general web-scale and academic text MMLU-style benchmarks draw from. A model can score highly on MMLU's broad general knowledge while still performing poorly on this narrow, specialized task, which is why domain-specific custom evaluation sets (Chapter 83) are necessary alongside public benchmarks.

What practical engineering problem does the "lost in the middle" phenomenon create, and how does RAG address it?

Research has shown that LLMs are empirically less reliable at accurately retrieving or using information located in the middle of a very long context window compared to information near the beginning or end, even when that middle information is technically within the context limit. This means simply stuffing an entire large document collection into a large context window does not guarantee the model will correctly use all of it, particularly for details buried in the middle. RAG addresses this by retrieving only the specific, most relevant chunks of information for a given query and placing them in a much shorter, more focused context, avoiding the need to rely on the model successfully finding a needle in a very long haystack.

### Advanced Level

Discuss the tradeoffs of BPE versus SentencePiece tokenization for building a multilingual LLM, and explain why this choice affects the model's practical token efficiency across languages.

BPE, as commonly implemented (e.g., GPT's tokenizer), is typically trained with pre-tokenization that assumes whitespace-delimited words, which works well for English and other space-delimited languages but is a poor fit for languages like Japanese, Thai, or Chinese that do not use spaces to separate words, and results in a token vocabulary skewed toward the language(s) the pre-tokenization scheme was designed around. SentencePiece treats the entire input, including whitespace, as a raw sequence of characters/bytes before applying subword merging, avoiding the whitespace pre-tokenization assumption entirely and allowing a unified, language-agnostic approach. In practice, this means models using BPE tokenizers trained predominantly on English corpora often require noticeably more tokens to represent the same amount of text in non-English languages compared to English (a documented and economically significant inequity, since API costs scale with token count), whereas a SentencePiece tokenizer trained on genuinely multilingual data distributes token efficiency more evenly, though the actual efficiency still depends heavily on the language distribution of the tokenizer's training corpus, not the algorithm choice alone.

### Practical Exercises

Exercise 1: Use tiktoken to compare the token count of the same paragraph written in English, French, and Hindi, and explain any differences you observe.

Exercise 2: Write a function that estimates whether a given document (in words) will fit within a specified model's context window, accounting for a reserved buffer for the system prompt and expected output length.

Exercise 3: Research and compare (as of the current date) three closed-source and three open-source LLMs across parameter count (where disclosed), context window, and pricing, and summarize your findings in a table.

Exercise 4: Design a simple few-shot prompt (3 examples) that demonstrates in-context learning for a task of your choice (e.g., converting casual text to professional tone, extracting structured data from sentences), and test it against a model to see if it generalizes to a new, unseen example.

Exercise 5: Look up the current top 5 models on a public leaderboard (e.g., LMSYS Chatbot Arena or the HuggingFace Open LLM Leaderboard) and identify at least one limitation each benchmark has that could make its ranking misleading for a specific real-world use case.

### Mini Project: Token Budget Estimator and Model Selector CLI

```py
# model_selector_cli.py
# A CLI tool that estimates token usage for a given document/task
# and recommends candidate models based on context window and cost constraints

import tiktoken

MODEL_CATALOG = [
    {"name": "gpt-4o-mini", "context_window": 128_000,
     "cost_per_1k_input": 0.00015, "cost_per_1k_output": 0.0006},
    {"name": "gpt-4o", "context_window": 128_000,
     "cost_per_1k_input": 0.0025, "cost_per_1k_output": 0.01},
    {"name": "claude-sonnet", "context_window": 200_000,
     "cost_per_1k_input": 0.003, "cost_per_1k_output": 0.015},
    {"name": "open-source-llama-70b (self-hosted)", "context_window": 128_000,
     "cost_per_1k_input": 0.0, "cost_per_1k_output": 0.0},  # infra cost, not per-token
]

def estimate_tokens(text: str) -> int:
    encoding = tiktoken.get_encoding("cl100k_base")
    return len(encoding.encode(text))

def recommend_models(input_tokens: int, expected_output_tokens: int, budget_per_request: float = None):
    total_tokens = input_tokens + expected_output_tokens
    recommendations = []

    for model in MODEL_CATALOG:
        fits_context = total_tokens <= model["context_window"] * 0.9  # 10% safety buffer

        estimated_cost = (
            (input_tokens / 1000) * model["cost_per_1k_input"] +
            (expected_output_tokens / 1000) * model["cost_per_1k_output"]
        )

        within_budget = budget_per_request is None or estimated_cost <= budget_per_request

        recommendations.append({
            "model": model["name"],
            "fits_context": fits_context,
            "estimated_cost": round(estimated_cost, 5),
            "within_budget": within_budget,
            "recommended": fits_context and within_budget
        })

    return recommendations

def print_report(text: str, expected_output_tokens: int, budget_per_request: float = None):
    input_tokens = estimate_tokens(text)

    print("=" * 65)
    print("  TOKEN BUDGET & MODEL SELECTION REPORT")
    print("=" * 65)
    print(f"Input tokens:           {input_tokens:,}")
    print(f"Expected output tokens: {expected_output_tokens:,}")
    print(f"Total tokens:           {input_tokens + expected_output_tokens:,}")
    if budget_per_request:
        print(f"Budget per request:    ${budget_per_request}")
    print()

    recommendations = recommend_models(input_tokens, expected_output_tokens, budget_per_request)

    print(f"{'Model':<35} {'Fits Context':<14} {'Est. Cost':<12} {'Recommended'}")
    print("-" * 65)
    for r in recommendations:
        fits = "✓" if r["fits_context"] else "✗"
        rec = "⭐ YES" if r["recommended"] else "No"
        print(f"{r['model']:<35} {fits:<14} ${r['estimated_cost']:<11} {rec}")


if __name__ == "__main__":
    sample_document = """
    [Paste or load a large document here — a report, transcript, or article]
    """ * 50   # Simulating a longer document

    print_report(
        text=sample_document,
        expected_output_tokens=500,
        budget_per_request=0.05
    )
```

What this project teaches:

- Practical token estimation using real tokenizers rather than rough heuristics

- Structuring model-selection logic around measurable constraints (context fit, cost) rather than subjective preference

- A reusable utility pattern that becomes genuinely useful once you start building RAG and agent systems in the following chapters

### Chapter Summary

- LLMs are decoder-only transformers scaled up massively, trained on next-token prediction, which produces broad emergent language capabilities

- The three-stage pipeline — pre-training, supervised fine-tuning, and alignment (RLHF/DPO) — transforms a raw base model into a helpful, aligned assistant

- Tokenization (BPE, WordPiece, SentencePiece) determines both API cost and subtle model behaviors; always measure token counts with the actual tokenizer for cost-critical work

- Context windows have grown dramatically, but larger windows do not eliminate the value of RAG, due to cost, latency, and the "lost in the middle" phenomenon

- Emergent abilities mean certain capabilities appear only past certain scale thresholds — smaller models cannot be assumed to degrade linearly on every task

- The open vs closed source decision should be driven by data privacy needs, customization requirements, and validated cost tradeoffs, not just capability chasing

- Public benchmarks (MMLU, HumanEval, GSM8K, HELM, MT-Bench) are useful for initial model shortlisting but must be supplemented with custom, domain-specific evaluation

### Cheat Sheet

# Token counting
import tiktoken
encoding = tiktoken.encoding_for_model("gpt-4o")
token_count = len(encoding.encode(text))

# Rule of thumb (English only, verify with real tokenizer for critical use)
# 1 token ≈ 4 characters ≈ 0.75 words

# Three-stage training pipeline
# 1. Pre-training      → next-token prediction, massive broad corpus  → base model
# 2. SFT                → instruction-response pairs                  → instruction-tuned model
# 3. RLHF / DPO         → human preference optimization                → aligned assistant model

# Tokenization schemes
# BPE            → GPT family        → frequency-based byte/character merges
# WordPiece      → BERT family       → likelihood-based merges, ## continuation marker
# SentencePiece  → T5, Llama, Mistral → language-agnostic, whitespace treated as a character

# Context window reality check
# Larger context ≠ no need for RAG
# "Lost in the middle" reduces reliability of mid-context information regardless of window size

# Benchmarks (know the limitation of each)
# MMLU      → broad knowledge, multiple choice        → contamination risk
# HumanEval → code correctness                          → narrow to coding tasks
# GSM8K     → grade-school math reasoning                → simple arithmetic, not complex proofs
# HELM      → multi-metric holistic evaluation            → complex to interpret
# MT-Bench  → multi-turn conversation via LLM-as-judge     → judge model bias possible

### Revision Notes

- LLM = decoder-only transformer + massive scale + next-token prediction objective

- Base model → SFT → RLHF/DPO = the three stages that turn raw prediction into a helpful assistant

- BPE (GPT), WordPiece (BERT, ## marker), SentencePiece (T5/Llama, language-agnostic)

- Always verify token counts with the real tokenizer for cost-sensitive applications — heuristics are approximate

- Larger context window ≠ RAG is obsolete — cost, latency, and "lost in the middle" still matter

- Emergent abilities = capabilities that appear only past a scale threshold, not linearly present at all sizes

- Choose closed-source APIs by default; self-host only with a validated specific reason (privacy, volume, customization)

- Benchmarks provide a starting shortlist only — always validate with a custom, domain-specific evaluation set

### Further Reading

- Language Models are Few-Shot Learners (Brown et al., 2020): the original GPT-3 paper introducing in-context learning at scale

- Training language models to follow instructions with human feedback (Ouyang et al., 2022): the InstructGPT/RLHF paper

- Emergent Abilities of Large Language Models (Wei et al., 2022)

- Lost in the Middle: How Language Models Use Long Contexts (Liu et al., 2023)

- tiktoken (OpenAI's tokenizer library): https://github.com/openai/tiktoken

### Assignment

Build a Model Comparison Report Generator:

- Select 3 candidate LLMs (a mix of open and closed source) relevant to a hypothetical use case of your choosing (e.g., customer support chatbot, code review assistant, document summarizer)

- For each model, research and document: parameter count (where public), context window, pricing, tokenizer type, and its standing on at least 2 relevant public benchmarks

- Extend the Mini Project's model_selector_cli.py to load these 3 models into MODEL_CATALOG with real, current pricing and context window data

- Run the tool against 3 different realistic input scenarios (a short query, a medium document, a very long document) and generate a comparison report

- Write a final recommendation paragraph justifying which model you would choose for your hypothetical use case, referencing specific tradeoffs from this chapter (cost, context fit, emergent capability needs, data privacy)

CHECKPOINT: Current Position: Part 11 → Chapter 72 Complete Next: Part 11 → Chapter 73: Prompt Engineering

Type "Continue" to proceed to Chapter 73.

