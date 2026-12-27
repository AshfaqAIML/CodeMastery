# Backend Development — Chapter Outline

> Course ID `BACKEND-DEVELOPMENT` · domain `backend-systems` · 13 chapters · 50 lessons (1 published).
> This outline is the definitive syllabus and chapter-generation specification for the course.

## Course Overview

Master server-side development: HTTP, REST and GraphQL APIs, databases, authentication, and the architecture of services that power web and mobile apps. Building the APIs and services behind every app. The course is designed as a complete beginner-to-competency journey: What Backend Development Is → HTTP, Properly → Your First API Server → Designing REST APIs → Storing Data → Authentication and Authorisation → Beyond the Request → Real-Time Communication → Security Essentials → Testing and Observability → Deploying a Backend → Capstone Project → Final Assessment and Next Steps.

## Target Audience

Absolute beginners — no prior knowledge of the subject is assumed. Every term is explained on first use, in plain, everyday language.

## Learning Philosophy

Concepts progress from the easiest to the most advanced. Every lesson opens with why the topic matters, teaches it with an everyday analogy and a worked example, then checks understanding with an exercise and a knowledge check before moving on. Technical accuracy is never sacrificed for simplicity, and no term is used before it has been explained.

## Prerequisites

None — the course starts from zero.

## Learning Outcomes

Learners who complete the course will be able to:
- Explain what a backend is and build a working API server with routes, validation and honest error handling.
- Design and implement clean REST APIs: resources, status codes, versioning and errors that help clients recover.
- Store data safely behind an API: schemas, migrations, transactions and query patterns from code.
- Secure, test and deploy a backend: authentication, authorisation, logging and a production checklist.

## Complete Chapter Index

### Chapter 1 — What Backend Development Is

- **Directory:** `chapters/01-what-backend-development-is`
- **Purpose:** Define the invisible half of the web — clients, servers, requests and the work between them — and set the course's build-something-real rhythm.
- **Learning objectives:**
  - Explain what the backend is and what backend developers deliver.
  - Explain the request-response cycle with everyday analogies.
  - List a backend's real jobs: validate, authorise, store, integrate and respond.
  - Set up the language runtime and the running project that every chapter extends.
- **Concepts:** clients and servers; the request-response cycle; what backends actually do.
- **Lessons:**
  - 1. Introduction to Backend Development *(published)*
  - 2. Clients, Servers and Requests *(planned)*
  - 3. What a Backend Actually Does *(planned)*
  - 4. How This Course Runs *(planned)*
- **Practical work:** Learners make a bare request to a real API with a command-line client and annotate every part of the response.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** none (course start)
- **Expected competencies:** Can you, in your own words and without notes, explain what the backend is and what backend developers deliver?

### Chapter 2 — HTTP, Properly

- **Directory:** `chapters/02-http-properly`
- **Purpose:** Learn the protocol every backend speaks: methods, status codes, headers and content types — the contract clients live by.
- **Learning objectives:**
  - Read a raw HTTP exchange and name every line's purpose.
  - Choose methods by their semantics, not convenience.
  - Pick status codes so clients know exactly what happened.
  - Control content negotiation, caching hints and content types correctly.
- **Concepts:** HTTP methods; status codes; headers and content types; statelessness.
- **Lessons:**
  - 1. The Request-Response Contract *(planned)*
  - 2. Methods and What They Promise *(planned)*
  - 3. Status Codes That Tell the Truth *(planned)*
  - 4. Headers and Content Types *(planned)*
- **Practical work:** Learners classify twenty real API responses by method, status and content type, then design a response for each.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 1 (What Backend Development Is)
- **Expected competencies:** Can you, in your own words and without notes, read a raw HTTP exchange and name every line's purpose?

### Chapter 3 — Your First API Server

- **Directory:** `chapters/03-your-first-api-server`
- **Purpose:** Build and run a real server in the first hands-on chapter: routing, handlers, validation and responses.
- **Learning objectives:**
  - Run a minimal server and follow one request through the framework.
  - Map URLs and methods to handlers and keep routes predictable.
  - Reject bad input early with clear, structured errors.
  - Design response bodies and errors a client can act on.
- **Concepts:** server basics; routing; request validation; responses and errors.
- **Lessons:**
  - 1. A Server, from Scratch *(planned)*
  - 2. Routing *(planned)*
  - 3. Validating Input *(planned)*
  - 4. Responding Honestly *(planned)*
- **Practical work:** Learners stand up a small API with three routes, then break each route with bad input and fix the responses.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 2 (HTTP, Properly)
- **Expected competencies:** Can you, in your own words and without notes, run a minimal server and follow one request through the framework?

### Chapter 4 — Designing REST APIs

- **Directory:** `chapters/04-designing-rest-apis`
- **Purpose:** Move from working endpoints to designed interfaces: resources, naming, versioning and the conventions clients expect.
- **Learning objectives:**
  - Turn actions into nouns and design URLs around what clients need.
  - Apply conventions so clients guess correctly.
  - Return structured errors with codes, messages and recovery hints.
  - Evolve an API without breaking its clients.
- **Concepts:** resource design; URL and verb conventions; error formats; versioning.
- **Lessons:**
  - 1. Thinking in Resources *(planned)*
  - 2. Verbs, URLs and Predictability *(planned)*
  - 3. Error Bodies That Help *(planned)*
  - 4. Versioning without Drama *(planned)*
- **Practical work:** Learners redesign an ugly real API into a clean REST interface and write its one-page documentation.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 3 (Your First API Server)
- **Expected competencies:** Can you, in your own words and without notes, turn actions into nouns and design URLs around what clients need?

### Chapter 5 — Storing Data

- **Directory:** `chapters/05-storing-data`
- **Purpose:** Give the API a memory: connecting to a database, designing a schema, migrating safely and querying from code.
- **Learning objectives:**
  - Connect safely with configuration, pools and health checks.
  - Version the schema and migrate without losing data.
  - Write, parameterise and test the data-access layer.
  - Wrap multi-step operations in all-or-nothing units.
- **Concepts:** database connections; schema and migrations; querying from code; transactions.
- **Lessons:**
  - 1. Connecting and Configuring *(planned)*
  - 2. Schema and Migrations *(planned)*
  - 3. Queries from Code *(planned)*
  - 4. Transactions Where They Matter *(planned)*
- **Practical work:** Learners back their running project with a real database and evolve its schema twice with migrations.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 4 (Designing REST APIs)
- **Expected competencies:** Can you, in your own words and without notes, connect safely with configuration, pools and health checks?

### Chapter 6 — Authentication and Authorisation

- **Directory:** `chapters/06-authentication-and-authorisation`
- **Purpose:** Learn who's who and what they may do: sessions, tokens, password storage done right and OAuth at survey level.
- **Learning objectives:**
  - Compare session and token approaches with their trade-offs.
  - Hash and salt passwords and explain what never to store.
  - Design role- and resource-based access checks that scale.
  - Explain the delegation idea behind sign-in-with and API access.
- **Concepts:** authentication; authorisation; password storage; OAuth survey.
- **Lessons:**
  - 1. Authentication: Proving Who You Are *(planned)*
  - 2. Passwords, Done Right *(planned)*
  - 3. Authorisation: What You May Do *(planned)*
  - 4. OAuth Flows, Gently *(planned)*
- **Practical work:** Learners add signup and login to the running project, hash passwords properly and protect three routes by role.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 5 (Storing Data)
- **Expected competencies:** Can you, in your own words and without notes, compare session and token approaches with their trade-offs?

### Chapter 7 — Beyond the Request

- **Directory:** `chapters/07-beyond-the-request`
- **Purpose:** Handle the work that shouldn't block a response: background jobs, queues, caching and rate limiting.
- **Learning objectives:**
  - Identify work that belongs off the request path.
  - Run delayed and retryable work through a durable queue.
  - Cache with explicit freshness and invalidation policies.
  - Protect the service with limits that fail fairly.
- **Concepts:** background jobs; queues; caching; rate limiting.
- **Lessons:**
  - 1. Work beyond the Response *(planned)*
  - 2. Jobs and Queues *(planned)*
  - 3. Caching without Stale Lies *(planned)*
  - 4. Rate Limiting *(planned)*
- **Practical work:** Learners move a slow operation into a background worker and add a cache with a documented invalidation rule.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 6 (Authentication and Authorisation)
- **Expected competencies:** Can you, in your own words and without notes, identify work that belongs off the request path?

### Chapter 8 — Real-Time Communication

- **Directory:** `chapters/08-real-time-communication`
- **Purpose:** Push instead of poll: WebSockets, server-sent events and the state and presence they add to a backend.
- **Learning objectives:**
  - Compare the models for server-initiated updates with their costs.
  - Build a small socket endpoint with connection lifecycle handling.
  - Stream one-way updates simply and know when it is enough.
  - Track who is online and broadcast consistent state.
- **Concepts:** polling to push; WebSockets; server-sent events; presence.
- **Lessons:**
  - 1. From Polling to Push *(planned)*
  - 2. WebSockets, Practically *(planned)*
  - 3. Server-Sent Events *(planned)*
  - 4. Presence and Shared State *(planned)*
- **Practical work:** Learners add a live-updates feature twice — once with SSE, once with WebSockets — and compare the designs.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 7 (Beyond the Request)
- **Expected competencies:** Can you, in your own words and without notes, compare the models for server-initiated updates with their costs?

### Chapter 9 — Security Essentials

- **Directory:** `chapters/09-security-essentials`
- **Purpose:** Apply the security baseline every backend owes its users: validation, injection prevention, secrets, HTTPS and browser policies.
- **Learning objectives:**
  - Treat every input as hostile and validate at the edge.
  - Prevent SQL and command injection with parameterisation and safe helpers.
  - Manage secrets properly, require TLS and configure CORS deliberately.
  - Apply the standard security headers and verify them.
- **Concepts:** injection prevention; secrets management; HTTPS and CORS; security headers.
- **Lessons:**
  - 1. Validate Everything at the Boundary *(planned)*
  - 2. Injection, Prevented *(planned)*
  - 3. Secrets, HTTPS and CORS *(planned)*
  - 4. Headers That Protect *(planned)*
- **Practical work:** Learners attack their own project with three classic exploits and document the mitigations that stop each.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 8 (Real-Time Communication)
- **Expected competencies:** Can you, in your own words and without notes, treat every input as hostile and validate at the edge?

### Chapter 10 — Testing and Observability

- **Directory:** `chapters/10-testing-and-observability`
- **Purpose:** Make the backend trustworthy and diagnosable: API tests, structured logs, metrics and finding slow endpoints.
- **Learning objectives:**
  - Test routes, status codes and payloads at the HTTP boundary.
  - Emit structured, correlated logs a human can search.
  - Expose health and key metrics for operations.
  - Profile, time and fix a slow route with evidence.
- **Concepts:** API testing; structured logging; metrics; performance diagnosis.
- **Lessons:**
  - 1. Testing APIs End to End *(planned)*
  - 2. Logs That Answer Questions *(planned)*
  - 3. Metrics and Health Checks *(planned)*
  - 4. Finding the Slow Endpoint *(planned)*
- **Practical work:** Learners write tests for every route, add structured logging and diagnose the slowest endpoint in their project.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 9 (Security Essentials)
- **Expected competencies:** Can you, in your own words and without notes, test routes, status codes and payloads at the HTTP boundary?

### Chapter 11 — Deploying a Backend

- **Directory:** `chapters/11-deploying-a-backend`
- **Purpose:** Cross the line to production: configuration, containers at a survey level, process management and the deployment checklist.
- **Learning objectives:**
  - Separate code from configuration across dev, staging and production.
  - Understand images and why deployment uses them.
  - Keep a backend running through crashes and deploys.
  - Pass a written go-live checklist covering security, data and monitoring.
- **Concepts:** environment configuration; containers, gently; process management; deployment checklist.
- **Lessons:**
  - 1. Configuration and Environments *(planned)*
  - 2. Containers, Gently *(planned)*
  - 3. Process Managers and Restarts *(planned)*
  - 4. The Production Checklist *(planned)*
- **Practical work:** Learners deploy their running project to a real host with production configuration and pass a 12-point checklist.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 10 (Testing and Observability)
- **Expected competencies:** Can you, in your own words and without notes, separate code from configuration across dev, staging and production?

### Chapter 12 — Capstone Project

- **Directory:** `chapters/12-capstone-project`
- **Purpose:** Design and build one real API from a written brief and deploy it: specified, secure, tested and live.
- **Learning objectives:**
  - Turn a written product brief into a specified API.
  - Implement the API with authentication, validation and tests.
  - Deploy the API and demonstrate its flows against the brief.
- **Concepts:** API design; secure build; deployment.
- **Lessons:**
  - 1. Design a Real API from a Brief *(planned)*
  - 2. Build It Securely *(planned)*
  - 3. Deploy and Demo *(planned)*
- **Practical work:** Learners deliver a deployed API with documentation, tests and a security review.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 11 (Deploying a Backend)
- **Expected competencies:** Can you, in your own words and without notes, turn a written product brief into a specified API?

### Chapter 13 — Final Assessment and Next Steps

- **Directory:** `chapters/13-final-assessment-and-next-steps`
- **Purpose:** Verify every outcome and point the learner to the deeper backend or distributed-systems material in this library.
- **Learning objectives:**
  - Self-assess every chapter against its objectives and list remaining weak spots.
  - Pass a consolidated assessment sampling every chapter of the course.
  - Continue to the deeper backend courses or Distributed Systems with reasons.
- **Concepts:** consolidated assessment; self-assessment; further study.
- **Lessons:**
  - 1. Consolidated Self-Assessment *(planned)*
  - 2. Mock Final Assessment *(planned)*
  - 3. Where Backend Skills Take You Next *(planned)*
- **Practical work:** Learners complete the consolidated assessment and demo their deployed capstone.
- **Assessment:** chapter knowledge check re-verifies every lesson objective; the final chapter runs the consolidated course assessment.
- **Dependencies:** Chapter 12 (Capstone Project)
- **Expected competencies:** Can you, in your own words and without notes, self-assess every chapter against its objectives and list remaining weak spots?

## Course Progression Map

```text
START
  ↓ 1. What Backend Development Is
  ↓ 2. HTTP, Properly
  ↓ 3. Your First API Server
  ↓ 4. Designing REST APIs
  ↓ 5. Storing Data
  ↓ 6. Authentication and Authorisation
  ↓ 7. Beyond the Request
  ↓ 8. Real-Time Communication
  ↓ 9. Security Essentials
  ↓ 10. Testing and Observability
  ↓ 11. Deploying a Backend
  ↓ 12. Capstone Project
  ↓ 13. Final Assessment and Next Steps
END (consolidated assessment)
```

## Practical Work

Every chapter carries hands-on work (recorded in its chapter file):
- Chapter 1: Learners make a bare request to a real API with a command-line client and annotate every part of the response.
- Chapter 2: Learners classify twenty real API responses by method, status and content type, then design a response for each.
- Chapter 3: Learners stand up a small API with three routes, then break each route with bad input and fix the responses.
- Chapter 4: Learners redesign an ugly real API into a clean REST interface and write its one-page documentation.
- Chapter 5: Learners back their running project with a real database and evolve its schema twice with migrations.
- Chapter 6: Learners add signup and login to the running project, hash passwords properly and protect three routes by role.
- Chapter 7: Learners move a slow operation into a background worker and add a cache with a documented invalidation rule.
- Chapter 8: Learners add a live-updates feature twice — once with SSE, once with WebSockets — and compare the designs.
- Chapter 9: Learners attack their own project with three classic exploits and document the mitigations that stop each.
- Chapter 10: Learners write tests for every route, add structured logging and diagnose the slowest endpoint in their project.
- Chapter 11: Learners deploy their running project to a real host with production configuration and pass a 12-point checklist.
- Chapter 12: Learners deliver a deployed API with documentation, tests and a security review.
- Chapter 13: Learners complete the consolidated assessment and demo their deployed capstone.

## Assessment Framework

Assessment is continuous and layered: (1) every lesson ends with an exercise and a knowledge check; (2) every chapter ends with a consolidated knowledge check across its lessons; (3) the final chapter runs a consolidated course assessment that samples every chapter. A chapter is mastered when a learner can explain its concepts in their own words and pass its checks without notes.

## Glossary Requirements

Important Backend Development terminology (for example: clients and servers, the request-response cycle, what backends actually do, HTTP methods, status codes, headers and content types, statelessness, server basics) must be defined in simple language on first use. Every chapter ends with a key-terminology list; future chapter generation must keep that rule.

## Learning Resources

- MDN's HTTP documentation (developer.mozilla.org) — the protocol foundations.
- The Backend Development and Databases and Advanced Backend and System Design courses in this repository — deeper imported material on the same path.
- OWASP Top 10 (owasp.org) — for the security chapter's grounding.
- Express or FastAPI official documentation — for the hands-on server chapters.
- The course manuscripts themselves (`chapters/…/lessons/*.md`) — the primary, authoritative source.

## Scope Boundaries

This course teaches the fundamentals of building server-side applications. Deeper backend and system-design material lives in this repository's imported backend courses; distributed-systems theory belongs to the Distributed Systems course; database internals belong to the DBMS course.

## Chapter Completion Checklist

A chapter is complete when:
- its chapter file and every lesson file exist, and no lesson is a placeholder;
- lesson numbering is sequential and matches this outline;
- every planned lesson has been fully written (explanations, analogies, worked examples, exercises with answer guidance, common mistakes, summary, key terminology, assessment) and its `status` frontmatter moved to `completed`;
- published lessons (if any) keep their content intact and their `published` status;
- the chapter file's status is updated and its lesson list reflects reality.

> Chapter count: **13** (programme limit is 25 — within limit).
