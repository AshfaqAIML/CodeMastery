---
lesson_id: AI-FROM-SCRATCH-VOL4-LLMS-CH02-L11
title: "Proximal Policy Optimization (PPO)"
chapter_id: AI-FROM-SCRATCH-VOL4-LLMS-CH02
course_id: AI-FROM-SCRATCH-VOL4-LLMS
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 11
tags: "ai-from-scratch-volume-4-large-language-models"
original_slug: "chapter-23-proximal-policy-optimization-ppo"
---

**Summary.** A2C throws away each rollout after one update. PPO wraps the policy gradient in a clipped importance ratio so you can do 10+ epochs on the same data without the policy exploding. Schulman et al. (2017). Still the default policy-gradient algorithm in 2026.
**Prerequisites.** None recorded.

---

# Proximal Policy Optimization (PPO)

A2C throws away each rollout after one update. PPO wraps the policy gradient in
a clipped importance ratio so you can do 10+ epochs on the same data without the
policy exploding. Schulman et al. (2017). Still the default policy-gradient algorithm
in 2026.

Type: Build Languages: Python Prerequisites: Phase 9 ┬╖ 06 (REINFORCE), Phase 9 ┬╖ 07

(Actor-Critic) Time: ~75 minutes

## The Problem

```py
A2C (Lesson 07) is on-policy: the gradient E_{╧Ç_╬╕}[A ┬╖ Γêçlog ╧Ç_╬╕] requires data sampled
from the current ╧Ç_╬╕. Take one update, and ╧Ç_╬╕ changes; the data you used is now off-policy.
Re-use it and your gradient is biased.
Rollouts are expensive. On Atari, one rollout across 8 envs ├ù 128 steps = 1024 transitions
and a dozen seconds of environment time. Throwing that away after one gradient step is
wasteful.
Trust Region Policy Optimization (TRPO, Schulman 2015) was the first fix: constrain each
update so the KL divergence between old and new policy stays below ╬┤. Theoretically clean,
but requires a conjugate-gradient solve per update. Nobody runs TRPO in 2026.
PPO (Schulman et al. 2017) replaces the hard trust-region constraint with a simple clipped
objective. One extra line of code. Ten epochs per rollout. No conjugate gradients. Good-
enough theoretical guarantees. Nine years later it is still the default policy-gradient algorithm
for everything from MuJoCo to RLHF.
```

## The Concept

The importance ratio.

```py
r_t(╬╕) = ╧Ç_╬╕(a_t | s_t) / ╧Ç_{╬╕_old}(a_t | s_t)
```

This is the likelihood ratio of the new policy vs the policy that collected the data. r_t = 1
means no change. r_t = 2 means the new policy is twice as likely to take a_t as the old.
The clipped surrogate.

```py
L^{CLIP}(╬╕) = E_t [ min( r_t(╬╕) A_t, clip(r_t(╬╕), 1-╬╡, 1+╬╡) A_t ) ]
```

Two terms:

- If the advantage A_t > 0 and the ratio tries to grow past 1 + ╬╡, the clip flattens the

gradient - don't push a good action further than +╬╡ above old probability.

- If the advantage A_t < 0 and the ratio tries to grow past 1 - ╬╡ (meaning we would make

a bad action more likely compared to its clipped reduction), the clip caps the gradient -
don't push a bad action below -╬╡.

PPO clipped surrogate: flat roof, flat floor

```py
L^{CLIP}(theta) = E[ min( r A, clip(r, 1-eps, 1+eps) * A ) ]
```

advantage A > 0 (good action)

advantage A < 0 (bad action)

Figure 22: PPO clipped surrogate objective: ratio clipping at 1 ┬▒ ╬╡
The min handles the other direction: if the ratio has moved in the beneficial direction, you
still get the gradient (no clipping on the side that would hurt you).
Typical ╬╡ = 0.2. Plot the objective as a function of r_t: a piecewise-linear function with a flat
roof on the "good side" and a flat floor on the "bad side."
The full PPO loss.

```py
L(╬╕, ╧å) = L^{CLIP}(╬╕) - c_v ┬╖ (V_╧å(s_t) - V_t^{target})┬▓ + c_e ┬╖ H(╧Ç_╬╕(┬╖|s_t))
```

```py
Same actor-critic structure as A2C. Three coefficients, usually c_v = 0.5, c_e = 0.01, ╬╡ =
0.2.
The training loop.
1. Collect N ├ù T transitions across N parallel envs for T steps each.
2. Compute advantages (GAE), freeze them as constants.
3. Freeze ╧Ç_{╬╕_old} as a snapshot of current ╧Ç_╬╕.
4. For K epochs, for each minibatch of (s, a, A, V_target, log ╧Ç_old(a|s)):
```

- Compute r_t(╬╕) = exp(log ╧Ç_╬╕(a|s) - log ╧Ç_old(a|s)).
Apply L^{CLIP} + value loss + entropy.
Gradient step.

5. Discard the rollout. Return to step 1.

K = 10 and minibatches of 64 is a standard hyperparameter set. PPO is robust: the exact

numbers rarely matter within ┬▒50%.
KL-penalty variant.
The original paper proposed an alternative using an adaptive KL
penalty: L

=

```py
L^{PG}
-
╬▓
┬╖
KL(╧Ç_╬╕
||
╧Ç_old) with ╬▓ adjusted based on observed KL.
The clipping version became dominant; the KL variant survives in RLHF (where KL to the
reference policy is a separate constraint you always want anyway).
```

## Build It

### Step 1: capture log ╧Ç_old(a | s) at rollout time

for step in range(T):
probs = softmax(logits(theta, state_features(s)))
a = sample(probs, rng)
s_next, r, done = env.step(s, a)

buffer.append({
"s": s, "a": a, "r": r, "done": done,

"v_old": value(w, state_features(s)),
"log_pi_old": log(probs[a] + 1e-12),

})

s = s_next

The snapshot is taken once, at rollout time. It does not change during the update epochs.

### Step 2: compute GAE advantages (Lesson 07)

Same as A2C. Normalize across the batch.

### Step 3: clipped surrogate update

for _ in range(K_EPOCHS):
for mb in minibatches(buffer, size=64):

for rec in mb:

x = state_features(rec["s"])
probs = softmax(logits(theta, x))
logp = log(probs[rec["a"]] + 1e-12)
ratio = exp(logp - rec["log_pi_old"])
adv = rec["advantage"]
surrogate = min(

ratio * adv,

clamp(ratio, 1 - EPS, 1 + EPS) * adv,

)

# backprop -surrogate, add value loss, subtract entropy
grad_logpi = onehot(rec["a"]) - probs
if (adv > 0 and ratio >= 1 + EPS) or (adv < 0 and ratio <= 1 - EPS):
pg_grad = 0.0
# clipped
else:
pg_grad = ratio * adv
for i in range(N_ACTIONS):
for j in range(N_FEAT):
theta[i][j] += LR * pg_grad * grad_logpi[i] * x[j]

The "clipped ΓåÆzero gradient" pattern is the heart of PPO. If the new policy has already drifted
too far in the beneficial direction, the update stops.

### Step 4: value and entropy

Add standard MSE to the critic target and an entropy bonus on the actor, same as A2C.

### Step 5: diagnostics

Three things to watch every update:

- Mean KL E[log ╧Ç_old - log ╧Ç_╬╕]. Should stay in [0, 0.02]. If it blows past 0.1, reduce

K_EPOCHS or LR.

- Clip fraction - the fraction of samples whose ratio lies outside [1-╬╡, 1+╬╡]. Should

be ~0.1-0.3.
If ~0, the clip never triggers ΓåÆraise LR or K_EPOCHS. If ~0.5+, you are
over-fitting the rollout ΓåÆlower them.

- Explained variance 1

-
Var(V_target
-
V_pred)
/

Var(V_target).

Critic quality
metric. Should climb toward 1 as the critic learns.

## Pitfalls

- Clip coefficient mistuned.

╬╡

=

0.2 is the de-facto standard.
Going to 0.1 makes
updates too timid; 0.3+ invites instability.

- Too many epochs. K > 20 routinely destabilizes because the policy drifts far from ╧Ç_old.

Cap epochs, especially for large networks.

- No reward normalization. Large reward scales eat into the clip range. Normalize

rewards (running std) before computing advantages.

- Forgetting advantage normalization. Per-batch zero-mean/unit-std normalization is

standard. Skipping it wrecks PPO on most benchmarks.

- Learning rate not decayed. PPO benefits from linear LR decay to zero. Constant LR

is often worse.

- Importance ratio math errors. Always exp(log_new - log_old) for numerical stability,

not new / old.

- Wrong gradient sign. Maximize the surrogate = minimize -L^{CLIP}. A flipped sign is

the most common PPO bug.

## Use It

```py
PPO is 2026's default RL algorithm across a surprising number of domains:
Use case
PPO variant
MuJoCo / robotics control
PPO with Gaussian policy, GAE(0.95)
Atari / discrete games
PPO with categorical policy, rolling 128-step
rollouts
RLHF for LLMs
PPO with KL penalty to reference model, reward
from RM at end of response
Large-scale game agents
IMPALA + PPO (AlphaStar, OpenAI Five)
Reasoning LLMs
GRPO (Lesson 12) - PPO variant without critic
Preference-only data
DPO - closed-form collapsing of PPO+KL, no
online sampling
The PPO loss shape - clipped surrogate + value + entropy - is the scaffolding for DPO,
GRPO, and nearly every RLHF pipeline.
This chapter ships an artifact.
The course version of this lesson produces a reusable
prompt or agent skill. It lives in the repository, ready to install: https://github.com/rohitg00/ai-
engineering-from-scratch/tree/main/phases/09-reinforcement-learning/08-ppo
```

## Exercises

```py
Starter code and the lesson's working implementation: https://github.com/rohitg00/ai-
engineering-from-scratch/tree/main/phases/09-reinforcement-learning/08-ppo/code
1. Easy. Run PPO on 4├ù4 GridWorld with ╬╡=0.2, K=4. Compare sample efficiency to A2C
(one epoch per rollout) at matched env steps.
2. Medium. Sweep K Γêê{1, 4, 10, 30}. Plot return vs env steps and track mean KL per
update. At what K does KL explode on this task?
3. Hard. Replace the clipped surrogate with an adaptive KL penalty (╬▓ doubled if KL >
2┬╖target, halved if KL < target/2). Compare final return, stability, and clip-free-ness.
```

## Key Terms

Term
What people say
What it actually means
Importance
ratio
"r_t(╬╕)"

╧Ç_╬╕(a\|s) / ╧Ç_old(a\|s); deviation from

the policy that collected the data.
Clipped
surrogate
"PPO's main trick"

min(r┬╖A, clip(r, 1-╬╡, 1+╬╡)┬╖A); flat

gradient past the clip on beneficial side.
Trust
region
"TRPO / PPO intent"
Limit each update's KL to guarantee
monotone improvement.
KL penalty
"Soft trust region"
Alternative PPO: L - ╬▓ ┬╖ KL(╧Ç_╬╕ \|\|
╧Ç_old). Adaptive ╬▓.
Clip
fraction
"How often clipping triggers"
Diagnostic - should be 0.1-0.3; outside
means mistuned.
Multi-
epoch
training
"Data reuse"
K epochs on each rollout; variance cost
traded for sample efficiency.
On-policy-
ish
"Mostly on-policy"
PPO is nominally on-policy but K>1 epochs
uses slightly-off-policy data safely.
PPO-KL
"The other PPO"
KL-penalty variant; used in RLHF where
KL-to-reference is already a constraint.

## Further Reading

- Schulman et al. (2017). Proximal Policy Optimization Algorithms - the paper.
Schulman et al. (2015). Trust Region Policy Optimization - TRPO, PPO's predecessor.
Andrychowicz et al. (2021).

What Matters In On-Policy RL? A Large-Scale Empirical
Study - every PPO hyperparameter ablated.

- Ouyang et al. (2022). Training language models to follow instructions with human feed-

back - InstructGPT; the PPO-in-RLHF recipe.

- OpenAI Spinning Up - PPO - clean modern exposition with PyTorch.
CleanRL PPO implementation - reference single-file PPO used by many papers.
Hugging Face TRL - PPOTrainer - the production recipe for PPO on language models;

read alongside Lesson 09 (RLHF).

- Engstrom et al. (2020). Implementation Matters in Deep Policy Gradients - the "37 code-

level optimizations" paper; which PPO tricks are load-bearing and which are folklore.
Continue online. The living edition of this chapter has more than the page can hold:

- Animated, interactive figures and the web text: https://aiengineeringfromscratch.com/l

esson.html?path=phases/09-reinforcement-learning/08-ppo

- Runnable code for every step: https://github.com/rohitg00/ai-engineering-from-scratc

h/tree/main/phases/09-reinforcement-learning/08-ppo/code
The repository moves faster than any printing. When the book and the repo disagree, trust
the repo.

