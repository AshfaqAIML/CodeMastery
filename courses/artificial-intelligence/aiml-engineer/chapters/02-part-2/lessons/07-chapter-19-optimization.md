---
lesson_id: AIML-ENGINEER-CH02-L07
title: "Optimization"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 43
order: 7
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-19-optimization"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Optimization

### Learning Objectives

By the end of this chapter you will be able to:

- Frame machine learning training as a mathematical optimization problem

- Distinguish convex from non-convex optimization landscapes and their implications

- Implement and compare batch, stochastic, and mini-batch gradient descent

- Understand and implement momentum, RMSProp, Adam, and AdamW from first principles

- Apply learning rate scheduling strategies effectively

- Understand L1/L2 regularization as constrained optimization

- Apply Lagrange multipliers to constrained optimization problems

- Choose the right optimizer and hyperparameters for a given training scenario

### Introduction

Every chapter so far in Part 2 has been building toward this one. Linear algebra gave you the objects (vectors, matrices, weights). Probability and statistics gave you the language of uncertainty and the loss functions derived from maximum likelihood. Calculus gave you the gradient — the compass pointing toward improvement. Optimization is where all of it comes together into the actual algorithm that trains every model you will ever build.

When you call optimizer.step() in PyTorch or pass optimizer="adam" to a Keras model, you are invoking decades of mathematical refinement on a single core idea: iteratively adjust parameters to reduce a loss function. This chapter takes you from that simple idea to the sophisticated optimizers that make modern deep learning practical.

### Optimization Problems in ML

```py
"""
EVERY supervised ML training process is fundamentally:

    θ* = argmin_θ  L(θ)

where:
  θ   = the model's parameters (weights, biases — could be millions/billions)
  L(θ) = the loss function, averaged over training data
  θ*  = the optimal parameters we're searching for

This is an UNCONSTRAINED optimization problem in its basic form (though
regularization, covered later, effectively adds constraints).

THE FUNDAMENTAL CHALLENGE: for any non-trivial model, there is NO
closed-form formula for θ* (unlike, say, simple linear regression's
normal equation). We must search for it ITERATIVELY using the gradient.
"""

import numpy as np
import matplotlib.pyplot as plt

# The simplest possible illustration: minimize a quadratic loss
def loss(theta):
    return (theta - 3) ** 2 + 2

def gradient(theta):
    return 2 * (theta - 3)

theta = 10.0   # Random starting point
learning_rate = 0.1
history = [theta]

for step in range(30):
    grad = gradient(theta)
    theta = theta - learning_rate * grad
    history.append(theta)

print(f"Starting θ: {history[0]}")
print(f"Final θ: {history[-1]:.6f} (true minimum: 3.0)")
print(f"Final loss: {loss(history[-1]):.6f} (true minimum loss: 2.0)")
```

### Convex vs Non-Convex Functions

"""
A function is CONVEX if a line segment connecting any two points on its
graph lies ABOVE OR ON the graph itself — visually, it has a single
"bowl" shape with no local minima other than the global minimum.

FORMAL DEFINITION: f is convex if for all x1, x2 and t ∈ [0,1]:
    f(t*x1 + (1-t)*x2) ≤ t*f(x1) + (1-t)*f(x2)

WHY THIS MATTERS ENORMOUSLY:
- For CONVEX functions, gradient descent is GUARANTEED to find the
  GLOBAL minimum (given appropriate learning rate and enough iterations)
- For NON-CONVEX functions (virtually ALL neural network loss
  landscapes), gradient descent can get stuck in LOCAL minima or
  saddle points, with NO guarantee of finding the global optimum

Classical ML algorithms with CONVEX loss functions:
- Linear regression (MSE loss)
- Logistic regression (cross-entropy loss)
- Linear SVM (hinge loss)

Deep neural networks: loss landscapes are NON-CONVEX due to the
composition of many nonlinear functions (multiple layers, activations).
"""

fig, axes = plt.subplots(1, 2, figsize=(14, 5))

x = np.linspace(-3, 3, 200)

# Convex function: single global minimum, bowl-shaped
y_convex = x**2
axes[0].plot(x, y_convex, linewidth=2, color="steelblue")
axes[0].set_title("Convex Function: f(x) = x²\n(Single global minimum, any local min IS the global min)")
axes[0].scatter([0], [0], color="red", s=100, zorder=5, label="Global minimum")
axes[0].legend()
axes[0].grid(alpha=0.3)

# Non-convex function: multiple local minima
y_nonconvex = x**4 - 4*x**2 + x + 5
axes[1].plot(x, y_nonconvex, linewidth=2, color="coral")
axes[1].set_title("Non-Convex Function\n(Multiple local minima — gradient descent can get stuck)")

# Find and mark local minima numerically
from scipy.signal import argrelextrema
local_min_indices = argrelextrema(y_nonconvex, np.less)[0]
axes[1].scatter(x[local_min_indices], y_nonconvex[local_min_indices],
                color="red", s=100, zorder=5, label="Local minima")
axes[1].legend()
axes[1].grid(alpha=0.3)

plt.tight_layout()
plt.savefig("convex_vs_nonconvex.png", dpi=150)
plt.show()

"""
PRACTICAL IMPLICATION FOR DEEP LEARNING:
Despite the lack of global optimality guarantees, deep learning works
remarkably well in practice because:
1. In very high dimensions, most critical points are saddle points
   rather than bad local minima (covered in Chapter 18)
2. Many different "good enough" local minima tend to generalize
   similarly well — the loss landscape has many nearly-equivalent
   good solutions, not just one needle in a haystack
3. Overparameterization (more parameters than strictly needed) tends
   to smooth out the loss landscape and make it easier to navigate
"""

### Gradient Descent Variants

### Batch Gradient Descent

```py
"""
BATCH GRADIENT DESCENT computes the gradient using the ENTIRE training
dataset before taking a single step.

θ_new = θ_old - α * (1/N) * Σ ∇L_i(θ_old)    [average over ALL N samples]

PROS: stable, accurate gradient estimate; smooth convergence
CONS: extremely slow per-step for large datasets (must process
      everything before any update); cannot be used for online/streaming
      learning; requires the entire dataset to fit considerations
"""

np.random.seed(42)
n_samples = 1000
X = np.random.randn(n_samples, 1)
true_w, true_b = 3.0, -1.0
y = true_w * X.flatten() + true_b + np.random.normal(0, 0.5, n_samples)

def compute_loss_and_grad(w, b, X, y):
    """MSE loss and its gradients w.r.t. w and b"""
    predictions = w * X.flatten() + b
    errors = predictions - y
    loss = np.mean(errors ** 2)
    grad_w = np.mean(2 * errors * X.flatten())
    grad_b = np.mean(2 * errors)
    return loss, grad_w, grad_b

def batch_gradient_descent(X, y, learning_rate=0.1, n_epochs=50):
    w, b = 0.0, 0.0
    history = {"loss": [], "w": [], "b": []}
    
    for epoch in range(n_epochs):
        loss, grad_w, grad_b = compute_loss_and_grad(w, b, X, y)
        w -= learning_rate * grad_w
        b -= learning_rate * grad_b
        history["loss"].append(loss)
        history["w"].append(w)
        history["b"].append(b)
    
    return w, b, history

w_final, b_final, bgd_history = batch_gradient_descent(X, y, learning_rate=0.5, n_epochs=50)
print(f"Batch GD result: w={w_final:.4f}, b={b_final:.4f} (true: w={true_w}, b={true_b})")
print(f"Iterations needed: {len(bgd_history['loss'])} (each processes ALL {n_samples} samples)")
```

### Stochastic Gradient Descent (SGD)

```py
"""
STOCHASTIC GRADIENT DESCENT computes the gradient using just ONE
randomly selected sample per update.

θ_new = θ_old - α * ∇L_i(θ_old)    [single sample i, chosen randomly]

PROS: extremely fast updates; can handle streaming/online data; the
      inherent noise can actually help escape shallow local minima
CONS: very noisy convergence path; requires careful learning rate
      tuning/decay; final convergence "wobbles" around the minimum
      rather than settling exactly
"""

def stochastic_gradient_descent(X, y, learning_rate=0.1, n_epochs=50, seed=42):
    rng = np.random.default_rng(seed)
    w, b = 0.0, 0.0
    history = {"loss": [], "w": [], "b": []}
    
    n = len(X)
    for epoch in range(n_epochs):
        indices = rng.permutation(n)
        epoch_losses = []
        
        for idx in indices:
            xi, yi = X[idx], y[idx]
            pred = w * xi[0] + b
            error = pred - yi
            
            grad_w = 2 * error * xi[0]
            grad_b = 2 * error
            
            w -= learning_rate * grad_w
            b -= learning_rate * grad_b
            
            epoch_losses.append(error**2)
        
        full_loss, _, _ = compute_loss_and_grad(w, b, X, y)
        history["loss"].append(full_loss)
        history["w"].append(w)
        history["b"].append(b)
    
    return w, b, history

w_sgd, b_sgd, sgd_history = stochastic_gradient_descent(X, y, learning_rate=0.05, n_epochs=50)
print(f"SGD result: w={w_sgd:.4f}, b={b_sgd:.4f}")
print(f"Each 'epoch' here involved {n_samples} individual parameter updates")
```

### Mini-Batch Gradient Descent

```py
"""
MINI-BATCH GRADIENT DESCENT — the PRACTICAL STANDARD used throughout
modern deep learning — computes the gradient using a SMALL SUBSET
(batch) of the training data per update, typically 32, 64, 128, or 256
samples.

θ_new = θ_old - α * (1/B) * Σ_{i in batch} ∇L_i(θ_old)

This strikes the balance between batch GD's stability and SGD's speed:
- More stable gradient estimates than pure SGD (averaging reduces noise)
- Much faster per-update than full batch GD
- Enables GPU PARALLELIZATION — batches of samples processed
  simultaneously via vectorized matrix operations
- Batch size becomes an important hyperparameter affecting both
  training dynamics and hardware utilization
"""

def minibatch_gradient_descent(X, y, learning_rate=0.1, n_epochs=50,
                                batch_size=32, seed=42):
    rng = np.random.default_rng(seed)
    w, b = 0.0, 0.0
    history = {"loss": [], "w": [], "b": []}
    
    n = len(X)
    for epoch in range(n_epochs):
        indices = rng.permutation(n)
        
        for start in range(0, n, batch_size):
            batch_idx = indices[start:start+batch_size]
            X_batch, y_batch = X[batch_idx], y[batch_idx]
            
            _, grad_w, grad_b = compute_loss_and_grad(w, b, X_batch, y_batch)
            
            w -= learning_rate * grad_w
            b -= learning_rate * grad_b
        
        full_loss, _, _ = compute_loss_and_grad(w, b, X, y)
        history["loss"].append(full_loss)
        history["w"].append(w)
        history["b"].append(b)
    
    return w, b, history

w_mb, b_mb, mb_history = minibatch_gradient_descent(X, y, learning_rate=0.3,
                                                      n_epochs=50, batch_size=32)
print(f"Mini-batch GD result: w={w_mb:.4f}, b={b_mb:.4f}")

# Compare convergence speed visually
fig, ax = plt.subplots(figsize=(10, 6))
ax.plot(bgd_history["loss"], label="Batch GD", linewidth=2)
ax.plot(sgd_history["loss"], label="SGD", linewidth=2, alpha=0.7)
ax.plot(mb_history["loss"], label="Mini-batch GD (32)", linewidth=2)
ax.set_xlabel("Epoch")
ax.set_ylabel("Loss")
ax.set_title("Convergence Comparison: Batch vs SGD vs Mini-Batch")
ax.legend()
ax.set_yscale("log")
ax.grid(alpha=0.3)
plt.savefig("gd_variants_comparison.png", dpi=150)
plt.show()
```

### Batch Size Trade-offs

"""
                    Small Batch          Large Batch
                    (e.g., 1-32)         (e.g., 256-2048+)
─────────────────────────────────────────────────────────────
Gradient noise      High                  Low
GPU utilization     Lower (less           Higher (better
                    parallelism)          parallelism)
Memory usage        Lower                 Higher
Generalization      Often BETTER          Can be worse (sharper
                    (noise acts as a      minima, less
                    regularizer)          generalization, though
                                          mitigated with LR scaling)
Convergence speed   More updates/epoch,   Fewer, more accurate
(wall-clock)        but noisier path      updates, but slower
                                          per epoch on limited
                                          hardware parallelism
"""

### Advanced Optimizers

### Momentum

```py
"""
MOMENTUM addresses a key weakness of plain gradient descent: slow,
zig-zagging progress on ill-conditioned (elongated) loss landscapes
(exactly the scenario from Chapter 18's Hessian discussion).

THE PHYSICAL INTUITION: imagine a ball rolling downhill. Plain gradient
descent is like a ball with NO momentum — it responds only to the
CURRENT slope. Momentum gives the ball "memory" of its recent velocity,
letting it build up speed in directions where the gradient consistently
points the same way, while damping oscillations in directions where the
gradient keeps flipping sign.

UPDATE RULE:
    v_t = β * v_{t-1} + (1-β) * ∇L(θ_t)      [exponentially weighted
                                                moving average of gradients]
    θ_{t+1} = θ_t - α * v_t

β (typically 0.9) controls how much "memory" of past gradients is kept.
"""

def gradient_descent_momentum(grad_fn, start_point, learning_rate=0.01,
                               beta=0.9, n_iterations=100):
    point = np.array(start_point, dtype=float)
    velocity = np.zeros_like(point)
    trajectory = [point.copy()]
    
    for _ in range(n_iterations):
        grad = grad_fn(*point)
        velocity = beta * velocity + (1 - beta) * grad
        point = point - learning_rate * velocity
        trajectory.append(point.copy())
    
    return np.array(trajectory)

def plain_gradient_descent(grad_fn, start_point, learning_rate=0.01,
                            n_iterations=100):
    point = np.array(start_point, dtype=float)
    trajectory = [point.copy()]
    
    for _ in range(n_iterations):
        grad = grad_fn(*point)
        point = point - learning_rate * grad
        trajectory.append(point.copy())
    
    return np.array(trajectory)

# Ill-conditioned function (elongated bowl) — exactly where momentum shines
def f(x, y):
    return x**2 + 30*y**2

def grad_f(x, y):
    return np.array([2*x, 60*y])

traj_plain = plain_gradient_descent(grad_f, [4, 4], learning_rate=0.02, n_iterations=60)
traj_momentum = gradient_descent_momentum(grad_f, [4, 4], learning_rate=0.02,
                                          beta=0.9, n_iterations=60)

fig, ax = plt.subplots(figsize=(9, 7))
x_range = np.linspace(-5, 5, 100)
y_range = np.linspace(-5, 5, 100)
X_mesh, Y_mesh = np.meshgrid(x_range, y_range)
Z_mesh = f(X_mesh, Y_mesh)

ax.contour(X_mesh, Y_mesh, Z_mesh, levels=25, cmap="viridis", alpha=0.5)
ax.plot(traj_plain[:, 0], traj_plain[:, 1], 'o-', color="red",
       markersize=3, linewidth=1, label="Plain GD (zig-zags)", alpha=0.8)
ax.plot(traj_momentum[:, 0], traj_momentum[:, 1], 'o-', color="blue",
       markersize=3, linewidth=1, label="GD with Momentum (smoother)", alpha=0.8)

ax.set_title("Momentum Reduces Oscillation on Ill-Conditioned Loss Landscapes")
ax.legend()
plt.savefig("momentum_comparison.png", dpi=150)
plt.show()

print(f"Plain GD final loss: {f(*traj_plain[-1]):.6f}")
print(f"Momentum GD final loss: {f(*traj_momentum[-1]):.6f}")
print(f"Plain GD reached final point in {len(traj_plain)} steps")
print(f"Momentum GD converged faster to a lower loss in the SAME number of steps")
```

### RMSProp

```py
"""
RMSPROP addresses a DIFFERENT problem: different parameters often need
DIFFERENT effective learning rates. Some parameters' gradients are
consistently large; others are consistently small or sparse.

RMSProp adapts the learning rate PER PARAMETER by dividing by a running
average of the RECENT SQUARED GRADIENTS for that parameter — large
recent gradients shrink the effective step size; small recent gradients
allow larger steps.

UPDATE RULE:
    s_t = β * s_{t-1} + (1-β) * (∇L(θ_t))²       [moving avg of squared grads]
    θ_{t+1} = θ_t - α * ∇L(θ_t) / (√s_t + ε)      [ε avoids division by zero]
"""

def rmsprop(grad_fn, start_point, learning_rate=0.1, beta=0.9,
            epsilon=1e-8, n_iterations=100):
    point = np.array(start_point, dtype=float)
    s = np.zeros_like(point)
    trajectory = [point.copy()]
    
    for _ in range(n_iterations):
        grad = grad_fn(*point)
        s = beta * s + (1-beta) * grad**2
        point = point - learning_rate * grad / (np.sqrt(s) + epsilon)
        trajectory.append(point.copy())
    
    return np.array(trajectory)

# Demonstrate on a function with very different gradient scales per dimension
def f_uneven(x, y):
    return 0.01*x**2 + 100*y**2     # x-direction has tiny gradients, y has huge ones

def grad_f_uneven(x, y):
    return np.array([0.02*x, 200*y])

traj_plain_uneven = plain_gradient_descent(grad_f_uneven, [10, 1],
                                            learning_rate=0.003, n_iterations=80)
traj_rmsprop = rmsprop(grad_f_uneven, [10, 1], learning_rate=0.5, n_iterations=80)

print(f"Plain GD final point: {traj_plain_uneven[-1]}, loss={f_uneven(*traj_plain_uneven[-1]):.6f}")
print(f"RMSProp final point: {traj_rmsprop[-1]}, loss={f_uneven(*traj_rmsprop[-1]):.6f}")
print("\n→ RMSProp adapts to the vastly different gradient SCALES in each")
print("  dimension, achieving much faster, more balanced progress")
```

### Adam — The Modern Default

```py
"""
ADAM (Adaptive Moment Estimation) COMBINES momentum AND RMSProp's
per-parameter adaptive learning rates into a single optimizer. It is
THE most widely used optimizer in deep learning today — the sensible
default for the vast majority of training scenarios.

UPDATE RULE:
    m_t = β1*m_{t-1} + (1-β1)*∇L(θ_t)         [1st moment: momentum]
    v_t = β2*v_{t-1} + (1-β2)*(∇L(θ_t))²       [2nd moment: RMSProp-style]
    
    m̂_t = m_t / (1 - β1^t)                     [bias correction]
    v̂_t = v_t / (1 - β2^t)                     [bias correction]
    
    θ_{t+1} = θ_t - α * m̂_t / (√v̂_t + ε)

Default hyperparameters (rarely need tuning): β1=0.9, β2=0.999, ε=1e-8

THE BIAS CORRECTION TERMS matter especially early in training: since m
and v are initialized to zero, the early estimates are biased toward
zero. Dividing by (1-β^t) corrects this bias, which is otherwise most
significant in the very first few steps.
"""

def adam(grad_fn, start_point, learning_rate=0.1, beta1=0.9, beta2=0.999,
          epsilon=1e-8, n_iterations=100):
    point = np.array(start_point, dtype=float)
    m = np.zeros_like(point)    # First moment (momentum)
    v = np.zeros_like(point)    # Second moment (RMSProp-style)
    trajectory = [point.copy()]
    
    for t in range(1, n_iterations + 1):
        grad = grad_fn(*point)
        
        m = beta1 * m + (1-beta1) * grad
        v = beta2 * v + (1-beta2) * grad**2
        
        m_hat = m / (1 - beta1**t)
        v_hat = v / (1 - beta2**t)
        
        point = point - learning_rate * m_hat / (np.sqrt(v_hat) + epsilon)
        trajectory.append(point.copy())
    
    return np.array(trajectory)

traj_adam = adam(grad_f_uneven, [10, 1], learning_rate=0.5, n_iterations=80)
print(f"Adam final point: {traj_adam[-1]}, loss={f_uneven(*traj_adam[-1]):.8f}")

# Comprehensive comparison across all optimizers covered
fig, ax = plt.subplots(figsize=(10, 6))

optimizers_comparison = {
    "Plain GD": traj_plain_uneven,
    "RMSProp": traj_rmsprop,
    "Adam": traj_adam
}

for name, traj in optimizers_comparison.items():
    losses = [f_uneven(*p) for p in traj]
    ax.plot(losses, label=name, linewidth=2)

ax.set_xlabel("Iteration")
ax.set_ylabel("Loss")
ax.set_yscale("log")
ax.set_title("Optimizer Comparison on an Ill-Conditioned Loss Surface")
ax.legend()
ax.grid(alpha=0.3)
plt.savefig("optimizer_comparison.png", dpi=150)
plt.show()
```

### AdamW — Decoupled Weight Decay

```py
"""
ADAMW fixes a subtle but important flaw in how standard Adam interacts
with L2 regularization (weight decay).

IN STANDARD ADAM with L2 regularization added directly to the loss:
the L2 penalty's gradient gets divided by √v̂_t along with everything
else — meaning parameters with LARGE historical gradients (and thus
large v̂_t) get LESS effective weight decay, while parameters with
SMALL historical gradients get MORE effective weight decay. This
coupling is not what weight decay is supposed to do — proper weight
decay should shrink ALL weights toward zero by the SAME proportional
amount, regardless of their gradient history.

ADAMW fixes this by applying weight decay DIRECTLY to the parameters,
DECOUPLED from the adaptive gradient scaling:

    θ_{t+1} = θ_t - α * (m̂_t / (√v̂_t + ε) + λ*θ_t)

where λ is the weight decay coefficient, applied uniformly.

AdamW is now the DEFAULT optimizer for training transformer-based
language models (BERT, GPT, and virtually all modern LLMs) precisely
because of this more principled regularization.
"""

def adamw(grad_fn, start_point, learning_rate=0.1, beta1=0.9, beta2=0.999,
          epsilon=1e-8, weight_decay=0.01, n_iterations=100):
    point = np.array(start_point, dtype=float)
    m = np.zeros_like(point)
    v = np.zeros_like(point)
    trajectory = [point.copy()]
    
    for t in range(1, n_iterations + 1):
        grad = grad_fn(*point)
        
        m = beta1 * m + (1-beta1) * grad
        v = beta2 * v + (1-beta2) * grad**2
        
        m_hat = m / (1 - beta1**t)
        v_hat = v / (1 - beta2**t)
        
        # Adaptive gradient step AND decoupled weight decay, applied separately
        point = point - learning_rate * (m_hat / (np.sqrt(v_hat) + epsilon) +
                                          weight_decay * point)
        trajectory.append(point.copy())
    
    return np.array(trajectory)

traj_adamw = adamw(grad_f_uneven, [10, 1], learning_rate=0.5,
                   weight_decay=0.05, n_iterations=80)
print(f"AdamW final point: {traj_adamw[-1]}, loss={f_uneven(*traj_adamw[-1]):.8f}")
```

### Learning Rate Scheduling

```py
"""
THE LEARNING RATE is arguably the single most important hyperparameter
in deep learning. Too high → divergence/instability. Too low → painfully
slow convergence, or getting permanently stuck in a poor region.

LEARNING RATE SCHEDULES adjust the learning rate DURING training,
typically starting higher (for fast initial progress) and decreasing
over time (for fine-grained convergence near the end).
"""

n_steps = 1000
initial_lr = 0.1

fig, ax = plt.subplots(figsize=(10, 6))

# Step decay — drop by a factor every N steps
def step_decay(step, initial_lr=0.1, drop_factor=0.5, steps_per_drop=200):
    return initial_lr * (drop_factor ** (step // steps_per_drop))

# Exponential decay — smooth continuous decay
def exponential_decay(step, initial_lr=0.1, decay_rate=0.003):
    return initial_lr * np.exp(-decay_rate * step)

# Cosine annealing — smooth decay following a cosine curve, very popular
# for training transformers and modern vision models
def cosine_annealing(step, initial_lr=0.1, total_steps=1000):
    return initial_lr * 0.5 * (1 + np.cos(np.pi * step / total_steps))

# Linear warmup + cosine decay — THE standard schedule for training LLMs
def warmup_cosine(step, initial_lr=0.1, warmup_steps=100, total_steps=1000):
    if step < warmup_steps:
        return initial_lr * (step / warmup_steps)
    else:
        progress = (step - warmup_steps) / (total_steps - warmup_steps)
        return initial_lr * 0.5 * (1 + np.cos(np.pi * progress))

steps = np.arange(n_steps)
ax.plot(steps, [step_decay(s) for s in steps], label="Step decay")
ax.plot(steps, [exponential_decay(s) for s in steps], label="Exponential decay")
ax.plot(steps, [cosine_annealing(s, total_steps=n_steps) for s in steps],
       label="Cosine annealing")
ax.plot(steps, [warmup_cosine(s, total_steps=n_steps) for s in steps],
       label="Warmup + Cosine (LLM standard)", linewidth=2.5)

ax.set_xlabel("Training step")
ax.set_ylabel("Learning rate")
ax.set_title("Common Learning Rate Schedules")
ax.legend()
ax.grid(alpha=0.3)
plt.savefig("lr_schedules.png", dpi=150)
plt.show()

"""
WHY WARMUP MATTERS FOR TRANSFORMERS SPECIFICALLY: at the very start of
training, model weights are randomly initialized, and the Adam
optimizer's adaptive learning rate estimates (m̂, v̂) are based on very
few observed gradients — these early estimates can be unreliable/noisy.
A LARGE learning rate applied to unreliable early gradient estimates
can cause training instability or even divergence. Warmup gradually
ramps UP the learning rate over the first few hundred/thousand steps,
letting the optimizer's internal statistics stabilize before applying
full-strength updates — this is now standard practice for training
virtually all modern transformer-based models.
"""

# Adaptive scheduling based on validation performance: ReduceLROnPlateau pattern
class ReduceLROnPlateau:
    """
    Reduces the learning rate when a monitored metric STOPS improving —
    a reactive (rather than purely time-based) scheduling strategy.
    This exact pattern is built into PyTorch as
    torch.optim.lr_scheduler.ReduceLROnPlateau.
    """
    
    def __init__(self, initial_lr, patience=5, factor=0.5, min_lr=1e-6):
        self.lr = initial_lr
        self.patience = patience
        self.factor = factor
        self.min_lr = min_lr
        self.best_metric = float('inf')
        self.wait_count = 0
    
    def step(self, current_metric):
        if current_metric < self.best_metric:
            self.best_metric = current_metric
            self.wait_count = 0
        else:
            self.wait_count += 1
            if self.wait_count >= self.patience:
                self.lr = max(self.lr * self.factor, self.min_lr)
                self.wait_count = 0
                print(f"  Reducing LR to {self.lr:.6f} "
                      f"(no improvement for {self.patience} epochs)")
        return self.lr


# Simulate a plateauing validation loss
scheduler = ReduceLROnPlateau(initial_lr=0.1, patience=3, factor=0.5)
simulated_val_losses = [2.0, 1.5, 1.2, 1.1, 1.05, 1.04, 1.04, 1.04, 1.04, 0.8, 0.7]

print("\nReduceLROnPlateau simulation:")
for epoch, val_loss in enumerate(simulated_val_losses, 1):
    current_lr = scheduler.step(val_loss)
    print(f"  Epoch {epoch}: val_loss={val_loss:.3f}, lr={current_lr:.6f}")
```

### Regularization as Optimization

```py
"""
REGULARIZATION can be understood through the lens of CONSTRAINED
OPTIMIZATION. Instead of just minimizing the loss, we minimize loss
PLUS a penalty term that discourages large/complex parameter values.

UNREGULARIZED:     θ* = argmin_θ  L(θ)
REGULARIZED:       θ* = argmin_θ  L(θ) + λ*R(θ)

where R(θ) is the regularization term and λ controls its strength.
"""

# ── L2 Regularization (Ridge) ──────────────────────────────────────────────
"""
R(θ) = Σ θᵢ²     (sum of squared weights)

GRADIENT of the penalty term: ∂R/∂θᵢ = 2θᵢ

This means the regularization gradient PUSHES every weight toward
ZERO, proportionally to its CURRENT magnitude — large weights get
pushed down more aggressively than small weights. This produces
SMOOTH shrinkage but rarely drives weights to EXACTLY zero.
"""

# ── L1 Regularization (Lasso) ──────────────────────────────────────────────
"""
R(θ) = Σ |θᵢ|     (sum of absolute values)

GRADIENT of the penalty term: ∂R/∂θᵢ = sign(θᵢ)    (constant magnitude!)

Because the gradient has CONSTANT magnitude regardless of how large or
small the weight already is, L1 regularization can push weights ALL
THE WAY TO EXACTLY ZERO — this produces SPARSE solutions, effectively
performing automatic feature selection.
"""

def visualize_l1_vs_l2():
    """
    Visualize WHY L1 produces sparsity and L2 doesn't, using the
    geometric interpretation: the regularization term defines a
    "constraint region" (diamond for L1, circle for L2), and the
    optimal solution occurs where the loss contours first touch
    this region.
    """
    fig, axes = plt.subplots(1, 2, figsize=(14, 6))
    
    theta1 = np.linspace(-2, 2, 200)
    theta2 = np.linspace(-2, 2, 200)
    T1, T2 = np.meshgrid(theta1, theta2)
    
    # Simulated loss landscape with an off-axis minimum
    loss_surface = (T1 - 1.5)**2 + (T2 - 0.3)**2
    
    for ax, title, constraint_type in [(axes[0], "L2 (Ridge): Circular constraint\n→ rarely hits axes exactly", "l2"),
                                         (axes[1], "L1 (Lasso): Diamond constraint\n→ often hits axes exactly (sparsity)", "l1")]:
        ax.contour(T1, T2, loss_surface, levels=15, cmap="Blues", alpha=0.6)
        
        if constraint_type == "l2":
            theta_vals = np.linspace(0, 2*np.pi, 100)
            radius = 1.0
            constraint_x = radius * np.cos(theta_vals)
            constraint_y = radius * np.sin(theta_vals)
        else:
            # Diamond shape: |x| + |y| = constant
            constraint_x = np.concatenate([np.linspace(-1,1,50), np.linspace(1,-1,50)])
            constraint_y = np.concatenate([1-np.abs(np.linspace(-1,1,50)),
                                           -(1-np.abs(np.linspace(1,-1,50)))])
        
        ax.plot(constraint_x, constraint_y, color="red", linewidth=2,
               label="Regularization constraint boundary")
        ax.scatter([1.5], [0.3], color="green", s=100, marker="*",
                  label="Unconstrained optimum", zorder=5)
        ax.set_title(title)
        ax.set_xlabel("θ1")
        ax.set_ylabel("θ2")
        ax.legend(fontsize=9)
        ax.set_aspect("equal")
        ax.axhline(0, color="gray", linewidth=0.5)
        ax.axvline(0, color="gray", linewidth=0.5)
    
    plt.tight_layout()
    plt.savefig("l1_vs_l2_geometry.png", dpi=150)
    plt.show()

visualize_l1_vs_l2()

# Numerically demonstrate sparsity induced by L1 vs L2
def train_with_regularization(X, y, reg_type="l2", lambda_reg=0.1,
                               learning_rate=0.01, n_iterations=500):
    n_features = X.shape[1]
    weights = np.random.randn(n_features) * 0.1
    
    for _ in range(n_iterations):
        predictions = X @ weights
        errors = predictions - y
        grad_loss = (2/len(X)) * X.T @ errors
        
        if reg_type == "l2":
            grad_reg = 2 * lambda_reg * weights
        elif reg_type == "l1":
            grad_reg = lambda_reg * np.sign(weights)
        else:
            grad_reg = 0
        
        weights -= learning_rate * (grad_loss + grad_reg)
    
    return weights

np.random.seed(42)
n_samples, n_features = 200, 20
X_reg = np.random.randn(n_samples, n_features)
true_weights = np.zeros(n_features)
true_weights[:5] = [3, -2, 1.5, -1, 2.5]   # Only first 5 features actually matter
y_reg = X_reg @ true_weights + np.random.normal(0, 0.5, n_samples)

weights_l1 = train_with_regularization(X_reg, y_reg, reg_type="l1", lambda_reg=0.1)
weights_l2 = train_with_regularization(X_reg, y_reg, reg_type="l2", lambda_reg=0.1)

print(f"True non-zero weights: features 0-4")
print(f"\nL1 (Lasso) learned weights:\n{np.round(weights_l1, 3)}")
print(f"Number of L1 weights near zero (<0.05): {np.sum(np.abs(weights_l1) < 0.05)}")
print(f"\nL2 (Ridge) learned weights:\n{np.round(weights_l2, 3)}")
print(f"Number of L2 weights near zero (<0.05): {np.sum(np.abs(weights_l2) < 0.05)}")
print("\n→ L1 drives many irrelevant feature weights to exactly/near zero")
print("  (automatic feature selection); L2 shrinks them but keeps them")
print("  small and non-zero (no automatic sparsity)")
```

### Constrained Optimization: Lagrange Multipliers

```py
"""
LAGRANGE MULTIPLIERS solve optimization problems with EXPLICIT
EQUALITY CONSTRAINTS:

    minimize    f(x)
    subject to  g(x) = 0

THE KEY INSIGHT: at the constrained optimum, the gradient of f must be
PARALLEL to the gradient of the constraint g (otherwise, you could
still move along the constraint surface to further decrease f). This
is expressed by introducing a LAGRANGE MULTIPLIER λ and forming the
Lagrangian:

    L(x, λ) = f(x) - λ*g(x)

Setting ∇L = 0 (with respect to both x AND λ) gives the system of
equations that characterizes the constrained optimum.

WHERE THIS APPEARS IN ML:
- Deriving the Support Vector Machine's dual formulation (the famous
  "maximize the margin subject to correct classification" problem is
  solved via Lagrange multipliers, producing the support vectors)
- PCA can be derived via Lagrange multipliers (maximize variance
  subject to the constraint that the projection direction has unit length)
- Constrained policy optimization in reinforcement learning
"""

import sympy as sp

# Example: maximize f(x,y) = xy subject to constraint x + y = 10
# (Classic problem: find dimensions of a rectangle with fixed perimeter
# that maximizes area)

x, y, lam = sp.symbols('x y lambda', real=True)

f = x * y                  # Objective: maximize area
g = x + y - 10              # Constraint: x + y = 10 (perimeter/2 = 10)

L = f - lam * g

# Take partial derivatives and set to zero
dL_dx = sp.diff(L, x)
dL_dy = sp.diff(L, y)
dL_dlam = sp.diff(L, lam)

print(f"∂L/∂x = {dL_dx} = 0")
print(f"∂L/∂y = {dL_dy} = 0")
print(f"∂L/∂λ = {dL_dlam} = 0")

solution = sp.solve([dL_dx, dL_dy, dL_dlam], [x, y, lam])
print(f"\nSolution: {solution}")

x_opt, y_opt = solution[x], solution[y]
print(f"\nOptimal x={x_opt}, y={y_opt}")
print(f"Maximum area: {x_opt * y_opt}")
print("→ Confirms the well-known result: for a fixed perimeter, a SQUARE")
print("  (x=y) maximizes the enclosed area")


# Connecting to PCA: maximize variance subject to unit-norm constraint
"""
PCA's first principal component solves:

    maximize    v^T * Σ * v        (variance along direction v)
    subject to  v^T * v = 1         (v is a unit vector)

Lagrangian: L(v, λ) = v^T Σ v - λ(v^T v - 1)

∂L/∂v = 2Σv - 2λv = 0
→ Σv = λv

THIS IS EXACTLY THE EIGENVECTOR EQUATION from Chapter 15! The Lagrange
multiplier λ turns out to be exactly the EIGENVALUE, and the optimal
direction v is exactly the corresponding EIGENVECTOR. This is the
formal derivation proving that PCA's principal components ARE the
eigenvectors of the covariance matrix — not a coincidence, but a
direct consequence of solving this constrained optimization problem.
"""
print("\n" + "="*60)
print("CONNECTION TO PCA (Chapter 15):")
print("Maximizing variance s.t. unit norm constraint, via Lagrange")
print("multipliers, leads DIRECTLY to: Σv = λv")
print("→ This is the eigenvector equation — proving PCA's principal")
print("  components are mathematically forced to be the covariance")
print("  matrix's eigenvectors, with eigenvalues = the multiplier λ")
print("="*60)
```

### Building a Complete Optimizer Comparison Framework

```py
class OptimizerBenchmark:
    """
    A unified framework for comparing optimizers on arbitrary
    differentiable functions — directly usable for understanding
    optimizer behavior before committing to one for a real model.
    """
    
    def __init__(self, f, grad_f, true_minimum=None):
        self.f = f
        self.grad_f = grad_f
        self.true_minimum = true_minimum
    
    def run_sgd(self, start, lr=0.01, n_iter=200):
        point = np.array(start, dtype=float)
        trajectory = [point.copy()]
        for _ in range(n_iter):
            point = point - lr * self.grad_f(*point)
            trajectory.append(point.copy())
        return np.array(trajectory)
    
    def run_momentum(self, start, lr=0.01, beta=0.9, n_iter=200):
        point = np.array(start, dtype=float)
        v = np.zeros_like(point)
        trajectory = [point.copy()]
        for _ in range(n_iter):
            grad = self.grad_f(*point)
            v = beta*v + (1-beta)*grad
            point = point - lr*v
            trajectory.append(point.copy())
        return np.array(trajectory)
    
    def run_rmsprop(self, start, lr=0.01, beta=0.9, eps=1e-8, n_iter=200):
        point = np.array(start, dtype=float)
        s = np.zeros_like(point)
        trajectory = [point.copy()]
        for _ in range(n_iter):
            grad = self.grad_f(*point)
            s = beta*s + (1-beta)*grad**2
            point = point - lr*grad/(np.sqrt(s)+eps)
            trajectory.append(point.copy())
        return np.array(trajectory)
    
    def run_adam(self, start, lr=0.01, beta1=0.9, beta2=0.999, eps=1e-8, n_iter=200):
        point = np.array(start, dtype=float)
        m, v = np.zeros_like(point), np.zeros_like(point)
        trajectory = [point.copy()]
        for t in range(1, n_iter+1):
            grad = self.grad_f(*point)
            m = beta1*m + (1-beta1)*grad
            v = beta2*v + (1-beta2)*grad**2
            m_hat = m/(1-beta1**t)
            v_hat = v/(1-beta2**t)
            point = point - lr*m_hat/(np.sqrt(v_hat)+eps)
            trajectory.append(point.copy())
        return np.array(trajectory)
    
    def benchmark_all(self, start, n_iter=200, lr_sgd=0.01, lr_momentum=0.01,
                      lr_rmsprop=0.01, lr_adam=0.01):
        results = {
            "SGD": self.run_sgd(start, lr=lr_sgd, n_iter=n_iter),
            "Momentum": self.run_momentum(start, lr=lr_momentum, n_iter=n_iter),
            "RMSProp": self.run_rmsprop(start, lr=lr_rmsprop, n_iter=n_iter),
            "Adam": self.run_adam(start, lr=lr_adam, n_iter=n_iter)
        }
        return results
    
    def plot_comparison(self, results, title="Optimizer Comparison"):
        fig, axes = plt.subplots(1, 2, figsize=(15, 6))
        
        # Loss curves
        for name, trajectory in results.items():
            losses = [self.f(*p) for p in trajectory]
            axes[0].plot(losses, label=name, linewidth=2)
        axes[0].set_yscale("log")
        axes[0].set_xlabel("Iteration")
        axes[0].set_ylabel("Loss (log scale)")
        axes[0].set_title("Convergence Speed")
        axes[0].legend()
        axes[0].grid(alpha=0.3)
        
        # Trajectories on contour plot (only works for 2D)
        if len(results["SGD"][0]) == 2:
            x_min = min(traj[:,0].min() for traj in results.values()) - 1
            x_max = max(traj[:,0].max() for traj in results.values()) + 1
            y_min = min(traj[:,1].min() for traj in results.values()) - 1
            y_max = max(traj[:,1].max() for traj in results.values()) + 1
            
            xx = np.linspace(x_min, x_max, 100)
            yy = np.linspace(y_min, y_max, 100)
            XX, YY = np.meshgrid(xx, yy)
            ZZ = self.f(XX, YY)
            
            axes[1].contour(XX, YY, ZZ, levels=20, cmap="gray", alpha=0.4)
            for name, trajectory in results.items():
                axes[1].plot(trajectory[:,0], trajectory[:,1], '-',
                           label=name, linewidth=1.5, alpha=0.8)
            if self.true_minimum is not None:
                axes[1].scatter(*self.true_minimum, color="black", marker="*",
                              s=200, label="True minimum", zorder=10)
            axes[1].set_title("Optimization Trajectories")
            axes[1].legend()
        
        plt.tight_layout()
        return fig


# Test on the Rosenbrock function — a classic, deliberately difficult
# optimization benchmark with a narrow, curved valley
def rosenbrock(x, y, a=1, b=100):
    return (a - x)**2 + b*(y - x**2)**2

def rosenbrock_grad(x, y, a=1, b=100):
    dx = -2*(a-x) - 4*b*x*(y - x**2)
    dy = 2*b*(y - x**2)
    return np.array([dx, dy])

benchmark = OptimizerBenchmark(rosenbrock, rosenbrock_grad, true_minimum=(1, 1))
results = benchmark.benchmark_all(
    start=[-1.5, 2],
    n_iter=2000,
    lr_sgd=0.0007,
    lr_momentum=0.0007,
    lr_rmsprop=0.005,
    lr_adam=0.01
)

fig = benchmark.plot_comparison(results, title="Optimizer Comparison on Rosenbrock Function")
plt.savefig("optimizer_benchmark_rosenbrock.png", dpi=150)
plt.show()

print("\nFinal results on the Rosenbrock function (true minimum at (1,1), loss=0):")
for name, trajectory in results.items():
    final_point = trajectory[-1]
    final_loss = rosenbrock(*final_point)
    distance_to_true = np.linalg.norm(final_point - np.array([1,1]))
    print(f"  {name:10s}: point={final_point}, loss={final_loss:.6f}, "
          f"distance to true min={distance_to_true:.4f}")
```

### Common Mistakes

### Learning Rate Too High or Too Low

```py
"""
TOO HIGH: loss diverges or oscillates wildly, never settling
TOO LOW: training is painfully slow, may appear "stuck" when it's
         actually just creeping toward the minimum extremely gradually

PRACTICAL DEBUGGING: if loss explodes to NaN/inf, your learning rate
is almost certainly too high (or there's a numerical stability issue
like missing gradient clipping). If loss decreases but agonizingly
slowly, try increasing the learning rate by 3-10x before concluding
something else is wrong.
"""

def f_demo(x):
    return x**2

def grad_demo(x):
    return 2*x

# Too high — diverges
x = 5.0
print("Learning rate TOO HIGH (lr=1.1):")
for i in range(6):
    x = x - 1.1 * grad_demo(x)
    print(f"  Step {i}: x={x:.4f}")

# Reasonable
x = 5.0
print("\nLearning rate REASONABLE (lr=0.1):")
for i in range(6):
    x = x - 0.1 * grad_demo(x)
    print(f"  Step {i}: x={x:.4f}")
```

### Forgetting to Reset Gradients (PyTorch-style frameworks)

"""
In frameworks like PyTorch, gradients ACCUMULATE by default across
multiple backward() calls — this is intentional (it enables gradient
accumulation for effectively larger batch sizes on limited memory),
but it is a VERY common bug source if you forget optimizer.zero_grad()
before each new backward pass, causing gradients from previous batches
to incorrectly contaminate the current update.
"""

### Using the Wrong Optimizer for the Wrong Stage

"""
COMMON PRACTICAL GUIDANCE:
- Adam/AdamW: excellent general-purpose default, especially for
  transformers and most deep learning tasks
- SGD with momentum: still often preferred for some computer vision
  tasks (e.g., training ResNets from scratch) where it can achieve
  slightly better final generalization, at the cost of needing more
  careful learning rate tuning/scheduling
- A common mistake is using SGD's default learning rates with Adam
  (or vice versa) — these optimizers have very different effective
  step sizes for the "same" nominal learning rate value, and
  hyperparameters tuned for one rarely transfer directly to the other
"""

### Interview Questions

### Beginner Level

What is the difference between batch, stochastic, and mini-batch gradient descent?

Batch gradient descent computes the gradient using the entire training dataset before each parameter update — accurate but slow per step. Stochastic gradient descent (SGD) uses a single random sample per update — very fast but extremely noisy. Mini-batch gradient descent is the practical compromise, using a small subset (e.g., 32-256 samples) per update, balancing gradient estimate stability with computational efficiency, and crucially enabling GPU-parallelized matrix operations — this is what virtually all modern deep learning training actually uses.

Why do we need a learning rate, and what happens if it's set incorrectly?

The learning rate controls the size of each parameter update step in gradient descent. If too high, updates can overshoot the minimum repeatedly, causing the loss to oscillate or diverge entirely (sometimes to NaN). If too low, the model converges extremely slowly, potentially requiring far more training time/iterations than practical, or appearing to get "stuck" when it's actually just making very gradual progress.

What is momentum in the context of optimization, and what problem does it solve?

Momentum maintains a running, exponentially-weighted average of past gradients and uses this average (rather than just the current gradient) to update parameters. This helps gradient descent build up speed in directions where gradients are consistently pointing the same way, while damping oscillations in directions where the gradient keeps flipping sign — particularly valuable on ill-conditioned (elongated) loss landscapes where plain gradient descent tends to zig-zag slowly toward the minimum.

### Intermediate Level

Explain how Adam combines the benefits of momentum and RMSProp.

Adam maintains two separate exponentially-weighted moving averages: the first moment (m), which is essentially momentum — an average of past gradients, smoothing the descent direction; and the second moment (v), which is an average of past squared gradients, used to adaptively scale the effective learning rate per parameter (RMSProp's contribution) — parameters with consistently large gradients get smaller effective steps, and vice versa. Adam combines both by computing the update as the momentum term divided by the square root of the adaptive scaling term, with bias-correction applied to both moments to account for their zero initialization, especially important in early training steps.

Why does L1 regularization tend to produce sparse solutions while L2 does not?

L1 regularization's penalty gradient with respect to any weight has CONSTANT magnitude (sign(θ)) regardless of how large or small that weight currently is — this constant "pull toward zero" can fully overcome a small loss gradient and drive the weight all the way to exactly zero. L2 regularization's penalty gradient is proportional to the weight's current value (2θ) — as the weight shrinks toward zero, the shrinking force ALSO shrinks proportionally, meaning it asymptotically approaches but essentially never reaches exactly zero. Geometrically, L1's constraint region is a diamond with sharp corners on the coordinate axes, making it much more likely that the optimal point (where loss contours first touch the constraint) lands exactly on an axis (some weights = 0); L2's circular constraint region has no such corners.

What is learning rate warmup, and why is it especially important for training transformers?

Learning rate warmup gradually increases the learning rate from a small (or zero) value up to its target value over the first portion of training, rather than starting immediately at full strength. This is especially important for adaptive optimizers like Adam used with transformers because Adam's adaptive per-parameter learning rate estimates (based on running averages of gradient moments) are statistically unreliable in the very first few steps, when very little gradient history has been accumulated — applying a large learning rate to these unreliable early estimates can cause training instability. Warmup lets these internal statistics stabilize gradually before the model is subjected to full-strength updates, and has become standard practice (combined with cosine or linear decay afterward) for training virtually all modern large language models.

### Advanced Level

Derive why AdamW's "decoupled" weight decay is theoretically more correct than adding L2 regularization directly to the loss function when using Adam.

When L2 regularization is added directly to the loss (L_total = L + λ‖θ‖²), its gradient contribution (2λθ) gets bundled together with the task loss gradient and is therefore subject to the SAME adaptive scaling that Adam applies via division by √v̂_t. This means a parameter with historically large gradients (and thus large v̂_t) receives proportionally LESS effective weight decay than a parameter with historically small gradients — an unintended interaction that distorts the regularization's intended uniform shrinkage effect. AdamW instead applies the weight decay term as a separate, direct subtraction (θ_t - α·λ·θ_t) AFTER the adaptive Adam update, completely decoupled from the gradient-based adaptive scaling — ensuring every parameter experiences the SAME proportional shrinkage toward zero, exactly matching the originally intended behavior of weight decay as understood in plain SGD. This theoretical correction has been empirically validated to produce meaningfully better generalization in practice, which is why AdamW (not vanilla Adam) is now the standard optimizer for training transformer-based language models.

Explain, using the Hessian and condition number concepts from Chapter 18, why adaptive optimizers like Adam tend to handle ill-conditioned loss landscapes better than plain SGD.

An ill-conditioned loss landscape has a Hessian with a high condition number — a large ratio between its largest and smallest eigenvalues, meaning curvature varies dramatically across different directions (steep in some directions, nearly flat in others). Plain SGD uses a single global learning rate for all parameters; this rate must be small enough to avoid divergence in the steep-curvature directions, but that same small rate then causes painfully slow progress in the flat-curvature directions — exactly the "zig-zagging" behavior demonstrated in this chapter's momentum visualization. Adam's second-moment term (v_t, the running average of squared gradients) effectively estimates the local gradient magnitude PER PARAMETER, and dividing by √v̂_t rescales each parameter's effective step size inversely to its typical gradient magnitude — parameters experiencing large, steep gradients get dampened, while parameters experiencing small, flat gradients get amplified. This per-parameter adaptive rescaling acts as a crude, computationally cheap approximation to preconditioning by the (inverse) Hessian, achieving some of the benefits of second-order optimization methods (which directly use Hessian curvature information) without ever explicitly computing or storing the full Hessian matrix, which would be computationally intractable for models with millions or billions of parameters.

### Practical Exercises

Exercise 1: Implement Nesterov Accelerated Gradient (a momentum variant that looks ahead before computing the gradient) and compare its convergence trajectory to standard momentum on the ill-conditioned function from this chapter.

Exercise 2: Implement a from-scratch version of the AdaGrad optimizer (the predecessor to RMSProp that accumulates squared gradients WITHOUT decay), and explain numerically why its learning rate effectively shrinks to near-zero over long training runs — motivating RMSProp's exponential moving average fix.

Exercise 3: Using the OptimizerBenchmark framework from this chapter, test all four optimizers on at least two additional challenging 2D test functions (research "optimization benchmark functions" — try Beale's function or the Himmelblau function), and write up which optimizer performs best on each and why.

Exercise 4: Implement gradient clipping (clip gradients to a maximum norm before applying the update) and demonstrate on a toy example with occasional extremely large gradient spikes how clipping prevents training instability that would otherwise occur.

Exercise 5: Derive, using Lagrange multipliers, the solution to the constrained optimization problem "minimize x² + y² subject to x + 2y = 5" by hand, then verify your answer using scipy.optimize.minimize with constraints.

### Mini Project: Optimizer Library With Real Neural Network Training

```py
# optimizer_library.py
# A complete, from-scratch optimizer library applied to actual
# neural network training — bringing together every concept
# from this chapter into one cohesive, testable system

import numpy as np
from typing import Dict, List, Callable
from dataclasses import dataclass, field


class Optimizer:
    """Base class for all optimizers in this library"""
    
    def __init__(self, learning_rate: float = 0.01):
        self.lr = learning_rate
        self.t = 0   # Time step counter
    
    def step(self, params: Dict[str, np.ndarray],
            grads: Dict[str, np.ndarray]) -> None:
        raise NotImplementedError
    
    def zero_state(self):
        """Reset any internal optimizer state (call when starting fresh training)"""
        self.t = 0


class SGD(Optimizer):
    """Plain stochastic/mini-batch gradient descent, optionally with momentum"""
    
    def __init__(self, learning_rate=0.01, momentum=0.0):
        super().__init__(learning_rate)
        self.momentum = momentum
        self.velocity = {}
    
    def step(self, params, grads):
        for key in params:
            if key not in self.velocity:
                self.velocity[key] = np.zeros_like(params[key])
            
            self.velocity[key] = (self.momentum * self.velocity[key] -
                                  self.lr * grads[key])
            params[key] += self.velocity[key]


class RMSProp(Optimizer):
    def __init__(self, learning_rate=0.01, beta=0.9, epsilon=1e-8):
        super().__init__(learning_rate)
        self.beta = beta
        self.epsilon = epsilon
        self.s = {}
    
    def step(self, params, grads):
        for key in params:
            if key not in self.s:
                self.s[key] = np.zeros_like(params[key])
            
            self.s[key] = self.beta * self.s[key] + (1-self.beta) * grads[key]**2
            params[key] -= self.lr * grads[key] / (np.sqrt(self.s[key]) + self.epsilon)


class Adam(Optimizer):
    def __init__(self, learning_rate=0.001, beta1=0.9, beta2=0.999, epsilon=1e-8):
        super().__init__(learning_rate)
        self.beta1 = beta1
        self.beta2 = beta2
        self.epsilon = epsilon
        self.m = {}
        self.v = {}
    
    def step(self, params, grads):
        self.t += 1
        for key in params:
            if key not in self.m:
                self.m[key] = np.zeros_like(params[key])
                self.v[key] = np.zeros_like(params[key])
            
            self.m[key] = self.beta1*self.m[key] + (1-self.beta1)*grads[key]
            self.v[key] = self.beta2*self.v[key] + (1-self.beta2)*grads[key]**2
            
            m_hat = self.m[key] / (1 - self.beta1**self.t)
            v_hat = self.v[key] / (1 - self.beta2**self.t)
            
            params[key] -= self.lr * m_hat / (np.sqrt(v_hat) + self.epsilon)


class AdamW(Optimizer):
    """Adam with decoupled weight decay — the modern LLM-training default"""
    
    def __init__(self, learning_rate=0.001, beta1=0.9, beta2=0.999,
                epsilon=1e-8, weight_decay=0.01):
        super().__init__(learning_rate)
        self.beta1 = beta1
        self.beta2 = beta2
        self.epsilon = epsilon
        self.weight_decay = weight_decay
        self.m = {}
        self.v = {}
    
    def step(self, params, grads):
        self.t += 1
        for key in params:
            if key not in self.m:
                self.m[key] = np.zeros_like(params[key])
                self.v[key] = np.zeros_like(params[key])
            
            self.m[key] = self.beta1*self.m[key] + (1-self.beta1)*grads[key]
            self.v[key] = self.beta2*self.v[key] + (1-self.beta2)*grads[key]**2
            
            m_hat = self.m[key] / (1 - self.beta1**self.t)
            v_hat = self.v[key] / (1 - self.beta2**self.t)
            
            # Decoupled weight decay: applied directly to params, not through gradients
            params[key] -= self.lr * (m_hat / (np.sqrt(v_hat) + self.epsilon) +
                                       self.weight_decay * params[key])


# ── A Simple Neural Network for Testing the Optimizers ───────────────────────

class SimpleNN:
    """A minimal 2-layer neural network using only NumPy, with
    parameters stored in a dict so any Optimizer subclass can update them"""
    
    def __init__(self, input_size, hidden_size, output_size, seed=42):
        rng = np.random.default_rng(seed)
        self.params = {
            "W1": rng.normal(0, np.sqrt(2/input_size), (input_size, hidden_size)),
            "b1": np.zeros(hidden_size),
            "W2": rng.normal(0, np.sqrt(2/hidden_size), (hidden_size, output_size)),
            "b2": np.zeros(output_size)
        }
        self.cache = {}
    
    def forward(self, X):
        self.cache["X"] = X
        self.cache["Z1"] = X @ self.params["W1"] + self.params["b1"]
        self.cache["A1"] = np.maximum(0, self.cache["Z1"])    # ReLU
        self.cache["Z2"] = self.cache["A1"] @ self.params["W2"] + self.params["b2"]
        return self.cache["Z2"]
    
    def backward(self, y_true):
        """Compute gradients via the chain rule (manual backprop)"""
        n = len(y_true)
        Z2 = self.cache["Z2"]
        
        dZ2 = (2/n) * (Z2 - y_true.reshape(-1,1))   # MSE loss gradient
        
        grads = {}
        grads["W2"] = self.cache["A1"].T @ dZ2
        grads["b2"] = dZ2.sum(axis=0)
        
        dA1 = dZ2 @ self.params["W2"].T
        dZ1 = dA1 * (self.cache["Z1"] > 0)   # ReLU derivative
        
        grads["W1"] = self.cache["X"].T @ dZ1
        grads["b1"] = dZ1.sum(axis=0)
        
        return grads
    
    def compute_loss(self, y_true):
        predictions = self.cache["Z2"].flatten()
        return np.mean((predictions - y_true) ** 2)


def train_with_optimizer(optimizer: Optimizer, X, y,
                          hidden_size=16, n_epochs=200,
                          batch_size=32, seed=42):
    """Train a SimpleNN using the given optimizer, return loss history"""
    model = SimpleNN(input_size=X.shape[1], hidden_size=hidden_size,
                     output_size=1, seed=seed)
    
    rng = np.random.default_rng(seed)
    n = len(X)
    loss_history = []
    
    for epoch in range(n_epochs):
        indices = rng.permutation(n)
        epoch_losses = []
        
        for start in range(0, n, batch_size):
            batch_idx = indices[start:start+batch_size]
            X_batch, y_batch = X[batch_idx], y[batch_idx]
            
            model.forward(X_batch)
            loss = model.compute_loss(y_batch)
            grads = model.backward(y_batch)
            
            optimizer.step(model.params, grads)
            epoch_losses.append(loss)
        
        loss_history.append(np.mean(epoch_losses))
    
    return model, loss_history


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    np.random.seed(42)
    
    # Generate a nonlinear regression dataset
    n_samples = 500
    X = np.random.uniform(-3, 3, (n_samples, 2))
    y = (np.sin(X[:, 0]) * np.cos(X[:, 1]) +
         0.1 * np.random.randn(n_samples))
    
    optimizers_to_test = {
        "SGD (lr=0.01)": SGD(learning_rate=0.01),
        "SGD+Momentum (lr=0.01)": SGD(learning_rate=0.01, momentum=0.9),
        "RMSProp (lr=0.001)": RMSProp(learning_rate=0.001),
        "Adam (lr=0.001)": Adam(learning_rate=0.001),
        "AdamW (lr=0.001)": AdamW(learning_rate=0.001, weight_decay=0.001)
    }
    
    print("=" * 60)
    print("  TRAINING THE SAME NETWORK WITH DIFFERENT OPTIMIZERS")
    print("=" * 60)
    
    results = {}
    for name, optimizer in optimizers_to_test.items():
        model, loss_history = train_with_optimizer(
            optimizer, X, y, hidden_size=16, n_epochs=200, batch_size=32
        )
        results[name] = loss_history
        print(f"{name:30s}: final loss = {loss_history[-1]:.6f}")
    
    # Plot comparison
    import matplotlib.pyplot as plt
    fig, ax = plt.subplots(figsize=(10, 6))
    for name, loss_history in results.items():
        ax.plot(loss_history, label=name, linewidth=2)
    ax.set_xlabel("Epoch")
    ax.set_ylabel("MSE Loss")
    ax.set_yscale("log")
    ax.set_title("Optimizer Comparison: Training the Same Network from Scratch")
    ax.legend()
    ax.grid(alpha=0.3)
    plt.savefig("optimizer_library_comparison.png", dpi=150)
    plt.show()
    
    print("\n" + "=" * 60)
    print("All optimizers in this library were built directly from the")
    print("mathematical update rules derived in this chapter — no")
    print("PyTorch/TensorFlow used. This IS what those frameworks do")
    print("internally, generalized to arbitrary tensor shapes and")
    print("integrated with automatic differentiation (Chapter 18).")
    print("=" * 60)
```

### Chapter Summary

- ML training is fundamentally an optimization problem: find parameters that minimize a loss function, typically with no closed-form solution, requiring iterative methods

- Convex functions guarantee gradient descent finds the global minimum; non-convex landscapes (virtually all deep learning) offer no such guarantee, though high-dimensional landscapes are dominated by saddle points rather than bad local minima

- Mini-batch gradient descent is the practical standard, balancing the stability of full-batch gradients against the speed and GPU-parallelism benefits of smaller updates

- Momentum smooths optimization trajectories by incorporating a running average of past gradients, dramatically reducing zig-zagging on ill-conditioned landscapes

- RMSProp adapts the learning rate per-parameter based on recent squared gradient magnitudes; Adam combines this with momentum, becoming the default optimizer for most deep learning tasks

- AdamW decouples weight decay from the adaptive gradient scaling, fixing a subtle flaw in naive L2 regularization with Adam — now standard for training transformers

- Learning rate scheduling (warmup, cosine decay, step decay, plateau-based reduction) significantly impacts training stability and final performance

- L1 regularization induces sparsity (constant-magnitude gradient pull toward zero); L2 regularization shrinks weights smoothly without forcing exact zeros

- Lagrange multipliers solve constrained optimization problems by finding where the objective's gradient aligns with the constraint's gradient — this framework directly derives PCA's eigenvector solution and SVM's dual formulation

- Choosing the right optimizer, learning rate, and schedule is an empirical, problem-dependent decision — Adam/AdamW is a strong default starting point for most modern deep learning work

### Cheat Sheet

# Gradient descent update
theta = theta - learning_rate * gradient

# Momentum
v = beta * v + (1-beta) * grad
theta = theta - lr * v

# RMSProp
s = beta * s + (1-beta) * grad**2
theta = theta - lr * grad / (sqrt(s) + eps)

# Adam
m = beta1*m + (1-beta1)*grad
v = beta2*v + (1-beta2)*grad**2
m_hat = m / (1 - beta1**t)
v_hat = v / (1 - beta2**t)
theta = theta - lr * m_hat / (sqrt(v_hat) + eps)

# AdamW (decoupled weight decay)
theta = theta - lr * (m_hat/(sqrt(v_hat)+eps) + weight_decay*theta)

# L1 / L2 regularization gradients
grad_L1 = lambda_reg * sign(theta)     # constant magnitude → sparsity
grad_L2 = 2 * lambda_reg * theta       # proportional → smooth shrinkage

# Common defaults
SGD:    lr=0.01-0.1,   momentum=0.9
Adam:   lr=0.001,      beta1=0.9, beta2=0.999
AdamW:  lr=0.0001-0.001, weight_decay=0.01

### Revision Notes

- Batch GD: stable but slow; SGD: fast but noisy; mini-batch: the practical default

- Momentum smooths the path; RMSProp adapts per-parameter step size; Adam = both combined

- AdamW decouples weight decay from adaptive scaling — standard for transformers

- Convex landscapes: gradient descent finds the global minimum guaranteed

- Non-convex (deep learning): no guarantee, but high-dim landscapes favor saddle points over bad minima

- Learning rate warmup stabilizes early Adam steps when moment estimates are unreliable

- L1 → sparsity (constant gradient pull); L2 → smooth shrinkage (proportional gradient pull)

- Lagrange multipliers: constrained optimum occurs where ∇f is parallel to ∇g

- PCA's eigenvector solution is a direct consequence of Lagrange multipliers applied to "maximize variance s.t. unit norm"

- Gradient clipping prevents instability from occasional extreme gradient spikes

### Further Reading

- "An overview of gradient descent optimization algorithms" by Sebastian Ruder: https://www.ruder.io/optimizing-gradient-descent/

- Adam paper (Kingma & Ba, 2014): https://arxiv.org/abs/1412.6980

- AdamW paper "Decoupled Weight Decay Regularization" (Loshchilov & Hutter): https://arxiv.org/abs/1711.05101

- Distill.pub — "Why Momentum Really Works": https://distill.pub/2017/momentum/

- CS231n Stanford Notes on Optimization: https://cs231n.github.io/optimization-1/

### Assignment

Build a Complete Optimizer Diagnostic and Tuning Toolkit:

- Extend this chapter's optimizer library with Nesterov Momentum, AdaGrad, and a learning rate scheduler wrapper that can be combined with ANY optimizer

- Implement automated learning rate range testing ("LR finder," inspired by the technique from the fast.ai library): train for a few hundred steps with an exponentially increasing learning rate, plot loss vs. learning rate, and automatically suggest a good starting learning rate based on where the loss decreases most steeply

- Build a diagnostic function that detects common optimization pathologies during training: exploding gradients (loss → NaN/inf), vanishing gradients (gradient norms near zero despite high loss), and oscillating loss (high variance in recent loss values) — each with a specific actionable suggestion

- Implement gradient clipping (by norm and by value) as a wrapper that can be applied before any optimizer's step

- Train the same network from this chapter's mini project on a harder synthetic dataset using your complete toolkit: run the LR finder first, apply the suggested learning rate with warmup+cosine decay, monitor for pathologies in real time, and apply gradient clipping if needed

- Write a final report comparing training stability and final loss with vs. without each toolkit feature enabled

================================================

