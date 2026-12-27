---
lesson_id: AIML-ENGINEER-CH05-L09
title: "Transformers Architecture"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 50
order: 9
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-57-transformers-architecture"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Transformers Architecture

### Learning Objectives

By the end of this chapter you will be able to:

- Explain why Transformers replaced RNNs as the dominant sequence architecture

- Understand the mathematics of self-attention and multi-head attention

- Explain positional encoding and why Transformers need it

- Understand the full encoder-decoder architecture from the original paper

- Implement a Transformer block from scratch in PyTorch

- Understand how Vision Transformers (ViT) adapt this architecture to images

- Answer Transformer-related interview questions with mathematical precision

### Introduction

The Transformer architecture, introduced in the 2017 paper "Attention Is All You Need," is arguably the single most important architecture in modern AI. Every LLM you've heard of — GPT, Claude, Gemini, Llama — is built on Transformer foundations. BERT, T5, Vision Transformers, and even parts of modern diffusion models all trace back to this one architecture.

You already saw a preview of attention in Chapter 56, where it was introduced to fix RNNs' struggle with long sequences. This chapter goes deeper: the full self-attention mechanism, multi-head attention, positional encoding, and the complete encoder-decoder design. Understanding this architecture in real depth — not just "it uses attention" — is one of the highest-leverage things you can do for GenAI interviews, since virtually every downstream topic in Part 9 builds on it.

### Attention Is All You Need: The Core Insight

### The Problem with RNNs, Revisited

RNNs and LSTMs process sequences one token at a time, carrying information forward through a hidden state. This creates two fundamental limitations:

Sequential bottleneck — token 100 cannot be processed until tokens 1 through 99 have been processed. This makes RNNs slow to train, since they cannot be parallelized across the sequence dimension.

Information bottleneck — no matter how long the sequence, all past context is squeezed through a single fixed-size hidden state. Even with LSTM gating, distant information degrades.

### The Transformer's Answer

Transformers discard recurrence entirely. Instead of passing information step-by-step, every token directly looks at every other token in the sequence simultaneously, through self-attention. This has two major consequences:

Full parallelization — since there's no step-by-step dependency, all tokens in a sequence can be processed at the same time on a GPU, making Transformers dramatically faster to train than RNNs at scale.

Direct long-range connections — token 1 and token 1000 can attend directly to each other in a single layer, with no information degrading through 999 intermediate steps.

This trade parallelism and long-range modeling for one thing: Transformers need an explicit mechanism to know token order, since attention itself has no built-in sense of position — that's what positional encoding solves, covered later in this chapter.

### Self-Attention Mechanism: The Mathematics

### The Intuition First

Self-attention lets each token in a sequence gather information from other tokens that are relevant to it. For the sentence "The animal didn't cross the street because it was too tired," resolving what "it" refers to requires the word "it" to attend strongly to "animal" — self-attention learns to do exactly this kind of weighting automatically from data.

### Query, Key, Value

Every token's embedding is projected into three separate vectors using three learned weight matrices:

$$Q = XW_Q, \quad K = XW_K, \quad V = XW_V$$

Where X is the matrix of input token embeddings, and W_Q, W_K, W_V are learned parameter matrices.

Query (Q) — represents what this token is "looking for" in other tokens.

Key (K) — represents what this token "advertises" about itself, to be matched against queries.

Value (V) — represents the actual content this token will contribute if attended to.

A useful analogy: think of a library search. Your search term is the Query. Every book's index tags are its Key. The actual book content you get back is the Value. You match your query against keys to decide which books' content (values) to retrieve, and how much weight to give each.

### The Scaled Dot-Product Attention Formula

```py
$$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$
```

Breaking this down step by step:

Step 1 — Compute similarity scores: QK^T computes the dot product between every query and every key, producing a matrix of raw similarity scores. A high dot product means the query and key vectors point in similar directions — the query "matches" that key well.

Step 2 — Scale: Divide by √d_k, where d_k is the dimensionality of the key vectors. Without this scaling, dot products grow large in magnitude as dimensionality increases, pushing the softmax into regions with extremely small gradients. This is purely a numerical stability fix.

Step 3 — Softmax: Convert the scaled scores into a probability distribution across all tokens — each token's attention weights sum to 1. This determines how much each other token contributes.

Step 4 — Weighted sum of values: Multiply the attention weights by V to produce the output — each token's new representation is a weighted blend of all tokens' values, weighted by how relevant each one is.

### Self-Attention in PyTorch (From Scratch)

```py
import torch
import torch.nn as nn
import math

class SelfAttention(nn.Module):
    """
    A single self-attention head implemented from scratch.
    Demonstrates the exact math of scaled dot-product attention.
    """
    def __init__(self, embed_dim):
        super().__init__()
        self.embed_dim = embed_dim

        self.W_q = nn.Linear(embed_dim, embed_dim, bias=False)
        self.W_k = nn.Linear(embed_dim, embed_dim, bias=False)
        self.W_v = nn.Linear(embed_dim, embed_dim, bias=False)

    def forward(self, x, mask=None):
        """
        x: (batch_size, seq_len, embed_dim)
        mask: optional (seq_len, seq_len) — used for causal/decoder attention
        """
        Q = self.W_q(x)   # (batch, seq_len, embed_dim)
        K = self.W_k(x)
        V = self.W_v(x)

        # Step 1: Raw similarity scores
        scores = torch.matmul(Q, K.transpose(-2, -1))   # (batch, seq_len, seq_len)

        # Step 2: Scale
        scores = scores / math.sqrt(self.embed_dim)

        # Optional: apply mask (used in decoder for causal/autoregressive attention)
        if mask is not None:
            scores = scores.masked_fill(mask == 0, float('-inf'))

        # Step 3: Softmax to get attention weights
        attn_weights = torch.softmax(scores, dim=-1)    # (batch, seq_len, seq_len)

        # Step 4: Weighted sum of values
        output = torch.matmul(attn_weights, V)           # (batch, seq_len, embed_dim)

        return output, attn_weights


# Example usage
batch_size, seq_len, embed_dim = 2, 5, 16
x = torch.rand(batch_size, seq_len, embed_dim)

attention_layer = SelfAttention(embed_dim)
output, weights = attention_layer(x)

print(output.shape)        # torch.Size([2, 5, 16])
print(weights.shape)       # torch.Size([2, 5, 5]) — attention weight for every token pair
print(weights[0].sum(dim=-1))  # Each row sums to 1.0 (it's a probability distribution)
```

### Causal (Masked) Self-Attention

In decoder-style models like GPT, a token must not be allowed to attend to future tokens — it should only see itself and everything before it, since at generation time future tokens don't exist yet.

```py
def create_causal_mask(seq_len):
    """
    Creates a lower-triangular mask.
    1 = allowed to attend, 0 = blocked (future token)
    """
    mask = torch.tril(torch.ones(seq_len, seq_len))
    return mask

mask = create_causal_mask(5)
print(mask)
# tensor([[1., 0., 0., 0., 0.],
#         [1., 1., 0., 0., 0.],
#         [1., 1., 1., 0., 0.],
#         [1., 1., 1., 1., 0.],
#         [1., 1., 1., 1., 1.]])

output, weights = attention_layer(x, mask=mask)
```

### Multi-Head Attention

### Why One Attention Head Isn't Enough

A single attention head learns one specific pattern of relationships — for example, it might specialize in resolving pronoun references. But language has many kinds of relationships simultaneously: syntax, semantics, coreference, positional proximity. Multi-head attention runs several attention operations in parallel, each with its own learned W_Q, W_K, W_V, allowing the model to capture multiple types of relationships at once.

### The Mathematics

```py
$$\text{MultiHead}(Q,K,V) = \text{Concat}(\text{head}_1, \dots, \text{head}_h)W_O$$
```

```py
$$\text{head}_i = \text{Attention}(QW_Q^i, KW_K^i, VW_V^i)$$
```

Each head operates on a smaller dimensional slice (d_model / num_heads), so the total computation cost stays roughly the same as a single full-size attention head, while gaining the ability to model multiple relationship types in parallel. The outputs of all heads are concatenated and passed through a final learned projection W_O.

### Multi-Head Attention in PyTorch

```py
class MultiHeadAttention(nn.Module):
    def __init__(self, embed_dim, num_heads):
        super().__init__()
        assert embed_dim % num_heads == 0, "embed_dim must be divisible by num_heads"

        self.embed_dim = embed_dim
        self.num_heads = num_heads
        self.head_dim = embed_dim // num_heads

        self.W_q = nn.Linear(embed_dim, embed_dim)
        self.W_k = nn.Linear(embed_dim, embed_dim)
        self.W_v = nn.Linear(embed_dim, embed_dim)
        self.W_o = nn.Linear(embed_dim, embed_dim)

    def split_heads(self, x, batch_size):
        """(batch, seq_len, embed_dim) -> (batch, num_heads, seq_len, head_dim)"""
        x = x.view(batch_size, -1, self.num_heads, self.head_dim)
        return x.transpose(1, 2)

    def forward(self, x, mask=None):
        batch_size, seq_len, _ = x.shape

        Q = self.split_heads(self.W_q(x), batch_size)
        K = self.split_heads(self.W_k(x), batch_size)
        V = self.split_heads(self.W_v(x), batch_size)

        # Scaled dot-product attention (per head, in parallel)
        scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(self.head_dim)

        if mask is not None:
            scores = scores.masked_fill(mask == 0, float('-inf'))

        attn_weights = torch.softmax(scores, dim=-1)
        attn_output = torch.matmul(attn_weights, V)   # (batch, num_heads, seq_len, head_dim)

        # Concatenate heads back together
        attn_output = attn_output.transpose(1, 2).contiguous()
        attn_output = attn_output.view(batch_size, seq_len, self.embed_dim)

        # Final output projection
        output = self.W_o(attn_output)
        return output, attn_weights


# Example usage
mha = MultiHeadAttention(embed_dim=512, num_heads=8)
x = torch.rand(2, 10, 512)   # (batch, seq_len, embed_dim)
output, weights = mha(x)
print(output.shape)   # torch.Size([2, 10, 512])
```

### Positional Encoding

### Why It's Needed

Self-attention treats the input as a set, not a sequence — it computes relationships between all pairs of tokens regardless of their order. If you shuffled the words in a sentence, self-attention alone would produce the exact same set of pairwise relationships. But word order obviously matters ("dog bites man" ≠ "man bites dog"). Positional encoding injects information about each token's position into its embedding before it enters the attention layers.

### Sinusoidal Positional Encoding (Original Paper)

The original Transformer paper used fixed sinusoidal functions:

```py
$$PE_{(pos, 2i)} = \sin\left(\frac{pos}{10000^{2i/d_{model}}}\right)$$
```

```py
$$PE_{(pos, 2i+1)} = \cos\left(\frac{pos}{10000^{2i/d_{model}}}\right)$$
```

Where pos is the token's position in the sequence and i is the dimension index. This produces a unique pattern for every position, with the useful property that the relative distance between two positions can be recovered through a linear transformation — which helps the model generalize to sequence lengths not seen during training.

```py
def sinusoidal_positional_encoding(seq_len, d_model):
    position = torch.arange(seq_len).unsqueeze(1).float()          # (seq_len, 1)
    div_term = torch.exp(
        torch.arange(0, d_model, 2).float() * (-math.log(10000.0) / d_model)
    )

    pe = torch.zeros(seq_len, d_model)
    pe[:, 0::2] = torch.sin(position * div_term)   # even dimensions
    pe[:, 1::2] = torch.cos(position * div_term)   # odd dimensions

    return pe

pe = sinusoidal_positional_encoding(seq_len=50, d_model=512)
print(pe.shape)   # torch.Size([50, 512])

# The positional encoding is simply ADDED to the token embeddings
token_embeddings = torch.rand(50, 512)
input_to_transformer = token_embeddings + pe
```

### Learned Positional Embeddings

Many modern models (including BERT and GPT) instead use learned positional embeddings — a trainable embedding table, one vector per position, just like a word embedding table but indexed by position instead of token ID.

```py
class LearnedPositionalEmbedding(nn.Module):
    def __init__(self, max_seq_len, d_model):
        super().__init__()
        self.pos_embedding = nn.Embedding(max_seq_len, d_model)

    def forward(self, x):
        seq_len = x.size(1)
        positions = torch.arange(seq_len, device=x.device).unsqueeze(0)
        return x + self.pos_embedding(positions)
```

### Encoder-Decoder Architecture

### The Full Transformer Block

Each encoder and decoder layer wraps attention and feedforward sub-layers with residual connections and layer normalization:

Input
                  │
     ┌────────────┴────────────┐
     │                         │
     │    Multi-Head           │
     │    Self-Attention       │
     │                         │
     └────────────┬────────────┘
                  │ + (residual connection)
            Add & LayerNorm
                  │
     ┌────────────┴────────────┐
     │                         │
     │    Feedforward          │
     │    Network (FFN)        │
     │                         │
     └────────────┬────────────┘
                  │ + (residual connection)
            Add & LayerNorm
                  │
                Output

The residual connections (adding the input back to the sublayer's output) allow gradients to flow directly through the network even in very deep stacks, exactly the same motivation as ResNet's skip connections from Chapter 55. Layer normalization (covered in Chapter 54) stabilizes activations at each stage.

### The Feedforward Network

Every position is passed independently through the same two-layer MLP:

```py
$$\text{FFN}(x) = \max(0, xW_1 + b_1)W_2 + b_2$$
```

This is typically much wider than d_model internally (commonly 4x), giving the model additional capacity to transform each token's representation after attention has mixed information across tokens.

```py
class FeedForward(nn.Module):
    def __init__(self, embed_dim, ff_dim):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(embed_dim, ff_dim),
            nn.ReLU(),
            nn.Linear(ff_dim, embed_dim)
        )

    def forward(self, x):
        return self.net(x)
```

### Complete Encoder Layer

```py
class TransformerEncoderLayer(nn.Module):
    def __init__(self, embed_dim, num_heads, ff_dim, dropout=0.1):
        super().__init__()
        self.attention = MultiHeadAttention(embed_dim, num_heads)
        self.ffn = FeedForward(embed_dim, ff_dim)

        self.norm1 = nn.LayerNorm(embed_dim)
        self.norm2 = nn.LayerNorm(embed_dim)

        self.dropout1 = nn.Dropout(dropout)
        self.dropout2 = nn.Dropout(dropout)

    def forward(self, x, mask=None):
        # Sub-layer 1: Multi-head self-attention + residual + norm
        attn_output, _ = self.attention(x, mask)
        x = self.norm1(x + self.dropout1(attn_output))

        # Sub-layer 2: Feedforward + residual + norm
        ffn_output = self.ffn(x)
        x = self.norm2(x + self.dropout2(ffn_output))

        return x


class TransformerEncoder(nn.Module):
    """Stack of N encoder layers"""
    def __init__(self, embed_dim, num_heads, ff_dim, num_layers, dropout=0.1):
        super().__init__()
        self.layers = nn.ModuleList([
            TransformerEncoderLayer(embed_dim, num_heads, ff_dim, dropout)
            for _ in range(num_layers)
        ])

    def forward(self, x, mask=None):
        for layer in self.layers:
            x = layer(x, mask)
        return x


# Example usage
encoder = TransformerEncoder(embed_dim=512, num_heads=8, ff_dim=2048, num_layers=6)
x = torch.rand(2, 20, 512)   # (batch, seq_len, embed_dim)
encoded = encoder(x)
print(encoded.shape)   # torch.Size([2, 20, 512])
```

### Encoder vs Decoder vs Encoder-Decoder Models

The original Transformer paper used both an encoder and a decoder together, but modern LLM families typically use only one half:

The decoder in an encoder-decoder model has an additional cross-attention sub-layer, where the decoder's queries attend to the encoder's output keys and values — this is how the decoder incorporates information from the full source sequence while generating the target sequence.

### Vision Transformers (ViT): A Preview

Chapter 64 covers Vision Transformers in depth, but the core idea connects directly to what you just learned: an image is split into fixed-size patches (e.g., 16×16 pixels), each patch is flattened and linearly projected into an embedding — exactly like a "token" — and the resulting sequence of patch embeddings, plus positional encodings, is fed through a standard Transformer encoder exactly as described above. The insight of ViT is that once an image is represented as a sequence of patch embeddings, no part of the Transformer architecture itself needs to change.

### Real-World Applications

Machine Translation — the original use case; encoder processes the source language, decoder generates the target language using cross-attention.

Text Generation / Chat — decoder-only models (GPT-family, Claude, Llama) generate text autoregressively using causal self-attention.

Text Understanding / Embeddings — encoder-only models (BERT-family) produce contextualized representations used for classification, search, and retrieval.

Document Summarization — encoder-decoder models (T5, BART) read a full document and generate a condensed version.

Multimodal Models — the same attention mechanism, adapted with cross-attention layers, lets text tokens attend to image patch tokens (or vice versa), forming the backbone of models like CLIP and modern vision-language LLMs.

### Common Mistakes

Forgetting to scale by √d_k. Skipping the scaling factor causes large dot products at higher dimensions, pushing softmax outputs toward extremely peaked (near one-hot) distributions with vanishing gradients — training becomes unstable or stalls.

Confusing self-attention with cross-attention. Self-attention computes Q, K, and V all from the same sequence. Cross-attention computes Q from one sequence (e.g., the decoder) and K, V from a different sequence (e.g., the encoder output). This distinction is a very common interview trip-up.

Applying a causal mask where it doesn't belong. Encoder layers (like BERT) should NOT use a causal mask — they need full bidirectional context. Causal masking is specific to decoder/autoregressive generation.

Assuming more attention heads is always better. Each head operates on a smaller slice of the embedding dimension (d_model / num_heads). Too many heads with too little dimensionality per head can hurt each head's ability to represent meaningful relationships.

Ignoring residual connections when implementing from scratch. Without them, gradients struggle to propagate through deep Transformer stacks (commonly 12, 24, or more layers), making training unstable, similar to the vanishing gradient problems seen in very deep CNNs before ResNet.

### Interview Questions

### Beginner Level

What problem does self-attention solve that RNNs struggled with?

RNNs process sequences step by step, creating a sequential bottleneck that prevents parallelization and causes long-range information to degrade as it passes through many hidden state updates. Self-attention lets every token directly attend to every other token in a single step, enabling full parallelization during training and direct, undegraded connections between distant tokens.

What are Query, Key, and Value in attention?

Query represents what a token is looking for. Key represents what a token offers, matched against queries to compute relevance scores. Value is the actual content retrieved once relevance is determined. All three are learned linear projections of the same input embeddings in self-attention.

Why do Transformers need positional encoding?

Self-attention has no inherent sense of token order — it computes relationships as if the input were an unordered set. Positional encoding injects information about each token's position into its embedding, so the model can distinguish sequences that contain the same tokens in different orders.

### Intermediate Level

Walk through the scaled dot-product attention formula step by step.

Compute QK^T to get raw similarity scores between every pair of tokens. Scale by 1/√d_k to prevent large dot products from destabilizing the softmax at higher dimensions. Apply softmax across each row to produce attention weights that sum to 1. Multiply these weights by V to produce a weighted combination of value vectors — the final output for each token.

Why do we use multiple attention heads instead of one large attention head?

A single attention head learns one type of relational pattern. Multiple heads, each with their own learned projections, allow the model to simultaneously capture different types of relationships — such as syntactic dependencies, coreference, and positional proximity — in parallel. The outputs are concatenated and projected back to the original dimension.

What is the difference between an encoder-only, decoder-only, and encoder-decoder Transformer?

Encoder-only models (BERT) use bidirectional self-attention and are suited for understanding tasks like classification and embeddings. Decoder-only models (GPT, Llama) use causal (masked) self-attention and are suited for autoregressive text generation. Encoder-decoder models (T5) use a bidirectional encoder plus a causal decoder with an added cross-attention layer, suited for sequence-to-sequence tasks like translation and summarization.

### Advanced Level

Explain the difference between self-attention and cross-attention, and where each is used.

In self-attention, Q, K, and V are all derived from the same input sequence — a token attends to other tokens within its own sequence. In cross-attention, Q comes from one sequence while K and V come from a different sequence — for example, in an encoder-decoder model, the decoder's queries attend to the encoder's output keys and values, letting the decoder incorporate information from the full source sequence while generating the target sequence.

Why is the computational and memory cost of self-attention quadratic in sequence length, and what problem does this cause for long sequences?

Self-attention computes a similarity score between every pair of tokens, producing an (seq_len × seq_len) attention matrix. Both the compute (matrix multiplication) and memory required to store this matrix scale quadratically with sequence length. This becomes a serious bottleneck for very long sequences (e.g., long documents or large context windows), motivating efficient attention variants like sparse attention, sliding window attention, and linear attention approximations used in some modern long-context LLMs.

How does the causal mask mathematically prevent a decoder from seeing future tokens?

Before the softmax step, the raw attention scores for disallowed (future) positions are set to negative infinity using the mask (scores.masked_fill(mask == 0, float('-inf'))). Since softmax of negative infinity approaches zero, those positions receive essentially zero attention weight after the softmax, effectively blocking any information from future tokens from contributing to the current token's output — while still allowing the operation to remain fully differentiable and parallelizable.

### Practical Exercises

Exercise 1: Modify the SelfAttention class in this chapter to print the attention weight matrix for a small toy sequence (e.g., 4 tokens), and manually verify that each row sums to 1.0.

Exercise 2: Implement a small script that compares sinusoidal positional encodings for position 5 and position 50 using cosine similarity, and explain what the result tells you about how positional encoding represents distance.

Exercise 3: Using the MultiHeadAttention class, experiment with num_heads=1, num_heads=8, and num_heads=16 on the same embed_dim=512 input, and confirm the output shape remains identical in all three cases despite the different internal head dimensions.

Exercise 4: Extend the TransformerEncoderLayer class to also support cross-attention by adding a second MultiHeadAttention sub-layer that takes a separate encoder_output tensor as its K and V source — this converts it into the beginning of a decoder layer.

Exercise 5: Write a short explanation, using the library-search analogy from this chapter, of why using the same vector for Query and Key (rather than separate learned projections) would limit what self-attention could learn.

### Mini Project: Mini-GPT — A Character-Level Decoder-Only Transformer

```py
# mini_gpt.py
# A minimal decoder-only Transformer (GPT-style) for character-level text generation
# Demonstrates every concept from this chapter working together end to end

import torch
import torch.nn as nn
import math

class CausalSelfAttention(nn.Module):
    def __init__(self, embed_dim, num_heads):
        super().__init__()
        assert embed_dim % num_heads == 0
        self.num_heads = num_heads
        self.head_dim = embed_dim // num_heads

        self.qkv_proj = nn.Linear(embed_dim, embed_dim * 3)
        self.out_proj = nn.Linear(embed_dim, embed_dim)

    def forward(self, x):
        batch, seq_len, embed_dim = x.shape
        qkv = self.qkv_proj(x)
        q, k, v = qkv.chunk(3, dim=-1)

        def split_heads(t):
            return t.view(batch, seq_len, self.num_heads, self.head_dim).transpose(1, 2)

        q, k, v = split_heads(q), split_heads(k), split_heads(v)

        scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(self.head_dim)

        causal_mask = torch.tril(torch.ones(seq_len, seq_len, device=x.device))
        scores = scores.masked_fill(causal_mask == 0, float('-inf'))

        attn_weights = torch.softmax(scores, dim=-1)
        attn_output = torch.matmul(attn_weights, v)

        attn_output = attn_output.transpose(1, 2).contiguous().view(batch, seq_len, embed_dim)
        return self.out_proj(attn_output)


class GPTBlock(nn.Module):
    def __init__(self, embed_dim, num_heads, ff_dim, dropout=0.1):
        super().__init__()
        self.attn = CausalSelfAttention(embed_dim, num_heads)
        self.ffn = nn.Sequential(
            nn.Linear(embed_dim, ff_dim),
            nn.GELU(),
            nn.Linear(ff_dim, embed_dim)
        )
        self.norm1 = nn.LayerNorm(embed_dim)
        self.norm2 = nn.LayerNorm(embed_dim)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x):
        x = x + self.dropout(self.attn(self.norm1(x)))   # Pre-norm architecture
        x = x + self.dropout(self.ffn(self.norm2(x)))
        return x


class MiniGPT(nn.Module):
    def __init__(self, vocab_size, embed_dim=128, num_heads=4, ff_dim=512,
                 num_layers=4, max_seq_len=128):
        super().__init__()
        self.token_embedding = nn.Embedding(vocab_size, embed_dim)
        self.position_embedding = nn.Embedding(max_seq_len, embed_dim)

        self.blocks = nn.ModuleList([
            GPTBlock(embed_dim, num_heads, ff_dim) for _ in range(num_layers)
        ])

        self.final_norm = nn.LayerNorm(embed_dim)
        self.output_head = nn.Linear(embed_dim, vocab_size)

    def forward(self, token_ids):
        batch, seq_len = token_ids.shape
        positions = torch.arange(seq_len, device=token_ids.device).unsqueeze(0)

        x = self.token_embedding(token_ids) + self.position_embedding(positions)

        for block in self.blocks:
            x = block(x)

        x = self.final_norm(x)
        logits = self.output_head(x)   # (batch, seq_len, vocab_size)
        return logits

    @torch.no_grad()
    def generate(self, start_tokens, max_new_tokens, temperature=1.0):
        """Autoregressive generation, one token at a time"""
        self.eval()
        tokens = start_tokens.clone()

        for _ in range(max_new_tokens):
            logits = self.forward(tokens)
            next_token_logits = logits[:, -1, :] / temperature
            probs = torch.softmax(next_token_logits, dim=-1)
            next_token = torch.multinomial(probs, num_samples=1)
            tokens = torch.cat([tokens, next_token], dim=1)

        return tokens


def build_char_vocab(text):
    chars = sorted(set(text))
    char_to_idx = {ch: i for i, ch in enumerate(chars)}
    idx_to_char = {i: ch for i, ch in enumerate(chars)}
    return char_to_idx, idx_to_char


def main():
    torch.manual_seed(42)

    corpus = "transformers use self attention to model relationships between tokens"
    char_to_idx, idx_to_char = build_char_vocab(corpus)
    vocab_size = len(char_to_idx)

    data = torch.tensor([char_to_idx[c] for c in corpus], dtype=torch.long)

    model = MiniGPT(vocab_size=vocab_size, embed_dim=64, num_heads=4,
                     ff_dim=256, num_layers=2, max_seq_len=64)
    optimizer = torch.optim.Adam(model.parameters(), lr=3e-4)
    criterion = nn.CrossEntropyLoss()

    seq_len = 16
    print("Training Mini-GPT on character-level text...\n")

    for step in range(300):
        start_idx = torch.randint(0, len(data) - seq_len - 1, (1,)).item()
        input_seq = data[start_idx:start_idx + seq_len].unsqueeze(0)
        target_seq = data[start_idx + 1:start_idx + seq_len + 1].unsqueeze(0)

        logits = model(input_seq)
        loss = criterion(logits.view(-1, vocab_size), target_seq.view(-1))

        optimizer.zero_grad()
        loss.backward()
        optimizer.step()

        if (step + 1) % 50 == 0:
            print(f"Step {step+1:3d} | Loss: {loss.item():.4f}")

    # Generate text starting from a seed
    seed_text = "trans"
    seed_tokens = torch.tensor([[char_to_idx[c] for c in seed_text]], dtype=torch.long)
    generated = model.generate(seed_tokens, max_new_tokens=30, temperature=0.8)

    generated_text = "".join(idx_to_char[idx.item()] for idx in generated[0])
    print(f"\nSeed: '{seed_text}'")
    print(f"Generated: '{generated_text}'")


if __name__ == "__main__":
    main()
```

What this project teaches:

- Combining token embeddings, positional embeddings, causal self-attention, and feedforward layers into a working decoder-only Transformer

- Pre-norm residual architecture (LayerNorm before, not after, each sub-layer — the modern standard used in GPT-style models)

- Autoregressive text generation, one token at a time, using the model's own previous outputs as input

- The direct architectural link between this mini-project and production LLMs like GPT and Llama

### Chapter Summary

- Transformers replace RNN recurrence with self-attention, enabling full parallelization and direct long-range token connections

- Self-attention uses learned Query, Key, and Value projections; attention weights come from scaled, softmaxed dot products between queries and keys

- Scaling by √d_k prevents softmax instability at higher dimensions

- Multi-head attention runs several attention operations in parallel to capture different relationship types simultaneously

- Positional encoding (sinusoidal or learned) injects order information, since self-attention alone is order-agnostic

- Each Transformer block combines multi-head attention and a feedforward network, each wrapped with residual connections and layer normalization

- Encoder-only models (BERT) use bidirectional attention; decoder-only models (GPT) use causal attention; encoder-decoder models (T5) use both plus cross-attention

- Cross-attention lets a decoder's queries attend to an encoder's keys and values — the mechanism that connects source and target sequences

- Vision Transformers apply this exact architecture to images by treating fixed-size patches as tokens

### Cheat Sheet

```py
# Scaled dot-product attention
scores = Q @ K.transpose(-2, -1) / sqrt(d_k)
if causal: scores = scores.masked_fill(mask == 0, -inf)
weights = softmax(scores, dim=-1)
output = weights @ V

# Multi-head attention
head_dim = embed_dim // num_heads
# split into heads → attention per head → concat → output projection

# Transformer block (pre-norm, modern standard)
x = x + Attention(LayerNorm(x))
x = x + FeedForward(LayerNorm(x))

# Positional encoding (sinusoidal)
PE(pos, 2i)   = sin(pos / 10000^(2i/d_model))
PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))

# Architecture cheat sheet
Encoder-only:        bidirectional attention  → BERT, embeddings, classification
Decoder-only:        causal attention         → GPT, Llama, generation
Encoder-Decoder:     bidirectional + causal + cross-attention → T5, translation
```

### Revision Notes

- Q = what a token seeks; K = what a token offers; V = what a token contributes if matched

- Attention weights are a softmax probability distribution — always sum to 1 per row

- √d_k scaling is a numerical stability fix, not a core conceptual step

- Multi-head attention ≠ bigger attention — it's multiple smaller attention operations in parallel

- Self-attention: Q, K, V from the same sequence. Cross-attention: Q from one sequence, K/V from another

- Causal mask sets future positions to -inf before softmax, zeroing them out after

- Residual connections + LayerNorm are essential for training deep Transformer stacks

- Self-attention cost is quadratic in sequence length — the main scaling bottleneck for long contexts

- Sinusoidal PE = fixed, generalizes to unseen lengths. Learned PE = flexible, capped at max trained length

### Recommended Free Resources

- Vaswani et al., "Attention Is All You Need" (original paper): https://arxiv.org/abs/1706.03762

- Jay Alammar, "The Illustrated Transformer": https://jalammar.github.io/illustrated-transformer/

- Harvard NLP, "The Annotated Transformer" (line-by-line implementation): https://nlp.seas.harvard.edu/annotated-transformer/

- Andrej Karpathy, "Let's build GPT from scratch" (YouTube): https://www.youtube.com/watch?v=kCc8FmEb1nY

- 3Blue1Brown, "Attention in transformers, visually explained": https://www.3blue1brown.com/lessons/attention

### Assignment

Extend the Mini-GPT project from this chapter into a Mini Encoder-Decoder Translator:

- Build a TransformerDecoderLayer class that adds a cross-attention sub-layer (queries from the decoder, keys/values from an encoder output) alongside the existing causal self-attention and feedforward sub-layers

- Combine it with the TransformerEncoder class from this chapter to build a full encoder-decoder model

- Create a tiny toy "translation" dataset — e.g., mapping short number-word sequences to their reversed form (a simple sequence-to-sequence task that doesn't require real translation data)

- Train the model and generate an output sequence autoregressively, using the encoder's output as context at every decoder step

- Compare training loss curves between your causal-only Mini-GPT and this encoder-decoder version, and write two sentences on when you would choose one architecture over the other in a real production system

CHECKPOINT: Current Position: Part 8 → Chapter 58 Complete — 🎉 Part 8: Deep Learning is now finished! Next: Part 9 → Chapter 59: OpenCV Fundamentals

Type "Continue" to proceed to Chapter 59.

### Learning Objectives

By the end of this chapter you will be able to:

- Explain why Transformers replaced RNNs as the dominant sequence architecture

- Understand the mathematics of self-attention and multi-head attention

- Explain positional encoding and why Transformers need it

- Understand the full encoder-decoder architecture from the original paper

- Implement a Transformer block from scratch in PyTorch

- Understand how Vision Transformers (ViT) adapt this architecture to images

- Answer Transformer-related interview questions with mathematical precision

### Introduction

The Transformer architecture, introduced in the 2017 paper "Attention Is All You Need," is arguably the single most important architecture in modern AI. Every LLM you've heard of — GPT, Claude, Gemini, Llama — is built on Transformer foundations. BERT, T5, Vision Transformers, and even parts of modern diffusion models all trace back to this one architecture.

You already saw a preview of attention in Chapter 56, where it was introduced to fix RNNs' struggle with long sequences. This chapter goes deeper: the full self-attention mechanism, multi-head attention, positional encoding, and the complete encoder-decoder design. Understanding this architecture in real depth — not just "it uses attention" — is one of the highest-leverage things you can do for GenAI interviews, since virtually every downstream topic in Part 9 builds on it.

### Attention Is All You Need: The Core Insight

### The Problem with RNNs, Revisited

RNNs and LSTMs process sequences one token at a time, carrying information forward through a hidden state. This creates two fundamental limitations:

Sequential bottleneck — token 100 cannot be processed until tokens 1 through 99 have been processed. This makes RNNs slow to train, since they cannot be parallelized across the sequence dimension.

Information bottleneck — no matter how long the sequence, all past context is squeezed through a single fixed-size hidden state. Even with LSTM gating, distant information degrades.

### The Transformer's Answer

Transformers discard recurrence entirely. Instead of passing information step-by-step, every token directly looks at every other token in the sequence simultaneously, through self-attention. This has two major consequences:

Full parallelization — since there's no step-by-step dependency, all tokens in a sequence can be processed at the same time on a GPU, making Transformers dramatically faster to train than RNNs at scale.

Direct long-range connections — token 1 and token 1000 can attend directly to each other in a single layer, with no information degrading through 999 intermediate steps.

This trade parallelism and long-range modeling for one thing: Transformers need an explicit mechanism to know token order, since attention itself has no built-in sense of position — that's what positional encoding solves, covered later in this chapter.

### Self-Attention Mechanism: The Mathematics

### The Intuition First

Self-attention lets each token in a sequence gather information from other tokens that are relevant to it. For the sentence "The animal didn't cross the street because it was too tired," resolving what "it" refers to requires the word "it" to attend strongly to "animal" — self-attention learns to do exactly this kind of weighting automatically from data.

### Query, Key, Value

Every token's embedding is projected into three separate vectors using three learned weight matrices:

$$Q = XW_Q, \quad K = XW_K, \quad V = XW_V$$

Where X is the matrix of input token embeddings, and W_Q, W_K, W_V are learned parameter matrices.

Query (Q) — represents what this token is "looking for" in other tokens.

Key (K) — represents what this token "advertises" about itself, to be matched against queries.

Value (V) — represents the actual content this token will contribute if attended to.

A useful analogy: think of a library search. Your search term is the Query. Every book's index tags are its Key. The actual book content you get back is the Value. You match your query against keys to decide which books' content (values) to retrieve, and how much weight to give each.

### The Scaled Dot-Product Attention Formula

```py
$$\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$$
```

Breaking this down step by step:

Step 1 — Compute similarity scores: QK^T computes the dot product between every query and every key, producing a matrix of raw similarity scores. A high dot product means the query and key vectors point in similar directions — the query "matches" that key well.

Step 2 — Scale: Divide by √d_k, where d_k is the dimensionality of the key vectors. Without this scaling, dot products grow large in magnitude as dimensionality increases, pushing the softmax into regions with extremely small gradients. This is purely a numerical stability fix.

Step 3 — Softmax: Convert the scaled scores into a probability distribution across all tokens — each token's attention weights sum to 1. This determines how much each other token contributes.

Step 4 — Weighted sum of values: Multiply the attention weights by V to produce the output — each token's new representation is a weighted blend of all tokens' values, weighted by how relevant each one is.

### Self-Attention in PyTorch (From Scratch)

```py
import torch
import torch.nn as nn
import math

class SelfAttention(nn.Module):
    """
    A single self-attention head implemented from scratch.
    Demonstrates the exact math of scaled dot-product attention.
    """
    def __init__(self, embed_dim):
        super().__init__()
        self.embed_dim = embed_dim

        self.W_q = nn.Linear(embed_dim, embed_dim, bias=False)
        self.W_k = nn.Linear(embed_dim, embed_dim, bias=False)
        self.W_v = nn.Linear(embed_dim, embed_dim, bias=False)

    def forward(self, x, mask=None):
        """
        x: (batch_size, seq_len, embed_dim)
        mask: optional (seq_len, seq_len) — used for causal/decoder attention
        """
        Q = self.W_q(x)   # (batch, seq_len, embed_dim)
        K = self.W_k(x)
        V = self.W_v(x)

        # Step 1: Raw similarity scores
        scores = torch.matmul(Q, K.transpose(-2, -1))   # (batch, seq_len, seq_len)

        # Step 2: Scale
        scores = scores / math.sqrt(self.embed_dim)

        # Optional: apply mask (used in decoder for causal/autoregressive attention)
        if mask is not None:
            scores = scores.masked_fill(mask == 0, float('-inf'))

        # Step 3: Softmax to get attention weights
        attn_weights = torch.softmax(scores, dim=-1)    # (batch, seq_len, seq_len)

        # Step 4: Weighted sum of values
        output = torch.matmul(attn_weights, V)           # (batch, seq_len, embed_dim)

        return output, attn_weights


# Example usage
batch_size, seq_len, embed_dim = 2, 5, 16
x = torch.rand(batch_size, seq_len, embed_dim)

attention_layer = SelfAttention(embed_dim)
output, weights = attention_layer(x)

print(output.shape)        # torch.Size([2, 5, 16])
print(weights.shape)       # torch.Size([2, 5, 5]) — attention weight for every token pair
print(weights[0].sum(dim=-1))  # Each row sums to 1.0 (it's a probability distribution)
```

### Causal (Masked) Self-Attention

In decoder-style models like GPT, a token must not be allowed to attend to future tokens — it should only see itself and everything before it, since at generation time future tokens don't exist yet.

```py
def create_causal_mask(seq_len):
    """
    Creates a lower-triangular mask.
    1 = allowed to attend, 0 = blocked (future token)
    """
    mask = torch.tril(torch.ones(seq_len, seq_len))
    return mask

mask = create_causal_mask(5)
print(mask)
# tensor([[1., 0., 0., 0., 0.],
#         [1., 1., 0., 0., 0.],
#         [1., 1., 1., 0., 0.],
#         [1., 1., 1., 1., 0.],
#         [1., 1., 1., 1., 1.]])

output, weights = attention_layer(x, mask=mask)
```

### Multi-Head Attention

### Why One Attention Head Isn't Enough

A single attention head learns one specific pattern of relationships — for example, it might specialize in resolving pronoun references. But language has many kinds of relationships simultaneously: syntax, semantics, coreference, positional proximity. Multi-head attention runs several attention operations in parallel, each with its own learned W_Q, W_K, W_V, allowing the model to capture multiple types of relationships at once.

### The Mathematics

```py
$$\text{MultiHead}(Q,K,V) = \text{Concat}(\text{head}_1, \dots, \text{head}_h)W_O$$
```

```py
$$\text{head}_i = \text{Attention}(QW_Q^i, KW_K^i, VW_V^i)$$
```

Each head operates on a smaller dimensional slice (d_model / num_heads), so the total computation cost stays roughly the same as a single full-size attention head, while gaining the ability to model multiple relationship types in parallel. The outputs of all heads are concatenated and passed through a final learned projection W_O.

### Multi-Head Attention in PyTorch

```py
class MultiHeadAttention(nn.Module):
    def __init__(self, embed_dim, num_heads):
        super().__init__()
        assert embed_dim % num_heads == 0, "embed_dim must be divisible by num_heads"

        self.embed_dim = embed_dim
        self.num_heads = num_heads
        self.head_dim = embed_dim // num_heads

        self.W_q = nn.Linear(embed_dim, embed_dim)
        self.W_k = nn.Linear(embed_dim, embed_dim)
        self.W_v = nn.Linear(embed_dim, embed_dim)
        self.W_o = nn.Linear(embed_dim, embed_dim)

    def split_heads(self, x, batch_size):
        """(batch, seq_len, embed_dim) -> (batch, num_heads, seq_len, head_dim)"""
        x = x.view(batch_size, -1, self.num_heads, self.head_dim)
        return x.transpose(1, 2)

    def forward(self, x, mask=None):
        batch_size, seq_len, _ = x.shape

        Q = self.split_heads(self.W_q(x), batch_size)
        K = self.split_heads(self.W_k(x), batch_size)
        V = self.split_heads(self.W_v(x), batch_size)

        # Scaled dot-product attention (per head, in parallel)
        scores = torch.matmul(Q, K.transpose(-2, -1)) / math.sqrt(self.head_dim)

        if mask is not None:
            scores = scores.masked_fill(mask == 0, float('-inf'))

        attn_weights = torch.softmax(scores, dim=-1)
        attn_output = torch.matmul(attn_weights, V)   # (batch, num_heads, seq_len, head_dim)

        # Concatenate heads back together
        attn_output = attn_output.transpose(1, 2).contiguous()
        attn_output = attn_output.view(batch_size, seq_len, self.embed_dim)

        # Final output projection
        output = self.W_o(attn_output)
        return output, attn_weights


# Example usage
mha = MultiHeadAttention(embed_dim=512, num_heads=8)
x = torch.rand(2, 10, 512)   # (batch, seq_len, embed_dim)
output, weights = mha(x)
print(output.shape)   # torch.Size([2, 10, 512])
```

### Positional Encoding

### Why It's Needed

Self-attention treats the input as a set, not a sequence — it computes relationships between all pairs of tokens regardless of their order. If you shuffled the words in a sentence, self-attention alone would produce the exact same set of pairwise relationships. But word order obviously matters ("dog bites man" ≠ "man bites dog"). Positional encoding injects information about each token's position into its embedding before it enters the attention layers.

### Sinusoidal Positional Encoding (Original Paper)

The original Transformer paper used fixed sinusoidal functions:

```py
$$PE_{(pos, 2i)} = \sin\left(\frac{pos}{10000^{2i/d_{model}}}\right)$$
```

```py
$$PE_{(pos, 2i+1)} = \cos\left(\frac{pos}{10000^{2i/d_{model}}}\right)$$
```

Where pos is the token's position in the sequence and i is the dimension index. This produces a unique pattern for every position, with the useful property that the relative distance between two positions can be recovered through a linear transformation — which helps the model generalize to sequence lengths not seen during training.

```py
def sinusoidal_positional_encoding(seq_len, d_model):
    position = torch.arange(seq_len).unsqueeze(1).float()          # (seq_len, 1)
    div_term = torch.exp(
        torch.arange(0, d_model, 2).float() * (-math.log(10000.0) / d_model)
    )

    pe = torch.zeros(seq_len, d_model)
    pe[:, 0::2] = torch.sin(position * div_term)   # even dimensions
    pe[:, 1::2] = torch.cos(position * div_term)   # odd dimensions

    return pe

pe = sinusoidal_positional_encoding(seq_len=50, d_model=512)
print(pe.shape)   # torch.Size([50, 512])

# The positional encoding is simply ADDED to the token embeddings
token_embeddings = torch.rand(50, 512)
input_to_transformer = token_embeddings + pe
```

### Learned Positional Embeddings

Many modern models (including BERT and GPT) instead use learned positional embeddings — a trainable embedding table, one vector per position, just like a word embedding table but indexed by position instead of token ID.

```py
class LearnedPositionalEmbedding(nn.Module):
    def __init__(self, max_seq_len, d_model):
        super().__init__()
        self.pos_embedding = nn.Embedding(max_seq_len, d_model)

    def forward(self, x):
        seq_len = x.size(1)
        positions = torch.arange(seq_len, device=x.device).unsqueeze(0)
        return x + self.pos_embedding(positions)
```

### Encoder-Decoder Architecture

### The Full Transformer Block

Each encoder and decoder layer wraps attention and feedforward sub-layers with residual connections and layer normalization:

Input
                  │
     ┌────────────┴────────────┐
     │                         │
     │    Multi-Head           │
     │    Self-Attention       │
     │                         │
     └────────────┬────────────┘
                  │ + (residual connection)
            Add & LayerNorm
                  │
     ┌────────────┴────────────┐
     │                         │
     │    Feedforward          │
     │    Network (FFN)        │
     │                         │
     └────────────┬────────────┘
                  │ + (residual connection)
            Add & LayerNorm
                  │
                Output

The residual connections (adding the input back to the sublayer's output) allow gradients to flow directly through the network even in very deep stacks, exactly the same motivation as ResNet's skip connections from Chapter 55. Layer normalization (covered in Chapter 54) stabilizes activations at each stage.

### The Feedforward Network

Every position is passed independently through the same two-layer MLP:

```py
$$\text{FFN}(x) = \max(0, xW_1 + b_1)W_2 + b_2$$
```

This is typically much wider than d_model internally (commonly 4x), giving the model additional capacity to transform each token's representation after attention has mixed information across tokens.

```py
class FeedForward(nn.Module):
    def __init__(self, embed_dim, ff_dim):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(embed_dim, ff_dim),
            nn.ReLU(),
            nn.Linear(ff_dim, embed_dim)
        )

    def forward(self, x):
        return self.net(x)
```

### Complete Encoder Layer

```py
class TransformerEncoderLayer(nn.Module):
    def __init__(self, embed_dim, num_heads, ff_dim, dropout=0.1):
        super().__init__()
        self.attention = MultiHeadAttention(embed_dim, num_heads)
        self.ffn = FeedForward(embed_dim, ff_dim)

        self.norm1 = nn.LayerNorm(embed_dim)
        self.norm2 = nn.LayerNorm(embed_dim)

        self.dropout1 = nn.Dropout(dropout)
        self.dropout2 = nn.Dropout(dropout)

    def forward(self, x, mask=None):
        # Sub-layer 1: Multi-head self-attention + residual + norm
        attn_output, _ = self.attention(x, mask)
        x = self.norm1(x + self.dropout1(attn_output))

        # Sub-layer 2: Feedforward + residual + norm
        ffn_output = self.ffn(x)
        x = self.norm2(x + self.dropout2(ffn_output))

        return x


class TransformerEncoder(nn.Module):
    """Stack of N encoder layers"""
    def __init__(self, embed_dim, num_heads, ff_dim, num_layers, dropout=0.1):
        super().__init__()
        self.layers = nn.ModuleList([
            TransformerEncoderLayer(embed_dim, num_heads, ff_dim, dropout)
            for _ in range(num_layers)
        ])

    def forward(self, x, mask=None):
        for layer in self.layers:
            x = layer(x, mask)
        return x


# Example usage
encoder = TransformerEncoder(embed_dim=512, num_heads=8, ff_dim=2048, num_layers=6)
x = torch.rand(2, 20, 512)   # (batch, seq_len, embed_dim)
encoded = encoder(x)
print(encoded.shape)   # torch.Size([2, 20, 512])
```

### Encoder vs Decoder vs Encoder-Decoder Models

The original Transformer paper used both an encoder and a decoder together, but modern LLM families typically use only one half:

The decoder in an encoder-decoder model has an additional cross-attention sub-layer, where the decoder's queries attend to the encoder's output keys and values — this is how the decoder incorporates information from the full source sequence while generating the target sequence.

### Vision Transformers (ViT): A Preview

Chapter 64 covers Vision Transformers in depth, but the core idea connects directly to what you just learned: an image is split into fixed-size patches (e.g., 16×16 pixels), each patch is flattened and linearly projected into an embedding — exactly like a "token" — and the resulting sequence of patch embeddings, plus positional encodings, is fed through a standard Transformer encoder exactly as described above. The insight of ViT is that once an image is represented as a sequence of patch embeddings, no part of the Transformer architecture itself needs to change.

### Real-World Applications

Machine Translation — the original use case; encoder processes the source language, decoder generates the target language using cross-attention.

Text Generation / Chat — decoder-only models (GPT-family, Claude, Llama) generate text autoregressively using causal self-attention.

Text Understanding / Embeddings — encoder-only models (BERT-family) produce contextualized representations used for classification, search, and retrieval.

Document Summarization — encoder-decoder models (T5, BART) read a full document and generate a condensed version.

Multimodal Models — the same attention mechanism, adapted with cross-attention layers, lets text tokens attend to image patch tokens (or vice versa), forming the backbone of models like CLIP and modern vision-language LLMs.

### Common Mistakes

Forgetting to scale by √d_k. Skipping the scaling factor causes large dot products at higher dimensions, pushing softmax outputs toward extremely peaked (near one-hot) distributions with vanishing gradients — training becomes unstable or stalls.

Confusing self-attention with cross-attention. Self-attention computes Q, K, and V all from the same sequence. Cross-attention computes Q from one sequence (e.g., the decoder) and K, V from a different sequence (e.g., the encoder output). This distinction is a very common interview trip-up.

Applying a causal mask where it doesn't belong. Encoder layers (like BERT) should NOT use a causal mask — they need full bidirectional context. Causal masking is specific to decoder/autoregressive generation.

Assuming more attention heads is always better. Each head operates on a smaller slice of the embedding dimension (d_model / num_heads). Too many heads with too little dimensionality per head can hurt each head's ability to represent meaningful relationships.

Ignoring residual connections when implementing from scratch. Without them, gradients struggle to propagate through deep Transformer stacks (commonly 12, 24, or more layers), making training unstable, similar to the vanishing gradient problems seen in very deep CNNs before ResNet.

### Interview Questions

### Beginner Level

What problem does self-attention solve that RNNs struggled with?

RNNs process sequences step by step, creating a sequential bottleneck that prevents parallelization and causes long-range information to degrade as it passes through many hidden state updates. Self-attention lets every token directly attend to every other token in a single step, enabling full parallelization during training and direct, undegraded connections between distant tokens.

What are Query, Key, and Value in attention?

Query represents what a token is looking for. Key represents what a token offers, matched against queries to compute relevance scores. Value is the actual content retrieved once relevance is determined. All three are learned linear projections of the same input embeddings in self-attention.

Why do Transformers need positional encoding?

Self-attention has no inherent sense of token order — it computes relationships as if the input were an unordered set. Positional encoding injects information about each token's position into its embedding, so the model can distinguish sequences that contain the same tokens in different orders.

### Intermediate Level

Walk through the scaled dot-product attention formula step by step.

Compute QK^T to get raw similarity scores between every pair of tokens. Scale by 1/√d_k to prevent large dot products from destabilizing the softmax at higher dimensions. Apply softmax across each row to produce attention weights that sum to 1. Multiply these weights by V to produce a weighted combination of value vectors — the final output for each token.

Why do we use multiple attention heads instead of one large attention head?

A single attention head learns one type of relational pattern. Multiple heads, each with their own learned projections, allow the model to simultaneously capture different types of relationships — such as syntactic dependencies, coreference, and positional proximity — in parallel. The outputs are concatenated and projected back to the original dimension.

What is the difference between an encoder-only, decoder-only, and encoder-decoder Transformer?

Encoder-only models (BERT) use bidirectional self-attention and are suited for understanding tasks like classification and embeddings. Decoder-only models (GPT, Llama) use causal (masked) self-attention and are suited for autoregressive text generation. Encoder-decoder models (T5) use a bidirectional encoder plus a causal decoder with an added cross-attention layer, suited for sequence-to-sequence tasks like translation and summarization.

### Advanced Level

Explain the difference between self-attention and cross-attention, and where each is used.

In self-attention, Q, K, and V are all derived from the same input sequence — a token attends to other tokens within its own sequence. In cross-attention, Q comes from one sequence while K and V come from a different sequence — for example, in an encoder-decoder model, the decoder's queries attend to the encoder's output keys and values, letting the decoder incorporate information from the full source sequence while generating the target sequence.

Why is the computational and memory cost of self-attention quadratic in sequence length, and what problem does this cause for long sequences?

Self-attention computes a similarity score between every pair of tokens, producing an (seq_len × seq_len) attention matrix. Both the compute (matrix multiplication) and memory required to store this matrix scale quadratically with sequence length. This becomes a serious bottleneck for very long sequences (e.g., long documents or large context windows), motivating efficient attention variants like sparse attention, sliding window attention, and linear attention approximations used in some modern long-context LLMs.

How does the causal mask mathematically prevent a decoder from seeing future tokens?

Before the softmax step, the raw attention scores for disallowed (future) positions are set to negative infinity using the mask (scores.masked_fill(mask == 0, float('-inf'))). Since softmax of negative infinity approaches zero, those positions receive essentially zero attention weight after the softmax, effectively blocking any information from future tokens from contributing to the current token's output — while still allowing the operation to remain fully differentiable and parallelizable.

### Practical Exercises

Exercise 1: Modify the SelfAttention class in this chapter to print the attention weight matrix for a small toy sequence (e.g., 4 tokens), and manually verify that each row sums to 1.0.

Exercise 2: Implement a small script that compares sinusoidal positional encodings for position 5 and position 50 using cosine similarity, and explain what the result tells you about how positional encoding represents distance.

Exercise 3: Using the MultiHeadAttention class, experiment with num_heads=1, num_heads=8, and num_heads=16 on the same embed_dim=512 input, and confirm the output shape remains identical in all three cases despite the different internal head dimensions.

Exercise 4: Extend the TransformerEncoderLayer class to also support cross-attention by adding a second MultiHeadAttention sub-layer that takes a separate encoder_output tensor as its K and V source — this converts it into the beginning of a decoder layer.

Exercise 5: Write a short explanation, using the library-search analogy from this chapter, of why using the same vector for Query and Key (rather than separate learned projections) would limit what self-attention could learn.

### Mini Project: Mini-GPT — A Character-Level Decoder-Only Transformer

```py
# mini_gpt.py
# A minimal decoder-only Transformer (GPT-style) for character-level text generation
# Demonstrates every concept from this chapter working together end to end

import torch
import torch.nn as nn
import math

class CausalSelfAttention(nn.Module):
    def __init__(self, embed_dim, num_heads):
        super().__init__()
        assert embed_dim % num_heads == 0
        self.num_heads = num_heads
        self.head_dim = embed_dim // num_heads

        self.qkv_proj = nn.Linear(embed_dim, embed_dim * 3)
        self.out_proj = nn.Linear(embed_dim, embed_dim)

    def forward(self, x):
        batch, seq_len, embed_dim = x.shape
        qkv = self.qkv_proj(x)
        q, k, v = qkv.chunk(3, dim=-1)

        def split_heads(t):
            return t.view(batch, seq_len, self.num_heads, self.head_dim).transpose(1, 2)

        q, k, v = split_heads(q), split_heads(k), split_heads(v)

        scores = torch.matmul(q, k.transpose(-2, -1)) / math.sqrt(self.head_dim)

        causal_mask = torch.tril(torch.ones(seq_len, seq_len, device=x.device))
        scores = scores.masked_fill(causal_mask == 0, float('-inf'))

        attn_weights = torch.softmax(scores, dim=-1)
        attn_output = torch.matmul(attn_weights, v)

        attn_output = attn_output.transpose(1, 2).contiguous().view(batch, seq_len, embed_dim)
        return self.out_proj(attn_output)


class GPTBlock(nn.Module):
    def __init__(self, embed_dim, num_heads, ff_dim, dropout=0.1):
        super().__init__()
        self.attn = CausalSelfAttention(embed_dim, num_heads)
        self.ffn = nn.Sequential(
            nn.Linear(embed_dim, ff_dim),
            nn.GELU(),
            nn.Linear(ff_dim, embed_dim)
        )
        self.norm1 = nn.LayerNorm(embed_dim)
        self.norm2 = nn.LayerNorm(embed_dim)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x):
        x = x + self.dropout(self.attn(self.norm1(x)))   # Pre-norm architecture
        x = x + self.dropout(self.ffn(self.norm2(x)))
        return x


class MiniGPT(nn.Module):
    def __init__(self, vocab_size, embed_dim=128, num_heads=4, ff_dim=512,
                 num_layers=4, max_seq_len=128):
        super().__init__()
        self.token_embedding = nn.Embedding(vocab_size, embed_dim)
        self.position_embedding = nn.Embedding(max_seq_len, embed_dim)

        self.blocks = nn.ModuleList([
            GPTBlock(embed_dim, num_heads, ff_dim) for _ in range(num_layers)
        ])

        self.final_norm = nn.LayerNorm(embed_dim)
        self.output_head = nn.Linear(embed_dim, vocab_size)

    def forward(self, token_ids):
        batch, seq_len = token_ids.shape
        positions = torch.arange(seq_len, device=token_ids.device).unsqueeze(0)

        x = self.token_embedding(token_ids) + self.position_embedding(positions)

        for block in self.blocks:
            x = block(x)

        x = self.final_norm(x)
        logits = self.output_head(x)   # (batch, seq_len, vocab_size)
        return logits

    @torch.no_grad()
    def generate(self, start_tokens, max_new_tokens, temperature=1.0):
        """Autoregressive generation, one token at a time"""
        self.eval()
        tokens = start_tokens.clone()

        for _ in range(max_new_tokens):
            logits = self.forward(tokens)
            next_token_logits = logits[:, -1, :] / temperature
            probs = torch.softmax(next_token_logits, dim=-1)
            next_token = torch.multinomial(probs, num_samples=1)
            tokens = torch.cat([tokens, next_token], dim=1)

        return tokens


def build_char_vocab(text):
    chars = sorted(set(text))
    char_to_idx = {ch: i for i, ch in enumerate(chars)}
    idx_to_char = {i: ch for i, ch in enumerate(chars)}
    return char_to_idx, idx_to_char


def main():
    torch.manual_seed(42)

    corpus = "transformers use self attention to model relationships between tokens"
    char_to_idx, idx_to_char = build_char_vocab(corpus)
    vocab_size = len(char_to_idx)

    data = torch.tensor([char_to_idx[c] for c in corpus], dtype=torch.long)

    model = MiniGPT(vocab_size=vocab_size, embed_dim=64, num_heads=4,
                     ff_dim=256, num_layers=2, max_seq_len=64)
    optimizer = torch.optim.Adam(model.parameters(), lr=3e-4)
    criterion = nn.CrossEntropyLoss()

    seq_len = 16
    print("Training Mini-GPT on character-level text...\n")

    for step in range(300):
        start_idx = torch.randint(0, len(data) - seq_len - 1, (1,)).item()
        input_seq = data[start_idx:start_idx + seq_len].unsqueeze(0)
        target_seq = data[start_idx + 1:start_idx + seq_len + 1].unsqueeze(0)

        logits = model(input_seq)
        loss = criterion(logits.view(-1, vocab_size), target_seq.view(-1))

        optimizer.zero_grad()
        loss.backward()
        optimizer.step()

        if (step + 1) % 50 == 0:
            print(f"Step {step+1:3d} | Loss: {loss.item():.4f}")

    # Generate text starting from a seed
    seed_text = "trans"
    seed_tokens = torch.tensor([[char_to_idx[c] for c in seed_text]], dtype=torch.long)
    generated = model.generate(seed_tokens, max_new_tokens=30, temperature=0.8)

    generated_text = "".join(idx_to_char[idx.item()] for idx in generated[0])
    print(f"\nSeed: '{seed_text}'")
    print(f"Generated: '{generated_text}'")


if __name__ == "__main__":
    main()
```

What this project teaches:

- Combining token embeddings, positional embeddings, causal self-attention, and feedforward layers into a working decoder-only Transformer

- Pre-norm residual architecture (LayerNorm before, not after, each sub-layer — the modern standard used in GPT-style models)

- Autoregressive text generation, one token at a time, using the model's own previous outputs as input

- The direct architectural link between this mini-project and production LLMs like GPT and Llama

### Chapter Summary

- Transformers replace RNN recurrence with self-attention, enabling full parallelization and direct long-range token connections

- Self-attention uses learned Query, Key, and Value projections; attention weights come from scaled, softmaxed dot products between queries and keys

- Scaling by √d_k prevents softmax instability at higher dimensions

- Multi-head attention runs several attention operations in parallel to capture different relationship types simultaneously

- Positional encoding (sinusoidal or learned) injects order information, since self-attention alone is order-agnostic

- Each Transformer block combines multi-head attention and a feedforward network, each wrapped with residual connections and layer normalization

- Encoder-only models (BERT) use bidirectional attention; decoder-only models (GPT) use causal attention; encoder-decoder models (T5) use both plus cross-attention

- Cross-attention lets a decoder's queries attend to an encoder's keys and values — the mechanism that connects source and target sequences

- Vision Transformers apply this exact architecture to images by treating fixed-size patches as tokens

### Cheat Sheet

```py
# Scaled dot-product attention
scores = Q @ K.transpose(-2, -1) / sqrt(d_k)
if causal: scores = scores.masked_fill(mask == 0, -inf)
weights = softmax(scores, dim=-1)
output = weights @ V

# Multi-head attention
head_dim = embed_dim // num_heads
# split into heads → attention per head → concat → output projection

# Transformer block (pre-norm, modern standard)
x = x + Attention(LayerNorm(x))
x = x + FeedForward(LayerNorm(x))

# Positional encoding (sinusoidal)
PE(pos, 2i)   = sin(pos / 10000^(2i/d_model))
PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))

# Architecture cheat sheet
Encoder-only:        bidirectional attention  → BERT, embeddings, classification
Decoder-only:        causal attention         → GPT, Llama, generation
Encoder-Decoder:     bidirectional + causal + cross-attention → T5, translation
```

### Revision Notes

- Q = what a token seeks; K = what a token offers; V = what a token contributes if matched

- Attention weights are a softmax probability distribution — always sum to 1 per row

- √d_k scaling is a numerical stability fix, not a core conceptual step

- Multi-head attention ≠ bigger attention — it's multiple smaller attention operations in parallel

- Self-attention: Q, K, V from the same sequence. Cross-attention: Q from one sequence, K/V from another

- Causal mask sets future positions to -inf before softmax, zeroing them out after

- Residual connections + LayerNorm are essential for training deep Transformer stacks

- Self-attention cost is quadratic in sequence length — the main scaling bottleneck for long contexts

- Sinusoidal PE = fixed, generalizes to unseen lengths. Learned PE = flexible, capped at max trained length

### Recommended Free Resources

- Vaswani et al., "Attention Is All You Need" (original paper): https://arxiv.org/abs/1706.03762

- Jay Alammar, "The Illustrated Transformer": https://jalammar.github.io/illustrated-transformer/

- Harvard NLP, "The Annotated Transformer" (line-by-line implementation): https://nlp.seas.harvard.edu/annotated-transformer/

- Andrej Karpathy, "Let's build GPT from scratch" (YouTube): https://www.youtube.com/watch?v=kCc8FmEb1nY

- 3Blue1Brown, "Attention in transformers, visually explained": https://www.3blue1brown.com/lessons/attention

### Assignment

Extend the Mini-GPT project from this chapter into a Mini Encoder-Decoder Translator:

- Build a TransformerDecoderLayer class that adds a cross-attention sub-layer (queries from the decoder, keys/values from an encoder output) alongside the existing causal self-attention and feedforward sub-layers

- Combine it with the TransformerEncoder class from this chapter to build a full encoder-decoder model

- Create a tiny toy "translation" dataset — e.g., mapping short number-word sequences to their reversed form (a simple sequence-to-sequence task that doesn't require real translation data)

- Train the model and generate an output sequence autoregressively, using the encoder's output as context at every decoder step

- Compare training loss curves between your causal-only Mini-GPT and this encoder-decoder version, and write two sentences on when you would choose one architecture over the other in a real production system

CHECKPOINT: Current Position: Part 8 → Chapter 58 Complete — 🎉 Part 8: Deep Learning is now finished! Next: Part 9 → Chapter 59: OpenCV Fundamentals

Type "Continue" to proceed to Chapter 5

