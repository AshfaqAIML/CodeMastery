---
lesson_id: AI-FROM-SCRATCH-VOL4-LLMS-CH02-L09
title: "Policy Gradient ΓÇö REINFORCE from Scratch"
chapter_id: AI-FROM-SCRATCH-VOL4-LLMS-CH02
course_id: AI-FROM-SCRATCH-VOL4-LLMS
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 9
tags: "ai-from-scratch-volume-4-large-language-models"
original_slug: "chapter-21-policy-gradient-reinforce-from-scratch"
---

**Summary.** Stop estimating value. Parameterize the policy directly, compute the gradient of expected return, step uphill. Williams (1992) wrote it in one theorem. It is why PPO, GRPO, and every LLM RL loop exist.
**Prerequisites.** None recorded.

---

# Policy Gradient ΓÇö REINFORCE from Scratch

Stop estimating value. Parameterize the policy directly, compute the gradient of
expected return, step uphill. Williams (1992) wrote it in one theorem. It is why
PPO, GRPO, and every LLM RL loop exist.

Type: Build Languages: Python Prerequisites: Phase 3 ┬╖ 03 (Backpropagation), Phase 9 ┬╖

03 (Monte Carlo), Phase 9 ┬╖ 04 (TD Learning) Time: ~75 minutes

## The Problem

Q-learning and DQN parameterize the value function. You pick actions by argmax Q. That is
fine for discrete actions and discrete states. It breaks when actions are continuous (which

argmax over a 10-dimensional torque?) or when you want a stochastic policy (argmax is deter-

ministic by construction).
Policy gradients parameterize the policy instead. ╧Ç_╬╕(a | s) is a neural net that outputs a
distribution over actions. Sample from it to act. Compute the gradient of expected return
with respect to ╬╕. Step uphill. No argmax. No Bellman recursion. Just gradient ascent on

```py
J(╬╕) = E_{╧Ç_╬╕}[G].
```

The REINFORCE theorem (Williams 1992) tells you this gradient is computable: ΓêçJ(╬╕) = E_╧Ç[

G ┬╖ Γêç_╬╕ log ╧Ç_╬╕(a | s) ]. Run an episode. Compute the return. Multiply by Γêçlog ╧Ç_╬╕(a |

s) at every step. Average. Gradient-ascent. Done.
Every LLM-RL algorithm in 2026 - PPO, DPO, GRPO - is a refinement of REINFORCE. Un-
derstanding it in your fingers is the prerequisite for the rest of this phase, and for Phase 10 ┬╖
07 (RLHF implementation) and Phase 10 ┬╖ 08 (DPO).

## The Concept

The policy gradient theorem. For any policy ╧Ç_╬╕ parameterized by ╬╕:

```py
ΓêçJ(╬╕) = E_{╧ä ~ ╧Ç_╬╕}[ ╬ú_{t=0}^{T} G_t ┬╖ Γêç_╬╕ log ╧Ç_╬╕(a_t | s_t) ]
```

```py
where G_t = ╬ú_{k=t}^{T} ╬│^{k-t} r_{k+1} is the discounted return from step t. The expec-
tation is over full trajectories ╧ä sampled from ╧Ç_╬╕.
The proof is short. Differentiate J(╬╕) = ╬ú_╧ä P(╧ä; ╬╕) G(╧ä) under the expectation. Use ΓêçP(╧ä;
```

╬╕) = P(╧ä; ╬╕) Γêçlog P(╧ä; ╬╕) (the log-derivative trick). Factor log P(╧ä; ╬╕) = ╬ú log ╧Ç_╬╕(a_t

| s_t) + environment terms that do not depend on ╬╕. The environment terms vanish. Two
lines of algebra give you the theorem.
Variance reduction tricks.
Vanilla REINFORCE has murderous variance - returns are
noisy, Γêçlog ╧Ç is noisy, their product is very noisy. Two standard fixes:

REINFORCE - gradient ascent on expected return
policy gradient theorem

one rollout, one update

sample action

credit assignment

apply gradient

```py
Figure 20: Policy gradient: softmax policy, log-╧Ç gradient, return-weighted update
1. Baseline subtraction. Replace G_t with G_t - b(s_t) for any baseline b(s_t) that does
not depend on a_t. Unbiased because E[b(s_t) ┬╖ Γêçlog ╧Ç(a_t | s_t)] = 0. Typical
choice: b(s_t) = V╠é(s_t) learned by a critic ΓåÆactor-critic (Lesson 07).
2. Reward-to-go. Replace ╬ú_t G_t ┬╖ Γêçlog ╧Ç_╬╕(a_t | s_t) with ╬ú_t G_t^{from t} ┬╖
```

Γêçlog ╧Ç_╬╕(a_t | s_t). Only future returns matter for a given action - past rewards

contribute zero-mean noise.
Combined, you get:
ΓêçJ
Γëê

```py
(1/N)
╬ú_{i=1}^{N}
╬ú_{t=0}^{T_i}
```

[

```py
G_t^{(i)}
```

-

```py
V╠é(s_t^{(i)})
```

]
┬╖
Γêç_╬╕
log

```py
╧Ç_╬╕(a_t^{(i)} | s_t^{(i)})
```

which is REINFORCE with a baseline - the direct ancestor of A2C (Lesson 07) and PPO
(Lesson 08).
Softmax policy parameterization. For discrete actions, the standard choice:

```py
╧Ç_╬╕(a | s) = exp(f_╬╕(s, a)) / ╬ú_{a'} exp(f_╬╕(s, a'))
```

where f_╬╕ is any neural net that outputs a score per action. The gradient has a clean form:

```py
Γêç_╬╕ log ╧Ç_╬╕(a | s) = Γêç_╬╕ f_╬╕(s, a) - ╬ú_{a'} ╧Ç_╬╕(a' | s) Γêç_╬╕ f_╬╕(s, a')
```

```py
i.e., score of the taken action minus its expected value under the policy.
Gaussian policy for continuous actions. ╧Ç_╬╕(a | s) = N(╬╝_╬╕(s), ╧â_╬╕(s)). Γêçlog N(a;
╬╝, ╧â) has a closed form. That is all Phase 9 ┬╖ 07's SAC needs.
Interactive figure: policy-gradient-landscape.
This one moves.
Watch it animate and
drag its controls in the web edition: https://aiengineeringfromscratch.com/lesson.html?pat
h=phases/09-reinforcement-learning/06-policy-gradients-reinforce
```

## Build It

### Step 1: softmax policy network

```py
def policy_logits(theta, state_features):
return [dot(theta[a], state_features) for a in range(N_ACTIONS)]
def softmax(logits):
m = max(logits)
exps = [exp(l - m) for l in logits]
Z = sum(exps)
return [e / Z for e in exps]
```

Use a linear policy (one weight vector per action) for a tabular env. For Atari, swap in a CNN
and keep the softmax head.

### Step 2: sampling and log-probability

```py
def sample_action(probs, rng):
x = rng.random()
cum = 0
for a, p in enumerate(probs):
cum += p
if x <= cum:
return a
return len(probs) - 1
def log_prob(probs, a):
return log(probs[a] + 1e-12)
```

### Step 3: rollout with log-probs captured

```py
def rollout(theta, env, rng, gamma):
trajectory = []
s = env.reset()
```

while not done:

logits = policy_logits(theta, s)
probs = softmax(logits)
a = sample_action(probs, rng)
s_next, r, done = env.step(s, a)
trajectory.append((s, a, r, probs))
s = s_next
return trajectory

### Step 4: REINFORCE update

```py
def reinforce_step(theta, trajectory, gamma, lr, baseline=0.0):
returns = compute_returns(trajectory, gamma)
for (s, a, _, probs), G in zip(trajectory, returns):
advantage = G - baseline
grad_log_pi_a = [-p for p in probs]
grad_log_pi_a[a] += 1.0
for i in range(N_ACTIONS):
```

for j in range(len(s)):
theta[i][j] += lr * advantage * grad_log_pi_a[i] * s[j]

The gradient Γêçlog ╧Ç(a|s) = e_a - ╧Ç(┬╖|s) (onehot of a minus probabilities) is the heart of
softmax policy gradients. Burn it into muscle memory.

### Step 5: baselines

A running mean of G over recent episodes is enough variance reduction to get a 4├ù4 GridWorld
running; it takes ~500 episodes to converge. Upgrade the baseline to a learned V╠é(s) and you
get actor-critic.

## Pitfalls

- Exploding gradients. Returns can be huge. Always normalize G to ~N(0, 1) across the

batch before multiplying by Γêçlog ╧Ç.

- Entropy collapse. The policy converges to a near-deterministic action too early, stops

exploring, gets stuck. Fix: add entropy bonus ╬▓ ┬╖ H(╧Ç(┬╖|s)) to the objective.

- High variance.

Vanilla REINFORCE needs thousands of episodes.
A critic baseline
(Lesson 07) or TRPO/PPO's trust region (Lesson 08) is the standard fix.

- Sample inefficiency. On-policy means you throw away every transition after one up-

date.
Off-policy corrections via importance sampling bring back data, at the cost of
variance (PPO's ratio is a clipped IS weight).

- Non-stationary gradients. The same gradient from 100 episodes ago uses old ╧Ç. On-

policy methods update every few rollouts for this reason.

- Credit assignment. Without reward-to-go, past rewards contribute noise. Always use

reward-to-go.

## Use It

```py
In 2026, REINFORCE is rarely run directly but its gradient formula is everywhere:
Use case
Derived method
Continuous control
PPO / SAC with Gaussian policy
LLM RLHF
PPO with KL penalty, running on token-level policy
LLM reasoning (DeepSeek)
GRPO - REINFORCE with group-relative baseline,
no critic
Multi-agent
Centralized-critic REINFORCE (MADDPG, COMA)
Discrete action robotics
A2C, A3C, PPO
Preference-only settings
DPO - REINFORCE rewritten as a
preference-likelihood loss, no sampling
When you read loss = -advantage * log_prob in a 2026 training script, that is REINFORCE
with a baseline. Entire papers (DPO, GRPO, RLOO) are variance-reduction tricks on top of
this one line.
This chapter ships an artifact.
The course version of this lesson produces a reusable
prompt or agent skill. It lives in the repository, ready to install: https://github.com/rohitg00/ai-
engineering-from-scratch/tree/main/phases/09-reinforcement-learning/06-policy-gradients-
reinforce
```

## Exercises

```py
Starter code and the lesson's working implementation: https://github.com/rohitg00/ai-
engineering-from-scratch/tree/main/phases/09-reinforcement-learning/06-policy-gradients-
reinforce/code
1. Easy. Implement REINFORCE on 4├ù4 GridWorld with a linear softmax policy. Train for
1,000 episodes without a baseline. Plot the learning curve; measure variance (std of
returns).
2. Medium. Add a running-mean baseline. Train again. Compare sample efficiency and
variance to the vanilla run. By how much does the baseline reduce steps to convergence?
3. Hard. Add an entropy bonus ╬▓ ┬╖ H(╧Ç). Sweep ╬▓ Γêê{0, 0.01, 0.1, 1.0}. Plot final
return and policy entropy. Where is the sweet spot on this task?
```

## Key Terms

Term
What people say
What it actually means
Policy
gradient
"Train the policy directly"

ΓêçJ(╬╕) = E[G ┬╖ Γêçlog ╧Ç_╬╕(a\|s)]; derived

from the log-derivative trick.
REINFORCE "The original PG algorithm"
Williams (1992); Monte Carlo returns
multiplied by log-policy gradient.
Log-
derivative
trick
"Score function estimator"

ΓêçP(╧ä;╬╕) = P(╧ä;╬╕) ┬╖ Γêçlog P(╧ä;╬╕); makes

```py
gradients of expectations tractable.
Baseline
"Variance reduction"
Any b(s) subtracted from G; unbiased
because E[b ┬╖ Γêçlog ╧Ç] = 0.
Reward-to-
go
"Only future returns count"
G_t^{from t} instead of the full G_0;
correct and lower-variance.
Entropy
bonus
"Encourage exploration"
```

+╬▓ ┬╖ H(╧Ç(┬╖\|s)) term keeps the policy

from collapsing.
On-policy
"Train on what you just saw"
Gradient expectation is w.r.t. the current
policy - cannot reuse old data directly.
Advantage
"How much better than
average"

A(s, a) = G(s, a) - V(s); the signed

quantity REINFORCE-with-baseline
multiplies.

## Further Reading

- Williams (1992). Simple Statistical Gradient-Following Algorithms for Connectionist Re-

inforcement Learning - the original REINFORCE paper.

- Sutton et al. (2000). Policy Gradient Methods for Reinforcement Learning with Function

Approximation - the modern policy-gradient theorem with function approximation.

- Sutton & Barto (2018). Ch. 13 - Policy Gradient Methods - textbook presentation.
OpenAI Spinning Up - VPG / REINFORCE - clear pedagogical exposition with PyTorch

code.

- Peters & Schaal (2008). Reinforcement Learning of Motor Skills with Policy Gradients

- variance-reduction and the natural-gradient view that connects REINFORCE to the
trust-region family (TRPO, PPO).
Continue online. The living edition of this chapter has more than the page can hold:

- Animated, interactive figures and the web text: https://aiengineeringfromscratch.com/l

esson.html?path=phases/09-reinforcement-learning/06-policy-gradients-reinforce

- Runnable code for every step: https://github.com/rohitg00/ai-engineering-from-scratc

h/tree/main/phases/09-reinforcement-learning/06-policy-gradients-reinforce/code
The repository moves faster than any printing. When the book and the repo disagree, trust
the repo.

