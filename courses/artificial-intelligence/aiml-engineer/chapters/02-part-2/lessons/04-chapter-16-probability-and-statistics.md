---
lesson_id: AIML-ENGINEER-CH02-L04
title: "Probability and Statistics"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 42
order: 4
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-16-probability-and-statistics"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Probability and Statistics

### Learning Objectives

By the end of this chapter you will be able to:

- Reason rigorously about probability using axioms, conditional probability, and Bayes' theorem

- Distinguish discrete and continuous random variables and work with their distributions

- Identify and apply the key probability distributions used throughout ML

- Compute and interpret expectation, variance, covariance, and correlation

- Understand the Central Limit Theorem and why it matters for ML

- Derive and apply Maximum Likelihood Estimation to recover familiar loss functions

- Understand Bayesian inference as an alternative to point-estimate thinking

- Answer probability interview questions with both intuition and mathematical rigor

### Introduction

Machine learning is, at its mathematical core, applied probability. A classifier's softmax output is a probability distribution. A loss function is almost always derived from a likelihood. Dropout is a random process. Naive Bayes is literally Bayes' theorem. Even the randomness in train/test splits, weight initialization, and data augmentation is probability in action.

This chapter builds your probabilistic reasoning from the axioms up, always connecting back to where the concept shows up in a model you will actually train.

### Sample Space, Events, and Probability Axioms

```py
"""
SAMPLE SPACE (Ω): the set of all possible outcomes of a random experiment.
EVENT: any subset of the sample space — something we can assign a probability to.

Example: rolling a fair six-sided die.
Ω = {1, 2, 3, 4, 5, 6}
Event A = "roll is even" = {2, 4, 6}

KOLMOGOROV'S AXIOMS (the formal foundation of probability):
1. P(A) ≥ 0 for any event A                    (probabilities are non-negative)
2. P(Ω) = 1                                      (something in the sample space must happen)
3. If A and B are mutually exclusive (disjoint),
   P(A ∪ B) = P(A) + P(B)                       (probabilities of disjoint events add)

Everything else in probability theory is derived from these three axioms.
"""

import numpy as np

# Simulating to build intuition
np.random.seed(42)
n_rolls = 100_000
rolls = np.random.randint(1, 7, n_rolls)

p_even_empirical = np.mean(rolls % 2 == 0)
print(f"Empirical P(even): {p_even_empirical:.4f}")   # Should approach 0.5
print(f"Theoretical P(even): {3/6:.4f}")
```

### Set Operations on Events

```py
"""
Union (A ∪ B):       "A or B happens"
Intersection (A ∩ B): "A and B both happen"
Complement (A^c):     "A does not happen"

INCLUSION-EXCLUSION PRINCIPLE:
P(A ∪ B) = P(A) + P(B) - P(A ∩ B)

(We subtract the overlap to avoid double-counting it)
"""

# Example: drawing a card from a standard deck
# A = "card is a King"     → P(A) = 4/52
# B = "card is a Heart"    → P(B) = 13/52
# A ∩ B = "King of Hearts" → P(A∩B) = 1/52

P_A = 4/52
P_B = 13/52
P_A_and_B = 1/52
P_A_or_B = P_A + P_B - P_A_and_B
print(f"P(King or Heart) = {P_A_or_B:.4f} = {P_A_or_B*52:.0f}/52")

# Verify by simulation
np.random.seed(42)
n_draws = 1_000_000
ranks = np.random.randint(0, 13, n_draws)    # 0=Ace ... 12=King
suits = np.random.randint(0, 4, n_draws)      # 0=Hearts, 1,2,3=other suits

is_king = ranks == 12
is_heart = suits == 0
king_or_heart = is_king | is_heart            # OR for events

print(f"Empirical P(King or Heart): {np.mean(king_or_heart):.4f}")
```

### Conditional Probability and Bayes' Theorem

### Conditional Probability

```py
"""
P(A | B) = "the probability of A GIVEN THAT B has already happened"

           P(A ∩ B)
P(A | B) = ────────         (defined only when P(B) > 0)
            P(B)

Conditioning UPDATES our probability based on new information.
"""

# Example: medical testing
# Disease prevalence: P(Disease) = 0.01 (1% of population)
# Test sensitivity: P(Positive | Disease) = 0.95 (95% true positive rate)
# Test false positive rate: P(Positive | No Disease) = 0.05

P_disease = 0.01
P_positive_given_disease = 0.95
P_positive_given_no_disease = 0.05
P_no_disease = 1 - P_disease

# What is P(Positive)? Use the LAW OF TOTAL PROBABILITY
P_positive = (P_positive_given_disease * P_disease +
              P_positive_given_no_disease * P_no_disease)
print(f"P(Positive test result) = {P_positive:.4f}")
```

### Bayes' Theorem — The Single Most Important Formula in ML

```py
"""
BAYES' THEOREM:

           P(B | A) * P(A)
P(A | B) = ────────────────
                P(B)

In words: it lets you FLIP a conditional probability —
given P(B|A), compute P(A|B).

This is the mathematical foundation of:
- Naive Bayes classifiers
- Bayesian inference and Bayesian neural networks
- A/B testing interpretation
- Spam filtering
- Medical diagnosis reasoning
- LLM calibration and uncertainty estimation
"""

def bayes_theorem(P_B_given_A: float, P_A: float, P_B: float) -> float:
    return (P_B_given_A * P_A) / P_B

# THE CLASSIC EXAMPLE: given a positive test, what's P(Disease | Positive)?
# This is the OPPOSITE direction from what the test directly tells us!

P_disease_given_positive = bayes_theorem(
    P_B_given_A=P_positive_given_disease,   # P(Positive | Disease) = 0.95
    P_A=P_disease,                           # P(Disease) = 0.01
    P_B=P_positive                           # P(Positive) computed above
)

print(f"P(Disease | Positive test) = {P_disease_given_positive:.4f}")
print(f"As a percentage: {P_disease_given_positive:.1%}")

"""
COUNTERINTUITIVE RESULT: even with a 95%-accurate test, a positive result
only means about 16% chance of actually having the disease!

WHY: the disease is RARE (1% prevalence). Among 10,000 people:
- 100 have the disease → 95 test positive (true positives)
- 9,900 don't have it → 495 test positive anyway (false positives, 5% of 9900)
- Total positives: 95 + 495 = 590
- Of those, only 95 actually have the disease: 95/590 ≈ 16.1%

This is the BASE RATE FALLACY — ignoring how rare an event is leads to
wildly overconfident conclusions from imperfect evidence. This exact
reasoning applies to interpreting any classifier's precision on
imbalanced datasets — a model can have 95% accuracy and still be nearly
useless if it's just always predicting the majority class.
"""

# Verify by simulation
np.random.seed(42)
n_people = 1_000_000
has_disease = np.random.random(n_people) < P_disease

test_positive = np.zeros(n_people, dtype=bool)
test_positive[has_disease] = np.random.random(has_disease.sum()) < P_positive_given_disease
test_positive[~has_disease] = np.random.random((~has_disease).sum()) < P_positive_given_no_disease

empirical_result = has_disease[test_positive].mean()
print(f"\nEmpirical P(Disease | Positive): {empirical_result:.4f}")
```

### Bayes' Theorem Terminology

"""
P(A | B) = P(B | A) * P(A) / P(B)

Each term has a name used constantly in ML literature:

P(A)        — PRIOR        (belief before seeing evidence)
P(B | A)    — LIKELIHOOD   (how probable the evidence is, given the hypothesis)
P(A | B)    — POSTERIOR    (updated belief after seeing evidence)
P(B)        — EVIDENCE     (normalizing constant, "marginal likelihood")

In Naive Bayes classification:
P(Class | Features) ∝ P(Features | Class) * P(Class)
     posterior            likelihood          prior
"""

### Random Variables

```py
"""
A RANDOM VARIABLE is a function that maps outcomes in a sample space to
numbers. It lets us do math (expectation, variance) on random phenomena.

DISCRETE random variable: takes countable values (e.g., number of heads
in 10 coin flips: 0, 1, 2, ..., 10)

CONTINUOUS random variable: takes any value in a continuous range
(e.g., a model's prediction probability: any value in [0, 1])
"""

# Discrete example: rolling two dice, X = sum of both dice
import itertools

outcomes = list(itertools.product(range(1, 7), range(1, 7)))
sums = [a + b for a, b in outcomes]

from collections import Counter
sum_counts = Counter(sums)
total_outcomes = len(outcomes)

print("Probability Mass Function (PMF) for sum of two dice:")
for s in sorted(sum_counts):
    prob = sum_counts[s] / total_outcomes
    bar = "█" * int(prob * 100)
    print(f"  P(X={s:2d}) = {prob:.4f} {bar}")
```

### Probability Distributions

### Discrete Distributions

```py
import numpy as np
from scipy import stats
import matplotlib.pyplot as plt

fig, axes = plt.subplots(2, 2, figsize=(14, 10))

# ── Bernoulli Distribution ─────────────────────────────────────────────────
"""
Models a SINGLE binary trial (success/failure).
Parameter: p (probability of success)
Used directly as the distribution underlying binary classification labels.
"""
p = 0.3
bernoulli_samples = np.random.binomial(1, p, 10000)
axes[0,0].hist(bernoulli_samples, bins=2, rwidth=0.5, color="steelblue")
axes[0,0].set_title(f"Bernoulli(p={p})")
axes[0,0].set_xticks([0, 1])

# ── Binomial Distribution ──────────────────────────────────────────────────
"""
Models the NUMBER OF SUCCESSES in n independent Bernoulli trials.
Parameters: n (trials), p (success probability)
PMF: P(X=k) = C(n,k) * p^k * (1-p)^(n-k)
Used to model: number of correct predictions out of n test samples
(if independent and identically distributed)
"""
n, p = 20, 0.4
binomial_samples = np.random.binomial(n, p, 10000)
axes[0,1].hist(binomial_samples, bins=range(0, n+2), color="coral", align="left")
axes[0,1].set_title(f"Binomial(n={n}, p={p})")
axes[0,1].axvline(n*p, color="red", linestyle="--", label=f"Mean = np = {n*p}")
axes[0,1].legend()

# ── Poisson Distribution ───────────────────────────────────────────────────
"""
Models the NUMBER OF EVENTS occurring in a fixed interval, given a
constant average rate λ, when events occur independently.
Used to model: number of API requests per minute, number of typos in
a document, number of rare events in a time window.
"""
lam = 4
poisson_samples = np.random.poisson(lam, 10000)
axes[1,0].hist(poisson_samples, bins=range(0, 16), color="seagreen", align="left")
axes[1,0].set_title(f"Poisson(λ={lam})")
axes[1,0].axvline(lam, color="red", linestyle="--", label=f"Mean = λ = {lam}")
axes[1,0].legend()

# ── Geometric Distribution ─────────────────────────────────────────────────
"""
Models the NUMBER OF TRIALS until the first success.
Used to model: number of API retries until success, number of samples
to draw before finding a rare class example.
"""
p_geom = 0.3
geom_samples = np.random.geometric(p_geom, 10000)
axes[1,1].hist(geom_samples, bins=range(1, 20), color="purple", align="left")
axes[1,1].set_title(f"Geometric(p={p_geom})")
axes[1,1].axvline(1/p_geom, color="red", linestyle="--", label=f"Mean = 1/p = {1/p_geom:.2f}")
axes[1,1].legend()

plt.tight_layout()
plt.savefig("discrete_distributions.png", dpi=150)
plt.show()
```

### Continuous Distributions

```py
fig, axes = plt.subplots(2, 3, figsize=(18, 10))

# ── Normal (Gaussian) Distribution ─────────────────────────────────────────
"""
THE most important distribution in statistics and ML.
Parameters: μ (mean), σ (standard deviation)

WHERE IT APPEARS IN ML:
- Weight initialization (Xavier/He init draw from a Gaussian)
- Noise in linear regression assumptions
- Gaussian Naive Bayes
- Gaussian Mixture Models
- The Central Limit Theorem (covered next) explains WHY it appears
  so often — sums of many independent random effects tend toward Gaussian
"""
mu, sigma = 0, 1
x = np.linspace(-4, 4, 1000)
normal_pdf = stats.norm.pdf(x, mu, sigma)
axes[0,0].plot(x, normal_pdf, color="steelblue", linewidth=2)
axes[0,0].fill_between(x, normal_pdf, alpha=0.3)
axes[0,0].set_title(f"Normal(μ={mu}, σ={sigma})")
axes[0,0].axvline(mu, color="red", linestyle="--")

# ── Uniform Distribution ───────────────────────────────────────────────────
"""
Every value in [a, b] is equally likely.
Used for: random initialization, random sampling baselines,
the foundation that all other random number generation builds upon
"""
a, b = 0, 1
x_unif = np.linspace(-0.5, 1.5, 1000)
uniform_pdf = stats.uniform.pdf(x_unif, a, b-a)
axes[0,1].plot(x_unif, uniform_pdf, color="orange", linewidth=2)
axes[0,1].fill_between(x_unif, uniform_pdf, alpha=0.3, color="orange")
axes[0,1].set_title(f"Uniform({a}, {b})")

# ── Exponential Distribution ───────────────────────────────────────────────
"""
Models the TIME BETWEEN events in a Poisson process (memoryless).
Used for: modeling wait times, time-to-failure, time between API requests
"""
lam_exp = 1.5
x_exp = np.linspace(0, 5, 1000)
exp_pdf = stats.expon.pdf(x_exp, scale=1/lam_exp)
axes[0,2].plot(x_exp, exp_pdf, color="seagreen", linewidth=2)
axes[0,2].fill_between(x_exp, exp_pdf, alpha=0.3, color="seagreen")
axes[0,2].set_title(f"Exponential(λ={lam_exp})")

# ── Beta Distribution ──────────────────────────────────────────────────────
"""
Defined on [0,1] — perfect for modeling PROBABILITIES THEMSELVES.
Parameters: α, β shape the distribution's form.
Used for: Bayesian A/B testing (modeling uncertainty about conversion
rates), the conjugate prior for Bernoulli/Binomial likelihoods
"""
x_beta = np.linspace(0, 1, 1000)
for alpha_b, beta_b, label in [(2,2,"α=2,β=2"), (5,1,"α=5,β=1"), (1,5,"α=1,β=5")]:
    beta_pdf = stats.beta.pdf(x_beta, alpha_b, beta_b)
    axes[1,0].plot(x_beta, beta_pdf, linewidth=2, label=label)
axes[1,0].set_title("Beta Distribution (various parameters)")
axes[1,0].legend()

# ── Gamma Distribution ─────────────────────────────────────────────────────
"""
Generalizes the exponential distribution — models the time until k events
occur in a Poisson process. Used as a conjugate prior for Poisson rate
parameters and in modeling positively-skewed durations.
"""
x_gamma = np.linspace(0, 15, 1000)
for k_shape, theta, label in [(2,1,"k=2,θ=1"), (5,1,"k=5,θ=1"), (2,2,"k=2,θ=2")]:
    gamma_pdf = stats.gamma.pdf(x_gamma, k_shape, scale=theta)
    axes[1,1].plot(x_gamma, gamma_pdf, linewidth=2, label=label)
axes[1,1].set_title("Gamma Distribution (various parameters)")
axes[1,1].legend()

# ── Log-Normal Distribution ────────────────────────────────────────────────
"""
If log(X) is normally distributed, X is log-normal.
Used for: modeling quantities that are always positive and right-skewed,
like income, file sizes, API latency, stock prices.
"""
x_lognorm = np.linspace(0.01, 8, 1000)
lognorm_pdf = stats.lognorm.pdf(x_lognorm, s=0.6)
axes[1,2].plot(x_lognorm, lognorm_pdf, color="crimson", linewidth=2)
axes[1,2].fill_between(x_lognorm, lognorm_pdf, alpha=0.3, color="crimson")
axes[1,2].set_title("Log-Normal Distribution")

plt.tight_layout()
plt.savefig("continuous_distributions.png", dpi=150)
plt.show()
```

### Expectation, Variance, Covariance, Correlation

### Expectation (Mean)

```py
"""
EXPECTATION E[X] is the long-run average value of a random variable —
a weighted average of all possible outcomes, weighted by their probability.

Discrete: E[X] = Σ x * P(X=x)
Continuous: E[X] = ∫ x * f(x) dx
"""

# Discrete example: expected value of a fair die roll
die_outcomes = np.array([1, 2, 3, 4, 5, 6])
die_probs = np.array([1/6] * 6)
expected_value = np.sum(die_outcomes * die_probs)
print(f"E[die roll] = {expected_value}")    # 3.5

# Key properties of expectation (LINEARITY)
"""
E[aX + b] = a*E[X] + b           (linearity for scaling/shifting)
E[X + Y] = E[X] + E[Y]           (linearity for sums, ALWAYS true,
                                   even if X,Y are dependent)
E[XY] = E[X]*E[Y]   ONLY IF X and Y are INDEPENDENT
"""

# Verify via simulation
np.random.seed(42)
X = np.random.randint(1, 7, 1_000_000)
Y = np.random.randint(1, 7, 1_000_000)

print(f"E[X] = {X.mean():.4f}, E[Y] = {Y.mean():.4f}")
print(f"E[X+Y] = {(X+Y).mean():.4f}, E[X]+E[Y] = {X.mean()+Y.mean():.4f}")
print(f"E[XY] = {(X*Y).mean():.4f}, E[X]*E[Y] = {X.mean()*Y.mean():.4f}")
```

### Variance and Standard Deviation

```py
"""
VARIANCE measures how spread out a random variable's values are
around its mean.

Var(X) = E[(X - E[X])²] = E[X²] - (E[X])²

Standard deviation: σ = √Var(X)    (same units as X, easier to interpret)
"""

scores = np.array([72, 85, 90, 68, 95, 88, 76, 91])

mean = scores.mean()
variance_manual = np.mean((scores - mean) ** 2)
variance_numpy = scores.var()
std_dev = scores.std()

print(f"Mean: {mean:.2f}")
print(f"Variance (manual): {variance_manual:.4f}")
print(f"Variance (numpy):  {variance_numpy:.4f}")
print(f"Std Dev: {std_dev:.4f}")

"""
KEY PROPERTIES:
Var(aX + b) = a² * Var(X)        (shifting by b doesn't change spread;
                                   scaling by a scales variance by a²)
Var(X + Y) = Var(X) + Var(Y)     ONLY IF X, Y are INDEPENDENT
                                   (otherwise, covariance terms appear —
                                   see below)
"""

"""
BIAS-VARIANCE TRADEOFF CONNECTION:
This is THE central concept in ML model evaluation. A model's prediction
error can be decomposed as:

Total Error = Bias² + Variance + Irreducible Noise

- High bias  = underfitting (model is too simple, systematically wrong)
- High variance = overfitting (model is too sensitive to training data,
                  would give very different predictions on a different
                  training set)
This decomposition uses the EXACT mathematical definition of variance
covered here, applied to the model's predictions across different
possible training sets.
"""
```

### Covariance and Correlation

```py
"""
COVARIANCE measures how two random variables vary TOGETHER.

Cov(X, Y) = E[(X - E[X])(Y - E[Y])]

Cov > 0 → X and Y tend to increase together
Cov < 0 → when X increases, Y tends to decrease
Cov ≈ 0 → no LINEAR relationship (does NOT necessarily mean independence!)
"""

np.random.seed(42)
n = 500
study_hours = np.random.uniform(0, 10, n)
exam_scores = 50 + 4*study_hours + np.random.normal(0, 8, n)

covariance = np.cov(study_hours, exam_scores)[0, 1]
print(f"Covariance: {covariance:.4f}")

"""
PROBLEM WITH COVARIANCE: its magnitude depends on the UNITS of X and Y,
making it hard to interpret or compare across different variable pairs.

CORRELATION fixes this by normalizing covariance by both standard deviations:

           Cov(X, Y)
ρ(X, Y) = ───────────
           σ_X * σ_Y

Correlation is ALWAYS between -1 and 1, regardless of units.
ρ = 1   → perfect positive linear relationship
ρ = -1  → perfect negative linear relationship
ρ = 0   → no LINEAR relationship
"""

correlation = np.corrcoef(study_hours, exam_scores)[0, 1]
print(f"Correlation: {correlation:.4f}")

# CRITICAL WARNING: correlation only captures LINEAR relationships
x_nonlinear = np.linspace(-3, 3, 500)
y_nonlinear = x_nonlinear ** 2 + np.random.normal(0, 0.5, 500)   # Perfect U-shape

corr_nonlinear = np.corrcoef(x_nonlinear, y_nonlinear)[0, 1]
print(f"\nCorrelation for y=x² relationship: {corr_nonlinear:.4f}")
print("Despite a PERFECT deterministic relationship, correlation ≈ 0")
print("because the relationship is non-linear (symmetric around x=0)!")

fig, ax = plt.subplots(figsize=(7, 5))
ax.scatter(x_nonlinear, y_nonlinear, alpha=0.3, s=10)
ax.set_title(f"y = x² + noise: correlation = {corr_nonlinear:.4f}\n"
            "(Strong relationship, but correlation fails to detect it)")
plt.savefig("correlation_pitfall.png", dpi=150)
plt.show()
```

### The Covariance Matrix

"""
For multiple variables, the COVARIANCE MATRIX organizes all pairwise
covariances into a single matrix — this is EXACTLY the object whose
eigenvectors give you the principal components in PCA (Chapter 15).
"""

np.random.seed(42)
n = 300
height = np.random.normal(170, 10, n)
weight = 0.9 * height - 90 + np.random.normal(0, 5, n)
age = np.random.normal(35, 12, n)   # Independent of height/weight

data = np.column_stack([height, weight, age])
cov_matrix = np.cov(data.T)

print("Covariance matrix (height, weight, age):")
print(np.round(cov_matrix, 2))

"""
Diagonal entries = variance of each variable
Off-diagonal entries = covariance between pairs

Cov_matrix[i,i] = Var(X_i)
Cov_matrix[i,j] = Cov(X_i, X_j) = Cov_matrix[j,i]   (always symmetric)
"""

corr_matrix = np.corrcoef(data.T)
print("\nCorrelation matrix:")
print(np.round(corr_matrix, 3))

### Joint, Marginal, and Conditional Distributions

```py
"""
JOINT distribution: P(X=x, Y=y) — probability of both events together
MARGINAL distribution: P(X=x) — probability of X alone, "marginalizing
                        out" (summing/integrating over) Y
CONDITIONAL distribution: P(X=x | Y=y) — distribution of X given a
                          specific value of Y
"""

# Example: weather and umbrella-carrying as a joint distribution
import pandas as pd

joint_data = pd.DataFrame({
    "Rain":    [0.30, 0.05],
    "No Rain": [0.10, 0.55]
}, index=["Carries Umbrella", "No Umbrella"])

print("Joint distribution P(Weather, Umbrella):")
print(joint_data)
print(f"\nSum check (should be 1.0): {joint_data.values.sum()}")

# Marginal distributions — sum across the other variable
marginal_weather = joint_data.sum(axis=0)
marginal_umbrella = joint_data.sum(axis=1)

print(f"\nMarginal P(Weather):\n{marginal_weather}")
print(f"\nMarginal P(Umbrella):\n{marginal_umbrella}")

# Conditional distribution: P(Umbrella | Rain)
P_umbrella_given_rain = joint_data["Rain"] / marginal_weather["Rain"]
print(f"\nP(Umbrella | Rain):\n{P_umbrella_given_rain}")

"""
THIS EXACT STRUCTURE underlies how generative models work:
- A language model learns P(next_token | previous_tokens) — a CONDITIONAL
  distribution
- Generating text means SAMPLING from this conditional distribution,
  one token at a time
- Computing P(entire_sentence) means using the CHAIN RULE of probability:
  P(w1,w2,...,wn) = P(w1) * P(w2|w1) * P(w3|w1,w2) * ... 
  This is EXACTLY how autoregressive LLMs are trained and how they
  generate text.
"""
```

### The Central Limit Theorem

```py
"""
THE CENTRAL LIMIT THEOREM (CLT) is arguably the most important theorem
in all of statistics.

STATEMENT: If you take the AVERAGE of a large number of independent,
identically distributed (i.i.d.) random variables — REGARDLESS OF THEIR
ORIGINAL DISTRIBUTION — that average will be approximately NORMALLY
DISTRIBUTED, as long as the sample size is large enough.

This explains WHY the normal distribution appears constantly in nature
and in ML: any quantity that results from averaging/summing many small,
independent random effects tends toward Gaussian, no matter what the
underlying individual effects look like.
"""

np.random.seed(42)

fig, axes = plt.subplots(2, 4, figsize=(18, 8))

# Start with a HIGHLY non-normal distribution: uniform
underlying_dist = lambda size: np.random.uniform(0, 1, size)
dist_name = "Uniform(0,1)"

axes[0,0].hist(underlying_dist(10000), bins=30, color="gray")
axes[0,0].set_title(f"Original: {dist_name}\n(NOT normal at all)")

sample_sizes = [2, 5, 30, 100]
for idx, n in enumerate(sample_sizes):
    # Take many samples of size n, compute their MEANS
    n_experiments = 10000
    sample_means = np.array([
        underlying_dist(n).mean() for _ in range(n_experiments)
    ])
    
    axes[0, idx+1] if idx < 3 else None
    ax = axes[0, idx+1] if idx+1 < 4 else axes[1, 0]
    ax.hist(sample_means, bins=40, color="steelblue", density=True, alpha=0.7)
    
    # Overlay theoretical normal curve (CLT prediction)
    mu_true = 0.5
    sigma_true = np.sqrt(1/12)   # Variance of Uniform(0,1) is 1/12
    sigma_of_mean = sigma_true / np.sqrt(n)
    x_range = np.linspace(sample_means.min(), sample_means.max(), 200)
    theoretical = stats.norm.pdf(x_range, mu_true, sigma_of_mean)
    ax.plot(x_range, theoretical, color="red", linewidth=2,
           label="CLT prediction")
    
    ax.set_title(f"Mean of n={n} samples\n(approaching normal!)")
    ax.legend(fontsize=8)

# Show with an even MORE non-normal starting distribution: exponential
underlying_dist_2 = lambda size: np.random.exponential(1, size)
axes[1,1].hist(underlying_dist_2(10000), bins=30, color="orange")
axes[1,1].set_title("Original: Exponential(1)\n(very skewed)")

for idx, n in enumerate([30]):
    sample_means_2 = np.array([
        underlying_dist_2(n).mean() for _ in range(10000)
    ])
    axes[1,2].hist(sample_means_2, bins=40, color="seagreen", density=True, alpha=0.7)
    axes[1,2].set_title(f"Mean of n={n} samples\n(still approaches normal!)")

axes[1,3].axis("off")
axes[1,3].text(0.1, 0.5,
              "CLT holds regardless of\n"
              "the SHAPE of the original\n"
              "distribution — uniform,\n"
              "exponential, or anything else\n"
              "with finite variance.",
              fontsize=11, va="center")

plt.tight_layout()
plt.savefig("central_limit_theorem.png", dpi=150)
plt.show()

"""
WHY THE CLT MATTERS FOR ML ENGINEERS:

1. CONFIDENCE INTERVALS for model metrics (accuracy, F1) computed across
   multiple test runs or cross-validation folds rely on the CLT to justify
   using normal-based confidence intervals, even if individual prediction
   errors aren't normally distributed

2. A/B TESTING for model deployment decisions: comparing conversion rates
   or click-through rates between model variants uses CLT-based z-tests,
   which is valid even though individual user behavior is binary
   (Bernoulli), not normal — it's the AVERAGE across many users that
   becomes approximately normal

3. BATCH GRADIENT ESTIMATES: in mini-batch gradient descent, the gradient
   computed on a batch is an estimate of the true gradient over the full
   dataset. By the CLT, larger batches give gradient estimates with lower
   variance (more normally distributed around the true gradient), which
   is part of why batch size affects training stability

4. WEIGHT INITIALIZATION SCHEMES (Xavier, He) are designed around
   controlling the variance of activations as they propagate through many
   layers — directly leveraging variance propagation reasoning that
   stems from CLT-style thinking about sums of random variables
"""
```

### Maximum Likelihood Estimation (MLE)

```py
"""
MAXIMUM LIKELIHOOD ESTIMATION is the principle behind almost every loss
function used in machine learning. The core idea:

Given observed data, find the parameter values that make the OBSERVED
DATA MOST PROBABLE under your assumed model.

Formally: θ_MLE = argmax_θ  P(data | θ)

In practice, we maximize the LOG-likelihood (mathematically equivalent,
but numerically more stable and turns products into sums):

θ_MLE = argmax_θ  log P(data | θ) = argmax_θ  Σ log P(x_i | θ)
"""

# ── Deriving Linear Regression's Loss Function from MLE ───────────────────
"""
ASSUMPTION: y = θ^T x + ε, where ε ~ Normal(0, σ²)  (Gaussian noise)

This means: y | x ~ Normal(θ^T x, σ²)

The likelihood of observing y_i given x_i and parameters θ:

P(y_i | x_i, θ) = (1/√(2πσ²)) * exp(-(y_i - θ^T x_i)² / (2σ²))

Taking the log and summing over all n data points (assuming independence):

log L(θ) = Σ [ -½log(2πσ²) - (y_i - θ^T x_i)² / (2σ²) ]

Maximizing this w.r.t. θ is EQUIVALENT to minimizing:

Σ (y_i - θ^T x_i)²

THIS IS EXACTLY MEAN SQUARED ERROR (up to a constant)!

CONCLUSION: minimizing MSE in linear regression IS maximum likelihood
estimation under a Gaussian noise assumption. This is not a coincidence
or a separate design choice — MSE loss is mathematically DERIVED from
assuming Gaussian-distributed residuals.
"""

def demonstrate_mle_for_gaussian():
    """
    Demonstrates MLE by finding the best-fit Gaussian mean/std for data,
    confirming the MLE solution matches the simple sample mean/std formulas.
    """
    np.random.seed(42)
    true_mu, true_sigma = 5.0, 2.0
    data = np.random.normal(true_mu, true_sigma, 1000)
    
    def negative_log_likelihood(params, data):
        mu, sigma = params
        if sigma <= 0:
            return np.inf
        n = len(data)
        nll = (n/2) * np.log(2*np.pi*sigma**2) + np.sum((data - mu)**2) / (2*sigma**2)
        return nll
    
    from scipy.optimize import minimize
    result = minimize(negative_log_likelihood, x0=[0, 1], args=(data,))
    mle_mu, mle_sigma = result.x
    
    print(f"True parameters:      μ={true_mu}, σ={true_sigma}")
    print(f"MLE estimated params: μ={mle_mu:.4f}, σ={mle_sigma:.4f}")
    print(f"Sample mean/std:      μ={data.mean():.4f}, σ={data.std():.4f}")
    print("\n→ MLE optimization recovers exactly the sample mean and std,")
    print("  confirming these simple formulas ARE the MLE solution for Gaussian data")

demonstrate_mle_for_gaussian()


# ── Deriving Logistic Regression / Cross-Entropy Loss from MLE ────────────
"""
ASSUMPTION: y is binary (0 or 1), and P(y=1 | x) = σ(θ^T x)  (sigmoid)

The likelihood of the observed label y_i is:

P(y_i | x_i, θ) = p_i^(y_i) * (1-p_i)^(1-y_i)     where p_i = σ(θ^T x_i)

(This formula cleverly picks out p_i when y_i=1, and 1-p_i when y_i=0)

Taking the log and summing over n data points:

log L(θ) = Σ [ y_i*log(p_i) + (1-y_i)*log(1-p_i) ]

MAXIMIZING this is equivalent to MINIMIZING its negative:

-log L(θ) = -Σ [ y_i*log(p_i) + (1-y_i)*log(1-p_i) ]

THIS IS EXACTLY BINARY CROSS-ENTROPY LOSS!

This is why cross-entropy is THE standard loss for classification — it
isn't an arbitrary choice, it falls directly out of maximizing the
likelihood of a Bernoulli-distributed label.
"""

def binary_cross_entropy_from_scratch(y_true, y_pred_proba):
    eps = 1e-15   # Avoid log(0)
    y_pred_proba = np.clip(y_pred_proba, eps, 1-eps)
    return -np.mean(
        y_true * np.log(y_pred_proba) + (1-y_true) * np.log(1-y_pred_proba)
    )

y_true_sample = np.array([1, 0, 1, 1, 0])
y_pred_sample = np.array([0.9, 0.1, 0.8, 0.6, 0.3])

loss = binary_cross_entropy_from_scratch(y_true_sample, y_pred_sample)
print(f"\nBinary cross-entropy loss: {loss:.4f}")
print("This loss IS the negative log-likelihood under a Bernoulli model —")
print("training a classifier to minimize it IS performing MLE.")
```

### Bayesian Inference

```py
"""
FREQUENTIST approach: parameters are FIXED but UNKNOWN constants. We
estimate them using data (e.g., MLE gives a single best-guess value).

BAYESIAN approach: parameters are RANDOM VARIABLES with their own
probability distributions, reflecting our UNCERTAINTY about them. We
start with a PRIOR belief and UPDATE it using Bayes' theorem as we
observe data, producing a POSTERIOR distribution.

posterior(θ | data) ∝ likelihood(data | θ) * prior(θ)
"""

# Bayesian A/B testing example — conversion rate estimation
"""
SCENARIO: testing a new model-served recommendation feature.
We want to estimate the TRUE conversion rate, not just a single number,
but a full distribution reflecting our uncertainty (especially important
with limited data).

The Beta distribution is the CONJUGATE PRIOR for a Bernoulli/Binomial
likelihood — meaning if we start with a Beta prior and observe binary
outcomes, the posterior is ALSO a Beta distribution, with a simple
closed-form update.
"""

# Prior belief: weakly informative, centered around 50% conversion
prior_alpha, prior_beta = 1, 1   # Beta(1,1) = Uniform(0,1), "no prior knowledge"

# Observed data: out of 100 visitors, 18 converted
n_visitors = 100
n_conversions = 18

# CONJUGATE UPDATE RULE for Beta-Binomial:
posterior_alpha = prior_alpha + n_conversions
posterior_beta = prior_beta + (n_visitors - n_conversions)

x = np.linspace(0, 0.5, 1000)
prior_pdf = stats.beta.pdf(x, prior_alpha, prior_beta)
posterior_pdf = stats.beta.pdf(x, posterior_alpha, posterior_beta)

fig, ax = plt.subplots(figsize=(10, 6))
ax.plot(x, prior_pdf, label="Prior: Beta(1,1) — no prior knowledge",
       linestyle="--", color="gray")
ax.plot(x, posterior_pdf, label=f"Posterior after {n_visitors} visitors, "
                                  f"{n_conversions} conversions",
       color="steelblue", linewidth=2)
ax.fill_between(x, posterior_pdf, alpha=0.3, color="steelblue")

posterior_mean = posterior_alpha / (posterior_alpha + posterior_beta)
ax.axvline(posterior_mean, color="red", linestyle=":",
          label=f"Posterior mean: {posterior_mean:.3f}")
ax.axvline(n_conversions/n_visitors, color="green", linestyle=":",
          label=f"MLE point estimate: {n_conversions/n_visitors:.3f}")

ax.set_xlabel("Conversion rate")
ax.set_ylabel("Probability density")
ax.set_title("Bayesian Updating: Prior → Posterior")
ax.legend()
plt.savefig("bayesian_ab_test.png", dpi=150)
plt.show()

# Compute a credible interval (Bayesian analog of a confidence interval)
credible_interval = stats.beta.interval(0.95, posterior_alpha, posterior_beta)
print(f"95% credible interval for conversion rate: "
      f"[{credible_interval[0]:.3f}, {credible_interval[1]:.3f}]")

"""
THE KEY ADVANTAGE of the Bayesian approach: with only 100 visitors, we
get a FULL DISTRIBUTION expressing our uncertainty, not just a single
point estimate (18%). As more data arrives, this posterior naturally
narrows. This is exactly the framework behind:
- Bayesian optimization for hyperparameter tuning
- Bayesian neural networks (weight distributions instead of point weights)
- Thompson sampling for multi-armed bandits (A/B/n testing at scale)
- Calibrated uncertainty estimates in LLM outputs
"""
```

### Common Mistakes

### Confusing P(A|B) with P(B|A)

"""
THE PROSECUTOR'S FALLACY: confusing P(evidence | innocent) with
P(innocent | evidence). These can be VASTLY different, as the medical
testing example demonstrated — P(positive test | disease) = 95% does
NOT mean P(disease | positive test) = 95%.

Always be explicit about which direction you're conditioning.
"""

### Assuming Independence Without Justification

```py
# WRONG — assuming E[XY] = E[X]E[Y] when X, Y are dependent
np.random.seed(42)
X = np.random.normal(0, 1, 10000)
Y = X + np.random.normal(0, 0.1, 10000)   # Y is highly dependent on X

print(f"E[X]*E[Y] = {X.mean() * Y.mean():.4f}")
print(f"E[XY]     = {(X*Y).mean():.4f}")
print("These differ substantially because X and Y are NOT independent!")
```

### Correlation Implies Causation

"""
A classic and serious mistake. High correlation between two variables
does NOT establish that one causes the other. Common explanations for
correlation without causation:
1. Reverse causation (B actually causes A)
2. A confounding variable causes both A and B
3. Pure coincidence (especially with many comparisons — see multiple
   testing problems)
4. Selection bias in how the data was collected

Example: ice cream sales correlate with drowning deaths — both are
caused by a confounder (hot weather), not by each other.
"""

### Ignoring Base Rates

"""
As shown in the medical testing example, ignoring how COMMON or RARE
an event is leads to dramatically wrong conclusions, even when the
"evidence" (the test) seems highly accurate. This same reasoning error
shows up when evaluating classifier precision on imbalanced datasets —
a 95%-accurate fraud detector can still flag mostly innocent transactions
if fraud itself is rare.
"""

### Interview Questions

### Beginner Level

What is the difference between independent events and mutually exclusive events?

Mutually exclusive (disjoint) events cannot both happen — if A occurs, B cannot occur, and P(A ∩ B) = 0. Independent events are unrelated in the sense that knowing one occurred doesn't change the probability of the other — P(A|B) = P(A), equivalently P(A ∩ B) = P(A)P(B). These are different concepts: mutually exclusive events are actually maximally dependent (if you know A happened, you know B definitely didn't), which is the opposite of independence.

State Bayes' theorem and explain each term.

P(A|B) = P(B|A) × P(A) / P(B). P(A) is the prior — your belief about A before seeing evidence B. P(B|A) is the likelihood — how probable the evidence is if A were true. P(A|B) is the posterior — your updated belief about A after observing B. P(B) is the evidence (or marginal likelihood) — a normalizing constant ensuring the posterior is a valid probability distribution.

What is the difference between a probability mass function (PMF) and a probability density function (PDF)?

A PMF applies to discrete random variables and gives the actual probability of each specific value: PMF(x) = P(X=x). A PDF applies to continuous random variables, where the probability of any single exact value is technically zero — instead, the PDF's value at a point represents probability density, and you must integrate the PDF over an interval to get an actual probability: P(a ≤ X ≤ b) = ∫[a,b] f(x)dx.

### Intermediate Level

Explain the Central Limit Theorem and why it matters for evaluating ML models.

The CLT states that the distribution of the sample mean of a large number of independent, identically distributed random variables approaches a normal distribution, regardless of the shape of the original distribution, as sample size grows. This matters for ML because it justifies using normal-distribution-based confidence intervals when reporting average metrics (accuracy, loss) computed across many test samples or cross-validation folds — even though individual prediction correctness is binary (not normal), the average across many samples behaves approximately normally, making standard statistical inference techniques valid.

Derive (conceptually) why minimizing mean squared error is equivalent to maximum likelihood estimation under a Gaussian noise assumption.

If we assume the target variable y is generated as θᵗx + ε where ε follows a Normal(0, σ²) distribution, then for any given x, y itself follows a Normal distribution centered at θᵗx. The likelihood of observing a specific y value is the Gaussian PDF evaluated at that point. Taking the log of the likelihood across all training points and simplifying, the terms involving σ become additive constants that don't depend on θ, and what remains to maximize is exactly the negative of the sum of squared residuals (y - θᵗx)². Therefore, maximizing the Gaussian log-likelihood with respect to θ is mathematically identical to minimizing mean squared error — MSE isn't an arbitrary loss choice, it falls directly out of the Gaussian noise assumption.

What is the difference between covariance and correlation, and when would each be more useful?

Covariance measures the direction and joint variability of two variables but its magnitude depends on the variables' units, making it hard to compare across different variable pairs or interpret in isolation. Correlation normalizes covariance by both variables' standard deviations, producing a unitless value always between -1 and 1, making it directly comparable across different pairs of variables and easier to interpret as "strength of linear relationship." Covariance is more directly useful in mathematical derivations (like the covariance matrix used in PCA), while correlation is more useful for human interpretation and reporting.

### Advanced Level

A classifier achieves 99% accuracy on a fraud detection task where only 0.5% of transactions are actually fraudulent. Using Bayesian reasoning, explain why this accuracy figure could still represent a poor or even useless model.

With a 0.5% base rate, a trivial classifier that always predicts "not fraud" already achieves 99.5% accuracy without learning anything — so a 99% accuracy figure could actually be worse than doing nothing. More importantly, using Bayes' theorem: even if the model has a reasonably good true positive rate, the rarity of fraud (low prior) means that among all transactions flagged as fraud, the posterior probability P(actually fraud | flagged as fraud) can still be quite low, because false positives among the overwhelming majority of legitimate transactions can numerically swamp the true positives among the rare fraud cases — exactly the same base rate fallacy demonstrated in the medical testing example. The correct evaluation requires looking at precision, recall, and the full confusion matrix relative to the base rate, not accuracy alone.

Explain how Bayesian inference provides a principled framework for uncertainty quantification in deep learning, and contrast it with standard point-estimate training.

Standard neural network training (via SGD/Adam minimizing a loss function) is performing maximum likelihood (or maximum a posteriori, with regularization acting as a prior) estimation — it produces a single "best" set of weights, a point estimate, with no inherent measure of how confident that estimate is. Bayesian deep learning instead treats network weights as random variables with a full posterior distribution P(weights | data), conditioned via Bayes' theorem on a prior over weights and the likelihood of the observed training data. In practice, computing this posterior exactly is intractable for large networks, so approximate methods are used: Monte Carlo dropout (treating dropout at inference time as sampling from an approximate posterior), variational inference (learning a simpler distribution to approximate the true posterior), or deep ensembles (training multiple models and treating their disagreement as a proxy for uncertainty). The practical payoff is that predictions come with calibrated uncertainty estimates — critical for applications like medical diagnosis or autonomous driving, where knowing how confident a model is matters as much as the prediction itself.

### Practical Exercises

Exercise 1: A spam filter has a 98% true positive rate (catches 98% of actual spam) and a 3% false positive rate (flags 3% of legitimate emails as spam). If 15% of all emails are spam, use Bayes' theorem to compute the probability that an email flagged as spam is actually spam.

Exercise 2: Simulate the Central Limit Theorem yourself: pick any non-normal distribution (your choice — try a bimodal one by mixing two normals), draw sample means for increasing sample sizes (n=1, 5, 30, 100), and plot histograms showing convergence to normality.

Exercise 3: Derive (on paper, then verify numerically) the MLE estimator for the parameter λ of a Poisson distribution, given n observed counts. Confirm your formula matches the sample mean.

Exercise 4: Implement a Bayesian A/B test comparison: given conversion data for two variants (A: 45/500, B: 58/520), compute the posterior distributions for both conversion rates using Beta-Binomial conjugacy, then estimate P(B > A) by Monte Carlo sampling from both posteriors.

Exercise 5: Generate two variables with zero correlation but a strong nonlinear relationship (like the x² example in this chapter, but try a different nonlinear function). Demonstrate the failure of correlation to capture the relationship, then show that mutual information (research this metric) does detect it.

### Mini Project: Bayesian Spam Classifier From Scratch

```py
# bayesian_spam_classifier.py
# A complete Naive Bayes spam classifier built directly from
# the probability theory covered in this chapter — no sklearn

import numpy as np
import re
from collections import defaultdict
from typing import List, Dict, Tuple
import math


class BayesianSpamClassifier:
    """
    Naive Bayes classifier built directly from Bayes' theorem.
    
    Core formula:
        P(spam | words) ∝ P(spam) * Π P(word_i | spam)
    
    "Naive" because we assume word occurrences are CONDITIONALLY
    INDEPENDENT given the class — almost certainly false in reality,
    but works remarkably well in practice and is computationally tractable.
    """
    
    def __init__(self, smoothing: float = 1.0):
        """
        smoothing: Laplace smoothing parameter, prevents zero
        probabilities for unseen words (a critical practical fix)
        """
        self.smoothing = smoothing
        self.class_priors: Dict[str, float] = {}        # P(spam), P(ham)
        self.word_counts: Dict[str, Dict[str, int]] = {  # count of each word per class
            "spam": defaultdict(int),
            "ham": defaultdict(int)
        }
        self.class_word_totals: Dict[str, int] = {"spam": 0, "ham": 0}
        self.vocabulary: set = set()
        self.n_docs_per_class: Dict[str, int] = {"spam": 0, "ham": 0}
    
    @staticmethod
    def tokenize(text: str) -> List[str]:
        """Simple tokenization: lowercase, extract word tokens"""
        text = text.lower()
        tokens = re.findall(r"[a-z']+", text)
        return tokens
    
    def fit(self, texts: List[str], labels: List[str]) -> "BayesianSpamClassifier":
        """
        Learn P(class) priors and P(word | class) likelihoods from
        labeled training data.
        """
        n_docs = len(texts)
        
        for text, label in zip(texts, labels):
            self.n_docs_per_class[label] += 1
            tokens = self.tokenize(text)
            
            for token in tokens:
                self.word_counts[label][token] += 1
                self.class_word_totals[label] += 1
                self.vocabulary.add(token)
        
        # PRIORS: P(spam) = (docs labeled spam) / (total docs)
        for label in ["spam", "ham"]:
            self.class_priors[label] = self.n_docs_per_class[label] / n_docs
        
        print(f"Trained on {n_docs} documents")
        print(f"  Priors: P(spam)={self.class_priors['spam']:.3f}, "
              f"P(ham)={self.class_priors['ham']:.3f}")
        print(f"  Vocabulary size: {len(self.vocabulary)}")
        
        return self
    
    def _word_log_likelihood(self, word: str, label: str) -> float:
        """
        Compute log P(word | class) with Laplace (additive) smoothing.
        
        Smoothing formula:
            P(word|class) = (count(word, class) + α) / (total_words(class) + α*|vocab|)
        
        WITHOUT smoothing, any word never seen in training for a class
        would give P(word|class) = 0, which would make the ENTIRE
        product zero regardless of other evidence — smoothing fixes this.
        """
        count = self.word_counts[label].get(word, 0)
        total = self.class_word_totals[label]
        vocab_size = len(self.vocabulary)
        
        prob = (count + self.smoothing) / (total + self.smoothing * vocab_size)
        return math.log(prob)
    
    def predict_log_proba(self, text: str) -> Dict[str, float]:
        """
        Compute log P(class | text) ∝ log P(class) + Σ log P(word_i | class)
        
        We work in LOG SPACE throughout to avoid numerical underflow —
        multiplying many small probabilities together (one per word)
        would quickly underflow to zero in regular probability space.
        This is a critical numerical stability technique used throughout ML.
        """
        tokens = self.tokenize(text)
        
        log_probs = {}
        for label in ["spam", "ham"]:
            log_prob = math.log(self.class_priors[label])
            for token in tokens:
                log_prob += self._word_log_likelihood(token, label)
            log_probs[label] = log_prob
        
        return log_probs
    
    def predict(self, text: str) -> str:
        """Predict the most likely class"""
        log_probs = self.predict_log_proba(text)
        return max(log_probs, key=log_probs.get)
    
    def predict_proba(self, text: str) -> Dict[str, float]:
        """
        Convert log probabilities back to normalized probabilities.
        Uses the log-sum-exp trick for numerical stability.
        """
        log_probs = self.predict_log_proba(text)
        
        max_log_prob = max(log_probs.values())
        exp_probs = {label: math.exp(lp - max_log_prob)
                    for label, lp in log_probs.items()}
        total = sum(exp_probs.values())
        
        return {label: prob/total for label, prob in exp_probs.items()}
    
    def most_indicative_words(self, label: str, top_n: int = 10
                              ) -> List[Tuple[str, float]]:
        """
        Find words most strongly associated with a given class —
        computed as the log-likelihood ratio P(word|label) / P(word|other_label).
        This directly demonstrates the "weight of evidence" concept.
        """
        other_label = "ham" if label == "spam" else "spam"
        
        scores = []
        for word in self.vocabulary:
            log_p_this = self._word_log_likelihood(word, label)
            log_p_other = self._word_log_likelihood(word, other_label)
            log_ratio = log_p_this - log_p_other
            scores.append((word, log_ratio))
        
        scores.sort(key=lambda x: x[1], reverse=True)
        return scores[:top_n]
    
    def evaluate(self, texts: List[str], labels: List[str]) -> Dict:
        """Evaluate classifier performance with full Bayesian-aware metrics"""
        predictions = [self.predict(text) for text in texts]
        
        tp = sum(1 for p, l in zip(predictions, labels) if p == "spam" and l == "spam")
        fp = sum(1 for p, l in zip(predictions, labels) if p == "spam" and l == "ham")
        tn = sum(1 for p, l in zip(predictions, labels) if p == "ham" and l == "ham")
        fn = sum(1 for p, l in zip(predictions, labels) if p == "ham" and l == "spam")
        
        accuracy = (tp + tn) / len(labels)
        precision = tp / (tp + fp) if (tp + fp) > 0 else 0
        recall = tp / (tp + fn) if (tp + fn) > 0 else 0
        f1 = 2*precision*recall / (precision+recall) if (precision+recall) > 0 else 0
        
        return {
            "accuracy": accuracy, "precision": precision,
            "recall": recall, "f1": f1,
            "confusion_matrix": {"TP": tp, "FP": fp, "TN": tn, "FN": fn}
        }


# ── Sample Dataset ────────────────────────────────────────────────────────────

def generate_sample_dataset() -> Tuple[List[str], List[str]]:
    """Generate a small synthetic spam/ham dataset for demonstration"""
    spam_texts = [
        "WIN FREE MONEY NOW click here to claim your prize",
        "Limited time offer act now to win cash prizes",
        "Congratulations you have won a free lottery prize claim now",
        "Buy cheap viagra now discount pills click here",
        "Make money fast working from home guaranteed income",
        "Free gift card click now limited time offer expires",
        "You have been selected winner claim your free prize now",
        "Earn money online fast no experience required click here",
        "Hot singles in your area click now to meet",
        "Lowest price guaranteed buy now save money discount",
        "Urgent your account will be suspended click here now",
        "Free trial no credit card required claim now limited",
        "Cash prize winner notification claim your reward today",
        "Work from home make thousands per week guaranteed",
        "Click here for free money no strings attached urgent",
    ]
    
    ham_texts = [
        "Hey are we still meeting for lunch tomorrow",
        "The quarterly report is attached please review",
        "Can you send me the meeting notes from yesterday",
        "Happy birthday hope you have a wonderful day",
        "The project deadline has been moved to next Friday",
        "Thanks for your help with the presentation yesterday",
        "Let's schedule a call to discuss the new requirements",
        "I attached the document you requested for the review",
        "The team meeting is rescheduled to three pm today",
        "Please find attached the invoice for last month",
        "Looking forward to seeing you at the conference",
        "Can we reschedule our one on one to thursday",
        "The code review comments have been addressed thank you",
        "Reminder the deadline for the report is tomorrow",
        "Great work on the project the client loved it",
    ]
    
    texts = spam_texts + ham_texts
    labels = ["spam"] * len(spam_texts) + ["ham"] * len(ham_texts)
    
    return texts, labels


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    
    texts, labels = generate_sample_dataset()
    
    # Shuffle and split
    np.random.seed(42)
    indices = np.random.permutation(len(texts))
    split = int(0.8 * len(texts))
    
    train_idx, test_idx = indices[:split], indices[split:]
    train_texts = [texts[i] for i in train_idx]
    train_labels = [labels[i] for i in train_idx]
    test_texts = [texts[i] for i in test_idx]
    test_labels = [labels[i] for i in test_idx]
    
    print("=" * 60)
    print("  BAYESIAN SPAM CLASSIFIER (Naive Bayes from scratch)")
    print("=" * 60)
    
    classifier = BayesianSpamClassifier(smoothing=1.0)
    classifier.fit(train_texts, train_labels)
    
    print(f"\n{'='*60}")
    print("  TEST PREDICTIONS")
    print(f"{'='*60}")
    
    for text, true_label in zip(test_texts, test_labels):
        probs = classifier.predict_proba(text)
        prediction = classifier.predict(text)
        correct = "✓" if prediction == true_label else "✗"
        
        print(f"\n{correct} True: {true_label:5s} | Predicted: {prediction:5s} "
              f"| P(spam)={probs['spam']:.4f}")
        print(f"   '{text[:60]}'")
    
    print(f"\n{'='*60}")
    print("  EVALUATION METRICS")
    print(f"{'='*60}")
    metrics = classifier.evaluate(test_texts, test_labels)
    print(f"  Accuracy:  {metrics['accuracy']:.4f}")
    print(f"  Precision: {metrics['precision']:.4f}")
    print(f"  Recall:    {metrics['recall']:.4f}")
    print(f"  F1 Score:  {metrics['f1']:.4f}")
    print(f"  Confusion Matrix: {metrics['confusion_matrix']}")
    
    print(f"\n{'='*60}")
    print("  MOST INDICATIVE WORDS (Bayesian evidence weight)")
    print(f"{'='*60}")
    
    print("\nTop SPAM indicator words:")
    for word, score in classifier.most_indicative_words("spam", top_n=8):
        print(f"  {word:15s} log-ratio={score:.3f}")
    
    print("\nTop HAM indicator words:")
    for word, score in classifier.most_indicative_words("ham", top_n=8):
        print(f"  {word:15s} log-ratio={score:.3f}")
    
    # Demonstrate the new-message case (testing on truly novel text)
    print(f"\n{'='*60}")
    print("  PREDICTING ON NEW MESSAGES")
    print(f"{'='*60}")
    
    new_messages = [
        "Click now to win a free prize limited time",
        "Can we move our meeting to next week please",
        "URGENT click here claim your cash prize now"
    ]
    
    for msg in new_messages:
        probs = classifier.predict_proba(msg)
        prediction = classifier.predict(msg)
        print(f"\n'{msg}'")
        print(f"  → {prediction.upper()} (P(spam)={probs['spam']:.4f}, "
              f"P(ham)={probs['ham']:.4f})")
```

### Chapter Summary

- Probability is built on three axioms (non-negativity, total probability = 1, additivity for disjoint events) — everything else is derived from these

- Bayes' theorem P(A|B) = P(B|A)P(A)/P(B) lets you flip conditional probabilities and is the mathematical core of Naive Bayes, Bayesian inference, and correct interpretation of imperfect evidence (like medical tests or imbalanced classifiers)

- The base rate fallacy — ignoring how rare an event is — leads to dramatically overconfident conclusions; this directly explains why high accuracy can be misleading on imbalanced datasets

- Key distributions map directly to ML use cases: Bernoulli/Binomial for binary outcomes, Poisson for event counts, Normal for noise and initialization, Beta for modeling probabilities themselves

- Expectation is a linear operator; variance and covariance quantify spread and joint variability, and the covariance matrix is exactly the object whose eigenvectors define PCA

- Correlation only captures linear relationships — a correlation of zero does not mean no relationship exists

- The Central Limit Theorem explains why normal-distribution-based statistics (confidence intervals, A/B tests) work even when underlying data isn't normal

- Maximum Likelihood Estimation is the principle that derives common ML loss functions: Gaussian noise assumptions yield MSE loss; Bernoulli label assumptions yield cross-entropy loss

- Bayesian inference treats parameters as distributions rather than point estimates, providing principled uncertainty quantification — the foundation of Bayesian A/B testing, Bayesian optimization, and uncertainty-aware deep learning

### Cheat Sheet

# Bayes' Theorem
P_A_given_B = (P_B_given_A * P_A) / P_B

# Expectation & Variance
E[X] = sum(x * p(x))
Var(X) = E[(X-E[X])**2] = E[X**2] - E[X]**2
Cov(X,Y) = E[(X-E[X])(Y-E[Y])]
Corr(X,Y) = Cov(X,Y) / (std(X) * std(Y))

# Key Distributions (scipy.stats)
stats.bernoulli(p)       # Single binary trial
stats.binom(n, p)        # n successes out of n trials
stats.poisson(lam)       # Event counts in fixed interval
stats.norm(mu, sigma)    # Gaussian
stats.beta(a, b)         # Probabilities themselves, [0,1]

# MLE → Loss function connections
# Gaussian likelihood    → Minimize MSE
# Bernoulli likelihood   → Minimize Binary Cross-Entropy
# Categorical likelihood → Minimize Categorical Cross-Entropy

# Bayesian updating (Beta-Binomial conjugacy)
posterior_alpha = prior_alpha + n_successes
posterior_beta  = prior_beta + n_failures

### Revision Notes

- Independent ≠ mutually exclusive — these describe different (often opposite) relationships

- Bayes' theorem terms: prior, likelihood, posterior, evidence — know all four names

- Base rate fallacy: rare events + imperfect tests → posterior probability often much lower than expected

- E[X] is always linear: E[aX+b]=aE[X]+b, E[X+Y]=E[X]+E[Y] (even if dependent)

- Var(X+Y) = Var(X)+Var(Y) ONLY if independent (otherwise add 2Cov(X,Y))

- Correlation captures only LINEAR relationships — zero correlation ≠ no relationship

- CLT: averages of i.i.d. variables → approximately normal, regardless of original distribution

- MSE loss = MLE under Gaussian noise assumption; Cross-entropy = MLE under Bernoulli/Categorical assumption

- Always work in log-space when multiplying many probabilities (numerical stability — log-sum-exp trick)

- Bayesian inference = full posterior distribution over parameters; Frequentist/MLE = single point estimate

### Further Reading

- "Think Bayes" (free book) by Allen Downey: https://allendowney.github.io/ThinkBayes2/

- Seeing Theory (interactive visual probability): https://seeing-theory.brown.edu/

- StatQuest YouTube channel — exceptional intuitive explanations of MLE, Bayes, distributions

- "All of Statistics" by Larry Wasserman — rigorous reference text

- Probabilistic Machine Learning (Kevin Murphy, free online)

### Assignment

Build a Complete Bayesian A/B/n Testing Framework:

- Implement a BayesianABTest class supporting any number of variants (not just 2), each tracked with Beta-distributed conversion rate posteriors

- Implement Thompson Sampling: at each decision point, sample once from each variant's posterior and recommend the variant with the highest sample (this is how real production systems balance exploration vs exploitation)

- Implement a function to compute P(variant_i is best) for each variant using Monte Carlo sampling from all posteriors simultaneously

- Build a simulation harness that runs a multi-armed bandit experiment over 10,000 simulated visitors with known true (but hidden from the algorithm) conversion rates, and tracks cumulative regret (the gap between optimal and actual cumulative reward)

- Plot how each variant's posterior distribution narrows and shifts over the course of the simulated experiment

- Compare Thompson Sampling's cumulative regret against a naive strategy that splits traffic evenly across all variants for the entire experiment, demonstrating the practical value of Bayesian exploration

