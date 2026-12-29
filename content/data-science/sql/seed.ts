
import { PrismaClient } from "@prisma/client"
import { PrismaNeon } from "@prisma/adapter-neon"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"
import { readFileSync } from "node:fs"
import { resolve, posix } from "node:path"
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
const RAW_BASE = "https://raw.githubusercontent.com/AshfaqAIML/CodeMastery/main/"
const LEGACY_MODULE_SLUG = "fundamentals"

// Keep this object literal: build-content-manifest.ts reads it without a DB connection.
const subject = {
  "slug": "sql",
  "name": "SQL",
  "tagline": "The language of relational data.",
  "description": "A complete beginner-to-competent SQL course covering database foundations, querying, joins, aggregation, subqueries, safe data changes, schema design, indexes, analytical SQL, application integration, a real-data capstone, and a final assessment. Includes 12 chapters and 47 lessons.",
  "icon": "Database",
  "color": "oklch(0.75 0.16 85)",
  "category": "Data",
  "order": 6,
  "status": "COMPLETE",
  "modules": [
    {
      "slug": "chapter-01",
      "title": "Chapter 1 — What SQL Is",
      "summary": "Meet the language of relational data through its three published pillars — querying, joining and aggregating — before the course rebuilds each properly.",
      "order": 1,
      "difficulty": "beginner",
      "estimatedMinutes": 100,
      "tutorials": [
        {
          "slug": "what-is-a-database",
          "title": "What Is a Database?",
          "summary": "What Is a Database? — part of Chapter 1: What SQL Is.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/01-what-sql-is/lessons/01-what-is-a-database.md"
        },
        {
          "slug": "select-and-where",
          "title": "SELECT and WHERE",
          "summary": "SELECT and WHERE — part of Chapter 1: What SQL Is.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "legacySlug": "select-and-where"
        },
        {
          "slug": "joins",
          "title": "JOINs",
          "summary": "JOINs — part of Chapter 1: What SQL Is.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "legacySlug": "joins"
        },
        {
          "slug": "aggregations",
          "title": "GROUP BY and Aggregations",
          "summary": "GROUP BY and Aggregations — part of Chapter 1: What SQL Is.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "legacySlug": "aggregations"
        },
        {
          "slug": "how-this-course-runs",
          "title": "How This Course Runs",
          "summary": "How This Course Runs — part of Chapter 1: What SQL Is.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 5,
          "sourcePath": "courses/data-science/sql/chapters/01-what-sql-is/lessons/05-how-this-course-runs.md"
        }
      ]
    },
    {
      "slug": "chapter-02",
      "title": "Chapter 2 — Your First Queries, Properly",
      "summary": "Rebuild the SELECT preview into fluent skill: projection, filtering, ordering and the NULL surprises every beginner meets.",
      "order": 2,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "select-properly",
          "title": "SELECT, Properly",
          "summary": "SELECT, Properly — part of Chapter 2: Your First Queries, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/02-your-first-queries-properly/lessons/01-select-properly.md"
        },
        {
          "slug": "where-and-its-operators",
          "title": "WHERE and Its Operators",
          "summary": "WHERE and Its Operators — part of Chapter 2: Your First Queries, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/02-your-first-queries-properly/lessons/02-where-and-its-operators.md"
        },
        {
          "slug": "order-by-and-limit",
          "title": "ORDER BY and LIMIT",
          "summary": "ORDER BY and LIMIT — part of Chapter 2: Your First Queries, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/02-your-first-queries-properly/lessons/03-order-by-and-limit.md"
        },
        {
          "slug": "null-the-missing-value",
          "title": "NULL: The Missing Value",
          "summary": "NULL: The Missing Value — part of Chapter 2: Your First Queries, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/02-your-first-queries-properly/lessons/04-null-the-missing-value.md"
        }
      ]
    },
    {
      "slug": "chapter-03",
      "title": "Chapter 3 — Joining Tables, Properly",
      "summary": "Take the published JOIN preview to confident practice: inner and outer joins, multi-table chains and self-joins.",
      "order": 3,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "inner-join-properly",
          "title": "INNER JOIN, Properly",
          "summary": "INNER JOIN, Properly — part of Chapter 3: Joining Tables, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/03-joining-tables-properly/lessons/01-inner-join-properly.md"
        },
        {
          "slug": "left-and-right-joins",
          "title": "LEFT and RIGHT Joins",
          "summary": "LEFT and RIGHT Joins — part of Chapter 3: Joining Tables, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/03-joining-tables-properly/lessons/02-left-and-right-joins.md"
        },
        {
          "slug": "joins-across-three-or-more-tables",
          "title": "Joins across Three or More Tables",
          "summary": "Joins across Three or More Tables — part of Chapter 3: Joining Tables, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/03-joining-tables-properly/lessons/03-joins-across-three-or-more-tables.md"
        },
        {
          "slug": "self-joins-and-hierarchies",
          "title": "Self Joins and Hierarchies",
          "summary": "Self Joins and Hierarchies — part of Chapter 3: Joining Tables, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/03-joining-tables-properly/lessons/04-self-joins-and-hierarchies.md"
        }
      ]
    },
    {
      "slug": "chapter-04",
      "title": "Chapter 4 — Aggregation, Properly",
      "summary": "Turn the published GROUP BY preview into analytical power: the core aggregates, grouping discipline and filtering groups.",
      "order": 4,
      "difficulty": "beginner",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "the-five-core-aggregates",
          "title": "The Five Core Aggregates",
          "summary": "The Five Core Aggregates — part of Chapter 4: Aggregation, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/04-aggregation-properly/lessons/01-the-five-core-aggregates.md"
        },
        {
          "slug": "group-by-deep-dive",
          "title": "GROUP BY Deep Dive",
          "summary": "GROUP BY Deep Dive — part of Chapter 4: Aggregation, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/04-aggregation-properly/lessons/02-group-by-deep-dive.md"
        },
        {
          "slug": "having-filtering-groups",
          "title": "HAVING: Filtering Groups",
          "summary": "HAVING: Filtering Groups — part of Chapter 4: Aggregation, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/04-aggregation-properly/lessons/03-having-filtering-groups.md"
        },
        {
          "slug": "aggregation-pitfalls",
          "title": "Aggregation Pitfalls",
          "summary": "Aggregation Pitfalls — part of Chapter 4: Aggregation, Properly.",
          "difficulty": "beginner",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/04-aggregation-properly/lessons/04-aggregation-pitfalls.md"
        }
      ]
    },
    {
      "slug": "chapter-05",
      "title": "Chapter 5 — Subqueries and CTEs",
      "summary": "Break complex questions into steps a human can read: subqueries, correlated queries and the WITH clauses professionals live in.",
      "order": 5,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "subquery-fundamentals",
          "title": "Subquery Fundamentals",
          "summary": "Subquery Fundamentals — part of Chapter 5: Subqueries and CTEs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/05-subqueries-and-ctes/lessons/01-subquery-fundamentals.md"
        },
        {
          "slug": "correlated-subqueries",
          "title": "Correlated Subqueries",
          "summary": "Correlated Subqueries — part of Chapter 5: Subqueries and CTEs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/05-subqueries-and-ctes/lessons/02-correlated-subqueries.md"
        },
        {
          "slug": "ctes-for-readable-queries",
          "title": "CTEs for Readable Queries",
          "summary": "CTEs for Readable Queries — part of Chapter 5: Subqueries and CTEs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/05-subqueries-and-ctes/lessons/03-ctes-for-readable-queries.md"
        },
        {
          "slug": "subqueries-versus-joins",
          "title": "Subqueries versus Joins",
          "summary": "Subqueries versus Joins — part of Chapter 5: Subqueries and CTEs.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/05-subqueries-and-ctes/lessons/04-subqueries-versus-joins.md"
        }
      ]
    },
    {
      "slug": "chapter-06",
      "title": "Chapter 6 — Modifying Data Safely",
      "summary": "Move from reading to writing: inserts, updates and deletes wrapped in the habits that prevent disasters.",
      "order": 6,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "insert-single-and-bulk",
          "title": "INSERT, Single and Bulk",
          "summary": "INSERT, Single and Bulk — part of Chapter 6: Modifying Data Safely.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/06-modifying-data-safely/lessons/01-insert-single-and-bulk.md"
        },
        {
          "slug": "update-and-delete-safely",
          "title": "UPDATE and DELETE, Safely",
          "summary": "UPDATE and DELETE, Safely — part of Chapter 6: Modifying Data Safely.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/06-modifying-data-safely/lessons/02-update-and-delete-safely.md"
        },
        {
          "slug": "transactions-in-practice",
          "title": "Transactions in Practice",
          "summary": "Transactions in Practice — part of Chapter 6: Modifying Data Safely.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/06-modifying-data-safely/lessons/03-transactions-in-practice.md"
        },
        {
          "slug": "safe-change-habits",
          "title": "Safe-Change Habits",
          "summary": "Safe-Change Habits — part of Chapter 6: Modifying Data Safely.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/06-modifying-data-safely/lessons/04-safe-change-habits.md"
        }
      ]
    },
    {
      "slug": "chapter-07",
      "title": "Chapter 7 — Designing Tables in Practice",
      "summary": "Create tables that keep data clean at the source: types, keys, constraints and the practical normalisation SQL authors need.",
      "order": 7,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "choosing-data-types",
          "title": "Choosing Data Types",
          "summary": "Choosing Data Types — part of Chapter 7: Designing Tables in Practice.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/07-designing-tables-in-practice/lessons/01-choosing-data-types.md"
        },
        {
          "slug": "keys-that-mean-something",
          "title": "Keys That Mean Something",
          "summary": "Keys That Mean Something — part of Chapter 7: Designing Tables in Practice.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/07-designing-tables-in-practice/lessons/02-keys-that-mean-something.md"
        },
        {
          "slug": "constraints-and-defaults",
          "title": "Constraints and Defaults",
          "summary": "Constraints and Defaults — part of Chapter 7: Designing Tables in Practice.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/07-designing-tables-in-practice/lessons/03-constraints-and-defaults.md"
        },
        {
          "slug": "practical-normalisation-for-sql-authors",
          "title": "Practical Normalisation for SQL Authors",
          "summary": "Practical Normalisation for SQL Authors — part of Chapter 7: Designing Tables in Practice.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/07-designing-tables-in-practice/lessons/04-practical-normalisation-for-sql-authors.md"
        }
      ]
    },
    {
      "slug": "chapter-08",
      "title": "Chapter 8 — Views, Indexes and Query Plans",
      "summary": "See what the engine sees: views that simplify, indexes that speed, and the query plan that tells the truth.",
      "order": 8,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "views-named-saved-queries",
          "title": "Views: Named, Saved Queries",
          "summary": "Views: Named, Saved Queries — part of Chapter 8: Views, Indexes and Query Plans.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/08-views-indexes-and-query-plans/lessons/01-views-named-saved-queries.md"
        },
        {
          "slug": "what-an-index-does-to-your-query",
          "title": "What an Index Does to Your Query",
          "summary": "What an Index Does to Your Query — part of Chapter 8: Views, Indexes and Query Plans.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/08-views-indexes-and-query-plans/lessons/02-what-an-index-does-to-your-query.md"
        },
        {
          "slug": "reading-a-query-plan",
          "title": "Reading a Query Plan",
          "summary": "Reading a Query Plan — part of Chapter 8: Views, Indexes and Query Plans.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/08-views-indexes-and-query-plans/lessons/03-reading-a-query-plan.md"
        },
        {
          "slug": "when-indexes-hurt",
          "title": "When Indexes Hurt",
          "summary": "When Indexes Hurt — part of Chapter 8: Views, Indexes and Query Plans.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/08-views-indexes-and-query-plans/lessons/04-when-indexes-hurt.md"
        }
      ]
    },
    {
      "slug": "chapter-09",
      "title": "Chapter 9 — Analytical SQL",
      "summary": "Unlock the reporting power: window functions, date logic, cohort and funnel patterns on real data.",
      "order": 9,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "window-functions-properly",
          "title": "Window Functions, Properly",
          "summary": "Window Functions, Properly — part of Chapter 9: Analytical SQL.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/09-analytical-sql/lessons/01-window-functions-properly.md"
        },
        {
          "slug": "dates-and-times-without-fear",
          "title": "Dates and Times without Fear",
          "summary": "Dates and Times without Fear — part of Chapter 9: Analytical SQL.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/09-analytical-sql/lessons/02-dates-and-times-without-fear.md"
        },
        {
          "slug": "cohort-analysis",
          "title": "Cohort Analysis",
          "summary": "Cohort Analysis — part of Chapter 9: Analytical SQL.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/09-analytical-sql/lessons/03-cohort-analysis.md"
        },
        {
          "slug": "funnel-queries",
          "title": "Funnel Queries",
          "summary": "Funnel Queries — part of Chapter 9: Analytical SQL.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/09-analytical-sql/lessons/04-funnel-queries.md"
        }
      ]
    },
    {
      "slug": "chapter-10",
      "title": "Chapter 10 — SQL inside Applications",
      "summary": "Use SQL where it really lives: inside programs — safely, with parameters, and knowing when an ORM helps or hides.",
      "order": 10,
      "difficulty": "intermediate",
      "estimatedMinutes": 80,
      "tutorials": [
        {
          "slug": "connecting-and-querying-from-code",
          "title": "Connecting and Querying from Code",
          "summary": "Connecting and Querying from Code — part of Chapter 10: SQL inside Applications.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/10-sql-inside-applications/lessons/01-connecting-and-querying-from-code.md"
        },
        {
          "slug": "parameterised-queries-and-injection",
          "title": "Parameterised Queries and Injection",
          "summary": "Parameterised Queries and Injection — part of Chapter 10: SQL inside Applications.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/10-sql-inside-applications/lessons/02-parameterised-queries-and-injection.md"
        },
        {
          "slug": "orms-and-when-to-drop-to-sql",
          "title": "ORMs and When to Drop to SQL",
          "summary": "ORMs and When to Drop to SQL — part of Chapter 10: SQL inside Applications.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/10-sql-inside-applications/lessons/03-orms-and-when-to-drop-to-sql.md"
        },
        {
          "slug": "pagination-and-search-done-right",
          "title": "Pagination and Search, Done Right",
          "summary": "Pagination and Search, Done Right — part of Chapter 10: SQL inside Applications.",
          "difficulty": "intermediate",
          "estimatedMinutes": 20,
          "order": 4,
          "sourcePath": "courses/data-science/sql/chapters/10-sql-inside-applications/lessons/04-pagination-and-search-done-right.md"
        }
      ]
    },
    {
      "slug": "chapter-11",
      "title": "Chapter 11 — Capstone Project",
      "summary": "Answer real questions with real data end to end: load, clean, query, analyse and present.",
      "order": 11,
      "difficulty": "advanced",
      "estimatedMinutes": 60,
      "tutorials": [
        {
          "slug": "choose-a-real-dataset",
          "title": "Choose a Real Dataset",
          "summary": "Choose a Real Dataset — part of Chapter 11: Capstone Project.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/11-capstone-project/lessons/01-choose-a-real-dataset.md"
        },
        {
          "slug": "answer-the-real-questions",
          "title": "Answer the Real Questions",
          "summary": "Answer the Real Questions — part of Chapter 11: Capstone Project.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/11-capstone-project/lessons/02-answer-the-real-questions.md"
        },
        {
          "slug": "present-the-analysis",
          "title": "Present the Analysis",
          "summary": "Present the Analysis — part of Chapter 11: Capstone Project.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/11-capstone-project/lessons/03-present-the-analysis.md"
        }
      ]
    },
    {
      "slug": "chapter-12",
      "title": "Chapter 12 — Final Assessment and Next Steps",
      "summary": "Verify every outcome and hand the learner to the DBMS or Data Science course for the next layer.",
      "order": 12,
      "difficulty": "advanced",
      "estimatedMinutes": 60,
      "tutorials": [
        {
          "slug": "consolidated-self-assessment",
          "title": "Consolidated Self-Assessment",
          "summary": "Consolidated Self-Assessment — part of Chapter 12: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 1,
          "sourcePath": "courses/data-science/sql/chapters/12-final-assessment-and-next-steps/lessons/01-consolidated-self-assessment.md"
        },
        {
          "slug": "mock-final-assessment",
          "title": "Mock Final Assessment",
          "summary": "Mock Final Assessment — part of Chapter 12: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 2,
          "sourcePath": "courses/data-science/sql/chapters/12-final-assessment-and-next-steps/lessons/02-mock-final-assessment.md"
        },
        {
          "slug": "where-sql-takes-you-next",
          "title": "Where SQL Takes You Next",
          "summary": "Where SQL Takes You Next — part of Chapter 12: Final Assessment and Next Steps.",
          "difficulty": "advanced",
          "estimatedMinutes": 20,
          "order": 3,
          "sourcePath": "courses/data-science/sql/chapters/12-final-assessment-and-next-steps/lessons/03-where-sql-takes-you-next.md"
        }
      ]
    }
  ]
}

function parseFrontmatter(markdown: string): { meta: Record<string,string>; body: string } {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) throw new Error("SQL lesson is missing YAML frontmatter")
  const meta: Record<string,string> = {}
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue
    let value = pair[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1,-1)
    meta[pair[1]] = value
  }
  return {meta,body:markdown.slice(match[0].length)}
}

function sectionItems(markdown: string, headings: string[]): string[] {
  for (const heading of headings) {
    const escaped=heading.replace(/[.*+?^$()|[\]\\]/g,"\\$&")
    const match=markdown.match(new RegExp("^#{2,3}\\s+"+escaped+"\\s*\\n([\\s\\S]*?)(?=^#{1,3}\\s+|$)","im"))
    if(!match)continue
    return match[1].split("\n").map(line=>line.match(/^\s*(?:[-*+]\s+|\d+[.)]\s+)(.+)$/)?.[1]?.trim()).filter((x):x is string=>Boolean(x))
  }
  return []
}

function lessonSummary(markdown:string,fallback:string):string {
  const match=markdown.match(/^#{2,3}\s+Why This Lesson Matters\s*\n+([\s\S]*?)(?=^#{2,3}\s+|^!\[|$)/im)
  if(!match)return fallback
  return match[1].trim().split(/\n\s*\n/)[0].replace(/\s+/g," ").slice(0,420)||fallback
}

function rewriteLocalSvgImages(markdown:string,sourcePath:string):string {
  const sourceDir=posix.dirname(sourcePath)
  return markdown.replace(/(!\[[^\]]*\]\()((?:\.\.\/|\.\/)+[^)\s]+\.svg)(\))/g,
    (_whole,before:string,relative:string,after:string)=>{
      const assetPath=posix.normalize(posix.join(sourceDir,relative))
      if(!assetPath.startsWith("courses/data-science/sql/"))throw new Error("Diagram reference escapes SQL course: "+sourcePath+" -> "+relative)
      return before+RAW_BASE+assetPath+after
    })
}

const baseSubject=subjectsPart1.find(item=>item.slug===subject.slug)
if(!baseSubject)throw new Error("The original SQL catalog subject was not found in prisma/seed-subjects-1.ts")
const legacyLessons=new Map(baseSubject.modules.flatMap(module=>module.tutorials).map(tutorial=>[tutorial.slug,tutorial] as const))

function loadLesson(lesson:any,chapterTitle:string,chapterNumber:number) {
  if(lesson.legacySlug){
    const legacy=legacyLessons.get(lesson.legacySlug)
    if(!legacy)throw new Error("Missing preserved SQL introduction: "+lesson.legacySlug)
    return {
      title:legacy.title,summary:legacy.summary,content:legacy.content,
      difficulty:legacy.difficulty||"beginner",estimatedMinutes:legacy.estimatedMinutes||15,
      tags:legacy.tags||"sql",learningObjectives:[],prerequisites:[],
      whereItFits:"Chapter 1 — What SQL Is; preserved from the original live SQL introduction.",
      keyTakeaways:[],selfAssessment:[]
    }
  }
  const sourcePath=lesson.sourcePath as string
  if(!sourcePath.startsWith("courses/data-science/sql/"))throw new Error("SQL source escapes canonical directory: "+sourcePath)
  const raw=readFileSync(resolve(REPO_ROOT,sourcePath),"utf8")
  const parsed=parseFrontmatter(raw)
  const body=rewriteLocalSvgImages(parsed.body.trim(),sourcePath)
  const minutes=Number.parseInt(parsed.meta.estimated_minutes||String(lesson.estimatedMinutes||20),10)
  return {
    title:parsed.meta.title||lesson.title,
    summary:lessonSummary(body,lesson.summary),
    content:body,
    difficulty:parsed.meta.difficulty||lesson.difficulty||"beginner",
    estimatedMinutes:Number.isFinite(minutes)&&minutes>0?minutes:20,
    tags:parsed.meta.tags||"sql",
    learningObjectives:sectionItems(body,["Learning Objectives"]),
    prerequisites:sectionItems(body,["Prerequisites"]),
    whereItFits:"Chapter "+chapterNumber+" — "+chapterTitle+".",
    keyTakeaways:sectionItems(body,["Key Takeaways"]),
    selfAssessment:sectionItems(body,["Knowledge Check"])
  }
}

async function main(){
  if(!process.env.DATABASE_URL)throw new Error("DATABASE_URL is required to seed SQL")
  const domain=await db.domain.findUnique({where:{slug:"data-science"}})
  if(!domain)throw new Error("Data Science domain is missing; run the base catalog seed first")
  const subjectRecord=await db.subject.upsert({
    where:{slug:subject.slug},
    create:{
      slug:subject.slug,name:subject.name,tagline:subject.tagline,description:subject.description,
      icon:subject.icon,color:subject.color,category:subject.category,order:subject.order,
      status:subject.status,published:true,domainId:domain.id
    },
    update:{
      name:subject.name,tagline:subject.tagline,description:subject.description,
      icon:subject.icon,color:subject.color,category:subject.category,order:subject.order,
      status:subject.status,published:true,domainId:domain.id
    }
  })

  let preservedExisting=0,insertedOrUpdated=0
  for(const module of subject.modules){
    const moduleRecord=await db.module.upsert({
      where:{subjectId_slug:{subjectId:subjectRecord.id,slug:module.slug}},
      create:{
        subjectId:subjectRecord.id,slug:module.slug,title:module.title,summary:module.summary,
        order:module.order,difficulty:module.difficulty,estimatedMinutes:module.estimatedMinutes
      },
      update:{
        title:module.title,summary:module.summary,order:module.order,
        difficulty:module.difficulty,estimatedMinutes:module.estimatedMinutes
      }
    })
    for(const lesson of module.tutorials){
      const existing=await db.tutorial.findUnique({
        where:{subjectId_slug:{subjectId:subjectRecord.id,slug:lesson.slug}},
        select:{id:true}
      })
      // Keep the three original tutorials byte-for-byte. Move only module/order
      // and published state; their quiz/progress relations retain the same IDs.
      if("legacySlug" in lesson && lesson.legacySlug && existing){
        await db.tutorial.update({where:{id:existing.id},data:{moduleId:moduleRecord.id,order:lesson.order,published:true}})
        preservedExisting++
        continue
      }
      const content=loadLesson(lesson,module.title.replace(/^Chapter \d+ — /,""),module.order)
      await db.tutorial.upsert({
        where:{subjectId_slug:{subjectId:subjectRecord.id,slug:lesson.slug}},
        create:{
          subjectId:subjectRecord.id,moduleId:moduleRecord.id,slug:lesson.slug,
          title:content.title,summary:content.summary,content:content.content,
          difficulty:content.difficulty,estimatedMinutes:content.estimatedMinutes,
          tags:content.tags,order:lesson.order,published:true,
          learningObjectives:JSON.stringify(content.learningObjectives),
          prerequisites:JSON.stringify(content.prerequisites),whereItFits:content.whereItFits,
          keyTakeaways:JSON.stringify(content.keyTakeaways),selfAssessment:JSON.stringify(content.selfAssessment)
        },
        update:{
          moduleId:moduleRecord.id,title:content.title,summary:content.summary,content:content.content,
          difficulty:content.difficulty,estimatedMinutes:content.estimatedMinutes,tags:content.tags,
          order:lesson.order,published:true,
          learningObjectives:JSON.stringify(content.learningObjectives),
          prerequisites:JSON.stringify(content.prerequisites),whereItFits:content.whereItFits,
          keyTakeaways:JSON.stringify(content.keyTakeaways),selfAssessment:JSON.stringify(content.selfAssessment)
        }
      })
      insertedOrUpdated++
    }
  }

  // The base SQL catalog stores the three introductions under "fundamentals".
  // Remove that module only after it is empty; never delete tutorials or learner data.
  const oldModule=await db.module.findUnique({where:{subjectId_slug:{subjectId:subjectRecord.id,slug:LEGACY_MODULE_SLUG}}})
  if(oldModule){
    const remaining=await db.tutorial.count({where:{moduleId:oldModule.id}})
    if(remaining===0)await db.module.delete({where:{id:oldModule.id}})
    else console.warn("Legacy fundamentals module retained; it still contains "+remaining+" tutorials.")
  }

  const moduleChecks=await Promise.all(subject.modules.map(async(module:any)=>{
    const record=await db.module.findUnique({
      where:{subjectId_slug:{subjectId:subjectRecord.id,slug:module.slug}},
      select:{id:true}
    })
    const actual=record?await db.tutorial.count({
      where:{subjectId:subjectRecord.id,moduleId:record.id,published:true}
    }):0
    return {slug:module.slug,expected:module.tutorials.length,actual}
  }))
  const mismatchedModules=moduleChecks.filter(item=>item.actual!==item.expected)
  const publishedCount=await db.tutorial.count({where:{subjectId:subjectRecord.id,published:true}})
  const moduleCount=await db.module.count({where:{subjectId:subjectRecord.id}})
  const expectedCount=subject.modules.reduce((total,item)=>total+item.tutorials.length,0)
  if(expectedCount!==47||moduleCount!==12||publishedCount!==47||mismatchedModules.length){
    throw new Error("SQL publication verification failed: expected exactly 12 modules and 47 published lessons; got "+publishedCount+" lessons and "+moduleCount+" modules. Module mismatches: "+JSON.stringify(mismatchedModules))
  }
  console.log("SQL seed completed.")
  console.log({subject:subject.slug,chapters:moduleCount,lessons:publishedCount,preservedExisting,insertedOrUpdated,moduleChecks})
}
main().catch(error=>{console.error("SQL seed failed:",error);process.exitCode=1}).finally(async()=>{await db.$disconnect()})
