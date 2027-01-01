# System Design Curriculum — Repository Quality Audit

**Audit date:** 1 January 2027  
**Repository:** [AshfaqAIML/CodeMastery](https://github.com/AshfaqAIML/CodeMastery)  
**Audited branch:** `curriculum/system-design-22-chapters`  
**Related pull request:** [#96 — System Design: Chapter 22.3–22.4 Capstone and Readiness](https://github.com/AshfaqAIML/CodeMastery/pull/96)  
**Scope:** Expanded 22-chapter System Design curriculum, learner-facing manuscripts, SVG inventory, chapter records and repository validation readiness.

## Executive verdict

The 22-chapter curriculum is structurally present: **22 chapter directories, 88 lesson Markdown files and 88 dedicated SVG assets** were found in the branch. All 88 lesson files passed the metadata and minimum-content-structure checks described below. All 88 SVG sources passed the static source checks described below. The audit initially found four template-heavy, under-developed lessons in Chapter 15 and generic opening text in Chapter 16; those eight lessons have now received targeted editorial remediation on this branch.

This is **not a publication-readiness pass**. Subject-matter review, full XML parsing/rendering of all diagrams, repository build/lint/test execution, exhaustive link validation and site integration have not been completed.

The correct state remains **88/88 manuscripts drafted, all unpublished and in-progress pending editorial and technical review**.

## Inventory and lesson metadata

| Item | Observed | Expected | Result |
|---|---:|---:|---|
| Chapter directories | 22 | 22 | Pass |
| Lesson Markdown files | 88 | 88 | Pass |
| Dedicated SVG files | 88 | 88 | Pass |
| Lessons with a lesson ID and chapter ID | 88 | 88 | Pass |
| Lessons with course ID `SYSTEM-DESIGN` | 88 | 88 | Pass |
| Lessons marked `in-progress` | 88 | 88 | Pass |
| Lessons marked `published: false` | 88 | 88 | Pass |
| Lessons containing one SVG image reference | 88 | 88 | Pass |
| Lessons with a knowledge-check or assessment section | 88 | 88 | Pass |
| Lessons with further-reading/references section | 88 | 88 | Pass |

The chapter and lesson directory listings were inspected across all 22 chapter folders. Each chapter contained four lesson files and four SVG files. The lesson checks also confirmed the expected chapter/lesson identifier pattern and the expected course identifier.

### Manuscript size distribution

The 88 lesson manuscripts now contain approximately **237,000 words** following the Chapter 15 and Chapter 16 editorial remediation. The initial audit measured a range of 927–10,412 words; the four lessons that were below 1,100 words were rewritten to 2,735–3,057 words. A fresh full-course word-count aggregation should be run in the local audit environment before final approval.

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

All four lessons in `15-edge-networking-and-production-infrastructure` were initially found with obvious planning-template residue. They have now been rewritten in the working branch; the new manuscripts still require subject-matter and technical review:

- A summary of the form “a complete lesson on the chapter's specified concepts, worked scenario and design task” rather than a learner-specific explanation of the lesson's purpose.
- Prerequisites that defer generically to preceding chapters and an outline rather than identifying the actual knowledge needed.
- Generic learning-objective wording that tells learners they can explain “the listed concepts” without naming the observable skills.
- A visual section that says “Dedicated chapter diagram. Use it alongside the request-flow explanation above” rather than walking learners through the actual diagram.

The original technical notes contained relevant ideas, but the worked examples, teaching sequence, failure analysis and figure walkthroughs were too compressed to meet the intended learner-facing standard. The revised manuscripts expand these into full request/control paths, decision tables, reproducible calculations or access matrices, concrete failure scenarios, practical acceptance criteria and answer-guided knowledge checks.

**Remediation applied:**

- Replaced generic summaries, prerequisites and broad objectives with specific learning outcomes for DNS resolution/Anycast/CDN, L4/L7 ingress and gateways, network segmentation/NAT, and global routing/WAF/service-mesh/residency.
- Expanded the four manuscripts to 2,735–3,057 words each while preserving their lesson IDs, frontmatter status, file paths and dedicated SVG assets.
- Added worked calculations for cache-hit/origin load; ingress route and TLS trust-boundary examples; a least-privilege network access matrix; and regional failover with writer authority, recovery objectives and data-locality reasoning.
- Added failure analyses, acceptance criteria and figure walkthroughs tied to the actual labels and connectors of each existing SVG.

**Current review state:** the generic scaffolding detected by the audit is no longer present in the four revised lesson files. Subject-matter review, reference validation and visual legibility inspection remain outstanding.

The four existing SVG assets were retained and their source structure passes the static checks below. The lesson manuscripts now include specific walkthroughs of the diagram nodes and paths. Rendered legibility and technical accuracy still require review.

### P2 — Chapter 16 framing update (remediated in this branch; review pending)

All four lessons in `16-architecture-styles-and-service-boundaries` have substantial, subject-specific teaching content, topic headings and diagram walkthroughs. Their front matter and SVG references passed the lesson checks.

The original template residue in Chapter 16 has now been removed. Four targeted edits made the summaries, prerequisites and objectives specific to each lesson: deployment/module trade-offs; domain language and data ownership; synchronous/asynchronous interaction and contract evolution; and strangler migration, backfill, expand-contract and team topology. The technical bodies and existing diagrams were retained. Subject-matter and technical review remain outstanding.

### Monitor — Chapter 17 is concise but not template-heavy

Chapter 17 lessons range from approximately 1,230 to 1,342 words. Their summaries, concept explanations, examples and assessment sections are specific. No generic Chapter 15/16 phrases were found in the sampled Chapter 17 manuscripts. They should receive normal subject-matter review, but low word count alone is not grounds for rewriting them.

## SVG source audit

All 88 SVG assets were fetched from the branch and checked for:

- SVG root element and W3C SVG namespace;
- a declared `viewBox`;
- `title` and `desc` elements;
- a closing SVG root element;
- script elements;
- external HTTP(S) image/reference links;
- duplicate source `id` values.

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

The root `package.json` declares `build`, `lint`, `test` and `test:e2e` scripts. The listed `.github/workflows` directory contains a Data Structures release audit workflow, but no System Design-specific workflow was found. The GitHub Actions query for this branch returned zero workflow runs.

The existing `tools/courses/audit-library.ts` is a useful repository-wide audit for inventory, chapter/lesson numbering, minimum file size, IDs, statuses, title agreement, outline agreement, links from chapter documents to lesson files, catalogue and manifest consistency, and published-stub preservation. It does **not** inspect SVG assets, lesson-specific image references, external URLs, editorial quality or content completeness. Its execution was not possible without a local checkout and dependencies.

## Branch and pull-request context

At the initial audit snapshot:

- Working branch: `curriculum/system-design-22-chapters`.
- Pull request: [#96](https://github.com/AshfaqAIML/CodeMastery/pull/96), open and draft.
- GitHub reported the PR as mergeable.
- Branch comparison against `main`: 13 commits ahead and 16 commits behind.

After the Chapter 15/16 remediation and report updates, the latest recheck showed PR #96 still open, draft and reported mergeable; the branch is now 33 commits ahead and 16 commits behind `main`. The branch has diverged. Refresh it against the current `main` and recheck the diff/conflicts before merge. Do not force-update or merge it solely because GitHub reports it as mergeable.

## Recommended remediation sequence

1. [x] **Rewrite Chapter 15.1–15.4** to remove generic template wording and produce complete, topic-specific lessons (subject-matter review pending).
2. [x] **Polish Chapter 16.1–16.4 summaries, prerequisites and objectives** so they accurately reflect each lesson's dependency and decision focus (review pending).
3. Run an exhaustive relative-link and external-reference audit over the course, including lesson-to-SVG path resolution.
4. XML-parse every SVG and render a representative desktop/mobile set; inspect every diagram with a risk-based review.
5. Add a repeatable System Design audit for the unique checks this course needs: 22 × 4 lesson inventory, IDs, status, lesson/SVG mapping, SVG accessibility/source validity, generic-template phrase detection, unresolved placeholders and minimum editorial requirements.
6. Refresh the branch against `main`, resolve any conflicts and inspect the final PR diff.
7. Run `bun run lint`, `bun run test`, `bun run build` and the appropriate E2E checks in a provisioned local checkout or CI environment.
8. Integrate the course in preview, inspect all chapter/lesson routes and diagrams, then publish only after live verification.

## Final status

**Manuscript drafting:** 88/88 drafted.  
**Repository inventory and static source checks:** passed for the checks listed above.  
**Editorial readiness:** the identified Chapter 15 rewrite and Chapter 16 framing defects are remediated in this branch; subject-matter review and technical validation are still required.  
**Technical validation:** incomplete; local build, lint, test, full link and XML/render checks remain outstanding.  
**Publication:** none of the expanded 88 lessons is marked published; website integration has not been performed.

Do not change the chapter or lesson status to `completed` or `published` merely because the files exist. The 88/88 count measures drafting completion, not approval or release readiness.
