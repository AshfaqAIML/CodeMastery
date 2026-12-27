---
lesson_id: AIML-ENGINEER-CH02-L05
title: "Statistics for ML"
chapter_id: AIML-ENGINEER-CH02
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 39
order: 5
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-17-statistics-for-ml"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Statistics for ML

### Learning Objectives

By the end of this chapter you will be able to:

- Compute and interpret descriptive statistics correctly and avoid common pitfalls

- Perform and interpret hypothesis tests: z-test, t-test, chi-square, ANOVA

- Understand p-values, confidence intervals, and statistical significance rigorously

- Design and analyze A/B tests for ML products with statistical correctness

- Distinguish correlation from causation using proper experimental reasoning

- Recognize which probability distributions appear where in ML practice

- Detect outliers using multiple statistical methods

- Answer statistics interview questions with precision, avoiding common misconceptions

### Introduction

Probability theory (Chapter 16) tells you how randomness behaves in theory. Statistics tells you how to reason backward from data to draw conclusions about the world — exactly what you do every time you evaluate a model, compare two algorithms, or decide whether a new feature actually improved your product.

Almost every ML engineering decision is, underneath, a statistical inference problem: "Is this model actually better?" "Is this difference real or just noise?" "Is my dataset biased?" This chapter gives you the rigor to answer these questions correctly — and to recognize the extremely common ways people answer them incorrectly.

### Descriptive Statistics

```py
import numpy as np
import pandas as pd
from scipy import stats

scores = np.array([72, 85, 90, 68, 95, 88, 76, 91, 65, 99, 82, 78])

# ── Measures of Central Tendency ──────────────────────────────────────────
mean = np.mean(scores)
median = np.median(scores)
mode_result = stats.mode(scores, keepdims=True)

print(f"Mean:   {mean:.2f}")
print(f"Median: {median:.2f}")
print(f"Mode:   {mode_result.mode[0]} (count: {mode_result.count[0]})")

"""
WHEN TO USE WHICH:
- Mean: best for symmetric distributions without extreme outliers
- Median: ROBUST to outliers — preferred for skewed data (income, latency,
  file sizes) where a few extreme values would distort the mean
- Mode: useful for categorical data, or to find the most common value
"""

# Demonstrating mean's sensitivity to outliers
scores_with_outlier = np.append(scores, 1000)   # One extreme outlier
print(f"\nMean WITHOUT outlier: {scores.mean():.2f}")
print(f"Mean WITH outlier:    {scores_with_outlier.mean():.2f}")
print(f"Median WITHOUT outlier: {np.median(scores):.2f}")
print(f"Median WITH outlier:    {np.median(scores_with_outlier):.2f}")
print("\n→ Median barely moves; mean is dramatically distorted by one outlier")


# ── Measures of Spread ─────────────────────────────────────────────────────
variance = np.var(scores)
std_dev = np.std(scores)
data_range = scores.max() - scores.min()

q1 = np.percentile(scores, 25)
q3 = np.percentile(scores, 75)
iqr = q3 - q1

print(f"\nVariance: {variance:.2f}")
print(f"Std Dev:  {std_dev:.2f}")
print(f"Range:    {data_range}")
print(f"IQR:      {iqr:.2f} (Q1={q1}, Q3={q3})")

# Sample vs population variance — a subtle but important distinction
"""
POPULATION variance divides by n:        σ² = Σ(x-μ)² / n
SAMPLE variance divides by n-1:          s² = Σ(x-x̄)² / (n-1)

The (n-1) divisor is BESSEL'S CORRECTION. Using the sample mean (x̄)
instead of the true population mean (μ) to compute deviations slightly
underestimates variance — dividing by (n-1) instead of n corrects this
bias, making s² an UNBIASED estimator of the true population variance.

NumPy defaults to POPULATION variance (ddof=0).
Pandas defaults to SAMPLE variance (ddof=1).
Always check which you're getting!
"""
print(f"\nNumPy var (population, ddof=0): {np.var(scores):.4f}")
print(f"NumPy var (sample, ddof=1):      {np.var(scores, ddof=1):.4f}")
print(f"Pandas var (sample by default):  {pd.Series(scores).var():.4f}")


# ── Skewness and Kurtosis ─────────────────────────────────────────────────
"""
SKEWNESS measures asymmetry:
  Skew = 0   → symmetric (like a normal distribution)
  Skew > 0   → right-skewed/positive skew (long tail to the right —
               e.g., income, latency, most real-world "count" data)
  Skew < 0   → left-skewed/negative skew (long tail to the left)

KURTOSIS measures "tailedness" — how much probability is in the tails
vs. the center, relative to a normal distribution:
  Kurtosis = 0 (excess)  → normal-like tails
  Kurtosis > 0           → heavier tails than normal (more extreme
                            outliers than you'd expect, "fat tails")
  Kurtosis < 0           → lighter tails than normal
"""
skewness = stats.skew(scores)
kurtosis = stats.kurtosis(scores)
print(f"\nSkewness: {skewness:.4f}")
print(f"Kurtosis (excess): {kurtosis:.4f}")

# Right-skewed example: API latency data (common real-world pattern)
np.random.seed(42)
latency_ms = np.random.lognormal(mean=3, sigma=0.5, size=1000)
print(f"\nLatency data — Mean: {latency_ms.mean():.1f}ms, "
      f"Median: {np.median(latency_ms):.1f}ms")
print(f"Skewness: {stats.skew(latency_ms):.4f} (positive = right-skewed)")
print("→ Mean > Median confirms right skew — a few very slow requests")
print("  pull the mean up, while the median better represents 'typical' latency")
```

### Hypothesis Testing

### The Hypothesis Testing Framework

"""
THE GENERAL FRAMEWORK (applies to every hypothesis test):

1. State the NULL HYPOTHESIS (H₀): the "no effect" / "no difference"
   baseline assumption (e.g., "the new model has the SAME accuracy as
   the old model")

2. State the ALTERNATIVE HYPOTHESIS (H₁): what you're trying to find
   evidence FOR (e.g., "the new model has DIFFERENT/HIGHER accuracy")

3. Choose a SIGNIFICANCE LEVEL (α), typically 0.05: the threshold for
   how much evidence against H₀ you require before rejecting it

4. Compute a TEST STATISTIC from your data

5. Compute the P-VALUE: the probability of observing a result AT LEAST
   AS EXTREME as yours, ASSUMING H₀ is true

6. DECISION: if p-value < α, reject H₀ ("statistically significant
   result"). Otherwise, FAIL TO REJECT H₀ (NOT the same as "proving H₀
   is true" — just insufficient evidence against it)
"""

### Z-Test

```py
"""
USE WHEN: comparing a sample mean to a known population mean/value,
AND the population standard deviation is known (or sample size is
large, n > 30, by the Central Limit Theorem).

Test statistic: z = (x̄ - μ₀) / (σ / √n)
"""

# Example: a model claims 85% accuracy. We test it on 200 new samples
# and observe 78% accuracy (156/200 correct). Is this significantly
# different from the claimed 85%?

claimed_accuracy = 0.85
n_samples = 200
observed_correct = 156
observed_accuracy = observed_correct / n_samples

# For proportions, standard error uses the claimed (null) proportion
se = np.sqrt(claimed_accuracy * (1 - claimed_accuracy) / n_samples)
z_statistic = (observed_accuracy - claimed_accuracy) / se

p_value = 2 * (1 - stats.norm.cdf(abs(z_statistic)))   # Two-tailed test

print(f"Claimed accuracy: {claimed_accuracy}")
print(f"Observed accuracy: {observed_accuracy:.4f}")
print(f"Z-statistic: {z_statistic:.4f}")
print(f"P-value: {p_value:.4f}")

alpha = 0.05
if p_value < alpha:
    print(f"REJECT H₀: observed accuracy is significantly different "
          f"from claimed {claimed_accuracy} (p={p_value:.4f} < {alpha})")
else:
    print(f"FAIL TO REJECT H₀: insufficient evidence that accuracy "
          f"differs from {claimed_accuracy}")
```

### T-Test

```py
"""
USE WHEN: population standard deviation is UNKNOWN (the common case
in practice), especially with smaller sample sizes. The t-distribution
has heavier tails than the normal distribution, accounting for the
extra uncertainty from estimating σ from the sample itself.

THREE COMMON VARIANTS:
1. One-sample t-test: compare a sample mean to a known value
2. Independent two-sample t-test: compare means of two INDEPENDENT groups
3. Paired t-test: compare means of two RELATED/PAIRED measurements
   (e.g., same test set, before/after a model change)
"""

# ── One-sample t-test ──────────────────────────────────────────────────────
inference_times_ms = np.array([45, 52, 48, 61, 55, 49, 58, 50, 53, 47])
claimed_max_latency = 50

t_stat, p_value = stats.ttest_1samp(inference_times_ms, claimed_max_latency)
print(f"One-sample t-test:")
print(f"  Sample mean: {inference_times_ms.mean():.2f}ms")
print(f"  t-statistic: {t_stat:.4f}, p-value: {p_value:.4f}")
print(f"  {'Significantly different' if p_value < 0.05 else 'Not significantly different'} "
      f"from claimed {claimed_max_latency}ms")


# ── Independent two-sample t-test ──────────────────────────────────────────
"""
Comparing two DIFFERENT, INDEPENDENT groups — e.g., model A's accuracy
across 30 different random seeds vs model B's accuracy across 30
DIFFERENT (independent) random seeds.
"""
np.random.seed(42)
model_a_accuracies = np.random.normal(0.85, 0.03, 30)
model_b_accuracies = np.random.normal(0.87, 0.03, 30)

t_stat, p_value = stats.ttest_ind(model_a_accuracies, model_b_accuracies)
print(f"\nIndependent two-sample t-test:")
print(f"  Model A mean: {model_a_accuracies.mean():.4f}")
print(f"  Model B mean: {model_b_accuracies.mean():.4f}")
print(f"  t-statistic: {t_stat:.4f}, p-value: {p_value:.4f}")
print(f"  {'Significant difference' if p_value < 0.05 else 'No significant difference'} "
      f"between models (α=0.05)")


# ── Paired t-test ───────────────────────────────────────────────────────────
"""
Comparing two measurements on the SAME subjects/items — e.g., the SAME
test set evaluated by two different model versions. This is almost
always MORE STATISTICALLY POWERFUL than an independent test, because
it removes per-sample variability that isn't related to the actual
treatment difference.
"""
np.random.seed(42)
n_test_samples = 50
baseline_difficulty = np.random.normal(0, 1, n_test_samples)   # Inherent sample difficulty

model_v1_scores = 0.80 + 0.05*baseline_difficulty + np.random.normal(0, 0.02, n_test_samples)
model_v2_scores = 0.83 + 0.05*baseline_difficulty + np.random.normal(0, 0.02, n_test_samples)
# Note: both share the SAME baseline_difficulty per sample — that's what makes them "paired"

t_stat_paired, p_value_paired = stats.ttest_rel(model_v2_scores, model_v1_scores)
print(f"\nPaired t-test (same test samples, two model versions):")
print(f"  Mean difference (v2 - v1): {(model_v2_scores - model_v1_scores).mean():.4f}")
print(f"  t-statistic: {t_stat_paired:.4f}, p-value: {p_value_paired:.6f}")

# Compare to (incorrectly) treating this as independent — loses statistical power
t_stat_indep, p_value_indep = stats.ttest_ind(model_v2_scores, model_v1_scores)
print(f"\n  If incorrectly treated as independent:")
print(f"  t-statistic: {t_stat_indep:.4f}, p-value: {p_value_indep:.6f}")
print("  → Paired test detects the difference far more confidently (lower p-value)")
print("    because it accounts for shared per-sample variability")
```

### Chi-Square Test

```py
"""
USE WHEN: testing relationships between CATEGORICAL variables.

TWO MAIN VARIANTS:
1. Chi-square GOODNESS OF FIT: does an observed distribution match an
   expected distribution?
2. Chi-square TEST OF INDEPENDENCE: are two categorical variables
   related, or independent?
"""

# ── Goodness of Fit ─────────────────────────────────────────────────────────
# Example: does our class distribution match the expected balanced split?
observed_class_counts = np.array([245, 198, 287, 270])   # 4 classes
expected_class_counts = np.array([250, 250, 250, 250])   # Expected if balanced

chi2_stat, p_value = stats.chisquare(observed_class_counts, expected_class_counts)
print(f"Chi-square goodness of fit:")
print(f"  Chi2 statistic: {chi2_stat:.4f}, p-value: {p_value:.4f}")
print(f"  {'Significantly different' if p_value < 0.05 else 'Consistent with'} "
      f"expected balanced distribution")


# ── Test of Independence ────────────────────────────────────────────────────
# Example: is there a relationship between user device type and conversion?
contingency_table = np.array([
    [180, 320],    # Mobile: [did not convert, converted]
    [220, 280]     # Desktop: [did not convert, converted]
])

chi2_stat, p_value, dof, expected = stats.chi2_contingency(
    contingency_table
) if hasattr(stats, 'chi2_contingency') else stats.contingency.chi2_contingency(contingency_table)

print(f"\nChi-square test of independence (device type vs conversion):")
print(f"  Chi2 statistic: {chi2_stat:.4f}")
print(f"  Degrees of freedom: {dof}")
print(f"  P-value: {p_value:.6f}")
print(f"  Expected counts under independence:\n{np.round(expected, 1)}")
print(f"  {'Device type IS related to' if p_value < 0.05 else 'No significant relationship between'} "
      f"conversion (α=0.05)")
```

### ANOVA (Analysis of Variance)

```py
"""
USE WHEN: comparing means across THREE OR MORE groups simultaneously.

WHY NOT JUST RUN MULTIPLE T-TESTS? Running many pairwise t-tests
inflates the FALSE POSITIVE RATE (the "multiple comparisons problem" —
covered below). ANOVA tests the overall hypothesis "are ALL group means
equal?" in a single test, controlling the false positive rate properly.

H₀: all group means are equal
H₁: at least one group mean differs
"""

np.random.seed(42)
model_architecture_1 = np.random.normal(0.85, 0.02, 25)
model_architecture_2 = np.random.normal(0.87, 0.02, 25)
model_architecture_3 = np.random.normal(0.86, 0.02, 25)
model_architecture_4 = np.random.normal(0.91, 0.02, 25)   # Genuinely better

f_stat, p_value = stats.f_oneway(
    model_architecture_1, model_architecture_2,
    model_architecture_3, model_architecture_4
)

print(f"One-way ANOVA across 4 model architectures:")
print(f"  F-statistic: {f_stat:.4f}")
print(f"  P-value: {p_value:.8f}")
print(f"  {'At least one architecture differs significantly' if p_value < 0.05 else 'No significant differences'}")

"""
IMPORTANT: ANOVA tells you THAT a difference exists somewhere among the
groups, but NOT WHICH groups differ from which. For that, you need
POST-HOC TESTS (like Tukey's HSD) with multiple comparison correction.
"""
from scipy.stats import tukey_hsd

result = tukey_hsd(model_architecture_1, model_architecture_2,
                   model_architecture_3, model_architecture_4)
print(f"\nTukey's HSD post-hoc test:\n{result}")
```

### P-Values, Confidence Intervals, and Statistical Significance

```py
"""
WHAT A P-VALUE ACTUALLY MEANS (and the most common misinterpretation):

CORRECT: The p-value is the probability of observing data AT LEAST AS
EXTREME as what you observed, ASSUMING the null hypothesis is TRUE.

WRONG (extremely common misconception): "The p-value is the probability
that the null hypothesis is true." This is NOT what a p-value measures —
that would require Bayesian reasoning with a prior, which the p-value
framework does not provide.

WRONG: "p < 0.05 means there's a 95% chance the effect is real." Also
incorrect — significance and effect size/practical importance are
different things entirely.
"""

# Demonstrating p-value distribution under a TRUE null hypothesis
np.random.seed(42)
n_simulations = 10000
p_values_under_null = []

for _ in range(n_simulations):
    # Both samples drawn from the IDENTICAL distribution — H₀ is TRUE here
    sample_a = np.random.normal(100, 15, 30)
    sample_b = np.random.normal(100, 15, 30)
    _, p = stats.ttest_ind(sample_a, sample_b)
    p_values_under_null.append(p)

p_values_under_null = np.array(p_values_under_null)
false_positive_rate = np.mean(p_values_under_null < 0.05)

print(f"When H₀ is TRUE (no real difference exists):")
print(f"  Proportion of tests with p < 0.05: {false_positive_rate:.4f}")
print(f"  → This should be approximately equal to α=0.05")
print("  → This is exactly what α controls: the FALSE POSITIVE RATE,")
print("    i.e., how often you'd wrongly reject a TRUE null hypothesis")
```

### Confidence Intervals

```py
"""
A 95% CONFIDENCE INTERVAL means: if we repeated this entire sampling
and estimation procedure many times, 95% of the resulting intervals
would contain the TRUE population parameter.

COMMON MISINTERPRETATION: "There's a 95% probability the true value
lies in THIS SPECIFIC interval." This is subtly wrong — once computed,
a specific interval either does or doesn't contain the true value (it's
not random anymore). The 95% refers to the LONG-RUN PROPERTY of the
procedure used to generate intervals, not a probability statement about
this one interval.
"""

def compute_confidence_interval(data: np.ndarray, confidence: float = 0.95) -> tuple:
    """Compute a confidence interval for the mean using the t-distribution"""
    n = len(data)
    mean = data.mean()
    se = stats.sem(data)   # Standard error of the mean
    
    t_critical = stats.t.ppf((1 + confidence) / 2, df=n-1)
    margin_of_error = t_critical * se
    
    return mean - margin_of_error, mean + margin_of_error

model_accuracies = np.array([0.891, 0.876, 0.902, 0.885, 0.894,
                              0.879, 0.897, 0.888, 0.901, 0.883])

ci_lower, ci_upper = compute_confidence_interval(model_accuracies, confidence=0.95)
print(f"Model accuracy: {model_accuracies.mean():.4f}")
print(f"95% CI: [{ci_lower:.4f}, {ci_upper:.4f}]")


# Demonstrate the long-run coverage property via simulation
np.random.seed(42)
true_mean = 100
true_std = 15
n_per_sample = 30
n_experiments = 1000

contains_true_value = 0
for _ in range(n_experiments):
    sample = np.random.normal(true_mean, true_std, n_per_sample)
    lower, upper = compute_confidence_interval(sample, confidence=0.95)
    if lower <= true_mean <= upper:
        contains_true_value += 1

coverage_rate = contains_true_value / n_experiments
print(f"\nOver {n_experiments} simulated experiments:")
print(f"  95% CIs contained the true mean {coverage_rate:.1%} of the time")
print(f"  → Confirms the intended 95% LONG-RUN coverage property")
```

### Statistical Significance vs Practical Significance

```py
"""
A CRITICAL distinction often missed: with a LARGE ENOUGH sample size,
even a TINY, practically meaningless difference can become
"statistically significant" (p < 0.05).

STATISTICAL significance answers: "Is this difference likely real
(not just noise)?"
PRACTICAL significance answers: "Does this difference actually matter
for the business/product/users?"

Both questions matter, and they are NOT the same question.
"""

np.random.seed(42)

# A massive sample reveals a TINY, likely meaningless difference
n_huge = 1_000_000
model_a_latency = np.random.normal(100.0, 10, n_huge)     # 100.0ms average
model_b_latency = np.random.normal(100.05, 10, n_huge)    # 100.05ms average — 0.05ms difference!

t_stat, p_value = stats.ttest_ind(model_a_latency, model_b_latency)
mean_diff = model_b_latency.mean() - model_a_latency.mean()

print(f"With n={n_huge:,} per group:")
print(f"  Mean difference: {mean_diff:.4f}ms (practically negligible)")
print(f"  P-value: {p_value:.6f}")
print(f"  Statistically significant: {p_value < 0.05}")
print("  → A 0.05ms latency difference is statistically 'real' but almost")
print("    certainly has ZERO practical impact on user experience")

"""
THIS IS WHY EFFECT SIZE METRICS MATTER ALONGSIDE P-VALUES:
- Cohen's d (for comparing two means)
- Percentage lift / relative difference
- Confidence intervals on the EFFECT SIZE itself, not just the p-value

A responsible ML engineer reports BOTH statistical significance AND
the magnitude/practical relevance of any observed difference.
"""

def cohens_d(group1: np.ndarray, group2: np.ndarray) -> float:
    """
    Cohen's d: standardized effect size, measures HOW BIG a difference
    is in terms of pooled standard deviations — independent of sample size.
    
    Rule of thumb interpretation:
    |d| < 0.2  → negligible effect
    |d| ≈ 0.2  → small effect
    |d| ≈ 0.5  → medium effect
    |d| ≈ 0.8+ → large effect
    """
    n1, n2 = len(group1), len(group2)
    pooled_std = np.sqrt(((n1-1)*group1.var(ddof=1) + (n2-1)*group2.var(ddof=1)) / (n1+n2-2))
    return (group2.mean() - group1.mean()) / pooled_std

effect_size = cohens_d(model_a_latency[:1000], model_b_latency[:1000])
print(f"\nCohen's d for the latency difference: {effect_size:.4f}")
print("→ Confirms the effect is negligible in PRACTICAL terms, even")
print("  though it was statistically significant with a huge sample")
```

### A/B Testing for ML Products

```py
"""
A/B TESTING is hypothesis testing applied to product decisions —
comparing a baseline (control, "A") against a new variant ("B") to
decide whether to ship a change.
"""

class ABTestAnalyzer:
    """
    A complete, statistically rigorous A/B test analyzer for
    conversion-rate-style metrics (the most common ML product metric:
    click-through rate, conversion rate, engagement rate).
    """
    
    def __init__(self, alpha: float = 0.05):
        self.alpha = alpha
    
    def analyze(self,
                control_conversions: int, control_total: int,
                treatment_conversions: int, treatment_total: int) -> dict:
        """Full statistical analysis of a binary-outcome A/B test"""
        
        p_control = control_conversions / control_total
        p_treatment = treatment_conversions / treatment_total
        
        # Pooled proportion under H₀ (no difference)
        p_pooled = (control_conversions + treatment_conversions) / (control_total + treatment_total)
        
        se_pooled = np.sqrt(
            p_pooled * (1-p_pooled) * (1/control_total + 1/treatment_total)
        )
        
        z_stat = (p_treatment - p_control) / se_pooled
        p_value = 2 * (1 - stats.norm.cdf(abs(z_stat)))
        
        # Confidence interval for the DIFFERENCE (using unpooled SE, standard practice for CIs)
        se_diff = np.sqrt(
            p_control*(1-p_control)/control_total +
            p_treatment*(1-p_treatment)/treatment_total
        )
        z_critical = stats.norm.ppf(1 - self.alpha/2)
        diff = p_treatment - p_control
        ci_lower = diff - z_critical * se_diff
        ci_upper = diff + z_critical * se_diff
        
        relative_lift = (p_treatment - p_control) / p_control if p_control > 0 else float('inf')
        
        return {
            "control_rate": p_control,
            "treatment_rate": p_treatment,
            "absolute_difference": diff,
            "relative_lift_pct": relative_lift * 100,
            "z_statistic": z_stat,
            "p_value": p_value,
            "is_significant": p_value < self.alpha,
            "confidence_interval": (ci_lower, ci_upper),
            "confidence_level": 1 - self.alpha
        }
    
    def required_sample_size(self,
                             baseline_rate: float,
                             minimum_detectable_effect: float,
                             power: float = 0.8) -> int:
        """
        Compute the sample size needed per group to detect a given
        effect size with the desired statistical power.
        
        POWER = P(correctly rejecting H₀ | H₁ is actually true)
              = 1 - P(Type II error / false negative)
        Standard target: 80% power (β = 0.20)
        """
        p1 = baseline_rate
        p2 = baseline_rate + minimum_detectable_effect
        
        z_alpha = stats.norm.ppf(1 - self.alpha/2)
        z_beta = stats.norm.ppf(power)
        
        pooled_p = (p1 + p2) / 2
        
        numerator = (z_alpha * np.sqrt(2*pooled_p*(1-pooled_p)) +
                    z_beta * np.sqrt(p1*(1-p1) + p2*(1-p2))) ** 2
        denominator = (p2 - p1) ** 2
        
        return int(np.ceil(numerator / denominator))
    
    def print_report(self, results: dict) -> None:
        print("=" * 55)
        print("  A/B TEST RESULTS")
        print("=" * 55)
        print(f"  Control rate:    {results['control_rate']:.4f}")
        print(f"  Treatment rate:  {results['treatment_rate']:.4f}")
        print(f"  Absolute diff:   {results['absolute_difference']:+.4f}")
        print(f"  Relative lift:   {results['relative_lift_pct']:+.2f}%")
        print(f"  P-value:         {results['p_value']:.6f}")
        print(f"  {results['confidence_level']:.0%} CI for diff: "
              f"[{results['confidence_interval'][0]:+.4f}, "
              f"{results['confidence_interval'][1]:+.4f}]")
        print(f"  Significant?     {'YES' if results['is_significant'] else 'NO'} "
              f"(α={self.alpha})")
        print("=" * 55)


# Demo: testing a new recommendation algorithm
analyzer = ABTestAnalyzer(alpha=0.05)

# Before running: how many users do we need?
required_n = analyzer.required_sample_size(
    baseline_rate=0.10,              # 10% baseline conversion
    minimum_detectable_effect=0.02,  # Want to detect a 2-point absolute lift
    power=0.80
)
print(f"Required sample size per group: {required_n:,}\n")

# After running the experiment
results = analyzer.analyze(
    control_conversions=520, control_total=5000,       # 10.4%
    treatment_conversions=612, treatment_total=5000     # 12.24%
)
analyzer.print_report(results)
```

### The Multiple Comparisons Problem

```py
"""
If you test MANY hypotheses simultaneously (e.g., 20 different model
variants, or 20 different metrics for the same A/B test), the
probability of getting AT LEAST ONE false positive by pure chance
grows rapidly, even if α=0.05 for each individual test.

P(at least one false positive among k independent tests) = 1 - (1-α)^k

This is why "p-hacking" — running many tests and reporting only the
significant ones — is a serious methodological error.
"""

alpha = 0.05
for k in [1, 5, 10, 20, 50]:
    p_at_least_one_false_positive = 1 - (1 - alpha) ** k
    print(f"k={k:2d} tests: P(≥1 false positive) = {p_at_least_one_false_positive:.4f}")

"""
CORRECTIONS FOR MULTIPLE COMPARISONS:

1. BONFERRONI CORRECTION (simple, conservative):
   Use α/k as your significance threshold for EACH test instead of α.

2. FALSE DISCOVERY RATE (FDR) control (e.g., Benjamini-Hochberg):
   Less conservative than Bonferroni, controls the EXPECTED PROPORTION
   of false positives among all REJECTED hypotheses — often preferred
   when testing many hypotheses (e.g., feature selection across
   thousands of features).
"""

from statsmodels.stats.multitest import multipletests

np.random.seed(42)
# Simulate p-values from 20 tests: most are null (no real effect), a few are real
p_values_raw = np.concatenate([
    np.random.uniform(0, 1, 17),        # 17 truly null tests
    [0.001, 0.008, 0.04]                  # 3 truly significant tests
])

rejected_bonferroni, p_adj_bonferroni, _, _ = multipletests(
    p_values_raw, alpha=0.05, method="bonferroni"
)
rejected_fdr, p_adj_fdr, _, _ = multipletests(
    p_values_raw, alpha=0.05, method="fdr_bh"
)

print(f"\nWithout correction, significant (p<0.05): "
      f"{np.sum(p_values_raw < 0.05)} out of {len(p_values_raw)}")
print(f"With Bonferroni correction, significant:    {np.sum(rejected_bonferroni)}")
print(f"With FDR (Benjamini-Hochberg) correction:    {np.sum(rejected_fdr)}")
```

### Correlation vs Causation

```py
"""
ESTABLISHING CAUSATION requires more than correlation. The gold
standard is a RANDOMIZED CONTROLLED EXPERIMENT (exactly what A/B
testing is) — random assignment to groups breaks the link between
the treatment and any confounding variables, isolating the causal effect.

WITHOUT randomization, correlational/observational data can suggest
causation but cannot prove it, due to:

1. CONFOUNDING VARIABLES — a third factor causes both observed variables
2. REVERSE CAUSATION — B causes A, not A causes B
3. SELECTION BIAS — the way data was collected systematically distorts
   the relationship
4. SURVIVORSHIP BIAS — only examining "survivors" of some process,
   missing the full picture
"""

# Classic illustrative example: Simpson's Paradox
"""
SIMPSON'S PARADOX: a trend that appears in AGGREGATED data can
REVERSE or DISAPPEAR when the data is broken down by a relevant subgroup.
This happens when a confounding variable is unevenly distributed
across groups.
"""

# Example: comparing two ML models' approval rates across loan applications,
# without accounting for applicant risk category
data = pd.DataFrame({
    "model": ["A","A","A","A","B","B","B","B"],
    "risk_category": ["Low","Low","High","High","Low","Low","High","High"],
    "applications": [50, 50, 950, 950, 950, 950, 50, 50],
    "approvals":    [45, 45, 190, 190, 850, 850, 5, 5]
}).groupby(["model","risk_category"], as_index=False).first()

# Recompute cleanly:
data = pd.DataFrame({
    "model": ["A", "A", "B", "B"],
    "risk_category": ["Low Risk", "High Risk", "Low Risk", "High Risk"],
    "applications": [100, 1900, 1900, 100],
    "approvals":    [90, 380, 1700, 10]
})
data["approval_rate"] = data["approvals"] / data["applications"]

print("Approval rates by model AND risk category:")
print(data[["model", "risk_category", "approval_rate"]])

# Now aggregate WITHOUT considering risk category
overall = data.groupby("model").agg({"applications":"sum", "approvals":"sum"})
overall["approval_rate"] = overall["approvals"] / overall["applications"]
print(f"\nOVERALL approval rates (ignoring risk category):")
print(overall["approval_rate"])

print("\n→ Model B has a higher approval rate in BOTH subgroups individually,")
print("  but check if the overall aggregate tells a different/reversed story —")
print("  this is Simpson's Paradox, caused by the very different MIX of")
print("  risk categories each model happened to evaluate (a confounder)")
```

### Statistical Distributions in ML — Quick Reference

"""
Connecting distributions directly to where you'll encounter them:

DISTRIBUTION          ML APPLICATION
─────────────────────────────────────────────────────────────────
Bernoulli             Binary classification labels, dropout masks
Binomial              Number of correct predictions out of n (i.i.d. assumption)
Categorical           Multi-class classification labels
Poisson               Event counts (API calls/min, word occurrences)
Normal/Gaussian       Weight initialization, noise assumptions, Gaussian NB
Multivariate Normal   Gaussian Mixture Models, Kalman filters
Beta                  Bayesian A/B testing priors, modeling probabilities
Gamma                 Bayesian priors for rate parameters, waiting times
Exponential           Time-to-event modeling, survival analysis
Log-Normal            Latency, file sizes, income (always-positive, skewed)
Uniform               Random initialization baselines, random sampling
Student's t           Small-sample inference, robust regression (heavy tails)
Chi-square            Goodness-of-fit and independence testing
"""

### Outlier Detection Methods

```py
"""
This chapter's statistical foundations directly enable principled
outlier detection — covered briefly in Chapter 10/11, formalized here.
"""

def detect_outliers_zscore(data: np.ndarray, threshold: float = 3.0) -> np.ndarray:
    """
    Z-score method: flags points more than `threshold` standard
    deviations from the mean.
    ASSUMES roughly normal data — sensitive to outliers itself
    (since outliers inflate the mean/std used to detect them!)
    """
    z_scores = np.abs((data - data.mean()) / data.std())
    return z_scores > threshold


def detect_outliers_modified_zscore(data: np.ndarray, threshold: float = 3.5) -> np.ndarray:
    """
    MODIFIED z-score using MEDIAN and MAD (median absolute deviation)
    instead of mean/std — much more ROBUST, since median/MAD themselves
    aren't distorted by the outliers being detected.
    """
    median = np.median(data)
    mad = np.median(np.abs(data - median))
    modified_z = 0.6745 * (data - median) / mad
    return np.abs(modified_z) > threshold


def detect_outliers_iqr(data: np.ndarray, factor: float = 1.5) -> np.ndarray:
    """
    IQR method: flags points outside [Q1 - factor*IQR, Q3 + factor*IQR].
    Robust, makes no distributional assumption, standard for box plots.
    """
    q1, q3 = np.percentile(data, [25, 75])
    iqr = q3 - q1
    lower, upper = q1 - factor*iqr, q3 + factor*iqr
    return (data < lower) | (data > upper)


# Demonstrate the difference between standard and modified z-score
np.random.seed(42)
clean_data = np.random.normal(50, 5, 100)
contaminated_data = np.append(clean_data, [200, 210, 195])   # 3 extreme outliers

methods = {
    "Standard Z-score": detect_outliers_zscore(contaminated_data, 3.0),
    "Modified Z-score": detect_outliers_modified_zscore(contaminated_data, 3.5),
    "IQR method":       detect_outliers_iqr(contaminated_data, 1.5)
}

print(f"Dataset size: {len(contaminated_data)} (3 known outliers injected)\n")
for method_name, flags in methods.items():
    n_flagged = flags.sum()
    print(f"{method_name:20s}: flagged {n_flagged} points")

"""
WHY MODIFIED Z-SCORE AND IQR ARE OFTEN PREFERRED: standard z-score uses
mean/std, which are THEMSELVES distorted by the very outliers you're
trying to detect (this is called the "masking effect"). Median and IQR
are robust statistics — resistant to being pulled by extreme values —
making outlier detection based on them more reliable, especially when
outliers are numerous or extreme.
"""
```

### Common Mistakes

### Misinterpreting P-Values

"""
WRONG: "p=0.03 means there's a 97% chance my hypothesis is correct"
CORRECT: "p=0.03 means that IF there were truly no effect, we'd see
data this extreme only 3% of the time — providing evidence against
the null hypothesis"
"""

### Using Independent T-Test on Paired Data

# WRONG — discards valuable information, lower statistical power
# (same test set evaluated by two models — these are PAIRED)
# stats.ttest_ind(model_v2_scores, model_v1_scores)   # Incorrect framing

# CORRECT — use the paired test for paired data
# stats.ttest_rel(model_v2_scores, model_v1_scores)

### P-Hacking / Stopping Early

"""
DANGEROUS PRACTICE: checking p-values continuously during an A/B test
and stopping as soon as p < 0.05 appears ("peeking"). This inflates the
TRUE false positive rate far beyond the nominal α=0.05, because you're
effectively running many sequential tests and stopping at the first
"lucky" significant result.

CORRECT PRACTICE: determine sample size BEFORE the experiment (using
power analysis, as shown above) and commit to running until that
sample size is reached before analyzing. If you need to monitor
continuously, use proper SEQUENTIAL TESTING methods (designed
specifically to control false positive rates under repeated peeking).
"""

### Ignoring Multiple Comparisons

# WRONG — testing 30 different model variants/features and reporting
# only the ones with p < 0.05 without correction, dramatically
# overstating how many "discoveries" are real

# CORRECT — apply Bonferroni or FDR correction when testing many hypotheses

### Interview Questions

### Beginner Level

What is the difference between a population and a sample?

A population is the complete set of all individuals/items you're interested in studying. A sample is a subset of the population that you actually observe and measure. We use sample statistics (sample mean, sample variance) to estimate unknown population parameters (population mean, population variance), since measuring the entire population is usually impossible or impractical.

What is a p-value, in plain language?

A p-value is the probability of observing data at least as extreme as what you actually saw, assuming the null hypothesis (the "no effect" baseline) is true. A small p-value means your observed data would be quite unlikely if there were really no effect — providing evidence against the null hypothesis. It is NOT the probability that the null hypothesis is true, and it is NOT the probability that your finding is real.

What is the difference between Type I and Type II error?

A Type I error (false positive) occurs when you reject a null hypothesis that is actually true — concluding there's an effect when there isn't one. Its probability is controlled by α (typically 0.05). A Type II error (false negative) occurs when you fail to reject a null hypothesis that is actually false — missing a real effect. Its probability is denoted β, and statistical power (1-β) is the probability of correctly detecting a real effect when it exists.

### Intermediate Level

When would you use a paired t-test instead of an independent two-sample t-test, and why does it matter?

Use a paired t-test when the two measurements being compared come from the same subjects or items under two different conditions — for example, the same test set evaluated by two different model versions, or the same users' behavior before and after a feature change. The paired test accounts for and removes per-subject/per-item variability that isn't related to the treatment difference itself, which generally gives substantially more statistical power (the ability to detect a real difference) than treating the measurements as independent, especially when individual items vary a lot but the treatment effect is consistent across them.

Explain the multiple comparisons problem and at least one method to address it.

When running many hypothesis tests simultaneously, the probability of getting at least one false positive purely by chance grows rapidly even if each individual test uses α=0.05 — with 20 independent tests, there's roughly a 64% chance of at least one false positive. The Bonferroni correction addresses this conservatively by dividing the significance threshold by the number of tests (use α/k instead of α for each test), controlling the family-wise error rate. A less conservative alternative is the False Discovery Rate (FDR) approach (e.g., Benjamini-Hochberg procedure), which controls the expected proportion of false positives among all rejected hypotheses rather than the probability of any false positive at all — often preferred when testing many hypotheses, such as feature selection across thousands of candidate features.

A model shows statistically significant improvement (p=0.001) with a very large test set, but the absolute accuracy improvement is only 0.1%. How would you advise the team?

This is a classic statistical-versus-practical significance situation. With a very large sample size, even a tiny, practically meaningless difference can become statistically significant — the p-value alone doesn't tell you whether the effect size matters. I would compute and report the effect size (e.g., the raw accuracy difference and a confidence interval around it, or a standardized measure like Cohen's d) alongside the p-value, and explicitly evaluate whether a 0.1% improvement justifies the cost of deploying the new model (engineering effort, latency changes, risk of regressions) — the statistical test only answers "is this difference probably real," not "is this difference worth acting on."

### Advanced Level

Design a statistically rigorous process for continuously monitoring an A/B test without inflating the false positive rate from repeated peeking.

The naive approach of checking p-values repeatedly and stopping as soon as p<0.05 appears badly inflates the true false positive rate, because it amounts to running many sequential tests and cherry-picking favorable moments to stop. Proper solutions include: (1) fixed-horizon testing — predetermine the required sample size via power analysis before starting, and commit to not analyzing results until that sample size is reached, treating any interim looks as purely informational/non-decisional; (2) sequential testing methods specifically designed for continuous monitoring, such as alpha-spending functions (which "spend" a small budget of false-positive risk at each interim look, keeping the cumulative risk at the target α) or Bayesian sequential testing with predetermined stopping rules based on posterior probability thresholds; (3) always-valid p-values / confidence sequences, a more recent statistical innovation specifically designed to remain valid under continuous monitoring. The key engineering practice is documenting and committing to the analysis plan BEFORE seeing any results, to avoid unconscious p-hacking even with good intentions.

Explain Simpson's Paradox and describe a real ML scenario where it could lead to an incorrect deployment decision.

Simpson's Paradox occurs when a trend present in aggregated data reverses or disappears when the data is broken down by an important subgroup, because that subgroup variable is unevenly distributed across the groups being compared, acting as a confounder. A realistic ML scenario: comparing two recommendation algorithms' overall click-through rates, where Algorithm A appears better in aggregate. However, if Algorithm A was disproportionately shown to highly engaged "power users" (who click on almost anything) while Algorithm B was disproportionately shown to casual users (who rarely click), the aggregate comparison is confounded by user type — and breaking the data down by user segment might reveal that Algorithm B actually outperforms Algorithm A within EVERY individual segment. Deploying based on the misleading aggregate number would be a costly mistake. The defense is to always check whether the treatment groups in an A/B test are balanced across known important covariates (here, user engagement level), and to examine results within key subgroups, not just in aggregate — ideally this is fully prevented by proper randomization at the experiment design stage, which Simpson's Paradox scenarios often reveal was violated.

### Practical Exercises

Exercise 1: Given two sets of model accuracy scores from 5-fold cross-validation (Model A: [0.82, 0.85, 0.81, 0.84, 0.83], Model B: [0.86, 0.88, 0.85, 0.87, 0.86]), determine whether Model B is significantly better, using the appropriate test type and justifying your choice.

Exercise 2: Implement a power analysis function from scratch (without statsmodels) that computes the required sample size for detecting a given difference in means, given the expected standard deviation, desired power, and significance level.

Exercise 3: Simulate the "peeking problem" — run 1,000 simulated A/B tests where there is NO true difference between variants, but check the p-value after every 10 new samples and stop as soon as p<0.05 is observed. Compare the resulting false positive rate to the nominal α=0.05.

Exercise 4: Find or construct a dataset exhibiting Simpson's Paradox (try a different domain than the loan approval example), demonstrate the paradox numerically, and explain the confounding variable responsible.

Exercise 5: Implement all three outlier detection methods (z-score, modified z-score, IQR) on a real dataset with a heavy-tailed distribution (e.g., simulate from a log-normal), and quantitatively compare how many points each method flags, explaining the discrepancies.

### Mini Project: Complete Statistical Model Comparison Framework

```py
# model_comparison_framework.py
# A rigorous, reusable framework for statistically comparing ML models
# Combines: paired/independent tests, effect sizes, multiple comparison
# correction, and confidence intervals — everything covered in this chapter

import numpy as np
from scipy import stats
from dataclasses import dataclass, field
from typing import List, Dict, Optional
from itertools import combinations


@dataclass
class ComparisonResult:
    model_a_name: str
    model_b_name: str
    model_a_mean: float
    model_b_mean: float
    mean_difference: float
    test_type: str
    test_statistic: float
    p_value: float
    p_value_adjusted: Optional[float] = None
    cohens_d: float = 0.0
    confidence_interval: tuple = (0.0, 0.0)
    is_significant: bool = False
    is_significant_adjusted: Optional[bool] = None
    
    def summary(self) -> str:
        sig_marker = "***" if self.is_significant else ""
        return (
            f"{self.model_a_name} vs {self.model_b_name}: "
            f"diff={self.mean_difference:+.4f}, "
            f"d={self.cohens_d:+.3f}, "
            f"p={self.p_value:.4f}{sig_marker}"
        )


class ModelComparisonFramework:
    """
    Rigorous statistical comparison of multiple model results
    (e.g., from repeated cross-validation or multiple random seeds).
    """
    
    def __init__(self, alpha: float = 0.05,
                 correction_method: str = "fdr_bh"):
        self.alpha = alpha
        self.correction_method = correction_method
        self.model_scores: Dict[str, np.ndarray] = {}
    
    def add_model_results(self, name: str, scores: List[float]) -> None:
        """Register a model's evaluation scores (e.g., across CV folds/seeds)"""
        self.model_scores[name] = np.array(scores)
        print(f"Added '{name}': n={len(scores)}, "
              f"mean={np.mean(scores):.4f}, std={np.std(scores, ddof=1):.4f}")
    
    @staticmethod
    def _cohens_d(group1: np.ndarray, group2: np.ndarray,
                  paired: bool = False) -> float:
        if paired:
            diff = group2 - group1
            return diff.mean() / diff.std(ddof=1)
        else:
            n1, n2 = len(group1), len(group2)
            pooled_std = np.sqrt(
                ((n1-1)*group1.var(ddof=1) + (n2-1)*group2.var(ddof=1)) /
                (n1+n2-2)
            )
            return (group2.mean() - group1.mean()) / pooled_std
    
    def compare_pair(self, model_a: str, model_b: str,
                     paired: bool = True) -> ComparisonResult:
        """
        Compare two specific models.
        paired=True assumes scores were computed on the SAME folds/seeds
        (almost always true and almost always more powerful for ML
        comparison — use this unless you have a specific reason not to).
        """
        scores_a = self.model_scores[model_a]
        scores_b = self.model_scores[model_b]
        
        if paired:
            if len(scores_a) != len(scores_b):
                raise ValueError(
                    f"Paired test requires equal sample sizes: "
                    f"{model_a}={len(scores_a)}, {model_b}={len(scores_b)}"
                )
            test_stat, p_value = stats.ttest_rel(scores_b, scores_a)
            test_type = "Paired t-test"
            
            diff = scores_b - scores_a
            n = len(diff)
            se = diff.std(ddof=1) / np.sqrt(n)
            t_crit = stats.t.ppf(1 - self.alpha/2, df=n-1)
            ci = (diff.mean() - t_crit*se, diff.mean() + t_crit*se)
        else:
            test_stat, p_value = stats.ttest_ind(scores_b, scores_a)
            test_type = "Independent t-test"
            
            diff = scores_b.mean() - scores_a.mean()
            se = np.sqrt(scores_a.var(ddof=1)/len(scores_a) +
                        scores_b.var(ddof=1)/len(scores_b))
            t_crit = stats.t.ppf(1 - self.alpha/2,
                                 df=len(scores_a)+len(scores_b)-2)
            ci = (diff - t_crit*se, diff + t_crit*se)
        
        effect_size = self._cohens_d(scores_a, scores_b, paired=paired)
        
        return ComparisonResult(
            model_a_name=model_a,
            model_b_name=model_b,
            model_a_mean=scores_a.mean(),
            model_b_mean=scores_b.mean(),
            mean_difference=scores_b.mean() - scores_a.mean(),
            test_type=test_type,
            test_statistic=test_stat,
            p_value=p_value,
            cohens_d=effect_size,
            confidence_interval=ci,
            is_significant=p_value < self.alpha
        )
    
    def compare_all_pairs(self, paired: bool = True) -> List[ComparisonResult]:
        """
        Compare ALL pairs of registered models, applying multiple
        comparisons correction across the full set of pairwise tests.
        """
        from statsmodels.stats.multitest import multipletests
        
        model_names = list(self.model_scores.keys())
        results = [
            self.compare_pair(a, b, paired=paired)
            for a, b in combinations(model_names, 2)
        ]
        
        p_values = [r.p_value for r in results]
        rejected, p_adjusted, _, _ = multipletests(
            p_values, alpha=self.alpha, method=self.correction_method
        )
        
        for result, p_adj, sig in zip(results, p_adjusted, rejected):
            result.p_value_adjusted = p_adj
            result.is_significant_adjusted = sig
        
        return results
    
    def anova_all_models(self) -> Dict:
        """
        Run an overall ANOVA across all models — tests whether ANY
        differences exist before drilling into pairwise comparisons.
        """
        all_scores = list(self.model_scores.values())
        f_stat, p_value = stats.f_oneway(*all_scores)
        return {
            "f_statistic": f_stat,
            "p_value": p_value,
            "any_significant_difference": p_value < self.alpha
        }
    
    def rank_models(self) -> List[tuple]:
        """Rank models by mean score, with confidence intervals"""
        rankings = []
        for name, scores in self.model_scores.items():
            mean = scores.mean()
            se = stats.sem(scores)
            ci = stats.t.interval(1-self.alpha, len(scores)-1,
                                  loc=mean, scale=se)
            rankings.append((name, mean, ci))
        
        rankings.sort(key=lambda x: x[1], reverse=True)
        return rankings
    
    def print_full_report(self) -> None:
        """Generate a complete statistical comparison report"""
        print("\n" + "=" * 70)
        print("  MODEL COMPARISON STATISTICAL REPORT")
        print("=" * 70)
        
        print("\n--- Model Rankings (with 95% CI) ---")
        rankings = self.rank_models()
        for rank, (name, mean, ci) in enumerate(rankings, 1):
            print(f"  {rank}. {name:20s} mean={mean:.4f} "
                  f"95% CI=[{ci[0]:.4f}, {ci[1]:.4f}]")
        
        print("\n--- Overall ANOVA ---")
        anova_result = self.anova_all_models()
        print(f"  F-statistic: {anova_result['f_statistic']:.4f}")
        print(f"  P-value: {anova_result['p_value']:.6f}")
        print(f"  Conclusion: "
              f"{'Significant differences exist among models' if anova_result['any_significant_difference'] else 'No significant differences detected'}")
        
        print("\n--- Pairwise Comparisons (with multiple comparison correction) ---")
        comparisons = self.compare_all_pairs(paired=True)
        comparisons.sort(key=lambda r: r.p_value_adjusted)
        
        print(f"  {'Comparison':<30} {'Diff':>8} {'Cohen-d':>9} "
              f"{'p-raw':>8} {'p-adj':>8} {'Sig?':>6}")
        print("  " + "-" * 70)
        for r in comparisons:
            comparison_str = f"{r.model_b_name} vs {r.model_a_name}"
            sig_marker = "YES" if r.is_significant_adjusted else "no"
            print(f"  {comparison_str:<30} {r.mean_difference:>+8.4f} "
                  f"{r.cohens_d:>+9.3f} {r.p_value:>8.4f} "
                  f"{r.p_value_adjusted:>8.4f} {sig_marker:>6}")
        
        print("\n--- Effect Size Interpretation Guide ---")
        print("  |d| < 0.2  → negligible practical difference")
        print("  |d| ≈ 0.2  → small effect")
        print("  |d| ≈ 0.5  → medium effect")
        print("  |d| ≈ 0.8+ → large effect")
        print("=" * 70)


# ── Demo ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    np.random.seed(42)
    
    # Simulate 10-fold cross-validation results for 4 model architectures
    # All evaluated on the SAME folds (paired data)
    n_folds = 10
    fold_difficulty = np.random.normal(0, 0.015, n_folds)   # Shared per-fold noise
    
    baseline_scores = 0.840 + fold_difficulty + np.random.normal(0, 0.008, n_folds)
    improved_v1_scores = 0.855 + fold_difficulty + np.random.normal(0, 0.008, n_folds)
    improved_v2_scores = 0.857 + fold_difficulty + np.random.normal(0, 0.008, n_folds)
    different_arch_scores = 0.890 + fold_difficulty + np.random.normal(0, 0.008, n_folds)
    
    framework = ModelComparisonFramework(alpha=0.05, correction_method="fdr_bh")
    
    framework.add_model_results("Baseline_RF", baseline_scores)
    framework.add_model_results("Improved_RF_v1", improved_v1_scores)
    framework.add_model_results("Improved_RF_v2", improved_v2_scores)
    framework.add_model_results("Transformer_Model", different_arch_scores)
    
    framework.print_full_report()
```

### Chapter Summary

- The mean is sensitive to outliers; the median is robust — choose based on whether your data is skewed or outlier-prone

- Hypothesis testing follows a consistent framework: state H₀/H₁, choose α, compute a test statistic and p-value, then decide

- Z-tests apply when population variance is known or n is large; t-tests handle the more common case of unknown variance

- Paired tests are more powerful than independent tests when measurements share a natural pairing (e.g., the same test set across model versions) — use them whenever applicable

- Chi-square tests handle categorical data relationships; ANOVA compares means across 3+ groups in a single test, controlling false positive inflation

- A p-value is NOT the probability the null hypothesis is true — it's the probability of data this extreme, assuming the null IS true

- A confidence interval's "95%" refers to the long-run coverage property of the procedure, not a probability statement about one specific interval

- Statistical significance and practical significance are different — large samples can make trivial differences "significant"; always report effect sizes alongside p-values

- The multiple comparisons problem inflates false positives when testing many hypotheses — correct with Bonferroni or FDR methods

- Correlation/observational data cannot establish causation due to confounding, reverse causation, and selection bias — randomized experiments (A/B tests) are the gold standard for causal claims

- Simpson's Paradox shows that aggregated trends can reverse when broken down by an important confounding subgroup — always check subgroup balance in experiments

### Cheat Sheet

from scipy import stats

# Descriptive stats
np.mean(x), np.median(x), np.std(x, ddof=1)
stats.skew(x), stats.kurtosis(x)

# Hypothesis tests
stats.ttest_1samp(sample, popmean)        # One-sample t-test
stats.ttest_ind(group1, group2)           # Independent two-sample
stats.ttest_rel(group1, group2)           # Paired (same subjects)
stats.f_oneway(g1, g2, g3, ...)           # ANOVA (3+ groups)
stats.chisquare(observed, expected)        # Goodness of fit
stats.chi2_contingency(table)              # Independence test

# Effect size
cohens_d = (mean2 - mean1) / pooled_std

# Confidence interval (mean)
stats.t.interval(confidence, df=n-1, loc=mean, scale=stats.sem(data))

# Multiple comparison correction
from statsmodels.stats.multitest import multipletests
multipletests(p_values, alpha=0.05, method="fdr_bh")

# Outlier detection
z_scores = (x - x.mean()) / x.std()              # Standard (sensitive to outliers)
modified_z = 0.6745*(x-median)/MAD                # Robust
IQR method: outside [Q1-1.5*IQR, Q3+1.5*IQR]      # Robust, distribution-free

### Revision Notes

- Mean: sensitive to outliers; Median: robust; use median for skewed data

- Population variance: divide by n; Sample variance: divide by n-1 (Bessel's correction)

- p-value = P(data this extreme | H₀ true) — NOT P(H₀ true | data)

- Paired test > independent test in statistical power when data is naturally paired

- ANOVA tests "any difference exists"; post-hoc tests (Tukey HSD) find WHICH groups differ

- 95% CI = long-run coverage property, not "95% chance true value is here"

- Statistical significance ≠ practical significance — always check effect size (Cohen's d)

- Multiple tests inflate false positives — use Bonferroni (conservative) or FDR (less conservative)

- Correlation ≠ causation: confounders, reverse causation, selection bias all break this inference

- Simpson's Paradox: aggregate trend can reverse when split by a confounding subgroup

- A/B testing = randomized controlled experiment = gold standard for causal claims in product/ML decisions

### Further Reading

- "Statistics Done Wrong" by Alex Reinhart (free online): https://www.statisticsdonewrong.com/

- "Trustworthy Online Controlled Experiments" by Kohavi, Tang, Xu — the definitive A/B testing reference

- Khan Academy Statistics and Probability (free)

- statsmodels documentation: https://www.statsmodels.org/

- "The ASA Statement on p-Values" (American Statistical Association)

### Assignment

Build a Complete Statistical Significance Testing Suite for ML Experiments:

- Implement a StatisticalTestSelector that, given two sets of scores and metadata (paired or independent, sample size, whether variance is known), automatically selects and runs the most appropriate test (z-test, t-test variants), explaining its choice

- Implement sequential testing with proper alpha-spending to allow safe "peeking" during an A/B test without inflating the false positive rate (research the O'Brien-Fleming or Pocock alpha-spending functions)

- Build a power analysis calculator supporting both proportions (conversion rates) and continuous metrics (latency, scores), with a function to plot power as a function of sample size for a fixed effect size

- Implement Bonferroni and FDR correction from scratch (without statsmodels) and verify your implementation matches statsmodels' output on a test case

- Create a synthetic dataset that exhibits Simpson's Paradox, write an automated detector that checks whether an aggregate trend reverses in any subgroup breakdown, and flag this as a warning in your reporting framework

- Combine everything into a single ExperimentAnalyzer class that takes raw experiment data and produces a complete statistical report: descriptive stats, the appropriate hypothesis test, effect size, confidence interval, multiple comparison correction (if multiple metrics/variants are being tested), and a Simpson's Paradox check

