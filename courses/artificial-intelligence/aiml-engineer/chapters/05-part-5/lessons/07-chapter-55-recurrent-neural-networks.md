---
lesson_id: AIML-ENGINEER-CH05-L07
title: "Recurrent Neural Networks"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 52
order: 7
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-55-recurrent-neural-networks"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Recurrent Neural Networks

### Learning Objectives

By the end of this chapter you will be able to:

- Understand why sequential data requires a fundamentally different architecture than feedforward networks

- Implement a vanilla RNN from scratch and understand its mathematical mechanics

- Understand the vanishing gradient problem deeply — mathematically and intuitively

- Master LSTM architecture — every gate, every equation, every design decision

- Master GRU architecture and understand how it simplifies LSTM

- Implement Bidirectional RNNs and Stacked RNNs

- Build sequence models in PyTorch for real NLP and time series tasks

- Answer RNN/LSTM/GRU interview questions at all levels confidently

### Introduction

Until now every architecture we have studied processes inputs independently. A feedforward network that classifies emails treats each email as an isolated bag of features — it has no memory of previous emails and no notion of order within an email.

But most real-world data is sequential. The meaning of a word depends on the words before it. A stock price tomorrow depends on prices over the past weeks. A patient's diagnosis depends on their history of symptoms. A translation depends on the entire source sentence.

Recurrent Neural Networks were designed specifically for sequential data. They maintain a hidden state — a form of memory — that persists across time steps. At each step the network reads a new input and updates its memory based on both the new input and what it remembered from before.

This chapter is foundational in two ways. First, RNNs, LSTMs, and GRUs are still widely deployed in production for time series, speech, and structured prediction tasks. Second, the attention mechanism that replaced RNNs in NLP — and which powers every modern Transformer — was invented to solve the exact problems you will learn about in this chapter. Understanding the problem is inseparable from understanding the solution.

### Sequential Data and Why Order Matters

### The Problem with Feedforward Networks on Sequences

```py
import numpy as np
import torch
import torch.nn as nn

# Consider this sentence:
sentence_1 = "The dog bit the man"
sentence_2 = "The man bit the dog"

# A bag-of-words representation loses the order entirely
bow = {"the": 2, "dog": 1, "bit": 1, "man": 1}
# Both sentences have IDENTICAL bag-of-words — very different meanings!

# For a feedforward network receiving fixed-size inputs:
# Problem 1: Variable length sequences
lengths = [5, 12, 3, 200]   # Can't pass to fixed-input network
# Problem 2: No positional awareness
# Problem 3: No shared parameters across positions
#   (learning "dog" at position 1 doesn't help at position 5)

print("Why feedforward networks fail on sequences:")
print("  1. Fixed input size — sequences have variable length")
print("  2. No temporal memory — each position processed independently")
print("  3. No parameter sharing — same pattern at diff positions = new params")
print("  4. Word order ignored — semantic meaning destroyed")

# The solution: process one element at a time, maintain hidden state
print("\nRNN solution:")
print("  Process elements one at a time: x₁ → x₂ → x₃ → ... → xₜ")
print("  Maintain hidden state hₜ that summarizes history")
print("  Share parameters across all time steps")
```

### Types of Sequence Problems

```py
SEQUENCE_PROBLEMS = {

    "One-to-One": {
        "description": "Standard classification — no sequence",
        "input":       "Single vector",
        "output":      "Single vector",
        "example":     "Image classification",
        "model":       "Feedforward network"
    },

    "One-to-Many": {
        "description": "Single input → sequence output",
        "input":       "Single vector",
        "output":      "Sequence of vectors",
        "example":     "Image captioning (image → word sequence)",
        "model":       "RNN decoder"
    },

    "Many-to-One": {
        "description": "Sequence input → single output",
        "input":       "Sequence of vectors",
        "output":      "Single vector",
        "example":     "Sentiment analysis, text classification",
        "model":       "RNN encoder"
    },

    "Many-to-Many (same length)": {
        "description": "Sequence in → sequence out (aligned)",
        "input":       "Sequence of vectors",
        "output":      "Sequence of vectors (same length)",
        "example":     "POS tagging, NER, video frame classification",
        "model":       "Bidirectional RNN"
    },

    "Many-to-Many (different length)": {
        "description": "Sequence in → sequence out (unaligned)",
        "input":       "Sequence of vectors",
        "output":      "Sequence of vectors (different length)",
        "example":     "Machine translation, summarization",
        "model":       "Encoder-Decoder (Seq2Seq)"
    }
}

print("="*60)
print("  SEQUENCE PROBLEM TAXONOMY")
print("="*60)
for problem_type, info in SEQUENCE_PROBLEMS.items():
    print(f"\n{problem_type}:")
    print(f"  Example: {info['example']}")
    print(f"  Model:   {info['model']}")
```

### Vanilla RNN — Theory and Implementation

### The Mathematics

At each time step t:

Hidden state update:
  hₜ = tanh(Wₕₕ · hₜ₋₁  +  Wₓₕ · xₜ  +  bₕ)
         ↑ recurrent        ↑ input
         connection         connection

Output:
  yₜ = Wₕᵧ · hₜ  +  bᵧ

Where:
  xₜ ∈ ℝᵈ     — input at time t (d-dimensional)
  hₜ ∈ ℝₕ     — hidden state at time t (h-dimensional)
  yₜ ∈ ℝᵒ     — output at time t (o-dimensional)

  Wₕₕ ∈ ℝʰˣʰ  — hidden-to-hidden weight matrix
  Wₓₕ ∈ ℝʰˣᵈ  — input-to-hidden weight matrix
  Wₕᵧ ∈ ℝᵒˣʰ  — hidden-to-output weight matrix

Key insight: Wₕₕ, Wₓₕ, Wₕᵧ are SHARED across all time steps.
  Same weights process xₜ at t=1 and at t=100.
  This is parameter sharing — the same function applied repeatedly.

### Visual Architecture

Time unfolds left to right:

    x₁          x₂          x₃          x₄
    │           │           │           │
    ▼           ▼           ▼           ▼
h₀→[RNN]─h₁→[RNN]─h₂→[RNN]─h₃→[RNN]─h₄
    │           │           │           │
    ▼           ▼           ▼           ▼
    y₁          y₂          y₃          y₄

The same RNN cell (same weights) processes each time step.
hₜ carries information from all previous time steps.

### From-Scratch Implementation

```py
import numpy as np

class VanillaRNNScratch:
    """
    Vanilla RNN implemented from scratch using NumPy.
    Includes forward pass, BPTT, and gradient computation.
    """

    def __init__(self, input_size, hidden_size, output_size,
                 learning_rate=0.01):
        self.input_size   = input_size
        self.hidden_size  = hidden_size
        self.output_size  = output_size
        self.lr           = learning_rate

        # Initialize weights (Xavier initialization)
        scale_xh = np.sqrt(2.0 / (input_size + hidden_size))
        scale_hh = np.sqrt(2.0 / (hidden_size + hidden_size))
        scale_hy = np.sqrt(2.0 / (hidden_size + output_size))

        # Input-to-hidden
        self.Wxh = np.random.randn(hidden_size, input_size)  * scale_xh
        # Hidden-to-hidden
        self.Whh = np.random.randn(hidden_size, hidden_size) * scale_hh
        # Hidden-to-output
        self.Why = np.random.randn(output_size, hidden_size) * scale_hy

        # Biases
        self.bh  = np.zeros((hidden_size, 1))
        self.by  = np.zeros((output_size, 1))

    def forward(self, inputs, h_prev):
        """
        Forward pass through T time steps.

        Parameters
        ----------
        inputs : list of T arrays, each shape (input_size, 1)
        h_prev : initial hidden state, shape (hidden_size, 1)

        Returns
        -------
        outputs : list of T output arrays
        hidden_states : dict of hidden states at each time step
        """
        hidden_states = {-1: h_prev}
        outputs       = []
        pre_act       = []    # Store pre-activation for BPTT

        for t, x in enumerate(inputs):
            # Hidden state update: hₜ = tanh(Whh·h_{t-1} + Wxh·xₜ + bh)
            z = (self.Whh @ hidden_states[t-1]
                 + self.Wxh @ x
                 + self.bh)
            h = np.tanh(z)
            hidden_states[t] = h
            pre_act.append(z)

            # Output: yₜ = Why·hₜ + by
            y = self.Why @ h + self.by
            outputs.append(y)

        self.cache = {
            "inputs":  inputs,
            "hidden":  hidden_states,
            "pre_act": pre_act
        }
        return outputs, hidden_states

    def backward(self, d_outputs):
        """
        Backpropagation Through Time (BPTT).

        d_outputs: list of gradient arrays dL/dyₜ for each time step
        """
        T = len(d_outputs)

        # Initialize gradients
        dWxh = np.zeros_like(self.Wxh)
        dWhh = np.zeros_like(self.Whh)
        dWhy = np.zeros_like(self.Why)
        dbh  = np.zeros_like(self.bh)
        dby  = np.zeros_like(self.by)

        dh_next = np.zeros((self.hidden_size, 1))

        for t in reversed(range(T)):
            # Gradient from output
            dy = d_outputs[t]                         # dL/dyₜ
            dWhy += dy @ self.cache["hidden"][t].T    # dL/dWhy
            dby  += dy                                # dL/dby

            # Gradient flowing back through hₜ
            # Two sources: current output gradient + gradient from future
            dh = self.Why.T @ dy + dh_next

            # Gradient through tanh: dtanh = (1 - tanh²)
            dz = dh * (1 - np.tanh(self.cache["pre_act"][t])**2)

            # Gradients w.r.t. weights
            dWxh += dz @ self.cache["inputs"][t].T
            dWhh += dz @ self.cache["hidden"][t-1].T
            dbh  += dz

            # Gradient for previous hidden state (flows back in time)
            dh_next = self.Whh.T @ dz

        # Clip gradients to prevent explosion
        for grad in [dWxh, dWhh, dWhy, dbh, dby]:
            np.clip(grad, -5, 5, out=grad)

        return dWxh, dWhh, dWhy, dbh, dby

    def update(self, dWxh, dWhh, dWhy, dbh, dby):
        """SGD parameter update."""
        self.Wxh -= self.lr * dWxh
        self.Whh -= self.lr * dWhh
        self.Why -= self.lr * dWhy
        self.bh  -= self.lr * dbh
        self.by  -= self.lr * dby


# Quick demonstration: character-level sequence modeling
print("="*55)
print("  VANILLA RNN — FORWARD PASS DEMO")
print("="*55)

np.random.seed(42)
rnn = VanillaRNNScratch(input_size=4, hidden_size=8, output_size=4)

# Simulate sequence of T=5 one-hot encoded characters
T = 5
inputs  = [np.random.randn(4, 1) for _ in range(T)]
h_prev  = np.zeros((8, 1))

outputs, hidden_states = rnn.forward(inputs, h_prev)

print(f"\nInput size:   {rnn.input_size}")
print(f"Hidden size:  {rnn.hidden_size}")
print(f"Output size:  {rnn.output_size}")
print(f"Sequence len: {T}")
print(f"\nParameter count:")
print(f"  Wxh: {rnn.Wxh.shape} = {rnn.Wxh.size}")
print(f"  Whh: {rnn.Whh.shape} = {rnn.Whh.size}")
print(f"  Why: {rnn.Why.shape} = {rnn.Why.size}")
total = rnn.Wxh.size + rnn.Whh.size + rnn.Why.size
print(f"  Total: {total} parameters (same for any sequence length!)")
print(f"\nHidden state shapes across time:")
for t in range(T):
    print(f"  h_{t}: {hidden_states[t].shape}, "
          f"norm = {np.linalg.norm(hidden_states[t]):.4f}")
```

### The Vanishing Gradient Problem

This is the most important concept for understanding why vanilla RNNs fail on long sequences and why LSTMs were invented.

### The Mathematics of Gradient Flow

```py
import numpy as np
import matplotlib.pyplot as plt

def demonstrate_vanishing_gradient():
    """
    Show mathematically why gradients vanish/explode in vanilla RNNs.
    """
    print("="*60)
    print("  THE VANISHING GRADIENT PROBLEM")
    print("="*60)

    # BPTT unrolls the RNN through T time steps
    # The gradient at time step t depends on ALL steps from t to T:
    #
    # ∂L/∂h₁ = ∂L/∂hₜ · ∏ₖ₌₂ᵀ ∂hₖ/∂hₖ₋₁
    #
    # Each factor ∂hₖ/∂hₖ₋₁ involves:
    #   ∂hₖ/∂hₖ₋₁ = Whh · diag(1 - tanh²(zₖ))
    #
    # The gradient magnitude depends on repeated multiplication by Whh
    # and the tanh derivative (1 - tanh²) which is in [0, 1]

    T = 100   # Long sequence

    print(f"\nSimulating gradient flow through {T} time steps...")
    print(f"\nCase 1: Whh eigenvalue < 1 (VANISHING)")

    # Simulate ||∂hₜ/∂h₁|| for different spectral radii of Whh
    spectral_radii = [0.5, 0.9, 1.0, 1.1, 2.0]
    tanh_deriv     = 0.5   # Typical tanh' value in middle of range

    fig, axes = plt.subplots(1, 2, figsize=(14, 5))

    for rho in spectral_radii:
        # Gradient magnitude at step t: approximately (rho × tanh_deriv)^t
        grad_norms = [(rho * tanh_deriv) ** t for t in range(T)]
        label      = f"ρ={rho} ({'vanish' if rho < 1 else 'explode' if rho > 1 else 'stable'})"
        axes[0].plot(range(T), grad_norms, label=label)

    axes[0].set_xlabel("Steps Back in Time")
    axes[0].set_ylabel("Gradient Magnitude")
    axes[0].set_title("Gradient Magnitude vs Distance\n"
                       "(How much t-step-old info influences gradient)")
    axes[0].set_yscale("log")
    axes[0].legend()
    axes[0].grid(True, alpha=0.3)
    axes[0].axhline(y=1e-10, color="red", linestyle="--",
                     label="Numerical zero")

    # Case 2: tanh derivative saturation
    z_values   = np.linspace(-4, 4, 200)
    tanh_vals  = np.tanh(z_values)
    tanh_derivs= 1 - tanh_vals**2

    axes[1].plot(z_values, tanh_vals,   "b-", linewidth=2, label="tanh(z)")
    axes[1].plot(z_values, tanh_derivs, "r-", linewidth=2,
                 label="tanh'(z) = 1 - tanh²(z)")
    axes[1].axhline(y=0, color="k", linewidth=0.5)
    axes[1].fill_between(z_values,
                          tanh_derivs, 0,
                          where=(np.abs(z_values) > 2),
                          alpha=0.2, color="red",
                          label="Saturation zone (gradient ≈ 0)")
    axes[1].set_xlabel("z (pre-activation)")
    axes[1].set_ylabel("Value")
    axes[1].set_title("tanh Saturation\n"
                       "Gradient crushes to 0 in saturation zone")
    axes[1].legend()
    axes[1].grid(True, alpha=0.3)

    plt.tight_layout()
    plt.show()

    print("\nVanishing Gradient Summary:")
    print("  Root cause 1: Repeated multiplication by Whh")
    print("    If spectral radius(Whh) < 1 → gradients → 0 exponentially")
    print("    After 100 steps: (0.9)^100 ≈ 2.6×10⁻⁵ (effectively zero)")
    print()
    print("  Root cause 2: tanh saturation")
    print("    tanh'(z) = 1 - tanh²(z) ∈ [0, 1]")
    print("    At saturation (|z| > 2): tanh'(z) ≈ 0")
    print("    Multiplied T times across layers → exponential decay")
    print()
    print("  Consequence:")
    print("    Gradient at step 1 from loss at step 100 ≈ 0")
    print("    RNN cannot learn dependencies > ~10 steps back")
    print("    Solution: LSTM gates that CREATE ADDITIVE gradient paths")

demonstrate_vanishing_gradient()
```

### The Two Problems

VANISHING GRADIENTS:
  Occurs when spectral radius of Whh < 1 or tanh saturates
  Symptom: Model cannot learn long-range dependencies
  Example: "The cat that sat on the mat was ___"
    → RNN forgets "cat" by the time it needs to predict "was"
  Fix: LSTM / GRU

EXPLODING GRADIENTS:
  Occurs when spectral radius of Whh > 1
  Symptom: NaN losses, wildly oscillating training
  Fix: Gradient clipping (clip gradient norms to max value)
  → Still present in LSTMs but manageable with clipping

### Long Short-Term Memory (LSTM)

Hochreiter and Schmidhuber (1997) invented LSTM specifically to solve the vanishing gradient problem. The key insight: replace the single hidden state with a cell state — a highway for gradient flow — protected by learned gates.

### The Architecture

LSTM has TWO streams of state:
  hₜ — hidden state (short-term memory, "working memory")
  cₜ — cell state  (long-term memory, "conveyor belt")

The cell state flows through the network with minimal modification,
providing near-direct gradient paths across many time steps.
Three GATES control what information flows where:
  Forget Gate  fₜ — what to erase from cell state
  Input Gate   iₜ — what new information to write to cell state
  Output Gate  oₜ — what to read from cell state into hidden state

### The Equations — Complete Derivation

Given: xₜ (input), hₜ₋₁ (previous hidden), cₜ₋₁ (previous cell)

Step 1: FORGET GATE
  fₜ = σ(Wf · [hₜ₋₁, xₜ] + bf)
  
  σ output ∈ (0, 1):
    fₜ ≈ 0 → forget everything in cell state at this position
    fₜ ≈ 1 → keep everything in cell state at this position
  
  "Should we remember or forget what was in long-term memory?"

Step 2: INPUT GATE + CANDIDATE CELL
  iₜ = σ(Wi · [hₜ₋₁, xₜ] + bi)     ← How much to write?
  c̃ₜ = tanh(Wc · [hₜ₋₁, xₜ] + bc)  ← What to write?
  
  "What new information should we store in the cell state?"

Step 3: CELL STATE UPDATE
  cₜ = fₜ ⊙ cₜ₋₁  +  iₜ ⊙ c̃ₜ
        ↑               ↑
        Forget          Write
        old info        new info
  
  KEY INSIGHT: This is an ADDITIVE update!
  The gradient flows back through cₜ → cₜ₋₁ with multiplication by fₜ
  If fₜ ≈ 1 (remember gate), gradient passes through unchanged!
  → This creates the "constant error carousel" that prevents vanishing

Step 4: OUTPUT GATE
  oₜ = σ(Wo · [hₜ₋₁, xₜ] + bo)
  hₜ = oₜ ⊙ tanh(cₜ)
  
  "What part of the cell state should we expose as output?"

### From-Scratch LSTM Implementation

```py
import numpy as np

class LSTMCellScratch:
    """
    LSTM Cell implemented from scratch.
    One time step of an LSTM network.
    """

    def __init__(self, input_size, hidden_size):
        self.input_size  = input_size
        self.hidden_size = hidden_size

        # Combined input dimension: [hₜ₋₁, xₜ] concatenated
        combined = hidden_size + input_size
        scale    = np.sqrt(2.0 / combined)

        # Four gates: Forget, Input, Candidate, Output
        # We implement them as a single large matrix for efficiency
        # W is (4*hidden_size, combined), stacked [Wf; Wi; Wc; Wo]
        self.W = np.random.randn(4 * hidden_size, combined) * scale
        self.b = np.zeros((4 * hidden_size, 1))

        # Store for backward pass
        self.cache = {}

    @staticmethod
    def sigmoid(z):
        return 1 / (1 + np.exp(-np.clip(z, -500, 500)))

    def forward(self, x, h_prev, c_prev):
        """
        One LSTM time step.

        Parameters
        ----------
        x      : input at current step, shape (input_size, 1)
        h_prev : previous hidden state, shape (hidden_size, 1)
        c_prev : previous cell state, shape (hidden_size, 1)

        Returns
        -------
        h_next : new hidden state
        c_next : new cell state
        gates  : dict of gate activations (for visualization/debugging)
        """
        H = self.hidden_size

        # Concatenate [hₜ₋₁; xₜ]
        combined = np.vstack([h_prev, x])   # (hidden+input, 1)

        # Compute all gate pre-activations in one matrix multiply
        gates_preact = self.W @ combined + self.b   # (4H, 1)

        # Split into four gates
        f_pre = gates_preact[0:H]    # Forget gate pre-activation
        i_pre = gates_preact[H:2*H]  # Input gate pre-activation
        c_pre = gates_preact[2*H:3*H]# Candidate pre-activation
        o_pre = gates_preact[3*H:4*H]# Output gate pre-activation

        # Apply activations
        f = self.sigmoid(f_pre)      # Forget gate:    σ ∈ (0,1)
        i = self.sigmoid(i_pre)      # Input gate:     σ ∈ (0,1)
        c̃ = np.tanh(c_pre)           # Candidate cell: tanh ∈ (-1,1)
        o = self.sigmoid(o_pre)      # Output gate:    σ ∈ (0,1)

        # Cell state update (ADDITIVE — key to gradient flow)
        c_next = f * c_prev + i * c̃

        # Hidden state
        h_next = o * np.tanh(c_next)

        # Cache for backward pass
        self.cache = {
            "x": x, "h_prev": h_prev, "c_prev": c_prev,
            "combined": combined,
            "f": f, "i": i, "c̃": c̃, "o": o,
            "c_next": c_next, "h_next": h_next
        }

        gates = {"forget": f, "input": i, "candidate": c̃, "output": o}
        return h_next, c_next, gates

    def backward(self, dh_next, dc_next):
        """
        Backward pass through one LSTM time step.
        Returns gradients for input, previous hidden, and previous cell.
        """
        H = self.hidden_size
        c = self.cache

        # Gradient through output gate
        # h_next = o * tanh(c_next)
        tanh_c = np.tanh(c["c_next"])
        do     = dh_next * tanh_c
        dc_next_full = (dh_next * c["o"] * (1 - tanh_c**2) + dc_next)

        # Gradient through cell update: c_next = f*c_prev + i*c̃
        df  = dc_next_full * c["c_prev"]
        di  = dc_next_full * c["c̃"]
        dc̃  = dc_next_full * c["i"]
        dc_prev = dc_next_full * c["f"]

        # Gradient through activations
        # sigmoid'(z) = σ(z)(1 - σ(z))
        # tanh'(z)    = 1 - tanh²(z)
        df_pre = df * c["f"] * (1 - c["f"])
        di_pre = di * c["i"] * (1 - c["i"])
        dc̃_pre = dc̃ * (1 - c["c̃"]**2)
        do_pre = do * c["o"] * (1 - c["o"])

        # Stack gate gradients
        dgates = np.vstack([df_pre, di_pre, dc̃_pre, do_pre])  # (4H, 1)

        # Weight gradients
        dW = dgates @ c["combined"].T
        db = dgates

        # Gradient for input and previous hidden
        d_combined = self.W.T @ dgates
        dh_prev    = d_combined[:H]
        dx         = d_combined[H:]

        return dx, dh_prev, dc_prev, dW, db


# -------------------------------------------------------
# Full LSTM sequence forward pass
# -------------------------------------------------------
class LSTMScratch:
    """
    Multi-step LSTM — wraps LSTMCell for sequence processing.
    """

    def __init__(self, input_size, hidden_size, output_size):
        self.cell       = LSTMCellScratch(input_size, hidden_size)
        self.hidden_size = hidden_size

        # Output projection
        scale    = np.sqrt(2.0 / (hidden_size + output_size))
        self.Wy  = np.random.randn(output_size, hidden_size) * scale
        self.by  = np.zeros((output_size, 1))

    def forward(self, inputs, h0=None, c0=None):
        """
        Process a full sequence.

        Parameters
        ----------
        inputs : list of T arrays, each (input_size, 1)
        h0, c0 : initial hidden and cell states

        Returns
        -------
        outputs      : list of T output vectors
        hidden_states: list of T hidden states
        cell_states  : list of T cell states
        all_gates    : list of T gate activation dicts
        """
        T  = len(inputs)
        H  = self.hidden_size

        h  = h0 if h0 is not None else np.zeros((H, 1))
        c  = c0 if c0 is not None else np.zeros((H, 1))

        outputs, hidden_states, cell_states, all_gates = [], [], [], []

        for t in range(T):
            h, c, gates = self.cell.forward(inputs[t], h, c)
            y           = self.Wy @ h + self.by

            outputs.append(y)
            hidden_states.append(h.copy())
            cell_states.append(c.copy())
            all_gates.append(gates)

        return outputs, hidden_states, cell_states, all_gates


# -------------------------------------------------------
# Demonstration and Gate Visualization
# -------------------------------------------------------
import matplotlib.pyplot as plt

np.random.seed(42)
lstm = LSTMScratch(input_size=10, hidden_size=32, output_size=5)

# Simulate a sequence of T=20 steps
T      = 20
inputs = [np.random.randn(10, 1) for _ in range(T)]
outputs, h_states, c_states, all_gates = lstm.forward(inputs)

print("="*55)
print("  LSTM FROM SCRATCH — FORWARD PASS")
print("="*55)
print(f"\nInput size:   {lstm.cell.input_size}")
print(f"Hidden size:  {lstm.cell.hidden_size}")
print(f"Sequence len: {T}")
print(f"\nParameter count:")
W_params = lstm.cell.W.size
b_params = lstm.cell.b.size
Wy_params= lstm.Wy.size
by_params= lstm.by.size
total    = W_params + b_params + Wy_params + by_params
print(f"  LSTM cell (W,b): {W_params + b_params:,}")
print(f"  Output layer:    {Wy_params + by_params:,}")
print(f"  Total:           {total:,}")

# Visualize gate activations across time
fig, axes = plt.subplots(2, 2, figsize=(14, 8))
fig.suptitle("LSTM Gate Activations Across Time Steps", fontsize=13)

gate_names  = ["forget", "input", "candidate", "output"]
gate_colors = ["tomato", "steelblue", "green", "purple"]

for ax, gate_name, color in zip(axes.flat, gate_names, gate_colors):
    gate_vals = np.array([all_gates[t][gate_name].mean()
                          for t in range(T)])
    ax.plot(range(T), gate_vals, f"-o", color=color, linewidth=2,
            markersize=6)
    ax.set_title(f"{gate_name.title()} Gate (average activation)")
    ax.set_xlabel("Time Step")
    ax.set_ylabel("Gate Value")
    ax.set_ylim(-1.1, 1.1)
    ax.axhline(0, color="k", linewidth=0.5, linestyle="--")
    ax.grid(True, alpha=0.3)

plt.tight_layout()
plt.show()

# Cell state norms — should remain bounded unlike vanilla RNN
print("\nCell state norms (should stay bounded):")
for t in range(0, T, 5):
    norm = np.linalg.norm(c_states[t])
    print(f"  Step {t:2d}: ||c_{t}|| = {norm:.4f}")
```

### Gated Recurrent Unit (GRU)

Cho et al. (2014) introduced the GRU as a simpler alternative to LSTM that often achieves comparable performance with fewer parameters.

### Key Simplifications from LSTM

LSTM: 3 gates (forget, input, output) + cell state + hidden state
GRU:  2 gates (reset, update)         + hidden state only

GRU eliminates:
  → Separate cell state (merges with hidden state)
  → Output gate
  → Separate forget and input gates → combined into update gate

Result: ~25% fewer parameters, often similar performance
        Faster training, less memory

### GRU Equations

Given: xₜ (input), hₜ₋₁ (previous hidden state)

Step 1: UPDATE GATE
  zₜ = σ(Wz · [hₜ₋₁, xₜ] + bz)

  Controls: How much of previous hidden state to keep vs update
  zₜ ≈ 0 → copy previous state (like LSTM forget≈0, input≈1)
  zₜ ≈ 1 → completely replace previous state

Step 2: RESET GATE
  rₜ = σ(Wr · [hₜ₋₁, xₜ] + br)

  Controls: How much past information to FORGET when computing candidate
  rₜ ≈ 0 → ignore previous hidden state entirely
  rₜ ≈ 1 → use previous hidden state fully

Step 3: CANDIDATE HIDDEN STATE
  h̃ₜ = tanh(W · [rₜ ⊙ hₜ₋₁, xₜ] + b)
  
  rₜ ⊙ hₜ₋₁: reset gate filters which past info enters the candidate

Step 4: FINAL HIDDEN STATE UPDATE
  hₜ = (1 - zₜ) ⊙ hₜ₋₁  +  zₜ ⊙ h̃ₜ
         ↑                     ↑
         Keep previous          Use new candidate

### From-Scratch GRU

```py
import numpy as np

class GRUCellScratch:
    """
    GRU Cell implemented from scratch.
    Simpler than LSTM — single hidden state, two gates.
    """

    def __init__(self, input_size, hidden_size):
        self.input_size  = input_size
        self.hidden_size = hidden_size
        combined = hidden_size + input_size
        scale    = np.sqrt(2.0 / combined)

        # Update gate weights
        self.Wz = np.random.randn(hidden_size, combined) * scale
        self.bz = np.zeros((hidden_size, 1))

        # Reset gate weights
        self.Wr = np.random.randn(hidden_size, combined) * scale
        self.br = np.zeros((hidden_size, 1))

        # Candidate hidden state weights
        self.Wh = np.random.randn(hidden_size, combined) * scale
        self.bh = np.zeros((hidden_size, 1))

        self.cache = {}

    @staticmethod
    def sigmoid(z):
        return 1 / (1 + np.exp(-np.clip(z, -500, 500)))

    def forward(self, x, h_prev):
        """
        One GRU time step.
        """
        # Concatenate [hₜ₋₁, xₜ]
        combined = np.vstack([h_prev, x])

        # Update gate: zₜ = σ(Wz·[h,x] + bz)
        z = self.sigmoid(self.Wz @ combined + self.bz)

        # Reset gate: rₜ = σ(Wr·[h,x] + br)
        r = self.sigmoid(self.Wr @ combined + self.br)

        # Candidate: h̃ₜ = tanh(Wh·[r⊙h, x] + bh)
        combined_reset = np.vstack([r * h_prev, x])
        h_candidate    = np.tanh(self.Wh @ combined_reset + self.bh)

        # Final hidden state: hₜ = (1-z)⊙h_{t-1} + z⊙h̃ₜ
        h_next = (1 - z) * h_prev + z * h_candidate

        self.cache = {
            "x": x, "h_prev": h_prev,
            "z": z, "r": r, "h_candidate": h_candidate,
            "h_next": h_next
        }

        return h_next, {"update": z, "reset": r, "candidate": h_candidate}


# -------------------------------------------------------
# LSTM vs GRU Parameter Comparison
# -------------------------------------------------------
def count_params(input_size, hidden_size, model_type):
    """Count parameters in LSTM vs GRU."""
    combined = input_size + hidden_size

    if model_type == "RNN":
        # Wxh + Whh + bh
        return (hidden_size * input_size
                + hidden_size * hidden_size
                + hidden_size)

    elif model_type == "LSTM":
        # 4 gates: each has W (hidden, combined) + b (hidden)
        return 4 * (hidden_size * combined + hidden_size)

    elif model_type == "GRU":
        # 3 matrices: Wz, Wr, Wh each (hidden, combined) + bias
        return 3 * (hidden_size * combined + hidden_size)

print("="*55)
print("  PARAMETER COUNT: RNN vs LSTM vs GRU")
print("="*55)
print(f"\n{'Input':>6} {'Hidden':>7} {'RNN':>8} {'LSTM':>10} "
      f"{'GRU':>8} {'LSTM/GRU ratio':>16}")
print("-" * 60)

for inp in [10, 50, 100]:
    for hid in [32, 128, 256]:
        rnn_p  = count_params(inp, hid, "RNN")
        lstm_p = count_params(inp, hid, "LSTM")
        gru_p  = count_params(inp, hid, "GRU")
        ratio  = lstm_p / gru_p

        print(f"{inp:>6} {hid:>7} {rnn_p:>8,} {lstm_p:>10,} "
              f"{gru_p:>8,} {ratio:>16.2f}×")

print(f"\nGRU has ~75% of LSTM parameters")
print(f"GRU trains ~25% faster with similar performance")
```

### PyTorch Implementations

### Vanilla RNN in PyTorch

```py
import torch
import torch.nn as nn
import numpy as np

class SentimentRNN(nn.Module):
    """
    Many-to-One RNN for sentiment classification.
    Reads a sequence → produces single sentiment score.
    """

    def __init__(self, vocab_size, embed_dim, hidden_size,
                 output_size, n_layers=1, dropout=0.3):
        super().__init__()

        self.hidden_size = hidden_size
        self.n_layers    = n_layers

        # Embedding layer: converts word indices to dense vectors
        self.embedding = nn.Embedding(
            vocab_size, embed_dim, padding_idx=0
        )

        # RNN layer
        self.rnn = nn.RNN(
            input_size=embed_dim,
            hidden_size=hidden_size,
            num_layers=n_layers,
            batch_first=True,       # Input: (batch, seq, feature)
            dropout=dropout if n_layers > 1 else 0,
            nonlinearity="tanh"     # or "relu"
        )

        # Output head
        self.dropout = nn.Dropout(dropout)
        self.fc      = nn.Linear(hidden_size, output_size)

    def forward(self, x, lengths=None):
        """
        Parameters
        ----------
        x       : (batch_size, seq_len) — word indices
        lengths : (batch_size,) — actual lengths (for packed sequences)
        """
        # Embed: (batch, seq_len) → (batch, seq_len, embed_dim)
        embedded = self.dropout(self.embedding(x))

        # Pack padded sequence (handles variable-length sequences)
        if lengths is not None:
            embedded = nn.utils.rnn.pack_padded_sequence(
                embedded, lengths.cpu(),
                batch_first=True, enforce_sorted=False
            )

        # RNN: returns (output, h_n)
        # output: (batch, seq_len, hidden)  — all hidden states
        # h_n:   (n_layers, batch, hidden)  — final hidden state
        output, h_n = self.rnn(embedded)

        if lengths is not None:
            output, _ = nn.utils.rnn.pad_packed_sequence(
                output, batch_first=True
            )

        # Use final hidden state for classification
        # h_n[-1]: (batch, hidden) — last layer's final state
        h_final = self.dropout(h_n[-1])
        logits  = self.fc(h_final)    # (batch, output_size)

        return logits
```

### LSTM in PyTorch

```py
import torch
import torch.nn as nn

class SentimentLSTM(nn.Module):
    """
    Many-to-One LSTM for sentiment classification.
    More capable than RNN — handles longer dependencies.
    """

    def __init__(self, vocab_size, embed_dim, hidden_size,
                 output_size, n_layers=2, dropout=0.3,
                 bidirectional=False):
        super().__init__()

        self.hidden_size   = hidden_size
        self.n_layers      = n_layers
        self.bidirectional = bidirectional
        self.n_directions  = 2 if bidirectional else 1

        self.embedding = nn.Embedding(
            vocab_size, embed_dim, padding_idx=0
        )

        self.lstm = nn.LSTM(
            input_size=embed_dim,
            hidden_size=hidden_size,
            num_layers=n_layers,
            batch_first=True,
            dropout=dropout if n_layers > 1 else 0,
            bidirectional=bidirectional
        )

        self.dropout = nn.Dropout(dropout)

        # If bidirectional: hidden_size * 2 features
        lstm_output_size = hidden_size * self.n_directions
        self.fc          = nn.Linear(lstm_output_size, output_size)

    def forward(self, x, lengths=None):
        batch_size = x.shape[0]

        embedded = self.dropout(self.embedding(x))

        if lengths is not None:
            embedded = nn.utils.rnn.pack_padded_sequence(
                embedded, lengths.cpu(),
                batch_first=True, enforce_sorted=False
            )

        # LSTM returns:
        # output: (batch, seq, hidden * n_directions) — all states
        # h_n:    (n_layers * n_directions, batch, hidden) — final hidden
        # c_n:    (n_layers * n_directions, batch, hidden) — final cell
        output, (h_n, c_n) = self.lstm(embedded)

        if lengths is not None:
            output, _ = nn.utils.rnn.pad_packed_sequence(
                output, batch_first=True
            )

        # For bidirectional LSTM: concatenate forward and backward
        # final hidden states from the last layer
        if self.bidirectional:
            # h_n shape: (n_layers*2, batch, hidden)
            # Last layer: indices [-2] (forward) and [-1] (backward)
            h_forward  = h_n[-2]   # (batch, hidden)
            h_backward = h_n[-1]   # (batch, hidden)
            h_final    = torch.cat([h_forward, h_backward], dim=1)
        else:
            h_final = h_n[-1]      # (batch, hidden)

        h_final = self.dropout(h_final)
        logits  = self.fc(h_final)

        return logits

    def init_hidden(self, batch_size, device):
        """Initialize hidden and cell states to zeros."""
        h0 = torch.zeros(
            self.n_layers * self.n_directions,
            batch_size, self.hidden_size
        ).to(device)
        c0 = torch.zeros_like(h0)
        return h0, c0
```

### GRU in PyTorch

```py
import torch
import torch.nn as nn

class TimeSeriesGRU(nn.Module):
    """
    GRU for time series forecasting.
    Many-to-One or Many-to-Many depending on task.
    """

    def __init__(self, input_size, hidden_size, output_size,
                 n_layers=2, dropout=0.2, forecast_horizon=1):
        super().__init__()

        self.hidden_size      = hidden_size
        self.n_layers         = n_layers
        self.forecast_horizon = forecast_horizon

        self.gru = nn.GRU(
            input_size=input_size,
            hidden_size=hidden_size,
            num_layers=n_layers,
            batch_first=True,
            dropout=dropout if n_layers > 1 else 0
        )

        self.dropout = nn.Dropout(dropout)

        # Layer normalization — stabilizes GRU training
        self.layer_norm = nn.LayerNorm(hidden_size)

        # Output projection
        self.fc = nn.Sequential(
            nn.Linear(hidden_size, hidden_size // 2),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_size // 2, output_size * forecast_horizon)
        )

    def forward(self, x):
        """
        Parameters
        ----------
        x : (batch_size, seq_len, input_size)

        Returns
        -------
        predictions : (batch_size, forecast_horizon, output_size)
        """
        # GRU forward pass
        output, h_n = self.gru(x)   # output: (batch, seq, hidden)

        # Use last time step's hidden state
        last_hidden = self.layer_norm(output[:, -1, :])  # (batch, hidden)
        last_hidden = self.dropout(last_hidden)

        # Project to forecast
        pred = self.fc(last_hidden)   # (batch, output_size * horizon)
        pred = pred.view(
            x.shape[0], self.forecast_horizon, -1
        )  # (batch, horizon, output_size)

        return pred
```

### Complete Training Pipeline

```py
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import Dataset, DataLoader
import numpy as np
import matplotlib.pyplot as plt

# -------------------------------------------------------
# Dataset: Sine Wave Forecasting (Time Series)
# -------------------------------------------------------
class SineWaveDataset(Dataset):
    """
    Synthetic time series dataset.
    Task: given T_in past values, predict T_out future values.
    """

    def __init__(self, n_sequences=1000, seq_len=50,
                 forecast_horizon=10, noise_std=0.1):
        self.data = []

        np.random.seed(42)
        for _ in range(n_sequences):
            # Random frequency and phase for variety
            freq  = np.random.uniform(0.1, 0.5)
            phase = np.random.uniform(0, 2 * np.pi)
            amp   = np.random.uniform(0.5, 2.0)
            t     = np.linspace(0, 4 * np.pi, seq_len + forecast_horizon)
            series= amp * np.sin(freq * t + phase)
            series += np.random.normal(0, noise_std, len(series))

            X = series[:seq_len]
            y = series[seq_len:]

            self.data.append((
                torch.FloatTensor(X).unsqueeze(-1),   # (seq_len, 1)
                torch.FloatTensor(y).unsqueeze(-1)    # (horizon, 1)
            ))

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx):
        return self.data[idx]


# -------------------------------------------------------
# Training Function
# -------------------------------------------------------
def train_epoch(model, loader, optimizer, criterion, device, clip=1.0):
    model.train()
    total_loss = 0.0

    for X_batch, y_batch in loader:
        X_batch = X_batch.to(device)
        y_batch = y_batch.to(device)

        optimizer.zero_grad()
        predictions = model(X_batch)
        loss        = criterion(predictions, y_batch)
        loss.backward()

        # Gradient clipping — prevents exploding gradients
        nn.utils.clip_grad_norm_(model.parameters(), max_norm=clip)

        optimizer.step()
        total_loss += loss.item()

    return total_loss / len(loader)


def evaluate(model, loader, criterion, device):
    model.eval()
    total_loss = 0.0

    with torch.no_grad():
        for X_batch, y_batch in loader:
            X_batch = X_batch.to(device)
            y_batch = y_batch.to(device)
            preds   = model(X_batch)
            total_loss += criterion(preds, y_batch).item()

    return total_loss / len(loader)


# -------------------------------------------------------
# Main Training Loop
# -------------------------------------------------------
def run_training():
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Device: {device}")

    # Data
    dataset    = SineWaveDataset(n_sequences=2000, seq_len=50,
                                  forecast_horizon=10)
    train_size = int(0.8 * len(dataset))
    val_size   = len(dataset) - train_size
    train_ds, val_ds = torch.utils.data.random_split(
        dataset, [train_size, val_size],
        generator=torch.Generator().manual_seed(42)
    )

    train_loader = DataLoader(train_ds, batch_size=64,
                               shuffle=True,  num_workers=0)
    val_loader   = DataLoader(val_ds,   batch_size=64,
                               shuffle=False, num_workers=0)

    # Compare RNN vs LSTM vs GRU
    models = {
        "RNN": nn.RNN(input_size=1, hidden_size=64, num_layers=2,
                       batch_first=True, dropout=0.2),
        "LSTM": nn.LSTM(input_size=1, hidden_size=64, num_layers=2,
                         batch_first=True, dropout=0.2),
        "GRU": nn.GRU(input_size=1, hidden_size=64, num_layers=2,
                       batch_first=True, dropout=0.2),
    }

    results = {}

    for name, rnn_layer in models.items():
        print(f"\n{'='*45}")
        print(f"  Training {name}")
        print(f"{'='*45}")

        # Wrapper to add output projection
        class SequenceModel(nn.Module):
            def __init__(self, rnn, hidden_size, output_size, horizon):
                super().__init__()
                self.rnn     = rnn
                self.fc      = nn.Linear(hidden_size, output_size * horizon)
                self.horizon = horizon
                self.out_sz  = output_size

            def forward(self, x):
                if isinstance(self.rnn, nn.LSTM):
                    out, (h, _) = self.rnn(x)
                else:
                    out, h = self.rnn(x)
                last = out[:, -1, :]
                return self.fc(last).view(-1, self.horizon, self.out_sz)

        model     = SequenceModel(rnn_layer, 64, 1, 10).to(device)
        optimizer = optim.Adam(model.parameters(),
                                lr=1e-3, weight_decay=1e-5)
        criterion = nn.MSELoss()
        scheduler = optim.lr_scheduler.ReduceLROnPlateau(
            optimizer, patience=5, factor=0.5, verbose=False
        )

        n_epochs    = 30
        train_losses, val_losses = [], []
        best_val    = float("inf")

        for epoch in range(1, n_epochs + 1):
            t_loss = train_epoch(model, train_loader, optimizer,
                                  criterion, device)
            v_loss = evaluate(model, val_loader, criterion, device)
            scheduler.step(v_loss)

            train_losses.append(t_loss)
            val_losses.append(v_loss)

            if v_loss < best_val:
                best_val = v_loss

            if epoch % 10 == 0:
                print(f"  Epoch {epoch:3d} | "
                      f"Train: {t_loss:.6f} | Val: {v_loss:.6f}")

        results[name] = {
            "train_losses": train_losses,
            "val_losses":   val_losses,
            "best_val":     best_val,
            "model":        model
        }

        n_params = sum(p.numel() for p in model.parameters())
        print(f"\n  Best Val MSE: {best_val:.6f}")
        print(f"  Parameters:   {n_params:,}")

    # Plot comparison
    fig, axes = plt.subplots(1, 2, figsize=(14, 5))
    colors    = ["tomato", "steelblue", "green"]

    for (name, res), color in zip(results.items(), colors):
        axes[0].plot(res["train_losses"], "--",  color=color, alpha=0.7)
        axes[0].plot(res["val_losses"],   "-",   color=color,
                     linewidth=2, label=f"{name} (best={res['best_val']:.5f})")

    axes[0].set_xlabel("Epoch")
    axes[0].set_ylabel("MSE Loss")
    axes[0].set_title("RNN vs LSTM vs GRU\nTraining Comparison")
    axes[0].legend()
    axes[0].grid(True, alpha=0.3)

    # Forecast visualization (best model)
    best_name  = min(results, key=lambda k: results[k]["best_val"])
    best_model = results[best_name]["model"]
    best_model.eval()

    # Get one batch
    X_sample, y_sample = next(iter(val_loader))
    with torch.no_grad():
        y_pred = best_model(X_sample.to(device)).cpu().numpy()

    idx = 0
    inp = X_sample[idx, :, 0].numpy()
    tgt = y_sample[idx, :, 0].numpy()
    prd = y_pred[idx, :, 0]

    t_in  = np.arange(len(inp))
    t_out = np.arange(len(inp), len(inp) + len(tgt))

    axes[1].plot(t_in,  inp, "b-",  linewidth=2, label="Input")
    axes[1].plot(t_out, tgt, "g-",  linewidth=2, label="True Future")
    axes[1].plot(t_out, prd, "r--", linewidth=2, label=f"{best_name} Prediction")
    axes[1].axvline(x=len(inp)-1, color="gray", linestyle="--", alpha=0.5)
    axes[1].set_xlabel("Time Step")
    axes[1].set_ylabel("Value")
    axes[1].set_title(f"Forecast Visualization ({best_name})")
    axes[1].legend()
    axes[1].grid(True, alpha=0.3)

    plt.tight_layout()
    plt.show()

    return results

results = run_training()
```

### Bidirectional and Stacked RNNs

```py
import torch
import torch.nn as nn

class BidirectionalLSTM(nn.Module):
    """
    Bidirectional LSTM — processes sequence left→right AND right→left.
    Useful when FULL sequence context is available (not generation tasks).

    Applications:
    - Named Entity Recognition (NER)
    - Text classification
    - Part-of-speech tagging
    - Machine translation encoding
    """

    def __init__(self, vocab_size, embed_dim, hidden_size,
                 n_classes, n_layers=2, dropout=0.3):
        super().__init__()

        self.embedding = nn.Embedding(vocab_size, embed_dim, padding_idx=0)

        # bidirectional=True: runs TWO LSTMs in parallel
        # Forward: left → right
        # Backward: right → left
        # Output hidden size: hidden_size * 2
        self.bilstm = nn.LSTM(
            input_size=embed_dim,
            hidden_size=hidden_size,
            num_layers=n_layers,
            batch_first=True,
            dropout=dropout if n_layers > 1 else 0,
            bidirectional=True
        )

        self.dropout  = nn.Dropout(dropout)
        self.layer_norm = nn.LayerNorm(hidden_size * 2)

        # hidden_size * 2 because bi-directional
        self.classifier = nn.Linear(hidden_size * 2, n_classes)

    def forward(self, x):
        """
        For sequence labeling (Many-to-Many):
        Returns per-token predictions.

        x: (batch, seq_len) word indices
        """
        embedded = self.dropout(self.embedding(x))
        # output: (batch, seq_len, hidden*2) — concatenated fwd+bwd
        output, _ = self.bilstm(embedded)
        output    = self.layer_norm(output)
        output    = self.dropout(output)
        logits    = self.classifier(output)   # (batch, seq_len, n_classes)
        return logits


class StackedLSTM(nn.Module):
    """
    Stacked (Deep) LSTM — multiple LSTM layers.
    Lower layers learn local patterns.
    Higher layers learn abstract patterns.

    Used in:
    - Language modeling
    - Machine translation
    - Speech recognition
    """

    def __init__(self, input_size, hidden_sizes, output_size,
                 dropout=0.3):
        """
        hidden_sizes: list of hidden sizes for each layer
                      e.g. [256, 256, 128] → 3 stacked LSTM layers
        """
        super().__init__()

        self.layers = nn.ModuleList()
        prev_size   = input_size

        for hidden_size in hidden_sizes:
            self.layers.append(
                nn.LSTM(
                    input_size=prev_size,
                    hidden_size=hidden_size,
                    num_layers=1,
                    batch_first=True
                )
            )
            prev_size = hidden_size

        self.dropout = nn.Dropout(dropout)
        self.fc      = nn.Linear(hidden_sizes[-1], output_size)

    def forward(self, x):
        current = x
        for lstm_layer in self.layers:
            current, _ = lstm_layer(current)
            current    = self.dropout(current)
        # Use last time step for classification
        output = self.fc(current[:, -1, :])
        return output


# Quick architecture comparison
print("="*60)
print("  ARCHITECTURE VARIANTS")
print("="*60)

VOCAB    = 10000
EMBED    = 128
HIDDEN   = 256
CLASSES  = 5
SEQ_LEN  = 50
BATCH    = 32

architectures = {
    "Unidirectional LSTM (2 layers)": nn.LSTM(
        EMBED, HIDDEN, num_layers=2, batch_first=True
    ),
    "Bidirectional LSTM (2 layers)":  nn.LSTM(
        EMBED, HIDDEN, num_layers=2, batch_first=True, bidirectional=True
    ),
    "Stacked LSTM (3 different sizes)": nn.Sequential(
        # Simplified representation
    )
}

for name, config in [
    ("Unidirectional LSTM", {"hidden": HIDDEN,   "directions": 1, "layers": 2}),
    ("Bidirectional LSTM",  {"hidden": HIDDEN,   "directions": 2, "layers": 2}),
    ("GRU",                 {"hidden": HIDDEN,   "directions": 1, "layers": 2}),
    ("Bidirectional GRU",   {"hidden": HIDDEN,   "directions": 2, "layers": 2}),
]:
    lstm_params = (4 * (EMBED + config["hidden"]) * config["hidden"]
                   + 4 * config["hidden"])
    lstm_params *= config["layers"] * config["directions"]
    output_dim   = config["hidden"] * config["directions"]

    print(f"\n{name}:")
    print(f"  LSTM params:   {lstm_params:>10,}")
    print(f"  Output dim:    {output_dim:>10}")
    print(f"  Context:       "
          f"{'Both directions' if config['directions']==2 else 'Left-to-right only'}")
```

### Sequence-to-Sequence Architecture

```py
import torch
import torch.nn as nn
import torch.nn.functional as F

class Encoder(nn.Module):
    """
    Seq2Seq Encoder.
    Reads the entire input sequence and compresses it
    into a context vector (the final hidden state).
    """

    def __init__(self, input_vocab_size, embed_dim,
                 hidden_size, n_layers=2, dropout=0.3):
        super().__init__()
        self.embedding = nn.Embedding(input_vocab_size, embed_dim,
                                       padding_idx=0)
        self.lstm = nn.LSTM(embed_dim, hidden_size,
                             num_layers=n_layers,
                             batch_first=True,
                             dropout=dropout if n_layers > 1 else 0)
        self.dropout = nn.Dropout(dropout)

    def forward(self, src):
        embedded = self.dropout(self.embedding(src))
        outputs, (h_n, c_n) = self.lstm(embedded)
        # outputs: (batch, src_len, hidden) — all encoder states
        # h_n, c_n: final hidden and cell — the "context vector"
        return outputs, h_n, c_n


class Decoder(nn.Module):
    """
    Seq2Seq Decoder.
    Generates output sequence one token at a time,
    conditioned on the encoder's context vector.
    """

    def __init__(self, output_vocab_size, embed_dim,
                 hidden_size, n_layers=2, dropout=0.3):
        super().__init__()
        self.embedding = nn.Embedding(output_vocab_size, embed_dim,
                                       padding_idx=0)
        self.lstm = nn.LSTM(embed_dim, hidden_size,
                             num_layers=n_layers,
                             batch_first=True,
                             dropout=dropout if n_layers > 1 else 0)
        self.fc      = nn.Linear(hidden_size, output_vocab_size)
        self.dropout = nn.Dropout(dropout)

    def forward(self, tgt_token, h, c):
        """
        One decoder step.

        tgt_token: (batch,) — current input token
        h, c:      current hidden and cell states

        Returns: logits (batch, vocab_size), new h, new c
        """
        tgt_token = tgt_token.unsqueeze(1)           # (batch, 1)
        embedded  = self.dropout(self.embedding(tgt_token))  # (batch, 1, embed)
        output, (h, c) = self.lstm(embedded, (h, c))
        logits    = self.fc(output.squeeze(1))       # (batch, vocab_size)
        return logits, h, c


class Seq2Seq(nn.Module):
    """
    Complete Encoder-Decoder Seq2Seq model.
    Foundation for machine translation, summarization, etc.
    """

    def __init__(self, encoder, decoder,
                 sos_idx, eos_idx, device):
        super().__init__()
        self.encoder = encoder
        self.decoder = decoder
        self.sos_idx = sos_idx
        self.eos_idx = eos_idx
        self.device  = device

    def forward(self, src, tgt, teacher_forcing_ratio=0.5):
        """
        Parameters
        ----------
        src     : (batch, src_len) — source sequence
        tgt     : (batch, tgt_len) — target sequence
        teacher_forcing_ratio: probability of using true target vs prediction
        """
        batch_size = src.shape[0]
        tgt_len    = tgt.shape[1]
        vocab_size = self.decoder.fc.out_features

        # Encode source sequence
        enc_outputs, h, c = self.encoder(src)

        # First decoder input: <SOS> token
        dec_input = torch.full(
            (batch_size,), self.sos_idx,
            dtype=torch.long, device=self.device
        )

        all_logits = []

        for t in range(1, tgt_len):
            logits, h, c = self.decoder(dec_input, h, c)
            all_logits.append(logits)

            # Teacher forcing: use true token or model prediction?
            if torch.rand(1).item() < teacher_forcing_ratio:
                dec_input = tgt[:, t]        # True token
            else:
                dec_input = logits.argmax(dim=1)  # Model prediction

        return torch.stack(all_logits, dim=1)  # (batch, tgt_len-1, vocab)

    @torch.no_grad()
    def generate(self, src, max_len=50):
        """
        Autoregressive generation (inference mode).
        No teacher forcing — fully depends on own predictions.
        """
        self.eval()
        enc_outputs, h, c = self.encoder(src)
        dec_input = torch.full(
            (src.shape[0],), self.sos_idx,
            dtype=torch.long, device=self.device
        )

        generated = []
        for _ in range(max_len):
            logits, h, c = self.decoder(dec_input, h, c)
            next_token   = logits.argmax(dim=1)
            generated.append(next_token)
            dec_input = next_token

            # Stop if all sequences produced <EOS>
            if (next_token == self.eos_idx).all():
                break

        return torch.stack(generated, dim=1)   # (batch, gen_len)


# Quick architecture summary
print("="*60)
print("  SEQ2SEQ ARCHITECTURE SUMMARY")
print("="*60)
print("""
INPUT SEQUENCE          OUTPUT SEQUENCE
x₁ x₂ x₃ x₄ x₅       y₁ y₂ y₃ y₄
│  │  │  │  │          │  │  │  │
▼  ▼  ▼  ▼  ▼          ▼  ▼  ▼  ▼
[  ENCODER  LSTM  ]─h,c→[  DECODER LSTM  ]
                         ↑  ↑  ↑  ↑
                         Previous output (teacher forcing during training)
                         Own prediction (during inference)

Context vector h,c: bottleneck that must summarize entire source
→ Information bottleneck problem
→ Solved by ATTENTION MECHANISM (Chapter 58)
""")
```

### Common Mistakes

Not clipping gradients. Exploding gradients are common in RNNs and LSTMs. Always use nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0) before optimizer.step().

# CORRECT training step
loss.backward()
nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)  # clip BEFORE step
optimizer.step()

Forgetting model.eval() during inference. Dropout and batch normalization behave differently during training vs evaluation. Always call model.eval() and torch.no_grad() during inference.

Using LSTM final hidden state instead of output for sequence labeling. For many-to-many tasks (NER, POS tagging), you need the output at every time step — not just the final hidden state. Use output from the LSTM, not h_n.

# WRONG for sequence labeling
output, (h_n, c_n) = lstm(x)
logits = classifier(h_n[-1])      # Only uses final state!

# CORRECT for sequence labeling
output, (h_n, c_n) = lstm(x)
logits = classifier(output)       # Uses all time steps

Not handling variable-length sequences. Padding short sequences and using pack_padded_sequence and pad_packed_sequence is essential for efficiency and correctness when batch processing sequences of different lengths.

Using bidirectional LSTM for generation tasks. Bidirectional LSTMs look at future tokens — this is data leakage for autoregressive generation (language modeling, translation decoding). Only use bidirectional for encoding tasks where the full sequence is available.

### Interview Questions

### Beginner Level

What is a Recurrent Neural Network and how does it differ from a feedforward network?

A feedforward network processes each input independently with no memory of previous inputs. An RNN maintains a hidden state that is updated at each time step, allowing it to carry information from earlier in the sequence to later positions. At each step t, the hidden state hₜ = tanh(Whh·hₜ₋₁ + Wxh·xₜ + bh) combines the current input with the previous hidden state. This gives the RNN a form of memory that enables it to process sequential data like text, time series, and audio.

What is the vanishing gradient problem in RNNs?

During backpropagation through time, the gradient at early time steps must flow through the chain of hidden state updates. Each step multiplies the gradient by the recurrent weight matrix Whh and the tanh derivative (1 − tanh²), which is between 0 and 1. Over many time steps this repeated multiplication causes the gradient to shrink exponentially — vanishing to near zero. The consequence is that the network cannot learn dependencies between events that are many time steps apart. LSTM solves this by introducing a cell state with additive updates that create near-direct gradient paths.

What are the three gates in an LSTM and what does each do?

The forget gate (fₜ = σ(Wf·[hₜ₋₁, xₜ] + bf)) decides what to erase from the cell state — values near 0 forget, values near 1 remember. The input gate (iₜ) decides how much of the new candidate cell state (c̃ₜ = tanh(Wc·[hₜ₋₁, xₜ])) to write into the cell state. The output gate (oₜ) decides what portion of the cell state to expose as the hidden state hₜ = oₜ ⊙ tanh(cₜ). Together they allow the LSTM to selectively read, write, and reset memory.

### Intermediate Level

Why does the LSTM cell state solve the vanishing gradient problem?

The cell state update is additive: cₜ = fₜ ⊙ cₜ₋₁ + iₜ ⊙ c̃ₜ. The gradient of the loss with respect to cₜ₋₁ is simply fₜ — multiplication by the forget gate value. If the forget gate learns to stay near 1 for a particular memory position (meaning "keep this information"), the gradient flows back essentially unchanged. This is fundamentally different from the vanilla RNN where the gradient is multiplied by Whh and tanh derivative at every step. The additive structure of the cell state creates a "gradient highway" — Hochreiter called it the "constant error carousel."

What is the difference between LSTM and GRU? When would you choose one over the other?

GRU simplifies LSTM by merging the cell state and hidden state into a single hidden state, and combining the forget and input gates into a single update gate zₜ. GRU has approximately 25% fewer parameters and typically trains faster. Empirically both perform similarly across most tasks. Choose LSTM when you have large amounts of data (more parameters can be trained reliably), when you need the cell state and hidden state to carry different types of information, or for very long sequences. Choose GRU for faster training, smaller datasets, or when you want simpler gradient flow and fewer hyperparameters to tune.

What is the information bottleneck problem in Seq2Seq models and how is it solved?

In a basic Seq2Seq model, the encoder must compress the entire source sequence into a fixed-size context vector (the final hidden state h_n, c_n). For long sequences this is an extremely tight bottleneck — a vector of 256 or 512 dimensions cannot faithfully represent a 200-word sentence. The decoder must reconstruct the entire output from this single vector. Performance degrades significantly on long sequences. The solution is the attention mechanism — instead of forcing the encoder into a fixed bottleneck, attention allows the decoder to selectively look at all encoder hidden states at each decoding step, learning which source positions are most relevant for each output token.

### Advanced Level

Derive the BPTT gradient and explain why truncated BPTT is used in practice.

In standard BPTT, the gradient of the loss at time T with respect to the hidden state at time 1 requires multiplying the Jacobians of all intermediate steps: ∂L/∂h₁ = (∂L/∂hₜ) · ∏ₖ₌₂ᵀ (∂hₖ/∂hₖ₋₁). Each Jacobian ∂hₖ/∂hₖ₋₁ = Whh · diag(1 − tanh²(zₖ)). With T=1000 steps, this product involves 1000 matrix multiplications — computationally expensive and numerically unstable. Truncated BPTT limits the backward pass to a fixed window of k steps rather than propagating all the way to step 1. This approximates the true gradient but is computationally tractable, and for most practical dependencies that matter within a local window, it is sufficient. PyTorch's detach() is used to cut the computational graph at the truncation boundary.

Explain how the forget gate in LSTM enables the model to learn when to reset its memory, and give an example.

The forget gate fₜ = σ(Wf·[hₜ₋₁, xₜ] + bf) is a learned function of both the previous hidden state and the current input. During training, the model learns that certain input patterns should trigger near-zero forget gates — effectively clearing memory — and others should trigger near-one forget gates — preserving memory. A concrete example: in a language model, when the model encounters the start of a new sentence (period followed by capitalization), the forget gate for subject-related memory positions should fire near 0, resetting the subject entity since a new sentence will have a new subject. When the model reads "The cat that the dog chased..." it should remember "cat" (keep forget gate near 1) across the relative clause until it reaches the main verb "climbed." The forget gate is the mechanism by which LSTMs learn these context-dependent memory policies.

### Practical Exercises

Exercise 1: Implement a character-level language model using a 2-layer LSTM in PyTorch. Train it on a text file of your choice (Shakespeare, Python code, etc.). Generate novel text by sampling from the model's predictions. Visualize how perplexity decreases during training.

Exercise 2: Build a Named Entity Recognition (NER) tagger using a Bidirectional LSTM with a CRF layer on top. Train on the CoNLL-2003 dataset or a synthetic NER dataset. Evaluate with precision, recall, and F1 per entity type.

Exercise 3: Demonstrate the vanishing gradient problem empirically. Train a vanilla RNN and an LSTM on a long-range dependency task (e.g., remember a token from position 1 and use it to make a decision at position 100). Plot accuracy vs. sequence length for both models.

Exercise 4: Implement attention mechanism (simple dot-product attention) on top of a Seq2Seq LSTM. Compare translation quality (BLEU score) with and without attention on a simple translation dataset. Visualize the attention weights as a heatmap.

Exercise 5: Build a multi-step time series forecaster using GRU for electricity demand prediction. Feature engineer lag features, rolling means, and calendar features. Compare GRU vs ARIMA vs Linear Regression on the same dataset using RMSE and MAPE.

### Mini Project: LSTM Sentiment Analysis System

```py
# lstm_sentiment.py
# Complete sentiment analysis system using Bidirectional LSTM
# with preprocessing, training, evaluation, and inference

import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import Dataset, DataLoader
import numpy as np
import re
import time
from collections import Counter
import matplotlib.pyplot as plt
from sklearn.metrics import classification_report, confusion_matrix
import warnings
warnings.filterwarnings("ignore")


# -------------------------------------------------------
# 1. TEXT PREPROCESSING
# -------------------------------------------------------
class TextPreprocessor:
    """Tokenization and vocabulary building."""

    def __init__(self, max_vocab=20000, min_freq=2):
        self.max_vocab = max_vocab
        self.min_freq  = min_freq
        self.word2idx  = {"<PAD>": 0, "<UNK>": 1, "<SOS>": 2, "<EOS>": 3}
        self.idx2word  = {v: k for k, v in self.word2idx.items()}
        self.vocab_size = len(self.word2idx)

    def tokenize(self, text):
        """Simple regex tokenizer."""
        text = text.lower().strip()
        text = re.sub(r"[^a-zA-Z0-9\s!?.,']", " ", text)
        return text.split()

    def build_vocab(self, texts):
        """Build vocabulary from training texts."""
        counter = Counter()
        for text in texts:
            counter.update(self.tokenize(text))

        # Keep only frequent words up to max_vocab
        frequent = [(w, c) for w, c in counter.most_common()
                    if c >= self.min_freq][:self.max_vocab - 4]

        for word, _ in frequent:
            idx = len(self.word2idx)
            self.word2idx[idx] = idx
            self.word2idx[word]= idx
            self.idx2word[idx] = word

        self.vocab_size = len(self.word2idx)
        print(f"  Vocabulary size: {self.vocab_size:,}")
        return self

    def encode(self, text, max_len=200):
        """Convert text to padded tensor of indices."""
        tokens  = self.tokenize(text)[:max_len]
        indices = [self.word2idx.get(t, 1) for t in tokens]  # 1 = <UNK>
        length  = len(indices)

        # Pad to max_len
        indices += [0] * (max_len - len(indices))   # 0 = <PAD>
        return indices, length


# -------------------------------------------------------
# 2. DATASET
# -------------------------------------------------------
class SentimentDataset(Dataset):
    """
    Sentiment analysis dataset.
    Uses synthetic data — replace with IMDB or SST in practice.
    """

    def __init__(self, texts, labels, preprocessor, max_len=200):
        self.preprocessor = preprocessor
        self.max_len      = max_len
        self.data         = []

        for text, label in zip(texts, labels):
            indices, length = preprocessor.encode(text, max_len)
            self.data.append((
                torch.LongTensor(indices),
                torch.tensor(length, dtype=torch.long),
                torch.tensor(label, dtype=torch.long)
            ))

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx):
        return self.data[idx]


def generate_synthetic_data(n=2000, seed=42):
    """Generate synthetic sentiment data."""
    np.random.seed(seed)

    positive_words = [
        "excellent", "amazing", "fantastic", "wonderful", "great",
        "brilliant", "superb", "outstanding", "perfect", "love",
        "enjoyed", "recommend", "best", "incredible", "awesome"
    ]
    negative_words = [
        "terrible", "awful", "horrible", "dreadful", "worst",
        "boring", "disappointed", "waste", "bad", "poor",
        "hated", "disappointing", "dull", "mediocre", "trash"
    ]
    neutral_words  = [
        "the", "a", "movie", "film", "story", "character",
        "plot", "scene", "acting", "director", "watched",
        "time", "was", "it", "this", "had", "with", "for"
    ]

    texts, labels = [], []
    for _ in range(n // 2):
        # Positive reviews
        pos_w = np.random.choice(positive_words,
                                  np.random.randint(3, 8), replace=True)
        neu_w = np.random.choice(neutral_words,
                                  np.random.randint(10, 20), replace=True)
        words = np.concatenate([pos_w, neu_w])
        np.random.shuffle(words)
        texts.append(" ".join(words))
        labels.append(1)

        # Negative reviews
        neg_w = np.random.choice(negative_words,
                                  np.random.randint(3, 8), replace=True)
        neu_w = np.random.choice(neutral_words,
                                  np.random.randint(10, 20), replace=True)
        words = np.concatenate([neg_w, neu_w])
        np.random.shuffle(words)
        texts.append(" ".join(words))
        labels.append(0)

    return texts, labels


# -------------------------------------------------------
# 3. MODEL
# -------------------------------------------------------
class BiLSTMSentiment(nn.Module):
    """
    Bidirectional LSTM for Sentiment Analysis.
    Production-grade architecture with:
    - Pre-trained embedding support
    - Packed sequence handling
    - Layer normalization
    - Multiple pooling strategies
    """

    def __init__(self, vocab_size, embed_dim=128, hidden_size=256,
                 n_layers=2, n_classes=2, dropout=0.4):
        super().__init__()

        self.embedding  = nn.Embedding(vocab_size, embed_dim, padding_idx=0)
        self.embed_drop = nn.Dropout(dropout)

        self.bilstm = nn.LSTM(
            input_size=embed_dim,
            hidden_size=hidden_size,
            num_layers=n_layers,
            batch_first=True,
            dropout=dropout if n_layers > 1 else 0,
            bidirectional=True
        )

        lstm_dim = hidden_size * 2   # Bidirectional

        # Layer normalization after LSTM
        self.layer_norm = nn.LayerNorm(lstm_dim)

        # Classifier head
        self.classifier = nn.Sequential(
            nn.Linear(lstm_dim * 2, hidden_size),  # *2: mean + max pooling
            nn.LayerNorm(hidden_size),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_size, n_classes)
        )

    def forward(self, x, lengths):
        # Embed
        embedded = self.embed_drop(self.embedding(x))

        # Pack for efficiency with variable lengths
        packed = nn.utils.rnn.pack_padded_sequence(
            embedded, lengths.cpu(),
            batch_first=True, enforce_sorted=False
        )
        packed_output, (h_n, _) = self.bilstm(packed)
        output, _ = nn.utils.rnn.pad_packed_sequence(
            packed_output, batch_first=True
        )   # (batch, seq, hidden*2)

        output = self.layer_norm(output)

        # Pooling: combine mean and max for richer representation
        # Mask padding positions
        mask = (x != 0).unsqueeze(-1).float()  # (batch, seq, 1)
        mean_pool = (output * mask).sum(dim=1) / mask.sum(dim=1).clamp(min=1)
        max_pool, _ = (output + (1 - mask) * -1e9).max(dim=1)

        # Concatenate pooling strategies
        pooled  = torch.cat([mean_pool, max_pool], dim=1)
        logits  = self.classifier(pooled)

        return logits


# -------------------------------------------------------
# 4. TRAINING
# -------------------------------------------------------
class SentimentTrainer:
    """Complete training pipeline."""

    def __init__(self, model, device, lr=1e-3, weight_decay=1e-4):
        self.model     = model.to(device)
        self.device    = device
        self.optimizer = optim.AdamW(model.parameters(),
                                      lr=lr,
                                      weight_decay=weight_decay)
        self.criterion = nn.CrossEntropyLoss()
        self.scheduler = optim.lr_scheduler.CosineAnnealingLR(
            self.optimizer, T_max=20, eta_min=1e-5
        )
        self.history   = {"train_loss": [], "val_loss": [],
                           "train_acc": [],  "val_acc": []}

    def _run_epoch(self, loader, training=True):
        self.model.train(training)
        total_loss, correct, total = 0.0, 0, 0

        with torch.set_grad_enabled(training):
            for x, lengths, y in loader:
                x       = x.to(self.device)
                lengths = lengths.to(self.device)
                y       = y.to(self.device)

                if training:
                    self.optimizer.zero_grad()

                logits = self.model(x, lengths)
                loss   = self.criterion(logits, y)

                if training:
                    loss.backward()
                    nn.utils.clip_grad_norm_(
                        self.model.parameters(), max_norm=1.0
                    )
                    self.optimizer.step()

                total_loss += loss.item() * y.size(0)
                correct    += (logits.argmax(dim=1) == y).sum().item()
                total      += y.size(0)

        return total_loss / total, correct / total

    def train(self, train_loader, val_loader, n_epochs=20):
        best_val_acc = 0.0
        best_weights = None

        print(f"\n{'='*60}")
        print(f"  TRAINING BiLSTM SENTIMENT CLASSIFIER")
        print(f"{'='*60}")
        print(f"\n{'Epoch':>6} {'Train Loss':>11} {'Train Acc':>10} "
              f"{'Val Loss':>10} {'Val Acc':>9} {'LR':>10}")
        print("-" * 65)

        for epoch in range(1, n_epochs + 1):
            t0 = time.time()

            train_loss, train_acc = self._run_epoch(train_loader, True)
            val_loss,   val_acc   = self._run_epoch(val_loader,   False)

            self.scheduler.step()
            elapsed = time.time() - t0

            self.history["train_loss"].append(train_loss)
            self.history["train_acc"].append(train_acc)
            self.history["val_loss"].append(val_loss)
            self.history["val_acc"].append(val_acc)

            if val_acc > best_val_acc:
                best_val_acc = val_acc
                import copy
                best_weights = copy.deepcopy(self.model.state_dict())
                flag = " ★"
            else:
                flag = ""

            lr = self.optimizer.param_groups[0]["lr"]
            print(f"{epoch:>6} {train_loss:>11.4f} {train_acc:>10.4f} "
                  f"{val_loss:>10.4f} {val_acc:>9.4f} "
                  f"{lr:>10.6f}{flag}")

        # Restore best weights
        if best_weights is not None:
            self.model.load_state_dict(best_weights)
            print(f"\n  Restored best model (val_acc = {best_val_acc:.4f})")

    def plot_history(self):
        fig, axes = plt.subplots(1, 2, figsize=(12, 4))

        axes[0].plot(self.history["train_loss"], "b-", label="Train")
        axes[0].plot(self.history["val_loss"],   "r-", label="Val")
        axes[0].set_xlabel("Epoch")
        axes[0].set_ylabel("Cross-Entropy Loss")
        axes[0].set_title("Training History — Loss")
        axes[0].legend()
        axes[0].grid(True, alpha=0.3)

        axes[1].plot(self.history["train_acc"], "b-", label="Train")
        axes[1].plot(self.history["val_acc"],   "r-", label="Val")
        axes[1].set_xlabel("Epoch")
        axes[1].set_ylabel("Accuracy")
        axes[1].set_title("Training History — Accuracy")
        axes[1].legend()
        axes[1].grid(True, alpha=0.3)

        plt.tight_layout()
        plt.savefig("lstm_training_history.png", dpi=150)
        plt.show()
        print("Training history saved.")


# -------------------------------------------------------
# 5. INFERENCE
# -------------------------------------------------------
class SentimentInference:
    """Real-time prediction with confidence."""

    def __init__(self, model, preprocessor, device, max_len=200):
        self.model         = model
        self.preprocessor  = preprocessor
        self.device        = device
        self.max_len       = max_len
        self.label_names   = ["Negative", "Positive"]

    @torch.no_grad()
    def predict(self, text):
        self.model.eval()
        indices, length = self.preprocessor.encode(text, self.max_len)
        x      = torch.LongTensor(indices).unsqueeze(0).to(self.device)
        length = torch.tensor([length])

        logits = self.model(x, length)
        probs  = torch.softmax(logits, dim=1)[0].cpu().numpy()
        pred   = probs.argmax()

        return {
            "text":       text,
            "prediction": self.label_names[pred],
            "confidence": float(probs[pred]),
            "probabilities": {
                "Negative": float(probs[0]),
                "Positive": float(probs[1])
            }
        }

    def predict_batch(self, texts):
        return [self.predict(t) for t in texts]

    def print_result(self, result):
        conf_bar = "█" * int(result["confidence"] * 20)
        emoji    = "😊" if result["prediction"] == "Positive" else "😞"
        print(f"\n  Text: '{result['text'][:60]}...'")
        print(f"  {emoji} Prediction: {result['prediction']} "
              f"({result['confidence']:.4f}) {conf_bar}")
        print(f"     P(Negative) = {result['probabilities']['Negative']:.4f}")
        print(f"     P(Positive) = {result['probabilities']['Positive']:.4f}")


# -------------------------------------------------------
# 6. MAIN
# -------------------------------------------------------
def main():
    device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
    print(f"Device: {device}")

    # Generate data
    print("\n[1/5] Generating dataset...")
    texts, labels = generate_synthetic_data(n=4000)
    n_train = int(0.7 * len(texts))
    n_val   = int(0.15 * len(texts))

    train_texts  = texts[:n_train]
    train_labels = labels[:n_train]
    val_texts    = texts[n_train:n_train+n_val]
    val_labels   = labels[n_train:n_train+n_val]
    test_texts   = texts[n_train+n_val:]
    test_labels  = labels[n_train+n_val:]

    # Preprocessing
    print("\n[2/5] Building vocabulary...")
    preprocessor = TextPreprocessor(max_vocab=10000, min_freq=1)
    preprocessor.build_vocab(train_texts)

    # Datasets
    print("\n[3/5] Creating datasets...")
    train_ds = SentimentDataset(train_texts, train_labels,
                                 preprocessor, max_len=100)
    val_ds   = SentimentDataset(val_texts,   val_labels,
                                 preprocessor, max_len=100)
    test_ds  = SentimentDataset(test_texts,  test_labels,
                                 preprocessor, max_len=100)

    train_loader = DataLoader(train_ds, batch_size=64,
                               shuffle=True,  num_workers=0)
    val_loader   = DataLoader(val_ds,   batch_size=128,
                               shuffle=False, num_workers=0)
    test_loader  = DataLoader(test_ds,  batch_size=128,
                               shuffle=False, num_workers=0)

    # Model
    print("\n[4/5] Building model...")
    model = BiLSTMSentiment(
        vocab_size=preprocessor.vocab_size,
        embed_dim=128, hidden_size=128,
        n_layers=2, n_classes=2, dropout=0.4
    )

    n_params = sum(p.numel() for p in model.parameters() if p.requires_grad)
    print(f"  Trainable parameters: {n_params:,}")

    # Train
    trainer = SentimentTrainer(model, device, lr=1e-3)
    trainer.train(train_loader, val_loader, n_epochs=20)
    trainer.plot_history()

    # Final test evaluation
    print("\n[5/5] Final Test Evaluation:")
    test_loss, test_acc = trainer._run_epoch(test_loader, False)
    print(f"  Test Accuracy: {test_acc:.4f}")
    print(f"  Test Loss:     {test_loss:.4f}")

    # Inference demo
    print(f"\n{'='*60}")
    print(f"  INFERENCE DEMO")
    print(f"{'='*60}")

    inference = SentimentInference(model, preprocessor, device)

    test_reviews = [
        "This movie was absolutely fantastic and amazing I loved every moment",
        "Terrible waste of time horrible acting worst film ever made",
        "The film was quite good with excellent performances throughout",
        "Boring and disappointing I hated every scene of this awful movie",
        "Outstanding brilliant masterpiece one of the best films ever"
    ]

    for review in test_reviews:
        result = inference.predict(review)
        inference.print_result(result)


if __name__ == "__main__":
    main()
```

### Chapter Summary

- Feedforward networks cannot handle sequential data — they have no memory, cannot process variable-length sequences, and do not share parameters across time positions

- Vanilla RNNs maintain a hidden state hₜ = tanh(Whh·hₜ₋₁ + Wxh·xₜ + bh) that is updated at each time step using the same shared weights

- The vanishing gradient problem arises because BPTT multiplies gradients by Whh and tanh derivatives repeatedly — gradients shrink exponentially over long sequences, preventing the model from learning long-range dependencies

- LSTM solves the vanishing gradient problem through an additive cell state update cₜ = fₜ⊙cₜ₋₁ + iₜ⊙c̃ₜ — if the forget gate stays near 1, gradients flow back essentially unmodified

- LSTM has three gates: forget (what to erase), input (what to write), output (what to expose) — plus a separate cell state that acts as long-term memory

- GRU simplifies LSTM with two gates (update and reset) and a single hidden state — approximately 25% fewer parameters with similar performance on most tasks

- Bidirectional RNNs process sequences in both directions and concatenate the results — providing full context at every position — but cannot be used for autoregressive generation

- Stacked/deep RNNs have multiple layers where lower layers learn local patterns and higher layers learn abstract patterns

- Seq2Seq encoder-decoder models compress the source into a context vector (bottleneck) — the attention mechanism was invented to solve the information bottleneck problem this creates

- Always clip gradients in RNN training; always use model.eval() and torch.no_grad() during inference

### Cheat Sheet

# PyTorch RNN/LSTM/GRU
import torch.nn as nn

# Vanilla RNN
rnn = nn.RNN(input_size, hidden_size, num_layers=2,
             batch_first=True, dropout=0.3)
output, h_n = rnn(x)       # output: (B, T, H), h_n: (L, B, H)

# LSTM
lstm = nn.LSTM(input_size, hidden_size, num_layers=2,
               batch_first=True, dropout=0.3,
               bidirectional=False)
output, (h_n, c_n) = lstm(x)

# Bidirectional LSTM
bilstm = nn.LSTM(input_size, hidden_size, num_layers=2,
                  batch_first=True, bidirectional=True)
output, (h_n, c_n) = bilstm(x)
# output: (B, T, H*2); h_n: (L*2, B, H)

# GRU
gru = nn.GRU(input_size, hidden_size, num_layers=2,
              batch_first=True, dropout=0.3)
output, h_n = gru(x)

# Critical training steps
loss.backward()
nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0)  # CLIP FIRST
optimizer.step()

# Variable-length sequences
packed = nn.utils.rnn.pack_padded_sequence(
    embedded, lengths.cpu(), batch_first=True, enforce_sorted=False
)
output, (h_n, c_n) = lstm(packed)
output, _ = nn.utils.rnn.pad_packed_sequence(output, batch_first=True)

# LSTM equations
# fₜ = σ(Wf·[h,x] + bf)           Forget gate
# iₜ = σ(Wi·[h,x] + bi)           Input gate
# c̃ₜ = tanh(Wc·[h,x] + bc)        Candidate
# cₜ = fₜ⊙cₜ₋₁ + iₜ⊙c̃ₜ           Cell update (ADDITIVE)
# oₜ = σ(Wo·[h,x] + bo)           Output gate
# hₜ = oₜ⊙tanh(cₜ)               Hidden state

# GRU equations
# zₜ = σ(Wz·[h,x] + bz)           Update gate
# rₜ = σ(Wr·[h,x] + br)           Reset gate
# h̃ₜ = tanh(W·[r⊙h, x] + b)      Candidate
# hₜ = (1-z)⊙hₜ₋₁ + z⊙h̃ₜ        Hidden update

### Revision Notes

- RNN: hₜ = tanh(Whh·hₜ₋₁ + Wxh·xₜ + bh) — shared weights across all time steps

- Vanishing gradient: repeated multiplication by Whh × tanh' → exponential decay over time

- LSTM fix: additive cell state cₜ = fₜ⊙cₜ₋₁ + iₜ⊙c̃ₜ — gradient highway through time

- LSTM gates: forget (erase), input (write), output (read from cell to hidden)

- GRU: 2 gates (update, reset), single state, ~75% of LSTM params, similar performance

- Bidirectional: full context → use for encoding only, not generation

- Stacked: deeper = more abstract features; lower layers = local patterns

- Always clip gradients before optimizer step

- Seq2Seq bottleneck problem → solved by attention (Chapter 58)

- Many-to-one: use h_n[-1]; Many-to-many: use full output sequence

### Further Reading

- Hochreiter & Schmidhuber (1997) — Original LSTM Paper: https://www.bioinf.jku.at/publications/older/2604.pdf

- Cho et al. (2014) — GRU Paper: https://arxiv.org/abs/1406.1078

- Karpathy — The Unreasonable Effectiveness of RNNs: http://karpathy.github.io/2015/05/21/rnn-effectiveness/

- Colah's Blog — Understanding LSTMs: https://colah.github.io/posts/2015-08-Understanding-LSTMs/

- PyTorch RNN Tutorial: https://pytorch.org/tutorials/intermediate/char_rnn_classification_tutorial.html

### Assignment

Build a Complete Sequence Modeling System that:

- Implements all three architectures — VPanilla RNN, LSTM, GRU — using the same training infrastructure and hyperparameters

- Trains all three on two tasks: sentiment classification (many-to-one) and a time series forecasting benchmark

- Plots learning curves, convergence speed, and final performance for all three on the same axes

- Implements gradient norm tracking across training — plots how gradient norms evolve and demonstrates the effect of gradient clipping vs no clipping

- Builds a bidirectional LSTM NER tagger and evaluates with per-entity F1 scores

- Implements a basic Seq2Seq model with teacher forcing and demonstrates the effect of teacher forcing ratio on training stability

- Produces a comparison report: parameters, training time per epoch, final accuracy, and inference latency for all architectures

CHECKPOINT: Current Position: art 8 → Chapter 56 Complete Next: Part 8 → Chapter 57: Autoencoders and Generative Models

Type "Continue" to proceed to Chapter 57.

