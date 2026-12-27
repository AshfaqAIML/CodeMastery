# Computer Science Foundations — Chapter Outline

> Course ID `COMPUTER-SCIENCE-FOUNDATIONS` · domain `computer-science` · 9 chapters · 36 lessons.
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

A full 35-part guided course covering everything from what a computer is to cloud computing and AI. Each part explains every term on first use, with worked examples, analogies, tables, diagrams, and self-assessment. Includes a course guide with the complete syllabus (Units A-I).

## Target Audience

Absolute beginners and early learners in the course's domain. The material assumes little or no prior knowledge; every unfamiliar term is explained when it first appears, and every lesson builds on what came before it in simple, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Each lesson opens with why the topic matters, teaches it with worked examples and analogies, then checks understanding with exercises or self-assessment before moving on. Technical accuracy is never sacrificed for simplicity, and no jargon is used before it has been explained.

## Prerequisites

None at course level — the first chapter starts from zero. Individual lessons record their own prerequisites in their manuscripts.

## Learning Outcomes

- Explain what Computer Science is and how it differs from IT, Software Engineering, Data Science, and AI.
- Describe how a computer works: input → processing → output.
- Convert numbers between binary, decimal, octal, and hexadecimal, and explain why computers use binary.
- Why computing evolved in the first place
- The era of manual and mechanical calculation
- Babbage, Lovelace, and the birth of the programmable machine
- The complete hardware landscape of a computer
- CPU, RAM, ROM, storage, GPU — each defined with its purpose
- The motherboard, power supply, network interface, cooling
- The definition and spectrum of software
- System software vs. Application software
- Device drivers: the hardware translators

## Complete Chapter Index

### Chapter 1 — Unit A - Orientation

- **Directory:** `chapters/01-unit-a-orientation`
- **Purpose:** How this course works and the very first concepts: what Computer Science is, what a computer is, and why it matters.
- **Learning objectives:**
  - Explain what Computer Science is and how it differs from IT, Software Engineering, Data Science, and AI.
  - Describe how a computer works: input → processing → output.
  - Convert numbers between binary, decimal, octal, and hexadecimal, and explain why computers use binary.
- **Lessons:**
  - 1. Computer Science Foundations - Course Guide & Syllabus — A complete, beginner-friendly foundation course covering how computers work, how information is represented, how programs run, and how modern systems — from databases to LLMs and AI agents — fit together. No prior Computer Science knowledge is assumed.
  - 2. Introduction to Computer Science: What It Is and Why It Matters — Before touching hardware, code, or networks, we answer the most basic questions: What is Computer Science? What is a computer? What can computers do — and what can they not do? This part builds the mental foundation for all 34 parts that follow.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** none (course start)
- **Expected competencies:** completing “Introduction to Computer Science: What It Is and Why It Matters” and the chapter's recorded takeaways.

### Chapter 2 — Unit B - How Computers Represent Information

- **Directory:** `chapters/02-unit-b-representation`
- **Purpose:** Number systems, bits and bytes, and how numbers, text, images, audio, and video all become binary.
- **Learning objectives:**
  - Why computing evolved in the first place
  - The era of manual and mechanical calculation
  - Babbage, Lovelace, and the birth of the programmable machine
- **Lessons:**
  - 1. History and Evolution of Computing: From the Abacus to Generative AI — Computing did not appear suddenly. It evolved through a chain of inventions, each one removing a limitation of the previous era. This part follows that chain — from the abacus to generative AI — and explains why each step mattered. This is not a memorization lesson; it is the story of how today's machines became possible.
  - 2. What Is a Computer? The Core Model of Computing — Whether it is a multi-million-dollar supercomputer, the smartphone in your pocket, or the chip inside your car's braking system, every computer follows the exact same fundamental blueprint. In this part, we break down that blueprint into its core stages: input, processing, memory, storage, and output.
  - 3. Data and Information: From Raw Facts to Digital Meaning — In Part 3 we saw that a computer's core job is converting data into information. This part goes deeper: what data really is, how it gets organized, what metadata means, what "digital" actually means, and why every computer ultimately reduces all information to numbers.
  - 4. Number Systems: Binary, Decimal, Octal, and Hexadecimal — Part 4 ended with a promise: inside a computer, everything becomes numbers. This part teaches the numbering systems computers actually use. We start from the very beginning — what a digit is, what a base is — and build up to full conversions between decimal, binary, octal, and hexadecimal, with worked examples at every step.
  - 5. Bits, Bytes and Data Representation: How Everything Becomes Bits — Part 5 taught you to count in binary. This part answers the bigger question: how does a computer store negative numbers, fractions, letters, emojis, photos, and songs using nothing but 0s and 1s? Every encoding is explained from first principles, with worked examples.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–1
- **Expected competencies:** completing “Bits, Bytes and Data Representation: How Everything Becomes Bits” and the chapter's recorded takeaways.

### Chapter 3 — Unit C - Computer Hardware

- **Directory:** `chapters/03-unit-c-hardware`
- **Purpose:** The physical machine: CPU, memory, storage, motherboard, and the boot process.
- **Learning objectives:**
  - The complete hardware landscape of a computer
  - CPU, RAM, ROM, storage, GPU — each defined with its purpose
  - The motherboard, power supply, network interface, cooling
- **Lessons:**
  - 1. Computer Hardware Overview: The Physical Machine — Parts 5 and 6 showed how information becomes bits. This part introduces the physical machinery that holds and moves those bits: the CPU, RAM, ROM, storage, GPU, motherboard, power supply, network interface, input/output devices, and cooling. Each component gets its own deeper part later — this part is the guided tour that puts all the pieces on one map.
  - 2. The CPU: Cores, Threads, Cache, and How Instructions Run — Part 7 introduced the CPU as the computer's instruction executor. This part opens the chip. You will meet machine instructions, cores, threads, registers, the ALU, the control unit, and the cache levels — and then trace a real program through the fetch-decode-execute cycle to answer the question: what actually happens inside a CPU when a program runs?
  - 3. Memory: Addresses, the Stack, the Heap, and Virtual Memory — In Part 8, we saw that the CPU needs data to be extremely close by to process it. This part maps the entire memory landscape. You will learn how memory is organized with addresses, why the memory hierarchy exists, how programs use the Stack and the Heap, and how the operating system uses Virtual Memory to create the illusion of infinite RAM.
  - 4. Storage: HDDs, SSDs, and How Files Are Actually Saved — In Part 9, we explored RAM — the computer's fast, temporary desk. But when you turn the power off, the desk is cleared. This part explores the filing cabinet: permanent storage. We will open up Hard Disk Drives and Solid-State Drives, explain how data survives without power, and reveal how the operating system turns raw physical blocks into the files and folders you see on your screen.
  - 5. Motherboard and Computer Components: How Everything Talks — You now know the CPU, memory, and storage as individual performers. This part introduces the stage they all stand on: the motherboard. You will learn how billions of bits travel between components through buses, what the chipset controls, how PCIe, SATA, and USB differ, and what BIOS and UEFI do before the operating system ever loads.
  - 6. How a Computer Starts: The Boot Process from Button to Screen — When you press the power button, the computer is just a collection of cold, silent silicon and metal. Within seconds, it transforms into a complex, interactive system. This part traces that exact journey — the "boot process" — step by step. We will follow the electrical signal from the button, through the firmware, the bootloader, and the kernel, until the operating system finally asks for your password.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–2
- **Expected competencies:** completing “How a Computer Starts: The Boot Process from Button to Screen” and the chapter's recorded takeaways.

### Chapter 4 — Unit D - Software and Programming

- **Directory:** `chapters/04-unit-d-software`
- **Purpose:** Software fundamentals, programming fundamentals, and how code becomes running programs.
- **Learning objectives:**
  - The definition and spectrum of software
  - System software vs. Application software
  - Device drivers: the hardware translators
- **Lessons:**
  - 1. Software Fundamentals: The Invisible Machine — In Part 12, the Kernel woke up, initialized the hardware, and launched the User Space. But what exactly is running in User Space? This part maps the entire software landscape. We will define the different layers of software — from the permanent firmware etched into chips, to the system software managing the machine, to the applications you interact with, and the libraries and frameworks developers use to build them.
  - 2. Programming Fundamentals: How Humans Write Machine Instructions — Part 13 mapped the software world. This part answers the next question: how do humans actually create software? We introduce programming from zero — what programming languages are, why they exist, and the building blocks every language shares: variables, data types, operators, conditions, loops, functions, input, and output. This is the conceptual foundation you need before learning any specific language.
  - 3. Compilers, Interpreters, and Runtime: How Code Actually Runs — Part 14 ended with a program written in source code. But a CPU cannot read source code — it only executes machine instructions. This part follows the complete journey from text file to running program. You will meet compilers, interpreters, assemblers, linkers, loaders, bytecode, virtual machines, JIT compilers, and runtime systems — and learn the accurate story behind how C, Java, Python, and JavaScript really work.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–3
- **Expected competencies:** completing “Compilers, Interpreters, and Runtime: How Code Actually Runs” and the chapter's recorded takeaways.

### Chapter 5 — Unit E - Problem Solving and Computation

- **Directory:** `chapters/05-unit-e-computation`
- **Purpose:** Algorithms, computational thinking, complexity, and data structures.
- **Learning objectives:**
  - The precise definition and properties of algorithms
  - Algorithm vs program vs code
  - Making tea as an algorithm — and what it teaches
- **Lessons:**
  - 1. Algorithms: The Art of Step-by-Step Problem Solving — Parts 7–15 explored the machine. This part returns to the idea at the heart of everything: the algorithm. Part 1 gave you the basic definition. Now we go deeper — what makes an algorithm good, how searching and sorting really work, what recursion is, and what engineers mean by optimization. These ideas are the foundation of the entire DSA subject that follows this course.
  - 2. Computational Thinking: How Engineers Solve Problems — Part 16 gave you algorithms — finished solutions. But where do solutions come from? This part teaches the thinking that produces them: defining problems, breaking them apart, spotting patterns, hiding irrelevant detail, and writing precise steps. These skills work in code, in engineering, and in everyday life — no computer required.
  - 3. Time and Space Complexity: How to Measure Algorithm Efficiency — Part 16 showed that binary search needs about 30 steps for a billion items while linear search needs a billion steps. But how do we express such comparisons precisely, for any algorithm, without running it? This part introduces the language of efficiency: time complexity, space complexity, and Big O notation — intuition first, mathematics second.
  - 4. Data Structures: Arrays, Lists, Stacks, Queues, Hashes, Trees, and Graphs — Part 18 taught you to measure algorithms. This part meets their partners: data structures — the ways data is organized in memory. The same operation can be instant or impossibly slow depending purely on organization. We survey the seven foundational structures — what problem each solves, how it works, what it costs, and where it is used — preparing you for the dedicated DSA course that follows this subject.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–4
- **Expected competencies:** completing “Data Structures: Arrays, Lists, Stacks, Queues, Hashes, Trees, and Graphs” and the chapter's recorded takeaways.

### Chapter 6 — Unit F - Systems and Networks

- **Directory:** `chapters/06-unit-f-systems-networks`
- **Purpose:** Operating systems, files and file systems, computer networking, and the Internet.
- **Learning objectives:**
  - What an OS is and why it exists
  - The kernel and its four main jobs
  - Program vs process vs thread
- **Lessons:**
  - 1. Operating System Fundamentals: The Manager of the Machine — The hardware is built, the boot process completes, the kernel wakes up — and now dozens of programs all want the CPU, the memory, the disk, and the network at the same time. Someone must manage the chaos. This part introduces the operating system: what it is, what the kernel actually does all day, how processes and threads work, how the OS shares scarce resources fairly, and why permissions keep everything safe.
  - 2. Files and File Systems: Paths, Permissions, and Organization — In Part 10, we learned that storage drives save data in physical chunks called blocks. In Part 20, we saw that the Operating System manages those drives. This part bridges the two: how the OS translates raw physical blocks into the logical, organized world of files, folders, paths, and permissions that you and your programs actually interact with.
  - 3. Computer Networking Fundamentals: How Computers Talk — Until now, every computer in this course has been alone: processing, storing, and displaying its own data. This part changes everything. We connect machines together and build the vocabulary of networks: LANs and WANs, switches, routers, and modems, MAC and IP addresses, packets, protocols, ports, DHCP, and DNS. By the end, you will be able to trace exactly what happens when you type a website address into a browser — one of the most important walkthroughs in this entire course.
  - 4. Internet Fundamentals: The Internet, the Web, and How Pages Travel — Part 22 built the roads: networks, packets, IP addresses, DNS, and ports. This part climbs one layer higher to the services that run on those roads. You will learn the exact difference between the Internet and the World Wide Web, how websites, browsers, and servers work together, what a URL really contains, how HTTP conversations unfold, what HTTPS secures, and how TCP and UDP deliver everything underneath.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–5
- **Expected competencies:** completing “Internet Fundamentals: The Internet, the Web, and How Pages Travel” and the chapter's recorded takeaways.

### Chapter 7 — Unit G - Data, Security, and Software Engineering

- **Directory:** `chapters/07-unit-g-data-security`
- **Purpose:** Databases, security, software engineering practices, abstraction and architecture, and APIs.
- **Learning objectives:**
  - The problem with files and the birth of databases
  - Database vs. DBMS
  - The Relational Model (Tables, Rows, Columns)
- **Lessons:**
  - 1. Databases Fundamentals: The Organized Memory of Software — In Part 21, we learned how operating systems store data in files. But as software grows, storing millions of users, orders, and products in plain text files becomes impossible to manage, search, or secure. This part introduces the database: the specialized, highly optimized system that stores, organizes, and retrieves the world's data. We will explore the relational model, master the basics of SQL, understand the ironclad guarantees of ACID transactions, and meet the modern alternatives known as NoSQL.
  - 2. Security Fundamentals: Protecting Systems, Data, and Users — We have built the hardware, designed the software, connected the networks, and organized the databases. Now, we must protect it all. Cybersecurity is not an afterthought; it is a core engineering discipline. This part demystifies the jargon of security. You will learn the precise difference between authentication and authorization, the mathematical reality of encryption versus hashing, how to model threats, and how the most devastating web attacks actually work — and how to stop them.
  - 3. Software Engineering Fundamentals: From Writing Code to Engineering Software — A single person can write a script in an afternoon. But what happens when ten engineers work on the same codebase for five years? When thousands of users depend on it daily? When a mistake can cost millions? Programming writes code; software engineering builds systems that survive time, teams, and change. This part covers the discipline: the development lifecycle, version control with Git, testing, code review, debugging, documentation, and clean code.
  - 4. Abstraction and Software Architecture: Taming Complexity — Every idea so far — code, databases, networks, engineering process — scales beautifully in small doses and collapses under its own weight in large ones. A system with a million lines of code cannot fit in any human head. This part introduces the family of ideas that makes size survivable: abstraction, modularity, encapsulation, separation of concerns, interfaces, components, layers, and architecture. These are the design foundations behind object-oriented programming, backend development, and system design.
  - 5. APIs and Modern Applications: The Contracts That Let Software Talk — Part 27 taught that interfaces — contracts — are what make software changeable. This part takes interfaces across the network. An API is how a phone app reaches a server, how a website reaches its database, and how one company's software reaches another's. You will meet endpoints, requests, responses, JSON, and REST — and then trace one complete journey from a button click all the way to the database and back.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–6
- **Expected competencies:** completing “APIs and Modern Applications: The Contracts That Let Software Talk” and the chapter's recorded takeaways.

### Chapter 8 — Unit H - Modern Computing

- **Directory:** `chapters/08-unit-h-modern`
- **Purpose:** Cloud computing, virtualization and containers, parallelism and concurrency, and distributed systems - the modern computing landscape.
- **Learning objectives:**
  - Why the cloud exists: the pain of owning servers
  - Servers, data centers, regions, availability zones
  - Local computer vs server vs cloud
- **Lessons:**
  - 1. Cloud Computing Fundamentals: From Owning Machines to Renting Capacity — Every API from Part 28 needs somewhere to run — a machine that stays powered, connected, and available around the clock. For decades, organizations bought and housed those machines themselves. Today, most of the world's software runs on machines owned by someone else, rented by the hour, summoned through a website. This part explains how that happened: servers, data centers, virtual machines, the service models, the big providers, containers, and serverless — the foundation layer beneath everything modern.
  - 2. Virtualization and Containers: Packaging the Cloud — Part 29 explained what the cloud is: computing as a utility. This part explains the two foundational technologies that made the cloud physically possible: Virtual Machines and Containers. We will open the black boxes. You will learn how hypervisors slice one physical server into many isolated machines, how Docker packages an application with its entire universe of dependencies, and how to choose the right packaging technology for any engineering problem.
  - 3. Parallelism and Concurrency: Doing Multiple Things at Once — Until now, our mental model of a program has been a single line of instructions executing one after another. But modern software must do many things at once: download a file while keeping the user interface responsive, or handle ten thousand web requests simultaneously. This part untangles the deeply confused concepts of concurrency and parallelism. You will master multithreading, multiprocessing, and asynchronous programming, learning not just how to make code run faster, but how to keep it from destroying itself in the process.
  - 4. Distributed Systems: Scaling Beyond a Single Machine — In Part 31, we learned how to make a single computer do multiple things at once using threads and processes. But what happens when a single computer, no matter how powerful, is simply not enough? When Netflix streams to 200 million people, or Visa processes 65,000 transactions a second, one machine will melt. This part introduces Distributed Systems: the art and science of making hundreds of independent computers work together so seamlessly that the user thinks they are talking to just one.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–7
- **Expected competencies:** completing “Distributed Systems: Scaling Beyond a Single Machine” and the chapter's recorded takeaways.

### Chapter 9 — Unit I - Artificial Intelligence and Integration

- **Directory:** `chapters/09-unit-i-ai-integration`
- **Purpose:** AI and machine learning foundations, modern AI engineering (transformers, LLMs, RAG, agents), and how everything connects.
- **Learning objectives:**
  - AI, ML, and deep learning — definitions and relationships
  - The paradigm shift: rules-first vs data-first
  - The core vocabulary: model, training, inference, features
- **Lessons:**
  - 1. AI and Machine Learning Foundations: From Explicit Rules to Learned Patterns — Everything in this course so far — from binary arithmetic to distributed systems — follows one philosophy: engineers write explicit rules, and machines execute them. Machine learning inverts that philosophy. Instead of writing the rules, we feed the machine examples and let it discover the rules itself. This part builds the conceptual foundation of the entire AI field: what AI, ML, and deep learning actually are, how models learn from data, how neural networks work at an intuitive level, and why this technology suddenly transformed the world.
  - 2. Modern AI Engineering Foundations: Transformers, LLMs, RAG, and Agents — Part 33 built the machinery: data, models, training, neural networks. This part opens the box at the frontier of the field. You will learn, from first principles, how machines learned to read and write language: embeddings that turn meaning into geometry, the attention mechanism, the transformer, large language models, vector databases, retrieval-augmented generation, and AI agents. Every term you hear in today's AI world — explained, demystified, and connected to everything you have learned so far.
  - 3. How Everything Connects: From Electrons to AI Agents — You have reached the end of the foundation. Over the last 34 parts, you have built a mental model of computing from the subatomic level of transistors all the way up to autonomous AI agents. But knowledge in isolation is just trivia; engineering is the act of connecting it all. In this grand finale, we will trace a single, complex modern action through every layer of the stack, map the entire discipline into six pillars, and lay out your roadmap for the specialized engineering tracks that follow.
- **Practical work:** worked examples and practice material are embedded in every lesson manuscript.
- **Dependencies:** chapters 1–8
- **Expected competencies:** completing “How Everything Connects: From Electrons to AI Agents” and the chapter's recorded takeaways.

## Course Progression Map

START
Chapter 1: Unit A - Orientation
  ↓
Chapter 2: Unit B - How Computers Represent Information
  ↓
Chapter 3: Unit C - Computer Hardware
  ↓
Chapter 4: Unit D - Software and Programming
  ↓
Chapter 5: Unit E - Problem Solving and Computation
  ↓
Chapter 6: Unit F - Systems and Networks
  ↓
Chapter 7: Unit G - Data, Security, and Software Engineering
  ↓
Chapter 8: Unit H - Modern Computing
  ↓
Chapter 9: Unit I - Artificial Intelligence and Integration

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

This course teaches Computer Science Foundations as scoped by its recorded lessons. Related-but-different subjects live in their own courses elsewhere in the library (see the domain README at `../../README.md` and the master catalog at `docs/COURSE_CATALOG.md`) — do not duplicate their material here.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist and are non-empty;
- lesson numbering is sequential and matches this outline;
- every lesson keeps its original educational content intact (lossless policy);
- the chapter's `status` frontmatter reflects reality (`published` only when live on the website).

> Chapter count: **9** (programme limit is 25 — within limit).
