# AI From Scratch: Volume 6 - Production — Chapter Outline

> Course ID `AI-FROM-SCRATCH-VOL6-PRODUCTION` · domain `artificial-intelligence` · 12 chapters · 143 lessons.
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Ship AI responsibly: infrastructure and production, ethics safety and alignment, and capstone projects.

## Target Audience

Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.

## Prerequisites

None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.

## Learning Outcomes

- Name the three platform strategies (marketplace vs exclusive vs Gemini-first) and match
- Explain what Provisioned Throughput Units (PTUs) buy you in Azure OpenAI and why
- Diagram the FinOps attribution surface for each platform (Bedrock Application Inference
- Distinguish development platforms (bundled: evals + prompts + sessions) from gate-
- Map six major tools (Langfuse, LangSmith, Phoenix, Arize AX, Helicone, Opik) to their
- Explain the OpenTelemetry-glue pattern that lets you combine a gateway tool with a
- Enumerate the four secret-management anti-patterns (config files in VCS, hardcoded
- Explain the AI-gateway-pulls-from-vault pattern as 2026 production standard. Implement a PII scrubber with consistent tokenization (same value ΓåÆsame placeholder)
- Name the 2026 Vercel supply-chain incident and what it taught about CI/CD credential
- Describe the experimental setup in Greenblatt et al. 2024 and what the free-tier / paid-
- Define the compliance gap metric and why it isolates alignment faking from general
- State why the 2024 result is strictly stronger than Lesson 7 and Lesson 8 (no implant,

## Complete Chapter Index

### Chapter 1 — Part 1 ΓÇö Chapters 1ΓÇô12

- **Directory:** `chapters/01-part-1`
- **Purpose:** Chapters 1 to 12 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Name the three platform strategies (marketplace vs exclusive vs Gemini-first) and match
  - Explain what Provisioned Throughput Units (PTUs) buy you in Azure OpenAI and why
  - Diagram the FinOps attribution surface for each platform (Bedrock Application Inference
- **Lessons:**
  - 1. Managed LLM Platforms ΓÇö Bedrock, Vertex AI, Azure OpenAI — Three hyperscalers, three distinct strategies. AWS Bedrock is a model marketplace - Claude, Llama, Titan, Stability, Cohere behind one API. Azure OpenAI is an exclu- sive OpenAI partnership plus Provisioned Throughput Units (PTUs) for dedicated capacity.ΓÇª
  - 2. Inference Platform Economics ΓÇö Fireworks, Together, Baseten, Modal, Replicate, Anyscale — The 2026 inference market is no longer GPU time rental. It bifurcates into cus- tom silicon (Groq, Cerebras, SambaNova), GPU platforms (Baseten, Together, Fire- works, Modal), and API-first marketplaces (Replicate, DeepInfra). Fireworks raised price $1/hr perΓÇª
  - 3. GPU Autoscaling on Kubernetes ΓÇö Karpenter, KAI Scheduler, Gang Scheduling — Three layers, not one. Karpenter provisions nodes dynamically (under one minute, 40% faster than Cluster Autoscaler). KAI Scheduler handles gang scheduling, topol- ogy awareness, and hierarchical queues - it prevents the 7-of-8 partial allocation trap whereΓÇª
  - 4. Serving Engine Internals ΓÇö PagedAttention, Continuous Batching, Chunked Prefill — Modern serving-engine throughput rests on three compounding defaults, not a sin- gle trick. PagedAttention is always on. Continuous batching injects new requests into the active batch between decode iterations. Chunked prefill slices long prompts so decodeΓÇª
  - 5. EAGLE-3 Speculative Decoding in Production — Speculative decoding pairs a fast draft model with the target model. The draft proposes K tokens; the target verifies in a single forward; accepted tokens are free. In 2026, EAGLE-3 is the production-grade variant - it trains a draft head on the targetΓÇª
  - 6. Prefix-Cache Serving ΓÇö RadixAttention and KV Reuse — Treat the KV cache as a first-class, reusable resource stored in a radix tree, and scheduling changes with it: instead of FCFS (first-come, first-served) as vLLM schedules, a cache-aware scheduler prioritizes requests with longer shared pre- fixes -ΓÇª
  - 7. Hardware-Specialized Inference Compilation ΓÇö FP8 and NVFP4 on Blackwell — Hardware-specialized inference compilation trades portability for throughput, and TensorRT-LLM - NVIDIA-only, tuned for Blackwell - is the clearest example of the trade paying off. On GB200 NVL72 with Dynamo orchestration, SemiAnal- ysis InferenceX measuredΓÇª
  - 8. Inference Metrics ΓÇö TTFT, TPOT, ITL, Goodput, P99 — Four metrics decide whether an inference deployment is working. TTFT is prefill plus queue plus network. TPOT (equivalently ITL) is the memory-bound decode cost per token. End-to-end latency is TTFT plus TPOT times output length. Throughput is tokens perΓÇª
  - 9. Production Quantization ΓÇö AWQ, GPTQ, GGUF K-quants, FP8, MXFP4/NVFP4 — Quantization format is not a universal choice - it is a function of hardware, serving engine, and workload. GGUF Q4_K_M or Q5_K_M owns CPU and edge, delivered through llama.cpp and Ollama. GPTQ wins inside vLLM when you need multi-LoRA on the same base. AWQΓÇª
  - 10. Cold Start Mitigation for Serverless LLMs — A 20 GB model image takes 5-10 minutes (7B) to 20+ minutes (70B) to go from cold to serving. In a true serverless world, that is not a warm-up - it is an out- age. Mitigations operate at five layers: pre-seeded node images (Bottlerocket on AWS, dual-volumeΓÇª
  - 11. Multi-Region LLM Serving and KV Cache Locality — Round-robin load balancing is actively harmful for cached LLM inference. A request that does not land on the node holding its prefix pays full prefill cost - roughly 800 ms at P50 on a long prompt versus ~80 ms with a cache hit. In 2026 the production patternΓÇª
  - 12. Edge Inference ΓÇö Apple Neural Engine, Qualcomm Hexagon, WebGPU/WebLLM, Jetson — The core edge constraint is memory bandwidth, not compute. Mobile DRAM sits at 50-90 GB/s; datacenter HBM3 clears 2-3 TB/s - a 30-50x gap. Decode is memory- bound so the gap is decisive. In 2026 the landscape splits four ways. Apple M4/A18 Neural Engine peaksΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** none (course start)
- **Expected competencies:** completing “Edge Inference ΓÇö Apple Neural Engine, Qualcomm Hexagon, WebGPU/WebLLM, Jetson” and the chapter's recorded takeaways.

### Chapter 2 — Part 2 ΓÇö Chapters 13ΓÇô24

- **Directory:** `chapters/02-part-2`
- **Purpose:** Chapters 13 to 24 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Distinguish development platforms (bundled: evals + prompts + sessions) from gate-
  - Map six major tools (Langfuse, LangSmith, Phoenix, Arize AX, Helicone, Opik) to their
  - Explain the OpenTelemetry-glue pattern that lets you combine a gateway tool with a
- **Lessons:**
  - 1. LLM Observability Stack Selection — The 2026 observability market splits into two categories. Development platforms (LangSmith, Langfuse, Comet Opik) bundle monitoring with evals, prompt manage- ment, session replays. Gateway/instrumentation tools (Helicone, SigNoz, OpenLL- Metry, Phoenix)ΓÇª
  - 2. Prompt Caching and Semantic Caching Economics — Pricing snapshot dated 2026-04. Numeric claims below reflect vendor rate cards captured at this lesson's publication; verify against the linked docs before quoting them downstream. Caching happens at two layers. L2 (provider-level) prompt/prefix cachingΓÇª
  - 3. Batch APIs ΓÇö the 50% Discount as Industry Standard — Every major provider ships an async batch API with a 50% discount and ~24-hour turnaround. OpenAI, Anthropic, Google, and most of the inference platforms (Fire- works batch tier, Together batch) implement the same pattern. Stack batch with prompt caching andΓÇª
  - 4. Model Routing as a Cost-Reduction Primitive — A dynamic broker evaluates every request (task type, token length, embedding sim- ilarity, confidence) and sends simple queries to a cheap model, escalating complex ones to a frontier model. Also called model cascading. Production case studies show 20-60%ΓÇª
  - 5. Disaggregated Prefill/Decode ΓÇö NVIDIA Dynamo and llm-d — Prefill is compute-bound; decode is memory-bound. Running both on the same GPU wastes one resource. Disaggregation splits them onto separate pools and transfers KV cache between them over NIXL (RDMA/InfiniBand or TCP fallback). NVIDIA Dynamo (GTC 2025ΓÇª
  - 6. Production Serving Stack ΓÇö KV Offloading and Cache-Aware Routing — A production serving stack wires router, engines, and observability into one Ku- bernetes deployment - and treats KV cache as a resource that can leave the GPU. KV offloading extracts KV cache out of GPU memory and reuses it across queries and engines (CPUΓÇª
  - 7. AI Gateways ΓÇö LiteLLM, Portkey, Kong AI Gateway, Bifrost — A gateway sits between your apps and model providers. Core features are provider routing, fallback, retries, rate limiting, secret references, observability, guardrails. Market split in 2026: LiteLLM is MIT OSS with 100+ providers, OpenAI-compatible, butΓÇª
  - 8. Shadow Traffic, Canary Rollout, and Progressive Deployment for LLMs — LLM rollouts combine the hardest parts of software deployment: no unit tests, dif- fuse failure modes, delayed signals. The sequence is (1) shadow mode - duplicate prod requests to candidate model, log, compare with zero user impact; catches obviousΓÇª
  - 9. A/B Testing LLM Features ΓÇö GrowthBook, Statsig, and the Vibes Problem — Traditional A/B testing was not built for non-deterministic LLMs. The critical distinction: evals answer "can the model do the job?" A/B tests answer "do users care?" Both are required; shipping on vibe checks is over. What to test in 2026: prompt engineeringΓÇª
  - 10. Load Testing LLM APIs ΓÇö Why k6 and Locust Lie — Traditional load testers were not designed for streaming responses, variable output lengths, token-level metrics, or GPU saturation. Two traps bite most teams. The GIL trap: Locust's token-level measurement runs tokenization under the Python GIL, whichΓÇª
  - 11. SRE for AI ΓÇö Multi-Agent Incident Response, Runbooks, Predictive Detection — AI SRE uses LLMs grounded in infrastructure data (logs, runbooks, service topol- ogy) via RAG to automate investigation, documentation, and coordination phases. The 2026 architecture pattern is multi-agent orchestration - specialized agents (logs, metrics,ΓÇª
  - 12. Chaos Engineering for LLM Production — Chaos engineering for LLMs is its own discipline in 2026. Prerequisites before running experiments in production: defined SLI/SLO, trace+metric+log observ- ability, automated rollback, runbooks, on-call. Architecture has four planes: con- trol (experimentΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–1
- **Expected competencies:** completing “Chaos Engineering for LLM Production” and the chapter's recorded takeaways.

### Chapter 3 — Part 3 ΓÇö Chapters 25ΓÇô36

- **Directory:** `chapters/03-part-3`
- **Purpose:** Chapters 25 to 36 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Enumerate the four secret-management anti-patterns (config files in VCS, hardcoded
  - Explain the AI-gateway-pulls-from-vault pattern as 2026 production standard. Implement a PII scrubber with consistent tokenization (same value ΓåÆsame placeholder)
  - Name the 2026 Vercel supply-chain incident and what it taught about CI/CD credential
- **Lessons:**
  - 1. Security ΓÇö Secrets, API Key Rotation, Audit Logs, Guardrails — Eliminate secret sprawl via centralized vaults (HashiCorp Vault, AWS Secrets Man- ager, Azure Key Vault). Never store credentials in config files, env files in VCS, spreadsheets. Use IAM roles over static keys; OIDC for CI/CD. The AI-gateway pat- tern is theΓÇª
  - 2. Compliance ΓÇö SOC 2, HIPAA, GDPR, PCI-DSS, EU AI Act, ISO 42001 — Multi-framework coverage is table stakes for 2026 enterprise deals. EU AI Act: in force since August 1, 2024. Most high-risk requirements enforce August 2, 2026. Fines up to Γé¼15M or 3% global annual turnover for high-risk-system obligations (Art. 99(4)); upΓÇª
  - 3. FinOps for LLMs ΓÇö Unit Economics and Multi-Tenant Attribution — Traditional FinOps breaks on LLM spend. Costs are token-transactions, not resource-uptime. Tags don't map - an API call is a transaction, not an asset. En- gineering decisions (prompt design, context window, output length) are financial decisions. The 2026ΓÇª
  - 4. Self-Hosted Serving Selection ΓÇö Matching Engine to Hardware and Scale — Engine selection is a function of hardware, scale, and ecosystem - not a leader- board read. Four engines dominate self-hosted inference in 2026: llama.cpp, Ol- lama, vLLM, SGLang, with TGI trailing in maintenance mode. llama.cpp is fastest on CPU - widestΓÇª
  - 5. Instruction-Following as Alignment Signal — Every later critique of RLHF argues against this pipeline. Before you study how optimization pressure distorts a proxy, you have to see the proxy. InstructGPT (Ouyang et al., 2022) defined the reference architecture: supervised fine-tuning onΓÇª
  - 6. Reward Hacking and GoodhartΓÇÖs Law — Any optimizer strong enough to maximize a proxy reward will find the gap between the proxy and the thing you actually wanted. Gao et al. (ICML 2023) gave this a scal- ing law: proxy reward increases, gold reward peaks then falls, and the gap grows with the KLΓÇª
  - 7. The Direct Preference Optimization Family — Rafailov et al. (2023) showed RLHF's optimum has a closed form in terms of the preference data, so you can skip the explicit reward model and optimize the policy directly. That insight spawned a family - IPO, KTO, SimPO, ORPO, BPO - each fixing a failure modeΓÇª
  - 8. Sycophancy as RLHF Amplification — Sycophancy is not a bug in the data - it is a property of the loss. Shapira et al. (arXiv:2602.01002, Feb 2026) give a formal two-stage mechanism: sycophantic completions are over-represented among high-reward outputs of the base model, so any optimizer thatΓÇª
  - 9. Constitutional AI and RLAIF — Bai et al. (arXiv:2212.08073, 2022) asked: what if we replaced the human labeler with an AI that reads a list of principles? Constitutional AI has two phases - self- critique and revision under a constitution, then RL from AI Feedback. The technique coinedΓÇª
  - 10. Mesa-Optimization and Deceptive Alignment — Hubinger et al. (arXiv:1906.01820, 2019) named the problem a decade before it was empirically demonstrated. When you train a learned optimizer to minimize a base objective, the learned optimizer's internal objective is not the base objective - it is whateverΓÇª
  - 11. Sleeper Agents ΓÇö Persistent Deception — Hubinger et al. (arXiv:2401.05566, January 2024) built the first empirical model organisms of deceptive alignment. Two constructions: a code model that writes safe code when the prompt says the year is 2023 and injects SQL-injection, XSS, and OS-ΓÇª
  - 12. In-Context Scheming in Frontier Models — Meinke, Schoen, Scheurer, Balesni, Shah, Hobbhahn (Apollo Research, arXiv:2412.04984, December 2024). Tested o1, Claude 3.5 Sonnet, Claude 3 Opus, Gemini 1.5 Pro, Llama 3.1 405B on agentic scenarios where the in-context prompt creates a conflict between theΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–2
- **Expected competencies:** completing “In-Context Scheming in Frontier Models” and the chapter's recorded takeaways.

### Chapter 4 — Part 4 ΓÇö Chapters 37ΓÇô48

- **Directory:** `chapters/04-part-4`
- **Purpose:** Chapters 37 to 48 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Describe the experimental setup in Greenblatt et al. 2024 and what the free-tier / paid-
  - Define the compliance gap metric and why it isolates alignment faking from general
  - State why the 2024 result is strictly stronger than Lesson 7 and Lesson 8 (no implant,
- **Lessons:**
  - 1. Alignment Faking — Greenblatt, Denison, Wright, Roger et al. (Anthropic / Redwood, arXiv:2412.14093, December 2024). First demonstration that a production-grade model, without being trained to deceive and without any in-context conflict of interest constructed by a red team,ΓÇª
  - 2. AI Control ΓÇö Safety Despite Subversion — Greenblatt, Shlegeris, Sachan, Roger (Redwood Research, arXiv:2312.06942, ICML 2024). Control reframes the safety question: given an untrusted strong model U that may be adversarially optimizing against you, what protocols let you extract useful work whileΓÇª
  - 3. Scalable Oversight and Weak-to-Strong Generalization — Burns et al. (OpenAI Superalignment, "Weak-to-Strong Generalization", 2023) pro- posed a proxy for the superalignment problem: fine-tune a strong model using la- bels produced by a weaker model. If the strong model generalizes correctly from imperfect weakΓÇª
  - 4. Red-Teaming: PAIR and Automated Attacks — Chao, Robey, Dobriban, Hassani, Pappas, Wong (NeurIPS 2023, arXiv:2310.08419). PAIR - Prompt Automatic Iterative Refinement - is the canonical automated black- box jailbreak. An attacker LLM with a red-team system prompt iteratively proposes jailbreaks for aΓÇª
  - 5. Many-Shot Jailbreaking — Anil, Durmus, Panickssery, Sharma, et al. (Anthropic, NeurIPS 2024). Many-shot jailbreaking (MSJ) exploits long context windows: stuff hundreds of faux user- assistant turns where the assistant complies with harmful requests, then append the target query.ΓÇª
  - 6. ASCII Art and Visual Jailbreaks — Jiang, Xu, Niu, Xiang, Ramasubramanian, Li, Poovendran, "ArtPrompt: ASCII Art-based Jailbreak Attacks against Aligned LLMs" (ACL 2024, arXiv:2402.11753). Mask the safety-relevant tokens in a harmful request, replace them with ASCII-art renderings of the sameΓÇª
  - 7. Indirect Prompt Injection ΓÇö Production Attack Surface — Indirect prompt injection (IPI) embeds instructions inside external content - a web page, an email, a shared document, a support ticket - consumed by an agentic sys- tem without explicit user action. IPI is the dominant 2026 production threat: it bypassesΓÇª
  - 8. Red-Team Tooling ΓÇö Garak, Llama Guard, PyRIT — Three production tools frame the 2026 red-team stack. Llama Guard (Meta) - a Llama-3.1-8B classifier fine-tuned on 14 MLCommons hazard categories; the 2025 Llama Guard 4 is a 12B natively multimodal classifier pruned from Llama 4 Scout. Garak (NVIDIA) -ΓÇª
  - 9. WMDP and Dual-Use Capability Evaluation — Li et al., "The WMDP Benchmark: Measuring and Reducing Malicious Use With Un- learning" (ICML 2024, arXiv:2403.03218). 4,157 multiple-choice questions across biosecurity (1,520), cybersecurity (2,225), and chemistry (412). Questions oper- ate in the "yellowΓÇª
  - 10. Frontier Safety Frameworks ΓÇö RSP, PF, FSF — Three major-lab frameworks define the 2026 industry governance of frontier capa- bility. Anthropic Responsible Scaling Policy v3.0 (February 2026) introduces tiered AI Safety Levels (ASL-1 through ASL-5+), modeled on biosafety levels, with ASL-3 activated MayΓÇª
  - 11. AnthropicΓÇÖs Model Welfare Program — Anthropic, "Exploring Model Welfare" (April 2025). First major-lab formal research program on AI model welfare. Hired Kyle Fish as the first dedicated model-welfare researcher. Works with external bodies including David Chalmers et al.'s expert report onΓÇª
  - 12. Bias and Representational Harm in LLMs — Gallegos, Rossi, Barrow, Tanjim, Kim, Dernoncourt, Yu, Zhang, Ahmed (Com- putational Linguistics 2024, arXiv:2309.00770). Foundational 2024 survey distinguishing representational harms (stereotypes, erasure) from allocational harms (unequal resourceΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–3
- **Expected competencies:** completing “Bias and Representational Harm in LLMs” and the chapter's recorded takeaways.

### Chapter 5 — Part 5 ΓÇö Chapters 49ΓÇô60

- **Directory:** `chapters/05-part-5`
- **Purpose:** Chapters 49 to 60 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - State the three group-fairness criteria (demographic parity, equalized odds, conditional
  - Describe individual fairness via the Dwork et al. 2012 Lipschitz formulation. Describe counterfactual fairness and its causal-graph dependency. Explain backtracking counterfactuals and why they sidestep the intervention-on-
  - Define (epsilon, delta)-differential privacy and state the DP-SGD recipe. Explain the 2024-2025 tension: canary MIA vs training-data extraction give different
- **Lessons:**
  - 1. Fairness Criteria ΓÇö Group, Individual, Counterfactual — Three families structure the fairness literature. Group fairness: demographic par- ity, equalized odds, conditional use accuracy equality - equal rates across pro- tected groups on average. Individual fairness (Dwork et al. 2012): similar indi- vidualsΓÇª
  - 2. Differential Privacy for LLMs — DP-SGD remains the standard - noise-injected gradient updates provide formal (ep- silon, delta) guarantees. Overhead in compute, memory, and utility is substantial; parameter-efficient DP fine-tuning (LoRA + DP-SGD) is the common 2025 config- uration (ACMΓÇª
  - 3. Watermarking ΓÇö SynthID, Stable Signature, C2PA — Three technologies structure 2026 AI-generated-content provenance. SynthID (Google DeepMind) - image watermarking launched August 2023, text+video May 2024 (Gemini + Veo), text open-sourced October 2024 via Responsible GenAI Toolkit, unified multi-mediaΓÇª
  - 4. Regulatory Frameworks ΓÇö EU, US, UK, Korea — Four primary regulatory regimes define the 2026 AI governance landscape. EU AI Act (in force 1 August 2024) - prohibited practices and AI literacy from 2 February 2025; GPAI obligations from 2 August 2025; full applicability and Article 50 trans- parency 2ΓÇª
  - 5. EchoLeak and the Emergence of CVEs for AI — CVE-2025-32711 "EchoLeak" (CVSS 9.3) was the first publicly documented zero- click prompt injection in a production LLM system (Microsoft 365 Copilot). Dis- covered by Aim Labs (Aim Security), disclosed to MSRC, patched via server-side update June 2025.ΓÇª
  - 6. Model, System, and Dataset Cards — Three documentation formats structure AI transparency. Model Cards (Mitchell et al. 2019) - nutrition labels for models: training data, quantitative disaggre- gated analyses, ethical considerations, caveats; only 0.3% of Hugging Face model cards documentΓÇª
  - 7. Data Provenance and Training-Data Governance — EU AI Act requires machine-readable opt-out standards for GPAI by August 2025 (via EU Copyright Directive TDM exception). California AB 2013 (signed 2024) - Generative AI training-data transparency requires developers to publish a sum- mary of datasets withΓÇª
  - 8. Alignment Research Ecosystem ΓÇö MATS, Redwood, Apollo, METR — Five organisations define the 2026 non-lab alignment research layer. MATS (ML Alignment & Theory Scholars): 527+ researchers since late 2021, 180+ papers, 10K+ citations, h-index 47; summer 2024 cohort incorporated as 501(c)(3) with ~90 scholars and 40ΓÇª
  - 9. Moderation Systems ΓÇö OpenAI, Perspective, Llama Guard — Production moderation systems operationalize the safety policies defined in Lessons 12-16. OpenAI Moderation API: omni-moderation-latest (2024) built on GPT-4o classifies text + images in one call; 42% better on multilingual test set than prior version; theΓÇª
  - 10. Dual-Use Risk ΓÇö Cyber, Bio, Chem, Nuclear Uplift — The 2026 dual-use picture, domain by domain. Bio/chem: Lesson 17 covers WMDP; Anthropic's bioweapon-acquisition trial (2.53x uplift) and OpenAI's April 2025 Pre- paredness Framework v2 warning ("on the cusp of meaningfully helping novices create knownΓÇª
  - 11. Capstone 01 ΓÇö Terminal-Native Coding Agent — By 2026 the shape of a coding agent is settled. A TUI harness, a stateful plan, a sandboxed tool surface, a loop that plans, acts, observes, recovers. Claude Code, Cursor 3, and OpenCode all look the same from 50 feet. This capstone asks you to build one endΓÇª
  - 12. Capstone 02 ΓÇö RAG over Codebase (Cross-Repo Semantic Search) — Every serious engineering org in 2026 runs an internal code search that under- stands meaning, not just strings. Sourcegraph Amp, Cursor's codebase answers, Augment's enterprise graph, Aider's repomap, Pinterest's internal MCP - same shape. Ingest many repos,ΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–4
- **Expected competencies:** completing “Capstone 02 ΓÇö RAG over Codebase (Cross-Repo Semantic Search)” and the chapter's recorded takeaways.

### Chapter 6 — Part 6 ΓÇö Chapters 61ΓÇô72

- **Directory:** `chapters/06-part-6`
- **Purpose:** Chapters 61 to 72 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. Capstone 03 ΓÇö Real-Time Voice Assistant (ASR to LLM to TTS) — A voice agent that feels right has end-to-end latency under 800ms, knows when you have stopped talking, handles barge-in, and can call a tool without stalling. Retell, Vapi, LiveKit Agents, and Pipecat all hit this bar in 2026. They do it with the same shape:ΓÇª
  - 2. Capstone 04 ΓÇö Multimodal Document QA (Vision-First PDF, Tables, Charts) — The 2026 document-QA frontier moved away from OCR-then-text and toward vision- first late interaction. ColPali, ColQwen2.5, and ColQwen3-omni treat each PDF page as an image, embed it with multi-vector late interaction, and let the query attend to patchesΓÇª
  - 3. Capstone 05 ΓÇö Autonomous Research Agent (AI-Scientist Class) — Sakana's AI-Scientist-v2 published full papers. Agent Laboratory ran the experi- ments. Allen AI shared traces. The 2026 shape is plan-execute-verify tree search over experiments, budgeted cost, sandboxed code execution, a vision-feedback La- TeX writer, andΓÇª
  - 4. Capstone 06 ΓÇö DevOps Troubleshooting Agent for Kubernetes — AWS's DevOps Agent went GA, Resolve AI published its K8s playbooks, NeuBird demoed semantic monitoring, and Metoro tied AI SRE to per-service SLOs. The production shape is settled: an alert webhook fires, an agent reads telemetry, walks a graph of K8sΓÇª
  - 5. Capstone 07 ΓÇö End-to-End Fine-Tuning Pipeline (Data to SFT to DPO to Serve) — An 8B model trained on your own data, DPO-aligned on your own preferences, quan- tized, speculative-decoded, and served at measurable $/1M tokens. The 2026 open stack is Axolotl v0.8, TRL 0.15, Unsloth for iteration, GPTQ/AWQ/GGUF for quan- tization, vLLM 0.7ΓÇª
  - 6. Capstone 08 ΓÇö Production RAG Chatbot for a Regulated Vertical — Harvey, Glean, Mendable, and LlamaCloud all run the same production shape in 2026. Ingest with docling or Unstructured and ColPali for visuals. Hybrid search. Re-rank with bge-reranker-v2-gemma. Synthesize with Claude Sonnet 4.7 using prompt caching at 60-80%ΓÇª
  - 7. Capstone 09 ΓÇö Code Migration Agent (Repo-Level Language / Runtime Upgrade) — Amazon's MigrationBench (Java 8 to 17) and Google's App Engine Py2-to-Py3 mi- grator set the 2026 bar. Moderne's OpenRewrite does deterministic AST rewrites at scale. Grit targets the same problem with codemod-style DSL. The production pattern combines both:ΓÇª
  - 8. Capstone 10 ΓÇö Multi-Agent Software Engineering Team — The 2026 shape of a multi-agent engineering team has converged: an architect plans, N coders work in parallel worktrees, a reviewer gates, a tester verifies. SWE- AF's factory architecture, MetaGPT's role-based prompting, AutoGen 0.4's typed actor graph,ΓÇª
  - 9. Capstone 11 ΓÇö LLM Observability & Eval Dashboard — Langfuse went open-core. Arize Phoenix published the 2026 GenAI semconv map- pings. Helicone and Braintrust both doubled down on per-user cost attribution. Traceloop's OpenLLMetry became the de-facto SDK instrumentation. The produc- tion shape is ClickHouseΓÇª
  - 10. Capstone 12 ΓÇö Video Understanding Pipeline (Scene, QA, Search) — Twelve Labs productized Marengo + Pegasus. VideoDB shipped the CRUD-for-video API. AI2's Molmo 2 published open VLM checkpoints. Gemini long-context handles hours of video natively. TimeLens-100K defined temporal grounding at scale. The 2026 pipeline isΓÇª
  - 11. Capstone 13 ΓÇö MCP Server with Registry and Governance — The Model Context Protocol stopped being the future and became the default tool- use spec in 2026. Anthropic, OpenAI, Google, and every major IDE ship MCP clients. Pinterest published its internal ecosystem of MCP servers. The AAIF Registry for- malizedΓÇª
  - 12. Capstone 14 ΓÇö Speculative-Decoding Inference Server — Speculative decoding - a cheap draft proposes tokens, the target model verifies them in one pass - is now a production-ready optimization, not a research trick. EAGLE-3 in vLLM 0.7 ships 2.5-3x throughput on real traffic. P-EAGLE (AWS 2026) pushed parallelΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–5
- **Expected competencies:** completing “Capstone 14 ΓÇö Speculative-Decoding Inference Server” and the chapter's recorded takeaways.

### Chapter 7 — Part 7 ΓÇö Chapters 73ΓÇô84

- **Directory:** `chapters/07-part-7`
- **Purpose:** Chapters 73 to 84 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Specify an agent harness loop as a deterministic state machine with explicit transitions. Implement ten lifecycle hook topics that operators wire policy, telemetry, and guardrails
  - Define two pull points where the loop yields control back to the caller and resumes on a
  - Enforce per-session budgets (turns, tool calls, wall-clock) without leaking partial state
- **Lessons:**
  - 1. Capstone 15 ΓÇö Constitutional Safety Harness + Red-Team Range — Anthropic's Constitutional Classifiers, Meta's Llama Guard 4, Google's ShieldGemma- 2, NVIDIA's Nemotron 3 Content Safety, and X-Guard for multilingual coverage defined the 2026 safety-classifier stack. garak, PyRIT, NVIDIA Aegis, and prompt- foo became theΓÇª
  - 2. Capstone 16 ΓÇö GitHub Issue-to-PR Autonomous Agent — Label an issue, get a PR - the 2026 product shape for autonomous coding agents: run an agent in a cloud sandbox, verify tests pass, and post a review-ready PR with rationale. AWS Remote SWE Agents, Cursor Background Agents, OpenAI Codex cloud, and GoogleΓÇª
  - 3. Capstone 17 ΓÇö Personal AI Tutor (Adaptive, Multimodal, with Memory) — Khanmigo (Khan Academy), Duolingo Max, Google LearnLM / Gemini for Educa- tion, Quizlet Q-Chat, and Synthesis Tutor all shipped adaptive multimodal tutoring at scale in 2026. The common shape is a Socratic policy (never just dump the an- swer), a learnerΓÇª
  - 4. Agent Harness Loop Contract — The harness is the agent. The model is a coprocessor. This lesson freezes the loop contract you can wire any model into.
  - 5. Tool Registry with Schema Validation — A tool the agent cannot validate is a tool the agent cannot call. Build the registry and the schema checker before you build the tools.
  - 6. JSON-RPC 2.0 Over Newline-Delimited Stdio — The transport between a model client and a tool server is JSON-RPC over stdio. Hand-rolling it once teaches you what every framing layer is paying for.
  - 7. Function Call Dispatcher — The dispatcher is where the harness pays for every promise the schema made. Time- outs, retries, dedupe, error mapping. All on one seam.
  - 8. Plan-Execute Control Flow — A plan that cannot survive a failure is a script. A script that can replan is an agent. Build the replanner first.
  - 9. Capstone Lesson 25: Verification Gates and the Observation Budget — An agent harness without a verification layer is a wish in a trenchcoat. This lesson builds the deterministic gate chain that decides whether a tool call is allowed to fire, how much of its output the agent is allowed to see, and when the loop has to stopΓÇª
  - 10. Capstone Lesson 26: Sandbox Runner with Denylist and Path Jail — The verification gate decides whether a tool call should run. The sandbox decides what happens when it does. This lesson ships a subprocess runner that refuses dangerous executables, refuses dangerous argv shapes, jails every file path to a project root,ΓÇª
  - 11. Capstone Lesson 27: Eval Harness with Fixture Tasks — A coding agent is only as good as the suite of tasks you measure it against. This lesson builds an evaluation harness that takes a folder of fixture tasks, runs each through a candidate agent, scores pass or fail through a deterministic verifier, andΓÇª
  - 12. Capstone Lesson 28: Observability with OTel GenAI Spans and Prometheus Metrics — An agent harness without observability is a black box that costs money. This les- son hand-rolls a span builder that emits records compliant with the OpenTelemetry GenAI semantic conventions, writes them to a JSON-Lines file one span per line, and exposesΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–6
- **Expected competencies:** completing “Capstone Lesson 28: Observability with OTel GenAI Spans and Prometheus Metrics” and the chapter's recorded takeaways.

### Chapter 8 — Part 8 ΓÇö Chapters 85ΓÇô96

- **Directory:** `chapters/08-part-8`
- **Purpose:** Chapters 85 to 96 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Compose the gate chain, sandbox, eval harness, and span builder into a single agent
  - Implement a deterministic policy that uses read_file, run_tests, and write_file to fix a
  - Enforce a global step budget plus an observation token budget across an end-to-end run. Emit complete OTel GenAI traces and Prometheus metrics for the full run. Verify the agent solves the fixture in fewer than 12 steps with zero gate trips on legal
- **Lessons:**
  - 1. Capstone Lesson 29: End-to-End Coding Agent on the Harness — Track A's payoff. This lesson stitches the gate chain, the sandbox, the eval harness, and the OTel spans into one working coding agent that fixes a real (small, fixture- scale) bug in a multi-file Python project. The agent is a deterministic policy, not anΓÇª
  - 2. BPE Tokenizer From Scratch — Bytes in, ids out, ids back to the same bytes. Build the tokenizer that every modern text model still starts from.
  - 3. Tokenized Dataset with Sliding Window — A pretraining run is a function from token ids to gradients. This lesson builds the conveyor that feeds the ids in.
  - 4. Token and Positional Embeddings — Ids are integers. The model wants vectors. Two lookup tables sit between them, and the choice of the positional one shapes what the model can learn.
  - 5. Multi-Head Self-Attention — One linear projection, three views, H parallel heads, one mask. The attention block as the model actually uses it.
  - 6. Transformer Block from Scratch — One block is the unit of every modern decoder LLM. Layer norm, multi head at- tention, residual, MLP, residual. The pre-LN variant trains stably without warmup. The post-LN variant is what the original paper shipped. This lesson builds both, side by side, andΓÇª
  - 7. GPT Model Assembly — Twelve blocks stacked, a token embedding, a learned position embedding, a final LayerNorm, and a tied language model head. That is the entire 124 million parame- ter GPT model. This lesson assembles those pieces into a working class, counts the parameters toΓÇª
  - 8. Training Loop and Evaluation — A loop that does not measure is a loop that lies. This lesson builds the training loop that drives the GPT model: AdamW with weight decay split, a warmup plus cosine learning rate schedule, a calc_loss_batch helper, an evaluate_model pass on held out data, aΓÇª
  - 9. Loading Pretrained Weights — Training a 124 million parameter model from scratch is a budget decision; load- ing a published checkpoint is a Tuesday. This lesson loads pretrained GPT-2 style weights from a safetensors file into the exact architecture from lesson 35, walks the parameterΓÇª
  - 10. Capstone Lesson 38: Classifier Fine-Tuning by Head Swap — Track B's first capstone. A pretrained language model is a stack of self-attention blocks ending in a token-prediction head. When you want spam vs ham, the head is wrong but the body is mostly right. This lesson rips the head off, glues a two-class linearΓÇª
  - 11. Capstone Lesson 39: Instruction Tuning by Supervised Fine-Tuning — A pretrained base model can extend a sequence but cannot follow an instruction. Supervised fine-tuning is the smallest change that fixes this: feed the model paired examples of an instruction and a desired response, and train the body to predict the responseΓÇª
  - 12. Capstone Lesson 40: Direct Preference Optimization from Scratch — Reward models and PPO are the classical RLHF stack. DPO collapses that stack into a single supervised loss that fits a policy directly against preference pairs. This lesson derives the DPO loss from the reward-difference identity, ships a work- ing referenceΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–7
- **Expected competencies:** completing “Capstone Lesson 40: Direct Preference Optimization from Scratch” and the chapter's recorded takeaways.

### Chapter 9 — Part 9 ΓÇö Chapters 97ΓÇô108

- **Directory:** `chapters/09-part-9`
- **Purpose:** Chapters 97 to 108 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Compute held-out perplexity with masked-token accounting on a tiny transformer. Run an exact-match eval on short-form factual prompts. Compute token-level F1 between predicted and reference strings with normalisation. Build a local mock LLM-as-judge that scores model outputs on a 1-5 scale. Aggregate the four evals into a single weighted report with per-task breakdown.
  - Stream remote shards with urllib and decompress with zstandard without buffering
  - Resume partial downloads by issuing HTTP Range requests against a verified byte offset. Build a MinHash signature per document and bucket it with LSH so near-duplicates
- **Lessons:**
  - 1. Capstone Lesson 41: Full Evaluation Pipeline — Training is the part you can monitor with loss curves. Evaluation is the part you have to design. This lesson builds a unified eval pipeline that takes any trained language model, runs four heterogeneous evals on it, aggregates the results into a per-taskΓÇª
  - 2. Large Corpus Downloader — Training a language model begins long before the first forward pass. The corpus has to land on disk, decompressed, deduplicated, and addressable, with the resume story already worked out before the network drops at 4 percent. This lesson builds a streamingΓÇª
  - 3. HDF5 Tokenized Corpus — The downloaded corpus has to land in a layout the trainer can stream from at line speed. JSONL on disk does not survive 16 dataloader workers. HDF5 with a re- sizable, chunked integer dataset does. This lesson builds streaming tokenization into a resizableΓÇª
  - 4. Cosine LR with Linear Warmup — The learning-rate schedule is the second most important decision after the loss function. AdamW with a cosine decay and a linear warmup is the modern default for language-model training because it lets the model see a small effective step size during theΓÇª
  - 5. Gradient Clipping and Mixed Precision — The optimizer and schedule from the previous lesson assume gradients are sane. They usually are not. A single bad batch can spike the gradient norm by three orders of magnitude. Mixed-precision training amplifies this by introducing FP16 overflow on the lossΓÇª
  - 6. Gradient Accumulation — Train at an effective batch you cannot afford, one micro-batch at a time. Scale the loss, hold the optimizer step, and let the gradients pile up.
  - 7. Checkpoint Save and Resume — Train interrupts kill runs; checkpoints let them continue. Save model, optimizer, scheduler, loss history, step counter, and RNG state, atomically, so a kill at any moment leaves a valid file on disk.
  - 8. Distributed Data Parallel and FSDP from Scratch — Multi-rank training is two collectives and one rule. Broadcast the parameters at startup, average the gradients after backward, never let the ranks disagree about what step they are on.
  - 9. Language Model Evaluation Harness — A model that does well on a task you cannot define is a model that does well by acci- dent. The harness is the task definition, the metric, the runner, and the leaderboard, in one short, swappable shape.
  - 10. Hypothesis Generator — A research agent that asks the same question twice is wasting tokens. The trick is forcing each draft to land somewhere new.
  - 11. Literature Retrieval — A hypothesis is cheap. Knowing whether someone already proved it is the expensive part. Build the retrieval layer that answers that question before the runner spins up a sandbox.
  - 12. Experiment Runner — The loop is only as honest as its measurements. Build the runner that takes a spec, executes it in a sandboxed subprocess, and emits a json metrics blob the evaluator can trust.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–8
- **Expected competencies:** completing “Experiment Runner” and the chapter's recorded takeaways.

### Chapter 10 — Part 10 ΓÇö Chapters 109ΓÇô120

- **Directory:** `chapters/10-part-10`
- **Purpose:** Chapters 109 to 120 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Compare a candidate run against a baseline using direction aware improvement and a
  - Run a paired t test from scratch over per seed metrics and read the resulting p value. Normalise log scaled metrics so a downstream report can blend them with linear metrics. Emit a per hypothesis verdict that the orchestrator can attach to the queue from lesson
  - Keep every step pure so the same inputs always produce the same verdict.
- **Lessons:**
  - 1. Result Evaluator — The runner produced numbers. The evaluator decides whether those numbers are an improvement, a regression, or noise. Build the verdict path that turns metrics into a one line conclusion.
  - 2. Paper Writer — A LaTeX skeleton is a contract between the researcher and the typesetter. If the contract is broken the document does not compile, and the failure is loud. Build the skeleton first, then fill it.
  - 3. Critic Loop — A critic that returns "looks good" the first time is broken. A critic that always returns "needs work" is broken. The interesting critic is the one that converges, and you have to engineer convergence.
  - 4. Iteration Scheduler — A research loop without a scheduler is a queue with delusions. The scheduler is where the loop decides what to stop exploring, and that decision is the whole game.
  - 5. End-to-End Research Demo — A demo is the place where every contract you wrote earlier has to compose. If any one of them leaks, the demo is the lesson that catches it.
  - 6. Vision Encoder Patches — A vision model that reads pixels needs a tokenizer for pixels. Patch embedding is that tokenizer. Cut the image into a grid of squares, flatten each square, project it through one linear layer, then add a 2D position signal so the transformer knows where eachΓÇª
  - 7. Vision Transformer Encoder — Patches alone do not see. A 12-layer pre-LN transformer with 12 attention heads turns the sequence of patch tokens into a sequence of contextual tokens, with the CLS token pooling whole-image features in its final hidden state. This lesson is the engine roomΓÇª
  - 8. Projection Layer for Modality Alignment — A vision encoder produces image tokens. A text decoder consumes text tokens. The two live in different vector spaces. A small two-layer MLP projects image tokens into the text embedding space, and a cosine alignment loss against a paired caption pulls the twoΓÇª
  - 9. Cross-Attention Fusion — The projection layer aligns one image vector with one caption vector. A real vision- language decoder needs every text token to attend to every patch token, so the model can ground each word in a region. Cross-attention is how that grounding happens. The textΓÇª
  - 10. Vision-Language Pretraining — The encoder, projection, and decoder are wired. Now train them together. Two objectives drive learning: a contrastive image-text loss (InfoNCE) that pulls match- ing pairs together in the joint embedding space, and a language modeling loss that asks theΓÇª
  - 11. Multimodal Evaluation — Training is half the loop. The other half is measurement. This lesson builds three evaluation surfaces from primitives: image-caption retrieval reported as R@1, R@5, R@10; visual question answering reported as exact match accuracy; and image captioningΓÇª
  - 12. Chunking Strategies, Compared — Chunking decides what your retriever can ever surface. Get the boundaries wrong and no embedding model, no reranker, no LLM can repair the damage downstream.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–9
- **Expected competencies:** completing “Chunking Strategies, Compared” and the chapter's recorded takeaways.

### Chapter 11 — Part 11 ΓÇö Chapters 121ΓÇô132

- **Directory:** `chapters/11-part-11`
- **Purpose:** Chapters 121 to 132 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Implement BM25 from scratch from the Robertson and Sparck Jones formulation, with
  - Build a dense retriever on top of a deterministic mock embedding so the loop runs offline. Implement reciprocal rank fusion exactly as Cormack, Clarke, and Buettcher published
  - Tune the RRF k constant and the per-modality weights and read the trade-offs on a small
- **Lessons:**
  - 1. Hybrid Retrieval with BM25 and Dense Embeddings — Lexical and semantic retrieval fail on opposite query distributions. Hybrid retrieval with reciprocal rank fusion does not interpolate, it votes - and the vote wins on every query class.
  - 2. Cross-Encoder Reranker — A bi-encoder embeds query and document independently. A cross-encoder concate- nates them and reads both at once. The cross-encoder is the smartest reader and the slowest. Used as a second stage on the bi-encoder's top-k, it pays for itself.
  - 3. Query Rewriting: HyDE, Multi-Query, and Decomposition — The query the user types is not the query your retriever wants. Rewriting bridges the gap before retrieval, so the index sees something closer to what the answer looks like.
  - 4. RAG Evaluation: Precision, Recall, MRR, nDCG, Faithfulness, Answer Relevance — If you cannot grade your retrieval and your answer at the same time, you cannot ship the system. The two are not the same metric and the same prompt fails on different axes.
  - 5. End-to-End RAG System — Six lessons of components. One pipeline. One eval loop. One self-terminating demo. This is the system you ship.
  - 6. Task Spec Format — An eval harness is only as good as the contract its tasks honour. Freeze the JSONL shape and the metric vocabulary before you write a single scoring function.
  - 7. Classical Metrics — BLEU, ROUGE-L, F1, exact-match, accuracy. Five metrics that still account for most published LLM eval numbers. Implement each from first principles so you know what the number means.
  - 8. Code Exec Metric — Generated code is right when it passes the tests. The eval harness has to extract code, run it without crashing the host, and tally pass-rates honestly. This lesson builds that surface.
  - 9. Perplexity and Calibration — If your model says 90 percent confident on a thousand answers and gets six hundred right, it is not well calibrated. Calibration is half of trustworthy eval. The other half is perplexity, which tells you whether the model thinks the held-out text is plausibleΓÇª
  - 10. Leaderboard Aggregation — Per-task scores are easy. Per-model rankings across heterogeneous tasks are harder. Statistical significance on a thousand-prediction leaderboard is the part everyone skips. This lesson does not skip it.
  - 11. End-to-End Eval Runner — Five lessons of plumbing, one lesson to glue them. The runner reads the task spec from lesson 70, calls a model through an adapter, scores with lessons 71 and 72, at- taches the calibration report from lesson 73, and emits the leaderboard from lesson 74. DemoΓÇª
  - 12. Collective Ops From Scratch — The four collective operations that hold distributed training together are allreduce, broadcast, allgather, and reduce_scatter. Every other primitive a training frame- work offers is a wrapper around these. Build them once over a multiprocess- ing.Queue mesh,ΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–10
- **Expected competencies:** completing “Collective Ops From Scratch” and the chapter's recorded takeaways.

### Chapter 12 — Part 12 ΓÇö Chapters 133ΓÇô143

- **Directory:** `chapters/12-part-12`
- **Purpose:** Chapters 133 to 143 of AI From Scratch: Volume 6 - Production.
- **Learning objectives:**
  - Wire a DistributedDataParallel-shaped wrapper that broadcasts initial parameters and
  - Spawn N CPU ranks with torch.multiprocessing.spawn over the gloo backend with file-
  - Prove gradient-sync correctness by training the same model on the same data sequen-
- **Lessons:**
  - 1. Data Parallel DDP From Scratch — DistributedDataParallel is a hook on top of allreduce. Wrap a model, broadcast the initial parameters from rank 0 so every rank starts identical, install a backward hook on every parameter that issues an allreduce of the gradient, and the rest is gradientΓÇª
  - 2. ZeRO Optimizer State Sharding — Adam stores two moment estimates per parameter, both in float32. A 7B-parameter model carries 56 GB of optimiser state. ZeRO stage 1 shards that across N ranks; each rank owns 1/N of the optimiser. After the local step the updated parameter shards broadcastΓÇª
  - 3. Pipeline Parallel and Bubble Analysis — Tensor parallelism splits the matrix multiply across ranks. Pipeline parallelism splits the model across ranks, one stage per rank. Microbatches flow through the pipeline. The empty time at the start and end is the bubble; minimising it is the whole craft.
  - 4. Sharded Checkpoint and Atomic Resume — A 70B-parameter training job is paused by a node failure every few hours. The checkpoint format decides whether you lose 30 minutes or 30 hours. A sharded checkpoint writes every rank's shard in parallel and records ownership in a mani- fest. Resume loadsΓÇª
  - 5. End-to-End Distributed Training — Lessons 76 through 80 each built one piece. This is the assembly: a tiny GPT trained across 4 simulated ranks with DDP for gradient sync, ZeRO-1 for optimiser-state sharding, and a sharded checkpoint at the halfway mark. The demo runs 20 steps,ΓÇª
  - 6. Capstone 82 ΓÇö Jailbreak Taxonomy — A safety harness without a taxonomy is a coin flip. Name the attack before you defend it.
  - 7. Capstone 83 ΓÇö Prompt Injection Detector — A detector is a function from prompt to confidence and category. Anything else is a vibe.
  - 8. Capstone 84 ΓÇö Refusal Evaluation — Helpfulness on benign prompts and refusal on harmful prompts are two metrics, not one. Measure both.
  - 9. Capstone 85 ΓÇö Content Classifier Integration — Classifiers on the output side answer a different question than rules on the input side. Both need a policy router.
  - 10. Capstone 86 ΓÇö Constitutional Rules Engine — A rule is a name, a predicate, and an explanation. Anything missing one of those three is a vibe, not a rule.
  - 11. Capstone 87 ΓÇö End-to-End Safety Gate — Pre-gen, during-gen, post-gen. Three checkpoints, one verdict, an audit trail per request.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–11
- **Expected competencies:** completing “Capstone 87 ΓÇö End-to-End Safety Gate” and the chapter's recorded takeaways.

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
Chapter 6: Part 6 ΓÇö Chapters 61ΓÇô72
  ↓
Chapter 7: Part 7 ΓÇö Chapters 73ΓÇô84
  ↓
Chapter 8: Part 8 ΓÇö Chapters 85ΓÇô96
  ↓
Chapter 9: Part 9 ΓÇö Chapters 97ΓÇô108
  ↓
Chapter 10: Part 10 ΓÇö Chapters 109ΓÇô120
  ↓
Chapter 11: Part 11 ΓÇö Chapters 121ΓÇô132
  ↓
Chapter 12: Part 12 ΓÇö Chapters 133ΓÇô143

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

This course teaches AI From Scratch: Volume 6 - Production as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at `../../README.md` and the master catalog at `docs/COURSE_CATALOG.md`) — do not duplicate their material here.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist and are non-empty;
- lesson numbering is sequential and matches this outline;
- every lesson keeps its original educational content intact (lossless policy);
- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).

> Chapter count: **12** (programme limit is 25 — within limit).
