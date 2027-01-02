# Machine Learning — Lesson ID Collision Audit

**Prepared:** 2027-01-02  
**Repository:** `AshfaqAIML/CodeMastery`  
**Canonical baseline:** `main` at `4992c775778f859c870becff503cf95c00c794c0`  
**Scope:** Machine Learning canonical manuscripts plus staged 20-chapter expansion manuscripts.

## Result

<badge color="success">No duplicate lesson IDs found in the audited manuscripts</badge>

| Set | Files with lesson frontmatter | Frontmatter status |
|---|---:|---|
| Original canonical 12-chapter course | 48 | 4 published, 44 completed |
| Staged expansion Chapters 2–20 | 131 | 131 review |
| **Total audited** | **179** | **4 published, 44 completed, 131 review** |
| Duplicate IDs within this set | **0** | — |

The counts agree with the canonical course README/outline (48 lessons) and the expansion index (131 staged lessons plus the reused six-lesson Chapter 1, producing 137 mapped learner-facing manuscripts).

## ID families observed

The original course uses the legacy stable identifiers:
- `MACHINE-LEARNING-CH01-L01` through the existing Chapter 1 lesson set.
- `MACHINE-LEARNING-CH02-L01` through `MACHINE-LEARNING-CH12-L03/04`, following the existing legacy lesson inventory.

The staged expansion uses separate chapter-family prefixes:
- `MACHINE-LEARNING-MATH-CH02-Lxx`
- `MACHINE-LEARNING-ENV-CH03-Lxx`
- `MACHINE-LEARNING-EDA-CH04-Lxx`
- `MACHINE-LEARNING-EXP05-Lxx`, `EXP06`, `EXP07`
- `MACHINE-LEARNING-CLF-CH08-Lxx`
- `MACHINE-LEARNING-ENS-CH09-Lxx`
- `MACHINE-LEARNING-EXP10-Lxx` through `MACHINE-LEARNING-EXP20-Lxx`

The chapter-specific prefixes keep the staged manuscripts distinct from the original IDs even where the chapter numbers overlap. All 131 expansion lesson IDs were present once in the scanned lesson frontmatter set; the original 48 lesson IDs were also present once.

## Published lesson protection

The four published lessons remain the only published items in the original 48-lesson set and must retain their current identity and public slug:

| Stable ID | Public slug |
|---|---|
| `MACHINE-LEARNING-CH01-L02` | `introduction-to-ml` |
| `MACHINE-LEARNING-CH01-L03` | `linear-regression` |
| `MACHINE-LEARNING-CH01-L04` | `classification` |
| `MACHINE-LEARNING-CH01-L05` | `model-evaluation` |

No staged expansion ID collides with these four identifiers.

## Verification boundary

- IDs were extracted from the `lesson_id` frontmatter field of the 48 original lesson manuscripts and 131 staged expansion manuscripts.
- The duplicate check here is scoped to these 179 Machine Learning lesson manuscripts. It is not a final uniqueness certification for the generated lesson registry or publication seeds, because the expansion lessons are not registered yet.
- Representative exact-string repository searches for a new staged ID and a protected published ID returned their expected lesson source only. The full global registry/seed uniqueness check must be repeated during canonical integration.
- A repository search-index total differed by one from the unique returned file set; the file-tree/chapter inventories independently reconcile to 48 + 131 = 179. No duplicate file path or duplicate frontmatter ID was found in the 179-file set.

## Required next checks

- [ ] Re-run the ID scan after the 20-chapter canonical source tree is created.
- [ ] Compare all IDs against the lesson registry and generated publication seeds before registration.
- [ ] Verify published lesson slugs and route records remain unchanged.
- [ ] Confirm each relocated legacy lesson has the intended `chapter_id`, order and path while preserving its stable `lesson_id`.

## Current boundary

This is an inventory and frontmatter-ID audit only. It does not alter IDs or application structures and does not claim website publication.
