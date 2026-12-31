# DBMS — Publication Package

**Canonical source:** `courses/data-science/dbms/`  
**Website subject:** `dbms` · **Domain:** `data-science`  
**Publication state:** `COMING_SOON` — staged, not applied to a database.

| Item | Count |
|---|---:|
| Chapter modules | 22 |
| Lesson slots | 90 |
| Completed canonical Markdown manuscripts | 32 |
| Original live introductions preserved | 3 |
| Planned Coming Soon lesson pages | 55 |
| SVG assets | 87 |

The adapter imports 32 completed manuscripts from canonical Markdown and preserves the three live introductions using their existing slugs: `normalization`, `acid-and-transactions` and `indexing`. The other 55 lesson slots are honest preview pages.

Existing legacy tutorial rows retain their IDs, titles, summaries, content and learner-related records; only module placement, order and published state change. Completed manuscripts are loaded from canonical Markdown and relative SVG image paths are rewritten to raw GitHub URLs. The seed does not delete tutorials, quizzes, progress, bookmarks, notes or learning-path records. The old fundamentals module is removed only after it is empty.

The outline seeder preserves any existing non-preview manuscript and creates/refreshes preview pages for planned lessons.

## Safe application

The subject remains `COMING_SOON` and is excluded from the automatic pending-course publisher.

Read-only checks (no database credentials):

```sh
bun run content:audit:dbms
bunx tsc --noEmit --skipLibCheck content/data-science/dbms/seed.ts
```

After review/merge, confirm the intended target database, pass the audit and type-check, then deliberately run:

```sh
bun run content:seed:dbms
bun run db:seed:outlines --only dbms
```

**The seed has not been run in this PR.** The live site remains unchanged pending deliberate database application and live verification.
