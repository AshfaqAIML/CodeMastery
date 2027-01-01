# System Design

> Course ID `SYSTEM-DESIGN` · domain `backend-systems` · expanded curriculum: **22 chapters and 88 lesson specifications**.
> Existing live edition: 18 published lessons. The expanded curriculum is planned, not published.

## Course Identity

| Field | Value |
|---|---|
| Course ID | `SYSTEM-DESIGN` |
| Permanent slug | `system-design` |
| Level | Absolute beginner → advanced |
| Expanded curriculum | 22 chapters · 4 lessons each · 88 planned specifications |
| Existing live edition | 18 published lessons, preserved in the deployment seed |
| Expansion publication state | Planned; not seeded |

## Repository Navigation

- `chapter_outline.md` — authoritative curriculum and lesson-level teaching specifications.
- `chapters/NN-slug/NN-slug.md` — chapter plan, outcomes, lesson index, assessment and asset index.
- `chapters/NN-slug/lessons/NN-slug.md` — detailed lesson-generation specification.
- `chapters/NN-slug/assets/svg/*.svg` — original topic-specific lesson visuals.
- `legacy/published-lessons/` — preserved source manuscripts.
- `legacy/README.md` — original-to-expanded source crosswalk.
- `../../../content/backend-systems/system-design/` — live deployment seed; read-only during planning.

## Mandatory Chapter-Generation Contract

1. Read this README and the complete `chapter_outline.md` first.
2. Generate one complete chapter in syllabus order unless directed otherwise.
3. Produce all four specified lessons; do not change titles, IDs or order without an approved outline update.
4. Explain what each concept means, why it matters, how it works, where it is used, its limitations and mastery evidence.
5. Write for absolute beginners and define jargon on first use.
6. Include detailed explanations, worked examples, practical activities, misconceptions, knowledge checks and answer guidance.
7. Create original, topic-specific SVGs—not decorative placeholder diagrams.
8. Embed every SVG in the correct lesson with alt text and meaningful caption.
9. Preserve legacy manuscripts; never delete or overwrite useful content.
10. Keep incomplete material `planned`; file existence is not completion.
11. Verify Markdown links, SVG XML, IDs, numbering, examples and repository checks.
12. Do not edit `content/backend-systems/system-design/seed.ts` during curriculum planning; publishing requires a separate reviewed integration.

## Mandatory Educational Standard

Each final lesson must include an introduction, why it matters, prerequisites, measurable objectives, detailed topic coverage, step-by-step teaching, worked examples, practical applications, exercises, common misconceptions, knowledge checks with answer reasoning, expected competencies, glossary and verified references.

## SVG Standard

Choose the most informative diagram type: sequence, flow, architecture, topology, comparison, state machine, matrix, timeline, hierarchy or graph. Every SVG must be original, accurate, responsive with `viewBox`, accessible through `title` and `desc`, readable on mobile and independent of external scripts. Prefer one dedicated visual per major topic; avoid meaningless shapes.

## Research, Status and Publication

Prefer standards, official documentation and primary sources. Verify URLs and technical claims. Use `planned` → `in-progress` → `review` → `completed` → `published`. Publish only after full manuscript review, integration and live-site verification.

The live website continues to serve the 18-lesson edition from `content/backend-systems/system-design/seed.ts`; this curriculum branch does not change that data.
