---
lesson_id: FROM-NEURONS-TO-GPT-CH02-L03
title: "BERT — Reading in Both Directions"
chapter_id: FROM-NEURONS-TO-GPT-CH02
course_id: FROM-NEURONS-TO-GPT
status: published
published: true
difficulty: "beginner"
estimated_minutes: 18
order: 3
tags: "from-neurons-to-gpt"
original_slug: "chapter-15-bert-reading-in-both-directions"
---

**Summary.** Easy, right? "Cat." You didn't even have to think about it.
**Prerequisites.** None recorded.

---

# BERT — Reading in Both Directions

## SECTION 1: CHAPTER OPENING HOOK

### Here's a test. Fill in the blank:

### "The ___ sat on the mat."

Easy, right? "Cat." You didn't even have to think about it.

But how did you know? You read the words to the left of the blank ("The") and the words to the right of the blank ("sat on the mat"). You used context from both directions to infer the missing word.

Now imagine you could only read left-to-right. You see "The" and then the blank. You have no idea what comes next. It could be "cat," "dog," "president," "spaceship." Without the right context, you're guessing.

This is exactly the problem that plagued language models before 2018.

GPT-1, published a few months before BERT, was a Transformer decoder. It read text left-to-right, predicting each word based on the words that came before it. It was powerful, but it was fundamentally unidirectional. It could never look ahead. It was like a student taking a fill-in-the-blank test who is only allowed to read the left half of the sentence.

ELMo, which we explored in Chapter 10, was bidirectional. It used two LSTMs—one reading left-to-right, one reading right-to-left—and combined their outputs. But ELMo was built on LSTMs, which are slow, sequential, and difficult to scale.

### The field needed a model that was:

- Based on Transformers (fast, parallel, scalable).

- Bidirectional (sees both left and right context).

- Pre-trained on massive unlabeled data, then fine-tuned for any task.

In October 2018, Jacob Devlin and his team at Google delivered exactly that. They called it BERT: Bidirectional Encoder Representations from Transformers.

And it shattered everything.

Eleven NLP benchmarks. Simultaneously. Not by a fraction of a percent. By massive margins. The pre-training + fine-tuning paradigm was born. And the age of LLMs began.

Let's teach machines to read in both directions.

## SECTION 2: THE PROBLEM

To understand why BERT was so revolutionary, we need to understand the state of NLP in 2018.

The Task-Specific Era. Before BERT, NLP was a discipline of specialists. If you wanted to build a sentiment analyzer, you trained a model on labeled sentiment data. If you wanted a named entity recognizer, you trained a separate model on labeled entity data. If you wanted a question answering system, you trained yet another model on labeled QA data.

Each task required its own dataset, its own model, its own training pipeline. There was no transfer. No sharing. No generalization.

This was expensive and inefficient. Labeled data is scarce and expensive to create. Training a model from scratch for each task requires massive computational resources. And the resulting models are brittle: they work well on their specific task, but fail on anything else.

The Transfer Learning Hope. Researchers had long dreamed of transfer learning: train a model on a large, general dataset, then adapt it to specific tasks with small amounts of labeled data. This is how humans learn. You don't learn English from scratch for every new task. You learn English once, and then use it for everything.

### In 2018, two papers showed that transfer learning was possible for NLP:

- ELMo (February 2018): Pre-trained a bidirectional LSTM language model on a large corpus. The contextual embeddings could be used as features for downstream tasks. Improved accuracy by 10-20% on many benchmarks. But ELMo was based on LSTMs: slow, sequential, hard to scale.

- GPT-1 (June 2018): Pre-trained a Transformer decoder on a large corpus using autoregressive language modeling. Could be fine-tuned for downstream tasks. But GPT-1 was unidirectional: it could only look left, not right.

The field was at a crossroads. ELMo had bidirectional context but was slow. GPT-1 was fast but was unidirectional. Could you have both? Could you build a Transformer that reads in both directions?

The challenge was that the standard Transformer encoder uses self-attention, where every token attends to every other token. If you use it for language modeling (predict the next word), the model can "cheat" by looking at the answer. Token 3 can attend to token 4, which is the word it's supposed to predict.

GPT solved this with a mask: token 3 can only attend to tokens 1 and 2, not tokens 4, 5, 6. But this makes the model unidirectional.

BERT's solution was elegant: Don't predict the next word. Predict a masked word. If you mask token 3 and ask the model to predict it, the model can attend to tokens 1, 2, 4, 5, 6—both left and right—without cheating, because the answer (token 3) is hidden.

This is Masked Language Modeling. And it unlocked bidirectional Transformers.

## SECTION: PAPER 1: BERT

### 📄 THE BASICS

Full Title: BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding

### Authors: Jacob Devlin, Ming-Wei Chang, Kenton Lee, Kristina Toutanova

### Year: 2018

Venue: North American Chapter of the Association for Computational Linguistics (NAACL 2019)

One-Sentence Summary: This paper introduced BERT, a bidirectional Transformer encoder pre-trained on two tasks (Masked Language Modeling and Next Sentence Prediction), which can be fine-tuned for a wide range of NLP tasks, achieving state-of-the-art results on 11 benchmarks simultaneously.

### 📖 THE STORY

Jacob Devlin was not a flashy researcher. He was a careful, meticulous engineer at Google who had been working on pre-training and transfer learning for years. He didn't give many interviews. He didn't make bold predictions. He just built things that worked.

When BERT was published in October 2018, the results were staggering. BERT shattered 11 NLP benchmarks simultaneously:

- GLUE (General Language Understanding Evaluation): 80.5 (previous best: 72.8)

- SQuAD (Stanford Question Answering Dataset): 93.2 F1 (previous best: 84.1)

- MultiNLI (Multi-Genre Natural Language Inference): 86.7% (previous best: 82.1)

These weren't incremental improvements. They were paradigm shifts. On SQuAD, BERT's F1 score of 93.2 was higher than the human performance of 91.2. A machine was now better at reading comprehension than a human.

Devlin's reaction was characteristically understated. In an interview, he said: "We're pretty happy with the results."

The understatement of the decade.

The name BERT—Bidirectional Encoder Representations from Transformers—was a nod to Sesame Street. (Google's AI team has a tradition of naming models after Muppets.) But the name also perfectly describes the architecture: it's a Transformer encoder that produces bidirectional representations.

BERT's impact was immediate and enormous. Within months, it was integrated into Google Search, improving query understanding for 10% of English searches. It became the default backbone for enterprise NLP systems. It spawned a family of variants: RoBERTa, ALBERT, DistilBERT, DeBERTa, and more.

And it established the pre-training + fine-tuning paradigm that would dominate NLP for the next five years. Train once on massive unlabeled data. Fine-tune on small labeled data. One model, many tasks.

The age of foundation models had begun.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

BERT has three main components: the architecture, the pre-training tasks, and the fine-tuning process.

### The Architecture

BERT uses the Transformer encoder (the left half of the original Transformer from Chapter 13). It does NOT use the decoder.

### Two sizes:

- BERT-base: 12 layers, 768 hidden dimensions, 12 attention heads, 110M parameters.

- BERT-large: 24 layers, 1024 hidden dimensions, 16 attention heads, 340M parameters.

The input to BERT is a sequence of tokens. Each token's embedding is the sum of three components:

- Token Embedding: The learned embedding for the word/subword (from WordPiece tokenization).

- Segment Embedding: Indicates which sentence the token belongs to (Sentence A or Sentence B).

- Position Embedding: The learned positional embedding (similar to the sinusoidal encoding in the Transformer, but learned instead of fixed).

### Special tokens:

- [CLS]: Prepended to the beginning of every input. The final hidden state of [CLS] is used as the aggregate representation for classification tasks.

- [SEP]: Separates two sentences in the input.

### Pre-Training Task 1: Masked Language Modeling (MLM)

This is the core innovation. BERT randomly selects 15% of the tokens in the input and "masks" them. The model must predict the original tokens using context from BOTH left and right.

### Of the selected 15%:

- 80% are replaced with the [MASK] token.

- 10% are replaced with a random token.

- 10% are kept unchanged.

Why this 80/10/10 split? Because during fine-tuning, the [MASK] token never appears. If the model only ever sees [MASK] during pre-training, it will overfit to that specific token. The 10% random and 10% unchanged force the model to build a robust representation that doesn't depend on the [MASK] token.

Analogy 1: The Fill-in-the-Blank Quiz. Imagine a teacher who gives students a sentence with some words blanked out: "The ___ sat on the ___." The students must fill in the blanks using context from both sides. They can look at the words before AND after each blank. This is MLM. The model learns language by doing billions of these quizzes.

Analogy 2: The Mystery Novel.

- Unidirectional (GPT) is like reading a mystery novel from left to right. You try to guess the murderer based on the clues you've read so far. You can never look ahead.

- Bidirectional (BERT) is like reading the entire novel first, then going back to understand the clues. You know the murderer is the butler, so when you re-read chapter 3, you notice the butler's suspicious behavior. You use context from both directions.

### Pre-Training Task 2: Next Sentence Prediction (NSP)

BERT is also trained to understand the relationship between two sentences. Given a pair of sentences (A, B), the model predicts whether B is the actual next sentence that follows A, or a random sentence from the corpus.

- 50% of the time, B is the actual next sentence (label: IsNext).

- 50% of the time, B is a random sentence (label: NotNext).

The [CLS] token's final hidden state is fed into a binary classifier for this task.

Note: Later research (RoBERTa, 2019) showed that NSP is not very useful and can be removed without hurting performance. But it was part of the original BERT design.

### Fine-Tuning

After pre-training, BERT can be fine-tuned for any downstream task. The process is simple:

- Take the pre-trained BERT model.

- Add a task-specific output layer (e.g., a linear classifier for sentiment analysis, a span predictor for QA).

- Fine-tune the entire model (all layers) on the labeled task data.

The key insight is that you fine-tune the entire model, not just the output layer. The pre-trained weights are a good starting point, but they are adjusted to fit the specific task.

Analogy: The Medical Residency.

- Pre-training is like medical school. The student learns general medicine: anatomy, physiology, pharmacology. They don't specialize yet. They learn the foundations.

- Fine-tuning is like a residency in cardiology. The student already knows medicine. They just need to learn the specifics of heart disease. The residency is shorter and more focused than medical school.

- BERT's pre-training is medical school. Fine-tuning is the residency. One general education, many specializations.

📝 TL;DR: BERT is a Transformer encoder pre-trained on two tasks: Masked Language Modeling (predict masked words using bidirectional context) and Next Sentence Prediction (predict whether two sentences are consecutive). After pre-training, the entire model is fine-tuned for specific tasks. This is the pre-training + fine-tuning paradigm. BERT shattered 11 NLP benchmarks and established the foundation model approach.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a tiny BERT example with actual numbers.

### The Setup:

- Sentence: "The cat sat" (3 tokens + [CLS] + [SEP] = 5 tokens).

- Vocabulary size: 10 (for simplicity).

- Embedding dimension: 4.

- We want to do MLM: mask "cat" and predict it.

Step 1: Construct the input.

- Tokens: [CLS], The, [MASK], sat, [SEP]

- Token IDs: [101, 1, 103, 2, 102] (where 101=[CLS], 103=[MASK], 102=[SEP])

Step 2: Look up embeddings.

### Token embeddings (from the learned embedding table):

- [CLS] → [0.1, 0.2, 0.3, 0.4]

- "The" → [0.5, 0.1, 0.8, 0.2]

- [MASK] → [0.9, 0.9, 0.9, 0.9] (special learned embedding for [MASK])

- "sat" → [0.3, 0.7, 0.2, 0.6]

- [SEP] → [0.2, 0.3, 0.1, 0.5]

### Segment embeddings (all Sentence A, so all the same):

- All tokens → [0.0, 0.0, 0.0, 0.0]

### Position embeddings (learned, one per position):

- Position 0 → [0.01, 0.02, 0.01, 0.03]

- Position 1 → [0.02, 0.01, 0.03, 0.01]

- Position 2 → [0.03, 0.03, 0.02, 0.02]

- Position 3 → [0.01, 0.02, 0.03, 0.01]

- Position 4 → [0.02, 0.01, 0.01, 0.02]

### Step 3: Sum the embeddings. For the [MASK] token at position 2:

- Input = Token + Segment + Position

- = [0.9, 0.9, 0.9, 0.9] + [0.0, 0.0, 0.0, 0.0] + [0.03, 0.03, 0.02, 0.02]

- = [0.93, 0.93, 0.92, 0.92]

Step 4: Pass through 12 Transformer encoder layers. Each layer applies multi-head self-attention + feed-forward + residual + LayerNorm. After 12 layers, each token has a rich, contextualized representation.

### For the [MASK] token, the final hidden state might be:

- h_[MASK] = [0.45, 0.72, 0.31, 0.58]

This representation encodes the meaning of the masked word, based on context from "The" (left) and "sat" (right).

Step 5: Predict the masked token. The [MASK] token's hidden state is fed into a classification layer (linear + softmax) over the vocabulary:

- logits = h_[MASK] × W_vocab + b_vocab

- probabilities = softmax(logits)

### Suppose the probabilities are:

- P("cat") = 0.72

- P("dog") = 0.15

- P("bird") = 0.08

- P("fish") = 0.03

- P(other) = 0.02

### The model predicts "cat" with 72% confidence. Correct!

Step 6: Fine-tuning for classification (e.g., sentiment). For a classification task, we use the [CLS] token's final hidden state:

- h_[CLS] = [0.38, 0.65, 0.42, 0.71]

- logits = h_[CLS] × W_class + b_class (where W_class is 4×2 for binary classification)

- logits = [1.2, -0.5]

- probabilities = softmax([1.2, -0.5]) = [0.85, 0.15]

- Prediction: Positive sentiment (85% confidence).

The Result: BERT read the sentence "The [MASK] sat" and predicted "cat" using context from both "The" (left) and "sat" (right). It then used the [CLS] token's representation for sentiment classification. One model, two tasks.

See? It's just embedding lookup, Transformer layers, and a classification head. The math is simple. The IDEA of bidirectional pre-training with masked tokens is what's brilliant.

### 📊 KEY RESULTS

The improvements were not incremental. On CoLA (linguistic acceptability), BERT improved the score by 25.6 points. On SQuAD, BERT surpassed human performance (91.2 F1).

This means the model went from being a task-specific specialist to a general-purpose language understanding engine. In practical terms, it meant that a single pre-trained model could be fine-tuned for sentiment analysis, question answering, named entity recognition, and textual entailment, all with state-of-the-art performance.

### 💡 WHY SHOULD YOU CARE?

BERT is the foundation of modern NLP. If you have ever used Google Search (since 2019), you have benefited from BERT. Google integrated BERT into its search engine to better understand user queries, improving results for 10% of English searches.

BERT established the pre-training + fine-tuning paradigm that dominated NLP from 2018 to 2023. Every enterprise NLP system, every chatbot, every text classifier built during this period was likely based on BERT or one of its descendants.

And BERT's core insight—that you can learn rich, bidirectional language representations by predicting masked words—remains fundamental. Modern models like DeBERTa, RoBERTa, and even multimodal models like CLIP build on BERT's foundation.

### 🔗 WHAT IT LED TO

BERT (2018) → Established pre-training + fine-tuning paradigm → Inspired RoBERTa (2019, removed NSP, more data) → Inspired ALBERT (2019, parameter sharing) → Inspired DistilBERT (2019, 40% smaller, 60% faster) → Inspired DeBERTa (2020, disentangled attention) → Influenced T5 (2019, text-to-text framework) → Established the encoder-based branch of the LLM family tree.

### ⚠️ LIMITATIONS AND CRITICISMS

- [MASK] Token Mismatch: During pre-training, the model sees [MASK] tokens. During fine-tuning, it never does. This creates a train/test mismatch. The 80/10/10 strategy mitigates this, but doesn't eliminate it.

- NSP is Not Useful: Later research (RoBERTa, 2019) showed that Next Sentence Prediction doesn't help and can be removed. The model learns sentence relationships from MLM alone.

- Encoder-Only (Can't Generate): BERT is an encoder. It can understand text, but it can't generate it. You can't use BERT to write a story, translate a sentence, or have a conversation. For generation, you need a decoder (GPT).

- Slow Fine-Tuning: Fine-tuning the entire BERT model (110M or 340M parameters) for each task is expensive. This led to parameter-efficient fine-tuning methods like LoRA and adapters (Chapter 28).

- Maximum Length: BERT's maximum input length is 512 tokens. This limits its use for long documents. (Longformer and Big Bird from Chapter 14 address this.)

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine your teacher gives you a sentence with some words covered up: "The ___ sat on the ___." Your job is to guess the covered words. You look at the words BEFORE the blank ("The") and the words AFTER the blank ("sat on the") to figure it out. You use clues from both sides.

BERT does exactly this, but billions of times. It reads sentences with words covered up, and tries to guess the covered words. By doing this over and over, it learns how language works. It learns that "cat" goes with "sat" and "mat." It learns that "Paris" goes with "France" and "capital."

Then, when you want BERT to do a specific job—like figuring out if a movie review is positive or negative—you just show it a few examples, and it uses everything it learned to do the job. It's like a student who studied really hard for a general knowledge test, and then uses that knowledge to pass any specific exam.

## SECTION: CHAPTER SUMMARY AND CONNECTIONS

In this chapter, we explored BERT: the paper that started the pre-training revolution and established the foundation model paradigm.

We saw how BERT solved the bidirectionality problem with Masked Language Modeling: instead of predicting the next word (which requires unidirectional attention), BERT predicts masked words using context from both left and right. This simple insight unlocked the power of bidirectional Transformers.

We walked through BERT's architecture: a Transformer encoder with 12 or 24 layers, fed by token + segment + position embeddings. We saw how the [CLS] token provides an aggregate representation for classification, and how the [MASK] token enables bidirectional pre-training.

We explored the two pre-training tasks: MLM (predict masked words) and NSP (predict whether two sentences are consecutive). We saw how the 80/10/10 masking strategy prevents overfitting to the [MASK] token.

We understood the fine-tuning process: take the pre-trained model, add a task-specific output layer, and fine-tune the entire model on labeled data. One model, many tasks. Medical school, then residency.

And we saw the results: 11 benchmarks shattered. SQuAD F1 of 93.2, surpassing human performance. GLUE score of 80.5, a 7.7-point improvement. The pre-training + fine-tuning paradigm was born.

But BERT is only half the story. BERT is an encoder: it understands text, but it can't generate it. For generation—writing stories, translating languages, having conversations—you need a decoder.

In the next chapter, Chapter 16: GPT — The Model That Ate the World, we will explore the other half of the LLM family tree. We will trace the arc from GPT-1 (117M parameters) to GPT-2 (1.5B, "too dangerous to release") to GPT-3 (175B, in-context learning) to GPT-4 (multimodal). We will explore the open-source revolution: LLaMA, Mistral, Qwen, DeepSeek. And we will understand how a simple idea—predict the next token—led to machines that can write, reason, code, and converse.

BERT taught machines to read. GPT will teach them to write.

