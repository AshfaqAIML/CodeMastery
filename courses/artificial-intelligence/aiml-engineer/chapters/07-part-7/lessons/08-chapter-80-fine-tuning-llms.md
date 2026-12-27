---
lesson_id: AIML-ENGINEER-CH07-L08
title: "Fine-Tuning LLMs"
chapter_id: AIML-ENGINEER-CH07
course_id: AIML-ENGINEER
status: published
published: true
difficulty: "intermediate"
estimated_minutes: 42
order: 8
tags: "ai-ml-engineering-mastery-handbook"
original_slug: "chapter-80-fine-tuning-llms"
---

**Summary.** By the end of this chapter you will be able to:
**Prerequisites.** None recorded.

---

# Fine-Tuning LLMs

### Learning Objectives

By the end of this chapter you will be able to:

- Decide when to fine-tune versus use RAG or prompt engineering

- Explain supervised fine-tuning (SFT) and how it differs from pretraining

- Understand Parameter Efficient Fine-Tuning (PEFT) and why it dominates practical fine-tuning today

- Explain LoRA and QLoRA mathematically and practically

- Perform instruction tuning on a custom dataset

- Explain DPO (Direct Preference Optimization) and how it relates to RLHF

- Understand RLHF at a conceptual level

- Fine-tune a model using Unsloth and HuggingFace TRL

- Evaluate a model after fine-tuning

- Answer fine-tuning interview questions with full mathematical grounding

### Introduction

Prompt engineering (Chapter 73) and RAG (Chapter 76) can take a general-purpose LLM a remarkably long way — but there are limits to what you can achieve by changing only the input to a frozen model. When you need the model to reliably adopt a specific output format across thousands of edge cases, speak in a very particular domain vocabulary (legal, medical, internal company jargon), follow complex multi-step formatting rules without being reminded every time, or run cheaply at scale using a much smaller model that behaves like a larger one for your narrow task — you need to change the model's weights, not just its input. That is fine-tuning.

2026's GenAI engineering roles increasingly expect familiarity with efficient fine-tuning — not full pretraining-scale training runs, but techniques like LoRA and QLoRA that let a single consumer or prosumer GPU adapt a 7B-70B parameter model to a specific task in hours, not weeks. This chapter covers the full decision framework and technical toolkit: when to fine-tune, the mechanics of SFT, the PEFT methods (LoRA/QLoRA) that make fine-tuning practical, and the alignment techniques (RLHF, DPO) that shape model behavior beyond raw next-token prediction.

### When to Fine-Tune vs RAG vs Prompt Engineering

### The Decision Framework

These three techniques solve different problems and are frequently combined, not mutually exclusive.

PROMPT ENGINEERING          RAG                        FINE-TUNING
   (change the input)      (add external knowledge)    (change the weights)

Best for:                  Best for:                   Best for:
- Format/style control     - Up-to-date facts           - Consistent behavior/format
- Reasoning strategies      - Proprietary documents       at scale, no per-call prompt
  (CoT, few-shot)           - Facts too numerous          - Domain-specific style/tone
- Quick iteration             for context window          - Reducing per-call token cost
                            - Source attribution          - Teaching a NEW capability/skill
                                                             not expressible via prompting
                                                           - Smaller/cheaper model matching
                                                             a larger model's narrow-task quality

### A Practical Decision Checklist

```py
def recommend_approach(requirements: dict) -> str:
    """
    A simplified decision heuristic — real decisions usually combine
    multiple approaches (e.g., RAG + fine-tuning for style).
    """
    if requirements.get("needs_current_facts") or requirements.get("has_proprietary_docs"):
        if requirements.get("needs_consistent_output_format_at_scale"):
            return "RAG + Fine-tuning (retrieval for facts, fine-tuning for format/style)"
        return "RAG"
    
    if requirements.get("task_is_novel_or_unusual_format"):
        if requirements.get("prompt_engineering_already_tried_and_insufficient"):
            return "Fine-tuning (SFT or instruction tuning)"
        return "Try prompt engineering first (cheaper, faster iteration)"
    
    if requirements.get("needs_smaller_cheaper_model_matching_larger_model_quality"):
        return "Fine-tuning (distillation-style SFT on a smaller base model)"
    
    if requirements.get("output_needs_stylistic_consistency_across_thousands_of_calls"):
        return "Fine-tuning (reduces per-call prompt engineering overhead and token cost)"
    
    return "Prompt engineering (cheapest, fastest to iterate, no training infrastructure needed)"
```

### Why Fine-Tuning Is Often Over-Used (and Under-Used)

Over-used: teams reach for fine-tuning to "teach the model facts" — but fine-tuning is a poor mechanism for injecting large amounts of factual knowledge (it's expensive to update as facts change, doesn't provide source attribution, and models can still hallucinate fine-tuned facts). RAG is almost always better for this.

Under-used: teams stack increasingly elaborate few-shot examples and system prompt instructions into every single API call to force a consistent output format or tone, paying that token cost on every request — when a modest fine-tuning investment could bake that behavior into the model directly, reducing per-call cost and improving consistency.

The general rule: use RAG for knowledge, prompting for quick behavioral steering, and fine-tuning for durable behavioral/format changes you'd otherwise have to re-specify in every prompt.

### Supervised Fine-Tuning (SFT)

### What SFT Does

Supervised Fine-Tuning continues training a pretrained model on a labeled dataset of (input, desired output) pairs, using the same next-token-prediction objective as pretraining, but on curated, task-specific examples rather than raw internet text. This is how a base (pretrained) model becomes an instruction-following model — the same mechanism used to create the "chat" versions of open models like Llama.

PRETRAINING                          SFT
   ↓                                   ↓
Massive raw text corpus            Curated (instruction, response) pairs
Next-token prediction              Next-token prediction (same objective!)
Learns general language patterns   Learns to follow instructions, adopt
  and world knowledge                a specific format/persona/behavior
   ↓                                   ↓
"Base model" (completes text,      "Instruct model" (follows instructions,
 doesn't naturally follow            answers questions in a helpful,
 instructions well)                  consistent format)

### SFT Data Format

```py
# A typical SFT dataset — instruction/response pairs, often with a system prompt
sft_examples = [
    {
        "instruction": "Summarize the following support ticket in one sentence.",
        "input": "Customer states their monthly invoice shows a charge for a "
                  "plan they cancelled two months ago and wants a refund.",
        "output": "Customer is requesting a refund for a charge related to a "
                   "plan they cancelled two months prior."
    },
    {
        "instruction": "Classify the urgency of this support ticket as High, Medium, or Low.",
        "input": "I've been trying to reset my password for an hour and nothing works, "
                  "I need to submit a report in 20 minutes.",
        "output": "High"
    },
    # ... thousands more examples, ideally covering the full distribution
    # of inputs the model will see in production, including edge cases
]

# Converting to the standard chat-format training structure
def format_for_training(example, tokenizer):
    messages = [
        {"role": "system", "content": "You are a customer support assistant."},
        {"role": "user", "content": f"{example['instruction']}\n\n{example['input']}"},
        {"role": "assistant", "content": example["output"]}
    ]
    return tokenizer.apply_chat_template(messages, tokenize=False)
```

### The SFT Training Loop (Conceptual)

# Simplified conceptual view of SFT — in practice, use HuggingFace TRL's
# SFTTrainer (shown later in this chapter) rather than a raw loop

def sft_loss(model, batch, tokenizer):
    """
    Standard next-token prediction (cross-entropy) loss, computed ONLY
    over the assistant's response tokens — the instruction/input tokens
    are masked out of the loss so the model isn't penalized for not
    'predicting' the prompt, only for its response quality.
    """
    input_ids = batch["input_ids"]
    labels = batch["labels"]   # -100 for masked (prompt) tokens, actual token id otherwise
    
    outputs = model(input_ids=input_ids, labels=labels)
    return outputs.loss   # HuggingFace automatically ignores -100 labeled positions

# The critical detail: loss masking. Without masking the prompt tokens,
# the model would waste capacity learning to "predict" instructions
# it will always be GIVEN at inference time, rather than focusing
# entirely on producing good responses.

### Data Quality Over Data Quantity

SFT is far more sensitive to data quality than pretraining. A relatively small (hundreds to low thousands of examples), carefully curated, consistent, high-quality SFT dataset frequently outperforms a much larger but noisy or inconsistent one — this is the core finding behind papers like LIMA ("Less Is More for Alignment"), which showed strong instruction-following from just ~1,000 carefully curated examples.

### Parameter Efficient Fine-Tuning (PEFT)

### The Problem: Full Fine-Tuning Is Expensive

Full fine-tuning updates every parameter in the model. For a 7B parameter model, this means storing gradients and optimizer states (e.g., Adam's two moment estimates) for all 7 billion parameters — typically requiring 4-6x the model's base memory footprint just for training, putting even modest-sized models out of reach for a single consumer GPU.

```py
# Approximate memory math for full fine-tuning a 7B parameter model in fp16/bf16
model_params = 7_000_000_000
bytes_per_param_fp16 = 2

model_memory_gb = (model_params * bytes_per_param_fp16) / 1e9              # ~14 GB
gradient_memory_gb = (model_params * bytes_per_param_fp16) / 1e9           # ~14 GB
adam_optimizer_states_gb = (model_params * 4 * 2) / 1e9                     # ~56 GB (fp32 moments)

total_full_finetune_gb = model_memory_gb + gradient_memory_gb + adam_optimizer_states_gb
print(f"Approx. full fine-tuning memory: {total_full_finetune_gb:.0f} GB")
# ~84 GB — requires multiple high-end GPUs (e.g., multiple A100 80GB)
```

### The PEFT Solution: Freeze Most Weights, Train a Small Adapter

Parameter Efficient Fine-Tuning methods freeze the vast majority of the pretrained model's weights and introduce a small number of new, trainable parameters that adapt the model's behavior — dramatically reducing memory requirements (often training <1% of total parameters) while retaining most of full fine-tuning's quality on the target task.

FULL FINE-TUNING                     PEFT (e.g., LoRA)

All weights W trainable              Original weights W FROZEN
     ↓                                    ↓  (unchanged)
Update every parameter               Small adapter matrices trained
via gradient descent                 alongside frozen W, added at
     ↓                                inference: output = Wx + adapter(x)
Requires storing gradients/               ↓
optimizer states for ALL params      Requires gradients/optimizer states
                                      only for the small adapter — huge
                                      memory savings

### LoRA (Low-Rank Adaptation)

### The Core Insight

LoRA is based on the empirical observation that the change in weights needed to adapt a pretrained model to a new task tends to have a low "intrinsic rank" — meaning the update can be well-approximated by a much lower-dimensional representation than the full weight matrix.

### The Mathematics

For a pretrained weight matrix W₀ (frozen, shape d × k), instead of learning a full update ΔW (also d × k, extremely expensive), LoRA decomposes ΔW into the product of two much smaller matrices:

ΔW = B × A

Where:
  A has shape (r × k)   — initialized randomly (small Gaussian)
  B has shape (d × r)   — initialized to ZERO
  r (the "rank") << min(d, k)   — typically 4, 8, 16, 32, or 64

The forward pass becomes:

h = W₀x + ΔWx = W₀x + BAx

Since B is initialized to zero, ΔW = BA = 0 at the start of training, meaning the adapted model behaves identically to the original pretrained model before any training occurs — a clean, safe starting point.

### Parameter Count Comparison

```py
def lora_parameter_savings(d, k, rank):
    """
    Compares full fine-tuning parameter count vs LoRA parameter count
    for a single weight matrix of shape (d, k).
    """
    full_finetune_params = d * k
    lora_params = (d * rank) + (rank * k)   # B has d*r, A has r*k
    
    reduction_factor = full_finetune_params / lora_params
    
    return {
        "full_finetune_params": full_finetune_params,
        "lora_params": lora_params,
        "reduction_factor": reduction_factor
    }

# Example: a typical attention projection matrix in a 7B model
result = lora_parameter_savings(d=4096, k=4096, rank=8)
print(f"Full fine-tune params: {result['full_finetune_params']:,}")
print(f"LoRA params:           {result['lora_params']:,}")
print(f"Reduction factor:      {result['reduction_factor']:.1f}x")

# Full fine-tune params: 16,777,216
# LoRA params:           65,536
# Reduction factor:      256.0x
```

### Which Layers to Apply LoRA To

# LoRA is typically applied to the attention projection matrices
# (query, key, value, output projections), and sometimes the
# feed-forward layers, rather than every weight in the model

typical_lora_target_modules = [
    "q_proj",   # query projection
    "k_proj",   # key projection
    "v_proj",   # value projection
    "o_proj",   # output projection
    # Optionally also: "gate_proj", "up_proj", "down_proj" (feed-forward)
    # for higher-capacity adaptation at the cost of more trainable params
]

### LoRA Hyperparameters: Rank and Alpha

```py
# rank (r): controls the capacity of the adapter — higher rank means
# more expressive adaptation but more trainable parameters and higher
# risk of overfitting on small datasets. Common values: 4, 8, 16, 32, 64.

# alpha: a scaling factor applied to the LoRA update:
#   h = W₀x + (alpha/rank) * BAx
# Higher alpha increases the LoRA update's influence relative to the
# frozen base weights. A common heuristic is setting alpha = 2 * rank.

lora_config_example = {
    "r": 16,                    # rank
    "lora_alpha": 32,            # scaling factor (2x rank, common heuristic)
    "lora_dropout": 0.05,        # regularization on the adapter
    "target_modules": ["q_proj", "k_proj", "v_proj", "o_proj"],
    "bias": "none",              # typically don't adapt bias terms
    "task_type": "CAUSAL_LM"
}
```

### Implementing LoRA with HuggingFace PEFT

from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import LoraConfig, get_peft_model, TaskType

model_name = "meta-llama/Llama-3.1-8B"
model = AutoModelForCausalLM.from_pretrained(model_name, torch_dtype="bfloat16")
tokenizer = AutoTokenizer.from_pretrained(model_name)

lora_config = LoraConfig(
    r=16,
    lora_alpha=32,
    lora_dropout=0.05,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    bias="none",
    task_type=TaskType.CAUSAL_LM
)

# Wraps the model — freezes original weights, injects trainable LoRA adapters
peft_model = get_peft_model(model, lora_config)

peft_model.print_trainable_parameters()
# Output example: trainable params: 8,388,608 || all params: 8,038,000,000 || trainable%: 0.10%

### QLoRA (Quantized LoRA)

### The Additional Insight: Quantize the Frozen Base Model

QLoRA extends LoRA by quantizing the frozen base model's weights to 4-bit precision (instead of the usual 16-bit), while keeping the small trainable LoRA adapters in higher precision (typically bfloat16). Since the base model weights are frozen anyway (no gradients needed for them), storing them at drastically reduced precision saves enormous memory with minimal quality loss — the adapters, where the actual learning happens, retain full precision.

LoRA:                                QLoRA:

Base model: bf16 (frozen)            Base model: 4-bit NF4 quantized (frozen)
LoRA adapters: bf16 (trainable)      LoRA adapters: bf16 (trainable)

Memory: ~2 bytes/param for base      Memory: ~0.5 bytes/param for base
        + small adapter overhead             + small adapter overhead

### Key QLoRA Innovations

4-bit NormalFloat (NF4) quantization — a quantization data type specifically optimized for the roughly-normal distribution of neural network weights, achieving better accuracy than naive 4-bit quantization schemes at the same bit width.

Double quantization — quantizing the quantization constants themselves (a second, smaller round of quantization on the scaling factors used in the first quantization pass), squeezing out additional memory savings with negligible further accuracy loss.

Paged optimizers — using NVIDIA unified memory to automatically page optimizer states between GPU and CPU memory when GPU memory is momentarily exceeded (e.g., during a memory usage spike), preventing out-of-memory crashes without manual intervention.

### Memory Savings in Practice

```py
def qlora_memory_estimate(model_params_billions, lora_rank=16, num_target_modules=4,
                            hidden_dim=4096):
    """Rough memory estimate comparing full fine-tune, LoRA, and QLoRA"""
    params = model_params_billions * 1e9
    
    full_finetune_gb = (params * 2 + params * 2 + params * 8) / 1e9  # weights+grad+adam(fp32)
    
    lora_base_gb = (params * 2) / 1e9   # bf16 base weights, frozen (no grad/optimizer needed)
    lora_adapter_params = num_target_modules * 2 * hidden_dim * lora_rank  # rough estimate
    lora_adapter_gb = (lora_adapter_params * 2 * 4) / 1e9  # bf16 weights+grad+adam(~2x)
    lora_total_gb = lora_base_gb + lora_adapter_gb
    
    qlora_base_gb = (params * 0.5) / 1e9   # 4-bit quantized, frozen
    qlora_total_gb = qlora_base_gb + lora_adapter_gb   # adapters still bf16
    
    return {
        "full_finetune_gb": round(full_finetune_gb, 1),
        "lora_gb": round(lora_total_gb, 1),
        "qlora_gb": round(qlora_total_gb, 1)
    }

estimate = qlora_memory_estimate(model_params_billions=7)
print(estimate)
# Approximate: full_finetune ~84GB, lora ~15GB, qlora ~4-5GB
# QLoRA makes 7B fine-tuning feasible on a single consumer 24GB GPU,
# and even 70B models feasible on a single 48GB professional GPU
```

### Implementing QLoRA

from transformers import AutoModelForCausalLM, BitsAndBytesConfig
from peft import LoraConfig, get_peft_model, prepare_model_for_kbit_training
import torch

# Configure 4-bit quantization (NF4 + double quantization)
bnb_config = BitsAndBytesConfig(
    load_in_4bit=True,
    bnb_4bit_quant_type="nf4",
    bnb_4bit_compute_dtype=torch.bfloat16,   # computation still in bf16 for accuracy
    bnb_4bit_use_double_quant=True            # double quantization for extra savings
)

model = AutoModelForCausalLM.from_pretrained(
    "meta-llama/Llama-3.1-8B",
    quantization_config=bnb_config,
    device_map="auto"
)

# Prepares the quantized model for training (handles gradient checkpointing,
# ensures certain layers stay in higher precision for stability)
model = prepare_model_for_kbit_training(model)

lora_config = LoraConfig(
    r=16,
    lora_alpha=32,
    lora_dropout=0.05,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    bias="none",
    task_type="CAUSAL_LM"
)

qlora_model = get_peft_model(model, lora_config)
qlora_model.print_trainable_parameters()

### Instruction Tuning

### What Makes Instruction Tuning Distinct

Instruction tuning is SFT specifically focused on teaching a model to follow diverse natural language instructions across many different task types (not just one narrow task) — summarization, classification, extraction, translation, question answering — all phrased as instructions, so the model generalizes to following new, unseen instruction phrasings at inference time, rather than just memorizing one task's pattern.

```py
# An instruction tuning dataset spans MANY task types, all in instruction format,
# unlike a narrow SFT dataset focused on one specific task

instruction_tuning_examples = [
    {"instruction": "Translate the following sentence to French.",
     "input": "The weather is beautiful today.",
     "output": "Le temps est magnifique aujourd'hui."},
    
    {"instruction": "Extract all email addresses from the following text.",
     "input": "Contact john@example.com or the backup admin@company.org for help.",
     "output": "john@example.com, admin@company.org"},
    
    {"instruction": "Write a haiku about the given topic.",
     "input": "autumn leaves",
     "output": "Crimson leaves falling\nWhispering across the ground\nAutumn's quiet song"},
    
    {"instruction": "Determine if the following statement is a fact or an opinion.",
     "input": "Chocolate ice cream is the best flavor.",
     "output": "Opinion"},
    # ... covering dozens to hundreds of distinct task types for broad generalization
]
```

### Why Instruction Diversity Matters More Than Volume

A model instruction-tuned on 50 diverse task types with 20 examples each (1,000 total examples) typically generalizes to new, unseen instructions far better than a model trained on 1,000 examples of a single task type — because the model learns the general pattern of "read an instruction, understand what's being asked, produce an appropriate response" rather than memorizing one task's specific input/output mapping.

### DPO (Direct Preference Optimization)

### The Problem DPO Solves

After SFT, a model can follow instructions but may still produce responses that are technically correct yet not what humans actually prefer — too verbose, too terse, oddly phrased, or subtly unhelpful in ways hard to specify as an explicit instruction. Preference alignment techniques train the model using human judgments of which of two responses is better, rather than a single "correct" target response.

### From RLHF to DPO: What Changed

The traditional approach (RLHF, detailed next) trains a separate reward model on preference data, then uses reinforcement learning (typically PPO) to optimize the policy against that reward model — a complex, often unstable, multi-stage pipeline. DPO reformulates the same underlying objective as a single, direct supervised loss on preference pairs, entirely avoiding the separate reward model and the reinforcement learning loop.

### The DPO Objective

Given a preference pair (prompt x, preferred response y_w, rejected response y_l), DPO's loss is:

L_DPO = -log σ( β * [log(π_θ(y_w|x)/π_ref(y_w|x)) - log(π_θ(y_l|x)/π_ref(y_l|x))] )

Where:
  π_θ    = the model being trained (policy)
  π_ref  = a frozen reference model (typically the SFT model before DPO)
  β      = a temperature parameter controlling how strongly to diverge from π_ref
  σ      = the sigmoid function

Intuition: this loss increases the model's relative probability of the preferred response y_w over the rejected response y_l, compared to how the frozen reference model would have scored them — directly optimizing for human preference without ever needing an explicit reward model or RL training loop.

# Simplified conceptual DPO loss computation (not production code —
# real implementations use HuggingFace TRL's DPOTrainer, shown below)

import torch
import torch.nn.functional as F

def dpo_loss(policy_chosen_logps, policy_rejected_logps,
             ref_chosen_logps, ref_rejected_logps, beta=0.1):
    """
    policy_*_logps: log probabilities the model being trained assigns
                     to the chosen/rejected responses
    ref_*_logps: log probabilities the frozen reference model assigns
                  to the same responses
    """
    policy_logratios = policy_chosen_logps - policy_rejected_logps
    ref_logratios = ref_chosen_logps - ref_rejected_logps
    
    logits = beta * (policy_logratios - ref_logratios)
    loss = -F.logsigmoid(logits).mean()
    
    return loss

### Preference Dataset Format

```py
dpo_dataset_examples = [
    {
        "prompt": "Explain how neural networks learn.",
        "chosen": "Neural networks learn by adjusting their internal weights "
                   "based on the error between their predictions and the actual "
                   "targets, using a process called backpropagation combined "
                   "with gradient descent...",
        "rejected": "Neural networks learn stuff by doing math and getting better "
                     "over time through training on data until they work good."
    },
    # Preference data is often collected by: (1) generating multiple candidate
    # responses from a model, (2) having human annotators (or an LLM-as-judge,
    # covered in Chapter 83) rank or pairwise-compare them
]
```

### Implementing DPO with HuggingFace TRL

from trl import DPOTrainer, DPOConfig
from transformers import AutoModelForCausalLM, AutoTokenizer
from datasets import Dataset

model_name = "your-sft-finetuned-model"
model = AutoModelForCausalLM.from_pretrained(model_name)
ref_model = AutoModelForCausalLM.from_pretrained(model_name)  # frozen reference
tokenizer = AutoTokenizer.from_pretrained(model_name)

dpo_dataset = Dataset.from_list(dpo_dataset_examples)

dpo_config = DPOConfig(
    output_dir="./dpo_output",
    per_device_train_batch_size=2,
    gradient_accumulation_steps=8,
    learning_rate=5e-6,          # notably lower LR than typical SFT
    num_train_epochs=1,
    beta=0.1,                     # DPO temperature parameter
    logging_steps=10
)

dpo_trainer = DPOTrainer(
    model=model,
    ref_model=ref_model,
    args=dpo_config,
    train_dataset=dpo_dataset,
    tokenizer=tokenizer
)

# dpo_trainer.train()

### RLHF Overview

### The Three-Stage RLHF Pipeline

RLHF (Reinforcement Learning from Human Feedback) is the original technique (used to align models like the early InstructGPT/ChatGPT) that DPO was designed to simplify. It proceeds in three stages:

STAGE 1: Supervised Fine-Tuning (SFT)
   Pretrained model + curated instruction/response examples
   → produces an SFT model that follows instructions reasonably well

STAGE 2: Reward Model Training
   Generate multiple responses to the same prompts using the SFT model
   → humans rank/compare these responses (which is better?)
   → train a separate "reward model" to predict human preference scores
     from a (prompt, response) pair

STAGE 3: RL Fine-Tuning (typically PPO)
   Use the reward model to score responses generated by the policy
   (the model being trained) during an RL loop
   → update the policy to maximize expected reward, while a KL-divergence
     penalty keeps it from drifting too far from the SFT model (preventing
     "reward hacking" — degenerate outputs that fool the reward model
     without being genuinely good)
 # Conceptual RLHF reward model training (simplified)

def reward_model_loss(reward_model, prompt, chosen_response, rejected_response):
    """
    The reward model learns to score the chosen response higher than
    the rejected response — trained on the same kind of preference
    pairs DPO uses, but producing a standalone scalar reward function
    rather than directly updating the policy.
    """
    chosen_reward = reward_model(prompt, chosen_response)
    rejected_reward = reward_model(prompt, rejected_response)
    
    loss = -torch.log(torch.sigmoid(chosen_reward - rejected_reward)).mean()
    return loss

# Conceptual PPO objective (Stage 3) — the policy is updated to maximize
# reward_model(response) while a KL penalty keeps it near the SFT reference:
#
# objective = E[ reward_model(x, y) ] - β_kl * KL(π_θ(y|x) || π_SFT(y|x))

### Why DPO Has Largely Replaced RLHF/PPO in Practice

Simplicity — DPO eliminates the need to train and maintain a separate reward model, and eliminates the RL training loop (PPO) entirely, replacing both with a single supervised loss computed directly on preference pairs.

Stability — PPO-based RLHF is notoriously sensitive to hyperparameters and prone to instability/reward hacking; DPO's supervised objective is far more stable and reproducible.

Compute cost — RLHF requires holding the policy model, the reference model, the reward model, and (in some variants) a value model simultaneously in memory during training; DPO only requires the policy and a frozen reference model.

When RLHF/PPO still matters: RLHF remains relevant to understand conceptually (it's foundational to how instruction-following LLMs were first aligned, and interviewers frequently probe understanding of it), and some frontier labs still use RL-based methods (sometimes hybridized with DPO-style objectives) for more complex alignment goals beyond simple pairwise preference, such as optimizing for multi-turn conversation quality or safety objectives that are harder to express as static preference pairs.

### Fine-Tuning with Unsloth

Unsloth is a library specifically optimized for fast, memory-efficient LoRA/QLoRA fine-tuning, achieving significant speedups (often 2-5x) and memory reductions over standard HuggingFace PEFT + Transformers workflows through custom CUDA kernels and careful memory management — a popular choice for fine-tuning on limited hardware (single consumer GPUs, free-tier Colab).

from unsloth import FastLanguageModel
import torch

max_seq_length = 2048

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/llama-3.1-8b-bnb-4bit",   # pre-quantized for speed
    max_seq_length=max_seq_length,
    dtype=None,          # auto-detected
    load_in_4bit=True,   # QLoRA-style quantization
)

model = FastLanguageModel.get_peft_model(
    model,
    r=16,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                     "gate_proj", "up_proj", "down_proj"],
    lora_alpha=16,
    lora_dropout=0,          # Unsloth is optimized for dropout=0
    bias="none",
    use_gradient_checkpointing="unsloth",   # Unsloth's optimized checkpointing
    random_state=42
)

from trl import SFTTrainer
from transformers import TrainingArguments

trainer = SFTTrainer(
    model=model,
    tokenizer=tokenizer,
    train_dataset=your_formatted_dataset,
    dataset_text_field="text",
    max_seq_length=max_seq_length,
    args=TrainingArguments(
        per_device_train_batch_size=2,
        gradient_accumulation_steps=4,
        warmup_steps=10,
        num_train_epochs=3,
        learning_rate=2e-4,
        fp16=not torch.cuda.is_bf16_supported(),
        bf16=torch.cuda.is_bf16_supported(),
        logging_steps=1,
        output_dir="outputs",
    )
)

# trainer.train()

# Unsloth also provides fast merged-model export for deployment:
# model.save_pretrained_merged("final_model", tokenizer, save_method="merged_16bit")

### Fine-Tuning with HuggingFace TRL

TRL (Transformer Reinforcement Learning) is HuggingFace's library providing trainer classes for the full alignment pipeline: SFTTrainer, DPOTrainer (shown above), RewardTrainer, and PPOTrainer — the standard, most widely-adopted toolkit for these workflows outside of Unsloth's speed-optimized niche.

from trl import SFTTrainer, SFTConfig
from transformers import AutoModelForCausalLM, AutoTokenizer
from peft import LoraConfig
from datasets import load_dataset

model_name = "meta-llama/Llama-3.1-8B"
model = AutoModelForCausalLM.from_pretrained(model_name, torch_dtype="bfloat16")
tokenizer = AutoTokenizer.from_pretrained(model_name)
tokenizer.pad_token = tokenizer.eos_token

dataset = load_dataset("your_dataset_name", split="train")

lora_config = LoraConfig(
    r=16, lora_alpha=32, lora_dropout=0.05,
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj"],
    task_type="CAUSAL_LM"
)

sft_config = SFTConfig(
    output_dir="./sft_output",
    per_device_train_batch_size=4,
    gradient_accumulation_steps=4,
    num_train_epochs=3,
    learning_rate=2e-4,
    logging_steps=10,
    save_strategy="epoch",
    max_seq_length=2048,
    packing=True,   # packs multiple short examples into one sequence for efficiency
)

trainer = SFTTrainer(
    model=model,
    args=sft_config,
    train_dataset=dataset,
    peft_config=lora_config,
    tokenizer=tokenizer,
)

# trainer.train()
# trainer.save_model("./final_lora_adapter")

### Merging LoRA Adapters for Deployment

from peft import PeftModel

base_model = AutoModelForCausalLM.from_pretrained(model_name, torch_dtype="bfloat16")
peft_model = PeftModel.from_pretrained(base_model, "./final_lora_adapter")

# Merges the LoRA adapter weights directly into the base model weights,
# producing a standalone model with NO inference-time overhead from
# the adapter mechanism — important for production serving latency
merged_model = peft_model.merge_and_unload()
merged_model.save_pretrained("./merged_final_model")

# Alternative: keep adapters unmerged and load them dynamically —
# useful when serving multiple fine-tuned "personalities" from one
# base model (swap adapters per request instead of loading N full models)

### Evaluation after Fine-Tuning

### Why Evaluation Is Non-Optional

Fine-tuning can silently degrade capabilities the training data didn't cover — a phenomenon sometimes called catastrophic forgetting at a task level, where a model fine-tuned heavily on narrow customer-support-style responses might become noticeably worse at general reasoning or coding tasks it previously handled well. Evaluation must check both task-specific improvement and general capability regression.

```py
def evaluate_finetuned_model(model, tokenizer, task_specific_test_set,
                               general_capability_test_set):
    """
    Evaluates a fine-tuned model along two axes:
    1. Did it improve on the target task?
    2. Did it regress on general capabilities it should retain?
    """
    task_specific_scores = []
    for example in task_specific_test_set:
        prediction = generate_response(model, tokenizer, example["input"])
        score = compute_task_metric(prediction, example["expected_output"])
        task_specific_scores.append(score)
    
    general_capability_scores = []
    for example in general_capability_test_set:
        prediction = generate_response(model, tokenizer, example["input"])
        score = compute_task_metric(prediction, example["expected_output"])
        general_capability_scores.append(score)
    
    return {
        "task_specific_avg_score": sum(task_specific_scores) / len(task_specific_scores),
        "general_capability_avg_score": sum(general_capability_scores) / len(general_capability_scores),
        "regression_flag": (sum(general_capability_scores) / len(general_capability_scores)) < 0.85
        # Flag if general capability dropped below 85% of pre-fine-tuning baseline
    }

def generate_response(model, tokenizer, prompt):
    inputs = tokenizer(prompt, return_tensors="pt").to(model.device)
    outputs = model.generate(**inputs, max_new_tokens=256)
    return tokenizer.decode(outputs[0], skip_special_tokens=True)

def compute_task_metric(prediction, expected):
    # Placeholder — real implementations use task-appropriate metrics
    # (exact match, ROUGE, an LLM-as-judge, etc. — covered in Chapter 83)
    return 1.0 if expected.lower() in prediction.lower() else 0.0
```

### Comparing Before/After with A/B-style Evaluation

```py
def compare_base_vs_finetuned(base_model, finetuned_model, tokenizer, test_prompts):
    """
    Side-by-side comparison — often paired with an LLM-as-judge
    (Chapter 83) to score which response is better, rather than
    relying on a single automated metric alone.
    """
    comparisons = []
    for prompt in test_prompts:
        base_response = generate_response(base_model, tokenizer, prompt)
        finetuned_response = generate_response(finetuned_model, tokenizer, prompt)
        comparisons.append({
            "prompt": prompt,
            "base_response": base_response,
            "finetuned_response": finetuned_response
        })
    return comparisons
```

### Real-World Applications in AI/ML

Domain-specific customer support models — companies fine-tune smaller open models on their historical support tickets to produce a model that responds in their exact tone, references their specific product terminology correctly, and follows their formatting conventions, at a fraction of the per-call cost of a large frontier model with an elaborate system prompt.

Code generation for internal frameworks — fine-tuning a coding model on a company's internal libraries and conventions produces suggestions that use the company's actual patterns rather than generic public idioms.

Structured extraction at scale — fine-tuning a smaller model to reliably extract a fixed schema (e.g., invoice fields, medical record fields) from documents is often cheaper and more reliable at high volume than repeatedly prompting a larger general-purpose model.

Style/persona-consistent content generation — media and marketing companies fine-tune models on their brand voice and past content to produce on-brand drafts without needing an elaborate style guide in every prompt.

Preference-aligned assistants — DPO is used throughout the industry (and by frontier labs) to align models toward being more helpful, more concise where appropriate, and better calibrated to what users actually prefer, beyond what raw instruction-following SFT achieves alone.

### Common Mistakes

Fine-tuning to inject facts instead of using RAG. This produces a model that has "absorbed" some fact patterns unreliably (with no source attribution and no easy update path when the fact changes) rather than a system that reliably retrieves and cites current, correct information.

Using a learning rate suited to pretraining. Fine-tuning (especially DPO) requires much lower learning rates than pretraining from scratch; using too high a rate can catastrophically destroy the pretrained model's general capabilities in a few steps.

Not masking the prompt/instruction tokens from the loss. Without loss masking, the model wastes capacity learning to predict input text it will always be given at inference time, diluting focus from response quality.

Evaluating only on the fine-tuning task, ignoring general capability regression. A model that improves dramatically on the target task while silently losing general reasoning or safety behaviors is often a net negative for a production deployment.

Choosing LoRA rank without justification. Using a very high rank "to be safe" wastes memory/compute without proportional quality gains for most tasks; using too low a rank can underfit tasks that genuinely need more adaptation capacity. Start with a common default (8-16) and adjust based on validation performance.

Skipping a held-out preference/instruction test set entirely disjoint from training data. Evaluating on data too similar to the training distribution overstates true generalization to production traffic.

### Interview Questions

### Beginner Level

What is the difference between pretraining and fine-tuning?

Pretraining trains a model from scratch (or from randomly initialized weights) on a massive, general corpus of text using next-token prediction, teaching it broad language patterns and world knowledge — this is extremely compute-intensive and typically only done by large labs. Fine-tuning continues training an already-pretrained model on a smaller, curated, task-specific dataset, adapting its existing knowledge and behavior toward a specific task, format, or domain — far less compute-intensive since it builds on pretraining rather than starting from nothing.

What problem does PEFT (Parameter Efficient Fine-Tuning) solve?

Full fine-tuning requires updating and storing gradients/optimizer states for every parameter in a model, which for models with billions of parameters requires far more memory than most available hardware provides (often 4-6x the model's base size). PEFT methods like LoRA freeze the vast majority of the pretrained weights and introduce a small number of new trainable parameters (often less than 1% of the total), dramatically reducing the memory required for fine-tuning while retaining most of full fine-tuning's quality on the target task.

Why would you choose RAG over fine-tuning to give a model access to your company's product documentation?

RAG retrieves relevant documentation at query time and provides it as context, meaning the model always has access to current information (updating the documentation just means updating the retrieval index, not retraining), and the response can cite exactly which document it drew from. Fine-tuning would instead bake facts into the model's weights, which is expensive to update whenever documentation changes, provides no source attribution, and doesn't reliably prevent the model from still hallucinating details not actually in the fine-tuning data — for knowledge-injection use cases, RAG is almost always the better-suited technique.

### Intermediate Level

Explain how LoRA works mathematically, and why initializing matrix B to zero matters.

LoRA freezes the pretrained weight matrix W₀ and approximates the necessary weight update ΔW as the product of two much smaller low-rank matrices, B (shape d×r) and A (shape r×k), where the rank r is much smaller than the original dimensions. The forward pass becomes h = W₀x + BAx. Initializing B to zero (while A is randomly initialized) ensures that ΔW = BA = 0 at the very start of training, meaning the LoRA-adapted model behaves identically to the original pretrained model before any training has occurred — providing a safe, non-disruptive starting point rather than an arbitrary random perturbation to the model's behavior on step one.

What does QLoRA add on top of standard LoRA, and why does this matter for accessibility?

QLoRA additionally quantizes the frozen base model's weights to 4-bit precision (using a specialized NF4 data type suited to the roughly-normal distribution of neural network weights, plus double quantization of the quantization constants themselves), while keeping the small trainable LoRA adapters in higher precision (typically bfloat16) since that's where actual learning happens. Because the base weights are frozen and never need gradients, storing them at 4-bit rather than 16-bit precision saves roughly 4x the memory for the (much larger) base model portion, with minimal quality loss. This makes fine-tuning models in the 7B-70B parameter range feasible on a single consumer or prosumer GPU rather than requiring multiple high-end data-center GPUs, substantially democratizing access to fine-tuning.

Why does DPO avoid the need for a separate reward model and an RL training loop, and what does it optimize instead?

RLHF's standard pipeline trains a separate reward model to score responses based on human preference data, then uses reinforcement learning (typically PPO) to update the policy model to maximize that reward, subject to a KL-divergence penalty keeping it near a reference model — a complex, multi-stage, often unstable process. DPO shows that this same underlying alignment objective can be reformulated as a direct, closed-form supervised loss computed directly on preference pairs (prompt, chosen response, rejected response), comparing how much more the policy model (relative to a frozen reference model) prefers the chosen response over the rejected one. This eliminates the need to ever train a standalone reward model or run an RL loop, replacing both with ordinary supervised fine-tuning-style optimization — substantially simpler, more stable, and less compute-intensive while targeting the same alignment goal.

### Advanced Level

Derive intuitively why a low-rank approximation of the weight update ΔW is a reasonable modeling assumption, and what this implies about which tasks LoRA is well or poorly suited for.

The core empirical premise (supported by the original LoRA paper's analysis) is that the change needed to adapt a large pretrained model to a new but related task tends to lie in a much lower-dimensional subspace than the full parameter space would suggest — intuitively, adapting a model's behavior for a new task rarely requires it to "relearn" its fundamental language understanding from scratch, but rather to adjust a comparatively small set of task-relevant directions in its representation space. This implies LoRA is well-suited for tasks that are adaptations of what the pretrained model can already largely do (format changes, style/persona shifts, narrower-domain versions of a broad capability) — but may be poorly suited (or require a much higher rank, eroding its efficiency advantage) for teaching a model a genuinely novel capability with little relationship to anything in its pretraining, since such a change might not actually be well-approximated by a low-rank update at all.

Explain the mechanism by which the KL-divergence penalty in RLHF (and analogously, the reference model term in DPO) prevents "reward hacking," and why removing it entirely would be problematic.

In RLHF's PPO stage, the policy is optimized to maximize the reward model's score, but a reward model is only an imperfect proxy for true human preference — if optimized against with no constraint, the policy can find degenerate outputs that the reward model scores highly (exploiting quirks or blind spots in what the reward model actually learned to reward) without being genuinely good responses by human standards, a failure mode called reward hacking. The KL-divergence penalty term explicitly constrains the policy from drifting too far from the reference (SFT) model's distribution over responses, keeping the optimization within a region where the reward model's judgments remain reasonably trustworthy, at the cost of not fully maximizing raw reward. DPO's objective structurally encodes an analogous constraint: its loss is expressed in terms of log-ratios relative to the frozen reference model (not absolute preference scores), meaning the optimization is implicitly always regularized toward staying close to the reference model's behavior, achieving a similar reward-hacking-resistant effect without an explicitly separate reward model or tunable KL coefficient to add during a second training stage (though DPO's beta parameter still controls the strength of this implicit regularization).

A team fine-tunes a 7B model with QLoRA on a narrow customer-support dataset and observes strong improvement on their support-ticket test set but a measurable drop in the model's general coding ability, which it previously handled reasonably well. Diagnose likely causes and propose fixes.

This is a classic instance of task-level catastrophic forgetting: heavy, narrow fine-tuning on one distribution can degrade capabilities the fine-tuning data never reinforced, especially if training ran for many epochs at a relatively high learning rate, allowing the adapted weights to drift further from the base model's original behavior than necessary for the target task gain. Likely contributing causes include: too high a learning rate or too many training epochs for the given LoRA rank (overfitting narrowly to the support-ticket distribution), a LoRA configuration that includes the feed-forward layers (gate_proj/up_proj/down_proj) in addition to attention projections, giving the adapter more capacity to overwrite general-purpose behavior than a narrower target-module set would, and/or a training set that is not diverse enough in format/task-type, causing the model to overfit stylistically in a way that bleeds into unrelated capabilities. Fixes to try, roughly in order of first things to attempt: lower the learning rate and/or reduce epochs while monitoring the general-capability eval set (not just the task-specific one) during training to catch regression early; reduce LoRA rank or restrict target modules back to attention-only projections to constrain adapter capacity; mix a modest amount of general-instruction-following data into the fine-tuning set alongside the narrow support-ticket data (a common practice to preserve broad capability while still shifting behavior toward the target task); and, if regression persists, consider whether the actual production need justifies fine-tuning at all versus achieving the desired support-ticket behavior via a well-engineered system prompt plus RAG on top of the unmodified base model, avoiding this trade-off entirely.

### Practical Exercises

Exercise 1: Using the lora_parameter_savings function from this chapter, compute the parameter reduction factor for rank values of 4, 8, 16, 32, and 64 on a 4096×4096 weight matrix. Plot reduction factor vs. rank and discuss the diminishing-returns trade-off.

Exercise 2: Write a small instruction-tuning dataset (at least 20 examples) spanning at least 5 distinct task types (e.g., classification, extraction, translation, summarization, rewriting) in the format shown in this chapter. Explain why you chose this particular mix of task types.

Exercise 3: Using HuggingFace PEFT (or pseudocode if you don't have GPU access), configure a LoraConfig for a hypothetical customer-support fine-tuning task, justifying your choice of rank, alpha, and target modules.

Exercise 4: Construct 10 preference pairs (prompt, chosen, rejected) for a task of your choice (e.g., "explain a technical concept concisely" vs. "explain it with unnecessary jargon and length"). Explain what specific quality dimension each pair is meant to teach the model to prefer.

Exercise 5: Design an evaluation plan (not code — a written plan) for a model fine-tuned on legal document summarization, including: what task-specific metric(s) you'd use, what general-capability regression tests you'd run alongside it, and what threshold would make you reject the fine-tuned model despite task-specific improvement.

### Mini Project: LoRA Fine-Tuning Pipeline for Domain-Specific Q&A

```py
# lora_finetuning_pipeline.py
# A complete (runnable with appropriate hardware/dependencies) pipeline:
# dataset preparation -> QLoRA fine-tuning -> evaluation -> merge for deployment

import json
from dataclasses import dataclass

@dataclass
class FineTuningConfig:
    base_model_name: str = "meta-llama/Llama-3.1-8B"
    lora_rank: int = 16
    lora_alpha: int = 32
    lora_dropout: float = 0.05
    target_modules: tuple = ("q_proj", "k_proj", "v_proj", "o_proj")
    learning_rate: float = 2e-4
    num_epochs: int = 3
    batch_size: int = 4
    gradient_accumulation_steps: int = 4
    max_seq_length: int = 1024
    output_dir: str = "./domain_qa_lora"


def prepare_dataset(raw_qa_pairs: list, tokenizer) -> list:
    """
    Converts raw (question, answer) pairs into the chat-formatted,
    loss-masked training format expected by SFTTrainer.
    """
    formatted = []
    for pair in raw_qa_pairs:
        messages = [
            {"role": "system", "content": "You are a domain expert assistant. "
                                            "Answer questions accurately and concisely "
                                            "based on your specialized knowledge."},
            {"role": "user", "content": pair["question"]},
            {"role": "assistant", "content": pair["answer"]}
        ]
        text = tokenizer.apply_chat_template(messages, tokenize=False)
        formatted.append({"text": text})
    return formatted


def build_lora_config(config: FineTuningConfig):
    from peft import LoraConfig, TaskType
    return LoraConfig(
        r=config.lora_rank,
        lora_alpha=config.lora_alpha,
        lora_dropout=config.lora_dropout,
        target_modules=list(config.target_modules),
        bias="none",
        task_type=TaskType.CAUSAL_LM
    )


def run_finetuning(config: FineTuningConfig, train_dataset, eval_dataset=None):
    from transformers import AutoModelForCausalLM, AutoTokenizer, BitsAndBytesConfig
    from peft import prepare_model_for_kbit_training, get_peft_model
    from trl import SFTTrainer, SFTConfig
    import torch

    bnb_config = BitsAndBytesConfig(
        load_in_4bit=True,
        bnb_4bit_quant_type="nf4",
        bnb_4bit_compute_dtype=torch.bfloat16,
        bnb_4bit_use_double_quant=True
    )

    tokenizer = AutoTokenizer.from_pretrained(config.base_model_name)
    tokenizer.pad_token = tokenizer.eos_token

    model = AutoModelForCausalLM.from_pretrained(
        config.base_model_name,
        quantization_config=bnb_config,
        device_map="auto"
    )
    model = prepare_model_for_kbit_training(model)
    peft_model = get_peft_model(model, build_lora_config(config))
    peft_model.print_trainable_parameters()

    sft_config = SFTConfig(
        output_dir=config.output_dir,
        per_device_train_batch_size=config.batch_size,
        gradient_accumulation_steps=config.gradient_accumulation_steps,
        num_train_epochs=config.num_epochs,
        learning_rate=config.learning_rate,
        max_seq_length=config.max_seq_length,
        logging_steps=10,
        save_strategy="epoch",
        eval_strategy="epoch" if eval_dataset else "no",
        bf16=True,
    )

    trainer = SFTTrainer(
        model=peft_model,
        args=sft_config,
        train_dataset=train_dataset,
        eval_dataset=eval_dataset,
        tokenizer=tokenizer,
    )

    trainer.train()
    trainer.save_model(config.output_dir)
    return peft_model, tokenizer


def evaluate_and_merge(config: FineTuningConfig, test_questions: list):
    from transformers import AutoModelForCausalLM, AutoTokenizer
    from peft import PeftModel

    base_model = AutoModelForCausalLM.from_pretrained(
        config.base_model_name, torch_dtype="bfloat16"
    )
    tokenizer = AutoTokenizer.from_pretrained(config.base_model_name)
    peft_model = PeftModel.from_pretrained(base_model, config.output_dir)

    print("\n--- Sample generations from fine-tuned model ---")
    for question in test_questions:
        inputs = tokenizer(question, return_tensors="pt")
        outputs = peft_model.generate(**inputs, max_new_tokens=200)
        response = tokenizer.decode(outputs[0], skip_special_tokens=True)
        print(f"\nQ: {question}\nA: {response}")

    print("\nMerging LoRA adapter into base model for deployment...")
    merged_model = peft_model.merge_and_unload()
    merged_model.save_pretrained(f"{config.output_dir}_merged")
    tokenizer.save_pretrained(f"{config.output_dir}_merged")
    print(f"Merged model saved to {config.output_dir}_merged")


if __name__ == "__main__":
    # Example domain: internal HR policy Q&A
    raw_qa_pairs = [
        {"question": "How many vacation days do full-time employees get per year?",
         "answer": "Full-time employees accrue 20 vacation days per year, "
                    "prorated for their first year based on start date."},
        {"question": "What is the process for requesting parental leave?",
         "answer": "Submit a parental leave request through the HR portal at least "
                    "30 days before the expected leave date, along with supporting "
                    "documentation. HR will confirm eligibility within 5 business days."},
        # ... realistically, hundreds of curated examples covering the actual
        # distribution of questions employees ask
    ]

    config = FineTuningConfig(
        base_model_name="meta-llama/Llama-3.1-8B",
        lora_rank=16,
        num_epochs=3
    )

    print("Pipeline configured. Steps to run (require GPU + dependencies installed):")
    print("1. prepare_dataset(raw_qa_pairs, tokenizer)")
    print("2. run_finetuning(config, train_dataset, eval_dataset)")
    print("3. evaluate_and_merge(config, test_questions)")
```

What this project teaches:

- An end-to-end QLoRA fine-tuning pipeline structure, from raw data to a deployable merged model

- Practical configuration choices (rank, target modules, quantization) tied together in one config object

- The importance of a distinct evaluation/sample-generation step before considering a fine-tune "done"

- The merge-and-unload step required for zero-overhead production serving

### Chapter Summary

- Use RAG for knowledge injection, prompting for quick behavioral steering, and fine-tuning for durable behavior/format changes you'd otherwise re-specify in every prompt

- SFT continues pretraining's next-token-prediction objective on curated instruction/response pairs, with loss masked to only the response tokens; data quality matters more than volume

- PEFT methods like LoRA freeze the base model and train small low-rank adapter matrices (B init to zero, A random), reducing trainable parameters by 100-1000x

- QLoRA additionally quantizes the frozen base model to 4-bit (NF4 + double quantization), making 7B-70B model fine-tuning feasible on a single consumer/prosumer GPU

- Instruction tuning specifically emphasizes task-type diversity so the model generalizes to new, unseen instruction phrasings

- DPO trains directly on preference pairs (chosen vs rejected) using a supervised loss relative to a frozen reference model, replacing RLHF's separate reward model + PPO loop while achieving a similar alignment goal

- RLHF's three stages (SFT → reward model → PPO) remain foundational to understand, with its KL-divergence penalty preventing reward hacking — a role DPO's reference-model-relative loss serves implicitly

- Unsloth optimizes for fast, memory-efficient LoRA/QLoRA training via custom kernels; HuggingFace TRL provides the standard, broadly-adopted trainer classes (SFTTrainer, DPOTrainer)

- Always evaluate fine-tuned models on both task-specific improvement AND general capability regression (catastrophic forgetting)

### Cheat Sheet

# Decision framework
# RAG          -> knowledge injection, current facts, source attribution
# Prompting    -> quick behavioral steering, reasoning strategies
# Fine-tuning  -> durable format/behavior change, cost reduction at scale

# LoRA config
LoraConfig(r=16, lora_alpha=32, lora_dropout=0.05,
           target_modules=["q_proj","k_proj","v_proj","o_proj"],
           bias="none", task_type="CAUSAL_LM")

# QLoRA quantization config
BitsAndBytesConfig(load_in_4bit=True, bnb_4bit_quant_type="nf4",
                    bnb_4bit_compute_dtype=torch.bfloat16,
                    bnb_4bit_use_double_quant=True)

# SFT (HuggingFace TRL)
SFTTrainer(model=peft_model, args=SFTConfig(...), train_dataset=..., tokenizer=...)

# DPO (HuggingFace TRL)
DPOTrainer(model=..., ref_model=..., args=DPOConfig(beta=0.1, ...), train_dataset=...)

# Merge LoRA for deployment
PeftModel.from_pretrained(base_model, adapter_path).merge_and_unload()

# Key formulas
# LoRA:  h = W0*x + B*A*x   (B init to 0, rank r << d,k)
# DPO:   L = -log(sigmoid(beta * [log(π_θ(yw)/π_ref(yw)) - log(π_θ(yl)/π_ref(yl))]))

### Revision Notes

- SFT = pretraining objective (next-token prediction) on curated instruction/response pairs; mask loss on prompt tokens

- LoRA: freeze W0, learn ΔW ≈ B·A (low rank r); B init to zero for safe start

- QLoRA: LoRA + 4-bit NF4 quantization of frozen base + double quantization + paged optimizers

- Instruction tuning ≠ narrow SFT — diversity of task types drives generalization to new instructions

- RLHF = SFT → reward model → PPO (with KL penalty vs reference to prevent reward hacking)

- DPO = single supervised loss on (chosen, rejected) pairs relative to frozen reference — no reward model, no RL loop

- Always check general-capability regression after fine-tuning, not just target-task improvement

- Unsloth = speed/memory-optimized LoRA/QLoRA; HuggingFace TRL = standard broad-purpose trainers

- Merge LoRA adapters into base weights before production serving to eliminate adapter inference overhead

### Further Reading

- LoRA Paper (Hu et al., 2021): https://arxiv.org/abs/2106.09685

- QLoRA Paper (Dettmers et al., 2023): https://arxiv.org/abs/2305.14314

- DPO Paper (Rafailov et al., 2023): https://arxiv.org/abs/2305.18290

- InstructGPT / RLHF Paper (Ouyang et al., 2022): https://arxiv.org/abs/2203.02155

- LIMA: Less Is More for Alignment (Zhou et al., 2023): https://arxiv.org/abs/2305.11206

- HuggingFace TRL Documentation: https://huggingface.co/docs/trl

- Unsloth Documentation: https://docs.unsloth.ai

- HuggingFace PEFT Documentation: https://huggingface.co/docs/peft

### Assignment

Build a Fine-Tuning Decision and Evaluation Report for a hypothetical business scenario:

- Choose a scenario (e.g., "an insurance company wants a chatbot that answers policy questions in a specific compliance-approved tone") and write a short justification for whether RAG, prompting, fine-tuning, or some combination is the right approach, using the decision framework from this chapter

- If fine-tuning is part of your recommendation, specify: SFT or SFT+DPO, target LoRA rank and target modules with justification, and an estimate of dataset size/diversity needed

- Design a full evaluation plan: task-specific metrics, a general-capability regression test set, and specific pass/fail thresholds for shipping the fine-tuned model to production

- Write a one-paragraph risk assessment: what could go wrong with this fine-tuning approach (e.g., catastrophic forgetting, overfitting to a narrow tone, stale facts baked into weights), and what mitigation you'd put in place for each risk

CHECKPOINT: Current Position: Part 11 → Chapter 82 Complete Next: Part 11 → Chapter 83: LLM Evaluation

Type "Continue" to proceed to Chapter 83.

