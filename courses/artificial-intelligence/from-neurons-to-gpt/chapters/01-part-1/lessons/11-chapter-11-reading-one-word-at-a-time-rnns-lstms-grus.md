---
lesson_id: FROM-NEURONS-TO-GPT-CH01-L11
title: "Reading One Word at a Time — RNNs, LSTMs, GRUs"
chapter_id: FROM-NEURONS-TO-GPT-CH01
course_id: FROM-NEURONS-TO-GPT
status: published
published: true
difficulty: "beginner"
estimated_minutes: 38
order: 11
tags: "from-neurons-to-gpt"
original_slug: "chapter-11-reading-one-word-at-a-time-rnns-lstms-grus"
---

**Summary.** Imagine you are reading a sentence, but you have the memory of a goldfish.
**Prerequisites.** None recorded.

---

# Reading One Word at a Time — RNNs, LSTMs, GRUs

## SECTION 1: CHAPTER OPENING HOOK

Imagine you are reading a sentence, but you have the memory of a goldfish.

You read the first word: "The." Then you forget it. You read the second word: "cat." Then you forget "The." You read the third word: "sat." Then you forget "cat." By the time you reach the end of the sentence, you have no idea what it was about.

This is what it's like to be a basic Recurrent Neural Network (RNN) trying to process a long sentence.

RNNs were designed to handle sequences: sentences, time series, music, video. They process the input one step at a time, maintaining a "hidden state" that acts as a memory. At each step, the network looks at the current input and the previous hidden state, and produces a new hidden state.

In theory, this should work. The hidden state carries information from the past into the future. But in practice, the memory fades. By the time the network reaches the 50th word of a sentence, the information from the 1st word has been diluted, distorted, and effectively erased. This is the vanishing gradient problem, and it plagued neural networks for over a decade.

The solution came from an unlikely source: a PhD student in Munich named Sepp Hochreiter, who in 1997 invented a network with a memory so robust that it could remember information across hundreds of time steps. He called it Long Short-Term Memory, or LSTM.

But the world wasn't ready. The paper was rejected from conferences. The idea was ignored. For nearly 15 years, the LSTM sat in obscurity, a brilliant solution waiting for its problem.

Then, in the 2010s, the world caught up. Deep learning exploded. GPUs made training possible. And suddenly, the LSTM was everywhere. It powered Google Translate. It powered Siri. It powered every speech recognition system, every language model, every time series predictor. It became the most important sequence model of the decade.

This chapter is the story of that journey. We will explore the basic RNN and its fatal flaw. We will dive into the LSTM's three gates and see how they solve the vanishing gradient problem. We will meet the GRU, the elegant simplification. We will watch Alex Graves' RNN generate beautiful handwriting, stroke by stroke. And we will hear DeepMind's WaveNet speak, generating raw audio one sample at a time.

Let's teach machines to remember.

## SECTION 2: THE PROBLEM

To understand why the LSTM was so revolutionary, we need to understand the basic RNN and its fatal flaw.

```text
A Recurrent Neural Network (RNN) is a neural network with a loop. At each time step t, it takes an input x_t and the previous hidden state h_{t-1}, and produces a new hidden state h_t:
```

```text
h_t = tanh(W_xh × x_t + W_hh × h_{t-1} + b)
```

The hidden state h_t is the network's "memory." It carries information from all previous time steps. In theory, this allows the network to learn long-range dependencies: the relationship between the first word of a sentence and the last word.

But in practice, it doesn't work. Here's why.

When you train an RNN with backpropagation through time (BPTT), the error signal travels backward through the sequence. At each time step, the gradient is multiplied by the weight matrix W_hh and the derivative of the activation function (tanh).

The derivative of tanh is always between 0 and 1. If you multiply a number by a fraction (say, 0.5) over and over, it shrinks exponentially:

- After 1 step: 0.5

- After 10 steps: 0.5^10 ≈ 0.001

- After 50 steps: 0.5^50 ≈ 0.0000000000000009

By the time the gradient reaches the beginning of a long sequence, it is effectively zero. The weights in the early time steps don't update. The network can't learn long-range dependencies. It has the memory of a goldfish.

This is the vanishing gradient problem. And it's not just a theoretical curiosity. It means that an RNN trained on the sentence "The cat, which sat on the mat that was in the house that Jack built, ___" will have no idea that the blank should be "was" (agreeing with "cat") rather than "were." By the time it reaches the blank, it has forgotten the subject.

There is also the opposite problem: the exploding gradient problem. If the weights are larger than 1, the gradient grows exponentially, causing the network to diverge. This is easier to fix (just clip the gradients), but the vanishing gradient is fundamental.

The field needed a way to preserve information across long sequences without it being diluted or erased. It needed a memory that could selectively remember and forget.

It needed the LSTM.

## SECTION: PAPER 1: LSTM — LONG SHORT-TERM MEMORY

### 📄 THE BASICS

### Full Title: Long Short-Term Memory

### Authors: Sepp Hochreiter and Jürgen Schmidhuber

### Year: 1997

### Venue: Neural Computation

One-Sentence Summary: This paper introduced the LSTM, a recurrent neural network architecture with a cell state and three gates (forget, input, output) that can learn to preserve information across long sequences, solving the vanishing gradient problem.

### 📖 THE STORY

The story of the LSTM begins in 1991, in a lab at the Technical University of Munich. Sepp Hochreiter was a young PhD student working under Jürgen Schmidhuber, a brilliant and controversial figure in neural networks.

Hochreiter's diploma thesis was a systematic analysis of why neural networks fail to learn long-range dependencies. He mathematically proved that the vanishing gradient problem was fundamental to standard RNNs. The error signal decays exponentially as it travels backward through time.

But Hochreiter didn't just identify the problem. He proposed a solution. What if the network had a dedicated "memory cell" that could preserve information unchanged, like a conveyor belt carrying a package from one end of a factory to the other? And what if the network had "gates" that controlled what information was added to or removed from the conveyor belt?

The result was the LSTM. It was published in 1997 in the journal Neural Computation.

And then... nothing.

The paper was ahead of its time. The computational resources to train LSTMs on large datasets didn't exist. The deep learning revolution was still a decade away. The LSTM was cited, but rarely used. Hochreiter left academia and went to work in industry. Schmidhuber continued to champion the architecture, but the broader community moved on to other methods.

For 15 years, the LSTM was a solution in search of a problem.

Then, in the early 2010s, everything changed. GPUs made training deep networks feasible. Massive datasets became available. And researchers rediscovered the LSTM. Suddenly, it was everywhere. It powered Google's speech recognition. It powered machine translation. It powered time series prediction. By 2015, the LSTM was the most important sequence model in AI.

Hochreiter's 1997 paper, once ignored, became one of the most cited papers in computer science. The long sleep was over.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

The LSTM has two key innovations: the cell state and the three gates.

The Cell State (The Conveyor Belt): The cell state C_t is a vector that runs through the entire sequence, from the first time step to the last. Information can flow along it unchanged. It's like a conveyor belt in a factory: a package placed on the belt at step 1 arrives at step 100 in the same condition, unless someone explicitly adds or removes something.

The Three Gates: The LSTM has three gates that control the flow of information into and out of the cell state. Each gate is a sigmoid layer (outputting values between 0 and 1). A value of 0 means "block everything." A value of 1 means "let everything through."

- Forget Gate (f_t): Decides what information to erase from the cell state.

- f_t = σ(W_f × [h_{t-1}, x_t] + b_f)

- Analogy: "What old notes in my notebook can I erase?"

- Input Gate (i_t): Decides what new information to write to the cell state.

- i_t = σ(W_i × [h_{t-1}, x_t] + b_i)

- C̃t = tanh(W_C × [h{t-1}, x_t] + b_C) (the candidate values)

- Analogy: "What new information should I write down?"

- Output Gate (o_t): Decides what information to reveal as the hidden state.

- o_t = σ(W_o × [h_{t-1}, x_t] + b_o)

- h_t = o_t × tanh(C_t)

- Analogy: "What should I tell the next person?"

### The Cell State Update:

- C_t = f_t × C_{t-1} + i_t × C̃_t

This is the magic. The forget gate multiplies the old cell state (erasing some information). The input gate adds new information. The result is the new cell state. Because the cell state is updated by addition (not multiplication), the gradient can flow backward through time without vanishing.

Analogy 1: The Notebook with Three Valves. Imagine you have a notebook that you carry through a long journey. At each stop, you make three decisions:

- Forget Valve: "Which old notes can I erase?" (e.g., "I can forget the weather from three days ago.")

- Input Valve: "What new information should I write down?" (e.g., "I should write down today's temperature.")

- Output Valve: "What should I tell my friend at the next stop?" (e.g., "I'll tell them the current temperature, but not the entire history.") The notebook (cell state) preserves information across the entire journey. The valves (gates) control what gets added, removed, and shared.

Analogy 2: The Conveyor Belt with Quality Control. Imagine a conveyor belt in a factory. Packages (information) ride the belt from one end to the other. At each station, there are three quality control inspectors:

- Inspector 1 (Forget Gate): Removes damaged or outdated packages from the belt.

- Inspector 2 (Input Gate): Adds new packages to the belt.

- Inspector 3 (Output Gate): Decides which packages to send to the next department. The belt (cell state) keeps moving. Packages can ride it for the entire length of the factory without being touched. The inspectors (gates) only intervene when necessary.

📝 TL;DR: The LSTM has a cell state (a conveyor belt that preserves information) and three gates (forget, input, output) that control what information is erased, added, and revealed. The cell state is updated by addition, not multiplication, so the gradient can flow backward through time without vanishing. This allows the LSTM to learn long-range dependencies.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a single LSTM cell processing one time step with actual numbers.

### The Setup:

- Previous hidden state h_{t-1} = [0.5] (1D for simplicity).

- Current input x_t = [1.0].

- Previous cell state C_{t-1} = [0.8].

- Weights and biases (simplified, 1D):

- W_f = 0.5, b_f = -0.1 (forget gate)

- W_i = 0.6, b_i = 0.2 (input gate)

- W_C = 0.7, b_C = 0.0 (candidate)

- W_o = 0.4, b_o = 0.1 (output gate)

Step 1: Compute the Forget Gate.

- f_t = σ(W_f × [h_{t-1}, x_t] + b_f)

- For simplicity, let's say the combined input is h_{t-1} + x_t = 0.5 + 1.0 = 1.5.

- f_t = σ(0.5 × 1.5 + (-0.1)) = σ(0.75 - 0.1) = σ(0.65)

- σ(0.65) = 1 / (1 + e^{-0.65}) ≈ 1 / (1 + 0.522) ≈ 0.657

- Interpretation: The forget gate is 0.657. About 66% of the old cell state will be kept. 34% will be erased.

Step 2: Compute the Input Gate and Candidate.

- i_t = σ(0.6 × 1.5 + 0.2) = σ(0.9 + 0.2) = σ(1.1) ≈ 0.750

- C̃_t = tanh(0.7 × 1.5 + 0.0) = tanh(1.05) ≈ 0.782

- Interpretation: The input gate is 0.750. About 75% of the candidate value will be written to the cell state.

Step 3: Update the Cell State.

- C_t = f_t × C_{t-1} + i_t × C̃_t

- C_t = 0.657 × 0.8 + 0.750 × 0.782

- C_t = 0.526 + 0.587 = 1.113

- Interpretation: The old cell state (0.8) was partially erased (multiplied by 0.657) and new information was added. The new cell state is 1.113.

Step 4: Compute the Output Gate and Hidden State.

- o_t = σ(0.4 × 1.5 + 0.1) = σ(0.6 + 0.1) = σ(0.7) ≈ 0.668

- h_t = o_t × tanh(C_t) = 0.668 × tanh(1.113)

- tanh(1.113) ≈ 0.806

- h_t = 0.668 × 0.806 ≈ 0.538

- Interpretation: The output gate reveals about 67% of the cell state. The new hidden state is 0.538.

The Result: The LSTM processed one time step. The cell state was updated from 0.8 to 1.113. The hidden state was updated from 0.5 to 0.538. The forget gate erased 34% of the old memory. The input gate wrote 75% of the new information. The output gate revealed 67% of the cell state.

See? It's just sigmoid, tanh, multiplication, and addition. The math is simple. The IDEA of a conveyor belt with gates is what's brilliant.

### 📊 KEY RESULTS

This means the model went from being unable to remember the first word of a sentence to remembering information across hundreds of steps. In practical terms, it enabled speech recognition, machine translation, and time series prediction at a level that was previously impossible.

### 💡 WHY SHOULD YOU CARE?

The LSTM is the architecture that powered the AI revolution of the 2010s. If you used Google Translate before 2017, you were using an LSTM. If you talked to Siri or Alexa, you were using an LSTM. If you used a stock price predictor or a weather forecasting model, you were probably using an LSTM. It was the workhorse of sequence modeling for nearly a decade.

### 🔗 WHAT IT LED TO

LSTM (1997) → Solved the vanishing gradient problem → Powered the Seq2Seq revolution (2014) → Inspired the GRU (2014, simplification) → Became the backbone of Google Translate (2016) → Was eventually replaced by Transformers (2017) for most NLP tasks, but remains widely used in time series, audio, and embedded systems.

### ⚠️ LIMITATIONS AND CRITICISMS

- Sequential Processing: LSTMs process sequences one step at a time. This prevents parallelization and makes training slow compared to Transformers.

- Limited Context: While LSTMs can remember across hundreds of steps, they still struggle with very long sequences (thousands of steps). The cell state gradually degrades.

- Complexity: The three gates and the cell state make LSTMs more complex and harder to tune than simpler architectures.

- Superseded by Transformers: For most NLP tasks, Transformers (which use attention instead of recurrence) have replaced LSTMs. Transformers are faster to train and can handle longer sequences.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you have a notebook that you carry through a long journey. At each stop, you decide three things: What old notes can I erase? What new notes should I write down? What should I tell my friend at the next stop? The notebook keeps all your important memories safe. The three decisions are like valves that control what goes in, what comes out, and what gets erased. That's an LSTM. It's a notebook with three valves that helps a computer remember things for a long, long time.

## SECTION: PAPER 2: GRU — THE SIMPLIFIED LSTM

### 📄 THE BASICS

Full Title: Learning Phrase Representations using RNN Encoder-Decoder for Statistical Machine Translation

Authors: Kyunghyun Cho, Bart van Merriënboer, Caglar Gulcehre, Dzmitry Bahdanau, Fethi Bougares, Holger Schwenk, Yoshua Bengio

### Year: 2014

### Venue: Conference on Empirical Methods in Natural Language Processing (EMNLP)

One-Sentence Summary: This paper introduced the Gated Recurrent Unit (GRU), a simplified version of the LSTM with only two gates (reset and update) and no separate cell state, achieving comparable performance with fewer parameters and faster training.

### 📖 THE STORY

By 2014, the LSTM had become the dominant sequence model. But it was complex. Three gates, a separate cell state, multiple weight matrices—it was a lot of machinery.

Kyunghyun Cho, a young PhD student in Yoshua Bengio's lab at the University of Montreal, asked a simple question: Do we really need all this complexity? Can we get the same benefits with a simpler design?

### His answer was the GRU (Gated Recurrent Unit). The GRU has only two gates:

- Reset Gate (r_t): Controls how much of the previous hidden state to forget.

- Update Gate (z_t): Controls how much of the previous hidden state to keep and how much new information to add.

There is no separate cell state. The hidden state itself acts as the memory. The update gate combines the functions of the LSTM's forget and input gates into a single gate.

The result was an architecture that was simpler, faster, and had fewer parameters than the LSTM, while achieving comparable performance on most tasks. The GRU became a popular alternative to the LSTM, especially in situations where computational resources were limited.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

### The GRU has two gates and one candidate activation:

### Reset Gate (r_t):

- r_t = σ(W_r × [h_{t-1}, x_t] + b_r)

- Controls how much of the previous hidden state to "reset" (forget) when computing the candidate activation.

- If r_t ≈ 0, the candidate activation ignores the previous hidden state.

### Update Gate (z_t):

- z_t = σ(W_z × [h_{t-1}, x_t] + b_z)

- Controls how much of the previous hidden state to keep and how much new information to add.

- If z_t ≈ 1, the hidden state is mostly copied from the previous step (like the LSTM's forget gate keeping the cell state).

- If z_t ≈ 0, the hidden state is mostly replaced by the candidate activation.

### Candidate Activation (h̃_t):

- h̃t = tanh(W_h × [r_t × h{t-1}, x_t] + b_h)

- The proposed new hidden state, computed using the reset-gated previous state.

### Hidden State Update:

- h_t = (1 - z_t) × h_{t-1} + z_t × h̃_t

- A linear interpolation between the old hidden state and the candidate activation.

Analogy 1: The Simplified Notebook.

- LSTM is like a notebook with three valves: one for erasing, one for writing, and one for sharing.

- GRU is like a notebook with two valves: one for deciding how much of the old page to keep (update gate), and one for deciding how much of the old page to ignore when writing new notes (reset gate). It's simpler, but it gets the job done.

Analogy 2: The Smart Thermostat.

- LSTM is like a heating system with three separate controls: a furnace (input), an air conditioner (forget), and a fan (output). You have to adjust all three to get the right temperature.

- GRU is like a smart thermostat with two controls: one for "how much should I change the temperature?" (update gate) and one for "should I ignore the current temperature when deciding?" (reset gate). It's simpler and easier to use.

📝 TL;DR: The GRU simplifies the LSTM by combining the forget and input gates into a single update gate, and eliminating the separate cell state. It has only two gates (reset and update) and fewer parameters. It achieves comparable performance to the LSTM with faster training and less memory.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a single GRU cell with actual numbers.

### The Setup:

- Previous hidden state h_{t-1} = [0.5].

- Current input x_t = [1.0].

- Weights and biases (simplified, 1D):

- W_r = 0.4, b_r = 0.0 (reset gate)

- W_z = 0.6, b_z = 0.1 (update gate)

- W_h = 0.7, b_h = 0.0 (candidate)

Step 1: Compute the Reset Gate.

- Combined input = h_{t-1} + x_t = 0.5 + 1.0 = 1.5

- r_t = σ(0.4 × 1.5 + 0.0) = σ(0.6) ≈ 0.646

- Interpretation: The reset gate is 0.646. About 65% of the previous hidden state will be used when computing the candidate. 35% will be "reset."

Step 2: Compute the Update Gate.

- z_t = σ(0.6 × 1.5 + 0.1) = σ(0.9 + 0.1) = σ(1.0) ≈ 0.731

- Interpretation: The update gate is 0.731. About 73% of the new candidate will be used, and 27% of the old hidden state will be kept.

Step 3: Compute the Candidate Activation.

- h̃t = tanh(W_h × [r_t × h{t-1}, x_t] + b_h)

- r_t × h_{t-1} = 0.646 × 0.5 = 0.323

- Combined = 0.323 + 1.0 = 1.323

- h̃_t = tanh(0.7 × 1.323) = tanh(0.926) ≈ 0.729

Step 4: Update the Hidden State.

- h_t = (1 - z_t) × h_{t-1} + z_t × h̃_t

- h_t = (1 - 0.731) × 0.5 + 0.731 × 0.729

- h_t = 0.269 × 0.5 + 0.731 × 0.729

- h_t = 0.135 + 0.533 = 0.668

The Result: The GRU processed one time step. The hidden state was updated from 0.5 to 0.668. The update gate kept 27% of the old state and added 73% of the new candidate. The reset gate allowed 65% of the old state to influence the candidate.

Compare this to the LSTM walkthrough: the GRU achieved a similar result with fewer computations and no separate cell state.

See? It's just sigmoid, tanh, and a weighted average. The math is simple. The IDEA of simplifying the LSTM's three gates into two is what's brilliant.

### 📊 KEY RESULTS

This means the model went from a complex three-gate architecture to a simpler two-gate architecture without sacrificing performance. In practical terms, it made sequence modeling more accessible, especially on devices with limited computational resources.

### 💡 WHY SHOULD YOU CARE?

The GRU is the "good enough" alternative to the LSTM. It's simpler, faster, and easier to tune. If you're building a sequence model and don't need the absolute best performance, the GRU is often the better choice. It's widely used in embedded systems, mobile devices, and real-time applications where computational efficiency matters.

### 🔗 WHAT IT LED TO

GRU (2014) → Became a popular alternative to LSTM → Used in the original Seq2Seq paper (Sutskever et al., 2014) → Influenced the design of simplified recurrent architectures → Remains a standard choice for lightweight sequence models.

### ⚠️ LIMITATIONS AND CRITICISMS

- Slightly Lower Performance: On some tasks, the GRU underperforms the LSTM slightly, especially on very long sequences where the separate cell state provides an advantage.

- Still Sequential: Like the LSTM, the GRU processes sequences one step at a time, preventing parallelization.

- Superseded by Transformers: For most NLP tasks, Transformers have replaced both LSTMs and GRUs.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you have a notebook with two valves instead of three. One valve decides how much of the old page to keep. The other valve decides how much of the old page to ignore when writing new notes. It's simpler than the three-valve notebook, but it still does a great job of remembering things. That's a GRU. It's the "lite" version of the LSTM.

## SECTION: PAPER 3: GENERATING SEQUENCES WITH RNNS

### 📄 THE BASICS

### Full Title: Generating Sequences with Recurrent Neural Networks

### Author: Alex Graves

### Year: 2013

### Venue: arXiv preprint

One-Sentence Summary: This paper demonstrated that LSTM networks can generate realistic, human-like handwriting and text sequences by predicting a probability distribution over the next output at each time step, showcasing the creative potential of recurrent networks.

### 📖 THE STORY

Alex Graves is a quiet, unassuming researcher at DeepMind with a talent for making neural networks do beautiful things. In 2013, he published a paper that was less about benchmark scores and more about wonder.

He trained an LSTM on the IAM Online Handwriting Database, a collection of handwritten text where each sample is a sequence of pen coordinates (x, y, pen-up/pen-down). The LSTM learned to predict the next pen stroke given the previous strokes.

The results were stunning. The network generated handwriting that looked eerily human. It wrote in different styles. It made occasional mistakes, just like a human would. It even learned to write in cursive, connecting letters with fluid strokes.

But the paper wasn't just about handwriting. Graves also trained LSTMs to generate text, character by character. He fed the network the complete works of Shakespeare, and it generated new Shakespeare-like text. It wasn't perfect—the grammar was sometimes off, the plots were nonsensical—but the style was unmistakable. The network had learned the rhythm, the vocabulary, the cadence of Shakespearean English.

This was one of the first demonstrations that neural networks could be creative. They weren't just classifiers or predictors. They could generate new, original content. The paper was a glimpse into the future of generative AI.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

### Graves' approach has two key innovations:

### Mixture Density Network (MDN) Output: For handwriting generation, the output at each time step is not a single (x, y) coordinate. Instead, it's a probability distribution over the next pen stroke. Specifically, it's a mixture of Gaussian distributions:

- The network outputs the parameters of K Gaussian distributions: means (μ_x, μ_y), variances (σ_x, σ_y), correlations (ρ), and mixing coefficients (π).

- At each step, a sample is drawn from this mixture to determine the next pen stroke.

### Sequence Generation: The network is trained in a "teacher forcing" mode: at each time step, it receives the true previous output as input. During generation, it receives its own previous output. This allows the network to generate sequences of arbitrary length.

Analogy 1: The Artist. Imagine an artist painting a portrait. They don't plan the entire painting in advance. Instead, they paint one brushstroke at a time, looking at what they've already painted and deciding where to put the next stroke. The LSTM is the artist. The previous pen strokes are the painting so far. The MDN output is the artist's "intuition" about where the next stroke should go.

Analogy 2: The Musician. Imagine a jazz musician improvising a solo. They don't have a written score. Instead, they listen to the notes they've already played and decide what note to play next. The LSTM is the musician. The previous notes are the solo so far. The MDN output is the musician's "sense" of what note comes next.

📝 TL;DR: Graves trained LSTMs to generate handwriting and text by predicting a probability distribution (a mixture of Gaussians) over the next output at each time step. The network learns the style and structure of the training data, and can generate new, original sequences that resemble the training data.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through a tiny handwriting generation example.

### The Setup:

- The LSTM outputs parameters for a mixture of 2 Gaussians (K=2).

- At time step t, the network outputs:

- Mixing coefficients: π_1 = 0.7, π_2 = 0.3

- Means: (μ_x1, μ_y1) = (2.0, 3.0), (μ_x2, μ_y2) = (-1.0, 1.0)

- Variances: (σ_x1, σ_y1) = (0.5, 0.5), (σ_x2, σ_y2) = (1.0, 1.0)

- Pen-up probability: p_pen_up = 0.1

Step 1: Choose a Gaussian component.

- Sample a random number r from Uniform(0, 1). Let's say r = 0.6.

- Since r < π_1 (0.6 < 0.7), we choose component 1.

Step 2: Sample from the chosen Gaussian.

- Sample dx from N(μ_x1, σ_x1) = N(2.0, 0.5). Let's say dx = 2.3.

- Sample dy from N(μ_y1, σ_y1) = N(3.0, 0.5). Let's say dy = 2.8.

Step 3: Determine pen state.

- Sample pen-up from Bernoulli(p_pen_up) = Bernoulli(0.1). Let's say pen = down (0).

Step 4: Compute the next pen position.

- Current position: (x_t, y_t) = (10.0, 20.0).

- Next position: (x_{t+1}, y_{t+1}) = (10.0 + 2.3, 20.0 + 2.8) = (12.3, 22.8).

- Pen state: down (continue drawing).

The Result: The network generated a pen stroke from (10.0, 20.0) to (12.3, 22.8) with the pen down. This is one step in a sequence of hundreds of steps that, together, form a handwritten word.

See? It's just sampling from a Gaussian mixture. The math is simple. The IDEA of generating sequences one step at a time, with a probability distribution over the next output, is what's brilliant.

### 📊 KEY RESULTS

This means the model went from being a sequence classifier to a sequence creator. In practical terms, it was one of the first demonstrations that neural networks could generate original, creative content. It was a glimpse into the future of AI-generated art, music, and text.

### 💡 WHY SHOULD YOU CARE?

Graves' paper is the spiritual ancestor of modern generative AI. The idea of generating sequences one step at a time, with a probability distribution over the next output, is the exact same idea that powers GPT, DALL-E, and every modern generative model. If you have ever been amazed by AI-generated text or images, you have Alex Graves' 2013 paper to thank for proving the concept.

### 🔗 WHAT IT LED TO

Graves (2013) → Demonstrated LSTM sequence generation → Inspired character-level language models → Inspired attention-based sequence generation → Influenced the design of modern generative models (GPT, DALL-E, Stable Diffusion) → Remains a foundational demonstration of neural creativity.

### ⚠️ LIMITATIONS AND CRITICISMS

- Quality: The generated handwriting and text are impressive for 2013, but they are far from the quality of modern generative models.

- No Global Planning: The network generates one step at a time, with no global plan or structure. This leads to drift and incoherence over long sequences.

- Computationally Expensive: Generating long sequences with an LSTM is slow, because each step depends on the previous step.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you are drawing a picture, but you can only draw one tiny line at a time. After each line, you look at what you've drawn so far and decide where to draw the next line. You don't have a plan for the whole picture. You just keep drawing, line by line, until the picture is done. That's what Alex Graves' LSTM does. It draws handwriting one tiny stroke at a time, looking at what it's already drawn and deciding where to go next.

## SECTION: PAPER 4: WAVENET — TEACHING MACHINES TO SPEAK

### 📄 THE BASICS

### Full Title: WaveNet: A Generative Model for Raw Audio

Authors: Aaron van den Oord, Sander Dieleman, Heiga Zen, Karen Simonyan, Oriol Vinyals, Alex Graves, Nal Kalchbrenner, Andrew Senior, Koray Kavukcuoglu

### Year: 2016

### Venue: arXiv preprint (later presented at ISCA)

One-Sentence Summary: This paper introduced WaveNet, a deep generative model that produces raw audio waveforms sample-by-sample using dilated causal convolutions, achieving human-like speech synthesis and music generation.

### 📖 THE STORY

In 2016, speech synthesis sounded like a robot. The best text-to-speech systems used a two-stage pipeline: first, generate a spectrogram (a visual representation of sound), then convert the spectrogram into an audio waveform using a vocoder. The result was intelligible but flat, robotic, and devoid of the natural rhythm and intonation of human speech.

Aaron van den Oord and his team at DeepMind asked a radical question: What if we skip the spectrogram entirely and generate the raw audio waveform, one sample at a time?

A raw audio waveform is a sequence of numbers, typically sampled at 16,000 or 24,000 samples per second. Each number represents the amplitude of the sound wave at that instant. Generating audio sample-by-sample means the model has to predict 16,000 numbers per second, each one dependent on all the previous numbers.

This is a massive sequence modeling problem. A standard RNN or LSTM would be too slow. A standard CNN would have a limited receptive field. The team needed an architecture that could model long-range dependencies in a sequence of 16,000+ samples per second.

Their answer was dilated causal convolutions. By using convolutions with exponentially increasing dilation rates (1, 2, 4, 8, 16, ...), WaveNet could "see" a large window of past samples without increasing the number of parameters. The receptive field grew exponentially with depth.

When WaveNet was released, the results were stunning. The generated speech was nearly indistinguishable from human speech. It had natural intonation, rhythm, and emotion. Blind tests showed that listeners preferred WaveNet's speech over the best commercial text-to-speech systems.

WaveNet was a landmark. It proved that neural networks could generate high-fidelity audio. It powered Google Assistant's speech synthesis. And it inspired a wave of research into neural audio generation, leading to modern models like Jukebox, AudioLM, and MusicLM.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

### WaveNet has three key innovations:

### Causal Convolutions: A causal convolution ensures that the prediction at time t depends only on inputs at times ≤ t. The model cannot "see" the future. This is essential for autoregressive generation.

### Dilated Convolutions: A dilated convolution skips inputs at regular intervals. With a dilation rate of d, the convolution looks at inputs at positions t, t-d, t-2d, etc. This allows the model to have a large receptive field without increasing the number of parameters.

### Exponentially Increasing Dilation: WaveNet stacks multiple layers of dilated convolutions, with the dilation rate doubling at each layer: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512. After 10 layers, the receptive field is 1024 samples. At 16 kHz, this is about 64 milliseconds of audio. Stacking multiple "blocks" of 10 layers extends the receptive field to several hundred milliseconds.

The Output Distribution: At each time step, WaveNet outputs a probability distribution over the next audio sample. Since audio samples are 16-bit integers (65,536 possible values), WaveNet uses a μ-law companding transformation to reduce the number of categories to 256, and then outputs a softmax over these 256 categories.

Analogy 1: The Tree Rings. Imagine you are looking at a cross-section of a tree. The innermost ring is the most recent year. Each ring going outward represents an older year. WaveNet's dilated convolutions work like tree rings. The first layer (dilation 1) looks at the most recent sample. The second layer (dilation 2) looks at every other sample. The third layer (dilation 4) looks at every fourth sample. With each layer, the model "sees" further back in time, like looking at wider and wider tree rings.

Analogy 2: The Telescope with Increasing Magnification. Imagine you are looking at the night sky with a telescope. At low magnification, you see a small patch of sky in great detail. At high magnification, you see a wider patch of sky, but with less detail. WaveNet's dilated convolutions work like a telescope with increasing magnification. The first layer sees a small window of recent samples in detail. Each subsequent layer sees a wider window, but with less detail (because it skips samples). Together, the layers give the model both fine-grained detail and broad context.

📝 TL;DR: WaveNet generates raw audio waveforms sample-by-sample using dilated causal convolutions. The dilation rate doubles at each layer (1, 2, 4, 8, ...), allowing the model to have a large receptive field without increasing the number of parameters. The output is a softmax over 256 μ-law companded audio values. The result is human-like speech synthesis.

### 🔢 NUMERICAL WALKTHROUGH

Let's walk through how dilated convolutions expand the receptive field.

### The Setup:

- Input signal: [x_1, x_2, x_3, x_4, x_5, x_6, x_7, x_8] (8 samples).

- Kernel size: 2 (looks at 2 inputs at a time).

- We want to compute the output at position t=8.

### Layer 1: Dilation = 1

- The convolution looks at positions t and t-1: x_8 and x_7.

- Receptive field: 2 samples.

### Layer 2: Dilation = 2

- The convolution looks at positions t and t-2: x_8 and x_6.

- But Layer 2's input is the output of Layer 1. Layer 1 at position 8 saw x_8 and x_7. Layer 1 at position 6 saw x_6 and x_5.

- So Layer 2 at position 8 indirectly sees: x_8, x_7, x_6, x_5.

- Receptive field: 4 samples.

### Layer 3: Dilation = 4

- The convolution looks at positions t and t-4: x_8 and x_4.

- Layer 2 at position 8 saw x_8, x_7, x_6, x_5. Layer 2 at position 4 saw x_4, x_3, x_2, x_1.

- So Layer 3 at position 8 indirectly sees: x_8, x_7, x_6, x_5, x_4, x_3, x_2, x_1.

- Receptive field: 8 samples (the entire input!).

The Result: With just 3 layers and a kernel size of 2, WaveNet can see all 8 input samples. The receptive field grows exponentially: 2, 4, 8, 16, 32, ... With 10 layers, the receptive field is 1024 samples. With 20 layers, it's over a million samples.

See? It's just skipping inputs at regular intervals. The math is simple. The IDEA of exponentially increasing dilation is what's brilliant.

### 📊 KEY RESULTS

This means the model went from robotic, flat speech to nearly human-like speech. In practical terms, it powered Google Assistant's voice and inspired a wave of neural audio generation research.

### 💡 WHY SHOULD YOU CARE?

WaveNet is the foundation of modern neural audio generation. If you have ever talked to Google Assistant and thought, "That sounds almost human," you were hearing WaveNet (or its descendants). It proved that neural networks could generate high-fidelity audio, opening the door to AI-generated music, podcasts, and voice cloning.

### 🔗 WHAT IT LED TO

WaveNet (2016) → Powered Google Assistant's TTS → Inspired Parallel WaveNet (2017, faster generation) → Inspired Tacotron 2 (2017, end-to-end TTS) → Inspired Jukebox (2020, music generation) → Inspired AudioLM and MusicLM (2023, text-to-audio) → Remains a foundational architecture for neural audio.

### ⚠️ LIMITATIONS AND CRITICISMS

- Slow Generation: WaveNet generates audio one sample at a time. At 16 kHz, this means 16,000 sequential predictions per second. This is too slow for real-time applications.

- No Text Conditioning (Original): The original WaveNet is an unconditional generative model. It generates audio, but not speech from text. Text conditioning was added in later work (Tacotron 2).

- Superseded by Faster Models: Parallel WaveNet, WaveRNN, and diffusion-based models have largely replaced WaveNet for real-time applications.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you are listening to a song, and you want to predict the next note. You listen to the last few notes and guess what comes next. WaveNet does this, but instead of notes, it predicts the raw sound wave, one tiny number at a time. It does this 16,000 times per second. To remember what happened a long time ago, it uses a special trick: it listens to every other note, then every fourth note, then every eighth note. This way, it can remember both the recent notes and the notes from a long time ago. That's how WaveNet generates speech that sounds almost human.

## SECTION: CHAPTER SUMMARY AND CONNECTIONS

In this chapter, we explored the architectures that taught machines to remember, to read, and to create.

We started with the basic RNN and its fatal flaw: the vanishing gradient problem. We saw how the error signal decays exponentially as it travels backward through time, giving the network the memory of a goldfish.

We explored the LSTM, the brilliant solution to the vanishing gradient problem. We walked through the three gates (forget, input, output) and the cell state (the conveyor belt), and saw how the LSTM can preserve information across hundreds of time steps. We traced its 20-year journey from obscurity to dominance.

We discovered the GRU, the elegant simplification that combined the LSTM's three gates into two, achieving comparable performance with fewer parameters and faster training.

We watched Alex Graves' LSTM generate beautiful handwriting and Shakespeare-like text, stroke by stroke, character by character. We saw how a Mixture Density Network output allows the network to generate realistic, probabilistic sequences.

And we heard WaveNet speak, generating raw audio waveforms sample-by-sample using dilated causal convolutions. We saw how exponentially increasing dilation rates allow the model to have a large receptive field without increasing the number of parameters.

Together, these papers defined the era of sequence modeling. From 1997 to 2017, the LSTM was the undisputed king of sequences. It powered speech recognition, machine translation, text generation, and time series prediction.

But the LSTM had a fundamental limitation: it processed sequences one step at a time. This prevented parallelization and made training slow. And for very long sequences, even the LSTM's memory began to fade.

In 2014, a young PhD student named Dzmitry Bahdanau proposed a solution to a specific problem in machine translation: the encoder-decoder bottleneck. His solution was attention. And attention would change everything.

In the next chapter, Chapter 12: Translating Languages — Seq2Seq and Attention, we will explore the encoder-decoder framework, the bottleneck problem, and the invention of attention. We will see how attention allows the decoder to "look back" at the source sentence, and how this simple idea became the foundation of the Transformer.

The LSTM taught machines to remember. Attention will teach them to focus.

