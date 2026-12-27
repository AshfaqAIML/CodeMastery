import type { SubjectInput } from "./seed-types"

// Base-catalog stub subjects, part 4 of 4.
// Combined by prisma/seed.ts into the full `subjects` array; the full
// inventory and audit notes live in content/catalog.md.
export const subjectsPart4: SubjectInput[] = [
  // ---------------- DISTRIBUTED SYSTEMS ----------------
  {
    slug: "distributed-systems",
    name: "Distributed Systems",
    tagline: "Computers working together across a network.",
    description:
      "Master distributed systems: consistency, availability, partition tolerance, replication, consensus, and the patterns behind databases, queues, and cloud platforms.",
    icon: "Network",
    color: "oklch(0.65 0.15 200)",
    category: "Systems",
    order: 68,
    modules: [
      {
        slug: "fundamentals",
        title: "Distributed Systems Fundamentals",
        summary: "CAP, consistency, replication, and consensus.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-distributed-systems",
            title: "Introduction to Distributed Systems",
            summary: "What distributed systems are and the tradeoffs that define them.",
            learningObjectives: [
              "Define a distributed system and its key properties.",
              "Explain the CAP theorem in plain terms.",
              "Describe replication, partitioning, and consensus.",
              "Identify partial failure as the defining challenge.",
              "Map real-world systems (databases, queues) to distributed patterns.",
            ],
            prerequisites: [
              { label: "Basic networking and operating system concepts." },
            ],
            whereItFits:
              "This is the first tutorial in the Distributed Systems Fundamentals module, within the Software Engineering domain. It underpins cloud platforms, databases, and large-scale backend systems.",
            keyTakeaways: [
              "A distributed system looks like one computer but is many.",
              "Partial failure and network partitions are the defining challenges.",
              "CAP governs the consistency-availability tradeoff.",
              "Consensus protocols are how nodes agree on truth.",
            ],
            selfAssessment: [
              "I can define a distributed system.",
              "I can explain the CAP theorem in my own words.",
              "I can describe what replication and partitioning do.",
              "I can name one consensus protocol.",
            ],
            content: `# Introduction to Distributed Systems

## What Is a Distributed System?

A distributed system is a set of computers that cooperate over a network to appear as a single coherent system to its users. The web, email, every cloud database, every messaging app, and every modern backend is a distributed system.

Distributed systems force you to confront partial failure, network partitions, concurrency, and the tradeoffs of the CAP theorem (consistency, availability, partition tolerance). Core building blocks include replication, partitioning, consensus (Paxos, Raft), clocks and ordering, and exactly-once semantics.

## Why It Matters

Every meaningful modern system is distributed. Understanding the tradeoffs — and the canonical patterns for solving them — is what separates backend engineers from application developers. It also underpins cloud platforms, databases, and AI training infrastructure.

## What You Will Learn

- Core concepts: nodes, networks, failures, time, and ordering.
- The CAP theorem and consistency models.
- Replication, partitioning, and consensus (Raft, Paxos).
- Common patterns: leader-follower, sharding, quorum.
- Real-world examples: databases, queues, file systems.

## Key Takeaways

- A distributed system looks like one computer but is many.
- Partial failure and network partitions are the defining challenges.
- CAP governs the consistency-availability tradeoff.
- Consensus protocols are how nodes agree on truth.

## Next Steps

In the next tutorial, you will run two processes that communicate over a network, observe a simulated partition, and see how a simple leader-follower protocol responds.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "distributed-systems,cap,consensus,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- SOFTWARE ARCHITECTURE ----------------
  {
    slug: "software-architecture",
    name: "Software Architecture",
    tagline: "The high-level structure of software systems.",
    description:
      "Learn software architecture: layered, hexagonal, microservices, event-driven, and the tradeoffs that shape large systems.",
    icon: "Layers",
    color: "oklch(0.7 0.13 200)",
    category: "Systems",
    order: 69,
    modules: [
      {
        slug: "fundamentals",
        title: "Software Architecture Fundamentals",
        summary: "Styles, tradeoffs, and evolutionary architecture.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-software-architecture",
            title: "Introduction to Software Architecture",
            summary: "What software architecture is and why tradeoffs dominate it.",
            learningObjectives: [
              "Define software architecture and its scope.",
              "Compare monolith, layered, hexagonal, and microservices styles.",
              "Describe coupling, cohesion, and bounded contexts.",
              "Explain Conway's Law and its implications.",
              "Recognise architecture as an evolving, contextual discipline.",
            ],
            prerequisites: [
              { label: "Experience building at least one non-trivial application." },
            ],
            whereItFits:
              "This is the first tutorial in the Software Architecture Fundamentals module, within the Software Engineering domain. It builds on backend development, distributed systems, and software engineering practices.",
            keyTakeaways: [
              "Architecture is the high-level structure and tradeoffs of a system.",
              "Monolith vs microservices is a tradeoff, not a moral choice.",
              "Conway's Law ties architecture to organization structure.",
              "Architectures must evolve as systems and teams grow.",
            ],
            selfAssessment: [
              "I can define software architecture in one sentence.",
              "I can compare two architectural styles and their tradeoffs.",
              "I can describe coupling and cohesion.",
              "I can explain Conway's Law.",
            ],
            content: `# Introduction to Software Architecture

## What Is Software Architecture?

Software architecture is the high-level structure of a system — the major components, their responsibilities, and the relationships between them. Where code design deals with classes and functions, architecture deals with services, modules, boundaries, and the tradeoffs that constrain a system for years.

Common architectural styles include monoliths, layered architecture, hexagonal (ports and adapters), microservices, and event-driven systems. Each makes different tradeoffs around complexity, deployability, scalability, and team autonomy. There is no "best" architecture — only architecture suited to a context.

## Why It Matters

Architectural decisions are expensive to reverse. A monolith that grew without structure becomes a "big ball of mud"; an over-eager microservices split creates operational chaos. Good architecture matches the organization, the team structure, and the system's actual constraints — and evolves as those change.

## What You Will Learn

- Major architectural styles and their tradeoffs.
- Coupling, cohesion, and bounded contexts.
- Communication patterns: sync, async, events.
- Architectural fitness functions and evolutionary architecture.
- Documenting architecture (C4 model, ADRs).

## Key Takeaways

- Architecture is the high-level structure and tradeoffs of a system.
- Monolith vs microservices is a tradeoff, not a moral choice.
- Conway's Law ties architecture to organization structure.
- Architectures must evolve as systems and teams grow.

## Next Steps

In the next tutorial, you will take a feature and design it three ways — as a layered monolith, a hexagonal design, and a small service — comparing the tradeoffs of each.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "software-architecture,microservices,monolith,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- DEVSECOPS ----------------
  {
    slug: "devsecops",
    name: "DevSecOps",
    tagline: "Baking security into the software pipeline.",
    description:
      "Learn DevSecOps: shifting security left, SAST/DAST, dependency scanning, secrets management, and secure CI/CD pipelines.",
    icon: "Star",
    color: "oklch(0.65 0.2 25)",
    category: "Security",
    order: 70,
    modules: [
      {
        slug: "fundamentals",
        title: "DevSecOps Fundamentals",
        summary: "Shift-left security, automated scans, and policy as code.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-devsecops",
            title: "Introduction to DevSecOps",
            summary: "What DevSecOps is and how it shifts security into CI/CD.",
            learningObjectives: [
              "Define DevSecOps and the shift-left mindset.",
              "Identify SAST, DAST, SCA, and secret scanning tools.",
              "Describe policy as code with Open Policy Agent.",
              "Explain why supply chain (dependencies) is a major attack surface.",
              "Recognise the shared responsibility model for security.",
            ],
            prerequisites: [
              { label: "Familiarity with CI/CD pipelines." },
              { label: "Basic security concepts (CIA triad)." },
            ],
            whereItFits:
              "This is the first tutorial in the DevSecOps Fundamentals module, within the Software Engineering domain. It bridges DevOps and cybersecurity.",
            keyTakeaways: [
              "DevSecOps bakes security into CI/CD, not after it.",
              "Automated scans find issues early when fixes are cheap.",
              "Supply chain (dependencies) is a major attack surface.",
              "Security is a shared, continuous responsibility.",
            ],
            selfAssessment: [
              "I can define DevSecOps and the shift-left mindset.",
              "I can name three types of automated security scans.",
              "I can describe policy as code in one sentence.",
              "I can explain why dependencies are an attack surface.",
            ],
            content: `# Introduction to DevSecOps

## What Is DevSecOps?

DevSecOps is the practice of integrating security into the DevOps pipeline — "shifting left" so that vulnerabilities are caught at commit time rather than after production. It treats security as a continuous, automated concern shared by the whole team, not a final-stage gate.

A typical DevSecOps stack includes static analysis (SAST), dependency scanning (SCA), secret scanning, container image scanning, infrastructure-as-code policy checks (OPA), dynamic testing (DAST), and runtime protection. Each runs automatically on every change and produces findings that feed back to developers.

## Why It Matters

Late-stage security reviews slow releases and miss bugs. DevSecOps catches problems when they are cheapest to fix, gives developers fast feedback, and produces an auditable trail. As supply-chain attacks and breach costs rise, DevSecOps is becoming mandatory for serious engineering organizations.

## What You Will Learn

- The shift-left mindset and shared responsibility for security.
- SAST, DAST, SCA, and secret scanning tools.
- Container and IaC security scanning.
- Policy as code (Open Policy Agent).
- Handling findings: triage, prioritization, and remediation.

## Key Takeaways

- DevSecOps bakes security into CI/CD, not after it.
- Automated scans find issues early when fixes are cheap.
- Supply chain (dependencies) is a major attack surface.
- Security is a shared, continuous responsibility.

## Next Steps

In the next tutorial, you will add SAST, dependency scanning, and secret scanning to an existing CI pipeline, then triage and remediate the findings.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "devsecops,security,ci-cd,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- TESTING & QUALITY ENGINEERING ----------------
  {
    slug: "testing-and-quality-engineering",
    name: "Testing & Quality Engineering",
    tagline: "Building software that proves it works.",
    description:
      "Master testing and quality engineering: unit, integration, E2E, property-based testing, mutation testing, and the metrics and culture of reliable software.",
    icon: "ClipboardCheck",
    color: "oklch(0.65 0.17 150)",
    category: "Career",
    order: 71,
    modules: [
      {
        slug: "fundamentals",
        title: "Testing & Quality Engineering Fundamentals",
        summary: "The testing pyramid, test doubles, and quality culture.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-testing-and-quality-engineering",
            title: "Introduction to Testing & Quality Engineering",
            summary: "What testing is, the pyramid, and why quality is a culture.",
            learningObjectives: [
              "Define quality engineering and its scope beyond just tests.",
              "Describe the testing pyramid and modern variants.",
              "Distinguish unit, integration, and end-to-end tests.",
              "Identify test doubles: mocks, stubs, fakes, spies.",
              "Recognise mutation testing and coverage as quality signals.",
            ],
            prerequisites: [
              { label: "Experience writing code in at least one language." },
            ],
            whereItFits:
              "This is the first tutorial in the Testing & Quality Engineering Fundamentals module, within the Software Engineering domain. It applies to every other engineering subject — every system needs tests.",
            keyTakeaways: [
              "Quality engineering makes correctness a property of the system.",
              "The pyramid: many unit tests, fewer integration, few E2E.",
              "Test behavior, not implementation, to enable refactoring.",
              "Quality is a culture, not a tool.",
            ],
            selfAssessment: [
              "I can define quality engineering.",
              "I can describe the testing pyramid.",
              "I can distinguish a mock from a stub.",
              "I can explain why testing behavior beats testing implementation.",
            ],
            content: `# Introduction to Testing & Quality Engineering

## What Is Testing & Quality Engineering?

Testing & Quality Engineering is the discipline of systematically verifying that software works as intended — and keeps working as it evolves. It spans automated tests (unit, integration, end-to-end), manual exploratory testing, performance and load testing, and the broader practices that make quality a property of the system, not an afterthought.

The classic testing pyramid has many fast unit tests at the base, fewer integration tests in the middle, and a small number of slow end-to-end tests at the top. Modern variants add contract tests, property-based tests, mutation tests, and observability-based quality signals in production.

## Why It Matters

Untested software decays; tested software can be refactored and shipped with confidence. Quality engineering is what allows teams to move quickly without breaking things — and it is one of the clearest differentiators between high-performing and struggling engineering organizations.

## What You Will Learn

- Test types: unit, integration, E2E, contract, property-based.
- The testing pyramid and modern variants.
- Test doubles: mocks, stubs, fakes, spies.
- Mutation testing and coverage as a quality signal.
- Building a culture of quality, not just a test suite.

## Key Takeaways

- Quality engineering makes correctness a property of the system.
- The pyramid: many unit tests, fewer integration, few E2E.
- Test behavior, not implementation, to enable refactoring.
- Quality is a culture, not a tool.

## Next Steps

In the next tutorial, you will write unit, integration, and an end-to-end test for a small feature, then measure coverage and apply mutation testing to find gaps.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "testing,quality-engineering,unit-tests,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- GIT, GITHUB & DEVELOPER TOOLS ----------------
  {
    slug: "git-github-and-developer-tools",
    name: "Git, GitHub & Developer Tools",
    tagline: "Version control and the modern dev toolkit.",
    description:
      "Master Git, GitHub, and the developer toolchain — branching, merging, pull requests, code review, and the tools that make modern engineering collaboration possible.",
    icon: "GitBranch",
    color: "oklch(0.75 0.16 85)",
    category: "Career",
    order: 72,
    modules: [
      {
        slug: "fundamentals",
        title: "Git, GitHub & Developer Tools Fundamentals",
        summary: "Branches, pull requests, and the daily engineering workflow.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-git-github-and-developer-tools",
            title: "Introduction to Git, GitHub & Developer Tools",
            summary: "What Git and GitHub are and why they dominate engineering.",
            learningObjectives: [
              "Define Git and distinguish it from GitHub.",
              "Describe the commit, branch, and merge model.",
              "Explain pull requests and code review workflows.",
              "Identify the modern developer toolkit: editors, terminals, debuggers.",
              "Recognise AI coding assistants as part of the modern workflow.",
            ],
            prerequisites: [
              { label: "A computer with internet access and a code editor." },
            ],
            whereItFits:
              "This is the first tutorial in the Git, GitHub & Developer Tools Fundamentals module, within the Software Engineering domain. It is a baseline skill needed across every other engineering subject.",
            keyTakeaways: [
              "Git tracks history; GitHub enables collaboration on top of it.",
              "Branches and pull requests structure team collaboration.",
              "Conflicts are inevitable; fluency makes them routine.",
              "Tool mastery is a high-leverage skill investment.",
            ],
            selfAssessment: [
              "I can distinguish Git from GitHub.",
              "I can describe a branch and a merge.",
              "I can explain what a pull request is.",
              "I can name two tools beyond Git in the modern dev toolkit.",
            ],
            content: `# Introduction to Git, GitHub & Developer Tools

## What Are Git, GitHub & Developer Tools?

Git is a distributed version control system that tracks changes to source code over time. GitHub is a hosted platform built on Git that adds pull requests, code review, issues, CI/CD, and a huge ecosystem of integrations. Together they form the backbone of modern software collaboration.

Beyond Git and GitHub, the modern developer toolkit includes terminals, editors (VS Code, Neovim), language servers, debuggers, profilers, container runtimes, and a growing set of AI coding assistants. Fluency in these tools is a multiplier on everything else you do as an engineer.

## Why It Matters

Almost every engineering team on earth uses Git. Knowing branching, merging, rebasing, and conflict resolution is a baseline expectation. Beyond Git, mastering your tools is the difference between fighting your environment and flowing with it — and is one of the highest-leverage investments an early-career engineer can make.

## What You Will Learn

- Git fundamentals: commits, branches, merges, rebases.
- GitHub workflow: pull requests, code review, issues, projects.
- Resolving conflicts and rewriting history safely.
- The modern dev toolkit: editors, terminals, debuggers, profilers.
- AI-powered development: Copilot, code review, agents.

## Key Takeaways

- Git tracks history; GitHub enables collaboration on top of it.
- Branches and pull requests structure team collaboration.
- Conflicts are inevitable; fluency makes them routine.
- Tool mastery is a high-leverage skill investment.

## Next Steps

In the next tutorial, you will initialize a repository, make commits, create a branch, open a pull request, and perform a code review — the daily loop of professional engineering.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "git,github,developer-tools,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- PROGRAMMING LANGUAGE THEORY ----------------
  {
    slug: "programming-language-theory",
    name: "Programming Language Theory",
    tagline: "The science behind programming languages.",
    description:
      "Explore programming language theory: syntax vs semantics, paradigms, type systems, lambda calculus, and how language design shapes how we think.",
    icon: "Braces",
    color: "oklch(0.68 0.16 320)",
    category: "Programming",
    order: 73,
    modules: [
      {
        slug: "fundamentals",
        title: "Programming Language Theory Fundamentals",
        summary: "Syntax, semantics, type systems, and paradigms.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-programming-language-theory",
            title: "Introduction to Programming Language Theory",
            summary: "What PLT is and why language design shapes how programmers think.",
            learningObjectives: [
              "Define programming language theory and its scope.",
              "Distinguish syntax from semantics.",
              "Identify the major paradigms: functional, imperative, logic, OO.",
              "Describe type systems and their tradeoffs.",
              "Explain how language design shapes programmer thinking.",
            ],
            prerequisites: [
              { label: "Familiarity with at least one programming language." },
            ],
            whereItFits:
              "This is the first tutorial in the Programming Language Theory Fundamentals module, within the Computer Science domain. It deepens the understanding of programming and connects to compiler design.",
            keyTakeaways: [
              "PLT is the mathematical study of programming languages.",
              "The lambda calculus underpins functional programming.",
              "Type systems are the central design axis.",
              "Language design shapes how programmers think.",
            ],
            selfAssessment: [
              "I can define PLT in one sentence.",
              "I can distinguish syntax from semantics.",
              "I can name three programming paradigms.",
              "I can describe what a type system does.",
            ],
            content: `# Introduction to Programming Language Theory

## What Is Programming Language Theory?

Programming Language Theory (PLT) is the mathematical study of programming languages — their design, their semantics, and the programs written in them. It asks: what does a program mean? When are two programs equivalent? What can a given language express, and what cannot it?

PLT draws on formal logic, the lambda calculus, type theory, and category theory. It studies syntax (the shape of programs) vs semantics (their meaning), paradigms (functional, imperative, logic, OO), type systems (static, dynamic, gradual, dependent), and program verification.

## Why It Matters

Every language you use embodies theoretical choices: Python is dynamically typed because its designers chose that tradeoff; Haskell's purity comes from a particular mathematical view of programs. Understanding PLT makes you a better programmer — you see tradeoffs, you learn new languages faster, and you can design your own DSLs when needed.

## What You Will Learn

- Syntax vs semantics; operational, denotational, axiomatic.
- The lambda calculus as the foundation of computation.
- Type systems: static, dynamic, gradual, dependent.
- Paradigms: functional, imperative, logic, object-oriented.
- How language design shapes how we think.

## Key Takeaways

- PLT is the mathematical study of programming languages.
- The lambda calculus underpins functional programming.
- Type systems are the central design axis.
- Language design shapes how programmers think.

## Next Steps

In the next tutorial, you will work through the untyped lambda calculus, encode booleans and numbers as functions, and see how computation emerges from nothing but application.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "programming-language-theory,semantics,type-systems,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- COMPILER DESIGN ----------------
  {
    slug: "compiler-design",
    name: "Compiler Design",
    tagline: "How source code becomes executable.",
    description:
      "Master compiler design: lexing, parsing, semantic analysis, optimization, and code generation — and the tools and patterns behind every programming language.",
    icon: "Binary",
    color: "oklch(0.62 0.15 162)",
    category: "Systems",
    order: 74,
    modules: [
      {
        slug: "fundamentals",
        title: "Compiler Design Fundamentals",
        summary: "Lexing, parsing, analysis, optimization, and code generation.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-compiler-design",
            title: "Introduction to Compiler Design",
            summary: "What compilers are, their phases, and why they matter.",
            learningObjectives: [
              "Define a compiler and its role in the software stack.",
              "List the major phases of a compiler in order.",
              "Describe what an abstract syntax tree (AST) is.",
              "Identify the role of intermediate representations.",
              "Recognise how the same ideas power interpreters, transpilers, and DSLs.",
            ],
            prerequisites: [
              { label: "Comfort with at least one programming language." },
              { label: "Basic familiarity with trees as a data structure." },
            ],
            whereItFits:
              "This is the first tutorial in the Compiler Design Fundamentals module, within the Computer Science domain. It builds on programming language theory and data structures.",
            keyTakeaways: [
              "A compiler translates high-level code into executable form.",
              "Phases: lex, parse, analyze, optimize, generate.",
              "ASTs are the central data structure of a compiler.",
              "The same ideas power interpreters, transpilers, and DSLs.",
            ],
            selfAssessment: [
              "I can define what a compiler does.",
              "I can list the major phases of a compiler in order.",
              "I can describe what an AST is.",
              "I can name one tool (LLVM, tree-sitter) used in compiler design.",
            ],
            content: `# Introduction to Compiler Design

## What Is Compiler Design?

Compiler design is the engineering of compilers — programs that translate source code written in a high-level language (C, Rust, TypeScript) into a form a machine can execute (assembly, bytecode, machine code). The same ideas power interpreters, transpilers, query planners, and templating engines.

A classic compiler has phases: lexing (characters to tokens), parsing (tokens to a syntax tree), semantic analysis (type checking), optimization (rewriting for speed), and code generation (emitting target code). Each phase has well-understood algorithms and tools (lex, yacc, LLVM, tree-sitter).

## Why It Matters

Compilers are the bridge between human-readable code and machine execution. Understanding them demystifies what happens when you click "run," improves your ability to debug performance, and is the foundation for building DSLs, linters, code formatters, and even SQL engines. It is also one of the most intellectually rewarding areas of computer science.

## What You Will Learn

- The compilation pipeline end to end.
- Lexing and parsing (recursive descent, parsers, ASTs).
- Type systems and semantic analysis.
- Intermediate representations and optimization.
- Code generation and the LLVM toolchain.

## Key Takeaways

- A compiler translates high-level code into executable form.
- Phases: lex, parse, analyze, optimize, generate.
- ASTs are the central data structure of a compiler.
- The same ideas power interpreters, transpilers, and DSLs.

## Next Steps

In the next tutorial, you will build a lexer and parser for a tiny arithmetic language, producing an AST that you will later type-check and evaluate.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "compiler-design,lexing,parsing,ast,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- PARALLEL & HIGH-PERFORMANCE COMPUTING ----------------
  {
    slug: "parallel-and-high-performance-computing",
    name: "Parallel & High-Performance Computing",
    tagline: "Using many cores and many machines to go fast.",
    description:
      "Master parallel and high-performance computing: threads, processes, SIMD, GPUs, distributed compute, and the techniques for making numerical and ML workloads fast.",
    icon: "Zap",
    color: "oklch(0.65 0.2 25)",
    category: "Systems",
    order: 75,
    modules: [
      {
        slug: "fundamentals",
        title: "Parallel & High-Performance Computing Fundamentals",
        summary: "Parallelism paradigms, memory hierarchy, and GPU computing.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-parallel-and-high-performance-computing",
            title: "Introduction to Parallel & High-Performance Computing",
            summary: "What HPC is, the parallelism paradigms, and why it powers modern AI.",
            learningObjectives: [
              "Define parallel and high-performance computing.",
              "Distinguish task, data, pipeline, and model parallelism.",
              "Describe the memory hierarchy and its impact on performance.",
              "Identify GPU programming as central to modern ML.",
              "Recognise the role of profiling in HPC work.",
            ],
            prerequisites: [
              { label: "Comfort with a systems language (C/C++ or Rust)." },
              { label: "Basic understanding of computer architecture." },
            ],
            whereItFits:
              "This is the first tutorial in the Parallel & High-Performance Computing Fundamentals module, within the Computer Science domain. It connects to computer architecture, ML training, and distributed systems.",
            keyTakeaways: [
              "HPC uses many resources to solve problems faster.",
              "Data parallelism and task parallelism are the two main flavors.",
              "Memory hierarchy and communication dominate performance.",
              "GPU programming powers modern AI training.",
            ],
            selfAssessment: [
              "I can define HPC.",
              "I can distinguish task parallelism from data parallelism.",
              "I can describe why the memory hierarchy matters for performance.",
              "I can explain why GPUs are used for ML training.",
            ],
            content: `# Introduction to Parallel & High-Performance Computing

## What Is Parallel & High-Performance Computing?

Parallel & High-Performance Computing (HPC) is the discipline of using many compute resources — multiple CPU cores, SIMD units, GPUs, or whole clusters — to solve problems faster than a single machine could. It is what makes weather forecasts, drug discovery, scientific simulations, and modern AI training possible.

Parallelism comes in several flavors: task parallelism (different operations at once), data parallelism (same operation on different data), pipeline parallelism (stages of a computation overlapped), and model parallelism (splitting one model across devices). Each comes with challenges around coordination, memory, and communication.

## Why It Matters

Single-core performance plateaued years ago; future speed-ups come from parallelism. AI training in particular is now bounded by how well you can parallelize across thousands of GPUs. HPC skills transfer directly to ML engineering, scientific computing, and performance engineering.

## What You Will Learn

- Parallelism paradigms: threads, SIMD, GPU, distributed.
- Concurrency primitives and the cost of coordination.
- Memory hierarchies and how to use them.
- GPU programming fundamentals (CUDA concepts).
- Performance measurement and profiling.

## Key Takeaways

- HPC uses many resources to solve problems faster.
- Data parallelism and task parallelism are the two main flavors.
- Memory hierarchy and communication dominate performance.
- GPU programming powers modern AI training.

## Next Steps

In the next tutorial, you will parallelize a numerical workload across CPU cores, then port a small kernel to the GPU and compare performance.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "hpc,parallel,gpu,performance,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- EMBEDDED SYSTEMS & IOT ----------------
  {
    slug: "embedded-systems-and-iot",
    name: "Embedded Systems & IoT",
    tagline: "Software for the physical world.",
    description:
      "Master embedded systems and IoT: microcontrollers, real-time constraints, sensors, actuators, communication protocols, and the unique challenges of software that touches hardware.",
    icon: "Cpu",
    color: "oklch(0.7 0.13 200)",
    category: "Systems",
    order: 76,
    modules: [
      {
        slug: "fundamentals",
        title: "Embedded Systems & IoT Fundamentals",
        summary: "Microcontrollers, RTOS, sensors, and protocols.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-embedded-systems-and-iot",
            title: "Introduction to Embedded Systems & IoT",
            summary: "What embedded systems are, the constraints, and where IoT fits.",
            learningObjectives: [
              "Define an embedded system and identify examples.",
              "Describe the constraints: CPU, memory, power, real-time deadlines.",
              "Distinguish bare-metal, RTOS, and embedded Linux development.",
              "Identify common communication protocols: I2C, SPI, UART, CAN.",
              "Recognise the security concerns unique to IoT devices.",
            ],
            prerequisites: [
              { label: "Basic C programming familiarity." },
            ],
            whereItFits:
              "This is the first tutorial in the Embedded Systems & IoT Fundamentals module, within the Computer Science domain. It connects computer architecture, networking, and cybersecurity.",
            keyTakeaways: [
              "Embedded systems are purpose-built computers inside other devices.",
              "Constraints (CPU, memory, power, time) dominate every decision.",
              "C and C++ remain the dominant languages.",
              "IoT extends embedded devices with network connectivity.",
            ],
            selfAssessment: [
              "I can define an embedded system.",
              "I can list three constraints that shape embedded design.",
              "I can name two embedded communication protocols.",
              "I can describe one security concern unique to IoT devices.",
            ],
            content: `# Introduction to Embedded Systems & IoT

## What Are Embedded Systems & IoT?

Embedded systems are computers built into other devices — washing machines, cars, pacemakers, satellites — designed for a specific purpose rather than general computation. The Internet of Things (IoT) extends embedded systems with network connectivity, letting devices exchange data and be remotely controlled.

Embedded software operates under tight constraints: limited CPU, memory, and power; real-time deadlines; direct interaction with sensors and actuators; and often no operating system at all (bare-metal) or a small real-time OS (RTOS). Programming is typically in C or C++, often alongside hardware description languages for the FPGA or ASIC.

## Why It Matters

There are tens of billions of embedded devices worldwide — far more than phones and laptops. They run cars, factories, medical devices, and the entire Internet of Things. Embedded skills are in demand across automotive, robotics, energy, consumer electronics, and defense — and they connect deeply to AI (edge inference) and cybersecurity.

## What You Will Learn

- Microcontroller architecture and bare-metal programming.
- Real-time constraints and scheduling.
- Sensors, actuators, and signal conditioning.
- Communication protocols: I2C, SPI, UART, CAN, MQTT.
- Power management and IoT security.

## Key Takeaways

- Embedded systems are purpose-built computers inside other devices.
- Constraints (CPU, memory, power, time) dominate every decision.
- C and C++ remain the dominant languages.
- IoT extends embedded devices with network connectivity.

## Next Steps

In the next tutorial, you will write a program for a microcontroller that blinks an LED, reads a sensor, and prints the value — the canonical "Hello World" of embedded systems.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "embedded,iot,microcontroller,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- BLOCKCHAIN & WEB3 ----------------
  {
    slug: "blockchain-and-web3",
    name: "Blockchain & Web3",
    tagline: "Distributed ledgers, smart contracts, and decentralized apps.",
    description:
      "Learn blockchain and Web3: cryptography, distributed consensus, smart contracts, wallets, and the patterns and tradeoffs of building decentralized applications.",
    icon: "Network",
    color: "oklch(0.68 0.16 320)",
    category: "Systems",
    order: 77,
    modules: [
      {
        slug: "fundamentals",
        title: "Blockchain & Web3 Fundamentals",
        summary: "Cryptography, consensus, smart contracts, and security.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-blockchain-and-web3",
            title: "Introduction to Blockchain & Web3",
            summary: "What blockchains are, how smart contracts work, and the tradeoffs.",
            learningObjectives: [
              "Define a blockchain and its core properties.",
              "Explain hashing, public-key cryptography, and Merkle trees.",
              "Compare Proof of Work and Proof of Stake consensus.",
              "Describe what a smart contract is and where it runs.",
              "Recognise security as the central engineering challenge.",
            ],
            prerequisites: [
              { label: "Basic programming familiarity." },
              { label: "Conceptual understanding of cryptographic hashes." },
            ],
            whereItFits:
              "This is the first tutorial in the Blockchain & Web3 Fundamentals module, within the Software Engineering domain. It connects to distributed systems and cybersecurity.",
            keyTakeaways: [
              "A blockchain is a distributed, append-only, tamper-evident ledger.",
              "Smart contracts are programs that run on a blockchain.",
              "Consensus protocols (PoW, PoS) keep nodes in agreement.",
              "Security is the central engineering challenge.",
            ],
            selfAssessment: [
              "I can define a blockchain in one sentence.",
              "I can describe what hashing does for a blockchain.",
              "I can distinguish Proof of Work from Proof of Stake.",
              "I can explain what a smart contract is.",
            ],
            content: `# Introduction to Blockchain & Web3

## What Is Blockchain & Web3?

A blockchain is a distributed, append-only ledger replicated across many nodes, where each block cryptographically links to the previous one. The result is a tamper-evident record that no single party controls. Blockchains power cryptocurrencies (Bitcoin), programmable smart contract platforms (Ethereum), and a broader ecosystem of decentralized applications.

Web3 refers to applications built on top of blockchains — typically involving wallets, tokens, smart contracts, and decentralized storage or identity. Smart contracts are programs that run on the blockchain, enabling trust-minimized financial primitives, NFTs, DAOs, and verifiable computation.

## Why It Matters

Whether or not cryptocurrency speculation interests you, the underlying technology — distributed consensus, cryptographic commitments, programmable trust — is significant. Blockchains have real applications in payments, supply chain, identity, and gaming, and the engineering challenges (scalability, security, UX) are deep.

## What You Will Learn

- Hashing, public-key cryptography, and Merkle trees.
- Distributed consensus: Proof of Work, Proof of Stake.
- Smart contracts (Solidity) and the EVM.
- Wallets, transactions, and gas.
- Security: reentrancy, frontrunning, audits.

## Key Takeaways

- A blockchain is a distributed, append-only, tamper-evident ledger.
- Smart contracts are programs that run on a blockchain.
- Consensus protocols (PoW, PoS) keep nodes in agreement.
- Security is the central engineering challenge.

## Next Steps

In the next tutorial, you will set up a local blockchain, deploy a simple smart contract, and call it from a small front-end wallet.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "blockchain,web3,smart-contracts,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- UI/UX & PRODUCT ENGINEERING ----------------
  {
    slug: "ui-ux-and-product-engineering",
    name: "UI/UX & Product Engineering",
    tagline: "Designing products people love to use.",
    description:
      "Master UI/UX and product engineering: design principles, user research, prototyping, design systems, and the engineering craft of building products that delight.",
    icon: "Star",
    color: "oklch(0.75 0.16 85)",
    category: "Career",
    order: 78,
    modules: [
      {
        slug: "fundamentals",
        title: "UI/UX & Product Engineering Fundamentals",
        summary: "Design principles, research, and design systems.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-ui-ux-and-product-engineering",
            title: "Introduction to UI/UX & Product Engineering",
            summary: "What UI/UX is, what product engineers do, and why design matters.",
            learningObjectives: [
              "Distinguish UI from UX and describe how they relate.",
              "Identify core design principles: hierarchy, contrast, rhythm, whitespace.",
              "Describe the role of user research and usability testing.",
              "Explain what a design system is and why teams use one.",
              "Recognise the product engineer's blend of frontend and design skills.",
            ],
            prerequisites: [
              { label: "Basic familiarity with HTML and CSS." },
            ],
            whereItFits:
              "This is the first tutorial in the UI/UX & Product Engineering Fundamentals module, within the Software Engineering domain. It complements frontend development with design literacy.",
            keyTakeaways: [
              "UI is the surface; UX is the underlying experience design.",
              "Product engineering blends frontend craft with design literacy.",
              "Design systems keep products consistent at scale.",
              "Great products are built by teams that care about users.",
            ],
            selfAssessment: [
              "I can distinguish UI from UX.",
              "I can name three core design principles.",
              "I can describe what user research adds to a project.",
              "I can explain what a design system is.",
            ],
            content: `# Introduction to UI/UX & Product Engineering

## What Is UI/UX & Product Engineering?

UI (User Interface) and UX (User Experience) design shape how a product looks, feels, and works for the people who use it. UI is the visible surface — layout, color, typography, motion. UX is the deeper research and design — what users need, how they think, how a product fits their lives. Product engineering is the practice of building software with these concerns baked in.

A modern product engineer blends frontend engineering with design literacy: they use Figma, ship to a design system, run usability tests, instrument analytics, and care about polish. The goal is not just working software but software people choose to use.

## Why It Matters

Beautiful, usable products beat technically superior but clunky ones. Companies that win — Apple, Linear, Stripe — invest heavily in design and product engineering. These skills compound: a designer-engineer is rare and disproportionately impactful in any team.

## What You Will Learn

- Design principles: hierarchy, contrast, rhythm, whitespace.
- User research: interviews, usability tests, analytics.
- Design systems: tokens, components, documentation.
- Prototyping and iteration with Figma and code.
- The product engineer's role and workflow.

## Key Takeaways

- UI is the surface; UX is the underlying experience design.
- Product engineering blends frontend craft with design literacy.
- Design systems keep products consistent at scale.
- Great products are built by teams that care about users.

## Next Steps

In the next tutorial, you will audit a small interface for usability issues, sketch a redesign, and prototype it in code using a basic design system.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "ui-ux,design,product-engineering,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },


  // ---------------- PROJECTS & PRACTICAL ENGINEERING ----------------
  {
    slug: "projects-and-practical-engineering",
    name: "Projects & Practical Engineering",
    tagline: "Build real systems end to end.",
    description:
      "Apply everything you have learned: scope, design, build, ship, and operate complete software projects — the capstone of practical engineering.",
    icon: "Rocket",
    color: "oklch(0.65 0.2 305)",
    category: "Career",
    order: 79,
    modules: [
      {
        slug: "fundamentals",
        title: "Projects & Practical Engineering Fundamentals",
        summary: "Scoping, building, shipping, and operating real projects.",
        order: 1,
        difficulty: "beginner",
        estimatedMinutes: 60,
        tutorials: [
          {
            slug: "introduction-to-projects-and-practical-engineering",
            title: "Introduction to Projects & Practical Engineering",
            summary: "Why shipping real projects is the capstone of engineering mastery.",
            learningObjectives: [
              "Describe the lifecycle of a real software project.",
              "Explain how to scope and decompose a project into shippable increments.",
              "Identify the tradeoffs every project makes: scope, time, quality, cost.",
              "Recognise the operational responsibilities of shipped software.",
              "Articulate why a portfolio of projects is the strongest capability signal.",
            ],
            prerequisites: [
              { label: "Comfort building at least one small application end to end." },
            ],
            whereItFits:
              "This is the first tutorial in the Projects & Practical Engineering Fundamentals module, within the Software Engineering domain. It is the capstone that draws on every other subject.",
            keyTakeaways: [
              "Real projects are where everything you learned comes together.",
              "Shipping teaches what tutorials cannot.",
              "Tradeoffs under constraint are the heart of engineering.",
              "A portfolio of projects is the strongest capability signal.",
            ],
            selfAssessment: [
              "I can describe the lifecycle of a real software project.",
              "I can list the four classic project tradeoffs.",
              "I can explain why shipping teaches what tutorials cannot.",
              "I can articulate why a portfolio matters more than certificates.",
            ],
            content: `# Introduction to Projects & Practical Engineering

## What Is Projects & Practical Engineering?

Projects & Practical Engineering is the discipline of taking an idea from zero to a working, deployed, maintained product. It is where every other subject — programming, architecture, databases, DevOps, security, UI/UX — comes together in real systems with real users, real constraints, and real consequences.

Building real projects teaches what tutorials cannot: how to scope, how to make tradeoffs under deadline, how to read other people's code, how to debug production at 2am, how to ship a feature that is "good enough," and how to keep a system running for years. It is the capstone of engineering mastery.

## Why It Matters

Employers and customers care about shipped software, not tutorial completion. A portfolio of well-built projects is the strongest signal of engineering capability — stronger than any certificate. The skills you build shipping real things are also the most durable: they transfer across languages, stacks, and decades.

## What You Will Learn

- Scoping and decomposing projects into shippable increments.
- Reading, extending, and debugging code you did not write.
- Making tradeoffs: scope, time, quality, cost.
- Shipping and operating: deploys, monitoring, on-call.
- Building a portfolio that demonstrates real capability.

## Key Takeaways

- Real projects are where everything you learned comes together.
- Shipping teaches what tutorials cannot.
- Tradeoffs under constraint are the heart of engineering.
- A portfolio of projects is the strongest capability signal.

## Next Steps

In the next tutorial, you will choose a project, write a one-page spec, break it into milestones, and ship the first one — beginning your capstone project.`,
            difficulty: "beginner",
            estimatedMinutes: 15,
            tags: "projects,practical-engineering,portfolio,beginner,introduction",
            order: 1,
          },
        ],
      },
    ],
  },
]
