import type { SubjectInput } from "./seed-types"

// Base-catalog stub subjects, part 2 of 4.
// Combined by prisma/seed.ts into the full `subjects` array; the full
// inventory and audit notes live in content/catalog.md.
export const subjectsPart2: SubjectInput[] = [
  // ---------------- SYSTEM DESIGN ----------------
  {
    slug: "system-design",
    name: "System Design",
    tagline: "Designing systems that scale.",
    description:
      "Scaling, caching, load balancing, sharding, and the architecture of large systems. Essential for senior engineering.",
    icon: "Network",
    color: "oklch(0.68 0.2 30)",
    category: "Career",
    order: 10,
    modules: [
      {
        slug: "fundamentals",
        title: "System Design Fundamentals",
        summary: "Scaling, caching, load balancing.",
        order: 1,
        difficulty: "advanced",
        estimatedMinutes: 100,
        tutorials: [
          {
            slug: "scaling-from-zero",
            title: "Scaling a Web Application",
            summary: "From one server to millions of users.",
            content: `# Scaling a Web Application

How do you grow a web app from a single server to millions of users? Each step solves a specific bottleneck.

## Stage 1 — Single Server

\`\`\`
User → Web Server (app + DB on one box)
\`\`\`

Fine for low traffic. Fails when: traffic spikes, the box dies, or DB queries get slow.

## Stage 2 — Separate App and Database

\`\`\`
User → App Server → Database
\`\`\`

Splitting lets each scale independently and isolates failures.

## Stage 3 — Load Balancer + Multiple App Servers

\`\`\`
         ┌→ App 1 ┐
User → LB├→ App 2 ┤→ Database
         └→ App 3 ┘
\`\`\`

Horizontal scaling of stateless app servers behind a load balancer. Sessions must be externalised (sticky sessions or shared session store).

## Stage 4 — Cache Layer

\`\`\`
App → Cache (Redis/Memcached) → DB
\`\`\`

For reads, check the cache first. Cache hits skip the database entirely. Typical read amplification drops 10x.

Patterns: **cache-aside**, **write-through**, **write-back**.

## Stage 5 — Read Replicas + CDN

\`\`\`
Writes → Primary DB
Reads → Replica DBs (read replicas)
Static assets → CDN
\`\`\`

Most apps are read-heavy (90/10). Replicas let reads scale horizontally.

## Stage 6 — Sharding

\`\`\`
Users 1-1M   → Shard A
Users 1M-2M  → Shard B
...
\`\`\`

Partition data across multiple databases by a shard key (e.g., user_id). Enables horizontal DB scaling, but cross-shard queries become painful.

## Stage 7 — Asynchronous Processing + Message Queues

Move slow work (emails, video encoding, ML inference) to background workers via a queue (Kafka, RabbitMQ, SQS).

\`\`\`
User → App → Queue → Workers → DB
\`\`\`

## Key Takeaways

- Scale step by step — solve the bottleneck in front of you.
- Stateless app servers scale horizontally behind a load balancer.
- Cache, replicate, then shard the database as reads/writes grow.`,
            difficulty: "advanced",
            estimatedMinutes: 22,
            tags: "scaling,load-balancer,cache,sharding,replicas",
            order: 1,
            quizzes: [
              {
                title: "Scaling Quiz",
                description: "How to scale web apps.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "Why split the app server from the database?",
                    options: [
                      "It is required by law",
                      "To scale them independently and isolate failures",
                      "To reduce code complexity",
                      "Databases cannot run on the same OS",
                    ],
                    answerIndex: 1,
                    explanation: "Separation allows independent scaling and fault isolation.",
                    order: 0,
                  },
                  {
                    prompt: "What does a cache-aside pattern do?",
                    options: [
                      "Writes data to the cache and DB simultaneously",
                      "Checks the cache first; on miss, reads DB and populates cache",
                      "Deletes the cache on every write",
                      "Bypasses the database entirely",
                    ],
                    answerIndex: 1,
                    explanation: "Cache-aside reads cache first, falls back to DB on miss, and fills the cache.",
                    order: 1,
                  },
                  {
                    prompt: "When would you shard a database?",
                    options: [
                      "When you have many tables",
                      "When a single DB cannot handle write load or data volume",
                      "To avoid using a cache",
                      "Always — sharding is mandatory",
                    ],
                    answerIndex: 1,
                    explanation: "Sharding is a last resort for scaling writes/data beyond one machine.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "caching-strategies",
            title: "Caching Strategies",
            summary: "Cache-aside, write-through, write-back, and eviction.",
            content: `# Caching Strategies

A cache stores frequently-accessed data closer to the consumer for lower latency. The strategy you choose determines correctness and freshness.

## Patterns

### Cache-Aside (Lazy Loading)
App checks cache first; on miss, reads DB and populates cache.

- Pro: cache only holds what is requested.
- Con: first read is slow; stale data on DB update.

### Write-Through
App writes to cache and DB together.

- Pro: cache never stale.
- Con: write latency = cache + DB.

### Write-Back (Write-Behind)
App writes to cache only; cache asynchronously writes to DB.

- Pro: very fast writes.
- Con: data loss risk if cache crashes before flushing.

## Eviction Policies

When the cache is full, what do you remove?

| Policy | Removes |
|--------|----------|
| LRU    | Least recently used |
| LFU    | Least frequently used |
| FIFO   | Oldest inserted |
| TTL    | After a time-to-live expires |

LRU is the most common default.

## Cache Invalidation

The hardest problem in caching. Options:

- **TTL** — entries expire after N seconds.
- **Explicit invalidation** — delete the key on DB update.
- **Versioned keys** — include a version in the key.

## Common Pitfalls

- **Cache stampede** — many requests miss simultaneously and overload the DB. Fix: lock + single fill, or "early expiry" with background refresh.
- **Thundering herd** — same as stampede, on restart.
- **Stale reads** — without invalidation, users see old data.

## Key Takeaways

- Cache-aside is the default; write-through when freshness matters.
- LRU eviction is sensible for most workloads.
- Always plan invalidation — TTL, explicit, or versioned.`,
            difficulty: "advanced",
            estimatedMinutes: 18,
            tags: "caching,cache-aside,write-through,LRU,invalidation",
            order: 2,
          },
          {
            slug: "load-balancing",
            title: "Load Balancing",
            summary: "Distributing traffic across servers.",
            content: `# Load Balancing

A load balancer distributes incoming requests across multiple servers, providing horizontal scalability and high availability.

## Algorithms

| Algorithm         | Description |
|-------------------|-------------|
| Round Robin       | Each server takes turns. |
| Weighted RR       | Servers with more capacity get more requests. |
| Least Connections | Send to the server with the fewest active connections. |
| IP Hash           | Same client IP → same server (sticky sessions). |
| Random            | Pick randomly. |

## Layers

- **L4** (transport) — balances TCP/UDP connections. Fast, opaque to application.
- **L7** (application) — balances HTTP requests, can route by URL, header, cookie. Slower but smarter.

## Health Checks

The LB pings each backend; unhealthy servers are removed from rotation until they recover.

## Session Affinity (Sticky Sessions)

Route the same user to the same server. Useful when sessions are stored locally, but reduces flexibility. Prefer a shared session store (Redis) instead.

## Failover and High Availability

The LB itself is a single point of failure. Run LBs in pairs with a virtual IP (VIP) and VRRP/keepalived. If the active LB dies, the passive takes over.

## Examples

- **HAProxy, Nginx** — popular open-source LBs.
- **AWS ALB/NLB, GCP Load Balancer** — managed cloud LBs.
- **Cloudflare** — global anycast LB + CDN.

## Key Takeaways

- LBs distribute traffic and detect failures.
- L4 is fast, L7 is smart.
- Make LBs highly available — they are critical infrastructure.`,
            difficulty: "advanced",
            estimatedMinutes: 16,
            tags: "load-balancing,round-robin,l4,l7,ha",
            order: 3,
          },
        ],
      },
    ],
  },


  // ---------------- DEEP LEARNING ----------------
  {
    slug: "deep-learning",
    name: "Deep Learning",
    tagline: "Neural networks that learn hierarchical representations.",
    description:
      "From perceptrons to transformers. Understand the architectures powering modern AI.",
    icon: "Brain",
    color: "oklch(0.65 0.2 305)",
    category: "AI/ML",
    order: 11,
    modules: [
      {
        slug: "fundamentals",
        title: "Deep Learning Fundamentals",
        summary: "Neurons, layers, activation functions, and training.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 120,
        tutorials: [
          {
            slug: "neural-networks",
            title: "Neural Networks Basics",
            summary: "Perceptrons, layers, activations, and backpropagation.",
            content: `# Neural Networks Basics

A neural network is a function approximator built from layered, differentiable transformations. Despite the name, they have only loose inspiration from biological neurons.

## The Neuron

\`\`\`
y = activation(w·x + b)
\`\`\`

- \`x\` is the input vector.
- \`w\` are weights (learned).
- \`b\` is a bias (learned).
- \`activation\` introduces non-linearity.

## Activation Functions

| Function    | Range      | Use |
|-------------|------------|-----|
| ReLU        | [0, ∞)     | Hidden layers (default) |
| Sigmoid     | (0, 1)     | Binary output |
| Tanh        | (-1, 1)    | Some RNNs |
| Softmax     | probability dist | Multiclass output |
| GELU        | ~(-0.17, ∞) | Transformers |

ReLU is the default for hidden layers — simple, fast, and avoids vanishing gradients for positive inputs.

## Layers

A network stacks layers:

\`\`\`
Input → Dense(ReLU) → Dense(ReLU) → Dense(softmax) → Output
\`\`\`

The final layer's activation depends on the task:
- Regression: linear (no activation).
- Binary classification: sigmoid.
- Multiclass: softmax.

## Forward and Backward Pass

1. **Forward** — compute predictions.
2. **Loss** — measure error (MSE, cross-entropy).
3. **Backward** — compute gradients via the chain rule (backpropagation).
4. **Update** — adjust weights via an optimizer (SGD, Adam).

## A Minimal Example (PyTorch)

\`\`\`python
import torch
import torch.nn as nn

model = nn.Sequential(
    nn.Linear(784, 128),
    nn.ReLU(),
    nn.Linear(128, 10),
)
loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.Adam(model.parameters(), lr=1e-3)

for x, y in dataloader:
    pred = model(x)
    loss = loss_fn(pred, y)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()
\`\`\`

## Key Takeaways

- A neuron computes \`activation(w·x + b)\`.
- Stacking layers with non-linear activations lets the network approximate complex functions.
- Training = forward, loss, backward, update.`,
            difficulty: "intermediate",
            estimatedMinutes: 22,
            tags: "neural-networks,perceptron,activation,backpropagation",
            order: 1,
            quizzes: [
              {
                title: "Neural Networks Quiz",
                description: "NN fundamentals.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "What does an activation function introduce?",
                    options: ["Linearity", "Non-linearity", "Bias", "Regularization"],
                    answerIndex: 1,
                    explanation: "Without non-linear activations, stacked linear layers collapse to a single linear transform.",
                    order: 0,
                  },
                  {
                    prompt: "Which activation is the default for hidden layers?",
                    options: ["Sigmoid", "ReLU", "Softmax", "Tanh"],
                    answerIndex: 1,
                    explanation: "ReLU is simple, fast, and avoids vanishing gradients for positive inputs.",
                    order: 1,
                  },
                  {
                    prompt: "What does backpropagation compute?",
                    options: [
                      "The forward pass",
                      "Gradients of the loss w.r.t. weights",
                      "The learning rate",
                      "Regularization penalties",
                    ],
                    answerIndex: 1,
                    explanation: "Backprop uses the chain rule to compute gradients for the optimizer.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "training-and-optimization",
            title: "Training and Optimization",
            summary: "Loss functions, optimizers, regularization.",
            content: `# Training and Optimization

Training a neural network is mostly about choosing the right loss, optimizer, and regularization. The architecture often matters less than these.

## Loss Functions

| Task              | Loss |
|-------------------|------|
| Regression        | MSE, MAE, Huber |
| Binary class      | Binary cross-entropy |
| Multiclass class  | Categorical cross-entropy |

## Optimizers

- **SGD** — vanilla stochastic gradient descent. Add **momentum** for stability.
- **Adam** — adaptive learning rates per parameter. Default choice.
- **AdamW** — Adam with decoupled weight decay. Popular for transformers.

## Learning Rate

The single most important hyperparameter. Too high → diverges; too low → slow or stuck.

Use **learning rate schedules** (cosine, step decay) or warmup for transformers.

## Regularization

- **L2 weight decay** — shrink weights toward zero.
- **Dropout** — randomly zero activations during training; prevents co-adaptation.
- **Early stopping** — stop when validation loss stops improving.
- **Data augmentation** — virtually expand the dataset (flip, crop, rotate).

## Batch Normalization

Normalizes activations within a mini-batch, stabilising training and allowing higher learning rates.

## Common Pitfalls

- **Vanishing/exploding gradients** — fix with ReLU, batch norm, careful init (He/Xavier).
- **Dead ReLU** — a neuron that always outputs zero; fix with leaky ReLU.
- **Overfitting** — large model + small data; use regularization and more data.

## Key Takeaways

- Pick the loss to match the task.
- Adam is a safe default optimizer.
- Learning rate and regularization dominate outcomes; tune carefully.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "loss,optimizer,adam,regularization,dropout",
            order: 2,
          },
        ],
      },
    ],
  },


  // ---------------- LLMs & PROMPT ENGINEERING ----------------
  {
    slug: "llms",
    name: "LLMs & Prompt Engineering",
    tagline: "Working with large language models.",
    description:
      "Prompt engineering, RAG, fine-tuning, and the architecture of modern LLM applications.",
    icon: "Sparkles",
    color: "oklch(0.7 0.18 30)",
    category: "AI/ML",
    order: 12,
    modules: [
      {
        slug: "fundamentals",
        title: "LLM Fundamentals",
        summary: "How LLMs work and how to prompt them.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 90,
        tutorials: [
          {
            slug: "introduction-to-llms",
            title: "Introduction to LLMs",
            summary: "What LLMs are, tokenization, and context windows.",
            content: `# Introduction to Large Language Models

A Large Language Model (LLM) is a neural network trained on massive text corpora to **predict the next token**. Through this simple objective, LLMs learn grammar, facts, reasoning patterns, and code.

## Tokenization

LLMs do not see raw text — they see **tokens**. A token is a chunk of characters (roughly 4 characters or 0.75 words in English).

\`\`\`
"The quick brown fox" → ["The", " quick", " brown", " fox"]
\`\`\`

Different models use different tokenizers (BPE, WordPiece, SentencePiece).

## Context Window

The maximum number of tokens the model can attend to at once. Larger context = more input/output, but slower and costlier inference.

- GPT-3: 2K tokens
- GPT-4: 8K–128K
- Claude 3: 200K
- Gemini 1.5: 1M+

## The Transformer Architecture

Most modern LLMs are **transformers** — they use **self-attention** to weigh the importance of each token relative to every other.

Key components:
- **Embeddings** — tokens → vectors.
- **Attention layers** — mix token information.
- **Feed-forward layers** — transform representations.
- **Layer norm + residuals** — stabilise deep stacks.

## Training Stages

1. **Pretraining** — predict next token on web-scale text. Produces a base model.
2. **Instruction tuning (SFT)** — fine-tune on (instruction, response) pairs.
3. **RLHF / DPO** — align with human preferences.

## Inference Parameters

- **Temperature** — controls randomness (0 = deterministic, 1 = creative).
- **Top-p (nucleus)** — sample from the top p% probability mass.
- **Max tokens** — cap output length.

## Key Takeaways

- LLMs predict the next token; everything else emerges from this.
- Tokenization determines how text maps to model inputs.
- Pretraining + alignment produces a useful assistant.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "llm,transformer,tokenization,context",
            order: 1,
            quizzes: [
              {
                title: "LLM Intro Quiz",
                description: "LLM basics.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "What objective are LLMs typically trained on?",
                    options: [
                      "Image classification",
                      "Next-token prediction",
                      "Reinforcement learning only",
                      "Clustering",
                    ],
                    answerIndex: 1,
                    explanation: "Next-token prediction on web-scale text is the core pretraining objective.",
                    order: 0,
                  },
                  {
                    prompt: "What does the temperature parameter control?",
                    options: [
                      "Model size",
                      "Output length",
                      "Randomness/creativity",
                      "Number of tokens",
                    ],
                    answerIndex: 2,
                    explanation: "Lower temperature = more deterministic; higher = more random.",
                    order: 1,
                  },
                  {
                    prompt: "What is RLHF?",
                    options: [
                      "Random Latent Hidden Features",
                      "Reinforcement Learning from Human Feedback",
                      "Recurrent Linear Hidden Function",
                      "Rule-based Language Heuristic Filter",
                    ],
                    answerIndex: 1,
                    explanation: "RLHF aligns models with human preferences after pretraining.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "prompt-engineering",
            title: "Prompt Engineering",
            summary: "Techniques for getting reliable outputs from LLMs.",
            content: `# Prompt Engineering

Prompt engineering is the practice of crafting inputs to reliably elicit desired outputs from an LLM. It is part art, part discipline.

## Core Principles

1. **Be specific and explicit** — vague prompts give vague outputs.
2. **Provide context** — give the model the background it needs.
3. **Show examples (few-shot)** — demonstrations beat descriptions.
4. **Constrain the output** — ask for JSON, a specific format, or a length.

## A Weak Prompt

\`\`\`
Write about Python.
\`\`\`

The model has no idea what angle, length, or audience you want.

## A Strong Prompt

\`\`\`
You are a senior Python instructor writing for absolute beginners.

Write a 200-word introduction to Python that:
- explains what Python is,
- mentions 3 real-world use cases,
- ends with a one-sentence call to action.

Return only the article text, no preamble.
\`\`\`

## Few-Shot Prompting

Provide examples of input → output:

\`\`\`
Classify the sentiment of each review.

Review: "Loved it!" → positive
Review: "Terrible service." → negative
Review: "It was okay." → neutral
Review: "Best purchase ever!" →
\`\`\`

The model continues the pattern.

## Chain-of-Thought

Ask the model to reason step by step:

\`\`\`
Think step by step, then give the final answer.
\`\`\`

This dramatically improves performance on math and reasoning tasks.

## Structured Output

\`\`\`
Return a JSON object with keys: title, summary, tags (array of strings).
Do not include any text outside the JSON.
\`\`\`

## Common Pitfalls

- **Overly long prompts** — wastes context, dilutes signal.
- **Contradictory instructions** — model picks one arbitrarily.
- **Assuming capabilities** — the model cannot browse the web or run code unless given tools.

## Key Takeaways

- Specificity, examples, and constraints beat clever wording.
- Few-shot prompting demonstrates the pattern.
- Chain-of-thought unlocks reasoning.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "prompt-engineering,few-shot,chain-of-thought",
            order: 2,
          },
          {
            slug: "rag",
            title: "Retrieval-Augmented Generation (RAG)",
            summary: "Grounding LLMs in your own data.",
            content: `# Retrieval-Augmented Generation (RAG)

RAG combines an LLM with a retrieval system so the model can answer questions **grounded in your documents**, reducing hallucination.

## The Pipeline

\`\`\`
User question
    │
    ▼
Embed question → search vector DB → top-k chunks
    │
    ▼
Prompt: "Use these chunks to answer: ..." → LLM → answer
\`\`\`

## Steps

1. **Ingest** — split documents into chunks (e.g., 500 tokens with overlap).
2. **Embed** — convert each chunk to a vector using an embedding model.
3. **Store** — insert vectors + metadata into a vector database.
4. **Retrieve** — embed the user's query, find top-k similar chunks.
5. **Generate** — feed the chunks + question to the LLM.

## Vector Databases

| DB          | Notes |
|-------------|-------|
| pgvector    | PostgreSQL extension; great if you already use Postgres |
| Pinecone    | Managed, easy to start |
| Weaviate    | Open-source, hybrid search |
| Qdrant      | Open-source, Rust-based, fast |
| Chroma      | Lightweight, good for prototyping |
| Milvus      | Distributed, scale-out |

## Chunking Strategies

- **Fixed size** — simple, e.g., 500 tokens with 50 overlap.
- **Sentence-aware** — split at sentence boundaries.
- **Document-aware** — split by headings, sections.
- **Semantic** — use a model to detect topical boundaries.

Smaller chunks = more precise retrieval but less context per chunk.

## Improving RAG

- **Hybrid search** — combine dense vectors with BM25 keyword search.
- **Re-ranking** — retrieve many, then re-rank with a cross-encoder.
- **Query expansion** — rewrite the query before retrieval.
- **Citations** — ask the LLM to cite chunk IDs in the answer.

## Key Takeaways

- RAG grounds LLMs in your data, reducing hallucinations.
- The pipeline is: chunk → embed → store → retrieve → generate.
- Chunking and retrieval quality dominate the end result.`,
            difficulty: "advanced",
            estimatedMinutes: 22,
            tags: "rag,retrieval,vector-db,embeddings",
            order: 3,
          },
        ],
      },
    ],
  },


  // ---------------- C++ ----------------
  {
    slug: "cpp",
    name: "C++",
    tagline: "Performance with abstraction.",
    description:
      "C++ combines low-level control with high-level abstractions. Used in games, browsers, databases, and high-frequency trading.",
    icon: "Binary",
    color: "oklch(0.72 0.16 162)",
    category: "Programming",
    order: 14,
    modules: [
      {
        slug: "fundamentals",
        title: "C++ Fundamentals",
        summary: "Syntax, classes, and the STL.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 90,
        tutorials: [
          {
            slug: "introduction-to-cpp",
            title: "Introduction to C++",
            summary: "What C++ is and how it differs from C.",
            content: `# Introduction to C++

C++ was created by Bjarne Stroustrup in 1979 as "C with Classes". It adds object-oriented programming, generics (templates), exceptions, and a rich standard library to C — while preserving low-level performance.

## Your First C++ Program

\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}
\`\`\`

- \`#include <iostream>\` brings in input/output streams.
- \`std::cout\` is the standard output stream.
- \`std::endl\` flushes and inserts a newline.

## C vs C++

| Feature        | C           | C++ |
|----------------|-------------|-----|
| Classes/OOP    | No          | Yes |
| Templates      | No          | Yes |
| Exceptions     | No          | Yes |
| STL containers | No          | Yes |
| Namespaces     | No          | Yes |
| Function overloading | No   | Yes |

C++ is mostly a superset of C — most valid C programs compile as C++.

## Compiling

\`\`\`bash
g++ hello.cpp -o hello
./hello
\`\`\`

## Why Learn C++?

- **Performance** — used in games, browsers, trading systems, databases.
- **Control** — direct memory management.
- **Ecosystem** — Unreal Engine, Qt, Boost, ROS.

## Key Takeaways

- C++ extends C with OOP, templates, exceptions, and the STL.
- It is the language of choice when you need both performance and abstraction.
- \`std::cout\` replaces \`printf\`; \`std::vector\` replaces raw arrays.`,
            difficulty: "intermediate",
            estimatedMinutes: 14,
            tags: "cpp,introduction,stl,iostream",
            order: 1,
          },
          {
            slug: "stl-containers",
            title: "STL Containers",
            summary: "vector, map, set, and friends.",
            content: `# STL Containers

The C++ Standard Template Library (STL) provides battle-tested, generic containers.

## Sequential Containers

\`\`\`cpp
#include <vector>
#include <deque>
#include <list>

std::vector<int> v = {1, 2, 3};   // dynamic array, O(1) back ops
std::deque<int> dq;                // double-ended queue
std::list<int> lst;                // doubly linked list
\`\`\`

\`std::vector\` is the default — use it unless you have a specific reason not to.

## Associative Containers

\`\`\`cpp
#include <map>
#include <set>

std::map<std::string, int> ages;   // ordered key→value, O(log n)
std::set<int> unique_nums;          // ordered unique values

ages["Alice"] = 30;
\`\`\`

## Unordered (Hashed) Containers

\`\`\`cpp
#include <unordered_map>
#include <unordered_set>

std::unordered_map<std::string, int> fast_ages;  // O(1) average
std::unordered_set<int> fast_set;
\`\`\`

Faster average lookup than ordered versions, but no ordering guarantee.

## Iterating

\`\`\`cpp
for (const auto& [name, age] : ages) {
    std::cout << name << ": " << age << "\\n";
}
\`\`\`

Range-based for loops work with all STL containers.

## Choosing a Container

| Need                          | Use |
|-------------------------------|-----|
| Dynamic array                 | \`std::vector\` |
| Frequent front insert         | \`std::deque\` or \`std::list\` |
| Ordered key→value             | \`std::map\` |
| Fast key→value                | \`std::unordered_map\` |
| Unique ordered values        | \`std::set\` |
| Unique unordered values      | \`std::unordered_set\` |

## Key Takeaways

- \`std::vector\` is the default container — fast, cache-friendly, dynamic.
- Use ordered containers when you need sorted iteration; unordered for speed.
- Pass containers by \`const&\` to avoid expensive copies.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "stl,vector,map,set,containers",
            order: 2,
          },
        ],
      },
    ],
  },


  // ---------------- JAVA ----------------
  {
    slug: "java",
    name: "Java",
    tagline: "Write once, run anywhere.",
    description:
      "Java powers enterprise systems, Android apps, and big data. Learn OOP, the JVM, and the modern Java ecosystem.",
    icon: "Coffee",
    color: "oklch(0.7 0.13 200)",
    category: "Programming",
    order: 15,
    modules: [
      {
        slug: "fundamentals",
        title: "Java Fundamentals",
        summary: "Syntax, classes, and the JVM.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 90,
        tutorials: [
          {
            slug: "introduction-to-java",
            title: "Introduction to Java",
            summary: "What Java is, the JVM, and your first program.",
            content: `# Introduction to Java

Java was released by Sun Microsystems (now Oracle) in 1995. Its promise — "write once, run anywhere" — comes from the **Java Virtual Machine (JVM)**, which runs compiled bytecode rather than native machine code.

## Your First Java Program

\`\`\`java
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
\`\`\`

Save as \`HelloWorld.java\` (filename must match the class name), then:

\`\`\`bash
javac HelloWorld.java   # compiles to HelloWorld.class
java HelloWorld          # runs the bytecode on the JVM
\`\`\`

## The JVM

Java source compiles to bytecode (\`.class\` files), which the JVM interprets and JIT-compiles to native code at runtime. This is why Java runs on any platform with a JVM.

## Java vs Other Languages

| Feature           | Java | Python | C++ |
|-------------------|------|--------|-----|
| Compilation       | Bytecode | Interpreted | Native |
| Memory management | GC   | GC     | Manual |
| Static typing     | Yes  | No     | Yes |
| Platform           | JVM  | Interpreter | Native |

## Why Learn Java?

- **Enterprise** — banks, insurance, large-scale backends.
- **Android** — official language (along with Kotlin).
- **Big data** — Hadoop, Spark, Kafka are JVM-based.
- **Ecosystem** — mature libraries, tooling, and frameworks (Spring).

## Key Takeaways

- Java compiles to bytecode, which runs on the JVM — platform-independent.
- The JVM's garbage collector manages memory automatically.
- Java is statically typed and object-oriented.`,
            difficulty: "intermediate",
            estimatedMinutes: 14,
            tags: "java,jvm,bytecode,introduction",
            order: 1,
          },
          {
            slug: "oop-in-java",
            title: "Object-Oriented Programming in Java",
            summary: "Classes, inheritance, polymorphism, interfaces.",
            content: `# OOP in Java

Java is fundamentally object-oriented — almost everything is a class or an object.

## Classes and Objects

\`\`\`java
public class Dog {
    private String name;

    public Dog(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }

    public void bark() {
        System.out.println(name + " says woof!");
    }
}

Dog d = new Dog("Rex");
d.bark();
\`\`\`

## The Four Pillars

### Encapsulation
Bundle data and methods; hide internal state with \`private\` and expose via getters/setters.

### Inheritance
\`\`\`java
public class Puppy extends Dog {
    public Puppy(String name) { super(name); }
    @Override public void bark() { System.out.println("yip!"); }
}
\`\`\`

### Polymorphism
A \`Dog\` reference can point to a \`Puppy\` and call overridden methods at runtime.

### Abstraction
Use \`abstract class\` or \`interface\` to define behaviour without implementation.

## Interfaces

\`\`\`java
public interface Comparable<T> {
    int compareTo(T other);
}

public class Person implements Comparable<Person> {
    public int compareTo(Person other) { /* ... */ return 0; }
}
\`\`\`

Java 8+ allows default and static methods on interfaces; Java 9+ allows private methods.

## Records (Java 16+)

Concise immutable data carriers:

\`\`\`java
public record Point(int x, int y) {}
\`\`\`

Generates constructor, getters, equals, hashCode, toString.

## Key Takeaways

- Encapsulation, inheritance, polymorphism, abstraction are Java's core OOP tools.
- Prefer interfaces over abstract classes for type hierarchies.
- Use records for simple immutable data.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "java,oop,inheritance,polymorphism,interfaces",
            order: 2,
          },
        ],
      },
    ],
  },


  // ---------------- TYPESCRIPT ----------------
  {
    slug: "typescript",
    name: "TypeScript",
    tagline: "JavaScript with types.",
    description:
      "Add static types to JavaScript for safer, more maintainable code. The standard for modern web development.",
    icon: "Braces",
    color: "oklch(0.62 0.15 162)",
    category: "Programming",
    order: 16,
    modules: [
      {
        slug: "fundamentals",
        title: "TypeScript Fundamentals",
        summary: "Types, interfaces, generics.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 80,
        tutorials: [
          {
            slug: "introduction-to-typescript",
            title: "Introduction to TypeScript",
            summary: "Why types, basic types, and compilation.",
            content: `# Introduction to TypeScript

TypeScript is a **superset of JavaScript** that adds static types. It compiles to plain JavaScript, so it runs anywhere JS does.

## Why TypeScript?

- **Catch bugs earlier** — type errors at compile time, not runtime.
- **Better refactoring** — the compiler tells you what broke.
- **Self-documenting** — types document function signatures and data shapes.
- **Editor support** — autocomplete, inline docs, go-to-definition.

## Basic Types

\`\`\`typescript
let count: number = 42;
let name: string = "Alice";
let active: boolean = true;
let ids: number[] = [1, 2, 3];
let tuple: [string, number] = ["age", 30];
\`\`\`

## Type Annotations

\`\`\`typescript
function greet(name: string): string {
    return \`Hello, \${name}\`;
}
\`\`\`

## Interfaces

\`\`\`typescript
interface User {
    id: number;
    name: string;
    email?: string;  // optional
    readonly createdAt: Date;
}

function printUser(u: User) {
    console.log(u.name);
}
\`\`\`

## Type vs Interface

- \`type\` — flexible, supports unions, intersections, primitives.
- \`interface\` — extendable via \`extends\`, better for object shapes.

Use \`interface\` for objects, \`type\` for unions/aliases.

## Compilation

\`\`\`bash
tsc file.ts          # produces file.js
tsc --watch          # watch mode
\`\`\`

Most projects use a \`tsconfig.json\` to configure compiler options.

## Key Takeaways

- TypeScript = JavaScript + static types, compiled to JS.
- Types catch bugs before runtime.
- Use \`interface\` for object shapes, \`type\` for unions.`,
            difficulty: "intermediate",
            estimatedMinutes: 16,
            tags: "typescript,types,interfaces,compilation",
            order: 1,
          },
          {
            slug: "generics-and-advanced-types",
            title: "Generics and Advanced Types",
            summary: "Reusable, type-safe abstractions.",
            content: `# Generics and Advanced Types

Generics let you write reusable, type-safe code that works with any type.

## Generic Functions

\`\`\`typescript
function first<T>(arr: T[]): T | undefined {
    return arr[0];
}

const n = first([1, 2, 3]);       // number
const s = first(["a", "b"]);      // string
\`\`\`

## Generic Interfaces

\`\`\`typescript
interface Box<T> {
    value: T;
}

const numBox: Box<number> = { value: 42 };
const strBox: Box<string> = { value: "hi" };
\`\`\`

## Type Constraints

\`\`\`typescript
function lengthOf<T extends { length: number }>(x: T): number {
    return x.length;
}

lengthOf("hello");   // 5
lengthOf([1, 2, 3]); // 3
\`\`\`

\`extends\` constrains the type parameter to types satisfying the shape.

## Union and Intersection Types

\`\`\`typescript
type ID = string | number;
type Admin = User & { permissions: string[] };
\`\`\`

- \`|\` (union) — either type.
- \`&\` (intersection) — combined shape.

## Conditional Types

\`\`\`typescript
type IsString<T> = T extends string ? true : false;
type A = IsString<"hi">;   // true
type B = IsString<42>;     // false
\`\`\`

## Mapped Types

\`\`\`typescript
type Readonly<T> = {
    [K in keyof T]: T[K];
};

type Optional<T> = {
    [K in keyof T]?: T[K];
};
\`\`\`

## Utility Types

\`\`\`typescript
Partial<User>          // all fields optional
Required<User>         // all fields required
Pick<User, "id" | "name">
Omit<User, "email">
Record<string, User>
\`\`\`

## Key Takeaways

- Generics make code reusable across types while staying type-safe.
- Constraints (\`extends\`) limit what types are allowed.
- Union, intersection, and utility types compose powerful abstractions.`,
            difficulty: "advanced",
            estimatedMinutes: 20,
            tags: "generics,constraints,union,intersection,mapped",
            order: 2,
          },
        ],
      },
    ],
  },


  // ---------------- TECHNICAL INTERVIEW PREP ----------------
  {
    slug: "interview-prep",
    name: "Technical Interview Prep",
    tagline: "Land the offer.",
    description:
      "Patterns, strategies, and practice for cracking coding and system design interviews at top tech companies.",
    icon: "Trophy",
    color: "oklch(0.75 0.16 85)",
    category: "Career",
    order: 17,
    modules: [
      {
        slug: "fundamentals",
        title: "Interview Fundamentals",
        summary: "Patterns and strategies.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 100,
        tutorials: [
          {
            slug: "coding-interview-patterns",
            title: "Coding Interview Patterns",
            summary: "The 15 patterns that solve most problems.",
            content: `# Coding Interview Patterns

Most coding interview problems reduce to a small set of recurring patterns. Recognising the pattern is half the battle.

## 1. Two Pointers

Use two indices moving toward each other or in the same direction.

\`\`\`python
def two_sum_sorted(arr, target):
    left, right = 0, len(arr) - 1
    while left < right:
        s = arr[left] + arr[right]
        if s == target: return [left, right]
        elif s < target: left += 1
        else: right -= 1
\`\`\`

When to use: sorted array, palindromes, pair/triplet sums.

## 2. Sliding Window

Maintain a window over a sequence; expand/contract to optimise.

\`\`\`python
def max_subarray_sum(arr, k):
    window_sum = sum(arr[:k])
    best = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i-k]
        best = max(best, window_sum)
    return best
\`\`\`

When to use: contiguous subarray/substring problems.

## 3. Fast & Slow Pointers

Two pointers moving at different speeds — detects cycles.

\`\`\`python
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast: return True
    return False
\`\`\`

## 4. Merge Intervals

Sort by start, then merge overlapping ranges.

## 5. Cyclic Sort

Place each number in its correct index for "1 to N" problems.

## 6. In-place Reversal of a LinkedList

Reverse sections of a linked list in place.

## 7. BFS

Level-by-level traversal using a queue — shortest path in unweighted graphs.

## 8. DFS

Depth-first traversal (recursion or stack) — connected components, paths.

## 9. Two Heaps

Use a max-heap for the lower half and min-heap for the upper half — median of a stream.

## 10. Subsets / Backtracking

Generate all combinations/permutations.

## 11. Binary Search

\`\`\`python
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target: return mid
        elif arr[mid] < target: lo = mid + 1
        else: hi = mid - 1
    return -1
\`\`\`

## 12. Topological Sort

Ordering with dependencies (course schedule, build order).

## 13. Top K Elements

Heap to find the k largest/smallest/frequent.

## 14. DP

Overlapping subproblems + optimal substructure.

## 15. Graph Traversals

BFS/DFS, Dijkstra, Union-Find.

## The Meta-Strategy

1. Clarify the problem and constraints.
2. Work through examples by hand.
3. Identify the pattern.
4. Sketch the approach in pseudocode.
5. Code carefully.
6. Test with examples and edge cases.
7. Discuss complexity.

## Key Takeaways

- Most interview problems fit one of ~15 patterns.
- Recognising the pattern early saves precious time.
- Always communicate your thought process — interviewers care how you think.`,
            difficulty: "intermediate",
            estimatedMinutes: 22,
            tags: "interview,patterns,two-pointers,sliding-window,dp",
            order: 1,
            quizzes: [
              {
                title: "Interview Patterns Quiz",
                description: "Recognise common patterns.",
                passingScore: 70,
                xpReward: 50,
                questions: [
                  {
                    prompt: "Which pattern solves 'max sum subarray of size k'?",
                    options: ["Two pointers", "Sliding window", "BFS", "DP"],
                    answerIndex: 1,
                    explanation: "Sliding window keeps a running sum over a fixed-size window.",
                    order: 0,
                  },
                  {
                    prompt: "Which pattern detects a cycle in a linked list?",
                    options: ["BFS", "Fast & slow pointers", "Cyclic sort", "Top-K"],
                    answerIndex: 1,
                    explanation: "Floyd's cycle detection uses two pointers at different speeds.",
                    order: 1,
                  },
                  {
                    prompt: "For shortest path in an unweighted graph, use:",
                    options: ["DFS", "BFS", "Dijkstra", "DP"],
                    answerIndex: 1,
                    explanation: "BFS explores level by level, finding shortest paths in unweighted graphs.",
                    order: 2,
                  },
                ],
              },
            ],
          },
          {
            slug: "system-design-interview",
            title: "System Design Interview Strategy",
            summary: "How to structure a 45-minute design discussion.",
            content: `# System Design Interview Strategy

System design interviews assess your ability to architect large systems. They are open-ended — the process matters as much as the answer.

## The 6-Step Framework

### 1. Clarify requirements (5 min)

- Functional: what does the system do?
- Non-functional: scale (QPS, users), latency, consistency, availability.
- Ask about read/write ratio, geographic distribution, durability.

Example for "design Twitter":
- Post tweets, follow users, see a timeline.
- 200M DAU, 500M tweets/day, timeline < 200ms.

### 2. Estimate scale (5 min)

Back-of-the-envelope numbers:
- QPS = daily requests / 86400 (then × peak multiplier).
- Storage = per-record size × records/day × retention.
- Bandwidth = QPS × payload size.

These numbers guide your choices (cache, sharding, replicas).

### 3. APIs / interfaces (5 min)

Define the main APIs:

\`\`\`
POST /tweets
GET /feed?user_id=...&cursor=...
POST /follow
\`\`\`

### 4. High-level design (10 min)

Draw the boxes: clients, LB, app servers, cache, DB, queue, CDN. Explain the data flow.

### 5. Deep dive (15 min)

Pick 1-2 hard problems:
- How is the timeline generated? Push vs pull model.
- How do we handle hot users?
- How do we shard tweets?
- Cache strategy and invalidation.

### 6. Bottlenecks and tradeoffs (5 min)

Single points of failure, scaling limits, consistency tradeoffs (CAP theorem), observability.

## Common Building Blocks

| Component        | Use |
|------------------|-----|
| Load balancer    | Distribute traffic |
| Cache (Redis)    | Read-heavy fast paths |
| Database (SQL/NoSQL) | Persistent store |
| Message queue (Kafka) | Async decoupling |
| CDN              | Static + edge-cached content |
| Search index     | Full-text search |

## Push vs Pull for Timelines

- **Pull (fan-out on read)**: when user opens feed, query their followees' recent tweets. Cheap to write, expensive to read for popular users.
- **Push (fan-out on write)**: on tweet, write to all followers' feeds. Expensive to write, cheap to read. Bad for users with millions of followers.

Hybrid: pull for celebrities, push for normal users.

## Key Takeaways

- Follow a structured framework; communicate throughout.
- Start simple, then add complexity to meet the requirements.
- Discuss tradeoffs explicitly — there is no perfect design.`,
            difficulty: "advanced",
            estimatedMinutes: 22,
            tags: "system-design,interview,strategy,scalability",
            order: 2,
          },
        ],
      },
    ],
  },


  // ---------------- COMPUTER ARCHITECTURE ----------------
  {
    slug: "computer-architecture",
    name: "Computer Architecture",
    tagline: "How hardware executes software.",
    description:
      "CPU pipeline, memory hierarchy, instruction sets, and how code actually runs on silicon.",
    icon: "Cpu",
    color: "oklch(0.68 0.2 305)",
    category: "Systems",
    order: 18,
    modules: [
      {
        slug: "fundamentals",
        title: "Architecture Fundamentals",
        summary: "CPU, memory hierarchy, pipelining.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 80,
        tutorials: [
          {
            slug: "memory-hierarchy",
            title: "The Memory Hierarchy",
            summary: "Registers, caches, RAM, disk — and why it matters.",
            content: `# The Memory Hierarchy

Modern computers use a hierarchy of memory technologies, trading speed for size and cost.

## The Levels

| Level     | Size       | Latency (typical) |
|-----------|------------|-------------------|
| Registers | ~1 KB      | < 1 ns             |
| L1 cache  | 32-64 KB   | ~1 ns              |
| L2 cache  | 256 KB-1 MB| ~4 ns              |
| L3 cache  | 8-32 MB    | ~12 ns             |
| RAM       | 8-64 GB    | ~100 ns            |
| SSD       | TBs        | ~100 µs            |
| HDD       | TBs        | ~10 ms             |

Each level is ~10x slower (and ~10x larger) than the one above.

## Locality

Programs exploit two principles:

- **Temporal locality** — if you access X now, you'll likely access X again soon. (Caches keep recently-used data.)
- **Spatial locality** — if you access X, you'll likely access X+1 soon. (Caches fetch blocks, not single bytes.)

This is why **array traversal is faster than linked-list traversal** — sequential memory hits the cache.

## Cache Lines

Caches move data in **lines** (typically 64 bytes). Reading one byte pulls the whole line. If you then read neighbouring bytes, they are already cached.

## Cache Misses

- **Compulsory (cold)** — first access; unavoidable.
- **Capacity** — working set bigger than cache.
- **Conflict** — multiple addresses map to the same cache set.

## Why This Matters for Programmers

- Loop over arrays in the order they are laid out in memory (row-major in C/Python).
- Avoid pointer-chasing data structures (linked lists) when cache locality matters.
- Use struct-of-arrays vs array-of-structs deliberately for SIMD-friendly layouts.

## Key Takeaways

- Memory is a hierarchy; each level is ~10x slower than the one above.
- Locality (temporal + spatial) makes caches effective.
- Cache-friendly data layout can speed up code more than algorithmic tuning.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "memory,cache,hierarchy,locality",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- SOFTWARE ENGINEERING ----------------
  {
    slug: "software-engineering",
    name: "Software Engineering",
    tagline: "Practices that scale beyond one person.",
    description:
      "Version control, testing, CI/CD, design patterns, and the discipline of building real software.",
    icon: "GitBranch",
    color: "oklch(0.7 0.13 200)",
    category: "Systems",
    order: 20,
    modules: [
      {
        slug: "fundamentals",
        title: "Engineering Practices",
        summary: "Version control, testing, and patterns.",
        order: 1,
        difficulty: "intermediate",
        estimatedMinutes: 90,
        tutorials: [
          {
            slug: "git-essentials",
            title: "Git Essentials",
            summary: "Branches, commits, and collaboration.",
            content: `# Git Essentials

Git is the de facto version control system. Understanding it deeply pays off for your entire career.

## The Core Concepts

- **Repository** — a project's history, stored as a graph of commits.
- **Commit** — a snapshot of the working tree at a point in time.
- **Branch** — a movable pointer to a commit; branches diverge and merge.
- **HEAD** — pointer to the current commit/branch.

## Everyday Workflow

\`\`\`bash
git status                       # what changed?
git add file.txt                 # stage changes
git commit -m "feat: add login"  # save snapshot
git push origin main             # share with remote
\`\`\`

## Branching

\`\`\`bash
git checkout -b feature/login   # create + switch
git switch main
git merge feature/login         # merge into main
\`\`\`

## Commit Messages

Follow conventions:

\`\`\`
feat: add user registration
fix: handle null email in profile
docs: update README setup steps
refactor: extract password hashing
test: add tests for leaderboard
chore: bump dependencies
\`\`\`

## Undoing Things

\`\`\`bash
git restore file.txt            # discard unstaged changes
git restore --staged file.txt   # unstage
git reset --soft HEAD~1         # undo last commit, keep changes
git revert <sha>                # create a commit that undoes <sha>
\`\`\`

## Common Patterns

- **Feature branches** — one branch per feature, merged via PR.
- **Trunk-based** — small, frequent merges to main.
- **Git flow** — main + develop + feature + release + hotfix branches (heavier).

## Key Takeaways

- Commits are snapshots; branches are pointers.
- Write clear commit messages — your future self will thank you.
- Use feature branches and pull requests for review and CI.`,
            difficulty: "intermediate",
            estimatedMinutes: 16,
            tags: "git,version-control,branching,commits",
            order: 1,
          },
          {
            slug: "testing-fundamentals",
            title: "Testing Fundamentals",
            summary: "Unit, integration, and end-to-end tests.",
            content: `# Testing Fundamentals

Tests give you confidence to change code without breaking things. Different test types trade off speed for coverage.

## The Test Pyramid

\`\`\`
        /\\
       /e2e\\       few, slow, whole-system
      /------\\
     /integration\\  medium, multiple units together
    /--------------\\
   /     unit        \\ many, fast, single function
  /--------------------\\
\`\`\`

Most tests should be **unit** tests — fast, isolated, deterministic. A few integration tests verify pieces fit together. Very few end-to-end tests check critical user journeys.

## Unit Tests

Test one function/class in isolation.

\`\`\`python
def test_add():
    assert add(2, 3) == 5
    assert add(-1, 1) == 0
\`\`\`

AAA pattern: Arrange, Act, Assert.

## Integration Tests

Test multiple components together, often with a real (or test) database.

\`\`\`python
def test_user_can_register():
    response = client.post("/api/auth/register", json={...})
    assert response.status_code == 201
\`\`\`

## End-to-End (E2E) Tests

Drive a real browser through a user journey. Slow and flaky, but high confidence.

\`\`\`javascript
test("user can log in", async ({ page }) => {
    await page.goto("/login");
    await page.fill("#email", "alice@example.com");
    await page.click("button[type=submit]");
    await expect(page).toHaveURL("/dashboard");
});
\`\`\`

## What to Test

- **Behaviour, not implementation** — test what the code does, not how.
- **Edge cases** — empty, null, very large, very small, boundary values.
- **Regression** — when a bug is found, write a test that reproduces it, then fix.

## What Not to Test

- Trivial getters/setters.
- Third-party libraries (assume they work).
- Visual styling (use snapshot tests sparingly).

## Key Takeaways

- The pyramid: many unit, some integration, few E2E.
- Test behaviour, not implementation.
- Every bug fix should come with a regression test.`,
            difficulty: "intermediate",
            estimatedMinutes: 18,
            tags: "testing,unit,integration,e2e,pyramid",
            order: 2,
          },
        ],
      },
    ],
  },

  // ============================================================
  // NEW SUBJECTS — added in ADD-COURSES-1
  // ============================================================


  // ---------------- PROGRAMMING ----------------
  {
    slug: "programming",
    name: "Programming",
    tagline: "The craft of instructing computers to solve problems.",
    description:
      "Master the universal concepts of programming — variables, control flow, functions, data structures, and the mental models behind every language.",
    icon: "Code2",
    color: "oklch(0.62 0.15 162)",
    category: "Programming",
    order: 50,
    modules: [
      {
        slug: "fundamentals",
        title: "Programming Fundamentals",
        summary: "Core concepts shared by every programming language.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-programming",
            title: "Introduction to Programming",
            summary: "What programming is, why it matters, and how to start.",
            learningObjectives: [
              "Define programming and explain what a program is.",
              "Identify the core concepts shared across all programming languages.",
              "Describe the edit-compile-run-debug loop.",
              "Explain how programming relates to algorithms and software engineering.",
              "Recognise real-world systems built by programmers.",
            ],
            prerequisites: [
              { label: "Basic computer literacy (files, terminal)." },
              { label: "A code editor installed (VS Code recommended)." },
            ],
            whereItFits:
              "This is the first tutorial in the Programming Fundamentals module. It assumes no prior coding experience and establishes the vocabulary that every later tutorial — variables, control flow, functions, data structures — builds on.",
            keyTakeaways: [
              "Programming is the act of instructing a computer through precise, unambiguous steps.",
              "A language is just the medium; computational thinking is the real skill.",
              "The edit-run-debug loop is the heartbeat of every developer's day.",
              "Every advanced discipline — AI, web, data, systems — rests on programming.",
            ],
            selfAssessment: [
              "I can explain in one sentence what programming is.",
              "I can describe the edit-compile-run-debug loop without referencing notes.",
              "I can list three core concepts shared by all programming languages.",
              "I can name two real-world systems built by programmers.",
            ],
            content: `# Introduction to Programming

## What Is Programming?

Programming is the craft of writing precise instructions that a computer can execute to solve a problem or perform a task. At its heart, programming is communication: you tell a machine, in a language it understands, exactly what to do step by step with no room for ambiguity.

A program is a sequence of instructions written in a language such as Python, C, JavaScript, or Go. The computer follows these instructions literally — if they are correct, the program works; if they contain bugs, it does not.

## Why It Matters

Every piece of software you use — from your browser to a self-driving car — began as a program written by a human. Programming is the literacy of the digital age: it lets you build, automate, and reason about software rather than merely consume it. Whether you aim to build web apps, train AI models, or analyze data, programming is the foundation every other discipline stands on.

## What You Will Learn

- Core concepts: variables, types, expressions, control flow, and functions.
- How to read, write, and reason about code in multiple languages.
- The edit-compile-run-debug loop and how to use it efficiently.
- Common pitfalls and how experienced developers avoid them.
- How programming connects to algorithms, data structures, and software engineering.

## Key Takeaways

- Programming means instructing a computer through precise, unambiguous steps.
- A language is just the medium; computational thinking is the real skill.
- The edit-run-debug loop is the heartbeat of every developer's day.
- Every advanced discipline — AI, web, data, systems — rests on programming.

## Next Steps

Continue to the next tutorial, where you will set up your development environment and write your first program. From there, you will progress through variables, control flow, functions, and data structures — building the fluency that every later subject assumes.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "programming,beginner,introduction,foundations",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- OBJECT-ORIENTED PROGRAMMING ----------------
  {
    slug: "object-oriented-programming",
    name: "Object-Oriented Programming",
    tagline: "Modeling software as interacting objects.",
    description:
      "Learn the principles of OOP — encapsulation, inheritance, polymorphism, and abstraction — and how they help manage complexity in large codebases.",
    icon: "Braces",
    color: "oklch(0.65 0.17 150)",
    category: "Programming",
    order: 51,
    modules: [
      {
        slug: "fundamentals",
        title: "Object-Oriented Programming Fundamentals",
        summary: "Classes, objects, and the four pillars of OOP.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-object-oriented-programming",
            title: "Introduction to Object-Oriented Programming",
            summary: "What OOP is, its four pillars, and why it dominates industry code.",
            learningObjectives: [
              "Define object-oriented programming and explain its core idea.",
              "Describe the four pillars: encapsulation, inheritance, polymorphism, abstraction.",
              "Distinguish a class from an object.",
              "Recognise when OOP is a good fit and when it is not.",
              "Map real-world domains to object models.",
            ],
            prerequisites: [
              { label: "Basic familiarity with a programming language." },
            ],
            whereItFits:
              "This is the first tutorial in the OOP Fundamentals module. It assumes you already understand basic programming (variables, functions, control flow) and introduces the paradigm that dominates most enterprise codebases.",
            keyTakeaways: [
              "OOP bundles state and behavior into objects that interact.",
              "The four pillars help manage complexity as code grows.",
              "Composition is often preferable to deep inheritance hierarchies.",
              "Most enterprise codebases assume OOP fluency.",
            ],
            selfAssessment: [
              "I can define each of the four pillars in one sentence.",
              "I can explain the difference between a class and an object.",
              "I can identify when OOP is a good fit for a given problem.",
              "I can describe why composition may be preferable to inheritance.",
            ],
            content: `# Introduction to Object-Oriented Programming

## What Is Object-Oriented Programming?

Object-Oriented Programming (OOP) is a paradigm that organizes software around objects — data structures that bundle state (fields) with behavior (methods). Rather than writing functions that operate on loose data, you model the world as a collection of interacting objects, each responsible for a specific concept.

The four pillars of OOP are: encapsulation (hiding internal state), inheritance (sharing behavior between types), polymorphism (treating different objects through a common interface), and abstraction (exposing only what matters). Together they let programmers manage complexity as systems grow.

## Why It Matters

OOP has shaped how industry code is written for decades. Languages like Java, C#, C++, and Python are deeply object-oriented, and most enterprise codebases, frameworks, and APIs you will encounter assume OOP fluency. Understanding it lets you design code that is modular, reusable, and easier to extend.

## What You Will Learn

- The four pillars: encapsulation, inheritance, polymorphism, abstraction.
- Classes, instances, constructors, and access modifiers.
- Composition vs inheritance and when to use each.
- Common design patterns expressed in OOP terms.
- How to model real-world domains as objects.

## Key Takeaways

- OOP bundles state and behavior into objects that interact.
- The four pillars help manage complexity as code grows.
- Composition is often preferable to deep inheritance hierarchies.
- Most enterprise codebases assume OOP fluency.

## Next Steps

Next, you will define your first class, instantiate objects, and progressively add inheritance and polymorphism. By the end of the module you will refactor a procedural program into a clean OOP design.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "oop,programming,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- BACKEND DEVELOPMENT ----------------
  {
    slug: "backend-development",
    name: "Backend Development",
    tagline: "Building the APIs and services behind every app.",
    description:
      "Master server-side development: HTTP, REST and GraphQL APIs, databases, authentication, and the architecture of services that power web and mobile apps.",
    icon: "Server",
    color: "oklch(0.62 0.13 200)",
    category: "Web",
    order: 52,
    modules: [
      {
        slug: "fundamentals",
        title: "Backend Development Fundamentals",
        summary: "HTTP, APIs, databases, and authentication essentials.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-backend-development",
            title: "Introduction to Backend Development",
            summary: "What backends do, how they are built, and why they matter.",
            learningObjectives: [
              "Describe what a backend is and what it does.",
              "Explain the request-response lifecycle of a backend service.",
              "Identify the major components: API, business logic, data layer, auth.",
              "Compare REST, GraphQL, and gRPC at a high level.",
              "Recognise the security and reliability concerns of backend systems.",
            ],
            prerequisites: [
              { label: "Basic programming familiarity (any language)." },
              { label: "Conceptual understanding of HTTP (what a request and response are)." },
            ],
            whereItFits:
              "This is the first tutorial in the Backend Development Fundamentals module, within the Software Engineering domain. It assumes basic programming and introduces server-side concepts that connect to databases, security, and DevOps.",
            keyTakeaways: [
              "Backends serve data and business logic to clients over a network.",
              "API design is the single most important backend skill.",
              "Most backends are stateless services in front of a database.",
              "Caching and queues unlock performance and resilience.",
            ],
            selfAssessment: [
              "I can explain what a backend is to a non-technical person.",
              "I can describe the request-response lifecycle of a typical API call.",
              "I can list the major components of a backend service.",
              "I can name two reasons caching matters in backend systems.",
            ],
            content: `# Introduction to Backend Development

## What Is Backend Development?

Backend development is the craft of building the server-side software that powers applications. When you log in, submit a form, or fetch a feed, a backend service receives the request, applies business logic, reads or writes data, and returns a response. It is the part of the system users never see directly but absolutely depend on.

A typical backend exposes an HTTP API (REST, GraphQL, or gRPC), talks to a database, integrates with external services, enforces authentication and authorization, and runs reliably under load. Backend engineers design these systems for correctness, performance, and security.

## Why It Matters

Every web and mobile app you use is powered by a backend. Backend engineering is one of the largest and most stable career paths in software, and the skills — API design, data modeling, caching, concurrency — transfer to every other engineering discipline including AI, data, and platforms.

## What You Will Learn

- HTTP, REST, and GraphQL API design.
- Request lifecycle, middleware, and routing.
- Databases, ORMs, transactions, and migrations.
- Authentication, sessions, and authorization.
- Caching, queues, and background jobs.

## Key Takeaways

- Backends serve data and business logic to clients over a network.
- API design is the single most important backend skill.
- Most backends are stateless services in front of a database.
- Caching and queues unlock performance and resilience.

## Next Steps

In the next tutorial, you will build your first HTTP endpoint, connect it to a database, and progressively add authentication, validation, and tests — ending with a small but production-shaped service.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "backend,api,http,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },

]
