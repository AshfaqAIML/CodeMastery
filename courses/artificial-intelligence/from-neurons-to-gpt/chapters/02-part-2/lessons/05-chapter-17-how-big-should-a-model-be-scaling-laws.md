---
lesson_id: FROM-NEURONS-TO-GPT-CH02-L05
title: "How Big Should a Model Be? — Scaling Laws"
chapter_id: FROM-NEURONS-TO-GPT-CH02
course_id: FROM-NEURONS-TO-GPT
status: published
published: true
difficulty: "beginner"
estimated_minutes: 44
order: 5
tags: "from-neurons-to-gpt"
original_slug: "chapter-17-how-big-should-a-model-be-scaling-laws"
---

**Summary.** In 2020, training a frontier language model cost millions of dollars.
**Prerequisites.** None recorded.

---

# How Big Should a Model Be? — Scaling Laws

## SECTION 1: CHAPTER OPENING HOOK

In 2020, training a frontier language model cost millions of dollars.

GPT-3, with its 175 billion parameters, consumed an estimated 3,640 petaflop-days of compute. At cloud pricing, that's roughly $4.6 million. And that was just the training. The electricity, the hardware, the engineering time—it all added up.

If you're the researcher in charge of the next model, you face a billion-dollar question: How big should the model be?

Make it too small, and you waste your data. The model can't absorb all the information you've fed it. Make it too big, and you waste your money. You're paying for parameters that don't improve performance because you didn't give them enough data to learn from.

Before 2020, this question was answered by intuition and trial-and-error. Researchers would train a model, see if it was good, and if not, make it bigger. There was no theory. No prediction. No way to know in advance whether a 10-billion-parameter model trained on 100 billion tokens would be better than a 100-billion-parameter model trained on 10 billion tokens.

Then, three papers changed everything.

The first, by Jared Kaplan and his team at OpenAI, discovered that model performance follows power laws: smooth, predictable mathematical curves that relate model size, data size, and compute to performance. If you know the curve, you can predict the performance of a model before you train it.

The second, by Jordan Hoffmann and his team at DeepMind, dropped a bombshell: GPT-3 is undertrained. Most large models have too many parameters and not enough data. The optimal ratio is about 20 tokens per parameter. GPT-3, with 175B parameters and 300B tokens, has only 1.7 tokens per parameter. It's like a student who bought 100 textbooks but only read 2 of them.

The third, by Jason Wei and his team at Google Brain, revealed a surprise: some abilities don't improve smoothly with scale. They appear suddenly, like a phase transition. Arithmetic reasoning, code generation, and multi-step logic are near zero for small models and jump to high accuracy above ~100B parameters. These are emergent abilities.

Together, these three papers gave us the physics of scaling. They told us how big to make the model, how much data to feed it, and what surprises to expect along the way.

Let's learn the recipe.

## SECTION 2: THE PROBLEM

### Training a large language model is an optimization problem with three variables:

- N (Parameters): The number of trainable weights in the model. More parameters = more capacity to learn.

- D (Data): The number of tokens in the training dataset. More data = more information to learn from.

- C (Compute): The total number of floating-point operations (FLOPs) used for training. More compute = more training steps.

These three variables are related. The approximate compute cost of training a Transformer is:

### C ≈ 6 × N × D

(The factor of 6 comes from the forward pass, the backward pass, and the optimizer state.)

Given a fixed compute budget C, you have to choose N and D. Make N too big, and D is too small (the model memorizes the data). Make D too big, and N is too small (the model can't absorb all the data). There's a sweet spot.

Before 2020, nobody knew where the sweet spot was. Researchers relied on heuristics:

- "Make the model as big as you can afford."

- "Train on as much data as you can find."

- "If the loss is still going down, keep training."

These heuristics worked, but they were wasteful. GPT-3 was trained on 300B tokens. But was that the right amount? Could a smaller model trained on more data have achieved the same performance? Nobody knew.

The field needed a mathematical framework. A set of equations that relate N, D, C, and performance (loss L). A recipe.

Three papers provided it.

## SECTION: PAPER 1: SCALING LAWS FOR NEURAL LANGUAGE MODELS

### 📄 THE BASICS

### Full Title: Scaling Laws for Neural Language Models

Authors: Jared Kaplan, Sam McCandlish, Tom Henighan, Tom B. Brown, Benjamin Chess, Rewon Child, Scott Gray, Alec Radford, Jeffrey Wu, Dario Amodei

### Year: 2020

### Venue: arXiv preprint

One-Sentence Summary: This paper discovered that language model performance (loss) follows smooth power-law relationships with model size (N), dataset size (D), and compute budget (C), enabling prediction of model performance before training.

### 📖 THE STORY

Jared Kaplan was a theoretical physicist turned AI researcher at OpenAI. He brought a physicist's intuition to the problem: if you plot the right variables on the right axes, the data should fall on a clean curve.

The team trained hundreds of language models of varying sizes—from 768 parameters to 1.5 billion—on datasets of varying sizes. They measured the cross-entropy loss (how well the model predicts the next token) for each model.

Then they plotted the results. And they saw something beautiful.

On a log-log plot, the data fell on straight lines. This means the relationships are power laws:

- L ∝ N^(-α_N): Loss decreases as a power of model size.

- L ∝ D^(-α_D): Loss decreases as a power of dataset size.

- L ∝ C^(-α_C): Loss decreases as a power of compute budget.

### The exponents were small but consistent:

- α_N ≈ 0.076 (loss decreases slowly with model size)

- α_D ≈ 0.095 (loss decreases slightly faster with data size)

- α_C ≈ 0.050 (loss decreases slowly with compute)

The key insight: performance improves smoothly and predictably with scale. There are no sudden jumps. No phase transitions. No magic thresholds. Just smooth, continuous improvement. If you double the model size, the loss decreases by a fixed percentage. If you 10x the data, the loss decreases by a fixed percentage.

This was the scaling hypothesis: the performance of a language model is a smooth, predictable function of N, D, and C. If you know the function, you can predict the performance of a model before you train it. You can extrapolate from small models to large ones. You can plan your training run in advance.

The paper was a revelation. It turned model training from an art into a science.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

### The scaling laws are empirical power-law fits:

### L(N) = (N_c / N)^α_N

### Where:

- L(N) is the cross-entropy loss for a model with N parameters.

- N_c is a constant (the "critical" model size where loss = 1).

- α_N ≈ 0.076.

### Similarly:

- L(D) = (D_c / D)^α_D, with α_D ≈ 0.095.

- L(C) = (C_c / C)^α_C, with α_C ≈ 0.050.

These are power laws: y = a × x^(-b). On a log-log plot, they appear as straight lines with slope -b.

### Key findings:

- Model size matters more than data size (for fixed compute). If you have a fixed compute budget, it's better to make the model bigger and train on less data than to make the model smaller and train on more data. (This was later corrected by Chinchilla.)

- Width, depth, and attention heads scale similarly. The power law holds regardless of whether you increase width (hidden dimension), depth (number of layers), or attention heads. Total parameters is what matters.

- The power laws hold across 7 orders of magnitude. From 768 parameters to 1.5 billion, the curves are smooth and predictable.

Analogy 1: The Recipe.

- N (parameters) is the amount of flour.

- D (data) is the amount of water.

- C (compute) is the baking time.

- L (loss) is how good the bread tastes.

The scaling laws are the recipe. They tell you: if you double the flour, the bread gets 5% better. If you double the water, the bread gets 7% better. If you double the baking time, the bread gets 3% better. You can predict the taste of the bread before you bake it.

Analogy 2: The Car Engine.

- N is the horsepower of the engine.

- D is the amount of fuel in the tank.

- C is the driving time.

- L is how fast you reach your destination.

More horsepower makes you faster, but with diminishing returns. Going from 100 to 200 horsepower is a big improvement. Going from 1,000 to 1,100 horsepower is barely noticeable. The scaling laws tell you exactly how much faster you'll go for each additional horsepower.

📝 TL;DR: Scaling laws are power-law relationships between model performance (loss) and model size (N), dataset size (D), and compute budget (C). Loss decreases smoothly and predictably as N, D, and C increase. The exponents are small (0.05-0.10), meaning you need 10x more resources to get a fixed percentage improvement. The scaling laws allow you to predict model performance before training.

### 🔢 NUMERICAL WALKTHROUGH

Let's use the scaling laws to predict model performance.

### The Setup:

- Scaling law: L(N) = (N_c / N)^0.076

- Let's say N_c = 10^10 (a constant fitted from data).

- We want to predict the loss for models of different sizes.

Step 1: Model with N = 10^8 (100M parameters).

- L = (10^10 / 10^8)^0.076 = (100)^0.076

- log(L) = 0.076 × log(100) = 0.076 × 2 = 0.152

- L = 10^0.152 ≈ 1.42

Step 2: Model with N = 10^9 (1B parameters).

- L = (10^10 / 10^9)^0.076 = (10)^0.076

- log(L) = 0.076 × 1 = 0.076

- L = 10^0.076 ≈ 1.19

Step 3: Model with N = 10^10 (10B parameters).

- L = (10^10 / 10^10)^0.076 = (1)^0.076 = 1.00

Step 4: Model with N = 10^11 (100B parameters).

- L = (10^10 / 10^11)^0.076 = (0.1)^0.076

- log(L) = 0.076 × (-1) = -0.076

- L = 10^(-0.076) ≈ 0.84

### The Result:

Notice the pattern: every 10x increase in model size reduces the loss by a factor of ~0.84 (a 16% improvement). This is the power law. The improvement is smooth, predictable, and consistent.

If you're planning a training run and you know the loss of a 1B model, you can predict the loss of a 100B model without training it. You just extrapolate along the power law.

See? It's just exponents and logarithms. The math is simple. The IDEA that performance follows a smooth, predictable curve is what's brilliant.

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

Scaling laws turned model training from an art into a science. Before scaling laws, researchers trained models by trial-and-error. After scaling laws, they could plan their training runs in advance, predict performance, and allocate resources efficiently. Every major AI lab uses scaling laws to plan their training runs. If you've ever wondered how OpenAI knew GPT-4 would be good before they trained it, the answer is scaling laws.

### 🔗 WHAT IT LED TO

Scaling Laws (2020) → Established the scaling hypothesis → Inspired Chinchilla (2022, corrected the N/D ratio) → Inspired the "bigger is better" era of AI → Guided the training of GPT-3, GPT-4, PaLM, LLaMA, and all frontier models → Became the foundation of AI investment and strategy.

### ⚠️ LIMITATIONS AND CRITICISMS

- The N/D Ratio is Wrong: Kaplan's scaling laws suggested that for fixed compute, you should scale N faster than D. Chinchilla (2022) showed this is wrong: N and D should scale equally.

- Only Measures Loss: The scaling laws predict cross-entropy loss, not downstream task performance. A model can have low loss but still fail on specific tasks.

- No Emergent Abilities: The scaling laws predict smooth improvement. They don't predict the sudden jumps in performance that Wei et al. (2022) observed for some tasks.

- Architecture-Dependent: The exponents may differ for different architectures (CNNs, Transformers, MoE). The paper focused on dense Transformers.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're baking cookies. You discover that if you double the amount of chocolate chips, the cookies get 5% tastier. If you double the baking time, they get 3% tastier. If you double the oven temperature, they get 2% tastier. These are your "cookie scaling laws." Now, if someone asks you to bake the tastiest cookie possible with a limited budget, you can use these laws to figure out exactly how many chocolate chips, how much baking time, and what temperature to use. You don't have to bake 100 batches to find out. You can calculate it. That's what scaling laws do for AI models.

## SECTION: PAPER 2: CHINCHILLA — THE CORRECTION

### 📄 THE BASICS

### Full Title: Training Compute-Optimal Large Language Models

Authors: Jordan Hoffmann, Sebastian Borgeaud, Arthur Mensch, Elena Buchatskaya, Trevor Cai, Eliza Rutherford, Diego de Las Casas, Lisa Anne Hendricks, Johannes Welbl, Aidan Clark, Tom Hennigan, Eric Noland, Katie Millican, George van den Driessche, Bogdan Damoc, Aurelia Guy, Simon Osindero, Karen Simonyan, Erich Elsen, Jack W. Rae, Oriol Vinyals, Laurent Sifre

### Year: 2022

### Venue: Advances in Neural Information Processing Systems (NeurIPS)

One-Sentence Summary: This paper demonstrated that most large language models (including GPT-3) are undertrained: they have too many parameters and not enough data, and that the compute-optimal ratio is approximately 20 tokens per parameter, with model size and dataset size scaling equally with compute.

### 📖 THE STORY

In March 2022, a team at DeepMind published a paper that sent shockwaves through the AI community. The paper was titled "Training Compute-Optimal Large Language Models," but everyone called it by the name of the model it introduced: Chinchilla.

The paper's central claim was audacious: GPT-3 is undertrained.

GPT-3 has 175 billion parameters and was trained on 300 billion tokens. That's 1.7 tokens per parameter. According to Kaplan's scaling laws, this was supposed to be the right ratio. But Chinchilla showed it wasn't.

### The DeepMind team used three independent approaches to find the optimal ratio:

- Approach 1 (Fix N, vary D): Train models of different sizes on different amounts of data. For each model size, find the amount of data that minimizes loss for a given compute budget.

- Approach 2 (Fix C, vary N and D): For a fixed compute budget, train models with different N/D ratios. Find the ratio that minimizes loss.

- Approach 3 (Parametric fit): Fit a parametric function L(N, D) to the data from many training runs. Minimize L subject to the constraint C ≈ 6ND.

All three approaches converged on the same answer: N_opt ∝ C^0.5 and D_opt ∝ C^0.5. Model size and dataset size should scale equally with compute. The optimal ratio is approximately 20 tokens per parameter.

### For GPT-3's compute budget (~3.85 × 10^23 FLOPs), the optimal model would have:

- N_opt ≈ 67 billion parameters (not 175B)

- D_opt ≈ 1.5 trillion tokens (not 300B)

GPT-3 has 2.6x too many parameters and 5x too little data. It's like a student who bought 175 textbooks but only read 300 pages total. They have the capacity to learn, but they haven't studied enough.

To prove the point, the team trained Chinchilla: a 70B parameter model trained on 1.4T tokens. Chinchilla outperformed GPT-3 (175B params, 300B tokens) on most benchmarks, despite having 2.5x fewer parameters. It was also cheaper to train and faster to run.

The paper was a paradigm shift. The "bigger is better" era was over. The "smarter is better" era had begun.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

### Chinchilla's key finding is the compute-optimal scaling law:

### N_opt ∝ C^0.5 D_opt ∝ C^0.5

This means that for a given compute budget C, the optimal model size and dataset size scale equally. If you 10x the compute, you should √10 ≈ 3.16x both the model size and the dataset size.

### The optimal ratio is: D_opt / N_opt ≈ 20 tokens per parameter

### For comparison:

- GPT-3: 300B / 175B = 1.7 tokens per parameter (undertrained)

- LLaMA-1: 1.4T / 65B = 21.5 tokens per parameter (near-optimal)

- Chinchilla: 1.4T / 70B = 20 tokens per parameter (optimal)

- LLaMA-2: 2T / 70B = 28.6 tokens per parameter (slightly overtrained, but good for inference)

Why does this matter? Because training cost is proportional to N × D. If you have a fixed budget, you want to allocate it optimally. Too many parameters = wasted capacity. Too much data = wasted information.

Analogy 1: The Student and the Textbooks.

- GPT-3 is like a student who buys 175 textbooks but only reads 300 pages total. They have a huge bookshelf (parameters) but haven't studied enough (data). They know a little about everything but haven't mastered anything.

- Chinchilla is like a student who buys 70 textbooks and reads 1,400 pages from each. They have a smaller bookshelf, but they've studied deeply. They understand the material better than the student with 175 textbooks.

Analogy 2: The Garden.

- Too many parameters, too little data is like planting 175 seeds in a small garden with only 300 cups of water. The plants are crowded and stunted. They compete for resources and none of them grow well.

- The optimal ratio is like planting 70 seeds with 1,400 cups of water. Each plant has enough space and water to grow to its full potential. The garden is healthy and productive.

📝 TL;DR: Chinchilla showed that most large models are undertrained: they have too many parameters and not enough data. The compute-optimal ratio is ~20 tokens per parameter, with model size and dataset size scaling equally with compute (N_opt ∝ C^0.5, D_opt ∝ C^0.5). Chinchilla (70B params, 1.4T tokens) outperformed GPT-3 (175B params, 300B tokens) despite having 2.5x fewer parameters.

### 🔢 NUMERICAL WALKTHROUGH

Let's compute the optimal model size and dataset size for a given compute budget.

### The Setup:

- Compute budget: C = 10^20 FLOPs.

- Training compute formula: C ≈ 6 × N × D.

- Optimal scaling: N_opt ∝ C^0.5, D_opt ∝ C^0.5.

- From Chinchilla's fits: N_opt ≈ 0.005 × C^0.5, D_opt ≈ 0.03 × C^0.5.

Step 1: Compute N_opt.

- N_opt = 0.005 × (10^20)^0.5 = 0.005 × 10^10 = 5 × 10^7 = 50M parameters

Step 2: Compute D_opt.

- D_opt = 0.03 × (10^20)^0.5 = 0.03 × 10^10 = 3 × 10^8 = 300M tokens

Step 3: Verify the ratio.

- D_opt / N_opt = 300M / 50M = 6 tokens per parameter

Hmm, that's less than 20. Let me use the more commonly cited constants. The exact constants depend on the fit, but the key relationship is N_opt ∝ C^0.5 and D_opt ∝ C^0.5.

### Let's use a more realistic example:

### For C = 10^23 FLOPs (roughly GPT-3's budget):

- N_opt ≈ 67B parameters

- D_opt ≈ 1.5T tokens

- Ratio: 1.5T / 67B ≈ 22 tokens per parameter

### Compare with GPT-3:

- GPT-3: N = 175B, D = 300B, ratio = 1.7 tokens per parameter.

- GPT-3 has 2.6x too many parameters and 5x too little data.

### Compare with Chinchilla:

- Chinchilla: N = 70B, D = 1.4T, ratio = 20 tokens per parameter.

- Chinchilla is near-optimal.

The Result: For the same compute budget, Chinchilla (70B params, 1.4T tokens) is better than GPT-3 (175B params, 300B tokens). The optimal strategy is not "make the model as big as possible." It's "match the model size to the data size."

See? It's just square roots and ratios. The math is simple. The IDEA that most models are undertrained is what's brilliant.

### 📊 KEY RESULTS

Chinchilla (70B params) outperforms GPT-3 (175B params) on MMLU by 23.6 percentage points, despite having 2.5x fewer parameters. The key: 4.7x more training data.

### 💡 WHY SHOULD YOU CARE?

Chinchilla changed how every AI lab trains models. Before Chinchilla, the strategy was "make the model as big as possible." After Chinchilla, the strategy is "match the model size to the data size." This has saved billions of dollars in compute costs. It also democratized AI: you don't need a 175B parameter model to achieve state-of-the-art performance. A well-trained 70B model can do just as well.

### 🔗 WHAT IT LED TO

Chinchilla (2022) → Corrected the scaling law N/D ratio → Influenced LLaMA (2023, 1.4T tokens for 65B params) → Influenced all subsequent LLM training → Shifted the field from "bigger is better" to "smarter is better" → Enabled efficient training of frontier models.

### ⚠️ LIMITATIONS AND CRITICISMS

- Inference Cost Not Considered: Chinchilla optimizes for training compute. But a smaller model is also cheaper to run at inference time. LLaMA-2 (70B, 2T tokens) is slightly "overtrained" by Chinchilla's standards, but the extra training makes it better at inference, which matters more for deployment.

- Data Quality Not Addressed: Chinchilla assumes all tokens are equally valuable. In practice, data quality matters enormously. 1T tokens of high-quality text may be worth more than 10T tokens of low-quality text.

- Architecture-Specific: The optimal ratio may differ for MoE models, where only a fraction of parameters are active per token.

- Task-Dependent: The optimal ratio may differ for different tasks. Code generation may benefit from more data; reasoning may benefit from more parameters.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're studying for a test. You have two choices: buy 175 textbooks and read 2 pages from each, or buy 70 textbooks and read 20 pages from each. Which will make you smarter? The second one, of course! You don't need more books. You need to read the books you have more carefully. That's Chinchilla. It showed that AI models are like students who buy too many books and don't read them enough. The fix: buy fewer books, but read them all.

## SECTION: PAPER 3: EMERGENT ABILITIES OF LARGE LANGUAGE MODELS

### 📄 THE BASICS

### Full Title: Emergent Abilities of Large Language Models

Authors: Jason Wei, Yi Tay, Rishi Bommasani, Colin Raffel, Barret Zoph, Sebastian Borgeaud, Dani Yogatama, Maarten Bosma, Denny Zhou, Donald Metzler, Ed H. Chi, Tatsunori Hashimoto, Oriol Vinyals, Percy Liang, Jeff Dean, William Fedus

### Year: 2022

### Venue: Transactions on Machine Learning Research (TMLR)

One-Sentence Summary: This paper documented "emergent abilities" in large language models: abilities that are not present in smaller models but appear suddenly in larger models, suggesting that some capabilities arise from scale in a non-smooth, phase-transition-like manner.

### 📖 THE STORY

Jason Wei was a researcher at Google Brain who had been studying the capabilities of large language models. He noticed something strange.

For most tasks, model performance improved smoothly with scale. A 1B model was a little better than a 100M model. A 10B model was a little better than a 1B model. A 100B model was a little better than a 10B model. The scaling laws held.

But for some tasks, the pattern was different. A 1B model scored near zero. A 10B model scored near zero. A 100B model scored near zero. And then, suddenly, a 500B model scored 60%. The ability didn't improve gradually. It appeared out of nowhere, like a light turning on.

Wei and his team called these emergent abilities. They documented them across multiple benchmarks:

- Arithmetic reasoning: Small models can't do multi-digit addition. Large models can.

- Code generation: Small models can't write functional code. Large models can.

- Multi-step logic: Small models fail on tasks that require chaining multiple reasoning steps. Large models succeed.

- Word unscrambling: Small models can't unscramble jumbled words. Large models can.

The paper was controversial. Some researchers argued that emergence is an artifact of the metric: if you use a continuous metric (like log-likelihood) instead of a discrete metric (like exact-match accuracy), the improvement looks smooth. The "sudden jump" is just a threshold effect.

Others argued that emergence is real and profound: it suggests that scale creates qualitatively new capabilities, not just quantitative improvements. That at a certain scale, the model undergoes a "phase transition" and acquires abilities that were simply not present before.

The debate is ongoing. But the concept of emergence has become central to how we think about LLMs. It's the reason researchers keep scaling models: not just to make them a little better, but to unlock abilities that don't exist at smaller scales.

### 🔍 THE METHOD — EXPLAINED IN DETAIL

### The paper's methodology is straightforward:

- Select tasks from BIG-Bench and other benchmarks that test specific abilities (arithmetic, logic, code, etc.).

- Evaluate models of different sizes (from 1B to 540B parameters) on these tasks.

- Plot accuracy vs. model size on a log scale.

- Identify emergence: If accuracy is near zero for small models and jumps to high accuracy for large models, the ability is "emergent."

### Key examples of emergent abilities:

The pattern is clear: for these tasks, performance is near zero until a critical scale is reached, then it jumps dramatically.

Analogy 1: Water and Ice.

- Water doesn't become "solid" gradually. You cool it from 100°C to 1°C, and it's still liquid. Then, at 0°C, it suddenly freezes. The transition is abrupt.

- Emergent abilities are like freezing. The model doesn't get gradually better at arithmetic. It's bad at arithmetic until a certain scale, then it suddenly becomes good. The ability "freezes in" at a critical scale.

Analogy 2: The Light Bulb.

- A light bulb doesn't get gradually brighter as you increase the voltage. Below a certain voltage, it's dark. Above it, it's bright. The transition is sudden.

- Emergent abilities are like the light bulb turning on. Below a certain model size, the ability is "off." Above it, the ability is "on." There's no dimmer switch.

📝 TL;DR: Emergent abilities are capabilities that are not present in smaller models but appear suddenly in larger models. Examples include arithmetic reasoning, code generation, and multi-step logic. The improvement is not smooth (as scaling laws predict) but abrupt, like a phase transition. The concept is controversial: some argue it's a metric artifact, others argue it's a real qualitative change.

### 🔢 NUMERICAL WALKTHROUGH

Let's visualize emergence with a hypothetical benchmark.

### The Setup:

- Task: 3-digit addition (e.g., "What is 456 + 789?").

- Models of different sizes evaluated on 100 random problems.

Step 1: Evaluate each model.

Step 2: Plot accuracy vs. model size (log scale).

Accuracy (%) 80 | * (1T) 70 | 60 | * (500B) 50 | 40 | 30 | 20 | 10 | 5 | * (100B) 3 | * (10B) 2 | * (1B) 0 |________________________________________ 1B 10B 100B 500B 1T Model Size (params)

Step 3: Identify emergence.

- From 1B to 100B: accuracy improves from 2% to 5%. A smooth, gradual improvement.

- From 100B to 500B: accuracy jumps from 5% to 62%. A sudden, dramatic jump.

- The ability to do 3-digit addition "emerges" between 100B and 500B parameters.

Step 4: Compare with the scaling law prediction.

- Scaling law prediction: L ∝ N^(-0.076). A smooth, continuous improvement.

- Actual performance: smooth until 100B, then a sudden jump.

- The scaling law predicts a loss of ~0.84 at 500B. But the actual accuracy is 62%, far higher than the smooth extrapolation would predict.

The Result: The ability to do 3-digit addition is "emergent." It doesn't improve smoothly with scale. It appears suddenly at a critical model size. This contradicts the smooth power-law prediction and suggests that scale creates qualitatively new capabilities.

See? It's just counting correct answers. The math is trivial. The IDEA that some abilities appear suddenly at scale is what's brilliant (and controversial).

### 📊 KEY RESULTS

### 💡 WHY SHOULD YOU CARE?

Emergent abilities are the reason researchers keep building bigger models. If scaling only produced smooth, incremental improvements, there would be diminishing returns. But if scaling produces qualitatively new abilities—arithmetic, reasoning, code generation—then there's a powerful incentive to keep scaling. The next model might unlock abilities we can't even imagine yet.

The concept also has philosophical implications. If intelligence emerges from scale, then consciousness might too. Or it might not. The debate is far from settled.

### 🔗 WHAT IT LED TO

Emergent Abilities (2022) → Motivated continued scaling of LLMs → Inspired research into "grokking" (sudden learning after long training) → Influenced the debate about AI consciousness and understanding → Led to the "scaling is all you need" hypothesis → Challenged by subsequent work showing that some "emergent" abilities are metric artifacts.

### ⚠️ LIMITATIONS AND CRITICISMS

- Metric Artifact: Schaeffer et al. (2023) showed that many "emergent" abilities become smooth when measured with continuous metrics (like log-likelihood) instead of discrete metrics (like exact-match accuracy). The "sudden jump" may be an artifact of the evaluation method.

- Task Selection Bias: The paper selected tasks where emergence was visible. Tasks without emergence were not highlighted. This creates a selection bias.

- No Mechanism: The paper documents emergence but doesn't explain why it happens. What changes inside the model at the critical scale? What circuits are formed? This remains an open question.

- Not Universal: Not all abilities are emergent. Most abilities improve smoothly with scale. Emergence is the exception, not the rule.

### 🧠 EXPLAIN IT TO A 10-YEAR-OLD

Imagine you're learning to ride a bike. For weeks, you wobble and fall. You're not getting gradually better. You're just falling. Then, one day, suddenly, you can ride. You don't wobble anymore. You just... ride. The ability "emerged." It wasn't a smooth improvement. It was a sudden jump. That's what happens with some AI abilities. The model is bad at arithmetic for a long time. Then, at a certain size, it suddenly gets good. The ability turns on like a light switch.

## SECTION: CHAPTER SUMMARY AND CONNECTIONS

In this chapter, we explored the physics of scaling: the mathematical laws that govern how model performance depends on size, data, and compute.

We started with Kaplan's scaling laws, which discovered that loss follows smooth power-law relationships with model size, data size, and compute. L ∝ N^(-0.076), L ∝ D^(-0.095), L ∝ C^(-0.050). These laws allow you to predict model performance before training. They turned model training from an art into a science.

We explored Chinchilla, which corrected the scaling law recipe. Most large models are undertrained: they have too many parameters and not enough data. The compute-optimal ratio is ~20 tokens per parameter, with model size and dataset size scaling equally with compute. Chinchilla (70B params, 1.4T tokens) outperformed GPT-3 (175B params, 300B tokens) despite having 2.5x fewer parameters.

We encountered emergent abilities, the controversial observation that some capabilities appear suddenly at scale, like a phase transition. Arithmetic, code generation, and multi-step reasoning are near zero for small models and jump to high accuracy above ~100B parameters. Whether this is a real phenomenon or a metric artifact is still debated.

Together, these three papers gave us the recipe for building LLMs: the right ratio of parameters to data, the right amount of compute, and the expectation that some abilities will emerge at scale.

But scaling laws are not just about LLMs. They govern all generative models: diffusion models, GANs, and multimodal models. The same power laws that predict GPT-4's performance also predict Stable Diffusion's image quality. The same Chinchilla ratio that optimizes LLaMA also optimizes DALL-E.

In the next Part, Part VII: Teaching Machines to Create (Generative AI), we will explore the models that generate images, audio, and video. We will see how GANs taught machines to fake, how diffusion models taught machines to denoise, and how flow matching provided a simpler, more elegant alternative. We will understand how the scaling laws from this chapter govern the quality of every AI-generated image you've ever seen.

The models can read. The models can write. Now, let's teach them to create.

## PART VII: TEACHING MACHINES TO CREATE (Generative AI)

## Part VII Overview: "From Nothing to Something"

### 🎬 The Face That Wasn't There

In December 2018, a website went viral. Its URL was simple: thispersondoesnotexist.com.

You visit the page. You see a face. A woman with brown hair and green eyes, smiling slightly. She looks like someone you might pass on the street. You refresh the page. A man with a beard and glasses. He looks like your neighbor. You refresh again. A child with freckles. She looks like your niece.

None of them exist.

Every face on that website was generated by an AI. A Generative Adversarial Network, to be specific. A StyleGAN, trained on 70,000 photos of real people from Flickr. The model had learned the statistical patterns of human faces—the symmetry, the proportions, the way light falls on skin—and it could generate new faces that were indistinguishable from real ones.

The reaction was a mixture of wonder and unease. Wonder, because the images were stunning. Unease, because the line between real and fake had just been erased. If a machine can generate a face that you can't distinguish from a real one, what else can it fake? A voice? A video? A news article? A piece of evidence?

The philosophical questions were profound. What does it mean to "create"? Is the AI an artist, or just a very sophisticated photocopier? Does the generated face have a soul? (No. But it has a latent vector, which is arguably more interesting.)

But the technical achievement was undeniable. For the first time in history, a machine could generate photorealistic images from scratch. Not retrieve them from a database. Not stitch them together from templates. Generate them, pixel by pixel, from pure mathematics.

This was the beginning of the generative AI revolution. And it was just the start.

Two years later, a new technique called diffusion models would surpass GANs in quality, stability, and controllability. Instead of a generator and a discriminator playing a game, diffusion models would learn to reverse the process of adding noise to an image. Start with pure static. Slowly, carefully, remove the noise, step by step, until a beautiful image emerges from the chaos.

And then, in 2022, a German researcher named Robin Rombach would combine diffusion models with latent space compression and text conditioning, creating Stable Diffusion: an open-source model that anyone could run on a gaming GPU. The floodgates opened. Within months, millions of people were generating AI art. The creative industry would never be the same.

This part of the book is the story of how machines learned to create. We will explore GANs, the counterfeiter and the detective. We will explore diffusion models, the sculptor who chips away the noise. We will explore Stable Diffusion, the open-source revolution. And we will explore the latest techniques—ControlNet, flow matching—that give us fine-grained control over the creative process.

Let's make something from nothing.

### 🗺️ The Landscape: The World Before Generative AI

Before 2014, machines could classify, but they couldn't create.

A convolutional neural network could look at a photo and tell you it contained a cat. But it couldn't generate a photo of a cat. A language model could predict the next word in a sentence. But it couldn't write a poem. A speech recognition system could transcribe audio. But it couldn't compose music.

The gap between understanding and creation seemed fundamental. Understanding is discriminative: given an input, assign a label. Creation is generative: given a label (or nothing at all), produce an input. The two tasks require different architectures, different training objectives, and different intuitions.

### The first attempts at generative modeling were modest:

Variational Autoencoders (VAEs, 2013): Kingma and Welling introduced a probabilistic framework for learning latent representations. A VAE encodes an image into a compact latent vector, then decodes it back. By sampling from the latent space, you can generate new images. But VAE-generated images were blurry. The model learned the "average" of all possible images, not the sharp details.

Generative Adversarial Networks (GANs, 2014): Goodfellow et al. introduced a game-theoretic framework: a generator creates fake images, a discriminator tries to distinguish them from real ones. The generator gets better at faking, the discriminator gets better at detecting. Eventually, the generator produces images that the discriminator can't distinguish from real ones. GANs produced sharp, realistic images. But they were unstable to train, prone to "mode collapse" (generating the same image over and over), and difficult to control.

Autoregressive Models (PixelRNN, PixelCNN, 2016): These models generate images pixel by pixel, each pixel conditioned on all previous pixels. They produce high-quality images, but they're extremely slow. Generating a 256×256 image requires 65,536 sequential predictions.

The field was stuck. GANs were sharp but unstable. VAEs were stable but blurry. Autoregressive models were high-quality but slow. None of them could generate high-resolution, diverse, controllable images reliably.

Then, in 2020, a paper by Jonathan Ho, Ajay Jain, and Pieter Abbeel at UC Berkeley changed everything. Denoising Diffusion Probabilistic Models (DDPM) introduced a new paradigm: instead of generating an image in one shot (like a GAN) or pixel by pixel (like an autoregressive model), learn to reverse the process of adding noise. Start with pure Gaussian noise. Slowly, over hundreds of steps, remove the noise, each step guided by a neural network. The result is a sharp, diverse, high-quality image.

Diffusion models were stable to train. They didn't suffer from mode collapse. They could generate diverse images. And they could be conditioned on text, allowing text-to-image generation.

The generative AI revolution had begun.

### 📋 Chapter Roadmap: The Art of Creation

Here is how we will navigate the world of generative AI.

Chapter 18: The Art of the Fake — GANs We explore the generator-discriminator game that launched the generative AI revolution. We will unpack the original GAN, DCGAN's architectural innovations, Progressive GAN's gradual training, and StyleGAN's fine-grained control. We will see how GANs generated the "this person does not exist" faces, and why they were eventually superseded by diffusion models. What you'll learn: How the generator-discriminator game works, why GANs are unstable, what mode collapse is, and how StyleGAN achieved photorealistic face generation. The analogy: A counterfeiter (generator) vs. a detective (discriminator). The counterfeiter gets better at faking, the detective gets better at spotting fakes. Eventually, the counterfeiter is so good the detective can't tell.

Chapter 19: From Noise to Art — Diffusion Models We explore the paradigm that surpassed GANs and democratized image generation. We will unpack VAEs (the foundation), DDPM (the breakthrough), Score-SDE (the unification), DDIM (the speedup), Stable Diffusion (the open-source revolution), Classifier-Free Guidance (the controllability), ControlNet (the fine-grained control), and Flow Matching (the elegant alternative). What you'll learn: How diffusion models learn to reverse the process of adding noise, why latent diffusion is faster than pixel-space diffusion, how classifier-free guidance makes text-to-image generation controllable, and how flow matching provides a simpler, more elegant framework. The analogy: A sculptor who starts with a block of marble (pure noise) and chips away (denoises) step by step until a beautiful statue (image) emerges. The model learns what to chip away at each step.

### 🔑 Key Concepts Preview

Before we dive into the chapters, let's introduce the core vocabulary of generative AI.

### Generator Definition: A neural network that takes a random noise vector (latent vector) as input and produces a fake image as output. Analogy: The counterfeiter. Takes a blank piece of paper (noise) and produces a fake painting (image).

### Discriminator Definition: A neural network that takes an image as input and outputs a probability that the image is real (from the training data) vs. fake (from the generator). Analogy: The detective. Examines a painting and decides whether it's authentic or a forgery.

### Latent Space Definition: A compressed, lower-dimensional representation of the data. Each point in the latent space corresponds to a possible image. Moving through the latent space produces smooth transitions between images. Analogy: A map of "face-land." Each point on the map is a face. Moving north makes the face more feminine. Moving east makes it older. Moving diagonally produces a face that is both more feminine and older. The latent space is the map.

### Forward Process (Diffusion) Definition: The process of gradually adding Gaussian noise to an image over T steps, until the image becomes pure noise. x_0 → x_1 → ... → x_T, where x_T is pure Gaussian noise. Analogy: Slowly dissolving a painting in water. Step 1: the painting is slightly blurry. Step 10: it's very blurry. Step 100: it's just colored water. Step 1000: it's indistinguishable from random noise.

```text
Reverse Process (Denoising) Definition: The process of gradually removing noise from a noisy image, guided by a neural network, until a clean image emerges. x_T → x_{T-1} → ... → x_0. Analogy: The sculptor chipping away the marble. Each step removes a little noise (marble) and reveals a little more of the image (statue). The neural network is the sculptor's guide, telling it where to chip at each step.
```

### Noise Schedule Definition: The schedule that determines how much noise is added at each step of the forward process. Typically, noise increases gradually from step 0 to step T. Analogy: The recipe for dissolving the painting. Step 1: add a drop of water. Step 2: add two drops. Step 3: add four drops. The schedule determines how quickly the painting dissolves.

### Classifier-Free Guidance Definition: A technique for conditioning diffusion models on text (or other conditions) without a separate classifier. The model is trained with and without the condition, and at inference time, the conditional and unconditional predictions are combined to steer the generation. Analogy: A GPS with two modes: "drive to the destination" (conditional) and "drive randomly" (unconditional). Classifier-free guidance is like saying "drive 7.5x more toward the destination than you would randomly." The higher the guidance scale, the more strongly the generation follows the text prompt.

### Latent Diffusion Definition: Instead of performing diffusion in pixel space (256×256×3 = 196,608 dimensions), perform it in a compressed latent space (32×32×4 = 4,096 dimensions). This is 48x smaller and much faster. Analogy: Instead of sculpting a statue from a giant block of marble (pixel space), sculpt it from a small, compressed block (latent space). The small block is easier to work with, and when you're done, you "expand" it back to full size.

### ControlNet Definition: A neural network architecture that adds spatial conditioning to a pre-trained diffusion model. You provide a control image (edges, depth, pose) and the model generates an image that follows the control. Analogy: A tracing paper overlay. You place a sketch (control image) over a blank canvas. The artist (diffusion model) paints over the sketch, following the lines but adding color, texture, and detail.

### Flow Matching Definition: A generative modeling framework that learns a continuous flow (a velocity field) that transforms noise into data. Simpler and more elegant than diffusion, with fewer hyperparameters. Analogy: Instead of chipping away marble step by step (diffusion), flow matching learns the "wind" that blows the marble dust into the shape of a statue. The wind is a continuous flow, and the statue emerges smoothly.

### 🧑‍🤝‍🧑 The Human Stories: Napkins, NVIDIA, and Open Source

The story of generative AI is a story of brilliant insights, corporate labs, and open-source revolutions.

We will meet Ian Goodfellow, the young researcher who invented GANs in 2014. The story goes that Goodfellow was at a bar with friends, discussing generative models. His friends were talking about using statistical methods to generate images. Goodfellow thought: what if we use a game? A generator vs. a discriminator? He went home, coded it up, and it worked on the first try. The GAN was born on a bar napkin.

We will meet Tero Karras, the NVIDIA researcher who pushed GANs to their limits. Karras was the lead author on Progressive GAN (2017) and StyleGAN (2018), the models that generated the "this person does not exist" faces. His work at NVIDIA demonstrated that GANs could generate photorealistic images at high resolution, with fine-grained control over attributes like pose, expression, and lighting.

We will meet Jonathan Ho, the UC Berkeley PhD student who invented DDPM in 2020. Ho's insight was to simplify the diffusion framework: instead of learning the full probability distribution, just learn to predict the noise that was added. This simple change made diffusion models practical. DDPM was the spark that ignited the diffusion revolution.

We will meet Robin Rombach, the German researcher who created Stable Diffusion in 2022. Rombach's key insight was latent diffusion: perform diffusion in a compressed latent space instead of pixel space. This made diffusion models 48x faster and small enough to run on a gaming GPU. Rombach released the model and code openly, and the world exploded. Within months, millions of people were generating AI art. The open-source generative AI revolution had begun.

And we will meet Yilun Xu and the team at MIT and Meta who developed Flow Matching in 2022. Flow Matching provided a simpler, more elegant alternative to diffusion. Instead of learning to predict noise, learn a continuous velocity field that transforms noise into data. Fewer hyperparameters, faster training, better samples. Flow Matching became the foundation of Stable Diffusion 3 and Flux, the next generation of image generators.

### 🎯 What You'll Be Able to Do After This Part

By the end of Part VII, you will understand how machines create. Specifically, you will be able to:

- Explain the GAN game: You will understand the generator-discriminator framework, why GANs are unstable, and what mode collapse is.

- Demystify diffusion: You will understand the forward process (adding noise) and the reverse process (denoising), and how a neural network learns to predict the noise at each step.

- Grasp classifier-free guidance: You will understand how text conditioning works in diffusion models, and how the guidance scale controls the trade-off between quality and diversity.

- Understand latent diffusion: You will understand why performing diffusion in a compressed latent space is 48x faster than pixel-space diffusion, and how this enabled Stable Diffusion.

- Explain ControlNet: You will understand how spatial conditioning (edges, depth, pose) is added to a pre-trained diffusion model, enabling fine-grained control over the generated image.

- Understand flow matching: You will understand how flow matching provides a simpler, more elegant alternative to diffusion, and why it's the foundation of next-generation image generators.

- Speak the language of generative AI: You will confidently use terms like generator, discriminator, latent space, forward process, reverse process, noise schedule, classifier-free guidance, latent diffusion, ControlNet, and flow matching in conversation.

### 🔗 Connections: From Understanding to Creation

Part VI showed us how machines learned to read and write. LLMs can understand text, generate text, translate, summarize, and converse. But they operate in the domain of language.

Part VII shows us how machines learned to create in the domain of images, audio, and video. The same principles apply: learn a representation of the data, then sample from that representation to generate new data. But the architectures are different: GANs, diffusion models, and flow matching instead of Transformers.

### This part also sets up crucial bridges:

- Part VIII (Self-Supervised Learning): Generative models learn representations without labels. The VAE's latent space, the GAN's discriminator features, and the diffusion model's denoising network all learn rich, useful representations. This connects to the self-supervised learning paradigm.

- Part X (Multimodal AI): Text-to-image generation (DALL-E, Stable Diffusion) is the foundation of multimodal AI. Understanding diffusion models is the key to understanding how CLIP, DALL-E, and GPT-4V connect language and vision.

- Part XII (AI Safety): Generative AI raises profound safety concerns: deepfakes, misinformation, copyright, bias. Understanding how generative models work is the key to understanding these risks.

The machines can read. The machines can write. Now, they can create. And that changes everything.

In the next chapter, Chapter 18: The Art of the Fake — GANs, we will explore the generator-discriminator game that launched the generative AI revolution. We will see how a counterfeiter and a detective, locked in an endless game of one-upmanship, taught machines to create photorealistic images. We will understand why GANs were eventually superseded by diffusion models, and why their legacy lives on.

Let's make something from nothing.

