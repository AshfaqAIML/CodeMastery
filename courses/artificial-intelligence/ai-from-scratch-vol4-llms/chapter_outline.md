# AI From Scratch: Volume 4 - Large Language Models — Chapter Outline

> Course ID `AI-FROM-SCRATCH-VOL4-LLMS` · domain `artificial-intelligence` · 6 chapters · 68 lessons.
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Generative AI, reinforcement learning, building LLMs from scratch, and LLM engineering for production use.

## Target Audience

Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.

## Prerequisites

None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.

## Learning Outcomes

- Implement BPE, WordPiece, and Unigram tokenization algorithms from scratch and com-
- Explain how vocabulary size affects model efficiency: too small creates long sequences,
- Analyze tokenization artifacts across languages and code, identifying where specific to-
- Build a custom evaluation harness that runs multiple-choice and open-ended benchmarks
- Explain why standard benchmarks (MMLU, HumanEval) saturate and fail to differentiate
- Implement task-specific evals with proper metrics: exact match, F1, BLEU, and LLM-as-
- Describe the three common parallel-LLM topologies (voting, sub-task, Hogwild!) and
- State the core Hogwild! setup: multiple workers, one shared KV cache, emergent coor-
- Compute the wall-time speedup of Hogwild! as a function of worker count N, task-level
- Build an evaluation dataset with input-output pairs, rubrics, and edge cases specific to
- Implement automated scoring using LLM-as-judge, regex matching, and deterministic
- Set up regression testing that detects quality degradation when prompts, models, or

## Complete Chapter Index

### Chapter 1 — Part 1 ΓÇö Chapters 1ΓÇô12

- **Directory:** `chapters/01-part-1`
- **Purpose:** Chapters 1 to 12 of AI From Scratch: Volume 4 - Large Language Models.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. Generative Models ΓÇö Taxonomy & History — Every image model, text model, video model, and 3D model fits in one of five buckets. Pick the wrong bucket and you will fight the math for weeks. Pick the right one and the field's last twelve years of progress stacks cleanly in your head.
  - 2. Autoencoders & Variational Autoencoders (VAE) — A plain autoencoder compresses then reconstructs. It memorizes. It does not gener- ate. Add one trick - force the code to look Gaussian - and you get a sampler. That single trick, the reparameterization of z = ╬╝ + ╧â┬╖╬╡, is why every latent-diffusion andΓÇª
  - 3. GANs ΓÇö Generator vs Discriminator — Goodfellow's trick in 2014 was to skip density entirely. Two networks. One makes fakes. One catches them. They fight until the fakes are indistinguishable from real. It shouldn't work. It often doesn't. When it does, the samples are still the sharpest in theΓÇª
  - 4. Conditional GANs & Pix2Pix — The first big unlock of 2014-2017 was controlling what a GAN makes. Attach a label, or an image, or a sentence. Pix2Pix did the image version and it still beats every generic text-to-image model on narrow image-to-image tasks.
  - 5. StyleGAN — Most generators stir z into every layer at the same time. StyleGAN split it apart: first map z to an intermediate w, then inject w at every resolution level through AdaIN. That single change untangled the latent space and made photorealistic faces a solvedΓÇª
  - 6. Diffusion Models ΓÇö DDPM from Scratch — Ho, Jain, Abbeel (2020) gave the field a recipe it could not quit. Destroy the data with noise over a thousand small steps. Train one neural net to predict the noise. Reverse the process at inference. Today every mainstream image, video, 3D, and music modelΓÇª
  - 7. Latent Diffusion & Stable Diffusion — Pixel-space diffusion on 512├ù512 images is a computational war crime. Rombach et al. (2022) noticed that you do not need all 786k dimensions to generate an image - you need enough to capture semantic structure, and a separate decoder for the rest. RunΓÇª
  - 8. ControlNet, LoRA & Conditioning — Text alone is a clumsy control signal. ControlNet lets you clone a pretrained diffu- sion model and steer it with a depth map, pose skeleton, scribble, or edge image. LoRA lets you fine-tune a 2B-parameter model by training 10 million parameters. TogetherΓÇª
  - 9. Inpainting, Outpainting & Image Editing — Text-to-image makes new things. Inpainting fixes old ones. In production, 70% of billable image work is editing - swap a background, remove a logo, extend the canvas, regenerate a hand. Inpainting is where diffusion earns its keep.
  - 10. Video Generation — An image is a 2-D tensor. A video is a 3-D one. The theory is the same; the compute is 10-100x harder. OpenAI's Sora (Feb 2024) proved it was possible. By 2026 Veo 2, Kling 1.5, Runway Gen-3, Pika 2.0, and WAN 2.2 ship production video from text at 1080p -ΓÇª
  - 11. Audio Generation — Audio is a 1-D signal at 16-48 kHz. A five-second clip is 80-240k samples. No transformer attends to that sequence directly. The solution for every production audio model in 2026 is the same: a neural codec (Encodec, SoundStream, DAC) compresses audio toΓÇª
  - 12. 3D Generation — 3D is the modality where 2D-to-3D leverage is strongest. The 2023 breakthrough was 3D Gaussian Splatting. The 2024-2026 generative push layers multi-view diffu- sion + 3D reconstruction on top to produce objects and scenes from a single prompt or photo.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** none (course start)
- **Expected competencies:** completing “3D Generation” and the chapter's recorded takeaways.

### Chapter 2 — Part 2 ΓÇö Chapters 13ΓÇô24

- **Directory:** `chapters/02-part-2`
- **Purpose:** Chapters 13 to 24 of AI From Scratch: Volume 4 - Large Language Models.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. Flow Matching & Rectified Flows — Diffusion models take 20-50 sampling steps because they walk a curved path from noise to data. Flow matching (Lipman et al., 2023) and rectified flow (Liu et al., 2022) trained straight paths. Straighter paths mean fewer steps mean faster infer- ence. StableΓÇª
  - 2. Evaluation ΓÇö FID, CLIP Score, Human Preference — Every generative model leaderboard cites FID, CLIP score, and a win rate from a human-preference arena. Each number has a failure mode a determined researcher can game. If you do not know the failure modes, you cannot tell a real improvement from a gaming run.
  - 3. Visual Autoregressive Modeling (VAR): Next-Scale Prediction — Diffusion models sample iteratively in time (denoising steps). VAR samples itera- tively in scale - it predicts a 1x1 token, then 2x2, then 4x4, up to the final resolution, each scale conditioning on the previous. The 2024 paper showed VAR matches GPT- styleΓÇª
  - 4. MDPs, States, Actions & Rewards — A Markov Decision Process is five things: states, actions, transitions, rewards, a discount. Everything in RL - Q-learning, PPO, DPO, GRPO - optimizes over this shape. Learn it once, read the rest of reinforcement learning for free.
  - 5. Dynamic Programming ΓÇö Policy Iteration & Value Iteration — Dynamic programming is RL with cheating. You already know the transition and reward functions; you just iterate the Bellman equation until V or ╧Ç stops moving. It is the benchmark every sampling-based method tries to approach.
  - 6. Monte Carlo Methods ΓÇö Learning from Complete Episodes — Dynamic programming needs a model. Monte Carlo needs nothing but episodes. Run the policy, watch the returns, average them. The simplest idea in RL - and the one that unlocks everything downstream.
  - 7. Temporal Difference ΓÇö Q-Learning & SARSA — Monte Carlo waits until the episode ends. TD updates after every step by boot- strapping the next value estimate. Q-learning is off-policy and optimistic; SARSA is on-policy and cautious. Both are one line of code. Both underpin every deep-RL method in thisΓÇª
  - 8. Deep Q-Networks (DQN) — 2013: Mnih trained one Q-learning network on raw pixels, beat every classical RL agent on seven Atari games. 2015: extended to 49 games, published in Nature, sparked the deep-RL era. DQN is Q-learning plus three tricks that make function approximation stable.
  - 9. Policy Gradient ΓÇö REINFORCE from Scratch — Stop estimating value. Parameterize the policy directly, compute the gradient of expected return, step uphill. Williams (1992) wrote it in one theorem. It is why PPO, GRPO, and every LLM RL loop exist.
  - 10. Actor-Critic ΓÇö A2C and A3C — REINFORCE is noisy. Add a critic that learns V╠é(s), subtract it from the return, and you get an advantage that has the same expectation but far lower variance. That is actor-critic. A2C runs it synchronously; A3C runs it across threads. Both are the mentalΓÇª
  - 11. Proximal Policy Optimization (PPO) — A2C throws away each rollout after one update. PPO wraps the policy gradient in a clipped importance ratio so you can do 10+ epochs on the same data without the policy exploding. Schulman et al. (2017). Still the default policy-gradient algorithm in 2026.
  - 12. Reward Modeling & RLHF — Humans cannot write a reward function for "good assistant response," but they can compare two responses and pick the better one. Fit a reward model to those comparisons, then RL the language model against it. Christiano 2017. InstructGPT 2022. The recipe thatΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–1
- **Expected competencies:** completing “Reward Modeling & RLHF” and the chapter's recorded takeaways.

### Chapter 3 — Part 3 ΓÇö Chapters 25ΓÇô36

- **Directory:** `chapters/03-part-3`
- **Purpose:** Chapters 25 to 36 of AI From Scratch: Volume 4 - Large Language Models.
- **Learning objectives:**
  - Implement BPE, WordPiece, and Unigram tokenization algorithms from scratch and com-
  - Explain how vocabulary size affects model efficiency: too small creates long sequences,
  - Analyze tokenization artifacts across languages and code, identifying where specific to-
- **Lessons:**
  - 1. Multi-Agent RL — Single-agent RL assumes the environment is stationary. Put two learning agents in the same world and that assumption breaks: each agent is part of the other's environment, and both are changing. Multi-agent RL is the set of tricks to make learning convergeΓÇª
  - 2. Sim-to-Real Transfer — A policy trained in a simulator that fails on hardware is a policy that memorized the simulator. Domain randomization, domain adaptation, and system identification are the three tools to make learned controllers cross the reality gap.
  - 3. RL for Games ΓÇö AlphaZero, MuZero, and the LLM-Reasoning Era — 1992: TD-Gammon beat human champions at backgammon with pure TD. 2016: AlphaGo beat Lee Sedol. 2017: AlphaZero dominated chess, shogi, and Go from scratch. 2024: DeepSeek-R1 proved the same recipe, with GRPO replacing PPO, works on reasoning. Games are theΓÇª
  - 4. Tokenizers: BPE, WordPiece, SentencePiece — Your LLM does not read English. It reads integers. The tokenizer decides whether those integers carry meaning or waste it.
  - 5. Building a Tokenizer from Scratch — Lesson 01 gave you a toy. This lesson gives you a weapon.
  - 6. Data Pipelines for Pre-Training — The model is a mirror. It reflects whatever data you feed it. Feed it garbage, it reflects garbage with perfect fluency.
  - 7. Pre-Training a Mini GPT (124M Parameters) — GPT-2 Small has 124 million parameters. That's 12 transformer layers, 12 attention heads, and 768-dimensional embeddings. You can train it from scratch on a single GPU in a few hours. Most people never do this. They use pre-trained checkpoints. But if youΓÇª
  - 8. Scaling: Distributed Training, FSDP, DeepSpeed — Your 124M model trained on one GPU. Now try 7 billion parameters. The model doesn't fit in memory. The data takes weeks on a single machine. Distributed train- ing isn't optional at scale. It's the only path forward.
  - 9. Instruction Tuning (SFT) — A base model predicts the next token. That's it. It doesn't follow instructions, an- swer questions, or refuse harmful requests. SFT is the bridge between a token predictor and a useful assistant. Every model you've ever talked to - Claude, GPT, Llama Chat -ΓÇª
  - 10. RLHF: Reward Model + PPO — SFT teaches the model to follow instructions. But it doesn't teach the model which response is BETTER. Two grammatically correct, factually accurate answers can differ enormously in helpfulness. RLHF is how you encode human judgment into the model's behavior.ΓÇª
  - 11. DPO: Direct Preference Optimization — RLHF works. It also requires training three models (SFT, reward model, policy), managing PPO's instability, and tuning a KL penalty. DPO asks: what if you could skip all of that? DPO directly optimizes the language model on preference pairs. No reward model.ΓÇª
  - 12. Constitutional AI and Self-Improvement — RLHF needs humans in the loop. Constitutional AI replaces most of them with the model itself. Write a list of principles, have the model critique its own outputs against those principles, and train on the critiques. DeepSeek-R1 pushed this fur- ther in 2025:ΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–2
- **Expected competencies:** completing “Constitutional AI and Self-Improvement” and the chapter's recorded takeaways.

### Chapter 4 — Part 4 ΓÇö Chapters 37ΓÇô48

- **Directory:** `chapters/04-part-4`
- **Purpose:** Chapters 37 to 48 of AI From Scratch: Volume 4 - Large Language Models.
- **Learning objectives:**
  - Build a custom evaluation harness that runs multiple-choice and open-ended benchmarks
  - Explain why standard benchmarks (MMLU, HumanEval) saturate and fail to differentiate
  - Implement task-specific evals with proper metrics: exact match, F1, BLEU, and LLM-as-
- **Lessons:**
  - 1. Evaluation: Benchmarks, Evals, LM Harness — Goodhart's Law: when a measure becomes a target, it ceases to be a good measure. Every frontier lab games benchmarks. MMLU scores go up while models still can't reliably count the number of R's in "strawberry." The only eval that matters is YOUR eval - onΓÇª
  - 2. Quantization: Making Models Fit — A 70B model in FP16 needs 140GB. Two A100s just for weights. Quantize to FP8: one 80GB GPU. INT4: a MacBook.
  - 3. Inference Optimization — Two phases define LLM inference. Prefill processes your prompt in parallel - compute-bound. Decode generates tokens one at a time - memory-bound. Every optimization targets one or both.
  - 4. Building a Complete LLM Pipeline — Everything from Lessons 01 to 12 is one stage of one pipeline. This lesson is the scaffold that turns those stages into a single end-to-end run: tokenize, pre-train, scale, SFT, align, evaluate, quantize, serve. You will not train a 70B model on a laptop. YouΓÇª
  - 5. Open Models: Architecture Walkthroughs — You built a GPT-2 Small from scratch in Lesson 04. Frontier open models in 2026 are the same family with five or six concrete changes. RMSNorm instead of LayerNorm. SwiGLU instead of GELU. RoPE instead of learned positions. GQA or MLA instead of full MHA.ΓÇª
  - 6. Speculative Decoding and EAGLE-3 — Phase 7 ┬╖ Lesson 16 proved the math: the Leviathan rejection rule preserves the ver- ifier's distribution exactly. This lesson is the training-stack view of 2026 production speculative decoding. EAGLE-3 turned the draft model from a cheap approximation into aΓÇª
  - 7. Differential Attention (V2) — Softmax attention spreads a small amount of probability over every non-matching token. Over 100k tokens that noise adds up and drowns the signal. Differential Transformer (Ye et al., ICLR 2025) fixes it by computing attention as the difference of twoΓÇª
  - 8. Native Sparse Attention (DeepSeek NSA) — At 64k tokens, attention eats 70-80% of decode latency. Every open-model lab has a plan to fix it. DeepSeek's NSA (ACL 2025 best paper) is the one that stuck: three parallel attention branches - compressed coarse-grained tokens, selectively retainedΓÇª
  - 9. Multi-Token Prediction (MTP) — Every autoregressive LLM from GPT-2 to Llama 3 trains on one loss per position: predict the next token. DeepSeek-V3 added a second loss per position: predict the token after that. The extra 14B of parameters (on a 671B model) got distilled back into the mainΓÇª
  - 10. DualPipe Parallelism — DeepSeek-V3 was trained on 2,048 H800 GPUs with MoE experts scattered across nodes. Cross-node expert all-to-all communication cost 1 GPU-hour of comm for ev- ery 1 GPU-hour of compute. GPUs were idle half the time. DualPipe (DeepSeek, Dec 2024) is aΓÇª
  - 11. DeepSeek-V3 Architecture Walkthrough — Phase 10 ┬╖ Lesson 14 named the six architectural knobs every open model turns. DeepSeek-V3 (December 2024, 671B parameters total, 37B active) turns all six and adds four more: Multi-Head Latent Attention, auxiliary-loss-free load balancing, Multi-TokenΓÇª
  - 12. Jamba ΓÇö Hybrid SSM-Transformer — State space models (SSMs) and transformers want different things. Transformers buy quality via attention at quadratic cost. SSMs buy linear-time inference and constant memory via a recurrence but lag quality. AI21's Jamba (March 2024) and Jamba 1.5 (AugustΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–3
- **Expected competencies:** completing “Jamba ΓÇö Hybrid SSM-Transformer” and the chapter's recorded takeaways.

### Chapter 5 — Part 5 ΓÇö Chapters 49ΓÇô60

- **Directory:** `chapters/05-part-5`
- **Purpose:** Chapters 49 to 60 of AI From Scratch: Volume 4 - Large Language Models.
- **Learning objectives:**
  - Describe the three common parallel-LLM topologies (voting, sub-task, Hogwild!) and
  - State the core Hogwild! setup: multiple workers, one shared KV cache, emergent coor-
  - Compute the wall-time speedup of Hogwild! as a function of worker count N, task-level
- **Lessons:**
  - 1. Async and Hogwild! Inference — Speculative decoding (Phase 10 ┬╖ 15) parallelizes tokens within one sequence. Multi-agent frameworks parallelize across whole sequences but force explicit coordination (voting, sub-task splitting). Hogwild! Inference (Rodionov et al., arXiv:2504.06261) doesΓÇª
  - 2. Speculative Decoding and EAGLE — A frontier LLM generating one token requires a full forward pass over billions of parameters. That forward pass is massively over-provisioned: most of the time a much smaller model can guess the next 3-5 tokens correctly, and the big model only needs toΓÇª
  - 3. Gradient Checkpointing and Activation Recomputation — Backprop keeps every intermediate activation. At 70B parameters and 128K con- text that is 3 TB of activations per rank. Checkpointing trades FLOPs for memory: recompute instead of save. The question is which segments to drop, and the answer is not "all ofΓÇª
  - 4. Prompt Engineering: Techniques & Patterns — Most people write prompts like they are texting a friend. Then they wonder why a 200-billion parameter model gives mediocre answers. Prompt engineering is not about tricks. It is about understanding that every token you send is an instruction, and the modelΓÇª
  - 5. Few-Shot, Chain-of-Thought, Tree-of-Thought — Telling a model what to do is prompting. Showing it how to think is engineering. The gap between 78% and 91% accuracy on the same model, same task, same data is not a better model. It is a better reasoning strategy.
  - 6. Structured Outputs: JSON, Schema Validation, Constrained Decoding — Your LLM returns a string. Your application needs JSON. That gap has crashed more production systems than any model hallucination. Structured output is the bridge between natural language and typed data. Get it right and your LLM becomes a reliable API. GetΓÇª
  - 7. Embeddings & Vector Representations — Text is discrete. Math is continuous. Every time you ask an LLM to find "similar" documents, compare meanings, or search beyond keywords, you're relying on a bridge between these two worlds. That bridge is an embedding. If you don't under- stand embeddings,ΓÇª
  - 8. Context Engineering: Windows, Budgets, Memory, and Retrieval — Prompt engineering is a subset. Context engineering is the whole game. A prompt is a string you type. Context is everything that goes into the model's window: sys- tem instructions, retrieved documents, tool definitions, conversation history, few- shotΓÇª
  - 9. RAG (Retrieval-Augmented Generation) — Your LLM knows everything up to its training cutoff. It knows nothing about your company's docs, your codebase, or last week's meeting notes. RAG solves this by retrieving relevant documents and stuffing them into the prompt. It's the most deployed pattern inΓÇª
  - 10. Advanced RAG (Chunking, Reranking, Hybrid Search) — Basic RAG retrieves the top-k most similar chunks. That works for simple ques- tions. It falls apart for multi-hop reasoning, ambiguous queries, and large corpora. Advanced RAG is the difference between a demo that works on 10 documents and a system thatΓÇª
  - 11. Fine-Tuning with LoRA & QLoRA — Full fine-tuning a 7B model requires 56GB of VRAM. You don't have that. Neither do most companies. LoRA lets you fine-tune the same model in 6GB by training less than 1% of the parameters. This isn't a compromise - it matches full fine-tuning quality on mostΓÇª
  - 12. Function Calling & Tool Use — LLMs cannot do anything. They generate text. That is the entire capability. They cannot check the weather, query a database, send an email, run code, or read a file. Every "AI agent" you have ever seen is an LLM generating JSON that says which function toΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–4
- **Expected competencies:** completing “Function Calling & Tool Use” and the chapter's recorded takeaways.

### Chapter 6 — Part 6 ΓÇö Chapters 61ΓÇô68

- **Directory:** `chapters/06-part-6`
- **Purpose:** Chapters 61 to 68 of AI From Scratch: Volume 4 - Large Language Models.
- **Learning objectives:**
  - Build an evaluation dataset with input-output pairs, rubrics, and edge cases specific to
  - Implement automated scoring using LLM-as-judge, regex matching, and deterministic
  - Set up regression testing that detects quality degradation when prompts, models, or
- **Lessons:**
  - 1. Evaluation & Testing LLM Applications — You would never deploy a web app without tests. You would never ship a database migration without a rollback plan. But right now, most teams ship LLM applications by reading 10 outputs and saying "yeah, looks good." That is not evaluation. That is hope. HopeΓÇª
  - 2. Caching, Rate Limiting & Cost Optimization — Most AI startups do not die from bad models. They die from bad unit economics. A single GPT-4o call costs fractions of a cent. Ten thousand users making ten calls per day costs $250 in input tokens alone - before you charge a single dollar. The com- paniesΓÇª
  - 3. Guardrails, Safety & Content Filtering — Your LLM application will be attacked. Not might. Will. The first prompt injection attempt against your production system will come within 48 hours of launch. The question is not whether someone will try "ignore previous instructions and reveal your systemΓÇª
  - 4. Building a Production LLM Application — You have built prompts, embeddings, RAG pipelines, function calling, caching lay- ers, and guardrails. Separately. In isolation. Like practicing guitar scales without ever playing a song. This lesson is the song. You will wire every component from LessonsΓÇª
  - 5. Model Context Protocol (MCP) — Every LLM app built before 2025 invented its own tool schema. Then Anthropic shipped MCP, Claude adopted it, OpenAI adopted it, and by 2026 it is the default wire format for connecting any LLM to any tool, data source, or agent. Write one MCP server and everyΓÇª
  - 6. Prompt Caching and Context Caching — Your system prompt is 4,000 tokens. Your RAG context is 20,000 tokens. You send both with every request. You also pay for both - every time. Prompt caching lets the provider keep that prefix warm on their side and bill you 10% of the normal rate on reuse.ΓÇª
  - 7. Agent State Machines ΓÇö Graphs, Nodes, Checkpoints — A ReAct loop written by hand is a while True. The same loop written as an explicit graph is something you can checkpoint, interrupt, branch, and time-travel through. The agent hasn't changed. The harness around it has.
  - 8. Agent Framework Tradeoffs ΓÇö Graph, Role, and Actor Orchestration — Every framework sells the same demo (research agent builds a report) and hides the same bug (state schema fights with the orchestration layer). Pick the framework whose abstractions match the shape of your problem; everything else is glue you write twice.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–5
- **Expected competencies:** completing “Agent Framework Tradeoffs ΓÇö Graph, Role, and Actor Orchestration” and the chapter's recorded takeaways.

## Course Progression Map

START
Chapter 1: Part 1 ΓÇö Chapters 1ΓÇô12
  ↓
Chapter 2: Part 2 ΓÇö Chapters 13ΓÇô24
  ↓
Chapter 3: Part 3 ΓÇö Chapters 25ΓÇô36
  ↓
Chapter 4: Part 4 ΓÇö Chapters 37ΓÇô48
  ↓
Chapter 5: Part 5 ΓÇö Chapters 49ΓÇô60
  ↓
Chapter 6: Part 6 ΓÇö Chapters 61ΓÇô68

END

## Practical Work

Worked examples, dry runs, practice problems and project work are embedded inside the lesson manuscripts themselves (the course was authored that way). Learners should type out and run every example, then attempt each exercise before reading its solution or recorded takeaways.

## Assessment Framework

Assessment is continuous and embedded: every lesson carries recorded learning objectives, key takeaways and — where the author provided them — self-assessment prompts. A chapter is mastered when a learner can explain its concepts in their own words and pass every lesson's self-check without looking back.

## Glossary Requirements

Important terminology must be explained in simple language the first time it appears. The lesson manuscripts already follow this rule (each chapter introduces and defines its own terms); future chapter generation must continue to explain every new term on first use.

## Learning Resources

- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.
- The provenance of this library is documented in `docs/COURSE_MIGRATION_MAP.md`.
- Always prefer official documentation for technical claims; never fabricate citations (see the course README's research policy).

## Scope Boundaries

This course teaches AI From Scratch: Volume 4 - Large Language Models as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at `../../README.md` and the master catalog at `docs/COURSE_CATALOG.md`) — do not duplicate their material here.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist and are non-empty;
- lesson numbering is sequential and matches this outline;
- every lesson keeps its original educational content intact (lossless policy);
- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).

> Chapter count: **6** (programme limit is 25 — within limit).
