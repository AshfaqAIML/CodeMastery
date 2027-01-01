import { PrismaClient } from "@prisma/client"
import { PrismaNeon } from "@prisma/adapter-neon"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"
import { readFileSync } from "node:fs"
import { resolve, dirname, posix } from "node:path"
import { subjectsPart1 } from "../../../prisma/seed-subjects-1"

function createClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? ""
  if (url.startsWith("file:")) return new PrismaClient() // local SQLite dev
  // Neon serverless Postgres — mirror the production client (src/lib/db.ts)
  // so pooled endpoints and TLS behave identically.
  if (url.startsWith("neon://") || /neon\.tech/.test(url)) {
    return new PrismaClient({ adapter: new PrismaNeon({ connectionString: url }) })
  }
  return new PrismaClient({ adapter: new PrismaPg({ connectionString: url }) })
}
const db = createClient()

const REPO_ROOT = process.cwd()
const SOURCE_BRANCH = "main"
const RAW_BASE = "https://raw.githubusercontent.com/AshfaqAIML/CodeMastery/" + SOURCE_BRANCH + "/"

// This must remain a static data literal. scripts/build-content-manifest.ts
// reads it to count modules and tutorials without connecting to a database.
const subject = {
  "slug": "data-structures",
  "name": "Data Structures",
  "tagline": "How data is organised — the heart of computer science.",
  "description": "A beginner-to-advanced Data Structures programme with a 14-chapter core and a six-chapter advanced extension. The full curriculum contains 20 chapters and 89 lessons; this branch registers all 20 chapters and 89 lessons (85 completed manuscripts and four preserved legacy lessons), pending merge and publication.",
  "icon": "Layers",
  "color": "oklch(0.7 0.13 200)",
  "category": "Data",
  "order": 3,
  "status": "COMPLETE",
  "modules": [
    {
      "slug": "chapter-01",
      "title": "Chapter 1 — A Tour of Data Structures",
      "summary": "A Tour of Data Structures: 6 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 1,
      "difficulty": "beginner",
      "estimatedMinutes": 150,
      "tutorials": [
        {
          "slug": "what-is-a-data-structure",
          "title": "What Is a Data Structure?",
          "summary": "What Is a Data Structure? — part of Chapter 1: A Tour of Data Structures.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/01-a-tour-of-data-structures/lessons/01-what-is-a-data-structure.md"
        },
        {
          "slug": "arrays",
          "title": "Arrays",
          "summary": "Arrays — part of Chapter 1: A Tour of Data Structures.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "legacySlug": "arrays"
        },
        {
          "slug": "linked-lists",
          "title": "Linked Lists",
          "summary": "Linked Lists — part of Chapter 1: A Tour of Data Structures.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "legacySlug": "linked-lists"
        },
        {
          "slug": "stacks-and-queues",
          "title": "Stacks and Queues",
          "summary": "Stacks and Queues — part of Chapter 1: A Tour of Data Structures.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "legacySlug": "stacks-and-queues"
        },
        {
          "slug": "trees",
          "title": "Trees and Binary Search Trees",
          "summary": "Trees and Binary Search Trees — part of Chapter 1: A Tour of Data Structures.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 5,
          "legacySlug": "trees"
        },
        {
          "slug": "choosing-structures-a-first-taste",
          "title": "Choosing Structures: A First Taste",
          "summary": "Choosing Structures: A First Taste — part of Chapter 1: A Tour of Data Structures.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 6,
          "sourcePath": "courses/computer-science/data-structures/chapters/01-a-tour-of-data-structures/lessons/06-choosing-structures-a-first-taste.md"
        }
      ]
    },
    {
      "slug": "chapter-02",
      "title": "Chapter 2 — Complexity Foundations",
      "summary": "Complexity Foundations: 4 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 2,
      "difficulty": "beginner",
      "estimatedMinutes": 100,
      "tutorials": [
        {
          "slug": "measuring-work-big-o-for-structures",
          "title": "Measuring Work: Big-O for Structures",
          "summary": "Measuring Work: Big-O for Structures — part of Chapter 2: Complexity Foundations.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/02-complexity-foundations/lessons/01-measuring-work-big-o-for-structures.md"
        },
        {
          "slug": "amortized-cost-in-plain-language",
          "title": "Amortized Cost in Plain Language",
          "summary": "Amortized Cost in Plain Language — part of Chapter 2: Complexity Foundations.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/02-complexity-foundations/lessons/02-amortized-cost-in-plain-language.md"
        },
        {
          "slug": "how-structures-live-in-memory",
          "title": "How Structures Live in Memory",
          "summary": "How Structures Live in Memory — part of Chapter 2: Complexity Foundations.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/02-complexity-foundations/lessons/03-how-structures-live-in-memory.md"
        },
        {
          "slug": "benchmarking-structures-yourself",
          "title": "Benchmarking Structures Yourself",
          "summary": "Benchmarking Structures Yourself — part of Chapter 2: Complexity Foundations.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/02-complexity-foundations/lessons/04-benchmarking-structures-yourself.md"
        }
      ]
    },
    {
      "slug": "chapter-03",
      "title": "Chapter 3 — Arrays and Dynamic Arrays",
      "summary": "Arrays and Dynamic Arrays: 5 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 3,
      "difficulty": "beginner",
      "estimatedMinutes": 125,
      "tutorials": [
        {
          "slug": "array-mechanics-and-indexing",
          "title": "Array Mechanics and Indexing",
          "summary": "Array Mechanics and Indexing — part of Chapter 3: Arrays and Dynamic Arrays.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/03-arrays-and-dynamic-arrays/lessons/01-array-mechanics-and-indexing.md"
        },
        {
          "slug": "multidimensional-and-jagged-arrays",
          "title": "Multidimensional and Jagged Arrays",
          "summary": "Multidimensional and Jagged Arrays — part of Chapter 3: Arrays and Dynamic Arrays.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/03-arrays-and-dynamic-arrays/lessons/02-multidimensional-and-jagged-arrays.md"
        },
        {
          "slug": "dynamic-arrays-and-resizing",
          "title": "Dynamic Arrays and Resizing",
          "summary": "Dynamic Arrays and Resizing — part of Chapter 3: Arrays and Dynamic Arrays.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/03-arrays-and-dynamic-arrays/lessons/03-dynamic-arrays-and-resizing.md"
        },
        {
          "slug": "array-problem-walkthrough",
          "title": "Array Problem Walkthrough",
          "summary": "Array Problem Walkthrough — part of Chapter 3: Arrays and Dynamic Arrays.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/03-arrays-and-dynamic-arrays/lessons/04-array-problem-walkthrough.md"
        },
        {
          "slug": "when-arrays-win",
          "title": "When Arrays Win",
          "summary": "When Arrays Win — part of Chapter 3: Arrays and Dynamic Arrays.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 5,
          "sourcePath": "courses/computer-science/data-structures/chapters/03-arrays-and-dynamic-arrays/lessons/05-when-arrays-win.md"
        }
      ]
    },
    {
      "slug": "chapter-04",
      "title": "Chapter 4 — Linked Lists in Depth",
      "summary": "Linked Lists in Depth: 5 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 4,
      "difficulty": "intermediate",
      "estimatedMinutes": 125,
      "tutorials": [
        {
          "slug": "singly-linked-lists-from-scratch",
          "title": "Singly Linked Lists from Scratch",
          "summary": "Singly Linked Lists from Scratch — part of Chapter 4: Linked Lists in Depth.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/04-linked-lists-in-depth/lessons/01-singly-linked-lists-from-scratch.md"
        },
        {
          "slug": "doubly-linked-lists",
          "title": "Doubly Linked Lists",
          "summary": "Doubly Linked Lists — part of Chapter 4: Linked Lists in Depth.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/04-linked-lists-in-depth/lessons/02-doubly-linked-lists.md"
        },
        {
          "slug": "list-algorithms-reversal-middle-and-cycles",
          "title": "List Algorithms: Reversal, Middle and Cycles",
          "summary": "List Algorithms: Reversal, Middle and Cycles — part of Chapter 4: Linked Lists in Depth.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/04-linked-lists-in-depth/lessons/03-list-algorithms-reversal-middle-and-cycles.md"
        },
        {
          "slug": "sentinels-and-edge-cases",
          "title": "Sentinels and Edge Cases",
          "summary": "Sentinels and Edge Cases — part of Chapter 4: Linked Lists in Depth.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/04-linked-lists-in-depth/lessons/04-sentinels-and-edge-cases.md"
        },
        {
          "slug": "when-lists-win",
          "title": "When Lists Win",
          "summary": "When Lists Win — part of Chapter 4: Linked Lists in Depth.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 5,
          "sourcePath": "courses/computer-science/data-structures/chapters/04-linked-lists-in-depth/lessons/05-when-lists-win.md"
        }
      ]
    },
    {
      "slug": "chapter-05",
      "title": "Chapter 5 — Stacks and Queues in Depth",
      "summary": "Stacks and Queues in Depth: 4 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 5,
      "difficulty": "beginner",
      "estimatedMinutes": 100,
      "tutorials": [
        {
          "slug": "stack-mechanics-and-uses",
          "title": "Stack Mechanics and Uses",
          "summary": "Stack Mechanics and Uses — part of Chapter 5: Stacks and Queues in Depth.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/05-stacks-and-queues-in-depth/lessons/01-stack-mechanics-and-uses.md"
        },
        {
          "slug": "queue-variants-circular-and-deques",
          "title": "Queue Variants: Circular and Deques",
          "summary": "Queue Variants: Circular and Deques — part of Chapter 5: Stacks and Queues in Depth.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/05-stacks-and-queues-in-depth/lessons/02-queue-variants-circular-and-deques.md"
        },
        {
          "slug": "expression-evaluation-with-stacks",
          "title": "Expression Evaluation with Stacks",
          "summary": "Expression Evaluation with Stacks — part of Chapter 5: Stacks and Queues in Depth.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/05-stacks-and-queues-in-depth/lessons/03-expression-evaluation-with-stacks.md"
        },
        {
          "slug": "two-stack-problems",
          "title": "Two-Stack Problems",
          "summary": "Two-Stack Problems — part of Chapter 5: Stacks and Queues in Depth.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/05-stacks-and-queues-in-depth/lessons/04-two-stack-problems.md"
        }
      ]
    },
    {
      "slug": "chapter-06",
      "title": "Chapter 6 — Hash Tables",
      "summary": "Hash Tables: 5 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 6,
      "difficulty": "intermediate",
      "estimatedMinutes": 125,
      "tutorials": [
        {
          "slug": "hash-function-intuition",
          "title": "Hash Function Intuition",
          "summary": "Hash Function Intuition — part of Chapter 6: Hash Tables.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/06-hash-tables/lessons/01-hash-function-intuition.md"
        },
        {
          "slug": "collisions-chaining-versus-probing",
          "title": "Collisions: Chaining versus Probing",
          "summary": "Collisions: Chaining versus Probing — part of Chapter 6: Hash Tables.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/06-hash-tables/lessons/02-collisions-chaining-versus-probing.md"
        },
        {
          "slug": "load-factor-and-resizing",
          "title": "Load Factor and Resizing",
          "summary": "Load Factor and Resizing — part of Chapter 6: Hash Tables.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/06-hash-tables/lessons/03-load-factor-and-resizing.md"
        },
        {
          "slug": "maps-sets-and-multisets",
          "title": "Maps, Sets and Multisets",
          "summary": "Maps, Sets and Multisets — part of Chapter 6: Hash Tables.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/06-hash-tables/lessons/04-maps-sets-and-multisets.md"
        },
        {
          "slug": "hash-tables-in-the-wild",
          "title": "Hash Tables in the Wild",
          "summary": "Hash Tables in the Wild — part of Chapter 6: Hash Tables.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 5,
          "sourcePath": "courses/computer-science/data-structures/chapters/06-hash-tables/lessons/05-hash-tables-in-the-wild.md"
        }
      ]
    },
    {
      "slug": "chapter-07",
      "title": "Chapter 7 — Recursion and Trees",
      "summary": "Recursion and Trees: 4 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 7,
      "difficulty": "beginner",
      "estimatedMinutes": 100,
      "tutorials": [
        {
          "slug": "recursion-refresher-for-trees",
          "title": "Recursion Refresher for Trees",
          "summary": "Recursion Refresher for Trees — part of Chapter 7: Recursion and Trees.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/07-recursion-and-trees/lessons/01-recursion-refresher-for-trees.md"
        },
        {
          "slug": "binary-tree-vocabulary-and-traversals",
          "title": "Binary Tree Vocabulary and Traversals",
          "summary": "Binary Tree Vocabulary and Traversals — part of Chapter 7: Recursion and Trees.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/07-recursion-and-trees/lessons/02-binary-tree-vocabulary-and-traversals.md"
        },
        {
          "slug": "recursive-tree-problems",
          "title": "Recursive Tree Problems",
          "summary": "Recursive Tree Problems — part of Chapter 7: Recursion and Trees.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/07-recursion-and-trees/lessons/03-recursive-tree-problems.md"
        },
        {
          "slug": "balanced-and-unbalanced-trees",
          "title": "Balanced and Unbalanced Trees",
          "summary": "Balanced and Unbalanced Trees — part of Chapter 7: Recursion and Trees.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/07-recursion-and-trees/lessons/04-balanced-and-unbalanced-trees.md"
        }
      ]
    },
    {
      "slug": "chapter-08",
      "title": "Chapter 8 — Binary Search Trees and Balancing",
      "summary": "Binary Search Trees and Balancing: 4 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 8,
      "difficulty": "intermediate",
      "estimatedMinutes": 100,
      "tutorials": [
        {
          "slug": "bst-insert-search-and-delete",
          "title": "BST Insert, Search and Delete",
          "summary": "BST Insert, Search and Delete — part of Chapter 8: Binary Search Trees and Balancing.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/08-binary-search-trees-and-balancing/lessons/01-bst-insert-search-and-delete.md"
        },
        {
          "slug": "why-balance-matters",
          "title": "Why Balance Matters",
          "summary": "Why Balance Matters — part of Chapter 8: Binary Search Trees and Balancing.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/08-binary-search-trees-and-balancing/lessons/02-why-balance-matters.md"
        },
        {
          "slug": "avl-rotations-at-a-conceptual-level",
          "title": "AVL Rotations at a Conceptual Level",
          "summary": "AVL Rotations at a Conceptual Level — part of Chapter 8: Binary Search Trees and Balancing.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/08-binary-search-trees-and-balancing/lessons/03-avl-rotations-at-a-conceptual-level.md"
        },
        {
          "slug": "b-trees-trees-built-for-disks",
          "title": "B-Trees: Trees Built for Disks",
          "summary": "B-Trees: Trees Built for Disks — part of Chapter 8: Binary Search Trees and Balancing.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/08-binary-search-trees-and-balancing/lessons/04-b-trees-trees-built-for-disks.md"
        }
      ]
    },
    {
      "slug": "chapter-09",
      "title": "Chapter 9 — Heaps and Priority Queues",
      "summary": "Heaps and Priority Queues: 4 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 9,
      "difficulty": "intermediate",
      "estimatedMinutes": 100,
      "tutorials": [
        {
          "slug": "the-heap-property",
          "title": "The Heap Property",
          "summary": "The Heap Property — part of Chapter 9: Heaps and Priority Queues.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/09-heaps-and-priority-queues/lessons/01-the-heap-property.md"
        },
        {
          "slug": "insert-and-extract-operations",
          "title": "Insert and Extract Operations",
          "summary": "Insert and Extract Operations — part of Chapter 9: Heaps and Priority Queues.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/09-heaps-and-priority-queues/lessons/02-insert-and-extract-operations.md"
        },
        {
          "slug": "building-a-heap-and-heapsort",
          "title": "Building a Heap and Heapsort",
          "summary": "Building a Heap and Heapsort — part of Chapter 9: Heaps and Priority Queues.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/09-heaps-and-priority-queues/lessons/03-building-a-heap-and-heapsort.md"
        },
        {
          "slug": "priority-queues-in-practice",
          "title": "Priority Queues in Practice",
          "summary": "Priority Queues in Practice — part of Chapter 9: Heaps and Priority Queues.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/09-heaps-and-priority-queues/lessons/04-priority-queues-in-practice.md"
        }
      ]
    },
    {
      "slug": "chapter-10",
      "title": "Chapter 10 — Graphs",
      "summary": "Graphs: 5 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 10,
      "difficulty": "intermediate",
      "estimatedMinutes": 125,
      "tutorials": [
        {
          "slug": "graph-vocabulary",
          "title": "Graph Vocabulary",
          "summary": "Graph Vocabulary — part of Chapter 10: Graphs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/10-graphs/lessons/01-graph-vocabulary.md"
        },
        {
          "slug": "adjacency-list-versus-matrix",
          "title": "Adjacency List versus Matrix",
          "summary": "Adjacency List versus Matrix — part of Chapter 10: Graphs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/10-graphs/lessons/02-adjacency-list-versus-matrix.md"
        },
        {
          "slug": "traversals-bfs-and-dfs-on-graphs",
          "title": "Traversals: BFS and DFS on Graphs",
          "summary": "Traversals: BFS and DFS on Graphs — part of Chapter 10: Graphs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/10-graphs/lessons/03-traversals-bfs-and-dfs-on-graphs.md"
        },
        {
          "slug": "weighted-edges-at-a-glance",
          "title": "Weighted Edges at a Glance",
          "summary": "Weighted Edges at a Glance — part of Chapter 10: Graphs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/10-graphs/lessons/04-weighted-edges-at-a-glance.md"
        },
        {
          "slug": "graphs-in-the-real-world",
          "title": "Graphs in the Real World",
          "summary": "Graphs in the Real World — part of Chapter 10: Graphs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 5,
          "sourcePath": "courses/computer-science/data-structures/chapters/10-graphs/lessons/05-graphs-in-the-real-world.md"
        }
      ]
    },
    {
      "slug": "chapter-11",
      "title": "Chapter 11 — Tries and Specialty Structures",
      "summary": "Tries and Specialty Structures: 3 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 11,
      "difficulty": "intermediate",
      "estimatedMinutes": 75,
      "tutorials": [
        {
          "slug": "prefix-trees-tries",
          "title": "Prefix Trees (Tries)",
          "summary": "Prefix Trees (Tries) — part of Chapter 11: Tries and Specialty Structures.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/11-tries-and-specialty-structures/lessons/01-prefix-trees-tries.md"
        },
        {
          "slug": "bloom-filters-and-membership-sketches",
          "title": "Bloom Filters and Membership Sketches",
          "summary": "Bloom Filters and Membership Sketches — part of Chapter 11: Tries and Specialty Structures.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/11-tries-and-specialty-structures/lessons/02-bloom-filters-and-membership-sketches.md"
        },
        {
          "slug": "union-find-disjoint-sets",
          "title": "Union-Find (Disjoint Sets)",
          "summary": "Union-Find (Disjoint Sets) — part of Chapter 11: Tries and Specialty Structures.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/11-tries-and-specialty-structures/lessons/03-union-find-disjoint-sets.md"
        }
      ]
    },
    {
      "slug": "chapter-12",
      "title": "Chapter 12 — Choosing the Right Structure",
      "summary": "Choosing the Right Structure: 4 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 12,
      "difficulty": "intermediate",
      "estimatedMinutes": 100,
      "tutorials": [
        {
          "slug": "matching-structure-to-operation",
          "title": "Matching Structure to Operation",
          "summary": "Matching Structure to Operation — part of Chapter 12: Choosing the Right Structure.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/12-choosing-the-right-structure/lessons/01-matching-structure-to-operation.md"
        },
        {
          "slug": "time-space-trade-offs",
          "title": "Time-Space Trade-offs",
          "summary": "Time-Space Trade-offs — part of Chapter 12: Choosing the Right Structure.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/12-choosing-the-right-structure/lessons/02-time-space-trade-offs.md"
        },
        {
          "slug": "reading-library-documentation",
          "title": "Reading Library Documentation",
          "summary": "Reading Library Documentation — part of Chapter 12: Choosing the Right Structure.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/12-choosing-the-right-structure/lessons/03-reading-library-documentation.md"
        },
        {
          "slug": "case-studies-in-structure-choice",
          "title": "Case Studies in Structure Choice",
          "summary": "Case Studies in Structure Choice — part of Chapter 12: Choosing the Right Structure.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/computer-science/data-structures/chapters/12-choosing-the-right-structure/lessons/04-case-studies-in-structure-choice.md"
        }
      ]
    },
    {
      "slug": "chapter-13",
      "title": "Chapter 13 — Capstone: Build Your Own",
      "summary": "Capstone: Build Your Own: 3 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 13,
      "difficulty": "advanced",
      "estimatedMinutes": 75,
      "tutorials": [
        {
          "slug": "build-a-dynamic-array-library",
          "title": "Build a Dynamic Array Library",
          "summary": "Build a Dynamic Array Library — part of Chapter 13: Capstone: Build Your Own.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/13-capstone-build-your-own/lessons/01-build-a-dynamic-array-library.md"
        },
        {
          "slug": "build-a-hash-map-from-scratch",
          "title": "Build a Hash Map from Scratch",
          "summary": "Build a Hash Map from Scratch — part of Chapter 13: Capstone: Build Your Own.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/13-capstone-build-your-own/lessons/02-build-a-hash-map-from-scratch.md"
        },
        {
          "slug": "benchmark-and-compare-your-structures",
          "title": "Benchmark and Compare Your Structures",
          "summary": "Benchmark and Compare Your Structures — part of Chapter 13: Capstone: Build Your Own.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/13-capstone-build-your-own/lessons/03-benchmark-and-compare-your-structures.md"
        }
      ]
    },
    {
      "slug": "chapter-14",
      "title": "Chapter 14 — Final Assessment and Next Steps",
      "summary": "Final Assessment and Next Steps: 3 lessons covering the concepts, operations, implementation choices and practice for this stage of the Data Structures course.",
      "order": 14,
      "difficulty": "advanced",
      "estimatedMinutes": 75,
      "tutorials": [
        {
          "slug": "consolidated-self-assessment",
          "title": "Consolidated Self-Assessment",
          "summary": "Consolidated Self-Assessment — part of Chapter 14: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/computer-science/data-structures/chapters/14-final-assessment-and-next-steps/lessons/01-consolidated-self-assessment.md"
        },
        {
          "slug": "mock-final-assessment",
          "title": "Mock Final Assessment",
          "summary": "Mock Final Assessment — part of Chapter 14: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/computer-science/data-structures/chapters/14-final-assessment-and-next-steps/lessons/02-mock-final-assessment.md"
        },
        {
          "slug": "where-data-structures-take-you-next",
          "title": "Where Data Structures Take You Next",
          "summary": "Where Data Structures Take You Next — part of Chapter 14: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/computer-science/data-structures/chapters/14-final-assessment-and-next-steps/lessons/03-where-data-structures-take-you-next.md"
        }
      ]
    }
  ,
    {
      "slug": "chapter-15",
      "title": "Chapter 15 — Advanced Range-Query Structures",
      "summary": "Five lessons covering prefix sums, Fenwick trees, segment trees, lazy propagation, sparse tables and workload-based selection.",
      "order": 15,
      "difficulty": "advanced",
      "estimatedMinutes": 185,
      "tutorials": [
        {"slug":"range-queries-and-prefix-sums","title":"Range Queries: From Prefix Sums to Updateable Queries","summary":"Define range-query workloads and use prefix sums for static range totals.","difficulty":"advanced","estimatedMinutes":30,"order":1,"sourcePath":"courses/computer-science/data-structures/chapters/15-advanced-range-query-structures/lessons/01-range-queries-and-prefix-sums.md"},
        {"slug":"fenwick-trees","title":"Fenwick Trees: Fast Prefix Sums with Point Updates","summary":"Implement point additions and prefix or range sums with a Binary Indexed Tree.","difficulty":"advanced","estimatedMinutes":35,"order":2,"sourcePath":"courses/computer-science/data-structures/chapters/15-advanced-range-query-structures/lessons/02-fenwick-trees.md"},
        {"slug":"segment-trees","title":"Segment Trees: Building a Queryable Hierarchy","summary":"Build a segment tree for range aggregation and point assignment.","difficulty":"advanced","estimatedMinutes":40,"order":3,"sourcePath":"courses/computer-science/data-structures/chapters/15-advanced-range-query-structures/lessons/03-segment-trees.md"},
        {"slug":"lazy-propagation","title":"Lazy Propagation: Efficient Range Updates","summary":"Support range additions and range sums with deferred child updates.","difficulty":"advanced","estimatedMinutes":45,"order":4,"sourcePath":"courses/computer-science/data-structures/chapters/15-advanced-range-query-structures/lessons/04-lazy-propagation.md"},
        {"slug":"sparse-tables-and-selection","title":"Sparse Tables and Choosing a Range-Query Structure","summary":"Answer static idempotent queries and choose a structure by workload.","difficulty":"advanced","estimatedMinutes":35,"order":5,"sourcePath":"courses/computer-science/data-structures/chapters/15-advanced-range-query-structures/lessons/05-sparse-tables-and-selection.md"}
      ]
    }
  ,
    {
      "slug": "chapter-16",
      "title": "Chapter 16 — Advanced String Indexes",
      "summary": "Five lessons covering suffixes, suffix arrays, prefix doubling, LCP and Kasai, suffix trees, suffix automata and workload-based selection.",
      "order": 16,
      "difficulty": "advanced",
      "estimatedMinutes": 210,
      "tutorials": [
        {"slug":"from-tries-to-suffix-indexes","title":"From Tries to Suffix Indexes","summary":"Define suffixes and explain how ordered suffixes turn substring search into a prefix query.","difficulty":"advanced","estimatedMinutes":35,"order":1,"sourcePath":"courses/computer-science/data-structures/chapters/16-advanced-string-indexes/lessons/01-from-tries-to-suffix-indexes.md"},
        {"slug":"suffix-arrays","title":"Suffix Arrays: Ordering Every Starting Position","summary":"Build suffix arrays with prefix doubling and search the matching interval using binary bounds.","difficulty":"advanced","estimatedMinutes":45,"order":2,"sourcePath":"courses/computer-science/data-structures/chapters/16-advanced-string-indexes/lessons/02-suffix-arrays.md"},
        {"slug":"lcp-arrays-and-kasai","title":"Longest Common Prefix Arrays and Kasai's Algorithm","summary":"Build LCP values in linear time and identify longest repeated substrings.","difficulty":"advanced","estimatedMinutes":40,"order":3,"sourcePath":"courses/computer-science/data-structures/chapters/16-advanced-string-indexes/lessons/03-lcp-arrays-and-kasai.md"},
        {"slug":"suffix-trees-and-automata","title":"Suffix Trees and Suffix Automata","summary":"Explain compressed suffix trees, suffix links, automaton states and distinct-substring counting.","difficulty":"advanced","estimatedMinutes":45,"order":4,"sourcePath":"courses/computer-science/data-structures/chapters/16-advanced-string-indexes/lessons/04-suffix-trees-and-automata.md"},
        {"slug":"string-index-case-studies","title":"String-Index Case Studies and Structure Selection","summary":"Compare scans, KMP, tries, Aho–Corasick and suffix indexes by workload.","difficulty":"advanced","estimatedMinutes":45,"order":5,"sourcePath":"courses/computer-science/data-structures/chapters/16-advanced-string-indexes/lessons/05-string-index-case-studies.md"}
      ]
    },
    {
      "slug": "chapter-17",
      "title": "Chapter 17 — Spatial Data Structures",
      "summary": "Five lessons covering coordinate queries, k-d trees, quadtrees, octrees, R-trees, bounding rectangles and spatial index selection.",
      "order": 17,
      "difficulty": "advanced",
      "estimatedMinutes": 225,
      "tutorials": [
        {"slug":"spatial-queries-and-coordinates","title":"Spatial Queries and Coordinates","summary":"Define coordinate and query semantics, then implement a brute-force inclusive window query.","difficulty":"advanced","estimatedMinutes":40,"order":1,"sourcePath":"courses/computer-science/data-structures/chapters/17-spatial-data-structures/lessons/01-spatial-queries-and-coordinates.md"},
        {"slug":"kd-trees","title":"K-D Trees: Partitioning Points","summary":"Build a median-split k-d tree and implement nearest-neighbour search with geometric pruning.","difficulty":"advanced","estimatedMinutes":50,"order":2,"sourcePath":"courses/computer-science/data-structures/chapters/17-spatial-data-structures/lessons/02-kd-trees.md"},
        {"slug":"quadtrees-and-octrees","title":"Quadtrees and Octrees: Dividing Space","summary":"Explain adaptive 2D and 3D subdivision, leaf capacity, boundary handling and range-query pruning.","difficulty":"advanced","estimatedMinutes":45,"order":3,"sourcePath":"courses/computer-science/data-structures/chapters/17-spatial-data-structures/lessons/03-quadtrees-and-octrees.md"},
        {"slug":"r-trees-and-bounding-rectangles","title":"R-Trees and Bounding Rectangles","summary":"Trace R-tree window search, minimum bounding rectangles and exact candidate refinement.","difficulty":"advanced","estimatedMinutes":45,"order":4,"sourcePath":"courses/computer-science/data-structures/chapters/17-spatial-data-structures/lessons/04-r-trees-and-bounding-rectangles.md"},
        {"slug":"spatial-index-selection","title":"Spatial Index Selection and Case Studies","summary":"Compare spatial indexes by geometry, dimensionality, selectivity, update rate and memory.","difficulty":"advanced","estimatedMinutes":45,"order":5,"sourcePath":"courses/computer-science/data-structures/chapters/17-spatial-data-structures/lessons/05-spatial-index-selection.md"}
      ]
    },
    {
      "slug": "chapter-18",
      "title": "Chapter 18 — Persistent and Immutable Data Structures",
      "summary": "Five lessons covering immutability, version histories, persistent stacks, path copying, persistent segment trees and memory retention.",
      "order": 18,
      "difficulty": "advanced",
      "estimatedMinutes": 235,
      "tutorials": [
        {"slug":"mutation-immutability-and-versions","title":"Mutation, Immutability and Versions","summary":"Distinguish mutation, immutable values, structural sharing, partial persistence and full persistence.","difficulty":"advanced","estimatedMinutes":40,"order":1,"sourcePath":"courses/computer-science/data-structures/chapters/18-persistent-and-immutable-structures/lessons/01-mutation-immutability-and-versions.md"},
        {"slug":"persistent-linked-structures","title":"Persistent Linked Structures and Stacks","summary":"Implement an immutable linked stack whose push and pop operations return new versions.","difficulty":"advanced","estimatedMinutes":45,"order":2,"sourcePath":"courses/computer-science/data-structures/chapters/18-persistent-and-immutable-structures/lessons/02-persistent-linked-structures.md"},
        {"slug":"path-copying-in-trees","title":"Path Copying in Search Trees","summary":"Use immutable BST nodes to rebuild the changed search path while sharing untouched subtrees.","difficulty":"advanced","estimatedMinutes":50,"order":3,"sourcePath":"courses/computer-science/data-structures/chapters/18-persistent-and-immutable-structures/lessons/03-path-copying-in-trees.md"},
        {"slug":"persistent-segment-trees","title":"Persistent Segment Trees","summary":"Build historical range-sum versions through immutable point updates and path copying.","difficulty":"advanced","estimatedMinutes":55,"order":4,"sourcePath":"courses/computer-science/data-structures/chapters/18-persistent-and-immutable-structures/lessons/04-persistent-segment-trees.md"},
        {"slug":"version-lifetimes-and-trade-offs","title":"Version Lifetimes and Engineering Trade-offs","summary":"Estimate retained memory and define version-root lifetime, garbage collection and persistence trade-offs.","difficulty":"advanced","estimatedMinutes":45,"order":5,"sourcePath":"courses/computer-science/data-structures/chapters/18-persistent-and-immutable-structures/lessons/05-version-lifetimes-and-trade-offs.md"}
      ]
    },
    {
      "slug": "chapter-19",
      "title": "Chapter 19 — External-Memory and Storage-Engine Structures",
      "summary": "Five lessons covering page-oriented storage, B-trees and B+ trees, LSM trees, compaction, Bloom filters and workload-based index selection.",
      "order": 19,
      "difficulty": "advanced",
      "estimatedMinutes": 250,
      "tutorials": [
        {"slug":"why-storage-pages-change-the-design","title":"Why Storage Pages Change the Design","summary":"Explain page I/O, storage hierarchy, caching and high fan-out in external-memory indexes.","difficulty":"advanced","estimatedMinutes":45,"order":1,"sourcePath":"courses/computer-science/data-structures/chapters/19-external-memory-and-storage-engine-structures/lessons/01-why-storage-pages-change-the-design.md"},
        {"slug":"b-trees-and-b-plus-trees","title":"B-Trees and B+ Trees","summary":"Trace page routing, B+ tree splits, separator keys and linked-leaf range scans.","difficulty":"advanced","estimatedMinutes":50,"order":2,"sourcePath":"courses/computer-science/data-structures/chapters/19-external-memory-and-storage-engine-structures/lessons/02-b-trees-and-b-plus-trees.md"},
        {"slug":"log-structured-merge-trees","title":"Log-Structured Merge Trees","summary":"Follow WAL, memtable, SSTable flush, reads and LSM levels in a write-optimised structure.","difficulty":"advanced","estimatedMinutes":50,"order":3,"sourcePath":"courses/computer-science/data-structures/chapters/19-external-memory-and-storage-engine-structures/lessons/03-log-structured-merge-trees.md"},
        {"slug":"compaction-filters-and-write-amplification","title":"Compaction, Filters and Write Amplification","summary":"Understand SSTable compaction, tombstones, Bloom-filter false positives and amplification costs.","difficulty":"advanced","estimatedMinutes":55,"order":4,"sourcePath":"courses/computer-science/data-structures/chapters/19-external-memory-and-storage-engine-structures/lessons/04-compaction-filters-and-write-amplification.md"},
        {"slug":"storage-index-case-studies","title":"Storage Index Case Studies","summary":"Compare B+ tree and LSM indexes for transactional, ingestion and analytical workloads.","difficulty":"advanced","estimatedMinutes":50,"order":5,"sourcePath":"courses/computer-science/data-structures/chapters/19-external-memory-and-storage-engine-structures/lessons/05-storage-index-case-studies.md"}
      ]
    },
    {
      "slug": "chapter-20",
      "title": "Chapter 20 — Concurrent Data Structures and Professional Practice",
      "summary": "Five lessons on shared-state safety, concurrent queues, sharded maps, atomics, ABA, linearizability and professional benchmarking.",
      "order": 20,
      "difficulty": "advanced",
      "estimatedMinutes": 270,
      "tutorials": [
        {"slug":"concurrency-and-shared-state-safety","title":"Concurrency and Shared-State Safety","summary":"Identify race conditions, protect critical sections and preserve shared invariants.","difficulty":"advanced","estimatedMinutes":50,"order":1,"sourcePath":"courses/computer-science/data-structures/chapters/20-concurrent-data-structures-and-professional-practice/lessons/01-concurrency-and-shared-state-safety.md"},
        {"slug":"concurrent-queues-and-producer-consumer-workflows","title":"Concurrent Queues and Producer-Consumer Workflows","summary":"Design bounded producer-consumer workflows with backpressure, failure handling and shutdown.","difficulty":"advanced","estimatedMinutes":55,"order":2,"sourcePath":"courses/computer-science/data-structures/chapters/20-concurrent-data-structures-and-professional-practice/lessons/02-concurrent-queues-and-producer-consumer-workflows.md"},
        {"slug":"concurrent-maps-and-sharded-structures","title":"Concurrent Maps and Sharded Structures","summary":"Compare global locks, lock striping and sharding, including resize and hot-key trade-offs.","difficulty":"advanced","estimatedMinutes":50,"order":3,"sourcePath":"courses/computer-science/data-structures/chapters/20-concurrent-data-structures-and-professional-practice/lessons/03-concurrent-maps-and-sharded-structures.md"},
        {"slug":"lock-free-ideas-atomics-and-the-aba-problem","title":"Lock-Free Ideas, Atomics and the ABA Problem","summary":"Explain atomics, CAS, progress guarantees, ABA and safe memory reclamation.","difficulty":"advanced","estimatedMinutes":55,"order":4,"sourcePath":"courses/computer-science/data-structures/chapters/20-concurrent-data-structures-and-professional-practice/lessons/04-lock-free-ideas-atomics-and-the-aba-problem.md"},
        {"slug":"correctness-benchmarking-and-professional-design","title":"Correctness, Benchmarking and Professional Design","summary":"Use linearizability, invariants, stress tests and reproducible benchmarks to justify a concurrent design.","difficulty":"advanced","estimatedMinutes":60,"order":5,"sourcePath":"courses/computer-science/data-structures/chapters/20-concurrent-data-structures-and-professional-practice/lessons/05-correctness-benchmarking-and-professional-design.md"}
      ]
    }
  ]
}

function parseFrontmatter(markdown: string): { meta: Record<string, string>; body: string } {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) return { meta: {}, body: markdown }
  const meta: Record<string, string> = {}
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue
    let value = pair[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    meta[pair[1]] = value
  }
  return { meta, body: markdown.slice(match[0].length) }
}

function sectionItems(markdown: string, headings: string[]): string[] {
  for (const heading of headings) {
    const escaped = heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    const match = markdown.match(new RegExp("^#{2,3}\\s+" + escaped + "\\s*\\n([\\s\\S]*?)(?=^#{1,3}\\s+|$)", "im"))
    if (!match) continue
    return match[1].split("\n")
      .map((line) => line.match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.+)$/)?.[1]?.trim())
      .filter((value): value is string => Boolean(value))
  }
  return []
}

function firstWhyParagraph(markdown: string): string {
  const match = markdown.match(/^#{2,3}\s+Why this matters\s*\n+([\s\S]*?)(?=^#{2,3}\s+|^!\[|$)/im)
  if (!match) return ""
  return match[1].trim().split(/\n\s*\n/)[0].replace(/\s+/g, " ").slice(0, 420)
}

function summaryFromMarkdown(markdown: string, fallback: string): string {
  const match = markdown.match(/^\*\*Summary\.\*\*\s*(.+)$/im)
  return match?.[1]?.trim() || firstWhyParagraph(markdown) || fallback
}

function rewriteLocalSvgImages(markdown: string, sourcePath: string): string {
  const sourceDir = posix.dirname(sourcePath)
  return markdown.replace(/(!\[[^\]]*\]\()((?:\.\.\/|\.\/)?[^)\s]+\.svg)(\))/g,
    (_whole, before: string, relative: string, after: string) => {
      const assetPath = posix.normalize(posix.join(sourceDir, relative))
      if (!assetPath.startsWith("courses/computer-science/data-structures/")) {
        throw new Error("Diagram reference escapes Data Structures content: " + sourcePath + " -> " + relative)
      }
      return before + RAW_BASE + assetPath + after
    })
}

function loadLesson(lesson: any, chapterTitle: string, chapterNumber: number) {
  if (lesson.legacySlug) {
    const legacy = legacyLessons.get(lesson.legacySlug)
    if (!legacy) throw new Error("Missing preserved legacy lesson: " + lesson.legacySlug)
    return {
      title: legacy.title,
      summary: legacy.summary,
      content: legacy.content,
      difficulty: legacy.difficulty || "beginner",
      estimatedMinutes: legacy.estimatedMinutes || 15,
      tags: legacy.tags || "data-structures",
      learningObjectives: [],
      prerequisites: [],
      whereItFits: "Chapter 1 — A Tour of Data Structures; preserved from the original live introduction.",
      keyTakeaways: [],
      selfAssessment: [],
    }
  }

  const sourcePath = lesson.sourcePath as string
  const absolutePath = resolve(REPO_ROOT, sourcePath)
  const raw = readFileSync(absolutePath, "utf8")
  const parsed = parseFrontmatter(raw)
  const body = rewriteLocalSvgImages(parsed.body.trim(), sourcePath)
  const summary = summaryFromMarkdown(body, lesson.summary)
  const difficulty = parsed.meta.difficulty || lesson.difficulty || "beginner"
  const estimatedMinutes = Number.parseInt(parsed.meta.estimated_minutes || parsed.meta.estimatedMinutes || String(lesson.estimatedMinutes || 20), 10)
  const tags = parsed.meta.tags || "data-structures"
  return {
    title: parsed.meta.title || lesson.title,
    summary,
    content: body,
    difficulty,
    estimatedMinutes: Number.isFinite(estimatedMinutes) && estimatedMinutes > 0 ? estimatedMinutes : 20,
    tags,
    learningObjectives: sectionItems(body, ["Learning objectives", "Learning Objectives"]),
    prerequisites: sectionItems(body, ["Prerequisites"]),
    whereItFits: "Chapter " + chapterNumber + " — " + chapterTitle + ".",
    keyTakeaways: sectionItems(body, ["Key takeaways", "Key Takeaways"]),
    selfAssessment: sectionItems(body, ["Knowledge assessment", "Knowledge check", "Knowledge Check"]),
  }
}

const baseSubject = subjectsPart1.find((item) => item.slug === subject.slug)
if (!baseSubject) throw new Error("The original Data Structures catalog subject was not found in prisma/seed-subjects-1.ts")
const legacyLessons = new Map(
  baseSubject.modules.flatMap((module) => module.tutorials).map((tutorial) => [tutorial.slug, tutorial] as const)
)

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required to seed Data Structures")
  const domain = await db.domain.findUnique({ where: { slug: "computer-science" } })
  if (!domain) throw new Error("Computer Science domain is missing; run the base catalog seed first")

  const subjectRecord = await db.subject.upsert({
    where: { slug: subject.slug },
    create: {
      slug: subject.slug, name: subject.name, tagline: subject.tagline,
      description: subject.description, icon: subject.icon, color: subject.color,
      category: subject.category, order: subject.order, status: subject.status,
      published: true, domainId: domain.id,
    },
    update: {
      name: subject.name, tagline: subject.tagline, description: subject.description,
      icon: subject.icon, color: subject.color, category: subject.category,
      order: subject.order, status: subject.status, published: true, domainId: domain.id,
    },
  })

  let preservedExisting = 0
  let insertedOrUpdated = 0

  for (const module of subject.modules) {
    const moduleRecord = await db.module.upsert({
      where: { subjectId_slug: { subjectId: subjectRecord.id, slug: module.slug } },
      create: {
        subjectId: subjectRecord.id, slug: module.slug, title: module.title,
        summary: module.summary, order: module.order,
        difficulty: module.difficulty, estimatedMinutes: module.estimatedMinutes,
      },
      update: {
        title: module.title, summary: module.summary, order: module.order,
        difficulty: module.difficulty, estimatedMinutes: module.estimatedMinutes,
      },
    })

    for (const lesson of module.tutorials) {
      const existing = await db.tutorial.findUnique({
        where: { subjectId_slug: { subjectId: subjectRecord.id, slug: lesson.slug } },
        select: { id: true, content: true },
      })

      // Preserve the four original live tutorials byte-for-byte. Only their
      // module/order placement changes; quiz and learner-progress rows remain linked.
      const legacySlug = "legacySlug" in lesson ? lesson.legacySlug : undefined
      if (legacySlug && existing) {
        await db.tutorial.update({
          where: { id: existing.id },
          data: { moduleId: moduleRecord.id, order: lesson.order, published: true },
        })
        preservedExisting++
        continue
      }

      const content = loadLesson(lesson, module.title.replace(/^Chapter \d+ — /, ""), module.order)
      await db.tutorial.upsert({
        where: { subjectId_slug: { subjectId: subjectRecord.id, slug: lesson.slug } },
        create: {
          subjectId: subjectRecord.id, moduleId: moduleRecord.id, slug: lesson.slug,
          title: content.title, summary: content.summary, content: content.content,
          difficulty: content.difficulty, estimatedMinutes: content.estimatedMinutes,
          tags: content.tags, order: lesson.order, published: true,
          learningObjectives: JSON.stringify(content.learningObjectives),
          prerequisites: JSON.stringify(content.prerequisites),
          whereItFits: content.whereItFits,
          keyTakeaways: JSON.stringify(content.keyTakeaways),
          selfAssessment: JSON.stringify(content.selfAssessment),
        },
        update: {
          moduleId: moduleRecord.id, title: content.title, summary: content.summary,
          content: content.content, difficulty: content.difficulty,
          estimatedMinutes: content.estimatedMinutes, tags: content.tags,
          order: lesson.order, published: true,
          learningObjectives: JSON.stringify(content.learningObjectives),
          prerequisites: JSON.stringify(content.prerequisites),
          whereItFits: content.whereItFits,
          keyTakeaways: JSON.stringify(content.keyTakeaways),
          selfAssessment: JSON.stringify(content.selfAssessment),
        },
      })
      insertedOrUpdated++
    }
  }

  // The original catalog grouped four intro tutorials in "linear-structures".
  // They have now been moved into Chapter 1. Remove only that module, and only
  // if it is genuinely empty; never delete tutorials or their learner records.
  const oldModule = await db.module.findUnique({
    where: { subjectId_slug: { subjectId: subjectRecord.id, slug: "linear-structures" } },
  })
  if (oldModule) {
    const remaining = await db.tutorial.count({ where: { moduleId: oldModule.id } })
    if (remaining === 0) await db.module.delete({ where: { id: oldModule.id } })
    else console.warn("Legacy linear-structures module retained; it still contains " + remaining + " tutorials.")
  }

  const publishedCount = await db.tutorial.count({
    where: { subjectId: subjectRecord.id, published: true },
  })
  const moduleCount = await db.module.count({ where: { subjectId: subjectRecord.id } })
  const expectedCount = subject.modules.reduce((total, item) => total + item.tutorials.length, 0)
  if (expectedCount !== 89 || moduleCount < 20 || publishedCount < 89) {
    throw new Error("Publication verification failed: expected 89 published lessons across at least 20 chapter modules; got " + publishedCount + " published and " + moduleCount + " modules.")
  }

  console.log("Data Structures seed completed.")
  console.log({ subject: subject.slug, chapters: moduleCount, lessons: publishedCount, preservedExisting, insertedOrUpdated })
}

main()
  .catch((error) => {
    console.error("Data Structures seed failed:", error)
    process.exitCode = 1
  })
  .finally(async () => {
    await db.$disconnect()
  })
