---
lesson_id: AGENTIC-AI-CH01-L11
title: "Chapter 11 — Transformers Explained – The Architecture Behind Modern LLMs"
chapter_id: AGENTIC-AI-CH01
course_id: AGENTIC-AI
status: published
published: true
difficulty: "beginner"
estimated_minutes: 16
order: 11
tags: "agentic-ai,ai-agents,llm,python,artificial-intelligence"
original_slug: "chapter-11-transformers-explained-the-architecture-behind-modern-llms"
---

**Summary.** Chapter 11 — Transformers Explained – The Architecture Behind Modern LLMs
**Prerequisites.** None recorded.

---

# Chapter 11 — Transformers Explained – The Architecture Behind Modern LLMs

Beginner

Theory + Practical

Python

Estimated learning time: 2–3 hours · Prerequisites: Chapters 1–10

## Introduction

Have you ever wondered how ChatGPT understands a question, generates an explanation, writes Python code, or translates a sentence?

Behind many modern AI language models is an architecture called the Transformer.

Transformers are deep learning architectures designed to process sequences of information, especially text. They are the foundation of many well-known language models, including GPT, BERT, and T5.

Before Transformers became popular, many language-processing systems used architectures such as Recurrent Neural Networks (RNNs) and Long Short-Term Memory networks (LSTMs).

These architectures processed sequences step by step. Transformers introduced a different approach: attention mechanisms, which allow a model to consider relationships between different tokens in a sequence.

Understanding Transformers is important because they explain how modern LLMs process language and why they can support sophisticated AI applications and agents.

## Learning objectives

By the end of this chapter, you should be able to:

- Explain what a Transformer is.

- Understand tokens and embeddings.

- Explain positional encoding.

- Understand attention and self-attention.

- Describe the Transformer architecture.

- Differentiate encoder-only, decoder-only, and encoder-decoder models.

- Understand how GPT generates text.

- Build a simple attention mechanism using Python.

## What is a Transformer?

A Transformer is a neural network architecture introduced in the 2017 research paper Attention Is All You Need.

It was developed to improve sequence-processing tasks such as machine translation.

The central idea is that a model can use attention to identify relationships between different parts of an input sequence.

Consider this sentence:

- The student placed the book on the table

- because it was heavy.

To understand what "it" refers to, a language model must consider the surrounding words.

Attention mechanisms help models identify which other tokens are relevant when processing a particular token.

Transformers use this mechanism to process language and learn contextual relationships.

Important: Attention does not mean that a model understands language exactly like a human. It is a mathematical mechanism for calculating relationships between representations.

## Why were Transformers introduced?

Before Transformers, recurrent architectures such as RNNs and LSTMs were widely used for sequence-processing tasks.

### Recurrent Neural Networks (RNNs)

An RNN processes input one element at a time.

For example:

```text
Input sentence:

I → love → artificial → intelligence

Processing:

I
  ↓
love
  ↓
artificial
  ↓
intelligence
```

Each step receives information from the previous step.

This makes it difficult to process long sequences efficiently, particularly when important information is far away.

### Long Short-Term Memory (LSTM)

LSTM is a special type of recurrent neural network designed to preserve useful information over longer sequences.

It uses gates to control what information should be retained, forgotten, or passed forward.

LSTMs improved sequence modelling, but they still process sequences recurrently.

### Transformer architecture

Transformers use attention mechanisms to model relationships between tokens without relying on the same sequential recurrence.

## RNN vs LSTM vs Transformer

RNN

Sequential processing

LSTM

Sequential processing with memory gates

Transformer

Attention-based processing

| Feature | RNN | LSTM | Transformer |
| --- | --- | --- | --- |
| Processing | Sequential | Sequential | Attention-based |
| Long-range relationships | Difficult | Improved | Strong |
| Parallel processing | Limited | Limited | Possible during training |
| Attention | Not inherent | Not inherent | Core mechanism |

Transformers made it easier to train large sequence models efficiently using parallel computation during training.

## Understanding tokens

Before a Transformer processes text, the text must be converted into smaller units called tokens.

A token can represent:

- A complete word.

- Part of a word.

- A punctuation mark.

- A special symbol.

For example:

- Sentence:

- I love machine learning.

- Possible tokens:

- ["I", "love", "machine", "learning", "."]

The actual tokenisation depends on the tokenizer.

For example, a less common word might be divided into smaller pieces:

- unbelievable

- Possible tokens:

- ["un", "believ", "able"]

Each token is assigned a numerical ID.

- Token:       I    love    machine    learning

- Token ID:   101    205     307        412

These numbers are illustrative, not actual token IDs from a particular model.

### What is tokenisation?

Tokenisation is the process of converting text into tokens.

The tokenizer then maps these tokens to numerical identifiers that the model can process.

Python example:

- text = "I love machine learning"

- tokens = text.split()

- print(tokens)

- print("Number of tokens:", len(tokens))

**Output:**

```text
['I', 'love', 'machine', 'learning']
Number of tokens: 4
```

This is a simple word-based demonstration, not a production LLM tokenizer.

## What are embeddings?

A neural network cannot directly understand ordinary text. It operates on numerical representations.

An embedding converts a token ID into a vector of numbers.

For example:

- Token: "AI"

- Embedding:

- [0.21, 0.54, -0.13, 0.87, ...]

Each token receives a learned numerical representation.

These vectors allow neural networks to process information and learn patterns in language.

### Why are embeddings important?

Suppose a model encounters these words:

- King

- Queen

- Man

- Woman

Their embeddings can learn useful relationships based on how these words appear in training data.

The vectors may encode semantic and syntactic information, although they do not provide a perfect or fixed dictionary meaning.

### Embedding pipeline

Text: "Artificial Intelligence"

Tokenisation

["Artificial", "Intelligence"]

Token IDs

[120, 450]

Embedding Vectors

Numerical representations

## Understanding positional encoding

There is an important problem with attention-based processing.

The model needs information about the order of tokens.

Consider these sentences:

- Sentence A:

- The dog chased the cat.

- Sentence B:

- The cat chased the dog.

They contain similar words, but their meanings are different.

The model therefore needs information about token positions.

Positional encoding provides information about where tokens appear in a sequence.

The original Transformer architecture used sinusoidal positional encodings.

A simplified representation is:

\[ PE(pos,2i)=\sin\left(\frac{pos}{10000^{2i/d}}\right) \]

\[ PE(pos,2i+1)=\cos\left(\frac{pos}{10000^{2i/d}}\right) \]

Where:

- \(pos\) = token position.

- \(i\) = embedding dimension index.

- \(d\) = embedding dimension.

Modern Transformer models may use different positional techniques, including learned positional embeddings and rotary positional embeddings (RoPE).

The key idea is that token representations must include information about position or order.

## Understanding attention

Attention is one of the most important concepts in Transformers.

It allows the model to calculate how strongly different tokens should contribute to the representation of a particular token.

Consider:

- The animal did not cross the road

- because it was too dangerous.

To process "it", the model may assign importance to other words in the sentence.

Attention calculates these relationships mathematically.

### Query, Key, and Value

The attention mechanism uses three important representations:

| Component | Meaning |
| --- | --- |
| Query (Q) | What information is being searched for? |
| Key (K) | What information does each token offer for matching? |
| Value (V) | What information is contributed to the result? |

An analogy:

Imagine a library.

- Query: Your search question.

- Key: Information on book labels.

- Value: The actual content of the books.

The system compares your query with the available keys and retrieves information from the corresponding values.

This analogy is simplified, but it helps explain the mechanism.

### Scaled dot-product attention

The original Transformer uses scaled dot-product attention.

\[ \operatorname{Attention}(Q,K,V)=\operatorname{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V \]

Where:

- \(Q\) = Query matrix.

- \(K\) = Key matrix.

- \(V\) = Value matrix.

- \(K^T\) = Transpose of the key matrix.

- \(d_k\) = Key vector dimension.

- Softmax = Converts scores into normalized weights.

Let's understand the steps:

- Compare queries with keys using dot products.

- Scale the scores using the key dimension.

- Apply softmax to obtain attention weights.

- Multiply the weights by the value vectors.

- Produce the attention output.

### Multi-head attention

Instead of calculating attention only once, Transformers use multiple attention heads.

Each head can learn different relationships between tokens.

For example, different heads may learn to focus on:

- Relationships between subjects and verbs.

- Relationships between pronouns and nouns.

- Long-distance contextual information.

- Other linguistic or structural patterns.

The outputs of the attention heads are combined and transformed.

## Self-attention

Self-attention is an attention mechanism in which queries, keys, and values are calculated from the same input sequence.

For example:

- Input:

- The student studies Python.

Each token can use information from other tokens in the same sequence.

- The       ↔ student

- student   ↔ studies

- studies   ↔ Python

- Python    ↔ student

The actual attention relationships are learned through mathematical computations, not predefined word-to-word rules.

Self-attention helps the model build context-aware token representations.

### Self-attention vs cross-attention

| Self-attention | Cross-attention |
| --- | --- |
| Q, K, V come from the same sequence | Q comes from one sequence, K and V from another |
| Builds relationships within a sequence | Connects information across sequences |
| Used in encoder and decoder blocks | Common in encoder-decoder models |

## Understanding the Transformer architecture

The original Transformer architecture contains two major components:

- Encoder.

- Decoder.

### Encoder

The encoder processes the input sequence and creates contextual representations.

A typical encoder layer contains:

- Multi-head self-attention.

- Add and normalization.

- Feed-forward neural network.

- Add and normalization.

An encoder stack contains multiple such layers.

### Decoder

The decoder generates an output sequence.

A typical original Transformer decoder layer contains:

- Masked multi-head self-attention.

- Add and normalization.

- Encoder-decoder cross-attention.

- Add and normalization.

- Feed-forward neural network.

- Add and normalization.

The decoder uses masking so that a position cannot attend to future target tokens during autoregressive generation.

### Feed-forward neural network

After attention, the model applies a feed-forward network to each token representation.

It transforms the representation using learned parameters and nonlinear activation functions.

This allows the model to learn additional patterns beyond attention relationships.

### Residual connections and normalization

Transformers also use residual connections and layer normalization.

Residual connections help information and gradients flow through deep networks.

Layer normalization helps stabilise the learning process.

## Three important Transformer model architectures

Not every Transformer model uses both an encoder and decoder.

There are three important architectural families.

Encoder-only models

Example: BERT.

Designed to build contextual representations of input text. Useful for classification, named entity recognition, and other language-understanding tasks.

Decoder-only models

Example: GPT.

Designed for autoregressive text generation. They predict the next token based on previous tokens.

Encoder-decoder models

Example: T5.

Use an encoder to process input and a decoder to generate output. Useful for translation, summarisation, and text transformation.

### Comparison

| Feature | Encoder-only | Decoder-only | Encoder-decoder |
| --- | --- | --- | --- |
| Main purpose | Understanding | Generation | Input-to-output transformation |
| Attention | Bidirectional self-attention | Causal self-attention | Encoder, decoder, cross-attention |
| Example | BERT | GPT | T5 |
| Common tasks | Classification | Text generation | Translation |

## How GPT generates text

GPT is a decoder-only Transformer architecture.

It generally generates text one token at a time.

Consider this prompt:

Artificial intelligence is

The model calculates probabilities for possible next tokens.

Illustrative probabilities:

| Possible next token | Probability |
| --- | --- |
| transforming | 0.45 |
| changing | 0.25 |
| useful | 0.15 |
| important | 0.10 |
| other | 0.05 |

The model selects a token according to its decoding strategy.

For example:

```text
Artificial intelligence is
        ↓
transforming
        ↓
Artificial intelligence is transforming
        ↓
many industries
```

The process continues until a stopping condition is reached.

Common generation controls include:

- Temperature.

- Top-k sampling.

- Top-p sampling.

- Maximum output tokens.

- Stop sequences.

These controls affect how the model selects its next tokens.

Important: A language model predicts tokens; it does not automatically verify whether every generated statement is factually correct.

# Practical implementation: Build a simple self-attention mechanism

Now we will implement a simplified attention mechanism using Python and NumPy.

This is not a complete Transformer. It demonstrates how query, key, and value vectors are used to calculate attention.

## Install NumPy

pip install numpy

## Python implementation

```python
import numpy as np

# Example token representations
X = np.array([
    [1.0, 0.0, 1.0],
    [0.0, 1.0, 0.0],
    [1.0, 1.0, 0.0]
])

# Dimension of embeddings
d_model = X.shape[1]

# Learnable projection matrices
np.random.seed(42)

Wq = np.random.randn(d_model, d_model)
Wk = np.random.randn(d_model, d_model)
Wv = np.random.randn(d_model, d_model)

# Generate Query, Key and Value
Q = X @ Wq
K = X @ Wk
V = X @ Wv

# Calculate attention scores
scores = Q @ K.T / np.sqrt(d_model)

# Softmax function
def softmax(x):
    exp_x = np.exp(x - np.max(x, axis=-1, keepdims=True))
    return exp_x / np.sum(exp_x, axis=-1, keepdims=True)

# Calculate attention weights
attention_weights = softmax(scores)

# Generate attention output
output = attention_weights @ V

print("Attention weights:")
print(attention_weights)

print("\nAttention output:")
print(output)

```
## Step-by-step explanation

Step 1: Input representations

- X = np.array([

- [1.0, 0.0, 1.0],

- [0.0, 1.0, 0.0],

- [1.0, 1.0, 0.0]

- ])

Each row represents a token embedding.

Step 2: Create projection matrices

- Wq = np.random.randn(d_model, d_model)

- Wk = np.random.randn(d_model, d_model)

- Wv = np.random.randn(d_model, d_model)

These matrices transform input embeddings into query, key, and value representations.

In a real Transformer, these matrices are learned during training.

Step 3: Generate Q, K, and V

- Q = X @ Wq

- K = X @ Wk

- V = X @ Wv

The model creates three different representations of the input.

Step 4: Calculate attention scores

scores = Q @ K.T / np.sqrt(d_model)

This calculates similarity scores between queries and keys, then scales them.

Step 5: Apply softmax

attention_weights = softmax(scores)

Softmax converts scores into normalized weights.

Step 6: Calculate the output

output = attention_weights @ V

The attention weights are applied to the value vectors.

The output contains contextual representations produced by the attention operation.

## Mini experiment: Understand attention weights

Try changing the input matrix:

- X = np.array([

- [1.0, 0.0, 0.0],

- [0.0, 1.0, 0.0],

- [0.0, 0.0, 1.0]

- ])

Run the program again.

Observe:

- How the attention scores change.

- How attention weights are distributed.

- How the final representations change.

Remember that this demonstration uses random projection matrices. It does not learn language relationships.

## Common mistakes

- Confusing tokens with embeddings.

- Thinking token IDs contain semantic meaning by themselves.

- Assuming attention weights are guaranteed explanations of model decisions.

- Thinking Transformers always require both encoders and decoders.

- Confusing self-attention with cross-attention.

- Assuming GPT generates an entire paragraph in one operation.

- Believing a high probability always means a generated statement is factually correct.

## Best practices

- Understand tokenisation before studying embeddings.

- Learn matrix multiplication and vector operations.

- Practise the scaled dot-product attention formula.

- Distinguish the original Transformer from modern GPT-style architectures.

- Experiment with NumPy before moving to PyTorch.

- Study the original Transformer paper when comfortable with the fundamentals.

## Chapter summary

In this chapter, you learned:

- Transformers are attention-based neural network architectures.

- Tokenisation converts text into tokens.

- Embeddings convert token IDs into numerical vectors.

- Positional information helps models represent token order.

- Attention calculates relationships between token representations.

- Query, Key, and Value are the central components of attention.

- Multi-head attention uses multiple attention mechanisms.

- Self-attention builds contextual representations within a sequence.

- The original Transformer contains encoder and decoder components.

- GPT is a decoder-only architecture that generates text autoregressively.

## Practice questions

Chapter 11 knowledge check

0/6 answered

1. Who introduced the Transformer architecture in the 2017 research paper?

Geoffrey Hinton

The authors of Attention Is All You Need

Alan Turing

Yann LeCun

2. What is tokenisation?

Converting text into tokens

Converting images into pixels

Training a neural network

Generating database tables

3. What is the purpose of embeddings?

To delete tokens

To convert token IDs into numerical vectors

To generate passwords

To store files

4. What does Query represent in attention?

The final generated answer

The information being searched for

The position of the last token

The training dataset

5. Which architecture is GPT primarily based on?

Encoder-only

Decoder-only

RNN-only

CNN-only

6. What is the main purpose of positional encoding?

To identify the model developer

To provide information about token positions

To calculate the loss function

To remove repeated words

Submit answers

## Coding exercise

Extend the attention implementation.

Your tasks:

- Create a function called scaled_dot_product_attention().

- Pass Query, Key, and Value matrices as arguments.

- Calculate attention scores.

- Apply softmax.

- Return both attention weights and output.

- Test your function using at least three different input matrices.

Bonus: Implement a causal attention mask that prevents a token from attending to future positions. This is an important concept in GPT-style models.

## Further reading

Next chapter

