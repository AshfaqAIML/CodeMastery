# AI From Scratch: Volume 1 - Foundations — Chapter Outline

> Course ID `AI-FROM-SCRATCH-VOL1-FOUNDATIONS` · domain `artificial-intelligence` · 5 chapters · 52 lessons.
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Foundations for AI engineering: environment setup, the math (linear algebra, calculus, probability, statistics, optimization), and machine learning fundamentals.

## Target Audience

Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.

## Prerequisites

None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.

## Learning Outcomes

- Set up Python 3.11+, Node.js 20+, and Rust toolchains from scratch Configure virtual environments and package managers for reproducible builds Verify GPU access with CUDA/MPS and run a test tensor operation Understand the four-layer stack: system, packages, runtimes, AI libraries
- Configure git identity and use the daily workflow of add, commit, and push Create and merge branches for isolated experiments without breaking main Write a .gitignore that excludes model checkpoints and large binary files Navigate the commit history with git log to understand project evolution
- Verify local GPU availability using nvidia-smi and PyTorch's CUDA API Configure Google Colab with a T4 GPU for free cloud-based experiments Benchmark matrix multiplication on CPU vs GPU and measure the speedup Estimate the largest model that fits in your VRAM using the fp16 rule of thumb
- Implement vector and matrix operations (addition, dot product, matrix multiply) from
- Explain geometrically what the dot product, projection, and Gram-Schmidt process do Determine linear independence, rank, and basis of a set of vectors using row reduction Connect linear algebra concepts to their AI applications: embeddings, attention scores,
- Build a Matrix class with element-wise operations, matrix multiplication, transpose, de-
- Implement numerically stable softmax and log-sum-exp using the max-subtraction trick Identify overflow, underflow, and catastrophic cancellation in floating-point computa-
- Verify analytical gradients against numerical gradients using centered finite differences Explain why bfloat16 is preferred over float16 for training and how loss scaling prevents
- Implement L1, L2, cosine, Mahalanobis, Jaccard, and edit distance functions from
- Implement logistic regression from scratch using the sigmoid function and binary cross-
- Compute and interpret precision, recall, F1 score, and the confusion matrix for binary
- Explain why MSE fails for classification and why binary cross-entropy produces a convex

## Complete Chapter Index

### Chapter 1 — Part 1 ΓÇö Chapters 1ΓÇô12

- **Directory:** `chapters/01-part-1`
- **Purpose:** Chapters 1 to 12 of AI From Scratch: Volume 1 - Foundations.
- **Learning objectives:**
  - Set up Python 3.11+, Node.js 20+, and Rust toolchains from scratch Configure virtual environments and package managers for reproducible builds Verify GPU access with CUDA/MPS and run a test tensor operation Understand the four-layer stack: system, packages, runtimes, AI libraries
  - Configure git identity and use the daily workflow of add, commit, and push Create and merge branches for isolated experiments without breaking main Write a .gitignore that excludes model checkpoints and large binary files Navigate the commit history with git log to understand project evolution
  - Verify local GPU availability using nvidia-smi and PyTorch's CUDA API Configure Google Colab with a T4 GPU for free cloud-based experiments Benchmark matrix multiplication on CPU vs GPU and measure the speedup Estimate the largest model that fits in your VRAM using the fp16 rule of thumb
- **Lessons:**
  - 1. Dev Environment — Your tools shape your thinking. Set them up once, set them up right.
  - 2. Git & Collaboration — Version control is not optional. Every experiment, every model, every lesson you build here gets tracked.
  - 3. GPU Setup & Cloud — Training on CPU is fine for learning. Training for real needs a GPU.
  - 4. APIs & Keys — Every AI API works the same way: send a request, get a response. The details change, the pattern doesn't.
  - 5. Jupyter Notebooks — Notebooks are the lab bench of AI engineering. You prototype here, then move what works into production.
  - 6. Python Environments — Dependency hell is real. Virtual environments are the cure.
  - 7. Docker for AI — Containers make "works on my machine" a thing of the past.
  - 8. Editor Setup — Your editor is your co-pilot. Configure it once so it stays out of your way and starts pulling its weight.
  - 9. Data Management — Data is the fuel. How you manage it determines how fast you go.
  - 10. Terminal & Shell — The terminal is where AI engineers live. Get comfortable here.
  - 11. Linux for AI — Most AI runs on Linux. You need to know enough to not be stuck.
  - 12. Debugging and Profiling — The worst AI bugs don't crash. They train silently on garbage and report a beautiful loss curve.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** none (course start)
- **Expected competencies:** completing “Debugging and Profiling” and the chapter's recorded takeaways.

### Chapter 2 — Part 2 ΓÇö Chapters 13ΓÇô24

- **Directory:** `chapters/02-part-2`
- **Purpose:** Chapters 13 to 24 of AI From Scratch: Volume 1 - Foundations.
- **Learning objectives:**
  - Implement vector and matrix operations (addition, dot product, matrix multiply) from
  - Explain geometrically what the dot product, projection, and Gram-Schmidt process do Determine linear independence, rank, and basis of a set of vectors using row reduction Connect linear algebra concepts to their AI applications: embeddings, attention scores,
  - Build a Matrix class with element-wise operations, matrix multiplication, transpose, de-
- **Lessons:**
  - 1. Linear Algebra Intuition — Every AI model is just matrix math wearing a fancy hat.
  - 2. Vectors, Matrices & Operations — Every neural network is just matrix multiplication with extra steps.
  - 3. Matrix Transformations — A matrix is a machine that reshapes space. Learn what it does to every point, and you understand the whole transformation.
  - 4. Calculus for Machine Learning — Derivatives tell you which way is downhill. That is all a neural network needs to learn.
  - 5. Chain Rule & Automatic Differentiation — The chain rule is the engine behind every neural network that learns.
  - 6. Probability and Distributions — Probability is the language AI uses to express uncertainty.
  - 7. BayesΓÇÖ Theorem — Probability is about what you expect. Bayes' theorem is about what you learn.
  - 8. Optimization — Training a neural network is nothing more than finding the bottom of a valley.
  - 9. Information Theory — Information theory measures surprise. Loss functions are built on it.
  - 10. Dimensionality Reduction — High-dimensional data has structure. You find it by looking from the right angle.
  - 11. Singular Value Decomposition — SVD is the Swiss Army knife of linear algebra. Every matrix has one. Every data scientist needs one.
  - 12. Tensor Operations — Tensors are the common language between data and deep learning. Every image, every sentence, every gradient flows through them.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–1
- **Expected competencies:** completing “Tensor Operations” and the chapter's recorded takeaways.

### Chapter 3 — Part 3 ΓÇö Chapters 25ΓÇô36

- **Directory:** `chapters/03-part-3`
- **Purpose:** Chapters 25 to 36 of AI From Scratch: Volume 1 - Foundations.
- **Learning objectives:**
  - Implement numerically stable softmax and log-sum-exp using the max-subtraction trick Identify overflow, underflow, and catastrophic cancellation in floating-point computa-
  - Verify analytical gradients against numerical gradients using centered finite differences Explain why bfloat16 is preferred over float16 for training and how loss scaling prevents
  - Implement L1, L2, cosine, Mahalanobis, Jaccard, and edit distance functions from
- **Lessons:**
  - 1. Numerical Stability — Floating point is a leaky abstraction. It will bite you during training, and you will not see it coming.
  - 2. Norms and Distances — Your distance function defines what "similar" means. Choose wrong and everything downstream breaks.
  - 3. Statistics for Machine Learning — Statistics is how you know if your model actually works or just got lucky.
  - 4. Sampling Methods — Sampling is how AI explores the space of possibilities.
  - 5. Linear Systems — Solving Ax = b is the oldest problem in mathematics that still runs your neural network.
  - 6. Convex Optimization — Convex problems have one valley. Neural networks have millions. Knowing the difference matters.
  - 7. Complex Numbers for AI — The square root of -1 is not imaginary. It is the key to rotations, frequencies, and half of signal processing.
  - 8. The Fourier Transform — Every signal is a sum of sine waves. The Fourier transform tells you which ones.
  - 9. Graph Theory for Machine Learning — Graphs are the data structure of relationships. If your data has connections, you need graph theory.
  - 10. Stochastic Processes — Randomness with structure. The math behind random walks, Markov chains, and diffusion models.
  - 11. What Is Machine Learning — Machine learning is teaching computers to find patterns in data instead of writing rules by hand.
  - 12. Linear Regression — Linear regression draws the best straight line through your data. It is the "hello world" of machine learning.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–2
- **Expected competencies:** completing “Linear Regression” and the chapter's recorded takeaways.

### Chapter 4 — Part 4 ΓÇö Chapters 37ΓÇô48

- **Directory:** `chapters/04-part-4`
- **Purpose:** Chapters 37 to 48 of AI From Scratch: Volume 1 - Foundations.
- **Learning objectives:**
  - Implement logistic regression from scratch using the sigmoid function and binary cross-
  - Compute and interpret precision, recall, F1 score, and the confusion matrix for binary
  - Explain why MSE fails for classification and why binary cross-entropy produces a convex
- **Lessons:**
  - 1. Logistic Regression — Logistic regression bends a straight line into an S-curve to answer yes-or-no ques- tions with probabilities.
  - 2. Decision Trees and Random Forests — A decision tree is just a flowchart. But a forest of them is one of the most powerful tools in ML.
  - 3. Support Vector Machines — Find the widest street between two classes. That is the entire idea.
  - 4. K-Nearest Neighbors and Distances — Store everything. Predict by looking at your neighbors. The simplest algorithm that actually works.
  - 5. Unsupervised Learning — No labels, no teacher. The algorithm finds structure on its own.
  - 6. Feature Engineering & Selection — A good feature is worth a thousand data points.
  - 7. Model Evaluation — A model is only as good as the way you measure it.
  - 8. Bias-Variance Tradeoff — Every model error comes from one of three sources: bias, variance, or noise. You can only control the first two.
  - 9. Ensemble Methods — A group of weak learners, combined correctly, becomes a strong learner. This is not a metaphor. It is a theorem.
  - 10. Hyperparameter Tuning — Hyperparameters are the knobs you turn before training starts. Turning them well is the difference between a mediocre model and a great one.
  - 11. ML Pipelines — A model is not a product. A pipeline is. The pipeline is everything from raw data to deployed prediction, and every step must be reproducible.
  - 12. Naive Bayes — The "naive" assumption is wrong, and it works anyway. That's the beauty of it.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–3
- **Expected competencies:** completing “Naive Bayes” and the chapter's recorded takeaways.

### Chapter 5 — Part 5 ΓÇö Chapters 49ΓÇô52

- **Directory:** `chapters/05-part-5`
- **Purpose:** Chapters 49 to 52 of AI From Scratch: Volume 1 - Foundations.
- **Learning objectives:**
  - Decompose a time series into trend, seasonality, and residual components and test for
  - Implement lag features and rolling statistics to convert a time series into a supervised
  - Build a walk-forward validation framework that prevents future data from leaking into
- **Lessons:**
  - 1. Time Series Fundamentals — Past performance does predict future results - if you check for stationarity first.
  - 2. Anomaly Detection — Normal is easy to define. Abnormal is whatever doesn't fit.
  - 3. Handling Imbalanced Data — When 99% of your data is "normal," accuracy is a lie.
  - 4. Feature Selection — More features is not better. The right features is better.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–4
- **Expected competencies:** completing “Feature Selection” and the chapter's recorded takeaways.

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
Chapter 5: Part 5 ΓÇö Chapters 49ΓÇô52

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

This course teaches AI From Scratch: Volume 1 - Foundations as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at `../../README.md` and the master catalog at `docs/COURSE_CATALOG.md`) — do not duplicate their material here.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist and are non-empty;
- lesson numbering is sequential and matches this outline;
- every lesson keeps its original educational content intact (lossless policy);
- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).

> Chapter count: **5** (programme limit is 25 — within limit).
