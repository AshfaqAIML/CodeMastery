---
lesson_id: LLMS-CH01-L01
title: "Introduction to LLMs"
chapter_id: LLMS-CH01
course_id: LLMS
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 18
order: 1
tags: "llm,transformer,tokenization,context"
original_slug: "introduction-to-llms"
---

**Summary.** What LLMs are, tokenization, and context windows.
**Prerequisites.** None recorded.

---

# Introduction to Large Language Models

A Large Language Model (LLM) is a neural network trained on massive text corpora to **predict the next token**. Through this simple objective, LLMs learn grammar, facts, reasoning patterns, and code.

## Tokenization

LLMs do not see raw text — they see **tokens**. A token is a chunk of characters (roughly 4 characters or 0.75 words in English).

```
"The quick brown fox" → ["The", " quick", " brown", " fox"]
```

Different models use different tokenizers (BPE, WordPiece, SentencePiece).

## Context Window

The maximum number of tokens the model can attend to at once. Larger context = more input/output, but slower and costlier inference.

- GPT-3: 2K tokens
- GPT-4: 8K–128K
- Claude 3: 200K
- Gemini 1.5: 1M+

## The Transformer Architecture

Most modern LLMs are **transformers** — they use **self-attention** to weigh the importance of each token relative to every other.

Key components:
- **Embeddings** — tokens → vectors.
- **Attention layers** — mix token information.
- **Feed-forward layers** — transform representations.
- **Layer norm + residuals** — stabilise deep stacks.

## Training Stages

1. **Pretraining** — predict next token on web-scale text. Produces a base model.
2. **Instruction tuning (SFT)** — fine-tune on (instruction, response) pairs.
3. **RLHF / DPO** — align with human preferences.

## Inference Parameters

- **Temperature** — controls randomness (0 = deterministic, 1 = creative).
- **Top-p (nucleus)** — sample from the top p% probability mass.
- **Max tokens** — cap output length.

## Key Takeaways

- LLMs predict the next token; everything else emerges from this.
- Tokenization determines how text maps to model inputs.
- Pretraining + alignment produces a useful assistant.

---

### Recorded Learning Objectives


### Recorded Key Takeaways


### Recorded Self-Assessment


> This lesson is published live on the website (catalog-stub intro lesson); its content is preserved verbatim from the deployment seed. The remaining lessons of this course are planned — see the chapter file and `chapter_outline.md`.
