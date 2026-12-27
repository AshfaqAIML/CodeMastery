# AI From Scratch: Volume 3 - Language — Chapter Outline

> Course ID `AI-FROM-SCRATCH-VOL3-LANGUAGE` · domain `artificial-intelligence` · 4 chapters · 45 lessons.
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Natural language processing from foundations to advanced: tokenization, text representation, word embeddings, plus a deep dive into transformers.

## Target Audience

Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.

## Prerequisites

None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.

## Learning Outcomes

- Implement scaled dot-product self-attention from scratch using only NumPy, including
- Build a multi-head attention layer that splits heads, computes parallel attention, and
- Trace how the attention matrix captures token relationships and explain why scaling by

## Complete Chapter Index

### Chapter 1 — Part 1 ΓÇö Chapters 1ΓÇô12

- **Directory:** `chapters/01-part-1`
- **Purpose:** Chapters 1 to 12 of AI From Scratch: Volume 3 - Language.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. Text Processing ΓÇö Tokenization, Stemming, Lemmatization — Language is continuous. Models are discrete. Preprocessing is the bridge.
  - 2. Bag of Words, TF-IDF, and Text Representation — Count first, think later. TF-IDF still beats embeddings on well-defined tasks in 2026.
  - 3. Word Embeddings ΓÇö Word2Vec from Scratch — A word is the company it keeps. Train a shallow net on that idea and geometry falls out.
  - 4. GloVe, FastText, and Subword Embeddings — Word2Vec trained one embedding per word. GloVe factorized the co-occurrence matrix. FastText embedded the pieces. BPE bridged to transformers.
  - 5. Sentiment Analysis — The canonical NLP task. Most of what you need to know about classical text classi- fication shows up here.
  - 6. Named Entity Recognition — Pull the names out. Sounds easy until you deal with ambiguous boundaries, nested entities, and domain jargon.
  - 7. POS Tagging and Syntactic Parsing — Grammar was unfashionable for a while. Then every LLM pipeline needed to vali- date structured extraction, and it came back.
  - 8. CNNs and RNNs for Text — Convolutions learn n-grams. Recurrences remember. Both are superseded by at- tention. Both still matter on constrained hardware.
  - 9. Sequence-to-Sequence Models — Two RNNs pretending to be a translator. The bottleneck they hit is the reason attention exists.
  - 10. Attention Mechanism ΓÇö The Breakthrough — The decoder stops squinting at a compressed summary and starts looking at the whole source. Everything after this is attention plus engineering.
  - 11. Machine Translation — Translation is the task that paid for NLP research for thirty years and keeps paying now.
  - 12. Text Summarization — Extractive systems tell you what the document said. Abstractive systems tell you what the author meant. Different tasks, different pitfalls.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** none (course start)
- **Expected competencies:** completing “Text Summarization” and the chapter's recorded takeaways.

### Chapter 2 — Part 2 ΓÇö Chapters 13ΓÇô24

- **Directory:** `chapters/02-part-2`
- **Purpose:** Chapters 13 to 24 of AI From Scratch: Volume 3 - Language.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. Question Answering Systems — Three systems shaped modern QA. Extractive found spans. Retrieval-augmented grounded them in documents. Generative produced answers. Every modern AI assistant is a mix of the three.
  - 2. Information Retrieval and Search — BM25 is precise but brittle. Dense casts a wide net but misses keywords. Hybrid is the 2026 default. Everything else is tuning.
  - 3. Topic Modeling ΓÇö LDA and BERTopic — LDA: documents are mixtures of topics, topics are distributions over words. BERTopic: documents cluster in embedding space, clusters are topics. Same goal, different decompositions.
  - 4. Text Generation Before Transformers ΓÇö N-gram Language Models — If a word is surprising, the model is bad. Perplexity makes surprise a number. Smoothing keeps it finite.
  - 5. Chatbots ΓÇö Rule-Based to Neural to LLM Agents — ELIZA replied with pattern matches. DialogFlow mapped intents. GPT answered from weights. Claude runs tools and verifies. Each era solved the previous one's worst failure.
  - 6. Multilingual NLP — One model, 100+ languages, zero training data for most of them. Cross-lingual transfer is the practical miracle of the 2020s.
  - 7. Subword Tokenization ΓÇö BPE, WordPiece, Unigram, SentencePiece — Word tokenizers choke on unseen words. Character tokenizers blow up sequence length. Subword tokenizers split the difference. Every modern LLM ships on one.
  - 8. Structured Outputs & Constrained Decoding — Ask an LLM for JSON. Get JSON most of the time. In production, "most" is the problem. Constrained decoding turns "most" into "always" by editing the logits before sampling.
  - 9. Natural Language Inference ΓÇö Textual Entailment — "t entails h" means a human reading t would conclude h is true. NLI is the task of predicting entailment / contradiction / neutral. Boring on the surface, load-bearing in production.
  - 10. Embedding Models ΓÇö The 2026 Deep Dive — Word2Vec gave you a vector per word. Modern embedding models give you a vector per passage, cross-lingual, with sparse, dense, and multi-vector views, sized to fit your index. Pick wrong and your RAG retrieves the wrong thing.
  - 11. Chunking Strategies for RAG — Chunking configuration influences retrieval quality as much as the choice of embed- ding model (Vectara NAACL 2025). Get chunking wrong and no amount of reranking saves you.
  - 12. Coreference Resolution — "She called him. He did not answer. The doctor was at lunch." Three references to two people and nobody is named. Coreference resolution figures out who is who.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–1
- **Expected competencies:** completing “Coreference Resolution” and the chapter's recorded takeaways.

### Chapter 3 — Part 3 ΓÇö Chapters 25ΓÇô36

- **Directory:** `chapters/03-part-3`
- **Purpose:** Chapters 25 to 36 of AI From Scratch: Volume 3 - Language.
- **Learning objectives:**
  - Implement scaled dot-product self-attention from scratch using only NumPy, including
  - Build a multi-head attention layer that splits heads, computes parallel attention, and
  - Trace how the attention matrix captures token relationships and explain why scaling by
- **Lessons:**
  - 1. Entity Linking & Disambiguation — NER found "Paris." Entity linking decides: Paris, France? Paris Hilton? Paris, Texas? Paris (the Trojan prince)? Without linking, your knowledge graph stays ambiguous.
  - 2. Relation Extraction & Knowledge Graph Construction — NER found the entities. Entity linking anchored them. Relation extraction finds the edges between them. A knowledge graph is the sum of nodes, edges, and their provenance.
  - 3. LLM Evaluation ΓÇö RAGAS, DeepEval, G-Eval — Exact-match and F1 miss semantic equivalence. Human review does not scale. LLM-as-judge is the production answer - with enough calibration to trust the num- ber.
  - 4. Long-Context Evaluation ΓÇö NIAH, RULER, LongBench, MRCR — Gemini 3 Pro advertises 10M tokens of context. At 1M tokens, 8-needle MRCR drops to 26.3%. Advertised Γëáusable. Long-context evaluation tells you the actual capacity of the model you are shipping on.
  - 5. Dialogue State Tracking — "I want a cheap restaurant in the northΓÇª actually make it moderateΓÇª and add Ital- ian." Three turns, three state updates. DST keeps the slot-value dict in sync so the booking works.
  - 6. Why Transformers ΓÇö The Problems with RNNs — RNNs process tokens one at a time. Transformers process all tokens at once. That single architectural bet changed every scaling curve in deep learning after 2017.
  - 7. Self-Attention from Scratch — Attention is a lookup table where every word asks "who matters to me?" - and learns the answer.
  - 8. Multi-Head Attention — One attention head learns one relation at a time. Eight heads learn eight. Heads are free. Take more of them.
  - 9. Positional Encoding ΓÇö Sinusoidal, RoPE, ALiBi — Attention is permutation-invariant. "The cat sat on the mat" and "mat the on sat cat the" produce the same output without positional signal. Three algorithms fix it - each with a different bet on what "position" means.
  - 10. The Full Transformer ΓÇö Encoder + Decoder — Attention is the star. Everything else - residuals, normalization, feed-forward, cross-attention - is the scaffolding that lets you stack it deep.
  - 11. BERT ΓÇö Masked Language Modeling — GPT predicts the next word. BERT predicts a missing word. One sentence of differ- ence - and half a decade of everything embedding-shaped.
  - 12. GPT ΓÇö Causal Language Modeling — BERT sees both sides. GPT sees only the past. The triangle mask is the most con- sequential single line of code in modern AI.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–2
- **Expected competencies:** completing “GPT ΓÇö Causal Language Modeling” and the chapter's recorded takeaways.

### Chapter 4 — Part 4 ΓÇö Chapters 37ΓÇô45

- **Directory:** `chapters/04-part-4`
- **Purpose:** Chapters 37 to 45 of AI From Scratch: Volume 3 - Language.
- **Learning objectives:**
  - See the recorded objectives inside each lesson manuscript.
- **Lessons:**
  - 1. T5, BART ΓÇö Encoder-Decoder Models — Encoders understand. Decoders generate. Put them back together and you get a model built for input ΓåÆoutput tasks: translate, summarize, rewrite, transcribe.
  - 2. Vision Transformers (ViT) — An image is a grid of patches. A sentence is a grid of tokens. The same transformer eats both.
  - 3. Audio Transformers ΓÇö Whisper Architecture — Audio is an image of frequency over time. Whisper is a ViT that eats mel spectro- grams and speaks back.
  - 4. Mixture of Experts (MoE) — A dense 70B transformer activates every parameter for every token. A 671B MoE activates only 37B per token and beats it on every benchmark. Sparsity is the most important scaling idea of the decade.
  - 5. KV Cache, Flash Attention & Inference Optimization — Training is parallel and FLOP-bound. Inference is serial and memory-bound. Differ- ent bottleneck, different tricks.
  - 6. Scaling Laws — The 2020 Kaplan paper said: bigger model, lower loss. The 2022 Hoffmann paper said: you were under-training. Compute goes into two buckets - parameters and tokens - and the split is not obvious.
  - 7. Build a Transformer from Scratch ΓÇö The Capstone — Thirteen lessons. One model. No shortcuts.
  - 8. Attention Variants ΓÇö Sliding Window, Sparse, Differential — Full attention is a circle. Every token sees every token, and memory pays the price. Four variants bend the shape of the circle and recover half the cost.
  - 9. Speculative Decoding ΓÇö Draft, Verify, Repeat — Autoregressive decoding is serial. Each token waits for the previous one. Specu- lative decoding breaks the chain: a cheap model drafts N tokens, the expensive model verifies all N in one forward pass. When the draft is right you paid one big forward for NΓÇª
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–3
- **Expected competencies:** completing “Speculative Decoding ΓÇö Draft, Verify, Repeat” and the chapter's recorded takeaways.

## Course Progression Map

START
Chapter 1: Part 1 ΓÇö Chapters 1ΓÇô12
  ↓
Chapter 2: Part 2 ΓÇö Chapters 13ΓÇô24
  ↓
Chapter 3: Part 3 ΓÇö Chapters 25ΓÇô36
  ↓
Chapter 4: Part 4 ΓÇö Chapters 37ΓÇô45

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

This course teaches AI From Scratch: Volume 3 - Language as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at `../../README.md` and the master catalog at `docs/COURSE_CATALOG.md`) — do not duplicate their material here.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist and are non-empty;
- lesson numbering is sequential and matches this outline;
- every lesson keeps its original educational content intact (lossless policy);
- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).

> Chapter count: **4** (programme limit is 25 — within limit).
