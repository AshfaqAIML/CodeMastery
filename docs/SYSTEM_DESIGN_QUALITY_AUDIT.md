# System Design Curriculum — Repository Quality Audit

**Audit date:** 1 January 2027  
**Repository:** [AshfaqAIML/CodeMastery](https://github.com/AshfaqAIML/CodeMastery)  
**Audited branch:** \`curriculum/system-design-22-chapters\`  
**Related pull request:** [#96 — System Design: Chapter 22.3–22.4 Capstone and Readiness](https://github.com/AshfaqAIML/CodeMastery/pull/96)  
**Scope:** Expanded 22-chapter System Design curriculum, learner-facing manuscripts, SVG inventory, chapter records and repository validation readiness.

## Executive verdict

The 22-chapter curriculum is structurally present: **22 chapter directories, 88 lesson Markdown files and 88 dedicated SVG assets** were found in the branch. All 88 lesson files passed the metadata and minimum-content-structure checks described below. All 88 SVG sources passed the static source checks described below.

This is **not a publication-readiness pass**. The content audit found four under-developed, template-heavy lessons in Chapter 15 and generic summary/prerequisite text in all four Chapter 16 lessons. Full XML parsing/rendering of all diagrams, repository build/lint/test execution, exhaustive link validation, technical review and site integration have not been completed.

The correct state remains **88/88 manuscripts drafted, all unpublished and in-progress pending editorial and technical review**.

## Inventory and lesson metadata

| Item | Observed | Expected | Result |
|---|---:|---:|---|
| Chapter directories | 22 | 22 | Pass |
| Lesson Markdown files | 88 | 88 | Pass |
| Dedicated SVG files | 88 | 88 | Pass |
| Lessons with a lesson ID and chapter ID | 88 | 88 | Pass |
| Lessons with course ID \`SYSTEM-DESIGN\` | 88 | 88 | Pass |
| Lessons marked \`in-progress\` | 88 | 88 | Pass |
| Lessons marked \`published: false\` | 88 | 88 | Pass |
| Lessons containing one SVG image reference | 88 | 88 | Pass |
| Lessons with a knowledge-check or assessment section | 88 | 88 | Pass |
| Lessons with further-reading/references section | 88 | 88 | Pass |

The chapter and lesson directory listings were inspected across all 22 chapter folders. Each chapter contained four lesson files and four SVG files. The lesson checks also confirmed the expected chapter/lesson identifier pattern and the expected course identifier.

### Manuscript size distribution

The 88 fetched lesson manuscripts contain approximately **229,000 words** in total. Individual lesson sizes range from **927 to 10,412 words**, with an overall average of approximately **2,604 words**.

Word count is a diagnostic signal, not a quality score. A short lesson can be effective when the concept is narrow and the explanation, example and exercise are complete. The unusually short Chapter 15 lessons are a concern because their short length occurs together with generic template text and thin instructional sequences.

Before the Chapter 15 rewrite, four lessons were below 1,100 words. Their revised word counts are now approximately 2,737–3,057 words:

| Lesson | Approximate words | Audit observation |
|---|---:|---|
| Chapter 15.1 — DNS Routing, Anycast and Content Delivery Networks | 3,057 | Rewritten; subject-matter review pending |
| Chapter 15.2 — L4/L7 Load Balancers, Reverse Proxies and API Gateways | 2,737 | Rewritten; subject-matter review pending |
| Chapter 15.3 — Private Networks, Firewalls, Subnets and NAT | 2,735 | Rewritten; subject-matter review pending |
| Chapter 15.4 — Global Routing, WAF, Service Mesh and Network Security | 2,996 | Rewritten; subject-matter review pending |

## Editorial findings

### P1 — Chapter 15 required substantive rewrite (remediated in this branch; review pending)

All four lessons in \`15-edge-networking-and-production-infrastructure\` include obvious planning-template residue:

- A summary of the form “a complete lesson on the chapter's specified concepts, worked scenario and design task” rather than a learner-specific explanation of the lesson's purpose.
- Prerequisites that defer generically to preceding chapters and an outline rather than identifying the actual knowledge needed.
- Generic learning-objective wording that tells learners they can explain “the listed concepts” without naming the observable skills.
- A visual section that says “Dedicated chapter diagram. Use it alongside the request-flow explanation above” rather than walking learners through the actual diagram.

The technical notes do cover relevant ideas, and each lesson contains a worked example, practical activity, misconceptions, a knowledge check, an assessment, glossary and references. However, these sections are too compressed to function as the intended full learner-facing lessons. The chapter's own outline calls for practical, decision-oriented coverage of DNS/CDN, L4/L7 ingress, network segmentation/egress, and global security/locality. The current drafts do not yet deliver that depth consistently.

**Remediation completed in the working branch:**

1. Replace the generic summary with a plain-language description of the problem, mechanism and expected design decision.
2. Name actual prerequisites and explain any specialist vocabulary at first use.
3. Write measurable learning objectives tied to specific paths and decisions.
4. Expand the teaching sequence into a coherent progression: problem, mechanism, request/control flow, worked scenario, alternative, limitation and diagnostic rule.
5. Make the worked example reproducible with explicit assumptions and intermediate reasoning.
6. Add meaningful failure scenarios and explain what an operator or designer should inspect.
7. Turn the practical activity into a deliverable with acceptance criteria and answer guidance.
8. Replace the generic figure text with a walkthrough that refers to the actual labels and connectors in the matching SVG.
9. Check that the references support the specific claims and that the chapter overview, lesson and diagram teach the same design.

The four existing SVG assets were retained and their source structure passes the static checks below. The lesson manuscripts now include specific walkthroughs of the diagram nodes and paths. Rendered legibility and technical accuracy still require review.

### P2 — Chapter 16 framing update (remediated in this branch; review pending)

All four lessons in \`16-architecture-styles-and-service-boundaries\` have substantial, subject-specific teaching content, topic headings and diagram walkthroughs. Their front matter and SVG references passed the lesson checks.

The remaining template residue is in their summaries and prerequisites. Each summary repeats a variant of “This lesson explains the concepts, trade-offs, worked example and practical decision task specified for Chapter 16.” Each prerequisite block repeats the same broad instruction to review preceding chapters, especially distributed systems, consistency, messaging, resilience and edge networking.

**Required remediation:** write four distinct summaries and prerequisite lists. For example, the monolith lesson should prepare learners to distinguish a deployable unit from a module and reason about operational coupling; the bounded-context lesson should start from domain language and data ownership; the communication lesson should recap synchronous/asynchronous interaction and contract evolution; and the migration lesson should require the reader to reason about compatibility, cutover, rollback and team boundaries.

This is a focused editorial pass, not a full rewrite of Chapter 16's technical body.

### Monitor — Chapter 17 is concise but not template-heavy

Chapter 17 lessons range from approximately 1,230 to 1,342 words. Their summaries, concept explanations, examples and assessment sections are specific. No generic Chapter 15/16 phrases were found in the sampled Chapter 17 manuscripts. They should receive normal subject-matter review, but low word count alone is not grounds for rewriting them.

## SVG source audit

All 88 SVG assets were fetched from the branch and checked for:

- SVG root element and W3C SVG namespace;
- a declared \`viewBox\`;
- \`title\` and \`desc\` elements;
- a closing SVG root element;
- script elements;
- external HTTP(S) image/reference links;
- duplicate source \`id\` values.

**Result:** 88/88 passed these static source checks; no source-level failures were observed.

**Important limitation:** these checks are not a substitute for an XML parser or rendered inspection. Apart from the Chapter 22.4 SVG, which was previously XML-parsed and inspected in a rendered desktop preview, the remaining SVGs have not been fully XML-parsed or visually inspected at desktop and mobile sizes. The SVG audit also does not prove that every text label is legible, correctly positioned or semantically consistent with its lesson.

## Link, build and test status

| Check | Status | Notes |
|---|---|---|
| Chapter/lesson directory inventory | Pass | 22 chapters and 88 lessons found |
| Lesson frontmatter/ID/status structure | Pass | Static checks over 88 lesson files |
| One SVG reference per lesson | Pass | 88 matching image-reference occurrences found |
| SVG source structure | Pass | 88 static source checks |
| Every relative Markdown link resolves | Not fully run | The complete link graph has not been traversed |
| All external references return valid, claim-supporting sources | Not fully run | References need per-lesson verification |
| Full XML parse of all 88 SVGs | Not run | Only Chapter 22.4 previously parsed |
| Render/legibility review of all SVGs | Not run | Only Chapter 22.4 desktop preview inspected |
| TypeScript build / Next.js build | Not run | No local repository checkout available in this session |
| ESLint | Not run | Requires local dependencies/runtime |
| Vitest suite | Not run | Requires local dependencies/runtime |
| Playwright E2E | Not run | Requires local application and browser setup |
| Live preview and website publication | Not run | No route/seed/deployment work performed |

The root \`package.json\` declares \`build\`, \`lint\`, \`test\` and \`test:e2e\` scripts. The listed \`.github/workflows\` directory contains a Data Structures release audit workflow, but no System Design-specific workflow was found. The GitHub Actions query for this branch returned zero workflow runs.

The existing \`tools/courses/audit-library.ts\` is a useful repository-wide audit for inventory, chapter/lesson numbering, minimum file size, IDs, statuses, title agreement, outline agreement, links from chapter documents to lesson files, catalogue and manifest consistency, and published-stub preservation. It does **not** inspect SVG assets, lesson-specific image references, external URLs, editorial quality or content completeness. Its execution was not possible without a local checkout and dependencies.

## Branch and pull-request context

At the time of this audit:

- Working branch: \`curriculum/system-design-22-chapters\`.
- Pull request: [#96](https://github.com/AshfaqAIML/CodeMastery/pull/96), open and draft.
- GitHub reported the PR as mergeable.
- Branch comparison against \`main\`: 13 commits ahead and 16 commits behind; the branch has diverged.

The branch should be refreshed against the current \`main\` and conflicts rechecked before merge. Do not force-update the branch or merge it solely because GitHub reports it as mergeable.

## Recommended remediation sequence

1. **Rewrite Chapter 15.1–15.4** to remove all generic template wording and produce complete, topic-specific lessons.
2. **Polish Chapter 16.1–16.4 summaries and prerequisites** so they accurately reflect each lesson's dependency and decision focus.
3. Run an exhaustive relative-link and external-reference audit over the course, including lesson-to-SVG path resolution.
4. XML-parse every SVG and render a representative desktop/mobile set; inspect every diagram with a risk-based review.
5. Add a repeatable System Design audit for the unique checks this course needs: 22 × 4 lesson inventory, IDs, status, lesson/SVG mapping, SVG accessibility/source validity, generic-template phrase detection, unresolved placeholders and minimum editorial requirements.
6. Refresh the branch against \`main\`, resolve any conflicts and inspect the final PR diff.
7. Run \`bun run lint\`, \`bun run test\`, \`bun run build\` and the appropriate E2E checks in a provisioned local checkout or CI environment.
8. Integrate the course in preview, inspect all chapter/lesson routes and diagrams, then publish only after live verification.

## Final status

**Manuscript drafting:** 88/88 drafted.  
**Repository inventory and static source checks:** passed for the checks listed above.  
**Editorial readiness:** not yet passed; Chapter 15 is a blocking rewrite and Chapter 16 needs focused editorial correction.  
**Technical validation:** incomplete; local build, lint, test, full link and XML/render checks remain outstanding.  
**Publication:** none of the expanded 88 lessons is marked published; website integration has not been performed.

Do not change the chapter or lesson status to \`completed\` or \`published\` merely because the files exist. The 88/88 count measures drafting completion, not approval or release readiness.
