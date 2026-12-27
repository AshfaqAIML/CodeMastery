---
lesson_id: AI-FROM-SCRATCH-VOL4-LLMS-CH01-L06
title: "Diffusion Models ΓÇö DDPM from Scratch"
chapter_id: AI-FROM-SCRATCH-VOL4-LLMS-CH01
course_id: AI-FROM-SCRATCH-VOL4-LLMS
status: completed
published: false
difficulty: "beginner"
estimated_minutes: 10
order: 6
tags: "ai-from-scratch-volume-4-large-language-models"
original_slug: "chapter-6-diffusion-models-ddpm-from-scratch"
---

**Summary.** Ho, Jain, Abbeel (2020) gave the field a recipe it could not quit. Destroy the data with noise over a thousand small steps. Train one neural net to predict the noise. Reverse the process at inference. Today every mainstream image, video, 3D, and music modelΓÇª
**Prerequisites.** None recorded.

---

# Diffusion Models ΓÇö DDPM from Scratch

Ho, Jain, Abbeel (2020) gave the field a recipe it could not quit. Destroy the data
with noise over a thousand small steps. Train one neural net to predict the noise.
Reverse the process at inference. Today every mainstream image, video, 3D, and
music model runs on this loop, possibly with flow matching or consistency tricks on
top.

Type: Build Languages: Python Prerequisites: Phase 3 ┬╖ 02 (Backprop), Phase 8 ┬╖ 02 (VAE)
Time: ~75 minutes

## The Problem

```py
You want a sampler for p_data(x). GANs play a minimax game that often diverges. VAEs
produce blurry samples from a Gaussian decoder. What you really want is a training objective
that is (a) a single stable loss (no saddle point, no minimax), (b) a lower bound on log p(x)
(so you have likelihoods), and (c) samples that match SOTA quality.
Sohl-Dickstein et al. (2015) had a theoretical answer: define a Markov chain q(x_t | x_{t-1})
that gradually adds Gaussian noise, and train a reverse chain p_╬╕(x_{t-1} | x_t) to denoise.
Ho, Jain, Abbeel (2020) showed the loss could be simplified to one line - predict the noise -
and cleaned up the math. In 2020 this was a curiosity. In 2021 it produced state-of-the-art
samples. In 2022 it became Stable Diffusion. In 2026 it is the substrate.
```

## The Concept

Forward process q. Add Gaussian noise in T small steps. The closed form - the reason the
math is tractable - is that the cumulative step is also Gaussian:

q(x_t | x_0) = N( sqrt(╬▒╠à_t) ┬╖ x_0,
(1 - ╬▒╠à_t) ┬╖ I )

```py
where ╬▒╠à_t = ΓêÅ_{s=1..t} (1 - ╬▓_s) for a schedule of ╬▓_t. Pick ╬▓_t from 1e-4 to 0.02 linearly
over T=1000 steps and x_T is approximately N(0, I).
Reverse process p_╬╕. Learn a neural net ╬╡_╬╕(x_t, t) that predicts the noise that was added.
Given x_t, denoise by:
```

```py
x_{t-1} = (1 / sqrt(╬▒_t)) ┬╖ ( x_t - (╬▓_t / sqrt(1 - ╬▒╠à_t)) ┬╖ ╬╡_╬╕(x_t, t) )
```

```py
+
╧â_t ┬╖ z
where ╧â_t is either sqrt(╬▓_t) or a learned variance.
The expression is ugly but it is just
algebra - solving for x_{t-1} given the posterior q(x_{t-1} | x_t, x_0) and substituting
x_0 with its noise-predicted estimate.
Training loss.
```

```py
L_simple = E_{x_0, t, ╬╡} [ || ╬╡ - ╬╡_╬╕( sqrt(╬▒╠à_t) ┬╖ x_0 + sqrt(1 - ╬▒╠à_t) ┬╖ ╬╡,
```

t ) ||┬▓ ]
Sample x_0 from data, pick a random t, sample ╬╡
~
N(0,
I), compute the noisy x_t in
one shot via the closed form, and regress on the noise. One loss, no minimax, no KL, no
reparameterization tricks.

DDPM: one net predicts noise, reversal does the rest
forward q: add noise

reverse p_╬╕: denoise

training loss

Figure 6: DDPM: forward noise, reverse denoise
Sampling. Start x_T ~ N(0, I). Iterate the reverse step from t = T to 1. Done.

## Why it works

```py
Three intuitions:
1. Denoising is easy; generating is hard. At t=T, the data is pure noise - the net has to
solve a trivial problem. At t=0, the net only has to clean up a few pixels. At intermediate
t, the problem is hard but the net has many gradients flowing through the same weights
from every noise level.
2. Score matching in disguise. Vincent (2011) proved that predicting the noise is equiv-
alent to estimating Γêç_x log q(x_t | x_0), the score. The reverse SDE uses this score to
walk up the density gradient - a guided random walk toward high-probability regions.
3. The ELBO reduces to simple MSE. The full variational lower bound has a KL term
per timestep. With DDPM's parameterization those KL terms simplify to MSE on noise
prediction with specific coefficients; Ho dropped the coefficients (calling it "simple" loss)
and quality improved.
Interactive figure:
diffusion-denoise.
This one moves.
Watch it animate and drag its
controls in the web edition: https://aiengineeringfromscratch.com/lesson.html?path=phases
/08-generative-ai/06-diffusion-ddpm-from-scratch
```

## Build It

code/main.py implements a 1-D DDPM. Data is a two-mode mixture. The "net" is a tiny MLP
that takes (x_t,
t) and outputs predicted noise. Training is the one-line loss. Sampling

iterates the reverse chain.

### Step 1: the forward schedule (closed form)

betas = [1e-4 + (0.02 - 1e-4) * t / (T - 1) for t in range(T)]
alphas = [1 - b for b in betas]
alpha_bars = []
cum = 1.0

for a in alphas:

cum *= a
alpha_bars.append(cum)

### Step 2: sample x_t in one shot

```py
def forward_sample(x0, t, alpha_bars, rng):
a_bar = alpha_bars[t]
eps = rng.gauss(0, 1)
x_t = math.sqrt(a_bar) * x0 + math.sqrt(1 - a_bar) * eps
return x_t, eps
```

### Step 3: one training step

```py
def train_step(x0, model, alpha_bars, rng):
t = rng.randrange(T)
x_t, eps = forward_sample(x0, t, alpha_bars, rng)
eps_hat = model_forward(model, x_t, t)
loss = (eps - eps_hat) ** 2
return loss, gradient_step(model, ...)
```

### Step 4: reverse sampling

```py
def sample(model, alpha_bars, T, rng):
x = rng.gauss(0, 1)
for t in range(T - 1, -1, -1):
eps_hat = model_forward(model, x, t)
beta_t = 1 - alphas[t]
x = (x - beta_t / math.sqrt(1 - alpha_bars[t]) * eps_hat) / math.sqrt(alphas[t])
if t > 0:
x += math.sqrt(beta_t) * rng.gauss(0, 1)
return x
```

For a 1-D problem with 40 timesteps and a 24-unit MLP, this learns the two-mode mixture in
~200 epochs.

## Time conditioning

The net needs to know which timestep it is denoising. Two standard options:

- Sinusoidal

embedding.
Like Transformer positional encoding.

embed(t)
=
[sin(t/╧ë_0),
cos(t/╧ë_0),
sin(t/╧ë_1),

...].
Pass through an MLP, broadcast
into the net.

- Film / group-norm conditioning. Project embedding to per-channel scale/bias (FiLM)

at each block.

Our toy code uses sinusoidal ΓåÆconcat. Production U-Nets use FiLM.

## Pitfalls

- Schedule matters a lot. Linear ╬▓ is the DDPM default but cosine schedule (Nichol

& Dhariwal, 2021) gives better FID for the same compute. Switch schedules if quality
plateaus.

- Timestep embedding is fragile. Passing raw t as a float works for toy 1-D but fails for

images; always use a proper embedding.

- V-prediction vs ╬╡-prediction. For narrow regimes (very small or very large t), ╬╡ has

poor signal-to-noise. V-prediction (v = ╬▒┬╖╬╡ - ╧â┬╖x) is more stable; SDXL, SD3, and Flux
use it.

- Classifier-free guidance. At inference, compute both conditional and unconditional ╬╡,

then ╬╡_cfg = (1 + w) ┬╖ ╬╡_cond - w ┬╖ ╬╡_uncond with w Γëê3-7. Covered in Lesson 08.

- 1000 steps is a lot. Production uses DDIM (20-50 steps), DPM-Solver (10-20 steps), or

distillation (1-4 steps). See Lesson 12.

## Use It

```py
Role
Typical stack in 2026
Image pixel-space
diffusion (small,
toy)
DDPM + U-Net
Image latent
diffusion
VAE encoder + U-Net or DiT (Lesson 07)
Video latent
diffusion
Spatiotemporal DiT (Sora, Veo, WAN)
Audio latent
diffusion
Encodec + diffusion transformer
Science
(molecules,
proteins, physics)
Equivariant diffusion (EDM, RFdiffusion, AlphaFold3)
Diffusion is the universal generative backbone. Flow matching (Lesson 13) is the 2024-2026
competitor that usually wins on inference speed for the same quality.
This chapter ships an artifact.
The course version of this lesson produces a reusable
prompt or agent skill. It lives in the repository, ready to install: https://github.com/rohitg00/ai-
engineering-from-scratch/tree/main/phases/08-generative-ai/06-diffusion-ddpm-from-
scratch
```

## Exercises

```py
Starter code and the lesson's working implementation: https://github.com/rohitg00/ai-engine
ering-from-scratch/tree/main/phases/08-generative-ai/06-diffusion-ddpm-from-scratch/code
1. Easy. Change T from 40 to 10 in code/main.py. How does sample quality (visual his-
togram of outputs) degrade? At what T does the two-mode structure collapse?
2. Medium. Switch from ╬╡-prediction to v-prediction. Re-derive the reverse step. Compare
final sample quality.
```

```py
3. Hard. Add classifier-free guidance. Condition on a class label c Γêê{0, 1}, drop it 10%
of the time during training, and at sampling time use ╬╡ = (1+w)┬╖╬╡_cond - w┬╖╬╡_uncond.
Measure the conditional-mode-hit rate at w = 0, 1, 3, 7.
```

## Key Terms

```py
Term
What people say
What it actually means
Forward
process
"Adding noise"
Fixed Markov chain q(x_t \| x_{t-1})
that destroys the data.
Reverse
process
"Denoising"
Learned chain p_╬╕(x_{t-1} \| x_t) that
reconstructs the data.
╬▓ schedule
"The noise ladder"
Per-step variance; linear, cosine, or
sigmoid.
╬▒╠à
"Alpha bar"
Cumulative product ΓêÅ(1 - ╬▓); gives
closed-form x_t from x_0.
Simple loss
"MSE on noise"
```

\|\|╬╡ - ╬╡_╬╕(x_t, t)\|\|┬▓; all variational

derivations collapse to this.
╬╡-
prediction
"Predict noise"
Output is the noise added; standard DDPM.
V-
prediction
"Predict velocity"
Output is ╬▒┬╖╬╡ - ╧â┬╖x; better conditioning
across t.
DDPM
"The paper"
Ho et al. 2020; linear ╬▓, 1000 steps, U-Net.
DDIM
"Deterministic sampler"
Non-Markov sampler, 20-50 steps, same
training objective.
Classifier-
free
guidance
"CFG"
Mix conditional and unconditional noise
predictions to amplify conditioning.

## Production note: diffusion inference is a step-count prob-
lem

The DDPM paper runs T=1000 reverse steps. Nobody ships that in production. Every real
inference stack picks one of three strategies - and each maps cleanly to production framing
of "where is the latency coming from":
1. Faster sampler, same model. DDIM (20-50 steps), DPM-Solver++ (10-20), UniPC (8-
16). Drop-in replacement of the reverse loop; the trained ╬╡_╬╕ weights are untouched.
Cuts latency 20-50├ù.
2. Distillation. Train a student to match the teacher in fewer steps: Progressive Distilla-
tion (2 ΓåÆ1), Consistency Models (arbitrary ΓåÆ1-4), LCM, SDXL-Turbo, SD3-Turbo. Cuts
latency another 5-10├ù, requires retraining.
3. Caching and compilation. torch.compile(unet, mode="reduce-overhead"), TensorRT-
LLM's diffusion backends, xformers/SDPA attention, bf16 weights. Cuts per-step latency
~2├ù. Stacks with (1) and (2).
For a production diffusion server the budget conversation is the same as production litera-
ture describes for LLMs: latency is num_steps
├ù
step_cost
+
VAE_decode, throughput is

batch_size ├ù (num_steps ├ù step_cost)^-1. TTFT is small (one step); TPOT-equivalent is the

full response time because image generation is "all-at-once" from the user's perspective.

## Further Reading

- Sohl-Dickstein et al. (2015). Deep Unsupervised Learning using Nonequilibrium Ther-

modynamics - the diffusion paper, ahead of its time.

- Ho, Jain, Abbeel (2020). Denoising Diffusion Probabilistic Models - DDPM.
Song, Meng, Ermon (2021). Denoising Diffusion Implicit Models - DDIM, fewer steps.
Nichol & Dhariwal (2021). Improved DDPM - cosine schedule, learned variance.
Dhariwal & Nichol (2021). Diffusion Models Beat GANs on Image Synthesis - classifier

guidance.

- Ho & Salimans (2022). Classifier-Free Diffusion Guidance - CFG.
Karras et al. (2022). Elucidating the Design Space of Diffusion-Based Generative Models

(EDM) - unified notation, cleanest recipe.
Continue online. The living edition of this chapter has more than the page can hold:

- Animated, interactive figures and the web text: https://aiengineeringfromscratch.com/l

esson.html?path=phases/08-generative-ai/06-diffusion-ddpm-from-scratch

- Runnable code for every step: https://github.com/rohitg00/ai-engineering-from-scratc

h/tree/main/phases/08-generative-ai/06-diffusion-ddpm-from-scratch/code
The repository moves faster than any printing. When the book and the repo disagree, trust
the repo.

