# Content Management

Tutorials are **Markdown** stored in the database, making the knowledge base fully portable.

The repository's content sources of truth are:

1. **`prisma/seed.ts`** — the base catalog: domains, 46 catalog subjects with their
   intro lessons, base learning paths, and achievements.
2. **Canonical Markdown publication adapters:**
   - Data Structures is authored in `courses/computer-science/data-structures/` and published by `content/computer-science/data-structures/seed.ts`. Its seed preserves four existing live lesson records and imports the remaining 55 Markdown manuscripts.
   - Machine Learning is authored in `courses/artificial-intelligence/machine-learning/` and published by `content/artificial-intelligence/machine-learning/seed.ts`. Its seed preserves four existing live introduction records and imports the remaining 44 Markdown manuscripts. Run `bun run content:audit:machine-learning` for the database-free frontmatter, ID, inventory and local-image audit before type-checking or running the seed.
   - SQL is authored in `courses/data-science/sql/` and published by `content/data-science/sql/seed.ts`. Its seed preserves three existing live introduction records and imports the remaining 44 Markdown manuscripts. Run `bun run content:audit:sql` for its database-free audit before type-checking or running the seed. All adapters read canonical lesson files at runtime rather than maintaining a second copy of lesson prose.
3. **`content/<domain>/<course>/seed.ts`** — one idempotent seed per complete course package. Run all course seeds with `bun run db:seed:courses`, or one with `bun content/<domain>/<course>/seed.ts`. The canonical Markdown adapters have dedicated commands because they preserve their original catalog lessons.
4. **`scripts/seed-course-outlines.ts`** — the chapter-outline preview seed: publishes
   the designed chapter and lesson structure of the 42 courses in the curriculum registry
   (chapter titles, lesson titles, objectives — from `tools/courses/curricula/*.ts`)
   as a live curriculum preview, with an honest *coming soon* page where no full
   lesson manuscript has been imported. It skips any course that already has a complete
   canonical publication package. Run it with `bun run db:seed:outlines`; verify
   the live outline with `bun scripts/seed-course-outlines.ts --verify`. It is
   idempotent and safe to rerun: existing authored lesson content is preserved and
   moved into its designed chapter instead of being replaced by a preview or duplicated.

See [`content/README.md`](../content/README.md) for the content-library organization,
[`content/catalog.md`](../content/catalog.md) for the live-site ↔ repository inventory,
and [`tools/import-course/README.md`](../tools/import-course/README.md) for the
DOCX/CodeVerse import pipelines that generate new course seeds.

## Authoring

### Via the import pipelines (bulk, recommended for new courses)

- **DOCX books** → `tools/import-course/pipeline.py` (article + meta-box format) or
  `tools/import-course/book.py` (plain-chapter format) → writes a course seed into
  `content/<domain>/<course>/seed.ts`.
- **CodeVerse book JSONs** → `tools/import-course/codverse.py` — reads
  `content/<domain>/<course>/source/book.json` + `course.json`, writes the seed.

### Via the admin dashboard

(When admin UI is available) navigate to the admin view → add/edit subject, module, tutorial, quiz, achievement, learning path.

### Via the API

```bash
# Create a tutorial (admin session required)
curl -b cookies.txt -X POST $APP_URL/api/admin/tutorials \
  -H "Content-Type: application/json" \
  --data '{
    "subjectSlug": "python",
    "moduleSlug": "fundamentals",
    "slug": "variables-and-data-types",
    "title": "Variables and Data Types",
    "summary": "Understand Python's dynamic typing and core data types.",
    "content": "# Variables and Data Types\n\n...",
    "difficulty": "beginner",
    "estimatedMinutes": 15,
    "tags": "variables,types,integers,strings",
    "order": 1
  }'
```

### Markdown conventions

Tutorial content is GitHub-flavored Markdown:

```markdown
# Tutorial Title

Short introduction paragraph.

## Section Heading

Explanation.

\`\`\`python
# code block with language tag
x = 10
\`\`\`

### Subsection

More detail.

## Key Takeaways

- Point 1
- Point 2
```

The renderer:
- `## H2` becomes table-of-contents entries
- Code blocks get syntax highlighting via `react-syntax-highlighter`
- Standard Markdown (bold, italic, lists, tables, links) supported

## Export (portable backup)

```bash
curl -b cookies.txt $APP_URL/api/admin/export -o content.json
```

Returns JSON with all subjects, modules, tutorials, quizzes, achievements, and learning paths. This is engine-agnostic — you can import it into any CodeMastery instance regardless of database.

## Import

```bash
curl -b cookies.txt -X POST -H "Content-Type: application/json" \
  --data @content.json \
  $APP_URL/api/admin/import
```

The import is **idempotent** — it upserts by slug, so re-running is safe.

## Content quality guidelines

- **Technically accurate** — no filler, no hallucinated APIs.
- **Beginner-friendly** where difficulty is beginner.
- **Code examples must run** (tested mentally if not actually).
- **Proper heading hierarchy** — one `#`, multiple `##`, `###` under those.
- **Practical** — real-world examples, not toy abstractions.
- **Interview-relevant** for CS fundamentals.
- **800–2000 words** per tutorial.

## Removing content

Delete via the admin API or dashboard. Deletion cascades to progress/bookmarks/notes for that tutorial (per the Prisma schema's `onDelete: Cascade`).
