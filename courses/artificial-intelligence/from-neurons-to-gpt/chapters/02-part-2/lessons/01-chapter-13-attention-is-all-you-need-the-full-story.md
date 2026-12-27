---
lesson_id: FROM-NEURONS-TO-GPT-CH02-L01
title: "Attention Is All You Need — The Full Story"
chapter_id: FROM-NEURONS-TO-GPT-CH02
course_id: FROM-NEURONS-TO-GPT
status: published
published: true
difficulty: "beginner"
estimated_minutes: 47
order: 1
tags: "from-neurons-to-gpt"
original_slug: "chapter-13-attention-is-all-you-need-the-full-story"
---

**Summary.** Let's set the stage.
**Prerequisites.** None recorded.

---

# Attention Is All You Need — The Full Story

## The Problem with RNNs (Recap)

Let's set the stage.

In Chapter 11, we explored the LSTM and the GRU. They were brilliant solutions to the vanishing gradient problem. They could remember information across hundreds of time steps. They powered Google Translate, Siri, and every speech recognition system of the 2010s.

But they had three fundamental limitations that no amount of engineering could fix:

### Sequential Processing. An RNN processes a sequence one token at a time. Step 2 cannot begin until step 1 is finished. Step 3 cannot begin until step 2 is finished. This is inherently sequential. On a GPU with thousands of cores, an RNN uses only one core at a time. The rest sit idle.

Imagine building a house with one worker. The worker lays one brick, then the next, then the next. It doesn't matter how many bricks you have or how many workers are available. The house is built one brick at a time.

### Long-Range Dependencies. Even with LSTM gates, the hidden state at position 50 is a compressed summary of positions 1 through 50. The information from position 1 has been diluted by 49 steps of recurrence. Attention (from Chapter 12) helps the decoder access the encoder's states, but the encoder itself still suffers from information degradation.

Imagine a game of telephone with 50 people. The first person whispers a message to the second, who whispers it to the third, and so on. By the 50th person, the message is garbled. Attention lets the listener ask the 50th person to repeat themselves, but the 50th person's memory is already degraded.

### The Attention "Add-On" Problem. In the pre-Transformer era, attention was a supplement to recurrence. It was bolted onto the RNN as an extra component. The RNN did the heavy lifting; attention just helped the decoder find the right source word. Nobody had considered making attention the primary mechanism.

The assumption was that recurrence was necessary for sequences. You needed a hidden state that carried information forward. You needed to process the input in order.

In 2017, eight researchers at Google challenged this assumption. They asked: What if we throw away the RNN entirely? What if attention is not a sidekick, but the hero?

## The Big Idea: Throw Away the RNN

The radical insight of the Transformer paper is deceptively simple: You don't need recurrence to process sequences. You just need attention.

Think about what self-attention does. In a sequence of n tokens, every token computes a score with every other token. These scores determine how much each token should "attend to" (pay attention to) every other token. The output for each token is a weighted sum of all tokens' representations.

This means that token 1 can directly communicate with token 50 in a single step. No telephone game. No sequential passing of messages. No information degradation. Every token has direct access to every other token.

And here's the crucial part: this computation is fully parallelizable. All n tokens can compute their attention scores simultaneously. There is no dependency between steps. On a GPU with thousands of cores, all the attention computations happen at once.

This is like replacing the single worker laying bricks one at a time with a team of 1,000 workers, each laying a brick simultaneously. The house is built in one step instead of 1,000 steps.

The Transformer architecture replaces the RNN with stacked layers of self-attention and feed-forward networks. No recurrence. No convolution. Just attention.

The paper's title says it all: Attention Is All You Need.

📝 TL;DR: The Transformer throws away the RNN entirely. Instead of processing sequences one token at a time (sequential), it uses self-attention to let every token talk to every other token simultaneously (parallel). This is faster, captures long-range dependencies directly, and eliminates the vanishing gradient problem.

## The Encoder Stack

The Transformer's encoder is a stack of 6 identical layers. Each layer has two sub-layers:

- Multi-Head Self-Attention: Every token attends to every other token in the input sequence.

- Feed-Forward Network: A simple two-layer neural network applied independently to each token's representation.

### Each sub-layer is wrapped with two helper mechanisms:

- Residual Connection: The input to the sub-layer is added to its output. (We'll explain this in 13.5.)

- Layer Normalization: The output is normalized to have a stable distribution. (We'll explain this in 13.6.)

### The data flow through one encoder layer is:

Input → Multi-Head Self-Attention → Add & Norm → Feed-Forward → Add & Norm → Output

The output of the 6th encoder layer is a set of rich, contextualized representations for each token in the input sequence. Each token's representation has been refined through 6 rounds of "talking to every other token" and "thinking independently."

Analogy 1: The Committee Meeting. Imagine a committee of 6 rounds. In each round, every committee member (token) discusses the problem with every other member (self-attention). Then, each member goes to their office and thinks about what they heard (feed-forward network). After 6 rounds, every member has a deep, nuanced understanding of the problem.

Analogy 2: The Editing Process. Imagine a document going through 6 rounds of editing. In each round, every sentence is compared to every other sentence (self-attention: "Does this sentence relate to that one?"). Then, each sentence is revised independently (feed-forward: "How can I improve this sentence?"). After 6 rounds, the document is polished and coherent.

📝 TL;DR: The encoder is 6 identical layers. Each layer has self-attention (tokens talk to each other) and a feed-forward network (each token thinks independently). Residual connections and layer normalization keep the training stable. After 6 layers, each token has a rich, contextualized representation.

## The Decoder Stack

The Transformer's decoder is also a stack of 6 identical layers, but each layer has three sub-layers instead of two:

- Masked Multi-Head Self-Attention: Every token attends to every other token in the output so far, but with a mask that prevents it from looking at future tokens. (When generating word 3, you can only see words 1 and 2, not words 4, 5, 6.)

- Multi-Head Cross-Attention: Every token in the decoder attends to every token in the encoder's output. This is how the decoder "looks back" at the source sentence.

- Feed-Forward Network: Same as the encoder.

Each sub-layer is wrapped with residual connections and layer normalization.

### The data flow through one decoder layer is:

Input → Masked Self-Attention → Add & Norm → Cross-Attention → Add & Norm → Feed-Forward → Add & Norm → Output

Why the mask? During training, the decoder receives the entire target sentence at once (teacher forcing). But during generation, it produces words one at a time. The mask ensures that the prediction for position i can only depend on positions 1 through i-1, not on future positions. Without the mask, the decoder could "cheat" by looking at the answer.

Analogy 1: The Exam with a Reference Sheet.

- Masked self-attention is like taking an exam where you can only look at the questions you've already answered, not the ones coming up. You can't peek at question 5 while answering question 3.

- Cross-attention is like having a reference sheet (the encoder's output) that you can consult at any time. You look at the reference sheet to find the information you need for each answer.

Analogy 2: The Translator with Notes.

- Masked self-attention is the translator looking at the French words they've already written, to ensure consistency and grammar.

- Cross-attention is the translator glancing back at the English source text to find the right word for the next French word.

📝 TL;DR: The decoder is 6 identical layers. Each layer has masked self-attention (look at past output only), cross-attention (look at the encoder's output), and a feed-forward network. The mask prevents the decoder from cheating by looking at future words. Cross-attention is how the decoder accesses the source sentence.

## Residual Connections: The Safety Net

Every sub-layer in the Transformer (self-attention, cross-attention, feed-forward) is wrapped with a residual connection. The formula is:

### Output = x + Sublayer(x)

Where x is the input to the sub-layer, and Sublayer(x) is the output of the sub-layer (self-attention or feed-forward).

This is the exact same idea as ResNet's skip connections, which we explored in Chapter 6. The input is added directly to the output, creating a "shortcut" that allows information (and gradients) to flow through the network without being distorted.

Why is this necessary? Without residual connections, a 6-layer Transformer would suffer from the same degradation problem as a deep CNN. The signal would be distorted as it passes through 12 sub-layers (6 layers × 2 sub-layers in the encoder). The residual connection ensures that the original signal is always preserved, and each sub-layer only needs to learn the "residual" (the difference).

Analogy 1: The Safety Net. Imagine you are a trapeze artist performing a complex routine. Without a safety net, one mistake means disaster. With a safety net, you can take risks, knowing that if you fall, you'll be caught. The residual connection is the safety net. If the sub-layer learns something useful, great. If it doesn't, the original input passes through unchanged.

Analogy 2: The Sticky Note Editor. Imagine you are editing a document. Without residual connections, each editor rewrites the entire document from scratch. If one editor makes a mistake, the original text is lost. With residual connections, each editor only adds sticky notes with corrections. The original document is always preserved. The final output is the original plus all the corrections.

📝 TL;DR: Every sub-layer in the Transformer has a residual connection: Output = Input + Sublayer(Input). This preserves the original signal, allows gradients to flow through deep networks, and ensures that each sub-layer only needs to learn the "residual" (the improvement), not the entire transformation.

## Layer Normalization: The Thermostat

After the residual connection, the output is passed through Layer Normalization (LayerNorm). We explored LayerNorm in Chapter 7. It normalizes the activations of a single example across all its features, making the training stable and allowing higher learning rates.

### In the Transformer, LayerNorm is applied after each residual connection:

### Output = LayerNorm(x + Sublayer(x))

This is called "Post-LN" (LayerNorm after the residual). Some modern Transformers use "Pre-LN" (LayerNorm before the sub-layer), which is more stable for very deep networks. But the original Transformer uses Post-LN.

Analogy: The Thermostat. Imagine a house with a thermostat. No matter how cold or hot it gets outside, the thermostat constantly adjusts the HVAC system to keep the internal temperature perfectly stable. LayerNorm is the thermostat for the Transformer. No matter how wild the activations get after a sub-layer, LayerNorm forces them back into a stable, predictable range.

📝 TL;DR: LayerNorm is applied after each residual connection. It normalizes the activations across all features of a single token, keeping the training stable. It's the thermostat that prevents the network's internal temperature from getting too hot or too cold.

## Scaled Dot-Product Attention: Q, K, V

This is the heart of the Transformer. The core mechanism that makes everything work. Scaled Dot-Product Attention.

### Every token's embedding is projected into three different vectors:

- Query (Q): "What am I looking for?"

- Key (K): "Here's what I contain."

- Value (V): "Here's my actual content."

These projections are learned during training. Each token has three different "faces": one for asking questions (Q), one for answering questions (K), and one for providing content (V).

### The attention computation has four steps:

Step 1: Compute Compatibility Scores. For each pair of tokens, compute the dot product of the Query of one token and the Key of the other. This measures how "compatible" they are.

- score(i, j) = Q_i · K_j

Step 2: Scale. Divide the scores by the square root of the Key dimension (√d_k). This prevents the dot products from growing too large.

- scaled_score(i, j) = (Q_i · K_j) / √d_k

Step 3: Softmax. Apply softmax to the scaled scores to get attention weights that sum to 1.

- α_ij = softmax(scaled_scores)

Step 4: Weighted Sum. Compute a weighted sum of the Value vectors, using the attention weights.

- output_i = Σ_j α_ij × V_j

### The formula, written compactly:

### Attention(Q, K, V) = softmax(QK^T / √d_k) × V

Analogy 1: The Library Search.

- Query is your search term: "books about cats."

- Key is the label on each book's spine: "cats," "dogs," "history," "science."

- Value is the actual content of the book.

- The dot product measures how well your search term matches each label. "Books about cats" matches "cats" very well (high score) and "dogs" somewhat (medium score) and "history" poorly (low score).

- Softmax converts the scores into probabilities: 70% cats, 20% dogs, 5% history, 5% science.

- The weighted sum gives you a blend of the books' content, weighted by relevance: mostly the cat book, some of the dog book, a little of the others.

Analogy 2: The Cocktail Party.

- You are at a cocktail party with 100 people. You want to find people who share your interests.

- Query is your interest: "I love jazz music."

- Key is each person's name tag: "jazz fan," "rock fan," "classical fan," "jazz musician."

- Value is each person's conversation.

- You compute a compatibility score with each person (dot product of your Query and their Key). The jazz musician gets a high score. The rock fan gets a low score.

- You apply softmax to get attention weights: 60% jazz musician, 30% jazz fan, 5% classical fan, 5% rock fan.

- You listen to a weighted blend of conversations: mostly the jazz musician, some the jazz fan, a little of the others.

📝 TL;DR: Scaled Dot-Product Attention projects each token into Query, Key, and Value vectors. It computes compatibility scores (dot product of Q and K), scales them (divide by √d_k), applies softmax to get attention weights, and computes a weighted sum of Values. The result is a new representation for each token that incorporates information from all other tokens.

## FULL NUMERICAL WALKTHROUGH: Attention for "The cat sat"

Let's compute attention for a 3-word sentence with actual numbers. This is the most important walkthrough in the book. Grab a pencil.

### The Setup:

- Sentence: "The cat sat" (3 tokens).

- Embedding dimension: d_model = 4.

- Key/Query/Value dimension: d_k = d_v = 4.

- Token embeddings (after positional encoding):

- "The" = [1.0, 0.5, 0.3, 0.8]

- "cat" = [0.2, 0.9, 0.1, 0.4]

- "sat" = [0.7, 0.3, 0.6, 0.2]

- Weight matrices (simplified, 4×4):

- W_Q = [[0.5, 0.1, 0.2, 0.3], [0.2, 0.4, 0.1, 0.5], [0.3, 0.2, 0.5, 0.1], [0.1, 0.3, 0.2, 0.4]]

- W_K = [[0.4, 0.2, 0.3, 0.1], [0.1, 0.5, 0.2, 0.3], [0.3, 0.1, 0.4, 0.2], [0.2, 0.3, 0.1, 0.5]]

- W_V = [[0.3, 0.4, 0.1, 0.2], [0.2, 0.1, 0.5, 0.3], [0.4, 0.3, 0.2, 0.1], [0.1, 0.2, 0.3, 0.4]]

Step 1: Compute Q, K, V for each token.

### For "The" (embedding = [1.0, 0.5, 0.3, 0.8]):

- Q_The = embedding × W_Q

- Q_The[0] = 1.0×0.5 + 0.5×0.2 + 0.3×0.3 + 0.8×0.1 = 0.5 + 0.1 + 0.09 + 0.08 = 0.77

- Q_The[1] = 1.0×0.1 + 0.5×0.4 + 0.3×0.2 + 0.8×0.3 = 0.1 + 0.2 + 0.06 + 0.24 = 0.60

- Q_The[2] = 1.0×0.2 + 0.5×0.1 + 0.3×0.5 + 0.8×0.2 = 0.2 + 0.05 + 0.15 + 0.16 = 0.56

- Q_The[3] = 1.0×0.3 + 0.5×0.5 + 0.3×0.1 + 0.8×0.4 = 0.3 + 0.25 + 0.03 + 0.32 = 0.90

- Q_The = [0.77, 0.60, 0.56, 0.90]

- K_The = embedding × W_K

- K_The[0] = 1.0×0.4 + 0.5×0.1 + 0.3×0.3 + 0.8×0.2 = 0.4 + 0.05 + 0.09 + 0.16 = 0.70

- K_The[1] = 1.0×0.2 + 0.5×0.5 + 0.3×0.1 + 0.8×0.3 = 0.2 + 0.25 + 0.03 + 0.24 = 0.72

- K_The[2] = 1.0×0.3 + 0.5×0.2 + 0.3×0.4 + 0.8×0.1 = 0.3 + 0.1 + 0.12 + 0.08 = 0.60

- K_The[3] = 1.0×0.1 + 0.5×0.3 + 0.3×0.2 + 0.8×0.5 = 0.1 + 0.15 + 0.06 + 0.40 = 0.71

- K_The = [0.70, 0.72, 0.60, 0.71]

- V_The = embedding × W_V

- V_The[0] = 1.0×0.3 + 0.5×0.2 + 0.3×0.4 + 0.8×0.1 = 0.3 + 0.1 + 0.12 + 0.08 = 0.60

- V_The[1] = 1.0×0.4 + 0.5×0.1 + 0.3×0.3 + 0.8×0.2 = 0.4 + 0.05 + 0.09 + 0.16 = 0.70

- V_The[2] = 1.0×0.1 + 0.5×0.5 + 0.3×0.2 + 0.8×0.3 = 0.1 + 0.25 + 0.06 + 0.24 = 0.65

- V_The[3] = 1.0×0.2 + 0.5×0.3 + 0.3×0.1 + 0.8×0.4 = 0.2 + 0.15 + 0.03 + 0.32 = 0.70

- V_The = [0.60, 0.70, 0.65, 0.70]

### For "cat" (embedding = [0.2, 0.9, 0.1, 0.4]):

- Q_cat = [0.2×0.5+0.9×0.2+0.1×0.3+0.4×0.1, ...] = [0.10+0.18+0.03+0.04, ...] = [0.35, 0.63, 0.32, 0.50]

- K_cat = [0.29, 0.60, 0.27, 0.52]

- V_cat = [0.32, 0.30, 0.49, 0.47]

### For "sat" (embedding = [0.7, 0.3, 0.6, 0.2]):

- Q_sat = [0.59, 0.42, 0.61, 0.50]

- K_sat = [0.53, 0.47, 0.53, 0.36]

- V_sat = [0.53, 0.47, 0.41, 0.37]

Step 2: Compute Attention Scores for "The". We want to compute the output for "The." We use Q_The and all K vectors.

- score(The, The) = Q_The · K_The = 0.77×0.70 + 0.60×0.72 + 0.56×0.60 + 0.90×0.71 = 0.539 + 0.432 + 0.336 + 0.639 = 1.946

- score(The, cat) = Q_The · K_cat = 0.77×0.29 + 0.60×0.60 + 0.56×0.27 + 0.90×0.52 = 0.223 + 0.360 + 0.151 + 0.468 = 1.202

- score(The, sat) = Q_The · K_sat = 0.77×0.53 + 0.60×0.47 + 0.56×0.53 + 0.90×0.36 = 0.408 + 0.282 + 0.297 + 0.324 = 1.311

Step 3: Scale by √d_k. d_k = 4, so √d_k = 2.

- scaled(The, The) = 1.946 / 2 = 0.973

- scaled(The, cat) = 1.202 / 2 = 0.601

- scaled(The, sat) = 1.311 / 2 = 0.656

Step 4: Softmax.

- exp(0.973) = 2.646

- exp(0.601) = 1.824

- exp(0.656) = 1.927

- Sum = 2.646 + 1.824 + 1.927 = 6.397

- α(The, The) = 2.646 / 6.397 = 0.414

- α(The, cat) = 1.824 / 6.397 = 0.285

- α(The, sat) = 1.927 / 6.397 = 0.301

Step 5: Weighted Sum of Values.

- output_The = 0.414 × V_The + 0.285 × V_cat + 0.301 × V_sat

- [0] = 0.414×0.60 + 0.285×0.32 + 0.301×0.53 = 0.248 + 0.091 + 0.160 = 0.499

- [1] = 0.414×0.70 + 0.285×0.30 + 0.301×0.47 = 0.290 + 0.086 + 0.141 = 0.517

- [2] = 0.414×0.65 + 0.285×0.49 + 0.301×0.41 = 0.269 + 0.140 + 0.123 = 0.532

- [3] = 0.414×0.70 + 0.285×0.47 + 0.301×0.37 = 0.290 + 0.134 + 0.111 = 0.535

- output_The = [0.499, 0.517, 0.532, 0.535]

The Result: The token "The" started with embedding [1.0, 0.5, 0.3, 0.8]. After self-attention, its representation is [0.499, 0.517, 0.532, 0.535]. This new representation incorporates information from "cat" (28.5%) and "sat" (30.1%), as well as from itself (41.4%). The token "The" now "knows" that it's part of a sentence about a cat sitting.

See? It's just matrix multiplication, dot products, division, softmax, and a weighted sum. The math is simple. The IDEA that every token can talk to every other token in a single step is what's brilliant.

## Why Divide by √d_k?

You might have noticed Step 3 in the walkthrough: we divided the attention scores by √d_k (the square root of the Key dimension). Why?

The dot product of two vectors of dimension d_k has a variance that grows with d_k. If the elements of Q and K are independent random variables with mean 0 and variance 1, then the dot product Q · K has variance d_k.

When d_k is large (e.g., 64 or 128), the dot products can be very large. Large dot products push the softmax function into regions where it has extremely small gradients. The softmax "saturates": one weight becomes close to 1, and all others become close to 0. The network can't learn because the gradients are vanishing.

Dividing by √d_k normalizes the variance back to 1, keeping the softmax in a region where it has healthy gradients.

Analogy: The Volume Knob. Imagine you are at a concert. The band is playing very loudly (large dot products). You can't hear the differences between the instruments. Everything is just noise. You turn down the volume knob (divide by √d_k). Now you can hear each instrument clearly. The softmax can distinguish between the scores and assign meaningful weights.

📝 TL;DR: Dividing by √d_k prevents the dot products from growing too large, which would cause the softmax to saturate and the gradients to vanish. It's a volume knob that keeps the attention scores in a healthy range.

## Multi-Head Attention: 8 Experts in a Room

Single-head attention computes one set of attention weights. But language is complex. The word "bank" might need to attend to "river" for its spatial meaning, to "money" for its financial meaning, and to "the" for its grammatical role. A single attention head can only capture one type of relationship.

The Transformer solves this with Multi-Head Attention. Instead of computing attention once, it computes it h = 8 times in parallel, each with different learned projections.

Each head has its own W_Q, W_K, W_V matrices. Each head produces its own output. The 8 outputs are concatenated and projected back to the model dimension.

### MultiHead(Q, K, V) = Concat(head_1, ..., head_8) × W_O

### Where head_i = Attention(Q × W_Q_i, K × W_K_i, V × W_V_i)

### In the original Transformer:

- d_model = 512 (model dimension)

- h = 8 (number of heads)

- d_k = d_v = d_model / h = 512 / 8 = 64 (dimension per head)

Each head operates in a 64-dimensional subspace. Together, the 8 heads cover the full 512-dimensional space.

Analogy 1: The Panel of Experts. Imagine you are trying to understand a complex legal document. You assemble a panel of 8 experts:

- Expert 1 focuses on grammar and syntax.

- Expert 2 focuses on semantic meaning.

- Expert 3 focuses on legal precedents.

- Expert 4 focuses on financial implications.

- Expert 5 focuses on temporal relationships.

- Expert 6 focuses on causal relationships.

- Expert 7 focuses on negation and exceptions.

- Expert 8 focuses on context and tone.

Each expert reads the document and produces their own analysis. The final understanding is a combination of all 8 perspectives. Multi-head attention works the same way. Each head learns to attend to a different type of relationship.

Analogy 2: The Prism. Imagine a beam of white light (the input) passing through a prism (multi-head attention). The prism splits the light into 8 colors (8 heads), each revealing a different aspect of the original beam. The colors are then recombined (concatenation + projection) into a richer, more nuanced beam.

📝 TL;DR: Multi-head attention computes attention 8 times in parallel, each with different learned projections. Each head learns to attend to a different type of relationship (syntactic, semantic, positional, etc.). The outputs are concatenated and projected. This gives the model a richer, more nuanced understanding of the input.

## FULL NUMERICAL WALKTHROUGH: 2-Head Attention

Let's walk through a simplified 2-head attention with actual numbers.

### The Setup:

- Sentence: "The cat" (2 tokens).

- d_model = 4.

- h = 2 heads.

- d_k = d_v = d_model / h = 2 (dimension per head).

- Token embeddings:

- "The" = [1.0, 0.5, 0.3, 0.8]

- "cat" = [0.2, 0.9, 0.1, 0.4]

Step 1: Split the embeddings into 2 heads. Each head gets 2 dimensions.

- Head 1: "The" = [1.0, 0.5], "cat" = [0.2, 0.9]

- Head 2: "The" = [0.3, 0.8], "cat" = [0.1, 0.4]

Step 2: Compute attention for Head 1. Using simplified Q, K, V projections (identity for simplicity):

- Q_The_1 = [1.0, 0.5], K_The_1 = [1.0, 0.5], V_The_1 = [1.0, 0.5]

- Q_cat_1 = [0.2, 0.9], K_cat_1 = [0.2, 0.9], V_cat_1 = [0.2, 0.9]

### Scores for "The" in Head 1:

- score(The, The) = [1.0, 0.5] · [1.0, 0.5] = 1.0 + 0.25 = 1.25

- score(The, cat) = [1.0, 0.5] · [0.2, 0.9] = 0.2 + 0.45 = 0.65

### Scale by √d_k = √2 ≈ 1.414:

- scaled(The, The) = 1.25 / 1.414 = 0.884

- scaled(The, cat) = 0.65 / 1.414 = 0.460

### Softmax:

- exp(0.884) = 2.421, exp(0.460) = 1.584

- Sum = 4.005

- α(The, The) = 2.421 / 4.005 = 0.604

- α(The, cat) = 1.584 / 4.005 = 0.396

### Output for "The" in Head 1:

- output_The_1 = 0.604 × [1.0, 0.5] + 0.396 × [0.2, 0.9]

- = [0.604, 0.302] + [0.079, 0.356] = [0.683, 0.658]

Step 3: Compute attention for Head 2.

- Q_The_2 = [0.3, 0.8], K_The_2 = [0.3, 0.8], V_The_2 = [0.3, 0.8]

- Q_cat_2 = [0.1, 0.4], K_cat_2 = [0.1, 0.4], V_cat_2 = [0.1, 0.4]

### Scores for "The" in Head 2:

- score(The, The) = [0.3, 0.8] · [0.3, 0.8] = 0.09 + 0.64 = 0.73

- score(The, cat) = [0.3, 0.8] · [0.1, 0.4] = 0.03 + 0.32 = 0.35

### Scale by √2:

- scaled(The, The) = 0.73 / 1.414 = 0.516

- scaled(The, cat) = 0.35 / 1.414 = 0.248

### Softmax:

- exp(0.516) = 1.675, exp(0.248) = 1.282

- Sum = 2.957

- α(The, The) = 1.675 / 2.957 = 0.566

- α(The, cat) = 1.282 / 2.957 = 0.434

### Output for "The" in Head 2:

- output_The_2 = 0.566 × [0.3, 0.8] + 0.434 × [0.1, 0.4]

- = [0.170, 0.453] + [0.043, 0.174] = [0.213, 0.627]

Step 4: Concatenate the heads.

- output_The = [output_The_1, output_The_2] = [0.683, 0.658, 0.213, 0.627]

Step 5: Project back to d_model. Multiply by the output projection matrix W_O (4×4). For simplicity, let's say W_O is the identity matrix:

- final_output_The = [0.683, 0.658, 0.213, 0.627]

The Result: Head 1 attended 60.4% to "The" and 39.6% to "cat." Head 2 attended 56.6% to "The" and 43.4% to "cat." The two heads learned slightly different attention patterns. The final output combines both perspectives.

In a real Transformer with 8 heads and learned projections, each head would learn to attend to a different type of relationship. One head might focus on syntax, another on semantics, another on position.

See? It's just splitting, computing attention independently, and concatenating. The math is simple. The IDEA of multiple parallel attention computations is what's brilliant.

## Three Types of Attention in the Transformer

### The Transformer uses attention in three different ways:

### Encoder Self-Attention:

- Q, K, V all come from the encoder's input.

- Every token attends to every other token in the source sentence.

- No mask. All positions are visible.

- Purpose: Build a rich, contextualized representation of the source sentence.

### Decoder Masked Self-Attention:

- Q, K, V all come from the decoder's input (the target sentence so far).

- Every token attends to every other token in the target sentence, but with a mask that prevents looking at future positions.

- Purpose: Build a representation of the target sentence so far, without cheating.

### Decoder Cross-Attention:

- Q comes from the decoder. K and V come from the encoder's output.

- Every decoder token attends to every encoder token.

- No mask. All source positions are visible.

- Purpose: Allow the decoder to access the source sentence while generating the target sentence.

Analogy: The Three Conversations.

- Encoder self-attention is like a group of English speakers discussing the source text among themselves. "What does this sentence mean? How do the words relate?"

- Decoder masked self-attention is like a group of French speakers discussing the translation they've written so far. "Does this French sentence make sense? Is the grammar correct?" They can only discuss what they've already written, not what's coming next.

- Decoder cross-attention is like the French speakers consulting the English speakers. "What's the right French word for this English word? What's the context?"

📝 TL;DR: The Transformer uses three types of attention: encoder self-attention (source talks to source), decoder masked self-attention (target talks to past target), and decoder cross-attention (target talks to source). Each serves a different purpose in the translation process.

## Positional Encoding: Giving Words a Sense of Order

The Transformer has no recurrence. It processes all tokens simultaneously. This means it has no inherent sense of word order. Without positional information, the sentence "The cat sat" would be indistinguishable from "sat cat The."

To fix this, the Transformer adds positional encodings to the token embeddings. Each position in the sequence gets a unique vector that encodes its position.

### The original paper uses sine and cosine functions of different frequencies:

- PE(pos, 2i) = sin(pos / 10000^(2i/d_model))

- PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))

Where pos is the position in the sequence, and i is the dimension index.

### Why sine and cosine?

- They are bounded (between -1 and 1), so they don't blow up.

- They can represent relative positions: PE(pos+k) can be expressed as a linear function of PE(pos). This allows the model to learn relative positional relationships.

- They generalize to sequence lengths longer than those seen during training.

Analogy 1: The Seat Numbers. Imagine a theater with 1,000 seats. Without seat numbers, the audience sees a crowd of people but doesn't know who is sitting where. With seat numbers, everyone knows that "cat" is in seat 3 and "sat" is in seat 5. Positional encodings are the seat numbers for tokens.

Analogy 2: The Clock. Imagine a clock with multiple hands: a second hand, a minute hand, an hour hand. Each hand moves at a different frequency. Together, they uniquely identify any moment in time. Positional encodings work the same way: each dimension oscillates at a different frequency, and together they uniquely identify any position in the sequence.

📝 TL;DR: Positional encodings are added to token embeddings to encode position information. They use sine and cosine functions of different frequencies, which are bounded, can represent relative positions, and generalize to unseen sequence lengths. Without them, the Transformer would treat "The cat sat" and "sat cat The" as identical.

## FULL NUMERICAL WALKTHROUGH: Positional Encoding Values

Let's compute the positional encoding for positions 0, 1, and 2 with d_model = 4.

### The Setup:

- d_model = 4 (so we have dimensions 0, 1, 2, 3).

- Dimensions 0 and 2 use sine. Dimensions 1 and 3 use cosine.

- Formula: PE(pos, 2i) = sin(pos / 10000^(2i/d_model))

- Formula: PE(pos, 2i+1) = cos(pos / 10000^(2i/d_model))

### Position 0:

- PE(0, 0) = sin(0 / 10000^(0/4)) = sin(0 / 1) = sin(0) = 0.000

- PE(0, 1) = cos(0 / 10000^(0/4)) = cos(0 / 1) = cos(0) = 1.000

- PE(0, 2) = sin(0 / 10000^(2/4)) = sin(0 / 100) = sin(0) = 0.000

- PE(0, 3) = cos(0 / 10000^(2/4)) = cos(0 / 100) = cos(0) = 1.000

- PE(0) = [0.000, 1.000, 0.000, 1.000]

### Position 1:

- PE(1, 0) = sin(1 / 10000^(0/4)) = sin(1 / 1) = sin(1) ≈ 0.841

- PE(1, 1) = cos(1 / 10000^(0/4)) = cos(1 / 1) = cos(1) ≈ 0.540

- PE(1, 2) = sin(1 / 10000^(2/4)) = sin(1 / 100) = sin(0.01) ≈ 0.010

- PE(1, 3) = cos(1 / 10000^(2/4)) = cos(1 / 100) = cos(0.01) ≈ 1.000

- PE(1) = [0.841, 0.540, 0.010, 1.000]

### Position 2:

- PE(2, 0) = sin(2 / 1) = sin(2) ≈ 0.909

- PE(2, 1) = cos(2 / 1) = cos(2) ≈ -0.416

- PE(2, 2) = sin(2 / 100) = sin(0.02) ≈ 0.020

- PE(2, 3) = cos(2 / 100) = cos(0.02) ≈ 1.000

- PE(2) = [0.909, -0.416, 0.020, 1.000]

### The Result: Each position has a unique encoding. Notice that:

- Dimensions 0 and 1 oscillate quickly (high frequency). They change significantly between positions 0, 1, and 2.

- Dimensions 2 and 3 oscillate slowly (low frequency). They barely change between positions 0, 1, and 2.

This multi-frequency encoding allows the model to capture both fine-grained positional differences (nearby words) and coarse-grained positional differences (distant words).

The final input to the Transformer is: token_embedding + positional_encoding.

For "The" at position 0: [1.0, 0.5, 0.3, 0.8] + [0.000, 1.000, 0.000, 1.000] = [1.000, 1.500, 0.300, 1.800]

See? It's just sine and cosine. The math is simple. The IDEA of encoding position as multi-frequency oscillations is what's brilliant.

## The Feed-Forward Network: The "Think" Step

After self-attention, each token's representation is passed through a Feed-Forward Network (FFN). This is a simple two-layer neural network applied independently to each token:

### FFN(x) = max(0, x × W_1 + b_1) × W_2 + b_2

### In the original Transformer:

- Input dimension: d_model = 512

- Hidden dimension: d_ff = 2048 (4× the model dimension)

- Activation: ReLU (max(0, x))

The FFN expands the 512-dimensional representation to 2048 dimensions, applies ReLU, and then projects it back to 512 dimensions.

Why is this necessary? Self-attention is a linear operation (weighted sum). It can mix information between tokens, but it can't perform non-linear transformations. The FFN adds non-linearity, allowing the model to learn complex, non-linear relationships.

Analogy 1: The Think Step. Self-attention is like a group discussion. Everyone shares information. But after the discussion, each person needs to go to their office and think about what they heard. The FFN is the "think" step. Each token takes the information gathered from self-attention and processes it independently, extracting higher-level features.

Analogy 2: The Kitchen. Self-attention is like gathering ingredients from different parts of the kitchen. The FFN is like cooking: you take the gathered ingredients, apply heat (ReLU), and transform them into something new. The output is a dish that is more than the sum of its ingredients.

📝 TL;DR: The FFN is a two-layer neural network (512 → 2048 → 512) applied independently to each token. It adds non-linearity to the model, allowing it to learn complex relationships. Self-attention gathers information; the FFN processes it.

## Embeddings and Softmax

### The Transformer has two mapping layers:

Input Embedding: The input tokens (e.g., words or subwords) are mapped to dense vectors of dimension d_model = 512. This is a learned lookup table. Each token in the vocabulary has a 512-dimensional embedding vector.

The embeddings are multiplied by √d_model before adding the positional encoding. This scaling ensures that the embedding magnitudes are comparable to the positional encoding magnitudes.

Output Softmax: The decoder's output is a 512-dimensional vector for each position. This is projected to the vocabulary size (e.g., 37,000 for BPE) using a linear layer, and then softmax is applied to get a probability distribution over the vocabulary.

The token with the highest probability is selected as the output (during inference). During training, the cross-entropy loss is computed between the predicted distribution and the true target token.

Analogy: The Translator's Dictionary.

- The input embedding is like looking up a word in a dictionary. You find the word "cat" and get its definition (a 512-dimensional vector that encodes its meaning).

- The output softmax is like choosing the right word from a list of 37,000 candidates. The model assigns a probability to each candidate, and the one with the highest probability wins.

📝 TL;DR: The input embedding maps tokens to 512-dimensional vectors (scaled by √d_model). The output softmax maps the decoder's 512-dimensional output to a probability distribution over the vocabulary. The highest-probability token is selected as the output.

## Why Self-Attention Beats RNNs and CNNs

The Transformer paper includes a comparison table that shows why self-attention is superior to recurrence and convolution for sequence modeling:

Where n is the sequence length, d is the representation dimension, and k is the kernel size.

### Key insights:

- Self-Attention has O(1) maximum path length. Any two tokens can communicate in a single step. In an RNN, tokens 1 and 50 are 49 steps apart. In a CNN with kernel size 3, they are log_3(50) ≈ 4 steps apart. In self-attention, they are 1 step apart.

- Self-Attention has O(1) sequential operations. All attention computations happen in parallel. An RNN has O(n) sequential operations (one per token). This is why Transformers train so much faster on GPUs.

- Self-Attention has O(n²) complexity per layer. This is the downside. For very long sequences (n > 10,000), the n² term becomes prohibitive. This is the problem that FlashAttention and sparse attention address (Chapter 14).

Analogy: The Communication Network.

- RNN is like a telephone game. Messages are passed one person at a time. The path from person 1 to person 50 is 49 hops.

- CNN is like a hierarchical organization. Person 1 talks to their manager, who talks to their director, who talks to the CEO. The path is log(n) hops.

- Self-Attention is like a roundtable. Every person can talk to every other person directly. The path is 1 hop.

📝 TL;DR: Self-attention has O(1) maximum path length (any two tokens can communicate in one step) and O(1) sequential operations (fully parallelizable). This makes it faster and better at capturing long-range dependencies than RNNs and CNNs. The trade-off is O(n²) complexity per layer, which becomes expensive for very long sequences.

## Training: Data, BPE, Batching

### The Transformer was trained on two translation datasets:

- WMT 2014 English-German: 4.5 million sentence pairs.

- WMT 2014 English-French: 36 million sentence pairs.

Tokenization: Byte Pair Encoding (BPE). The Transformer doesn't operate on whole words. It uses Byte Pair Encoding (BPE), a subword tokenization method. BPE starts with individual characters and iteratively merges the most frequent pairs. For example:

- "lowest" → "low" + "est"

- "unhappiness" → "un" + "happiness"

This gives a vocabulary of about 37,000 tokens for English-German and 32,000 for English-French. BPE handles rare words and morphological variations gracefully.

Batching: Training examples are batched together. Each batch contains approximately 25,000 source tokens and 25,000 target tokens. Sequences of similar length are grouped together to minimize padding.

Analogy: The Subword Lego. BPE is like breaking words into Lego bricks. "Unhappiness" is not a single, solid piece. It's built from "un," "happi," and "ness." If the model has seen "un" and "ness" before, it can understand "unhappiness" even if it has never seen the whole word.

📝 TL;DR: The Transformer was trained on 4.5M En-De and 36M En-Fr sentence pairs. It uses BPE tokenization (37K vocabulary) to handle rare words and morphology. Batches contain ~25K tokens, grouped by length to minimize padding.

## Training: The Adam Optimizer and Warmup Schedule

The Transformer uses the Adam optimizer (which we explored in Chapter 7) with a custom learning rate schedule:

### lr = d_model^(-0.5) × min(step^(-0.5), step × warmup_steps^(-1.5))

Where warmup_steps = 4000.

### This schedule has two phases:

- Warmup (steps 1-4000): The learning rate increases linearly from 0 to its maximum. This prevents the model from diverging in the early stages of training, when the weights are random and the gradients are noisy.

- Decay (steps 4001+): The learning rate decreases proportionally to the inverse square root of the step number. This allows the model to converge to a good solution.

Analogy: The Car Acceleration.

- Warmup is like gently pressing the gas pedal when starting a car. You don't floor it from 0 to 100 mph instantly. You accelerate gradually to avoid losing control.

- Decay is like easing off the gas pedal as you approach your destination. You slow down to park smoothly, instead of slamming into the curb.

📝 TL;DR: The Transformer uses Adam with a warmup schedule: the learning rate increases linearly for the first 4,000 steps, then decreases with the inverse square root of the step number. This prevents early divergence and enables smooth convergence.

## Training: Dropout and Label Smoothing

Dropout (rate = 0.1): Dropout is applied to the output of each sub-layer (before the residual connection) and to the embeddings. During training, 10% of the activations are randomly set to zero. This prevents overfitting.

Label Smoothing (ε = 0.1): Instead of training with hard labels (e.g., "the correct word is 'cat' with probability 1.0"), label smoothing uses soft labels:

- Correct word: probability = 1 - ε = 0.9

- All other words: probability = ε / (V - 1) ≈ 0.000003 (spread uniformly)

This prevents the model from becoming overconfident. It encourages the model to assign some probability to alternative translations, which improves generalization.

Analogy: The Strict vs. Lenient Teacher.

- Hard labels are like a strict teacher who only accepts the exact right answer. "The answer is 42. Anything else is wrong."

- Label smoothing is like a lenient teacher who says, "The answer is probably 42, but 41 and 43 are also reasonable. Let's give them some credit." This prevents the student from memorizing exact answers and encourages them to understand the underlying concept.

📝 TL;DR: The Transformer uses dropout (10%) to prevent overfitting and label smoothing (ε=0.1) to prevent overconfidence. Label smoothing assigns 90% probability to the correct word and spreads 10% across all other words.

## Results: BLEU Scores and What They Mean

### The Transformer achieved state-of-the-art results on both translation tasks:

What is BLEU? BLEU (Bilingual Evaluation Understudy) is a metric that measures how similar the machine translation is to human reference translations. It ranges from 0 to 100. Higher is better. A BLEU score of 28.4 means the translation is quite good, though not perfect (human translators typically score 50-60+ against each other).

### Key takeaways:

- The Transformer (big) outperformed all previous models on both tasks.

- The Transformer (base) achieved competitive results with a fraction of the training cost.

- Training time was dramatically reduced: 12 hours for the base model vs. weeks for comparable RNN models.

This means the model went from being a theoretical curiosity to the new state-of-the-art, while training 10-100x faster than RNN-based models. In practical terms, it made high-quality neural machine translation accessible to researchers without massive compute budgets.

📝 TL;DR: The Transformer achieved 28.4 BLEU on En-De and 41.8 BLEU on En-Fr, outperforming all previous models. The base model trained in 12 hours on 8 GPUs, compared to weeks for RNN-based models. The combination of better quality and faster training was unprecedented.

## Ablation Studies: What Happens When You Remove Things

The paper includes extensive ablation studies, where individual components are modified or removed to measure their impact. Here are the key findings:

### Key insights:

- Multi-head attention matters. Reducing from 8 heads to 1 head drops BLEU by 1.5 points. Multiple heads capture different types of relationships.

- Key dimension matters. Reducing d_k from 64 to 16 drops BLEU by 1.3 points. The attention computation needs enough capacity.

- Dropout and label smoothing matter. Removing either one drops BLEU by 0.5-0.7 points. Regularization is important.

- Positional encoding type doesn't matter much. Learned and sinusoidal positional encodings perform similarly.

Analogy: The Car Tuning. Ablation studies are like tuning a car. You change one component at a time (swap the tires, change the oil, adjust the suspension) and measure the effect on performance. This tells you which components matter and which don't.

📝 TL;DR: Ablation studies show that multi-head attention (8 heads), sufficient key dimension (d_k=64), dropout, and label smoothing are all important. Positional encoding type (learned vs. sinusoidal) doesn't matter much.

## English Constituency Parsing: Proving Generality

To prove that the Transformer is not just a translation model, the authors applied it to English constituency parsing: the task of breaking a sentence into a hierarchical tree structure.

### For example, the sentence "The cat sat on the mat" would be parsed as:

### (S (NP (DT The) (NN cat)) (VP (VBD sat) (PP (IN on) (NP (DT the) (NN mat)))))

The Transformer achieved a state-of-the-art F1 score of 92.7 on the WSJ Penn Treebank, outperforming specialized parsing models. This demonstrated that the Transformer is a general-purpose sequence model, not just a translation architecture.

Why does this matter? It showed that the Transformer's self-attention mechanism is powerful enough to learn hierarchical structure, even though the architecture has no explicit notion of hierarchy. The attention heads learn to capture syntactic relationships (subject-verb, noun-adjective) without being told what they are.

📝 TL;DR: The Transformer achieved state-of-the-art results on English constituency parsing (F1 = 92.7), proving that it's a general-purpose sequence model, not just a translation architecture. Self-attention can learn hierarchical structure without explicit supervision.

## The Legacy: How This Paper Led to Everything

The Transformer paper is the most cited paper in AI history, with over 130,000 citations. But citations don't capture its true impact. The Transformer is the architectural foundation of virtually every modern AI system.

### Here is the family tree:

### 2017: Transformer (Vaswani et al.)

- Encoder-decoder architecture for translation.

### 2018: GPT-1 (Radford et al.)

- Transformer decoder only. Trained on text generation (predict the next token).

- Proved that a Transformer decoder can learn language from unlabeled text.

### 2018: BERT (Devlin et al.)

- Transformer encoder only. Trained on masked language modeling (predict the masked token).

- Proved that a Transformer encoder can learn bidirectional context.

### 2019: GPT-2 (Radford et al.)

- Larger Transformer decoder. 1.5B parameters. Showed emergent zero-shot abilities.

### 2020: GPT-3 (Brown et al.)

- 175B parameter Transformer decoder. Few-shot learning. In-context learning.

### 2020: ViT (Dosovitskiy et al.)

- Transformer applied to images. Cut images into patches, treat them as tokens.

### 2021: DALL-E (Ramesh et al.)

- Transformer for text-to-image generation.

### 2022: ChatGPT (OpenAI)

- GPT-3.5 with RLHF. Transformer decoder + human feedback.

### 2023: GPT-4 (OpenAI)

- Multimodal Transformer. Text + images.

### 2023: LLaMA (Meta)

- Open-source Transformer decoder. Democratized LLMs.

### 2024-2026: GPT-5, Gemini 2.5, Claude 4, Qwen 3.8, DeepSeek-V3, LLaMA 4

- All Transformers. All descendants of Vaswani et al. (2017).

Every chatbot you've talked to. Every image generator you've used. Every code assistant. Every translation service. Every AI system. They are all Transformers. They are all descendants of this single paper.

Eight people. One paper. A revolution.

📝 TL;DR: The Transformer is the architectural foundation of modern AI. GPT is a Transformer decoder. BERT is a Transformer encoder. ViT is a Transformer for images. DALL-E is a Transformer for generation. ChatGPT is a Transformer with RLHF. Every modern AI system is a descendant of Vaswani et al. (2017).

## Explain It to a 10-Year-Old

Imagine you are in a classroom with 30 students. The teacher asks a question, and everyone needs to work together to find the answer.

In the old way (RNN), the teacher whispers the question to student 1, who whispers it to student 2, who whispers it to student 3, and so on. By the time it reaches student 30, the question is garbled. And it takes forever, because each student has to wait for the previous one.

In the new way (Transformer), the teacher writes the question on the board. All 30 students can see it at the same time. Each student looks at every other student's answer and decides which ones are most helpful. They all work together, simultaneously, in one step.

The Transformer is the new way. Every word in a sentence can talk to every other word at the same time. No whispering. No waiting. No garbled messages. Everyone hears everyone. And because they all work at the same time, it's incredibly fast.

That's why the paper is called "Attention Is All You Need." You don't need the telephone game. You just need everyone to pay attention to everyone else.

## 💡 WHY SHOULD YOU CARE?

The Transformer is the most important invention in the history of artificial intelligence. It is the architecture behind every AI system you have ever used. ChatGPT is a Transformer. Google Translate is a Transformer. DALL-E is a Transformer. Siri is a Transformer. The AI that writes your emails, generates your images, translates your documents, and answers your questions is a Transformer.

Understanding the Transformer is not optional. It is the key to understanding modern AI. And now, after walking through every component, every equation, and every numerical example, you understand it.

You are no longer a spectator. You are literate.

## 🔗 WHAT IT LED TO

Transformer (2017) → GPT-1 (2018) → BERT (2018) → GPT-2 (2019) → GPT-3 (2020) → ViT (2020) → DALL-E (2021) → ChatGPT (2022) → GPT-4 (2023) → LLaMA (2023) → Gemini (2023) → Claude (2023) → Qwen (2023) → DeepSeek (2024) → GPT-5 (2025) → Every modern AI system.

## ⚠️ LIMITATIONS AND CRITICISMS

- O(n²) Complexity: Self-attention requires every token to attend to every other token. For a sequence of length n, this is n² operations. For n=100,000 (a long document), this is 10 billion operations. This is the bottleneck that FlashAttention and sparse attention address (Chapter 14).

- Memory Intensive: The attention matrix is n × n. For n=10,000, this is a 100-million-element matrix. Storing this in GPU memory is expensive.

- No Built-in Hierarchy: The Transformer treats all tokens equally. It has no explicit notion of hierarchical structure (e.g., words form phrases, phrases form sentences). It must learn hierarchy implicitly through attention patterns.

- Positional Encoding Limitations: The original sinusoidal positional encoding may not generalize well to very long sequences. Modern models use rotary positional embeddings (RoPE) or other alternatives.

- Training Instability: Very deep Transformers can be unstable to train. Pre-LN (LayerNorm before the sub-layer) and careful initialization are needed for stability.

## CHAPTER SUMMARY AND CONNECTIONS

In this chapter, we explored the most important paper in AI history: "Attention Is All You Need" by Vaswani et al. (2017).

We saw how the Transformer throws away recurrence entirely and builds the entire architecture from self-attention, feed-forward networks, residual connections, and layer normalization. We walked through the encoder stack (6 layers of self-attention + FFN) and the decoder stack (6 layers of masked self-attention + cross-attention + FFN).

We computed attention for "The cat sat" with actual numbers, from embedding to Q/K/V to softmax to weighted sum. We saw how multi-head attention splits the computation into 8 parallel heads, each learning a different type of relationship. We computed positional encodings with sine and cosine functions.

We explored the training details: BPE tokenization, Adam with warmup, dropout, label smoothing. We saw the results: 28.4 BLEU on En-De, 41.8 BLEU on En-Fr, trained in hours instead of weeks.

And we traced the legacy: from GPT to BERT to ViT to ChatGPT to GPT-5. Every modern AI system is a descendant of this paper.

The Transformer is not just an architecture. It is the foundation of the AI revolution. And now, you understand it completely.

In the next chapter, Chapter 14: Making Attention Faster — FlashAttention & Friends, we will tackle the Transformer's biggest limitation: the O(n²) complexity of self-attention. We will see how FlashAttention makes attention 2-4x faster without approximation, how sparse attention reduces the number of tokens each token attends to, and how linear attention approximates the attention matrix with kernel methods.

The Transformer conquered AI. Now, let's make it faster.

