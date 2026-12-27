---
lesson_id: AIML-ENGINEER-CH05-L04
title: "PyTorch Fundamentals"
chapter_id: AIML-ENGINEER-CH05
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 54
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-52-pytorch-fundamentals"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# PyTorch Fundamentals

### Learning Objectives

By the end of this chapter you will be able to:

- Understand PyTorch's design philosophy and how it differs from TensorFlow

- Create, manipulate, and operate on tensors with full confidence

- Understand autograd and automatic differentiation at the mathematical level

- Build neural networks using torch.nn module professionally

- Create custom datasets and efficient data loaders

- Write the complete manual training loop from scratch

- Use PyTorch Lightning to eliminate boilerplate

- Save, load, and manage model checkpoints

- Train models on GPU and understand device management

- Apply PyTorch patterns used in real production ML systems

### Introduction

PyTorch is the dominant deep learning framework in 2026. It powers the majority of AI research papers, is the framework of choice at most AI companies, and is the foundation of HuggingFace Transformers, which means every LLM you fine-tune or deploy is PyTorch underneath.

The reason PyTorch won the framework wars is simple: it thinks like Python. Tensors behave like NumPy arrays. The training loop is just Python code. Debugging works with standard Python debuggers. There is no static computation graph to compile before you can see what your model is doing.

This chapter builds your PyTorch skills from the ground up — from tensor creation to distributed training concepts. Every concept is shown at the right level of depth: not just how to call an API, but why it works the way it does and how it connects to the mathematics of deep learning.

### 53.1 PyTorch vs TensorFlow

Before diving into code, understanding the philosophical differences helps you reason about when and why you use PyTorch.

PyTorch                   TensorFlow 2.x
────────────────────────────────────────────────────────────────────
Computation Graph   Dynamic (eager)           Dynamic (eager, default)
                                              Static (tf.function)
Debugging           Standard Python debugger  Harder inside tf.function
Research Use        Dominant (>80% of papers) Minority
Industry Use        Growing rapidly           Strong (Google ecosystem)
Mobile/Edge         TorchScript / ExecuTorch  TFLite
Serving             TorchServe                TF Serving
LLM Ecosystem       HuggingFace (PyTorch)     Some HF support
Syntax Feel         Pythonic, NumPy-like       More boilerplate
Custom Ops          Straightforward           Complex
2026 Job Market     More PyTorch roles        TF roles declining

The key difference: PyTorch uses a define-by-run (dynamic) computation graph. The graph is built as your code executes, not before. This makes it natural to use Python control flow (if statements, loops) inside your models.

### 53.2 Tensors and Autograd

### What is a Tensor?

A tensor is the fundamental data structure in PyTorch — a multi-dimensional array that can live on CPU or GPU and can track gradients for automatic differentiation.

```py
import torch
import numpy as np

# ── Tensor creation ───────────────────────────────────────────────
# From Python data
scalar = torch.tensor(3.14)                    # 0-D tensor (scalar)
vector = torch.tensor([1.0, 2.0, 3.0])        # 1-D tensor
matrix = torch.tensor([[1, 2, 3],
                        [4, 5, 6]])            # 2-D tensor
cube   = torch.tensor([[[1,2],[3,4]],
                        [[5,6],[7,8]]])         # 3-D tensor

print(f"Scalar: {scalar}           shape: {scalar.shape}")
print(f"Vector: {vector}    shape: {vector.shape}")
print(f"Matrix shape: {matrix.shape}")
print(f"Cube   shape: {cube.shape}")
print(f"Cube ndim:    {cube.ndim}")

# ── Factory functions ─────────────────────────────────────────────
zeros   = torch.zeros(3, 4)           # 3×4 zeros
ones    = torch.ones(2, 3, 4)         # 2×3×4 ones
rand    = torch.rand(3, 3)            # uniform [0,1)
randn   = torch.randn(3, 3)           # standard normal N(0,1)
eye     = torch.eye(4)                # 4×4 identity matrix
arange  = torch.arange(0, 10, 2)     # [0,2,4,6,8]
linspace = torch.linspace(0, 1, 5)   # [0, 0.25, 0.5, 0.75, 1.0]
full    = torch.full((3, 3), 7.0)     # 3×3 filled with 7.0

# ── Like functions (same shape as existing tensor) ────────────────
x = torch.randn(3, 4)
zeros_like = torch.zeros_like(x)      # 3×4 zeros, same dtype/device
ones_like  = torch.ones_like(x)
rand_like  = torch.rand_like(x)

# ── Data types ────────────────────────────────────────────────────
print("\n--- Data Types ---")
float32 = torch.tensor([1.0, 2.0], dtype=torch.float32)  # default for NNs
float64 = torch.tensor([1.0, 2.0], dtype=torch.float64)
int32   = torch.tensor([1, 2, 3],  dtype=torch.int32)
int64   = torch.tensor([1, 2, 3],  dtype=torch.int64)   # default for ints
bool_t  = torch.tensor([True, False, True], dtype=torch.bool)
half    = torch.tensor([1.0], dtype=torch.float16)       # mixed precision

print(f"float32: {float32.dtype}")
print(f"int64:   {int64.dtype}")

# Type casting
x = torch.tensor([1, 2, 3], dtype=torch.int64)
x_float = x.float()           # → float32
x_half  = x.half()            # → float16
x_int   = x_float.int()       # → int32
x_cast  = x.to(torch.float32) # explicit cast

# ── From/To NumPy ─────────────────────────────────────────────────
# PyTorch tensor ↔ NumPy array (share memory on CPU!)
np_array   = np.array([1.0, 2.0, 3.0])
pt_tensor  = torch.from_numpy(np_array)   # shares memory!
back_to_np = pt_tensor.numpy()            # shares memory!

np_array[0] = 999
print(f"\nShared memory demo:")
print(f"np_array:  {np_array}")
print(f"pt_tensor: {pt_tensor}")   # Also changed — same memory!

# To safely convert without sharing:
pt_copy = torch.tensor(np_array.copy())
```

### Tensor Operations

```py
import torch

a = torch.tensor([[1.0, 2.0, 3.0],
                   [4.0, 5.0, 6.0]])
b = torch.tensor([[7.0, 8.0, 9.0],
                   [10., 11., 12.]])

# ── Element-wise operations ───────────────────────────────────────
print("Element-wise:")
print(a + b)            # addition
print(a - b)            # subtraction
print(a * b)            # element-wise multiplication (NOT matrix mult)
print(a / b)            # element-wise division
print(a ** 2)           # element-wise power
print(torch.sqrt(a))    # element-wise sqrt
print(torch.exp(a))     # element-wise exp
print(torch.log(a))     # element-wise natural log

# In-place operations (trailing underscore = in-place)
x = torch.ones(3)
x.add_(2)     # x = x + 2  (in-place)
x.mul_(3)     # x = x * 3  (in-place)
print(f"\nIn-place: {x}")   # [9, 9, 9]

# ── Matrix operations ─────────────────────────────────────────────
print("\nMatrix operations:")
A = torch.randn(3, 4)
B = torch.randn(4, 5)

# Matrix multiplication
C = torch.mm(A, B)          # 3×4 @ 4×5 → 3×5 (2D only)
C = A @ B                   # same, @ operator
C = torch.matmul(A, B)      # generalizes to batched matmul

# Batched matrix multiplication
batch_A = torch.randn(32, 3, 4)   # batch of 32 matrices
batch_B = torch.randn(32, 4, 5)   # batch of 32 matrices
batch_C = torch.bmm(batch_A, batch_B)  # 32×3×5
batch_C = batch_A @ batch_B             # same, preferred

print(f"A shape: {A.shape}, B shape: {B.shape}")
print(f"A @ B shape: {C.shape}")
print(f"Batched: {batch_C.shape}")

# Dot product (1D tensors)
u = torch.tensor([1.0, 2.0, 3.0])
v = torch.tensor([4.0, 5.0, 6.0])
print(f"\nDot product: {torch.dot(u, v)}")   # 32.0

# Transpose
print(f"\nA.T shape: {A.T.shape}")            # 4×3
print(f"A.transpose(0,1) shape: {A.transpose(0,1).shape}")

# ── Reduction operations ──────────────────────────────────────────
x = torch.tensor([[1.0, 2.0, 3.0],
                   [4.0, 5.0, 6.0]])

print("\nReductions:")
print(f"sum:        {x.sum()}")                # sum all
print(f"sum dim=0:  {x.sum(dim=0)}")           # sum along rows → [5,7,9]
print(f"sum dim=1:  {x.sum(dim=1)}")           # sum along cols → [6,15]
print(f"mean:       {x.mean()}")
print(f"mean dim=0: {x.mean(dim=0)}")
print(f"max:        {x.max()}")
print(f"max dim=0:  {x.max(dim=0)}")           # returns (values, indices)
print(f"argmax:     {x.argmax()}")             # flat index of max
print(f"argmax d=1: {x.argmax(dim=1)}")        # per-row argmax
print(f"std:        {x.std()}")
print(f"norm:       {x.norm()}")               # Frobenius norm

# keepdim — keep the reduced dimension
print(f"\nKeep dim:")
print(f"sum keepdim: {x.sum(dim=1, keepdim=True).shape}")  # [2,1] not [2]
```

### Tensor Indexing and Reshaping

```py
import torch

x = torch.arange(24).float().reshape(2, 3, 4)
print(f"Shape: {x.shape}")
print(x)

# ── Indexing ──────────────────────────────────────────────────────
print("\nIndexing:")
print(x[0])            # First 2D slice → shape [3,4]
print(x[0, 1])         # Row 1 of first slice → shape [4]
print(x[0, 1, 2])      # Scalar: element at [0,1,2]
print(x[0, :, 2])      # Column 2 of first slice
print(x[:, 0, :])      # First row of every slice

# Boolean masking
mask = x > 10
print(f"\nBoolean mask:\n{mask}")
print(f"Elements > 10: {x[mask]}")

# Fancy indexing
idx = torch.tensor([0, 2])
print(f"\nRows 0 and 2: {x[0, idx]}")

# ── Reshaping ─────────────────────────────────────────────────────
x = torch.arange(12).float()

reshaped   = x.reshape(3, 4)          # [12] → [3,4]
reshaped   = x.reshape(3, -1)         # -1 = infer (same result)
viewed     = x.view(2, 6)             # Like reshape but shares memory
                                       # (requires contiguous tensor)
flat       = reshaped.flatten()        # any shape → 1D
flat       = reshaped.view(-1)         # same

squeezed   = reshaped.unsqueeze(0)    # [3,4] → [1,3,4] (add dim)
squeezed2  = reshaped.unsqueeze(-1)   # [3,4] → [3,4,1]
unsqueezed = squeezed.squeeze(0)      # [1,3,4] → [3,4] (remove dim-0)
unsqueezed_all = squeezed.squeeze()   # removes ALL size-1 dims

print(f"\nReshaping:")
print(f"Original: {x.shape}")
print(f"reshape(3,4): {reshaped.shape}")
print(f"unsqueeze(0): {squeezed.shape}")
print(f"squeeze:      {unsqueezed.shape}")

# Permute (reorder dimensions)
x = torch.randn(2, 3, 4)
print(f"\nPermute:")
print(f"Original: {x.shape}")
print(f"permute(0,2,1): {x.permute(0,2,1).shape}")  # [2,4,3]
print(f"permute(2,0,1): {x.permute(2,0,1).shape}")  # [4,2,3]

# Concatenation and stacking
a = torch.randn(2, 3)
b = torch.randn(2, 3)

cat_0  = torch.cat([a, b], dim=0)     # [4,3] — stack along rows
cat_1  = torch.cat([a, b], dim=1)     # [2,6] — stack along cols
stack  = torch.stack([a, b], dim=0)   # [2,2,3] — NEW dimension

print(f"\nCat dim=0: {cat_0.shape}")
print(f"Cat dim=1: {cat_1.shape}")
print(f"Stack:     {stack.shape}")

# Split and chunk
x = torch.randn(6, 4)
chunks  = torch.chunk(x, 3, dim=0)    # 3 equal chunks along dim 0
splits  = torch.split(x, 2, dim=0)    # chunks of size 2 along dim 0
print(f"\nChunks: {[c.shape for c in chunks]}")
```

### Broadcasting

```py
import torch

# Broadcasting rules (same as NumPy):
# 1. If tensors have different ndim, prepend 1s to smaller shape
# 2. Dimensions must be equal OR one of them must be 1

a = torch.tensor([[1.0], [2.0], [3.0]])   # shape [3,1]
b = torch.tensor([[10.0, 20.0, 30.0]])    # shape [1,3]

# Broadcasting: [3,1] + [1,3] → [3,3]
result = a + b
print(f"[3,1] + [1,3] → {result.shape}")
print(result)
# [[11, 21, 31],
#  [12, 22, 32],
#  [13, 23, 33]]

# Common in neural networks: batch operations
batch_input = torch.randn(32, 512)     # 32 samples, 512 features
bias        = torch.randn(512)         # 512 biases

# Broadcasting: [32,512] + [512] → [32,512]
output = batch_input + bias
print(f"\nBatch + bias: {output.shape}")   # [32, 512]

# Layer normalization: normalize each sample independently
mean    = batch_input.mean(dim=1, keepdim=True)   # [32, 1]
std     = batch_input.std(dim=1, keepdim=True)    # [32, 1]
normalized = (batch_input - mean) / (std + 1e-8)  # [32, 512] — broadcast
print(f"Normalized: {normalized.shape}")
```

### Autograd — Automatic Differentiation

This is the heart of PyTorch. Autograd builds a computation graph as your code runs and computes gradients automatically via backpropagation.

```py
import torch

# ── requires_grad ─────────────────────────────────────────────────
# Tensors with requires_grad=True track operations for gradient computation

x = torch.tensor(3.0, requires_grad=True)
y = x ** 2 + 2 * x + 1     # y = x² + 2x + 1

# Compute gradient dy/dx
y.backward()                # dy/dx = 2x + 2 = 2(3) + 2 = 8

print(f"x = {x}")
print(f"y = x² + 2x + 1 = {y}")
print(f"dy/dx at x=3: {x.grad}")   # 8.0


# ── Multi-variable gradient ───────────────────────────────────────
x = torch.tensor(2.0, requires_grad=True)
w = torch.tensor(3.0, requires_grad=True)
b = torch.tensor(1.0, requires_grad=True)

# y = w*x + b  (simple linear neuron)
y = w * x + b

# Loss = y² (just for demonstration)
loss = y ** 2

loss.backward()

print(f"\nLinear neuron: y = wx + b")
print(f"w={w.data}, x={x.data}, b={b.data}")
print(f"y = {y.data}")
print(f"loss = y² = {loss.data}")
print(f"∂loss/∂w = 2y * x = {w.grad}")    # 2*(3*2+1)*2 = 28
print(f"∂loss/∂x = 2y * w = {x.grad}")    # 2*(3*2+1)*3 = 42
print(f"∂loss/∂b = 2y * 1 = {b.grad}")    # 2*(3*2+1)*1 = 14


# ── The Computation Graph ─────────────────────────────────────────
"""
PyTorch builds a dynamic graph as operations execute:

x (leaf) ─── mul ─── add ─── pow ─── loss
w (leaf) ─┘         │
b (leaf) ────────────┘

Each node stores:
- The operation (grad_fn)
- References to input nodes
- Gradient function for backprop

Calling loss.backward() traverses this graph
in reverse, applying the chain rule at each node.
"""

x = torch.tensor(2.0, requires_grad=True)
w = torch.tensor(3.0, requires_grad=True)
b = torch.tensor(1.0, requires_grad=True)
y = w * x + b

print(f"\nComputation graph:")
print(f"y.grad_fn: {y.grad_fn}")           # AddBackward0
print(f"y.grad_fn inputs: {y.grad_fn.next_functions}")


# ── Gradient accumulation and zeroing ────────────────────────────
# CRITICAL: PyTorch ACCUMULATES gradients
# You must zero gradients before each backward pass

x = torch.tensor(2.0, requires_grad=True)

for step in range(3):
    y    = x ** 2
    y.backward()
    print(f"Step {step}: x.grad = {x.grad}")
    # Step 0: 4.0
    # Step 1: 8.0   ← accumulated! 4 + 4
    # Step 2: 12.0  ← accumulated! 4 + 4 + 4

# Correct pattern: zero gradients each step
x = torch.tensor(2.0, requires_grad=True)
for step in range(3):
    y    = x ** 2
    y.backward()
    print(f"Step {step}: x.grad = {x.grad}")
    x.grad.zero_()    # Zero AFTER using gradient, BEFORE next forward


# ── torch.no_grad() ───────────────────────────────────────────────
# Disable gradient tracking for inference (saves memory and compute)

x = torch.tensor(2.0, requires_grad=True)

# During training: track gradients
y_train = x ** 2
print(f"\nWith grad: {y_train.requires_grad}")     # True

# During inference: don't track
with torch.no_grad():
    y_infer = x ** 2
    print(f"No grad:   {y_infer.requires_grad}")   # False

# Also: detach() removes a tensor from the computation graph
y_detached = (x ** 2).detach()
print(f"Detached:  {y_detached.requires_grad}")    # False


# ── Higher-order gradients ────────────────────────────────────────
# PyTorch supports gradients of gradients (used in MAML, etc.)

x = torch.tensor(2.0, requires_grad=True)
y = x ** 3          # dy/dx = 3x²

# First-order gradient
dy_dx = torch.autograd.grad(y, x, create_graph=True)[0]
print(f"\ndy/dx at x=2:    {dy_dx}")    # 12.0

# Second-order gradient (derivative of derivative)
d2y_dx2 = torch.autograd.grad(dy_dx, x)[0]
print(f"d²y/dx² at x=2:  {d2y_dx2}")  # 12.0 (6x at x=2)
```

### 53.3 torch.nn Module

The torch.nn module provides building blocks for neural networks: layers, loss functions, and containers.

### Building Blocks

```py
import torch
import torch.nn as nn
import torch.nn.functional as F

# ── Linear Layer ──────────────────────────────────────────────────
linear = nn.Linear(in_features=10, out_features=5, bias=True)

print("Linear layer:")
print(f"  Weight shape: {linear.weight.shape}")   # [5, 10]
print(f"  Bias shape:   {linear.bias.shape}")     # [5]
print(f"  Parameters:   {sum(p.numel() for p in linear.parameters())}")

x = torch.randn(4, 10)   # batch of 4 samples, 10 features each
y = linear(x)
print(f"  Input:  {x.shape}")
print(f"  Output: {y.shape}")   # [4, 5]

# Under the hood: y = x @ W.T + b

# ── Activation Functions ──────────────────────────────────────────
x = torch.tensor([-3.0, -1.0, 0.0, 1.0, 3.0])

print("\nActivation functions:")
print(f"ReLU:    {F.relu(x)}")              # max(0, x)
print(f"Sigmoid: {torch.sigmoid(x)}")       # 1/(1+e^-x)
print(f"Tanh:    {torch.tanh(x)}")          # (e^x - e^-x)/(e^x + e^-x)
print(f"GELU:    {F.gelu(x)}")              # x * Φ(x), Φ=normal CDF
print(f"Swish:   {F.silu(x)}")             # x * sigmoid(x)
print(f"Leaky:   {F.leaky_relu(x, 0.1)}")  # max(0.1x, x)

# As nn.Module layers (use inside nn.Sequential)
relu    = nn.ReLU()
sigmoid = nn.Sigmoid()
tanh    = nn.Tanh()
gelu    = nn.GELU()

# ── Normalization Layers ──────────────────────────────────────────
batch_norm  = nn.BatchNorm1d(num_features=64)
layer_norm  = nn.LayerNorm(normalized_shape=64)
group_norm  = nn.GroupNorm(num_groups=8, num_channels=64)

x = torch.randn(32, 64)    # batch=32, features=64
print(f"\nNormalization:")
print(f"BatchNorm1d output: {batch_norm(x).shape}")
print(f"LayerNorm output:   {layer_norm(x).shape}")

# ── Dropout ───────────────────────────────────────────────────────
dropout     = nn.Dropout(p=0.5)    # 50% of neurons zeroed during training
dropout2d   = nn.Dropout2d(p=0.2)  # for CNN feature maps

# CRITICAL: dropout behaves differently in train vs eval mode
x = torch.ones(5)
dropout.train()
print(f"\nDropout (train): {dropout(x)}")   # Some zeros
dropout.eval()
print(f"Dropout (eval):  {dropout(x)}")    # All ones (no dropout at test time)

# ── Embedding Layer ───────────────────────────────────────────────
# Converts integer token IDs to dense vectors
# Used in language models, recommendation systems

vocab_size   = 10000
embed_dim    = 512
embedding    = nn.Embedding(num_embeddings=vocab_size,
                             embedding_dim=embed_dim)

token_ids    = torch.tensor([42, 100, 7, 999])   # batch of 4 tokens
embedded     = embedding(token_ids)
print(f"\nEmbedding:")
print(f"  Token IDs shape:   {token_ids.shape}")
print(f"  Embedding output:  {embedded.shape}")  # [4, 512]

# ── Convolutional Layers ──────────────────────────────────────────
conv1d  = nn.Conv1d(in_channels=1,  out_channels=16, kernel_size=3)
conv2d  = nn.Conv2d(in_channels=3,  out_channels=64, kernel_size=3,
                     padding=1)
conv3d  = nn.Conv3d(in_channels=1,  out_channels=8,  kernel_size=3)

x_2d = torch.randn(1, 3, 224, 224)   # batch=1, channels=3, H=224, W=224
print(f"\nConv2d:")
print(f"  Input:  {x_2d.shape}")
print(f"  Output: {conv2d(x_2d).shape}")   # [1, 64, 224, 224] (padding=1)

# ── Pooling ───────────────────────────────────────────────────────
max_pool  = nn.MaxPool2d(kernel_size=2, stride=2)
avg_pool  = nn.AvgPool2d(kernel_size=2, stride=2)
adapt_avg = nn.AdaptiveAvgPool2d(output_size=(1, 1))  # global avg pool

print(f"\nPooling:")
print(f"  MaxPool:  {max_pool(x_2d).shape}")    # [1, 3, 112, 112]
print(f"  AdaptAvg: {adapt_avg(x_2d).shape}")   # [1, 3, 1, 1]

# ── Recurrent Layers ──────────────────────────────────────────────
lstm  = nn.LSTM(input_size=64, hidden_size=128,
                 num_layers=2, batch_first=True,
                 dropout=0.2, bidirectional=False)
gru   = nn.GRU(input_size=64,  hidden_size=128,
                num_layers=1, batch_first=True)

x_seq = torch.randn(32, 50, 64)   # batch=32, seq_len=50, input_size=64
out, (h, c) = lstm(x_seq)
print(f"\nLSTM:")
print(f"  Input:    {x_seq.shape}")
print(f"  Output:   {out.shape}")    # [32, 50, 128] — all timestep outputs
print(f"  h_n:      {h.shape}")      # [2, 32, 128]  — final hidden state
print(f"  c_n:      {c.shape}")      # [2, 32, 128]  — final cell state
```

### Building Models — Three Approaches

```py
import torch
import torch.nn as nn
import torch.nn.functional as F

# ── Approach 1: nn.Sequential ─────────────────────────────────────
# Best for simple feedforward networks

model_sequential = nn.Sequential(
    nn.Linear(784, 512),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(512, 256),
    nn.ReLU(),
    nn.Dropout(0.3),
    nn.Linear(256, 10)
)

print("Sequential model:")
print(model_sequential)

x = torch.randn(32, 784)
out = model_sequential(x)
print(f"Output shape: {out.shape}")   # [32, 10]

# Named layers in Sequential
model_named = nn.Sequential(
    nn.Linear(784, 512),
    nn.ReLU(),
    nn.BatchNorm1d(512)
)

# OrderedDict for named layers
from collections import OrderedDict

model_ordered = nn.Sequential(OrderedDict([
    ('fc1',   nn.Linear(784, 512)),
    ('relu1', nn.ReLU()),
    ('bn1',   nn.BatchNorm1d(512)),
    ('fc2',   nn.Linear(512, 10)),
]))

print("\nNamed layers:")
print(model_ordered.fc1)   # Access by name


# ── Approach 2: nn.Module subclass ────────────────────────────────
# The professional standard — full flexibility

class MLP(nn.Module):
    """
    Multi-Layer Perceptron with configurable depth and width.
    
    This is the pattern used in EVERY real PyTorch project.
    Always subclass nn.Module and implement __init__ and forward.
    """

    def __init__(self,
                 input_dim: int,
                 hidden_dims: list,
                 output_dim: int,
                 dropout_rate: float = 0.0,
                 activation: str = 'relu'):
        super().__init__()   # ALWAYS call super().__init__()

        self.input_dim    = input_dim
        self.output_dim   = output_dim
        self.dropout_rate = dropout_rate

        # Select activation
        activations = {
            'relu':  nn.ReLU(),
            'gelu':  nn.GELU(),
            'tanh':  nn.Tanh(),
            'swish': nn.SiLU()
        }
        self.activation = activations.get(activation, nn.ReLU())

        # Build layers dynamically
        # nn.ModuleList ensures PyTorch tracks these layers
        layers     = []
        in_dim     = input_dim

        for out_dim in hidden_dims:
            layers.append(nn.Linear(in_dim, out_dim))
            layers.append(nn.LayerNorm(out_dim))
            layers.append(type(self.activation)())
            if dropout_rate > 0:
                layers.append(nn.Dropout(dropout_rate))
            in_dim = out_dim

        layers.append(nn.Linear(in_dim, output_dim))
        self.network = nn.Sequential(*layers)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        """
        Define the forward pass.
        PyTorch calls this when you do model(x).
        Never call forward() directly — always use model(x)
        because __call__ handles hooks and mode switching.
        """
        return self.network(x)

    def count_parameters(self) -> int:
        return sum(p.numel() for p in self.parameters()
                   if p.requires_grad)

    def get_layer_output(self,
                          x: torch.Tensor,
                          layer_idx: int) -> torch.Tensor:
        """Return intermediate layer output for analysis"""
        for i, layer in enumerate(self.network):
            x = layer(x)
            if i == layer_idx:
                return x
        return x


# Instantiate and test
mlp = MLP(input_dim=784,
           hidden_dims=[512, 256, 128],
           output_dim=10,
           dropout_rate=0.3,
           activation='gelu')

print(f"\nMLP architecture:")
print(mlp)
print(f"\nTotal parameters: {mlp.count_parameters():,}")

x = torch.randn(32, 784)
output = mlp(x)
print(f"Output shape: {output.shape}")


# ── Approach 3: Functional API for complex architectures ──────────
class ResidualBlock(nn.Module):
    """
    Residual connection block.
    Core building block of ResNet — skip connection adds input to output.
    
    y = F(x) + x
    
    Why residual connections work:
    - Allow gradients to flow directly through the skip connection
    - Network can learn identity function easily (set F(x) = 0)
    - Enables training of very deep networks (100+ layers)
    """

    def __init__(self, dim: int, dropout: float = 0.1):
        super().__init__()

        self.block = nn.Sequential(
            nn.Linear(dim, dim),
            nn.LayerNorm(dim),
            nn.GELU(),
            nn.Dropout(dropout),
            nn.Linear(dim, dim),
            nn.LayerNorm(dim),
        )
        self.dropout = nn.Dropout(dropout)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # Residual connection: output = F(x) + x
        return self.dropout(self.block(x)) + x


class TransformerBlock(nn.Module):
    """
    Simplified Transformer encoder block.
    Shows how complex architectures are built from nn.Module primitives.
    """

    def __init__(self, d_model: int, n_heads: int,
                 d_ff: int, dropout: float = 0.1):
        super().__init__()

        self.attention = nn.MultiheadAttention(
            embed_dim=d_model,
            num_heads=n_heads,
            dropout=dropout,
            batch_first=True     # Input format: [batch, seq, features]
        )
        self.feed_forward = nn.Sequential(
            nn.Linear(d_model, d_ff),
            nn.GELU(),
            nn.Dropout(dropout),
            nn.Linear(d_ff, d_model),
        )
        self.norm1   = nn.LayerNorm(d_model)
        self.norm2   = nn.LayerNorm(d_model)
        self.dropout = nn.Dropout(dropout)

    def forward(self, x: torch.Tensor,
                mask: torch.Tensor = None) -> torch.Tensor:
        # Self-attention with residual connection + layer norm
        attn_out, _ = self.attention(x, x, x, attn_mask=mask)
        x           = self.norm1(x + self.dropout(attn_out))

        # Feed-forward with residual connection + layer norm
        ff_out = self.feed_forward(x)
        x      = self.norm2(x + self.dropout(ff_out))

        return x


# Test transformer block
d_model   = 512
n_heads   = 8
d_ff      = 2048
batch     = 4
seq_len   = 128

block     = TransformerBlock(d_model, n_heads, d_ff)
x         = torch.randn(batch, seq_len, d_model)
out       = block(x)
print(f"\nTransformer block:")
print(f"  Input:  {x.shape}")
print(f"  Output: {out.shape}")    # Same shape [4, 128, 512]
params = sum(p.numel() for p in block.parameters())
print(f"  Params: {params:,}")
```

### Loss Functions

```py
import torch
import torch.nn as nn

# ── Classification losses ─────────────────────────────────────────
# CrossEntropyLoss = LogSoftmax + NLLLoss
# Input: raw logits (no softmax needed)
# Target: class indices (integers)
ce_loss = nn.CrossEntropyLoss()
logits  = torch.randn(32, 10)       # 32 samples, 10 classes
targets = torch.randint(0, 10, (32,))  # class indices
loss    = ce_loss(logits, targets)
print(f"CrossEntropy loss: {loss.item():.4f}")

# Binary CrossEntropy (with logits — more numerically stable)
bce_loss = nn.BCEWithLogitsLoss()
logits   = torch.randn(32, 1)
targets  = torch.randint(0, 2, (32, 1)).float()
loss     = bce_loss(logits, targets)
print(f"BCEWithLogits loss: {loss.item():.4f}")

# ── Regression losses ─────────────────────────────────────────────
mse_loss  = nn.MSELoss()     # Mean Squared Error
mae_loss  = nn.L1Loss()      # Mean Absolute Error
huber     = nn.HuberLoss()   # Robust to outliers (combo of MSE and MAE)

preds   = torch.randn(32)
targets = torch.randn(32)
print(f"\nMSE:   {mse_loss(preds, targets).item():.4f}")
print(f"MAE:   {mae_loss(preds, targets).item():.4f}")
print(f"Huber: {huber(preds, targets).item():.4f}")

# ── Custom loss function ───────────────────────────────────────────
class FocalLoss(nn.Module):
    """
    Focal Loss — addresses class imbalance in classification.
    Down-weights easy examples so model focuses on hard ones.
    Used in object detection (RetinaNet) and imbalanced NLP tasks.
    
    FL(p) = -alpha * (1-p)^gamma * log(p)
    gamma=0 → standard cross entropy
    gamma=2 → focus on hard examples
    """

    def __init__(self, alpha: float = 1.0, gamma: float = 2.0):
        super().__init__()
        self.alpha = alpha
        self.gamma = gamma

    def forward(self, logits: torch.Tensor,
                targets: torch.Tensor) -> torch.Tensor:
        ce_loss = F.cross_entropy(logits, targets, reduction='none')
        pt      = torch.exp(-ce_loss)                    # probability of correct class
        focal   = self.alpha * (1 - pt) ** self.gamma * ce_loss
        return focal.mean()


# Test focal loss
focal = FocalLoss(alpha=1.0, gamma=2.0)
logits  = torch.randn(32, 10)
targets = torch.randint(0, 10, (32,))
print(f"\nFocal Loss: {focal(logits, targets).item():.4f}")


# ── Contrastive losses (used in embedding models) ─────────────────
class TripletLoss(nn.Module):
    """
    Triplet Loss — used to train embedding spaces.
    Anchor should be closer to Positive than to Negative by margin.
    
    L = max(0, d(a,p) - d(a,n) + margin)
    
    Used in: face recognition, sentence embeddings (SBERT),
             recommendation system embeddings, RAG retrieval models.
    """

    def __init__(self, margin: float = 1.0):
        super().__init__()
        self.margin = margin

    def forward(self, anchor: torch.Tensor,
                positive: torch.Tensor,
                negative: torch.Tensor) -> torch.Tensor:
        dist_ap = F.pairwise_distance(anchor, positive)
        dist_an = F.pairwise_distance(anchor, negative)
        loss    = F.relu(dist_ap - dist_an + self.margin)
        return loss.mean()


triplet = TripletLoss(margin=1.0)
embed_dim = 256
anchor   = torch.randn(32, embed_dim)
positive = torch.randn(32, embed_dim)
negative = torch.randn(32, embed_dim)
print(f"Triplet Loss: {triplet(anchor, positive, negative).item():.4f}")
```

### 53.4 Custom Datasets and DataLoaders

```py
import torch
from torch.utils.data import Dataset, DataLoader, random_split
import numpy as np
from pathlib import Path
import json

# ── Custom Dataset ────────────────────────────────────────────────
class TextClassificationDataset(Dataset):
    """
    Custom dataset for text classification.
    
    Every custom dataset MUST implement three methods:
    1. __init__:    load/reference data
    2. __len__:     return total number of samples
    3. __getitem__: return one sample by index
    
    The DataLoader calls __getitem__ for each sample
    and collates them into batches automatically.
    """

    def __init__(self,
                 texts: list,
                 labels: list,
                 tokenizer=None,
                 max_length: int = 128):
        assert len(texts) == len(labels), \
            f"Texts and labels must have same length"

        self.texts      = texts
        self.labels     = labels
        self.tokenizer  = tokenizer
        self.max_length = max_length

    def __len__(self) -> int:
        return len(self.texts)

    def __getitem__(self, idx: int) -> dict:
        text  = self.texts[idx]
        label = self.labels[idx]

        if self.tokenizer is not None:
            # HuggingFace tokenizer integration
            encoding = self.tokenizer(
                text,
                max_length=self.max_length,
                padding='max_length',
                truncation=True,
                return_tensors='pt'
            )
            return {
                'input_ids':      encoding['input_ids'].squeeze(0),
                'attention_mask': encoding['attention_mask'].squeeze(0),
                'label':          torch.tensor(label, dtype=torch.long)
            }
        else:
            # Simple bag-of-words representation for demo
            tokens = torch.zeros(self.max_length, dtype=torch.long)
            words  = text.lower().split()[:self.max_length]
            for i, word in enumerate(words):
                tokens[i] = hash(word) % 10000

            return {
                'input_ids': tokens,
                'label':     torch.tensor(label, dtype=torch.long)
            }


class TabularDataset(Dataset):
    """
    Dataset for tabular (structured) data.
    Classic ML use case: features + labels from a DataFrame.
    """

    def __init__(self,
                 features: np.ndarray,
                 labels: np.ndarray,
                 transform=None):
        self.features  = torch.FloatTensor(features)
        self.labels    = torch.LongTensor(labels)
        self.transform = transform

    def __len__(self) -> int:
        return len(self.features)

    def __getitem__(self, idx: int) -> tuple:
        x = self.features[idx]
        y = self.labels[idx]

        if self.transform:
            x = self.transform(x)

        return x, y

    @property
    def num_features(self) -> int:
        return self.features.shape[1]

    @property
    def num_classes(self) -> int:
        return len(self.labels.unique())


class ImageDataset(Dataset):
    """
    Dataset that loads images lazily (one at a time).
    Critical pattern — never load all images into RAM at once.
    For ImageNet-scale datasets, this is the only viable approach.
    """

    def __init__(self,
                 image_paths: list,
                 labels: list,
                 transform=None):
        self.image_paths = image_paths
        self.labels      = labels
        self.transform   = transform

    def __len__(self) -> int:
        return len(self.image_paths)

    def __getitem__(self, idx: int) -> tuple:
        from PIL import Image

        image = Image.open(self.image_paths[idx]).convert('RGB')
        label = self.labels[idx]

        if self.transform:
            image = self.transform(image)

        return image, label


# ── DataLoader ────────────────────────────────────────────────────
# Create synthetic tabular data
np.random.seed(42)
n_samples   = 1000
n_features  = 20
n_classes   = 3

X = np.random.randn(n_samples, n_features).astype(np.float32)
y = np.random.randint(0, n_classes, n_samples)

dataset = TabularDataset(X, y)

# Train/validation/test split
train_size = int(0.7 * len(dataset))
val_size   = int(0.15 * len(dataset))
test_size  = len(dataset) - train_size - val_size

train_ds, val_ds, test_ds = random_split(
    dataset,
    [train_size, val_size, test_size],
    generator=torch.Generator().manual_seed(42)   # reproducible split
)

print(f"Dataset splits:")
print(f"  Train: {len(train_ds):,}")
print(f"  Val:   {len(val_ds):,}")
print(f"  Test:  {len(test_ds):,}")

# Create DataLoaders
train_loader = DataLoader(
    train_ds,
    batch_size=32,
    shuffle=True,           # Shuffle training data each epoch
    num_workers=0,          # Parallel data loading workers
                            # (0 = main thread, 4+ for large datasets)
    pin_memory=True,        # Speeds up CPU→GPU transfer
    drop_last=True          # Drop incomplete final batch
)

val_loader = DataLoader(
    val_ds,
    batch_size=64,          # Larger batch for eval (no gradients = less memory)
    shuffle=False,          # Never shuffle eval data
    num_workers=0,
    pin_memory=True
)

test_loader = DataLoader(
    test_ds,
    batch_size=64,
    shuffle=False,
    num_workers=0
)

# Inspect a batch
batch_x, batch_y = next(iter(train_loader))
print(f"\nBatch shapes:")
print(f"  Features: {batch_x.shape}")   # [32, 20]
print(f"  Labels:   {batch_y.shape}")   # [32]

# Iterate over an epoch
print(f"\nDataLoader stats:")
print(f"  Batches per epoch: {len(train_loader)}")
print(f"  Samples per epoch: {len(train_loader) * 32}")


# ── Custom collate function ───────────────────────────────────────
def collate_fn_with_padding(batch: list) -> dict:
    """
    Custom collate function for variable-length sequences.
    Used when sequences in a batch have different lengths —
    pads shorter sequences to the length of the longest.
    
    Common for NLP tasks with variable-length text.
    """
    input_ids = [item['input_ids'] for item in batch]
    labels    = [item['label']     for item in batch]

    # Pad sequences to max length in this batch
    max_len    = max(ids.shape[0] for ids in input_ids)
    padded_ids = torch.zeros(len(batch), max_len, dtype=torch.long)
    masks      = torch.zeros(len(batch), max_len, dtype=torch.long)

    for i, ids in enumerate(input_ids):
        length             = ids.shape[0]
        padded_ids[i, :length] = ids
        masks[i, :length]      = 1

    return {
        'input_ids':      padded_ids,
        'attention_mask': masks,
        'labels':         torch.stack(labels)
    }
```

### 53.5 Training Loop (Manual)

The manual training loop is the core of PyTorch. Understanding every line makes you a far better ML engineer.

```py
import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader
import time
from collections import defaultdict

class Trainer:
    """
    Professional PyTorch training loop.
    
    This class encapsulates the complete training workflow:
    - Forward pass
    - Loss computation
    - Backward pass (gradient computation)
    - Optimizer step (weight update)
    - Validation
    - Checkpointing
    - Early stopping
    - Metric tracking
    """

    def __init__(self,
                 model: nn.Module,
                 optimizer: optim.Optimizer,
                 criterion: nn.Module,
                 device: torch.device,
                 scheduler=None):
        self.model      = model.to(device)
        self.optimizer  = optimizer
        self.criterion  = criterion
        self.device     = device
        self.scheduler  = scheduler
        self.history    = defaultdict(list)

    def train_epoch(self, loader: DataLoader) -> dict:
        """Run one complete training epoch"""
        self.model.train()   # Set to training mode
                              # Enables dropout, batch norm uses batch stats

        total_loss     = 0.0
        correct        = 0
        total_samples  = 0
        start_time     = time.time()

        for batch_idx, (inputs, targets) in enumerate(loader):
            # ── Move data to device ───────────────────────────────
            inputs  = inputs.to(self.device)
            targets = targets.to(self.device)

            # ── Zero gradients ────────────────────────────────────
            # CRITICAL: must zero before backward()
            # Otherwise gradients accumulate across batches
            self.optimizer.zero_grad()
            # Alternative (slightly faster): zero_grad(set_to_none=True)

            # ── Forward pass ──────────────────────────────────────
            outputs = self.model(inputs)    # Calls model.forward()

            # ── Compute loss ──────────────────────────────────────
            loss    = self.criterion(outputs, targets)

            # ── Backward pass ─────────────────────────────────────
            loss.backward()   # Computes gradients for all parameters
                              # Populates .grad attribute of each parameter

            # ── Gradient clipping (optional but recommended) ───────
            # Prevents exploding gradients in RNNs and deep nets
            torch.nn.utils.clip_grad_norm_(
                self.model.parameters(), max_norm=1.0
            )

            # ── Optimizer step ────────────────────────────────────
            self.optimizer.step()   # Updates parameters using gradients
                                     # w = w - lr * w.grad

            # ── Metrics accumulation ──────────────────────────────
            total_loss    += loss.item() * inputs.size(0)
            predicted      = outputs.argmax(dim=1)
            correct       += (predicted == targets).sum().item()
            total_samples += inputs.size(0)

            # ── Batch-level logging ───────────────────────────────
            if batch_idx % 20 == 0:
                batch_loss = loss.item()
                batch_acc  = (predicted == targets).float().mean().item()
                print(f"    Batch [{batch_idx:4d}/{len(loader)}]  "
                      f"Loss: {batch_loss:.4f}  "
                      f"Acc: {batch_acc:.2%}")

        elapsed   = time.time() - start_time
        avg_loss  = total_loss / total_samples
        accuracy  = correct / total_samples

        return {
            'loss':     avg_loss,
            'accuracy': accuracy,
            'time':     elapsed
        }

    @torch.no_grad()    # Decorator — equivalent to with torch.no_grad()
    def evaluate(self, loader: DataLoader) -> dict:
        """
        Evaluate model on a data loader.
        
        Key differences from training:
        1. model.eval() — disables dropout, uses running stats for BN
        2. torch.no_grad() — disables gradient computation (saves memory)
        3. No optimizer step
        """
        self.model.eval()   # Set to evaluation mode

        total_loss     = 0.0
        correct        = 0
        total_samples  = 0
        all_preds      = []
        all_targets    = []

        for inputs, targets in loader:
            inputs  = inputs.to(self.device)
            targets = targets.to(self.device)

            outputs  = self.model(inputs)
            loss     = self.criterion(outputs, targets)

            total_loss    += loss.item() * inputs.size(0)
            predicted      = outputs.argmax(dim=1)
            correct       += (predicted == targets).sum().item()
            total_samples += inputs.size(0)

            all_preds.extend(predicted.cpu().numpy())
            all_targets.extend(targets.cpu().numpy())

        avg_loss  = total_loss / total_samples
        accuracy  = correct / total_samples

        return {
            'loss':        avg_loss,
            'accuracy':    accuracy,
            'predictions': all_preds,
            'targets':     all_targets
        }

    def fit(self,
            train_loader: DataLoader,
            val_loader: DataLoader,
            epochs: int,
            patience: int = 10,
            checkpoint_path: str = 'best_model.pt') -> dict:
        """
        Complete training loop with early stopping and checkpointing.
        """
        best_val_loss  = float('inf')
        patience_count = 0

        print(f"Training on {self.device}")
        print(f"{'='*65}")

        for epoch in range(1, epochs + 1):
            print(f"\nEpoch {epoch}/{epochs}")
            print(f"{'-'*65}")

            # Training phase
            train_metrics = self.train_epoch(train_loader)

            # Validation phase
            val_metrics   = self.evaluate(val_loader)

            # Learning rate scheduler step
            if self.scheduler is not None:
                if isinstance(self.scheduler,
                               optim.lr_scheduler.ReduceLROnPlateau):
                    self.scheduler.step(val_metrics['loss'])
                else:
                    self.scheduler.step()

            # Log metrics
            for key, val in train_metrics.items():
                self.history[f'train_{key}'].append(val)
            for key, val in val_metrics.items():
                if key not in ('predictions', 'targets'):
                    self.history[f'val_{key}'].append(val)

            # Print epoch summary
            current_lr = self.optimizer.param_groups[0]['lr']
            print(f"\n  Train Loss: {train_metrics['loss']:.4f}  "
                  f"Train Acc: {train_metrics['accuracy']:.2%}")
            print(f"  Val Loss:   {val_metrics['loss']:.4f}  "
                  f"Val Acc:   {val_metrics['accuracy']:.2%}")
            print(f"  LR: {current_lr:.2e}  "
                  f"Time: {train_metrics['time']:.1f}s")

            # Checkpointing — save best model
            if val_metrics['loss'] < best_val_loss:
                best_val_loss  = val_metrics['loss']
                patience_count = 0
                self.save_checkpoint(checkpoint_path, epoch,
                                      val_metrics)
                print(f"  ✓ Saved best model (val_loss: "
                      f"{best_val_loss:.4f})")
            else:
                patience_count += 1
                print(f"  ⚠ No improvement "
                      f"({patience_count}/{patience})")

                if patience_count >= patience:
                    print(f"\nEarly stopping at epoch {epoch}")
                    break

        # Load best model before returning
        self.load_checkpoint(checkpoint_path)
        print(f"\n{'='*65}")
        print(f"Training complete. Best val_loss: {best_val_loss:.4f}")

        return self.history

    def save_checkpoint(self, path: str,
                         epoch: int, metrics: dict):
        """Save complete training state"""
        torch.save({
            'epoch':                epoch,
            'model_state_dict':     self.model.state_dict(),
            'optimizer_state_dict': self.optimizer.state_dict(),
            'scheduler_state_dict': (self.scheduler.state_dict()
                                      if self.scheduler else None),
            'metrics':              metrics,
            'history':              dict(self.history)
        }, path)

    def load_checkpoint(self, path: str):
        """Load training state"""
        checkpoint = torch.load(path, map_location=self.device)
        self.model.load_state_dict(checkpoint['model_state_dict'])
        self.optimizer.load_state_dict(checkpoint['optimizer_state_dict'])
        if (self.scheduler and
                checkpoint.get('scheduler_state_dict')):
            self.scheduler.load_state_dict(
                checkpoint['scheduler_state_dict']
            )
        return checkpoint.get('epoch', 0), checkpoint.get('metrics', {})


# ── Optimizers ────────────────────────────────────────────────────
def get_optimizer(model: nn.Module,
                   optimizer_name: str = 'adamw',
                   lr: float = 1e-3,
                   weight_decay: float = 1e-2) -> optim.Optimizer:
    """
    Return configured optimizer.
    
    SGD:    Classic — good with momentum, requires tuning
    Adam:   Adaptive learning rates — fast convergence
    AdamW:  Adam + decoupled weight decay — DEFAULT for most tasks
    RMSProp: Good for RNNs
    """
    optimizers = {
        'sgd':     optim.SGD(model.parameters(),
                              lr=lr, momentum=0.9,
                              weight_decay=weight_decay),
        'adam':    optim.Adam(model.parameters(),
                               lr=lr, betas=(0.9, 0.999),
                               weight_decay=weight_decay),
        'adamw':   optim.AdamW(model.parameters(),
                                lr=lr, betas=(0.9, 0.999),
                                weight_decay=weight_decay),
        'rmsprop': optim.RMSprop(model.parameters(),
                                  lr=lr, alpha=0.99),
    }
    return optimizers[optimizer_name.lower()]


def get_scheduler(optimizer: optim.Optimizer,
                   scheduler_name: str,
                   **kwargs):
    """
    Return learning rate scheduler.
    
    StepLR:           Multiply LR by gamma every step_size epochs
    CosineAnnealing:  Cosine decay — standard for most DL training
    ReduceLROnPlateau: Reduce when metric stops improving
    OneCycleLR:       Super-convergence — fast training
    LinearWarmup:     Warmup + decay (standard for Transformers)
    """
    schedulers = {
        'step':     optim.lr_scheduler.StepLR(
                        optimizer,
                        step_size=kwargs.get('step_size', 30),
                        gamma=kwargs.get('gamma', 0.1)),
        'cosine':   optim.lr_scheduler.CosineAnnealingLR(
                        optimizer,
                        T_max=kwargs.get('T_max', 100),
                        eta_min=kwargs.get('eta_min', 1e-6)),
        'plateau':  optim.lr_scheduler.ReduceLROnPlateau(
                        optimizer,
                        mode='min', factor=0.5,
                        patience=kwargs.get('patience', 5)),
        'onecycle': optim.lr_scheduler.OneCycleLR(
                        optimizer,
                        max_lr=kwargs.get('max_lr', 1e-2),
                        total_steps=kwargs.get('total_steps', 1000)),
    }
    return schedulers[scheduler_name]


# ── Full training example ─────────────────────────────────────────
def run_training_example():
    # Device setup
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    print(f"Using device: {device}")

    # Data
    np.random.seed(42)
    X = np.random.randn(1000, 20).astype(np.float32)
    y = np.random.randint(0, 3, 1000)

    dataset    = TabularDataset(X, y)
    train_ds, val_ds, _ = random_split(dataset, [700, 150, 150])

    train_loader = DataLoader(train_ds, batch_size=32,
                               shuffle=True)
    val_loader   = DataLoader(val_ds, batch_size=64,
                               shuffle=False)

    # Model
    model = MLP(input_dim=20,
                 hidden_dims=[128, 64],
                 output_dim=3,
                 dropout_rate=0.3,
                 activation='relu')

    # Optimizer and scheduler
    optimizer = get_optimizer(model, 'adamw', lr=1e-3)
    scheduler = get_scheduler(optimizer, 'cosine', T_max=50)
    criterion = nn.CrossEntropyLoss()

    # Train
    trainer = Trainer(model, optimizer, criterion,
                       device, scheduler)
    history = trainer.fit(train_loader, val_loader,
                           epochs=10, patience=5)

    return trainer, history


# trainer, history = run_training_example()
```

### 53.6 PyTorch Lightning

PyTorch Lightning removes boilerplate from the training loop while keeping PyTorch's flexibility. It is the professional standard for research and production code.

```py
import torch
import torch.nn as nn
import torch.nn.functional as F
import pytorch_lightning as pl
from torch.utils.data import DataLoader
from torchmetrics import Accuracy

class LightningMLP(pl.LightningModule):
    """
    PyTorch Lightning module.
    
    You define WHAT happens (forward, loss, metrics).
    Lightning handles HOW (training loop, device placement,
    gradient management, logging, distributed training).
    
    Required methods:
    - __init__
    - forward
    - training_step
    - validation_step
    - configure_optimizers
    """

    def __init__(self,
                 input_dim: int,
                 hidden_dims: list,
                 output_dim: int,
                 learning_rate: float = 1e-3,
                 weight_decay: float = 1e-2,
                 dropout: float = 0.3):
        super().__init__()

        # save_hyperparameters: saves all __init__ args to self.hparams
        # and to the checkpoint — enables exact model reconstruction
        self.save_hyperparameters()

        self.learning_rate = learning_rate
        self.weight_decay  = weight_decay

        # Build network
        self.network = MLP(input_dim, hidden_dims,
                            output_dim, dropout)

        # Metrics (torchmetrics handles device placement automatically)
        self.train_acc = Accuracy(task='multiclass',
                                    num_classes=output_dim)
        self.val_acc   = Accuracy(task='multiclass',
                                    num_classes=output_dim)
        self.test_acc  = Accuracy(task='multiclass',
                                    num_classes=output_dim)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.network(x)

    def training_step(self, batch: tuple,
                       batch_idx: int) -> torch.Tensor:
        """Called for each training batch. Return the loss."""
        x, y    = batch
        logits  = self(x)
        loss    = F.cross_entropy(logits, y)
        preds   = logits.argmax(dim=1)

        # log() sends to TensorBoard, WandB, CSV, etc.
        self.log('train_loss', loss,
                  on_step=True, on_epoch=True,
                  prog_bar=True)
        self.log('train_acc',  self.train_acc(preds, y),
                  on_step=False, on_epoch=True,
                  prog_bar=True)

        return loss   # Lightning calls .backward() and .step() automatically

    def validation_step(self, batch: tuple,
                         batch_idx: int):
        """Called for each validation batch."""
        x, y    = batch
        logits  = self(x)
        loss    = F.cross_entropy(logits, y)
        preds   = logits.argmax(dim=1)

        self.log('val_loss', loss,
                  on_epoch=True, prog_bar=True)
        self.log('val_acc',  self.val_acc(preds, y),
                  on_epoch=True, prog_bar=True)

    def test_step(self, batch: tuple, batch_idx: int):
        """Called for each test batch."""
        x, y   = batch
        logits = self(x)
        preds  = logits.argmax(dim=1)
        self.log('test_acc', self.test_acc(preds, y))

    def configure_optimizers(self):
        """
        Define optimizer(s) and scheduler(s).
        Lightning calls this to set up optimization.
        
        Return options:
        - Single optimizer
        - (optimizer, scheduler) tuple
        - Dict with 'optimizer' and 'lr_scheduler' keys
        """
        optimizer = torch.optim.AdamW(
            self.parameters(),
            lr=self.learning_rate,
            weight_decay=self.weight_decay
        )
        scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(
            optimizer,
            T_max=self.trainer.max_epochs
        )
        return {
            'optimizer':    optimizer,
            'lr_scheduler': {
                'scheduler': scheduler,
                'interval':  'epoch',    # Step every epoch
                'monitor':   'val_loss'
            }
        }

    def predict_step(self, batch, batch_idx) -> torch.Tensor:
        """Called during prediction — override for custom predict logic"""
        x, _ = batch
        return torch.softmax(self(x), dim=1)


class LightningDataModule(pl.LightningDataModule):
    """
    Encapsulates all data loading logic.
    
    Separates data concerns from model concerns.
    Makes data pipeline reusable across models.
    """

    def __init__(self,
                 X: np.ndarray,
                 y: np.ndarray,
                 batch_size: int = 32,
                 val_split: float = 0.15,
                 test_split: float = 0.15,
                 num_workers: int = 0):
        super().__init__()
        self.X            = X
        self.y            = y
        self.batch_size   = batch_size
        self.val_split    = val_split
        self.test_split   = test_split
        self.num_workers  = num_workers

    def setup(self, stage: str = None):
        """Called on each device before training starts"""
        full_ds   = TabularDataset(self.X, self.y)
        n         = len(full_ds)
        n_val     = int(n * self.val_split)
        n_test    = int(n * self.test_split)
        n_train   = n - n_val - n_test

        self.train_ds, self.val_ds, self.test_ds = random_split(
            full_ds, [n_train, n_val, n_test],
            generator=torch.Generator().manual_seed(42)
        )

    def train_dataloader(self) -> DataLoader:
        return DataLoader(self.train_ds,
                           batch_size=self.batch_size,
                           shuffle=True,
                           num_workers=self.num_workers)

    def val_dataloader(self) -> DataLoader:
        return DataLoader(self.val_ds,
                           batch_size=self.batch_size * 2,
                           shuffle=False,
                           num_workers=self.num_workers)

    def test_dataloader(self) -> DataLoader:
        return DataLoader(self.test_ds,
                           batch_size=self.batch_size * 2,
                           shuffle=False,
                           num_workers=self.num_workers)


def train_with_lightning():
    """Complete Lightning training example"""
    from pytorch_lightning.callbacks import (
        EarlyStopping, ModelCheckpoint, LearningRateMonitor
    )
    from pytorch_lightning.loggers import CSVLogger

    # Data
    np.random.seed(42)
    X = np.random.randn(1000, 20).astype(np.float32)
    y = np.random.randint(0, 3, 1000)

    datamodule = LightningDataModule(X, y, batch_size=32)

    # Model
    model = LightningMLP(
        input_dim=20,
        hidden_dims=[128, 64],
        output_dim=3,
        learning_rate=1e-3,
        dropout=0.3
    )

    # Callbacks
    callbacks = [
        EarlyStopping(
            monitor='val_loss',
            patience=10,
            mode='min',
            verbose=True
        ),
        ModelCheckpoint(
            dirpath='checkpoints/',
            filename='best-{epoch:02d}-{val_loss:.4f}',
            monitor='val_loss',
            mode='min',
            save_top_k=3,        # Keep top 3 checkpoints
            save_last=True       # Also save last checkpoint
        ),
        LearningRateMonitor(logging_interval='epoch'),
    ]

    # Logger
    logger = CSVLogger('logs/', name='mlp_experiment')

    # Trainer — configures entire training infrastructure
    trainer = pl.Trainer(
        max_epochs=50,
        accelerator='auto',      # auto-detect GPU/CPU/MPS
        devices='auto',
        precision='16-mixed',    # Mixed precision (saves memory, faster)
        callbacks=callbacks,
        logger=logger,
        log_every_n_steps=10,
        deterministic=True,      # Reproducibility
        gradient_clip_val=1.0,   # Gradient clipping
        accumulate_grad_batches=2  # Gradient accumulation (simulate larger batch)
    )

    # Train
    trainer.fit(model, datamodule=datamodule)

    # Test
    results = trainer.test(model, datamodule=datamodule)
    print(f"\nTest results: {results}")

    # Predict
    preds = trainer.predict(model, datamodule=datamodule)

    return trainer, model
```

### 53.7 Saving and Loading Models

```py
import torch
import torch.nn as nn

# ── Method 1: Save/Load state dict (RECOMMENDED) ─────────────────
# Only saves parameters — not architecture
# You must recreate the architecture before loading

model = MLP(input_dim=20, hidden_dims=[128,64],
             output_dim=3, dropout_rate=0.3)

# Save
torch.save(model.state_dict(), 'model_weights.pt')

# Load
model_loaded = MLP(input_dim=20, hidden_dims=[128,64],
                    output_dim=3, dropout_rate=0.3)
model_loaded.load_state_dict(
    torch.load('model_weights.pt', map_location='cpu')
)
model_loaded.eval()


# ── Method 2: Save/Load entire model (not recommended) ───────────
# Saves architecture AND parameters using pickle
# Fragile — breaks if you refactor your code

torch.save(model, 'entire_model.pt')
model_full = torch.load('entire_model.pt', map_location='cpu')


# ── Method 3: Complete checkpoint (training state) ────────────────
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3)
scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(
    optimizer, T_max=100
)

# Save training state
checkpoint = {
    'epoch':                42,
    'model_state_dict':     model.state_dict(),
    'optimizer_state_dict': optimizer.state_dict(),
    'scheduler_state_dict': scheduler.state_dict(),
    'val_loss':             0.1234,
    'config': {
        'input_dim':    20,
        'hidden_dims':  [128, 64],
        'output_dim':   3,
        'dropout':      0.3,
        'learning_rate': 1e-3
    }
}
torch.save(checkpoint, 'checkpoint_epoch42.pt')

# Load and resume training
def load_checkpoint(path: str, device: torch.device):
    checkpoint = torch.load(path, map_location=device)
    config     = checkpoint['config']

    # Recreate model from saved config
    model = MLP(
        input_dim    = config['input_dim'],
        hidden_dims  = config['hidden_dims'],
        output_dim   = config['output_dim'],
        dropout_rate = config['dropout']
    )
    model.load_state_dict(checkpoint['model_state_dict'])

    optimizer = torch.optim.AdamW(
        model.parameters(), lr=config['learning_rate']
    )
    optimizer.load_state_dict(checkpoint['optimizer_state_dict'])

    scheduler = torch.optim.lr_scheduler.CosineAnnealingLR(
        optimizer, T_max=100
    )
    scheduler.load_state_dict(checkpoint['scheduler_state_dict'])

    return model, optimizer, scheduler, checkpoint['epoch']


# ── TorchScript — export for production ──────────────────────────
# TorchScript compiles a model for deployment without Python
# Required for: mobile deployment, C++ inference, TorchServe

model.eval()

# Method A: tracing (follows one execution path)
example_input  = torch.randn(1, 20)
traced_model   = torch.jit.trace(model, example_input)
traced_model.save('traced_model.pt')

# Method B: scripting (analyzes code statically — handles if/loops)
scripted_model = torch.jit.script(model)
scripted_model.save('scripted_model.pt')

# Load and run scripted model (no Python needed)
loaded_script = torch.jit.load('scripted_model.pt')
output        = loaded_script(example_input)
print(f"TorchScript output shape: {output.shape}")


# ── Model inspection utilities ────────────────────────────────────
def model_summary(model: nn.Module,
                   input_shape: tuple = None) -> None:
    """Print a detailed model summary"""
    print(f"\n{'='*60}")
    print(f"MODEL SUMMARY")
    print(f"{'='*60}")
    print(f"{'Layer':<30} {'Output Shape':>20} {'Params':>10}")
    print(f"{'-'*60}")

    total_params     = 0
    trainable_params = 0

    for name, module in model.named_modules():
        if isinstance(module, (nn.Linear, nn.Conv2d, nn.LSTM,
                                nn.Embedding, nn.LayerNorm,
                                nn.BatchNorm1d)):
            params = sum(p.numel() for p in module.parameters())
            total_params     += params
            trainable_params += sum(
                p.numel() for p in module.parameters()
                if p.requires_grad
            )
            print(f"{name:<30} {'':>20} {params:>10,}")

    print(f"{'='*60}")
    print(f"{'Total parameters:':<40} {total_params:>10,}")
    print(f"{'Trainable parameters:':<40} {trainable_params:>10,}")
    print(f"{'Non-trainable parameters:':<40} "
          f"{total_params - trainable_params:>10,}")

    mem_mb = total_params * 4 / 1024 / 1024
    print(f"{'Estimated size (float32):':<40} {mem_mb:>9.2f} MB")
    print(f"{'='*60}")


model_summary(model)
```

### 53.8 GPU Training

```py
import torch
import torch.nn as nn

# ── Device setup ──────────────────────────────────────────────────
def get_device() -> torch.device:
    """
    Automatically detect and return the best available device.
    Priority: CUDA GPU > Apple MPS > CPU
    """
    if torch.cuda.is_available():
        device = torch.device('cuda')
        print(f"Using GPU: {torch.cuda.get_device_name(0)}")
        print(f"VRAM: {torch.cuda.get_device_properties(0).total_memory / 1e9:.1f} GB")
    elif torch.backends.mps.is_available():
        device = torch.device('mps')    # Apple Silicon
        print("Using Apple MPS (Metal Performance Shaders)")
    else:
        device = torch.device('cpu')
        print("Using CPU")

    return device


device = get_device()

# ── Moving to device ──────────────────────────────────────────────
model = MLP(input_dim=20, hidden_dims=[128, 64], output_dim=3)
model = model.to(device)    # Move all parameters to device

# Move data to device
x = torch.randn(32, 20)
x = x.to(device)
y = model(x)              # Both model and input on same device

# ── GPU memory management ─────────────────────────────────────────
def print_gpu_memory():
    if torch.cuda.is_available():
        allocated = torch.cuda.memory_allocated() / 1e9
        reserved  = torch.cuda.memory_reserved()  / 1e9
        print(f"GPU Memory — Allocated: {allocated:.2f} GB, "
              f"Reserved: {reserved:.2f} GB")

# Free GPU memory
def clear_gpu_memory():
    if torch.cuda.is_available():
        torch.cuda.empty_cache()    # Release cached memory back to OS
    import gc
    gc.collect()


# ── Mixed Precision Training ──────────────────────────────────────
"""
Mixed precision uses float16 for most computations (faster, less memory)
and float32 for numerically sensitive operations (loss scaling).

Benefits:
- 2× memory reduction (allows larger batch sizes)
- 2-3× speedup on modern GPUs with Tensor Cores (A100, V100, RTX)
- Same model accuracy

Requires: CUDA GPU with Tensor Core support
"""

from torch.cuda.amp import GradScaler, autocast

model     = MLP(20, [128,64], 3).to(device)
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3)
scaler    = GradScaler()    # Handles loss scaling for float16 stability

def train_step_mixed_precision(model, optimizer, scaler,
                                 inputs, targets):
    optimizer.zero_grad()

    # autocast: automatically choose float16/float32 per operation
    with autocast(device_type='cuda'):
        outputs = model(inputs)
        loss    = nn.CrossEntropyLoss()(outputs, targets)

    # scale() prevents underflow in float16 gradients
    scaler.scale(loss).backward()

    # Unscale before gradient clipping
    scaler.unscale_(optimizer)
    torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)

    # scaler handles optimizer step — skips if gradients are inf/nan
    scaler.step(optimizer)
    scaler.update()

    return loss.item()


# ── Multi-GPU with DataParallel ───────────────────────────────────
if torch.cuda.device_count() > 1:
    print(f"\nUsing {torch.cuda.device_count()} GPUs with DataParallel")
    model = nn.DataParallel(model)   # Wraps model for multi-GPU
    # DataParallel: splits batch across GPUs, gathers outputs on GPU 0
    # Simple but inefficient — DistributedDataParallel is better


# ── Proper DistributedDataParallel (production standard) ──────────
"""
DDP is the production standard for multi-GPU training.
Each GPU runs an independent process with its own optimizer.
Gradients are synchronized using all-reduce after backward().

Setup requires torch.distributed and torchrun launcher:

torchrun --nproc_per_node=4 train.py

Basic DDP pattern:
"""

def ddp_setup():
    import torch.distributed as dist
    dist.init_process_group(backend='nccl')   # NCCL for GPU-to-GPU
    local_rank = int(os.environ['LOCAL_RANK'])
    torch.cuda.set_device(local_rank)
    return local_rank

# def train_ddp(local_rank):
#     model = MLP(20, [128,64], 3).to(local_rank)
#     model = DDP(model, device_ids=[local_rank])
#     # Rest of training loop is identical to single-GPU


# ── GPU Benchmarking ──────────────────────────────────────────────
def benchmark_cpu_vs_gpu(size: int = 1000):
    """Compare matrix multiplication speed: CPU vs GPU"""
    A = torch.randn(size, size)
    B = torch.randn(size, size)

    # CPU benchmark
    start = time.perf_counter()
    for _ in range(100):
        C = A @ B
    cpu_time = (time.perf_counter() - start) * 10   # ms

    print(f"\nMatrix mult ({size}×{size}), 100 iterations:")
    print(f"  CPU: {cpu_time:.2f} ms")

    if torch.cuda.is_available():
        A_gpu = A.to('cuda')
        B_gpu = B.to('cuda')

        # Warm up GPU
        for _ in range(10):
            C = A_gpu @ B_gpu
        torch.cuda.synchronize()

        start = time.perf_counter()
        for _ in range(100):
            C = A_gpu @ B_gpu
        torch.cuda.synchronize()   # Wait for GPU to finish
        gpu_time = (time.perf_counter() - start) * 10

        print(f"  GPU: {gpu_time:.2f} ms")
        print(f"  Speedup: {cpu_time/gpu_time:.1f}×")
```

### 53.9 Interview Questions

### Beginner Level

What is the difference between model.train() and model.eval()?

model.train() sets the model to training mode: Dropout layers randomly zero activations at the specified rate, and BatchNorm layers compute statistics from the current batch. model.eval() sets the model to evaluation mode: Dropout is disabled (all neurons active), and BatchNorm uses running mean and variance computed during training instead of batch statistics. Forgetting to call model.eval() before inference is a classic bug — dropout will randomly alter your predictions, making them non-deterministic and usually worse.

Why must you call optimizer.zero_grad() before loss.backward()?

PyTorch accumulates gradients in the .grad attribute of each parameter — each call to .backward() adds to whatever gradient was already there. This is useful for gradient accumulation (simulating larger batches), but most of the time you want fresh gradients for each batch. If you forget zero_grad(), gradients from previous batches add to the current batch's gradients, effectively giving incorrect gradient estimates and destabilizing training.

What is the difference between torch.tensor() and torch.Tensor()?

torch.tensor(data) creates a new tensor from data, always copying the data and inferring the dtype from the input. torch.Tensor(shape) is a constructor that creates an uninitialized tensor of the given shape (like torch.empty()). In practice always use factory functions: torch.tensor() for data, torch.zeros(), torch.ones(), torch.randn() for initialization. torch.Tensor should rarely appear in your code.

### Intermediate Level

Explain autograd and the computation graph in PyTorch.

When a tensor with requires_grad=True participates in an operation, PyTorch records that operation in a dynamic computation graph. Each node in the graph stores the operation (as a grad_fn) and references to input tensors. When you call .backward() on a scalar, PyTorch traverses this graph in reverse using the chain rule of calculus, computing the gradient of the loss with respect to each leaf tensor (model parameters). The graph is rebuilt fresh on every forward pass — this is the "dynamic" in dynamic computation graph, and it enables control flow (if statements, loops) inside models.

What is the difference between view() and reshape()?

Both change the shape of a tensor without changing data. view() requires the tensor to be contiguous in memory — it returns a view (sharing memory with the original) with no data copying. If the tensor is not contiguous (after transpose, permute, etc.), view() raises an error. reshape() is more flexible — it returns a view if possible, otherwise makes a contiguous copy. In practice, use reshape() when in doubt. Call .contiguous() before view() if you need guaranteed memory sharing.

What is gradient clipping and when do you need it?

Gradient clipping caps the magnitude of gradients before the optimizer step, preventing the exploding gradient problem. torch.nn.utils.clip_grad_norm_(model.parameters(), max_norm=1.0) scales all gradients down so their global norm does not exceed max_norm. It is essential for RNNs and LSTMs (which are particularly prone to exploding gradients), large Transformers, and any model with very deep architectures. In Transformer training (BERT, GPT), max_norm=1.0 is nearly universal. Symptoms of needing it: loss suddenly spikes to NaN, parameters become inf, training collapses.

### Advanced Level

How does mixed precision training work and what are the risks?

Mixed precision training uses float16 (half precision) for forward and backward passes, which are 2× faster and use half the memory on GPUs with Tensor Cores, while keeping float32 for the optimizer state and loss scaling. The main risk is numerical underflow: float16 has a minimum representable value of ~6×10⁻⁵, so small gradients can underflow to zero. PyTorch's GradScaler solves this by multiplying the loss by a large scale factor before backward (making gradients larger), then dividing by the same factor before the optimizer step. If the scaler detects inf or nan gradients (from overflow), it skips the optimizer step and reduces the scale factor. The scale dynamically adjusts to stay in the float16 representable range.

How would you implement gradient accumulation and why is it used?

Gradient accumulation simulates a larger effective batch size when GPU memory cannot hold the full desired batch. Instead of clearing gradients each step, you accumulate them over N steps before updating: call loss.backward() N times without zero_grad(), then call optimizer.step() and zero_grad(). The key adjustment: divide the loss by N before each backward to average the gradients correctly (or use loss = loss / accumulation_steps). This is critical in LLM fine-tuning where batch sizes of 8–32 fit in memory but effective batch sizes of 256–1024 are needed for stable training. It enables training with the same effective batch size on consumer GPUs as enterprise multi-GPU setups.

### Practical Exercises

Exercise 1: Implement a LeakyReLU activation function from scratch using only PyTorch tensor operations and torch.autograd.Function. Override forward() and backward() explicitly. Verify it produces identical gradients to F.leaky_relu() using torch.autograd.gradcheck().

Exercise 2: Build a TransformerClassifier that stacks N TransformerBlock layers (from Section 53.3), applies mean pooling over the sequence dimension, then feeds through a linear classifier. Train it on a synthetic sequence classification task and achieve > 80% accuracy.

Exercise 3: Implement a WarmupCosineScheduler that linearly warms up the learning rate for warmup_steps then applies cosine decay. This is the standard scheduler for training LLMs (used in BERT, GPT, LLaMA). Verify by plotting the LR curve over 1000 steps with 100 warmup steps.

Exercise 4: Write a GradientFlowAnalyzer that hooks into every layer of a model during the backward pass and records the mean absolute gradient for each layer. After training for 5 epochs, plot the gradient magnitudes per layer to diagnose vanishing or exploding gradients.

Exercise 5: Convert the manual Trainer class from Section 53.5 to use gradient accumulation. Add an accumulation_steps parameter and modify the training loop to only call optimizer.step() and zero_grad() every accumulation_steps batches, with correct loss scaling.

### Mini Project: Sentiment Analysis Model — End to End

```py
# sentiment_analysis_pytorch.py
# Complete end-to-end sentiment analysis model in PyTorch
# Architecture: Embedding → BiLSTM → Attention → Classifier

import torch
import torch.nn as nn
import torch.nn.functional as F
import pytorch_lightning as pl
from torch.utils.data import Dataset, DataLoader, random_split
from torch.nn.utils.rnn import pack_padded_sequence, pad_packed_sequence
from torchmetrics import Accuracy, F1Score
from collections import Counter
import numpy as np
import re


# ── Text Preprocessing ────────────────────────────────────────────
class Vocabulary:
    """Build vocab from corpus and convert text to token IDs"""

    PAD_TOKEN = '<PAD>'
    UNK_TOKEN = '<UNK>'

    def __init__(self, min_freq: int = 2):
        self.min_freq   = min_freq
        self.word2idx   = {self.PAD_TOKEN: 0, self.UNK_TOKEN: 1}
        self.idx2word   = {0: self.PAD_TOKEN, 1: self.UNK_TOKEN}

    def build(self, texts: list):
        """Build vocabulary from list of texts"""
        word_freq = Counter()
        for text in texts:
            word_freq.update(self.tokenize(text))

        for word, freq in word_freq.items():
            if freq >= self.min_freq and word not in self.word2idx:
                idx = len(self.word2idx)
                self.word2idx[word] = idx
                self.idx2word[idx]  = word

        print(f"Vocabulary size: {len(self.word2idx):,}")
        return self

    @staticmethod
    def tokenize(text: str) -> list:
        text = text.lower()
        text = re.sub(r'[^a-z0-9\s]', '', text)
        return text.split()

    def encode(self, text: str, max_length: int = 128) -> tuple:
        tokens  = self.tokenize(text)[:max_length]
        ids     = [self.word2idx.get(t, 1) for t in tokens]
        length  = len(ids)
        # Pad to max_length
        ids    += [0] * (max_length - length)
        return ids, length

    def __len__(self):
        return len(self.word2idx)


# ── Dataset ───────────────────────────────────────────────────────
class SentimentDataset(Dataset):
    def __init__(self, texts: list, labels: list,
                 vocab: Vocabulary, max_length: int = 128):
        self.vocab      = vocab
        self.max_length = max_length
        self.data       = []

        for text, label in zip(texts, labels):
            ids, length = vocab.encode(text, max_length)
            self.data.append({
                'input_ids': torch.tensor(ids, dtype=torch.long),
                'length':    torch.tensor(length, dtype=torch.long),
                'label':     torch.tensor(label, dtype=torch.long)
            })

    def __len__(self):
        return len(self.data)

    def __getitem__(self, idx: int) -> dict:
        return self.data[idx]


# ── Model ─────────────────────────────────────────────────────────
class AttentionLayer(nn.Module):
    """
    Additive attention mechanism (Bahdanau-style).
    Computes a weighted sum of BiLSTM outputs where
    weights represent which tokens are most informative
    for classification.
    """

    def __init__(self, hidden_dim: int):
        super().__init__()
        self.attention = nn.Linear(hidden_dim, 1, bias=False)

    def forward(self, lstm_output: torch.Tensor,
                mask: torch.Tensor = None) -> tuple:
        """
        lstm_output: [batch, seq_len, hidden_dim]
        mask:        [batch, seq_len] — True for padding positions
        
        Returns:
        context:  [batch, hidden_dim] — attended representation
        weights:  [batch, seq_len]    — attention weights
        """
        # Compute raw attention scores
        scores = self.attention(lstm_output).squeeze(-1)  # [batch, seq_len]

        # Mask padding positions with -inf (so softmax → 0)
        if mask is not None:
            scores = scores.masked_fill(mask, float('-inf'))

        weights  = F.softmax(scores, dim=1)              # [batch, seq_len]
        context  = (lstm_output * weights.unsqueeze(-1)).sum(dim=1)
                                                          # [batch, hidden_dim]
        return context, weights


class SentimentClassifier(pl.LightningModule):
    """
    Bidirectional LSTM with attention for sentiment analysis.
    
    Architecture:
    Input IDs → Embedding → BiLSTM → Attention → Dropout → Linear → Logits
    
    BiLSTM captures context from both directions.
    Attention learns which tokens matter most for sentiment.
    """

    def __init__(self,
                 vocab_size: int,
                 embed_dim: int = 128,
                 hidden_dim: int = 256,
                 num_layers: int = 2,
                 num_classes: int = 2,
                 dropout: float = 0.3,
                 learning_rate: float = 1e-3,
                 pad_idx: int = 0):
        super().__init__()
        self.save_hyperparameters()
        self.learning_rate = learning_rate

        # Layers
        self.embedding = nn.Embedding(
            vocab_size, embed_dim, padding_idx=pad_idx
        )
        self.lstm      = nn.LSTM(
            embed_dim,
            hidden_dim // 2,          # //2 because bidirectional doubles it
            num_layers=num_layers,
            batch_first=True,
            dropout=dropout if num_layers > 1 else 0,
            bidirectional=True
        )
        self.attention = AttentionLayer(hidden_dim)
        self.dropout   = nn.Dropout(dropout)
        self.classifier = nn.Sequential(
            nn.Linear(hidden_dim, hidden_dim // 2),
            nn.ReLU(),
            nn.Dropout(dropout),
            nn.Linear(hidden_dim // 2, num_classes)
        )

        # Metrics
        self.train_acc = Accuracy(task='multiclass',
                                    num_classes=num_classes)
        self.val_acc   = Accuracy(task='multiclass',
                                    num_classes=num_classes)
        self.val_f1    = F1Score(task='multiclass',
                                  num_classes=num_classes,
                                  average='macro')

    def forward(self, input_ids: torch.Tensor,
                lengths: torch.Tensor) -> tuple:
        # Embedding: [batch, seq_len] → [batch, seq_len, embed_dim]
        embedded = self.dropout(self.embedding(input_ids))

        # Pack padded sequence for efficient LSTM processing
        packed   = pack_padded_sequence(
            embedded, lengths.cpu(),
            batch_first=True,
            enforce_sorted=False
        )
        lstm_out, _ = self.lstm(packed)
        lstm_out, _ = pad_packed_sequence(lstm_out, batch_first=True)
        # lstm_out: [batch, seq_len, hidden_dim]

        # Create padding mask (True where padding)
        max_len  = lstm_out.size(1)
        mask     = (torch.arange(max_len, device=self.device)
                    .unsqueeze(0)
                    .expand(input_ids.size(0), -1)
                    >= lengths.unsqueeze(1))

        # Attention: [batch, hidden_dim]
        context, attn_weights = self.attention(lstm_out, mask)

        # Classify
        logits = self.classifier(self.dropout(context))

        return logits, attn_weights

    def training_step(self, batch: dict,
                       batch_idx: int) -> torch.Tensor:
        logits, _ = self(batch['input_ids'], batch['length'])
        loss      = F.cross_entropy(logits, batch['label'])
        preds     = logits.argmax(dim=1)

        self.log('train_loss', loss, prog_bar=True)
        self.log('train_acc',  self.train_acc(preds, batch['label']),
                  prog_bar=True)
        return loss

    def validation_step(self, batch: dict, batch_idx: int):
        logits, _ = self(batch['input_ids'], batch['length'])
        loss      = F.cross_entropy(logits, batch['label'])
        preds     = logits.argmax(dim=1)

        self.log('val_loss', loss, prog_bar=True)
        self.log('val_acc',  self.val_acc(preds, batch['label']),
                  prog_bar=True)
        self.log('val_f1',   self.val_f1(preds, batch['label']),
                  prog_bar=True)

    def configure_optimizers(self):
        optimizer = torch.optim.AdamW(
            self.parameters(), lr=self.learning_rate,
            weight_decay=1e-2
        )
        scheduler = torch.optim.lr_scheduler.ReduceLROnPlateau(
            optimizer, mode='min', factor=0.5,
            patience=3, verbose=True
        )
        return {
            'optimizer':    optimizer,
            'lr_scheduler': {
                'scheduler': scheduler,
                'monitor':   'val_loss'
            }
        }

    def predict_sentiment(self, texts: list,
                            vocab: Vocabulary,
                            max_length: int = 128) -> list:
        """Inference method with attention visualization"""
        self.eval()
        device  = next(self.parameters()).device
        results = []

        with torch.no_grad():
            for text in texts:
                ids, length = vocab.encode(text, max_length)
                input_ids   = torch.tensor([ids], dtype=torch.long).to(device)
                lengths     = torch.tensor([length], dtype=torch.long)

                logits, weights = self(input_ids, lengths)
                probs           = F.softmax(logits, dim=1)
                pred_class      = probs.argmax(dim=1).item()
                confidence      = probs.max(dim=1).values.item()

                # Top attended tokens
                tokens  = vocab.tokenize(text)[:length]
                attn_wt = weights[0, :length].cpu().numpy()
                top_idx = attn_wt.argsort()[-3:][::-1]
                top_tokens = [(tokens[i], float(attn_wt[i]))
                               for i in top_idx if i < len(tokens)]

                results.append({
                    'text':           text,
                    'sentiment':      'Positive' if pred_class == 1 else 'Negative',
                    'confidence':     confidence,
                    'top_tokens':     top_tokens
                })

        return results


# ── Generate synthetic data and train ─────────────────────────────
def create_synthetic_sentiment_data(n: int = 2000) -> tuple:
    """Create synthetic sentiment data for demonstration"""
    positive_templates = [
        "This product is amazing and I love it",
        "Excellent quality and great value",
        "Highly recommend this to everyone",
        "Outstanding performance and beautiful design",
        "Perfect in every way absolutely fantastic",
        "Best purchase I have ever made wonderful",
        "Incredible results exceeded all expectations",
        "Superb craftsmanship and outstanding quality"
    ]
    negative_templates = [
        "This product is terrible and I hate it",
        "Worst quality and complete waste of money",
        "Do not recommend this to anyone ever",
        "Poor performance and ugly design",
        "Broken and defective arrived damaged",
        "Worst purchase I have ever made awful",
        "Terrible results disappointed completely",
        "Subpar craftsmanship and poor quality"
    ]

    np.random.seed(42)
    texts, labels = [], []

    for _ in range(n // 2):
        base  = np.random.choice(positive_templates)
        noise = np.random.choice(['really', 'very', 'quite',
                                   'extremely', 'truly', ''])
        texts.append(f"{noise} {base}".strip())
        labels.append(1)

    for _ in range(n // 2):
        base  = np.random.choice(negative_templates)
        noise = np.random.choice(['really', 'very', 'quite',
                                   'extremely', 'truly', ''])
        texts.append(f"{noise} {base}".strip())
        labels.append(0)

    # Shuffle
    idx    = np.random.permutation(n)
    texts  = [texts[i]  for i in idx]
    labels = [labels[i] for i in idx]

    return texts, labels


def main():
    from pytorch_lightning.callbacks import (
        EarlyStopping, ModelCheckpoint
    )

    print("Generating synthetic sentiment data...")
    texts, labels = create_synthetic_sentiment_data(n=2000)

    # Build vocabulary
    vocab = Vocabulary(min_freq=1)
    vocab.build(texts)

    # Create dataset
    dataset = SentimentDataset(texts, labels, vocab, max_length=64)

    # Split
    n          = len(dataset)
    train_size = int(0.7 * n)
    val_size   = int(0.15 * n)
    test_size  = n - train_size - val_size

    train_ds, val_ds, test_ds = random_split(
        dataset, [train_size, val_size, test_size],
        generator=torch.Generator().manual_seed(42)
    )

    def collate(batch):
        return {
            'input_ids': torch.stack([b['input_ids'] for b in batch]),
            'length':    torch.stack([b['length']    for b in batch]),
            'label':     torch.stack([b['label']     for b in batch])
        }

    train_loader = DataLoader(train_ds, batch_size=64,
                               shuffle=True, collate_fn=collate)
    val_loader   = DataLoader(val_ds,   batch_size=128,
                               shuffle=False, collate_fn=collate)
    test_loader  = DataLoader(test_ds,  batch_size=128,
                               shuffle=False, collate_fn=collate)

    # Model
    model = SentimentClassifier(
        vocab_size    = len(vocab),
        embed_dim     = 64,
        hidden_dim    = 128,
        num_layers    = 2,
        num_classes   = 2,
        dropout       = 0.3,
        learning_rate = 1e-3
    )

    # Trainer
    trainer = pl.Trainer(
        max_epochs  = 20,
        accelerator = 'auto',
        callbacks   = [
            EarlyStopping(monitor='val_loss', patience=5),
            ModelCheckpoint(monitor='val_f1',
                             filename='best-{val_f1:.3f}',
                             mode='max')
        ],
        enable_progress_bar = True
    )

    print("\nTraining sentiment classifier...")
    trainer.fit(model, train_loader, val_loader)

    # Test
    test_results = trainer.test(model, test_loader)
    print(f"\nTest results: {test_results}")

    # Inference with attention visualization
    test_texts = [
        "This movie was absolutely fantastic and I loved every minute",
        "Terrible film boring and completely waste of time",
        "The product works perfectly and I am very happy",
        "Broken on arrival very disappointed with the quality"
    ]

    print("\nInference with attention visualization:")
    print("=" * 60)

    predictions = model.predict_sentiment(test_texts, vocab)
    for pred in predictions:
        print(f"\nText:       {pred['text']}")
        print(f"Sentiment:  {pred['sentiment']} "
              f"({pred['confidence']:.1%} confidence)")
        print(f"Key tokens: "
              + ", ".join(f"'{t}' ({w:.3f})"
                          for t, w in pred['top_tokens']))
    print("=" * 60)


if __name__ == "__main__":
    main()
```

### Chapter Summary

- PyTorch uses a dynamic computation graph — built at runtime, naturally supports Python control flow, debuggable with standard tools

- Tensors are the fundamental unit — multi-dimensional arrays that can live on CPU/GPU and track gradients for autograd

- Key tensor ops: creation (zeros, randn, arange), indexing/slicing, reshaping (view, reshape, permute), reductions (sum, mean, max), matrix ops (@, mm, bmm)

- Autograd builds a computation graph during the forward pass. .backward() traverses it in reverse applying the chain rule. Leaf tensors receive gradients in .grad

- Always zero_grad() before backward(), and use torch.no_grad() during inference

- nn.Module is the base class for all models — implement __init__ (define layers) and forward (define computation). Never call forward() directly — use model(x)

- Three model building approaches: nn.Sequential for simple chains, nn.Module subclass for full flexibility, functional API for complex custom operations

- Custom Dataset: implement __init__, __len__, __getitem__. DataLoader handles batching, shuffling, and parallel loading

- Training loop: model.train() → zero_grad() → forward() → loss.backward() → clip_grad_norm_() → optimizer.step()

- model.eval() + torch.no_grad() during evaluation — critical for correct Dropout and BatchNorm behavior

- PyTorch Lightning eliminates boilerplate — define training_step, validation_step, configure_optimizers and Lightning handles the rest

- Save model state with state_dict() — always save config alongside weights for reproducible model reconstruction

- Mixed precision (autocast + GradScaler) gives 2× speedup and 2× memory reduction on modern GPUs with identical accuracy

### Cheat Sheet

```py
import torch, torch.nn as nn, torch.nn.functional as F

# ── Tensor creation ───────────────────────────────────────────────
torch.zeros(3,4)        torch.ones(3,4)         torch.eye(4)
torch.randn(3,4)        torch.rand(3,4)          torch.arange(0,10,2)
torch.tensor([1,2,3])   torch.from_numpy(arr)    x.to(device)

# ── Tensor ops ────────────────────────────────────────────────────
x.shape    x.dtype    x.device    x.requires_grad
x @ y      torch.mm(x,y)          torch.bmm(x,y)
x.reshape(3,-1)   x.view(-1)      x.permute(2,0,1)
x.squeeze(0)      x.unsqueeze(1)  x.flatten()
torch.cat([a,b], dim=0)           torch.stack([a,b], dim=0)
x.sum(dim=1, keepdim=True)        x.argmax(dim=1)

# ── Autograd ──────────────────────────────────────────────────────
x = torch.tensor(2.0, requires_grad=True)
y = x**2; y.backward(); print(x.grad)
optimizer.zero_grad()              # Before backward
loss.backward()                    # Compute grads
optimizer.step()                   # Update weights
with torch.no_grad(): ...          # Inference mode
x.detach()                         # Remove from graph

# ── nn.Module ─────────────────────────────────────────────────────
class Model(nn.Module):
    def __init__(self): super().__init__(); self.fc = nn.Linear(10,5)
    def forward(self, x): return self.fc(x)

# ── Common layers ─────────────────────────────────────────────────
nn.Linear(in, out)        nn.Embedding(vocab, dim)
nn.Conv2d(in_ch, out_ch, k)       nn.LSTM(in, hid, layers)
nn.LayerNorm(dim)         nn.BatchNorm1d(features)
nn.Dropout(p)             nn.MultiheadAttention(dim, heads)

# ── Training loop skeleton ────────────────────────────────────────
model.train()
for x, y in train_loader:
    x, y = x.to(device), y.to(device)
    optimizer.zero_grad()
    out  = model(x)
    loss = criterion(out, y)
    loss.backward()
    nn.utils.clip_grad_norm_(model.parameters(), 1.0)
    optimizer.step()

model.eval()
with torch.no_grad():
    for x, y in val_loader:
        out = model(x)

# ── Save/Load ─────────────────────────────────────────────────────
torch.save(model.state_dict(), 'model.pt')
model.load_state_dict(torch.load('model.pt', map_location='cpu'))

# ── Device ────────────────────────────────────────────────────────
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model  = model.to(device)
x      = x.to(device)
```

### Revision Notes

- Dynamic graph: built on every forward pass — enables Python control flow inside models

- requires_grad=True on leaf tensors → autograd tracks operations → .backward() populates .grad

- model.train() vs model.eval(): affects Dropout (on/off) and BatchNorm (batch stats vs running stats)

- zero_grad() BEFORE backward() — PyTorch accumulates gradients by design

- torch.no_grad() at inference: no graph built, no memory overhead, no grad computation

- view() requires contiguous memory; reshape() is safer (copies if needed)

- nn.Module.__call__ (invoked by model(x)) calls forward() plus handles hooks — never call forward() directly

- nn.ModuleList and nn.ModuleDict — register sub-modules so PyTorch tracks their parameters

- .state_dict() contains only parameter tensors — always save config separately for full reproducibility

- Mixed precision: autocast for float16 ops + GradScaler for loss scaling to prevent float16 underflow

- Gradient clipping: clip_grad_norm_(params, max_norm=1.0) — call AFTER backward(), BEFORE step()

- Lightning: training_step returns loss → Lightning calls backward() + step() automatically

### Further Reading

- PyTorch Official Docs: https://pytorch.org/docs/stable/

- PyTorch Tutorials: https://pytorch.org/tutorials/ — official, excellent quality

- PyTorch Lightning Docs: https://lightning.ai/docs/pytorch/stable/

- Andrej Karpathy — micrograd: https://github.com/karpathy/micrograd — build autograd from scratch

- Andrej Karpathy — makemore: https://github.com/karpathy/makemore — build language models from scratch in PyTorch

- HuggingFace Course: https://huggingface.co/learn — PyTorch + Transformers for NLP

### Assignment

Build a PyTorch training framework for a multi-label text classification problem:

- Design a MultiLabelDataset where each sample can have multiple labels simultaneously (e.g., a news article tagged as both "Sports" and "International")

- Build a MultiLabelClassifier using BERT-style positional embeddings + 2 Transformer blocks + multi-head pooling

- Use nn.BCEWithLogitsLoss instead of CrossEntropy (why is this required for multi-label?)

- Implement threshold_search(model, val_loader, thresholds) that tries thresholds from 0.1 to 0.9 and finds the optimal decision threshold per class using F1 score

- Add GradCAM-style attention visualization that highlights which input positions most influenced each predicted label

- Wrap everything in a Lightning module with automatic mixed precision and model checkpointing

Test on a synthetic dataset of 3000 samples with 8 possible labels (average 2.3 labels per sample).

CHECKPOINT: Current Position: Part 8 → Chapter 53 Complete Next: Part 8 → Chapter 54: Training Deep Neural Networks

Type "Continue" to proceed to Chapter 54.

