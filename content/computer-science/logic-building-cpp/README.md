# Logic Building with C++

> From Programming Fundamentals to Industry-Ready Problem Solving

| | |
|---|---|
| **Slug** | `logic-building-cpp` |
| **Live status** | COMPLETE — visible on the platform |
| **Live reference** | `GET /api/subjects/logic-building-cpp` (in-app: Home → Browse → Logic Building with C++) |
| **Domain** | computer-science |
| **Category** | Computer Science |
| **Order** | 10 |
| **Size** | 25 modules, 25 lessons |
| **Seed** | [`seed.ts`](./seed.ts) — idempotent Prisma upsert |
| **Source** | [`source/live-export.json`](./source/live-export.json) — live-site export snapshot |
| **First imported** | — |

## Modules

| # | Module | Lessons |
|---|--------|---------|
| 1 | Programming Mindset & How Computers Solve Problems | 1 |
| 2 | C++ Foundations for Problem Solving | 1 |
| 3 | Conditions, Loops & Core Logic Building | 1 |
| 4 | Functions, Scope, References & Modular Thinking | 1 |
| 5 | Arrays, Strings & Fundamental Data Handling | 1 |
| 6 | Problem-Solving Patterns I: Numbers, Arrays & Strings | 1 |
| 7 | Time Complexity, Space Complexity & Performance Thinking | 1 |
| 8 | Searching & Sorting Foundations | 1 |
| 9 | Recursion & Backtracking | 1 |
| 10 | Pointers, References, Dynamic Memory & C++ STL Foundations | 1 |
| 11 | STL Containers for Problem Solving | 1 |
| 12 | Linked Lists | 1 |
| 13 | Stacks, Queues, Deques & Monotonic Structures | 1 |
| 14 | Hashing, Maps & Frequency-Based Problem Solving | 1 |
| 15 | Trees & Binary Search Trees | 1 |
| 16 | Heaps, Priority Queues & Scheduling Problems | 1 |
| 17 | Graphs & Network Thinking | 1 |
| 18 | Advanced Graph Algorithms | 1 |
| 19 | Greedy Algorithms & Optimization Thinking | 1 |
| 20 | Dynamic Programming I: The Core Mental Model | 1 |
| 21 | Dynamic Programming II: Advanced Patterns | 1 |
| 22 | Advanced Problem-Solving Patterns | 1 |
| 23 | Real-World Algorithms & System-Like Problem Solving | 1 |
| 24 | Interview Problem Solving & Competitive Coding Strategy | 1 |
| 25 | Capstone: Become an Industry-Ready Problem Solver | 1 |

## Seeding

```bash
bunx tsc --noEmit --skipLibCheck content/computer-science/logic-building-cpp/seed.ts   # type-check
bun content/computer-science/logic-building-cpp/seed.ts                              # upsert into DATABASE_URL
```

## Notes

- **Recovered course.** This course exists on the live site but its seed was never committed to GitHub. The seed here was generated on 2026-12-27 from the live site's public API. The live site has 24 quizzes for this course; the public API hides correct answers and explanations, so they are not part of the recovered seed. Quiz metadata is preserved in `source/live-export.json` — restore the answer keys from the original course material.

