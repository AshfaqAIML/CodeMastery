# Big Data — Chapter Outline

> Course ID `BIG-DATA` · domain `data-engineering` · 12 chapters · 46 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master big data: distributed storage and compute (Hadoop, Spark, Flink), partitioning, and the patterns for processing terabyte- and petabyte-scale datasets. Processing data too large for one machine. The course is designed as a complete beginner-to-competency journey: What Big Data Is → Distributed Thinking → The Distributed Filesystem Era → Processing Frameworks → Working with Spark, Practically → Streaming at Scale → Storage for Big Data → Lakes, Warehouses and Lakehouses → Machine Learning at Scale → Operating at Scale → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain when data is genuinely 'big' and what changes technically and economically at that scale.
- Apply the distributed-thinking fundamentals: partitioning, shuffling and fault tolerance by default.
- Work with the core processing and storage tooling: the MapReduce idea, Spark's model and columnar file formats.
- Reason about streaming, lakehouses and cost honestly, and design a realistic big-data pipeline.

## Complete Chapter Index

### Chapter 1 — What Big Data Is

- **Directory:** `chapters/01-what-big-data-is`
- **Purpose:** Define 'big' honestly — by the limits it breaks, not by marketing — and map the technical changes it forces.
- **Learning objectives:**
  - Explain what big data means and why it became a discipline of its own.
  - Explain the technical thresholds where one machine's tools stop working.
  - Explain volume, velocity, variety and veracity with real examples of each.
  - Set up the small-scale practice environment that scales conceptually.
- **Concepts:** when data is big; the four Vs; what breaks at scale.
- **Lessons:**
  - 1. Introduction to Big Data *(published)*
  - 2. When Data Becomes 'Big' *(planned)*
  - 3. The Four Vs, Honestly *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners estimate sizes for real datasets (a photo library, a national railway's ticket log) and mark where each tool fails.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what big data means and why it became a discipline of its own?

### Chapter 2 — Distributed Thinking

- **Directory:** `chapters/02-distributed-thinking`
- **Purpose:** Install the mental model everything else rests on: split the data, move compute to it, and assume parts fail.
- **Learning objectives:**
  - Explain the disk, memory and failure walls single machines hit.
  - Split data across machines evenly and predict the skew problems.
  - Explain why clusters ship the program to the data instead.
  - Explain replication, re-execution and the default of surviving lost machines.
- **Concepts:** partitioning; data locality; shuffle cost; fault tolerance.
- **Lessons:**
  - 1. One Machine's Limits *(planned)*
  - 2. Partitioning: The First Move *(planned)*
  - 3. Moving Compute, Not Data *(planned)*
  - 4. Assume Failure: Fault Tolerance *(planned)*
- **Practical work:** Learners plan a word-count by hand across three fake machines and mark every network transfer in the plan.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Big Data Is)
- **Expected competencies:** Can you, in your own words and without notes, explain the disk, memory and failure walls single machines hit?

### Chapter 3 — The Distributed Filesystem Era

- **Directory:** `chapters/03-the-distributed-filesystem-era`
- **Purpose:** Understand the foundational architecture the ecosystem grew from, and what replaced it and why.
- **Learning objectives:**
  - Explain splitting and replicating files across unreliable machines.
  - Explain block size, replication factor and the placement rules' intent.
  - Explain what the first distributed filesystem enabled and what it could not do.
  - Explain the object-store shift and where distributed filesystems still live.
- **Concepts:** distributed filesystems; HDFS concepts; block replication; the ecosystem story.
- **Lessons:**
  - 1. Files across a Cluster *(planned)*
  - 2. Blocks, Replicas and Placement *(planned)*
  - 3. Why the Ecosystem Grew *(planned)*
  - 4. What Replaced It and Why *(planned)*
- **Practical work:** Learners draw an HDFS-style cluster on paper with block placement, then delete a node and recompute what survives.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (Distributed Thinking)
- **Expected competencies:** Can you, in your own words and without notes, explain splitting and replicating files across unreliable machines?

### Chapter 4 — Processing Frameworks

- **Directory:** `chapters/04-processing-frameworks`
- **Purpose:** Learn the two processing models that shaped the field: MapReduce as the classic idea, Spark as the modern engine.
- **Learning objectives:**
  - Explain map and reduce with a hand-traced word count.
  - Explain in-memory dataframes and lazy evaluation in plain language.
  - Explain the API generations and what DataFrames give back to the engine.
  - Execute a real job locally and read its plan and stages.
- **Concepts:** MapReduce; Spark's model; RDDs to DataFrames; a first job.
- **Lessons:**
  - 1. MapReduce, The Classic *(planned)*
  - 2. Spark's Model *(planned)*
  - 3. From RDDs to DataFrames *(planned)*
  - 4. Running a First Spark Job *(planned)*
- **Practical work:** Learners hand-trace a MapReduce job, then run the same computation in Spark and compare the two plans.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (The Distributed Filesystem Era)
- **Expected competencies:** Can you, in your own words and without notes, explain map and reduce with a hand-traced word count?

### Chapter 5 — Working with Spark, Practically

- **Directory:** `chapters/05-working-with-spark-practically`
- **Purpose:** Go from running jobs to shaping them: the structured APIs, SQL over big data, and the tuning moves that matter.
- **Learning objectives:**
  - Filter, join and aggregate with the DataFrame API against real files.
  - Run the SQL course's patterns at cluster scale and read the generated plan.
  - Apply partitioning, caching and broadcast joins with measured effects.
  - Diagnose one straggler partition and fix the imbalance.
- **Concepts:** structured APIs; SQL on big data; tuning basics; skew.
- **Lessons:**
  - 1. The Structured APIs *(planned)*
  - 2. SQL over Big Data *(planned)*
  - 3. Tuning Basics *(planned)*
  - 4. Skew and Troubleshooting *(planned)*
- **Practical work:** Learners tune one deliberately slow job and document the reasoning behind each improvement.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Processing Frameworks)
- **Expected competencies:** Can you, in your own words and without notes, filter, join and aggregate with the DataFrame API against real files?

### Chapter 6 — Streaming at Scale

- **Directory:** `chapters/06-streaming-at-scale`
- **Purpose:** Handle data that never stops: event streams, the log abstraction and the processing patterns built on them.
- **Learning objectives:**
  - Explain unbounded data and the design questions it raises.
  - Explain the append-only log abstraction brokers provide.
  - Explain tumbling, sliding and session windows with arrival-order surprises.
  - Explain at-least-once versus exactly-once and what each really costs.
- **Concepts:** event streams; the log abstraction; windowing; delivery guarantees.
- **Lessons:**
  - 1. Why Streaming Changes Things *(planned)*
  - 2. Event Streams and the Log *(planned)*
  - 3. Windowing, Gently *(planned)*
  - 4. Delivery Guarantees, Honestly *(planned)*
- **Practical work:** Learners run a small streaming job over a live feed and watch windowed counts update in real time.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Working with Spark, Practically)
- **Expected competencies:** Can you, in your own words and without notes, explain unbounded data and the design questions it raises?

### Chapter 7 — Storage for Big Data

- **Directory:** `chapters/07-storage-for-big-data`
- **Purpose:** Choose and use the formats and tables that make petabyte-scale querying sane: columnar files and partitioned tables.
- **Learning objectives:**
  - Explain column layout and predicate pushdown with a row-column comparison.
  - Choose compression, partition columns and file sizes with reasons.
  - Lay out a table so time-range queries read only what they need.
  - Explain schema and partition metadata that let engines skip files.
- **Concepts:** columnar formats; Parquet; partitioned tables; table metadata.
- **Lessons:**
  - 1. Columnar Formats and Why They Win *(planned)*
  - 2. Parquet in Practice *(planned)*
  - 3. Partitioned Tables *(planned)*
  - 4. Metadata and Catalogues *(planned)*
- **Practical work:** Learners convert a year of CSV logs into partitioned Parquet and measure the query speed-up themselves.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Streaming at Scale)
- **Expected competencies:** Can you, in your own words and without notes, explain column layout and predicate pushdown with a row-column comparison?

### Chapter 8 — Lakes, Warehouses and Lakehouses

- **Directory:** `chapters/08-lakes-warehouses-and-lakehouses`
- **Purpose:** Map the current landscape honestly: data lakes, cloud warehouses and the lakehouse pattern that bridges them.
- **Learning objectives:**
  - Explain the two philosophies and their classic failure modes.
  - Explain open table formats that bring warehouse behaviour to lake storage.
  - Compare the engine families and match workloads to them.
  - Apply a decision framework that starts with access patterns, not fashion.
- **Concepts:** data lakes; cloud warehouses; the lakehouse pattern; query engines.
- **Lessons:**
  - 1. Lakes versus Warehouses *(planned)*
  - 2. The Lakehouse Pattern *(planned)*
  - 3. Query Engines Compared *(planned)*
  - 4. Choosing Honestly *(planned)*
- **Practical work:** Learners place four real scenarios on the lake-warehouse-lakehouse map and defend each placement.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Storage for Big Data)
- **Expected competencies:** Can you, in your own words and without notes, explain the two philosophies and their classic failure modes?

### Chapter 9 — Machine Learning at Scale

- **Directory:** `chapters/09-machine-learning-at-scale`
- **Purpose:** See where the data pipeline hands off to ML: scalable feature pipelines, distributed training concepts and serving.
- **Learning objectives:**
  - Explain building repeatable feature pipelines over big data.
  - Explain data-parallel training without the deep maths.
  - Explain how models reach predictions from pipelines to endpoints.
  - Explain where big-data work ends and the MLOps course's responsibilities begin.
- **Concepts:** feature pipelines; distributed training concepts; serving; monitoring.
- **Lessons:**
  - 1. Features at Scale *(planned)*
  - 2. Distributed Training, Conceptually *(planned)*
  - 3. Serving from Big Data *(planned)*
  - 4. The Handoff to MLOps *(planned)*
- **Practical work:** Learners design the feature pipeline for a churn model at ten-million-row scale on paper, with file counts.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Lakes, Warehouses and Lakehouses)
- **Expected competencies:** Can you, in your own words and without notes, explain building repeatable feature pipelines over big data?

### Chapter 10 — Operating at Scale

- **Directory:** `chapters/10-operating-at-scale`
- **Purpose:** Face the operational truth: clusters and queues, capacity and cost, security basics and debugging distributed jobs.
- **Learning objectives:**
  - Explain how shared clusters allocate work and why queues exist.
  - Compute costs honestly and explain the savings levers that matter.
  - Explain access control and encryption basics for large multi-team data.
  - Read a failed job's stages and find the real culprit in the plan.
- **Concepts:** cluster management; cost of scale; security basics; debugging distributed jobs.
- **Lessons:**
  - 1. Clusters, Queues and Schedulers *(planned)*
  - 2. Capacity and Cost *(planned)*
  - 3. Security at Scale *(planned)*
  - 4. Debugging Distributed Jobs *(planned)*
- **Practical work:** Learners cost a realistic pipeline for a year and defend one optimisation to the budget.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Machine Learning at Scale)
- **Expected competencies:** Can you, in your own words and without notes, explain how shared clusters allocate work and why queues exist?

### Chapter 11 — Capstone Project

- **Directory:** `chapters/11-capstone-project`
- **Purpose:** Design and build one real batch pipeline at practice scale that would survive petabyte scale on paper.
- **Learning objectives:**
  - Choose sources, formats, partitioning and processing for a real workload.
  - Implement the pipeline end to end with Spark over partitioned storage.
  - Measure the practice build and defend the production plan with numbers.
- **Concepts:** pipeline design; scaling on paper; measurement.
- **Lessons:**
  - 1. Design the Pipeline *(planned)*
  - 2. Build It *(planned)*
  - 3. Measure and Defend the Scaling Plan *(planned)*
- **Practical work:** Learners build, run and measure a pipeline, then defend its scaling plan in review.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Operating at Scale)
- **Expected competencies:** Can you, in your own words and without notes, choose sources, formats, partitioning and processing for a real workload?

### Chapter 12 — Final Assessment and Next Steps

- **Directory:** `chapters/12-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and route the learner to streaming depth, platform engineering or the MLOps course.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Choose streaming, platform engineering or MLOps with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Big Data Takes You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and grade it against written answer guidance.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Big Data Is
  ↓ 2. Distributed Thinking
  ↓ 3. The Distributed Filesystem Era
  ↓ 4. Processing Frameworks
  ↓ 5. Working with Spark, Practically
  ↓ 6. Streaming at Scale
  ↓ 7. Storage for Big Data
  ↓ 8. Lakes, Warehouses and Lakehouses
  ↓ 9. Machine Learning at Scale
  ↓ 10. Operating at Scale
  ↓ 11. Capstone Project
  ↓ 12. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners estimate sizes for real datasets (a photo library, a national railway's ticket log) and mark where each tool fails.
- Chapter 2: Learners plan a word-count by hand across three fake machines and mark every network transfer in the plan.
- Chapter 3: Learners draw an HDFS-style cluster on paper with block placement, then delete a node and recompute what survives.
- Chapter 4: Learners hand-trace a MapReduce job, then run the same computation in Spark and compare the two plans.
- Chapter 5: Learners tune one deliberately slow job and document the reasoning behind each improvement.
- Chapter 6: Learners run a small streaming job over a live feed and watch windowed counts update in real time.
- Chapter 7: Learners convert a year of CSV logs into partitioned Parquet and measure the query speed-up themselves.
- Chapter 8: Learners place four real scenarios on the lake-warehouse-lakehouse map and defend each placement.
- Chapter 9: Learners design the feature pipeline for a churn model at ten-million-row scale on paper, with file counts.
- Chapter 10: Learners cost a realistic pipeline for a year and defend one optimisation to the budget.
- Chapter 11: Learners build, run and measure a pipeline, then defend its scaling plan in review.
- Chapter 12: Learners complete the consolidated assessment and grade it against written answer guidance.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Big Data terminology (for example: when data is big, the four Vs, what breaks at scale, partitioning, data locality, shuffle cost, fault tolerance, distributed filesystems) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- Designing Data-Intensive Applications, by Martin Kleppmann — the distributed-data foundations.
- Apache Spark official documentation (spark.apache.org/docs).
- Hadoop: The Definitive Guide, by Tom White — for the distributed-filesystem era's concepts.
- The Distributed Systems course in this repository for the coordination and consistency foundations.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches large-scale data processing concepts with small runnable examples. Day-to-day pipeline operations belong to the Data Engineering course; distributed-systems theory belongs to the Distributed Systems course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **12** (programme limit is 25 — within limit).
