import type { SubjectInput } from "./seed-types"

// Base-catalog stub subjects, part 3 of 4.
// Combined by prisma/seed.ts into the full `subjects` array; the full
// inventory and audit notes live in content/catalog.md.
export const subjectsPart3: SubjectInput[] = [
  // ---------------- FRONTEND DEVELOPMENT ----------------
  {
    slug: "frontend-development",
    name: "Frontend Development",
    tagline: "Building the interfaces users touch.",
    description:
      "Learn HTML, CSS, JavaScript, modern frameworks (React, Vue), accessibility, performance, and the principles of building interfaces that are fast, usable, and inclusive.",
    icon: "Globe",
    color: "oklch(0.7 0.16 280)",
    category: "Web",
    order: 53,
    modules: [
      {
        slug: "fundamentals",
        title: "Frontend Development Fundamentals",
        summary: "HTML, CSS, JavaScript, and the modern component-based UI.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-frontend-development",
            title: "Introduction to Frontend Development",
            summary: "What the frontend is, the core technologies, and why it matters.",
            learningObjectives: [
              "Describe what frontend code runs and where it executes.",
              "Identify the three core frontend technologies: HTML, CSS, JavaScript.",
              "Explain what a frontend framework is and why teams use them.",
              "Recognise accessibility and performance as first-class concerns.",
              "Map user interactions to the underlying DOM events.",
            ],
            prerequisites: [
              { label: "Basic familiarity with using a web browser and a text editor." },
            ],
            whereItFits:
              "This is the first tutorial in the Frontend Development Fundamentals module, within the Software Engineering domain. It assumes no prior web development experience and precedes tutorials on HTML, CSS, and component-based UI.",
            keyTakeaways: [
              "Frontend code runs in the browser and shapes what users experience.",
              "HTML, CSS, and JavaScript remain the foundation under every framework.",
              "Accessibility and performance are first-class requirements, not afterthoughts.",
              "Modern frontends are composed of reusable components.",
            ],
            selfAssessment: [
              "I can explain what the frontend is and where its code executes.",
              "I can name the three core frontend technologies and what each does.",
              "I can describe what a frontend framework is and why teams use one.",
              "I can list two reasons accessibility matters in frontend work.",
            ],
            content: `# Introduction to Frontend Development

## What Is Frontend Development?

Frontend development is the practice of building the parts of an application that users see and interact with — the HTML structure, CSS styling, and JavaScript behavior that run inside a browser. Every button you click, every form you fill, and every animation you see is frontend code executing on your device.

Modern frontend development relies on frameworks like React, Vue, or Svelte, build tools, component libraries, and a deep understanding of browser APIs. It blends engineering with design: you must build interfaces that are fast, accessible, responsive, and delightful to use.

## Why It Matters

The frontend is where users meet your product. A fast, accessible, well-designed interface can be the difference between a successful product and an abandoned one. Frontend skills are in constant demand, and they overlap with mobile, design systems, and even AI-powered UIs.

## What You Will Learn

- HTML semantics, CSS layout (Flexbox, Grid), and responsive design.
- JavaScript and the Document Object Model.
- Component-based UI with React or a similar framework.
- Accessibility (WCAG) and performance optimization.
- Build tooling, bundlers, and deployment.

## Key Takeaways

- Frontend code runs in the browser and shapes what users experience.
- HTML, CSS, and JavaScript remain the foundation under every framework.
- Accessibility and performance are first-class requirements, not afterthoughts.
- Modern frontends are composed of reusable components.

## Next Steps

In the next tutorial, you will set up a project, write your first HTML page, add styles, and progressively build it into an interactive component-based UI.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "frontend,html,css,javascript,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- MOBILE DEVELOPMENT ----------------
  {
    slug: "mobile-development",
    name: "Mobile Development",
    tagline: "Building native and cross-platform mobile apps.",
    description:
      "Learn iOS, Android, and cross-platform development (React Native, Flutter). Master touch interfaces, mobile UX, app lifecycle, and mobile-specific performance and battery considerations.",
    icon: "Layers",
    color: "oklch(0.65 0.2 305)",
    category: "Web",
    order: 54,
    modules: [
      {
        slug: "fundamentals",
        title: "Mobile Development Fundamentals",
        summary: "Platforms, lifecycle, UI patterns, and distribution.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-mobile-development",
            title: "Introduction to Mobile Development",
            summary: "What mobile development is, the platforms, and the unique constraints.",
            learningObjectives: [
              "Describe what mobile development is and what platforms exist.",
              "Compare native, cross-platform, and web-based mobile approaches.",
              "Identify the constraints that shape mobile design: CPU, battery, lifecycle.",
              "Explain how apps are distributed via the App Store and Google Play.",
              "Recognise the touch-first UX patterns unique to mobile.",
            ],
            prerequisites: [
              { label: "Basic programming familiarity." },
              { label: "A smartphone to test on (physical device or emulator)." },
            ],
            whereItFits:
              "This is the first tutorial in the Mobile Development Fundamentals module, within the Software Engineering domain. It complements Frontend and Backend Development by focusing on the mobile platform.",
            keyTakeaways: [
              "Mobile development spans native iOS, native Android, and cross-platform.",
              "Mobile constraints (CPU, battery, lifecycle) shape every design decision.",
              "Touch UX and platform conventions matter as much as code quality.",
              "Distribution happens through curated app stores.",
            ],
            selfAssessment: [
              "I can describe the three main approaches to mobile development.",
              "I can list three mobile-specific constraints that shape design.",
              "I can explain how mobile apps are distributed to users.",
              "I can name one UX pattern unique to touch-first interfaces.",
            ],
            content: `# Introduction to Mobile Development

## What Is Mobile Development?

Mobile development is the practice of building applications that run on smartphones and tablets. It comes in three flavors: native iOS (Swift), native Android (Kotlin), and cross-platform (React Native, Flutter) where one codebase targets both. Each has tradeoffs around performance, developer experience, and access to platform APIs.

Mobile apps differ from web apps in several important ways: they run with constrained CPU, memory, and battery; they must handle interrupted lifecycle (background, foreground, notifications); they distribute through app stores with review processes; and they interact with touch, camera, GPS, and other device capabilities.

## Why It Matters

Over 6 billion people use smartphones, and mobile is the primary computing platform for most of the world. Building for mobile requires a unique blend of design, performance engineering, and platform knowledge — and the skills are in demand across consumer, enterprise, and emerging AI-powered apps.

## What You Will Learn

- Native vs cross-platform: choosing the right approach.
- App lifecycle, navigation, and state management.
- Touch UI, gestures, and mobile-specific UX patterns.
- Performance, battery, and offline-first design.
- Distribution via the App Store and Google Play.

## Key Takeaways

- Mobile development spans native iOS, native Android, and cross-platform.
- Mobile constraints (CPU, battery, lifecycle) shape every design decision.
- Touch UX and platform conventions matter as much as code quality.
- Distribution happens through curated app stores.

## Next Steps

In the next tutorial, you will install a mobile SDK, build a Hello World app, run it on an emulator, and progressively add navigation, state, and a network call.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "mobile,ios,android,cross-platform,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- DATA SCIENCE ----------------
  {
    slug: "data-science",
    name: "Data Science",
    tagline: "Turning raw data into decisions.",
    description:
      "Master the data science lifecycle: collection, cleaning, exploration, visualization, statistical analysis, and communicating insights that drive decisions.",
    icon: "Database",
    color: "oklch(0.7 0.15 200)",
    category: "Data",
    order: 55,
    modules: [
      {
        slug: "fundamentals",
        title: "Data Science Fundamentals",
        summary: "The data science lifecycle from raw data to insight.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-data-science",
            title: "Introduction to Data Science",
            summary: "What data science is, the lifecycle, and why it matters.",
            learningObjectives: [
              "Define data science and its three pillars: programming, statistics, domain.",
              "Describe the data science lifecycle end to end.",
              "Identify common tools and libraries (Python, pandas, scikit-learn).",
              "Explain why data cleaning consumes most of a data scientist's time.",
              "Recognise the ethical and communication responsibilities of the role.",
            ],
            prerequisites: [
              { label: "Basic Python programming familiarity." },
              { label: "Comfort with simple statistics (mean, median, variance)." },
            ],
            whereItFits:
              "This is the first tutorial in the Data Science Fundamentals module, within the Data Science domain. It introduces the lifecycle that connects to data engineering, statistics, and machine learning.",
            keyTakeaways: [
              "Data science combines programming, statistics, and domain knowledge.",
              "Most time is spent cleaning and exploring, not modeling.",
              "Communicating results clearly is as important as the analysis.",
              "It underpins analytics, ML, and AI work.",
            ],
            selfAssessment: [
              "I can define data science and its three pillars.",
              "I can list the stages of the data science lifecycle in order.",
              "I can explain why data cleaning takes so much of a data scientist's time.",
              "I can name two Python libraries commonly used in data science.",
            ],
            content: `# Introduction to Data Science

## What Is Data Science?

Data science is the practice of extracting knowledge and decisions from data. It blends programming, statistics, and domain expertise to answer questions like "which customers will churn?", "what products should we recommend?", and "is this A/B test result real?"

The typical data science lifecycle moves through data collection, cleaning, exploration (EDA), modeling, evaluation, and communication. A data scientist spends most of their time on the unglamorous middle steps — wrangling messy data into a shape where analysis is even possible.

## Why It Matters

Every modern organization generates data faster than humans can read. Data science is how that data becomes decisions: dashboards, forecasts, recommendations, and experiments. It is one of the most in-demand technical roles, and the skills underpin analytics, ML, and AI work.

## What You Will Learn

- The data science lifecycle end to end.
- Python libraries: NumPy, pandas, matplotlib, scikit-learn.
- Exploratory data analysis and visualization.
- Basic statistics and hypothesis testing.
- Communicating results to non-technical stakeholders.

## Key Takeaways

- Data science combines programming, statistics, and domain knowledge.
- Most time is spent cleaning and exploring, not modeling.
- Communicating results clearly is as important as the analysis.
- It underpins analytics, ML, and AI work.

## Next Steps

In the next tutorial, you will load a real dataset into pandas, clean it, and produce your first exploratory visualizations — building toward a complete analysis pipeline.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "data-science,statistics,python,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- MATHEMATICS FOR COMPUTING & AI ----------------
  {
    slug: "mathematics-for-computing-and-ai",
    name: "Mathematics for Computing & AI",
    tagline: "The math behind algorithms and machine learning.",
    description:
      "Build the mathematical foundations for computer science and AI: discrete math, linear algebra, calculus, probability, and statistics — applied to algorithms, optimization, and ML.",
    icon: "FunctionSquare",
    color: "oklch(0.65 0.18 25)",
    category: "Programming",
    order: 56,
    modules: [
      {
        slug: "fundamentals",
        title: "Mathematics for Computing & AI Fundamentals",
        summary: "Discrete math, linear algebra, calculus, and probability essentials.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-mathematics-for-computing-and-ai",
            title: "Introduction to Mathematics for Computing & AI",
            summary: "Why math underlies every algorithm and AI model.",
            learningObjectives: [
              "Identify the four major math areas used in computing and AI.",
              "Explain why linear algebra is the language of neural networks.",
              "Describe how calculus underpins gradient descent.",
              "Recognise probability as the foundation of statistical ML.",
              "Map each math area to concrete CS and ML applications.",
            ],
            prerequisites: [
              { label: "High-school algebra (functions, graphs)." },
            ],
            whereItFits:
              "This is the first tutorial in the Mathematics for Computing & AI module, within the Computer Science domain. It underpins machine learning, deep learning, algorithms, and cryptography.",
            keyTakeaways: [
              "Math is the language underneath algorithms, ML, and AI.",
              "Linear algebra and probability are the most-used areas in ML.",
              "Gradient descent is just calculus applied to a loss function.",
              "You do not need to memorize proofs — you need fluency and intuition.",
            ],
            selfAssessment: [
              "I can name the four major math areas used in computing.",
              "I can explain why linear algebra matters for neural networks.",
              "I can describe how calculus relates to gradient descent.",
              "I can give one example of probability used in ML.",
            ],
            content: `# Introduction to Mathematics for Computing & AI

## What Is Mathematics for Computing & AI?

Mathematics for Computing & AI is the body of mathematics that underlies computer science and modern machine learning. It includes discrete mathematics (logic, sets, combinatorics, graph theory), linear algebra (vectors, matrices, eigenvalues), calculus (derivatives, gradients, optimization), and probability and statistics.

You do not need a math degree to use these tools, but you do need fluency. A neural network is a chain of matrix multiplications followed by nonlinearities; gradient descent is calculus; probability underpins every ML model's assumptions. Knowing the math lets you understand what an algorithm is really doing.

## Why It Matters

Without the math, modern AI and ML are black boxes. With it, you can read papers, debug models, design new architectures, and reason about uncertainty. Math is also the language of algorithm analysis (Big-O is discrete math + calculus) and cryptography.

## What You Will Learn

- Discrete structures: logic, sets, relations, graphs, combinatorics.
- Linear algebra: vectors, matrices, eigenvalues, decompositions.
- Calculus and optimization: derivatives, gradients, gradient descent.
- Probability and statistics for ML.
- How each area is used in algorithms and AI.

## Key Takeaways

- Math is the language underneath algorithms, ML, and AI.
- Linear algebra and probability are the most-used areas in ML.
- Gradient descent is just calculus applied to a loss function.
- You do not need to memorize proofs — you need fluency and intuition.

## Next Steps

In the next tutorial, you will review the discrete math essentials (sets, functions, relations) and start applying them to algorithm analysis and graph problems.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "mathematics,linear-algebra,calculus,probability,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- COMPUTER VISION ----------------
  {
    slug: "computer-vision",
    name: "Computer Vision",
    tagline: "Teaching machines to see and interpret images.",
    description:
      "Master computer vision: image processing, CNNs, object detection, segmentation, and modern transformer-based vision models.",
    icon: "Sparkles",
    color: "oklch(0.62 0.2 30)",
    category: "AI/ML",
    order: 57,
    modules: [
      {
        slug: "fundamentals",
        title: "Computer Vision Fundamentals",
        summary: "Images, CNNs, detection, and modern vision transformers.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-computer-vision",
            title: "Introduction to Computer Vision",
            summary: "What computer vision is, the main tasks, and how deep learning reshaped it.",
            learningObjectives: [
              "Define computer vision and list its main tasks.",
              "Explain how images are represented as numerical tensors.",
              "Describe what a CNN learns and why convolutions suit images.",
              "Compare classification, detection, and segmentation.",
              "Recognise major application domains of computer vision.",
            ],
            prerequisites: [
              { label: "Basic Python and a working PyTorch or TensorFlow install." },
              { label: "Familiarity with neural network fundamentals." },
            ],
            whereItFits:
              "This is the first tutorial in the Computer Vision Fundamentals module, within the Artificial Intelligence domain. It builds on machine learning and feeds into multimodal AI systems.",
            keyTakeaways: [
              "Computer vision teaches machines to interpret images and video.",
              "CNNs are the workhorse; transformers are the frontier.",
              "Tasks range from classification to dense segmentation.",
              "It powers autonomous driving, medical imaging, AR, and more.",
            ],
            selfAssessment: [
              "I can list three main computer vision tasks.",
              "I can explain how an image is represented as a tensor.",
              "I can describe why convolutions suit image data.",
              "I can name two real-world applications of computer vision.",
            ],
            content: `# Introduction to Computer Vision

## What Is Computer Vision?

Computer vision is the field of AI concerned with enabling machines to interpret visual information from the world — images, video, and depth. Tasks include classification (what is in this image?), detection (where are the objects?), segmentation (which pixels belong to which object?), and generation (create a new image).

Modern computer vision is dominated by deep learning. Convolutional neural networks (CNNs) learn hierarchical visual features directly from pixels, and newer transformer-based architectures (ViT, DETR) have matched or exceeded them on many benchmarks.

## Why It Matters

Computer vision powers self-driving cars, medical imaging, face recognition, manufacturing inspection, AR filters, and content moderation. It is one of the most commercially important areas of AI, and the techniques (CNNs, attention, transfer learning) transfer to other modalities.

## What You Will Learn

- Image representation and classical image processing.
- Convolutional neural networks and visual feature learning.
- Object detection, segmentation, and keypoint estimation.
- Transfer learning and pretrained vision models.
- Vision transformers and recent advances.

## Key Takeaways

- Computer vision teaches machines to interpret images and video.
- CNNs are the workhorse; transformers are the frontier.
- Tasks range from classification to dense segmentation.
- It powers autonomous driving, medical imaging, AR, and more.

## Next Steps

In the next tutorial, you will load an image, visualize its pixel values, train a small CNN on a dataset, and use a pretrained model to detect objects.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "computer-vision,cnn,deep-learning,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- NATURAL LANGUAGE PROCESSING ----------------
  {
    slug: "natural-language-processing",
    name: "Natural Language Processing",
    tagline: "Teaching machines to read, write, and understand language.",
    description:
      "Learn NLP: text processing, embeddings, sequence models, transformers, and modern large language models for translation, summarization, and chat.",
    icon: "Brain",
    color: "oklch(0.68 0.16 320)",
    category: "AI/ML",
    order: 58,
    modules: [
      {
        slug: "fundamentals",
        title: "Natural Language Processing Fundamentals",
        summary: "Tokenization, embeddings, transformers, and LLMs.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-natural-language-processing",
            title: "Introduction to Natural Language Processing",
            summary: "What NLP is, the major tasks, and why transformers changed everything.",
            learningObjectives: [
              "Define NLP and list its main task categories.",
              "Explain tokenization and why it is the first step in any NLP pipeline.",
              "Describe what embeddings are and why they replaced one-hot vectors.",
              "Explain the transformer architecture's role in modern NLP.",
              "Recognise NLP applications used in everyday products.",
            ],
            prerequisites: [
              { label: "Basic Python familiarity." },
              { label: "Conceptual understanding of neural networks." },
            ],
            whereItFits:
              "This is the first tutorial in the NLP Fundamentals module, within the Artificial Intelligence domain. It connects to deep learning, LLMs, and generative AI.",
            keyTakeaways: [
              "NLP teaches machines to process human language.",
              "Tokenization and embeddings turn text into numbers.",
              "Transformers and pretrained models dominate modern NLP.",
              "NLP techniques transfer to vision, audio, and biology.",
            ],
            selfAssessment: [
              "I can define NLP and list three common NLP tasks.",
              "I can explain what a token is in NLP.",
              "I can describe what embeddings are and why they matter.",
              "I can name one product I use that relies on NLP.",
            ],
            content: `# Introduction to Natural Language Processing

## What Is Natural Language Processing?

Natural Language Processing (NLP) is the branch of AI concerned with human language — text and speech. Tasks include classification (spam or not?), translation, summarization, question answering, named entity recognition, and open-ended generation. The field has been transformed in the last decade by deep learning and, especially, by transformer-based large language models.

Modern NLP moves from raw text through tokenization, embedding, contextual encoding (transformers), and task-specific heads. The same pretrained backbone can be fine-tuned for many tasks — a paradigm shift from the rule-based and statistical NLP systems of the past.

## Why It Matters

NLP underpins search engines, translation, chatbots, voice assistants, content moderation, and modern LLM-powered products. The transformer architecture invented for NLP now dominates vision, audio, and even protein folding, making NLP fluency a gateway to much of modern AI.

## What You Will Learn

- Text preprocessing, tokenization, and embeddings (word2vec, BPE).
- Recurrent and convolutional models for sequences.
- The transformer architecture and self-attention.
- Fine-tuning pretrained models (BERT, T5, Llama).
- Building NLP applications: classification, QA, generation.

## Key Takeaways

- NLP teaches machines to process human language.
- Tokenization and embeddings turn text into numbers.
- Transformers and pretrained models dominate modern NLP.
- NLP techniques transfer to vision, audio, and biology.

## Next Steps

In the next tutorial, you will tokenize text, build a bag-of-words classifier, then train a small transformer model on a text classification task.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "nlp,transformers,embeddings,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- GENERATIVE AI ----------------
  {
    slug: "generative-ai",
    name: "Generative AI",
    tagline: "Models that create text, images, audio, and code.",
    description:
      "Master generative AI: diffusion models, GANs, VAEs, autoregressive LLMs, and the techniques for steering, evaluating, and deploying generative systems.",
    icon: "Sparkles",
    color: "oklch(0.75 0.16 85)",
    category: "AI/ML",
    order: 59,
    modules: [
      {
        slug: "fundamentals",
        title: "Generative AI Fundamentals",
        summary: "From autoregressive LLMs to diffusion image models.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-generative-ai",
            title: "Introduction to Generative AI",
            summary: "What generative AI is, the main model families, and how to steer them.",
            learningObjectives: [
              "Define generative AI and distinguish it from discriminative ML.",
              "Identify the major model families: LLMs, diffusion, VAEs, GANs.",
              "Explain prompting, fine-tuning, and alignment at a high level.",
              "Describe why evaluating generative quality is hard.",
              "Recognise the major product categories powered by generative AI.",
            ],
            prerequisites: [
              { label: "Basic familiarity with machine learning concepts." },
            ],
            whereItFits:
              "This is the first tutorial in the Generative AI Fundamentals module, within the Artificial Intelligence domain. It builds on deep learning and connects to LLMs and AI agents.",
            keyTakeaways: [
              "Generative models learn distributions and sample new examples.",
              "LLMs (text) and diffusion (images) are the two dominant paradigms.",
              "Steering generative models needs prompting, fine-tuning, and alignment.",
              "Evaluating quality is an open research problem.",
            ],
            selfAssessment: [
              "I can define generative AI and contrast it with discriminative ML.",
              "I can name the major generative model families.",
              "I can list two ways to steer a generative model's output.",
              "I can explain why evaluating generative quality is difficult.",
            ],
            content: `# Introduction to Generative AI

## What Is Generative AI?

Generative AI is the branch of machine learning concerned with models that produce new content — text, images, audio, video, code, or 3D assets. Instead of classifying inputs, generative models learn the distribution of training data so they can sample novel examples from it.

Major families include autoregressive language models (GPT, Llama), diffusion models for images (Stable Diffusion), variational autoencoders, generative adversarial networks, and multimodal models that combine text, vision, and audio. Each makes different tradeoffs around quality, controllability, and compute cost.

## Why It Matters

Generative AI is reshaping how software is built and how creative work is done. It powers chatbots, code assistants, image generators, voice synthesis, and design tools. Understanding how these models work — and how to steer, evaluate, and deploy them — is now a core skill for any AI practitioner.

## What You Will Learn

- The major generative model families and where each excels.
- Autoregressive LLMs and the basics of sampling and decoding.
- Diffusion models and how they generate images.
- Prompting, fine-tuning, and alignment techniques (RLHF, DPO).
- Evaluation: why generative quality is hard to measure.

## Key Takeaways

- Generative models learn distributions and sample new examples.
- LLMs (text) and diffusion (images) are the two dominant paradigms.
- Steering generative models needs prompting, fine-tuning, and alignment.
- Evaluating quality is an open research problem.

## Next Steps

In the next tutorial, you will run a small generative model, sample text and images from it, and experiment with prompts and sampling parameters to see how outputs change.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "generative-ai,llm,diffusion,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- AI AGENTS ----------------
  {
    slug: "ai-agents",
    name: "AI Agents",
    tagline: "LLMs that take actions to achieve goals.",
    description:
      "Learn AI agents: tool use, planning, memory, multi-step reasoning, and the patterns for building systems where LLMs act rather than just answer.",
    icon: "Brain",
    color: "oklch(0.65 0.2 250)",
    category: "AI/ML",
    order: 60,
    modules: [
      {
        slug: "fundamentals",
        title: "AI Agents Fundamentals",
        summary: "Tools, memory, control loops, and the agent architecture.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-ai-agents",
            title: "Introduction to AI Agents",
            summary: "What an AI agent is and how it differs from a plain LLM call.",
            learningObjectives: [
              "Define an AI agent and contrast it with a stateless LLM call.",
              "Identify the four ingredients: LLM, tools, memory, control loop.",
              "Describe the ReAct pattern and why it works.",
              "Recognise reliability and safety as the dominant deployment concerns.",
              "Map simple agent architectures to real tasks.",
            ],
            prerequisites: [
              { label: "Familiarity with calling an LLM API." },
            ],
            whereItFits:
              "This is the first tutorial in the AI Agents Fundamentals module, within the Artificial Intelligence domain. It builds on generative AI and LLMs and precedes Agentic AI (multi-agent systems).",
            keyTakeaways: [
              "An AI agent takes actions toward a goal, not just answers questions.",
              "LLM agents combine a reasoning model with tools and memory.",
              "Control patterns like ReAct structure the agent's reasoning.",
              "Reliability and safety are the main deployment challenges.",
            ],
            selfAssessment: [
              "I can define an AI agent and contrast it with a single LLM call.",
              "I can list the four core ingredients of an agent.",
              "I can describe the ReAct pattern in one sentence.",
              "I can name two reliability concerns when deploying agents.",
            ],
            content: `# Introduction to AI Agents

## What Is an AI Agent?

An AI agent is a system that perceives an environment and takes actions to achieve a goal. In the modern LLM era, "AI agent" usually means an LLM augmented with tools, memory, and a control loop so it can break a task into steps, call functions, observe results, and adapt — rather than only answering a single question.

A simple agent might answer questions by querying a search tool. A more capable agent might plan a multi-step research task, write and execute code, browse the web, and report findings. The key ingredients are: a reasoning LLM, a set of tools, memory of prior steps, and a control strategy (ReAct, plan-and-execute, reflection).

## Why It Matters

Agents turn LLMs from oracles into actors. They unlock tasks that require multi-step reasoning, external data, and side effects — automating workflows, running experiments, operating software. Agent design is one of the fastest-moving areas of applied AI.

## What You Will Learn

- The agent loop: perceive, reason, act, observe.
- Tool use: function calling and structured outputs.
- Memory: short-term context, long-term vector stores.
- Control patterns: ReAct, plan-and-execute, reflection.
- Reliability, safety, and human-in-the-loop oversight.

## Key Takeaways

- An AI agent takes actions toward a goal, not just answers questions.
- LLM agents combine a reasoning model with tools and memory.
- Control patterns like ReAct structure the agent's reasoning.
- Reliability and safety are the main deployment challenges.

## Next Steps

In the next tutorial, you will build a minimal agent that uses one tool, then extend it with multiple tools and a memory store to handle multi-step tasks.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "ai-agents,llm,react,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- AGENTIC AI ----------------
  {
    slug: "agentic-ai",
    name: "Agentic AI",
    tagline: "Systems of cooperating AI agents at scale.",
    description:
      "Move beyond single agents to multi-agent systems: orchestration, role specialization, communication, and the patterns for building robust agentic applications.",
    icon: "Network",
    color: "oklch(0.68 0.2 305)",
    category: "AI/ML",
    order: 61,
    modules: [
      {
        slug: "fundamentals",
        title: "Agentic AI Fundamentals",
        summary: "Multi-agent architectures, orchestration, and reliability.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-agentic-ai",
            title: "Introduction to Agentic AI",
            summary: "What multi-agent systems are and how they extend single agents.",
            learningObjectives: [
              "Define agentic AI and contrast it with a single AI agent.",
              "Describe common multi-agent architectures: hierarchical, peer-to-peer, debate.",
              "Identify orchestration frameworks and their primitives.",
              "Explain why reliability and observability dominate production concerns.",
              "Map multi-agent patterns to realistic workflows.",
            ],
            prerequisites: [
              { label: "Familiarity with single AI agents and LLMs." },
            ],
            whereItFits:
              "This is the first tutorial in the Agentic AI Fundamentals module, within the Artificial Intelligence domain. It builds on the AI Agents subject and explores multi-agent coordination.",
            keyTakeaways: [
              "Agentic AI uses multiple specialized agents to solve complex tasks.",
              "Orchestration frameworks provide the coordination primitives.",
              "Reliability and observability dominate production concerns.",
              "It is a fast-moving area with many open problems.",
            ],
            selfAssessment: [
              "I can define agentic AI and contrast it with a single agent.",
              "I can describe two multi-agent architectures.",
              "I can name an orchestration framework and what it provides.",
              "I can list two production concerns unique to multi-agent systems.",
            ],
            content: `# Introduction to Agentic AI

## What Is Agentic AI?

Agentic AI is the next step beyond a single AI agent: systems where multiple specialized agents collaborate to solve problems no one agent could solve alone. A research agent might delegate to a coding agent, which calls a reviewer agent, all coordinated by a planner — each with its own tools, memory, and role.

Designing agentic systems raises new questions: how do agents communicate? How is work divided? How do you prevent runaway loops and errors? Orchestration frameworks (LangGraph, AutoGen, CrewAI) provide primitives for role assignment, message passing, state management, and human-in-the-loop checkpoints.

## Why It Matters

Single agents struggle with complex, long-horizon tasks. Specialized, cooperating agents can divide and conquer, mimic how human teams work, and tackle realistic workflows — from software engineering to research to customer operations. Agentic AI is emerging as a major application pattern for LLMs.

## What You Will Learn

- Multi-agent architectures: hierarchical, peer-to-peer, debate.
- Orchestration frameworks and their primitives.
- Role specialization, tool assignment, and shared memory.
- Reliability: retries, fallbacks, timeouts, human-in-the-loop.
- Evaluation and observability for agentic systems.

## Key Takeaways

- Agentic AI uses multiple specialized agents to solve complex tasks.
- Orchestration frameworks provide the coordination primitives.
- Reliability and observability dominate production concerns.
- It is a fast-moving area with many open problems.

## Next Steps

In the next tutorial, you will model a small multi-agent workflow — a planner and a worker — then progressively add a reviewer and a shared memory store.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "agentic-ai,multi-agent,orchestration,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- MLOPS ----------------
  {
    slug: "mlops",
    name: "MLOps",
    tagline: "Shipping and operating ML in production.",
    description:
      "Master MLOps: experiment tracking, model registries, reproducible pipelines, deployment patterns, monitoring, and the engineering of reliable ML systems.",
    icon: "GitBranch",
    color: "oklch(0.62 0.15 162)",
    category: "AI/ML",
    order: 62,
    modules: [
      {
        slug: "fundamentals",
        title: "MLOps Fundamentals",
        summary: "Pipelines, registries, deployment, and monitoring for ML.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-mlops",
            title: "Introduction to MLOps",
            summary: "What MLOps is and why most ML projects fail without it.",
            learningObjectives: [
              "Define MLOps and its relationship to DevOps.",
              "Identify the major components of an MLOps stack.",
              "Explain data drift and model drift.",
              "Describe the ML lifecycle from notebook to monitored production system.",
              "Recognise the cultural and organisational dimensions of MLOps.",
            ],
            prerequisites: [
              { label: "Familiarity with training a basic ML model." },
              { label: "Conceptual understanding of CI/CD." },
            ],
            whereItFits:
              "This is the first tutorial in the MLOps Fundamentals module, within the Artificial Intelligence domain. It connects ML engineering with DevOps, data engineering, and platform engineering.",
            keyTakeaways: [
              "MLOps applies DevOps principles to ML systems.",
              "Reproducibility and monitoring are the central challenges.",
              "Drift (data and model) is unique to ML and must be tracked.",
              "MLOps bridges ML, data, and platform engineering.",
            ],
            selfAssessment: [
              "I can define MLOps and explain its relationship to DevOps.",
              "I can list three components of an MLOps stack.",
              "I can describe data drift in one sentence.",
              "I can name one reason most ML projects fail to reach production.",
            ],
            content: `# Introduction to MLOps

## What Is MLOps?

MLOps (Machine Learning Operations) is the engineering discipline of building, deploying, and maintaining ML systems reliably in production. It applies DevOps ideas — versioning, automation, CI/CD, monitoring — to the special challenges of ML: data drift, model drift, reproducibility, and the gap between a notebook experiment and a serving system.

A mature MLOps stack includes experiment tracking (MLflow, W&B), a model registry, reproducible training pipelines, feature stores, deployment targets (batch, real-time, edge), and monitoring for both system health and prediction quality.

## Why It Matters

Most ML projects never reach production, and many that do degrade silently. MLOps is what separates demos from products. As ML adoption grows, MLOps skills are increasingly sought-after and bridge ML, data engineering, and platform engineering.

## What You Will Learn

- Experiment tracking and reproducible training pipelines.
- Model registries, versioning, and approval workflows.
- Deployment patterns: batch, real-time, streaming, edge.
- Monitoring: data drift, model drift, fairness, latency.
- The full ML lifecycle from notebook to monitored production system.

## Key Takeaways

- MLOps applies DevOps principles to ML systems.
- Reproducibility and monitoring are the central challenges.
- Drift (data and model) is unique to ML and must be tracked.
- MLOps bridges ML, data, and platform engineering.

## Next Steps

In the next tutorial, you will take a notebook experiment, version its data and code, and turn it into a reproducible pipeline that can be re-run and deployed.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "mlops,devops,ml-engineering,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- DATA ENGINEERING ----------------
  {
    slug: "data-engineering",
    name: "Data Engineering",
    tagline: "Building the pipelines that move and shape data.",
    description:
      "Learn data engineering: pipelines, ETL/ELT, batch and streaming, warehouses, lakes, and the infrastructure that delivers clean data to analytics and ML.",
    icon: "Database",
    color: "oklch(0.7 0.13 200)",
    category: "Data",
    order: 63,
    modules: [
      {
        slug: "fundamentals",
        title: "Data Engineering Fundamentals",
        summary: "Ingestion, storage, transformation, and orchestration.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-data-engineering",
            title: "Introduction to Data Engineering",
            summary: "What data engineering is and why it underpins every data product.",
            learningObjectives: [
              "Define data engineering and its role in an organisation.",
              "Distinguish ETL from ELT and batch from streaming.",
              "Identify the main storage types: warehouses, lakes, lakehouses.",
              "Describe the role of orchestration tools like Airflow or Dagster.",
              "Recognise data quality and observability as first-class concerns.",
            ],
            prerequisites: [
              { label: "Basic SQL and Python familiarity." },
            ],
            whereItFits:
              "This is the first tutorial in the Data Engineering Fundamentals module, within the Data Science domain. It underpins data science, analytics, and ML by ensuring the right data is available at the right time.",
            keyTakeaways: [
              "Data engineering builds the pipelines that move and shape data.",
              "Batch and streaming are the two ingestion paradigms.",
              "Data warehouses and lakes serve different analytical needs.",
              "Reliability and observability matter as much as throughput.",
            ],
            selfAssessment: [
              "I can define data engineering and its role.",
              "I can distinguish ETL from ELT.",
              "I can name two storage types used in data engineering.",
              "I can explain why observability matters in pipelines.",
            ],
            content: `# Introduction to Data Engineering

## What Is Data Engineering?

Data engineering is the discipline of building the systems that collect, store, transform, and deliver data across an organization. Where data science asks questions of data, data engineering makes sure the right data exists, is clean, is fresh, and is available at the right place and time.

A typical data engineering stack includes ingestion (Kafka, CDC), storage (data warehouses like Snowflake, lakes like S3), transformation (dbt, Spark, Flink), orchestration (Airflow, Dagster), and serving layers (feature stores, analytics dashboards). Data engineers design pipelines that are reliable, observable, and cost-efficient.

## Why It Matters

No data product — analytics dashboard, ML model, AI agent — works without good data plumbing. Data engineering is the unseen infrastructure that makes modern data-driven organizations possible, and demand for these skills consistently outpaces supply.

## What You Will Learn

- Ingestion: batch, micro-batch, and streaming.
- Storage: warehouses, lakes, lakehouses.
- Transformation: ETL/ELT, dbt, Spark, Flink.
- Orchestration with Airflow or Dagster.
- Data quality, observability, and cost control.

## Key Takeaways

- Data engineering builds the pipelines that move and shape data.
- Batch and streaming are the two ingestion paradigms.
- Data warehouses and lakes serve different analytical needs.
- Reliability and observability matter as much as throughput.

## Next Steps

In the next tutorial, you will build a small batch ETL pipeline — extract from a source, transform, and load into a warehouse — then add scheduling and data quality checks.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "data-engineering,etl,pipelines,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- BIG DATA ----------------
  {
    slug: "big-data",
    name: "Big Data",
    tagline: "Processing data too large for one machine.",
    description:
      "Master big data: distributed storage and compute (Hadoop, Spark, Flink), partitioning, and the patterns for processing terabyte- and petabyte-scale datasets.",
    icon: "Layers",
    color: "oklch(0.65 0.17 150)",
    category: "Data",
    order: 64,
    modules: [
      {
        slug: "fundamentals",
        title: "Big Data Fundamentals",
        summary: "Distributed storage, compute, and the patterns of scale.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-big-data",
            title: "Introduction to Big Data",
            summary: "What big data is, the Vs, and the systems that handle it.",
            learningObjectives: [
              "Define big data and the classic three (or five) Vs.",
              "Explain why a single machine cannot handle big data workloads.",
              "Identify the major big data systems: HDFS, Spark, Flink, Kafka.",
              "Describe partitioning and shuffle as the practical bottlenecks.",
              "Recognise cost as a first-class concern at scale.",
            ],
            prerequisites: [
              { label: "Basic data engineering or ETL familiarity." },
            ],
            whereItFits:
              "This is the first tutorial in the Big Data Fundamentals module, within the Data Science domain. It extends data engineering to the scale where distributed systems become mandatory.",
            keyTakeaways: [
              "Big data is about datasets too large for one machine.",
              "Storage and compute are distributed across clusters.",
              "Spark and Flink dominate batch and stream processing.",
              "Partitioning and skew are the practical bottlenecks.",
            ],
            selfAssessment: [
              "I can define big data and name the three Vs.",
              "I can explain why distributed systems are needed at scale.",
              "I can name two major big data processing engines.",
              "I can describe what partitioning and shuffle mean.",
            ],
            content: `# Introduction to Big Data

## What Is Big Data?

Big data refers to datasets too large, fast, or varied to be processed by a single machine — typically terabytes to petabytes. The classic "three Vs" are volume (size), velocity (rate of arrival), and variety (formats and sources), to which practitioners add veracity (quality) and value.

Big data systems distribute storage and compute across clusters: HDFS and object storage for files, Spark and Flink for compute, Kafka for streaming. The challenge is partitioning work, handling failures, and delivering correct results at scale — all while keeping costs under control.

## Why It Matters

Modern organizations generate data at scales no single server can handle. Big data engineering underpins analytics, ML training, recommendation, fraud detection, and AI products. The skills transfer to ML engineering, platform engineering, and infrastructure.

## What You Will Learn

- The big data landscape: storage, compute, streaming.
- Distributed processing with Spark and Flink.
- Partitioning, shuffle, and skew — and how to manage them.
- Streaming concepts: windows, watermarks, exactly-once.
- Cost and performance tradeoffs at scale.

## Key Takeaways

- Big data is about datasets too large for one machine.
- Storage and compute are distributed across clusters.
- Spark and Flink dominate batch and stream processing.
- Partitioning and skew are the practical bottlenecks.

## Next Steps

In the next tutorial, you will run Spark locally, process a sample dataset, and observe how partitions, shuffles, and stages affect performance.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "big-data,spark,distributed-systems,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- CLOUD COMPUTING ----------------
  {
    slug: "cloud-computing",
    name: "Cloud Computing",
    tagline: "On-demand compute, storage, and services over the network.",
    description:
      "Master cloud computing: IaaS, PaaS, SaaS, the major providers (AWS, Azure, GCP), compute, storage, networking, and the cost and architecture patterns that drive modern software.",
    icon: "Cloud",
    color: "oklch(0.7 0.13 220)",
    category: "Cloud",
    order: 65,
    modules: [
      {
        slug: "fundamentals",
        title: "Cloud Computing Fundamentals",
        summary: "Service models, core primitives, and architecture patterns.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-cloud-computing",
            title: "Introduction to Cloud Computing",
            summary: "What the cloud is, the service models, and why it changed everything.",
            learningObjectives: [
              "Define cloud computing and its core characteristics.",
              "Distinguish IaaS, PaaS, and SaaS with examples.",
              "Identify the major cloud providers and their differentiation.",
              "Describe regions, availability zones, and redundancy.",
              "Recognise cost, security, and vendor lock-in as perennial concerns.",
            ],
            prerequisites: [
              { label: "Basic computer networking and operating system concepts." },
            ],
            whereItFits:
              "This is the first tutorial in the Cloud Computing Fundamentals module, within the Software Engineering domain. It connects to DevOps, distributed systems, and software architecture.",
            keyTakeaways: [
              "The cloud delivers computing as on-demand services.",
              "IaaS, PaaS, and SaaS are different levels of abstraction.",
              "Cost, security, and vendor lock-in are the perennial concerns.",
              "Cloud fluency is a baseline skill for modern engineers.",
            ],
            selfAssessment: [
              "I can define cloud computing in one sentence.",
              "I can distinguish IaaS, PaaS, and SaaS with an example of each.",
              "I can name three major cloud providers.",
              "I can list two perennial concerns when adopting cloud.",
            ],
            content: `# Introduction to Cloud Computing

## What Is Cloud Computing?

Cloud computing is the delivery of computing resources — servers, storage, databases, networking, software — over the internet on a pay-as-you-go basis. Instead of buying hardware, you rent capacity from a provider (AWS, Azure, GCP, Alibaba, Tencent) and consume it as a service.

The three classical service models are IaaS (rent virtual machines and storage), PaaS (deploy code without managing servers — App Engine, Lambda), and SaaS (use a finished application — Gmail, Notion). Modern cloud platforms also offer dozens of managed services for databases, ML, messaging, and observability.

## Why It Matters

The cloud is the default deployment target for modern software. It enables startups to launch without capital expenditure, lets enterprises scale globally, and underpins nearly every consumer app and AI service you use. Cloud fluency is now a baseline expectation for engineers.

## What You Will Learn

- Service models: IaaS, PaaS, SaaS, and serverless.
- Compute, storage, networking, and identity primitives.
- Architecture patterns: regions, availability zones, redundancy.
- Cost management, billing, and FinOps basics.
- Multi-cloud, hybrid cloud, and portability.

## Key Takeaways

- The cloud delivers computing as on-demand services.
- IaaS, PaaS, and SaaS are different levels of abstraction.
- Cost, security, and vendor lock-in are the perennial concerns.
- Cloud fluency is a baseline skill for modern engineers.

## Next Steps

In the next tutorial, you will create a cloud account, launch a virtual machine, expose a service to the internet, and tear it down — paying only for the minutes used.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "cloud,aws,azure,gcp,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- DEVOPS ----------------
  {
    slug: "devops",
    name: "DevOps",
    tagline: "Automating the path from code to production.",
    description:
      "Learn DevOps: CI/CD pipelines, infrastructure as code, containerization, observability, and the culture that ships software safely and often.",
    icon: "Zap",
    color: "oklch(0.75 0.16 85)",
    category: "Cloud",
    order: 66,
    modules: [
      {
        slug: "fundamentals",
        title: "DevOps Fundamentals",
        summary: "CI/CD, containers, IaC, and observability.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-devops",
            title: "Introduction to DevOps",
            summary: "What DevOps is, the culture, and the core toolchain.",
            learningObjectives: [
              "Define DevOps as both culture and toolkit.",
              "Describe the CI/CD pipeline and its stages.",
              "Explain the role of containers and Kubernetes.",
              "Identify infrastructure as code and its benefits.",
              "Recognise observability as the foundation of safe releases.",
            ],
            prerequisites: [
              { label: "Basic familiarity with a version control system like Git." },
            ],
            whereItFits:
              "This is the first tutorial in the DevOps Fundamentals module, within the Software Engineering domain. It bridges software engineering, cloud computing, and operations.",
            keyTakeaways: [
              "DevOps blends culture, automation, and shared ownership.",
              "CI/CD pipelines automate the path from commit to production.",
              "Infrastructure as code makes environments reproducible.",
              "Observability is how you detect and diagnose problems fast.",
            ],
            selfAssessment: [
              "I can define DevOps in one sentence.",
              "I can list the stages of a typical CI/CD pipeline.",
              "I can explain what containers and Kubernetes do.",
              "I can describe the value of infrastructure as code.",
            ],
            content: `# Introduction to DevOps

## What Is DevOps?

DevOps is the practice of integrating development (Dev) and operations (Ops) to ship software faster and more reliably. It is both a culture and a toolkit: automation, shared ownership, fast feedback, and treating infrastructure as code.

A typical DevOps stack includes version control, CI/CD pipelines (GitHub Actions, GitLab CI), container runtimes (Docker), orchestration (Kubernetes), infrastructure as code (Terraform, Pulumi), and observability (Prometheus, Grafana, OpenTelemetry). The goal is small, safe, frequent releases with rapid detection of problems.

## Why It Matters

Manual deployments are slow, error-prone, and stressful. DevOps automation turns release day from an all-hands fire drill into a non-event. The practices scale to large organizations and are now table stakes for any serious engineering team.

## What You Will Learn

- CI/CD pipelines and deployment strategies.
- Containerization with Docker and orchestration with Kubernetes.
- Infrastructure as code with Terraform or Pulumi.
- Observability: metrics, logs, traces.
- The cultural practices behind high-performing teams.

## Key Takeaways

- DevOps blends culture, automation, and shared ownership.
- CI/CD pipelines automate the path from commit to production.
- Infrastructure as code makes environments reproducible.
- Observability is how you detect and diagnose problems fast.

## Next Steps

In the next tutorial, you will write a CI pipeline that runs tests on every commit, builds a container image, and deploys it to a staging environment.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "devops,ci-cd,containers,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- CYBERSECURITY ----------------
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    tagline: "Protecting systems, data, and people from threats.",
    description:
      "Master cybersecurity fundamentals: threats and attackers, cryptography, network and application security, identity, and incident response.",
    icon: "Trophy",
    color: "oklch(0.68 0.2 30)",
    category: "Security",
    order: 67,
    modules: [
      {
        slug: "fundamentals",
        title: "Cybersecurity Fundamentals",
        summary: "Threats, cryptography, application security, and incident response.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-cybersecurity",
            title: "Introduction to Cybersecurity",
            summary: "What cybersecurity is, the threat landscape, and the core principles.",
            learningObjectives: [
              "Define cybersecurity and the CIA triad.",
              "Describe the main categories of attackers and their motives.",
              "Identify the OWASP Top 10 application security risks.",
              "Explain the principle of least privilege and defense in depth.",
              "Recognise security as a shared engineering responsibility.",
            ],
            prerequisites: [
              { label: "Basic familiarity with networks and web applications." },
            ],
            whereItFits:
              "This is the first tutorial in the Cybersecurity Fundamentals module, within the Software Engineering domain. It applies across backend, frontend, cloud, and DevOps work.",
            keyTakeaways: [
              "Security protects confidentiality, integrity, and availability.",
              "Defense in depth and least privilege are foundational principles.",
              "Most breaches involve both technical and human failure.",
              "Every engineer, not just security specialists, must build securely.",
            ],
            selfAssessment: [
              "I can define the CIA triad.",
              "I can list three categories of attackers and their motives.",
              "I can describe the principle of least privilege.",
              "I can name two OWASP Top 10 risks.",
            ],
            content: `# Introduction to Cybersecurity

## What Is Cybersecurity?

Cybersecurity is the practice of protecting systems, networks, data, and people from digital attack. It spans technical controls (encryption, firewalls, access control), procedural controls (patching, training, incident response), and human factors — most breaches still involve some social engineering.

Core concepts include the CIA triad (confidentiality, integrity, availability), the principle of least privilege, defense in depth, and threat modeling. Modern security also covers cloud, supply chain (dependencies), and the emerging risks of AI systems themselves.

## Why It Matters

Every connected system is a target. Breaches cost billions, erode trust, and can shutter companies. Security is no longer a separate team's job — every engineer must build defensively, from input validation to dependency hygiene. It is also a fast-growing career path with severe talent shortages.

## What You Will Learn

- The threat landscape: attackers, motives, common attack types.
- Cryptography basics: symmetric, asymmetric, hashing, TLS.
- Network and application security (OWASP Top 10).
- Identity, access management, and least privilege.
- Incident response and secure SDLC.

## Key Takeaways

- Security protects confidentiality, integrity, and availability.
- Defense in depth and least privilege are foundational principles.
- Most breaches involve both technical and human failure.
- Every engineer, not just security specialists, must build securely.

## Next Steps

In the next tutorial, you will model threats against a small web app, identify its top risks, and apply basic mitigations — input validation, authentication, and transport encryption.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "cybersecurity,security,owasp,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },

]
