/**
 * Next.js instrumentation hook — runs once per server process at startup.
 *
 * Currently used for a single purpose: applying the one-shot catalog cleanup
 * (src/lib/catalog-cleanup.ts) on the first cold start after it was deployed.
 * The cleanup is guarded by a PlatformSetting flag, so this adds at most one
 * tiny settings lookup per cold start and runs the actual work exactly once
 * per environment. Any failure is logged and swallowed — the app must always
 * boot, even if the database is unreachable.
 *
 * Once the cleanup has been observed on production this file can be removed
 * (scripts/catalog-cleanup.ts remains as the manual equivalent).
 */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return
  // Never run during `next build` (page-data collection).
  if (process.env.NEXT_PHASE === "phase-production-build") return

  try {
    const { db } = await import("./lib/db")
    const { runCatalogCleanup } = await import("./lib/catalog-cleanup")
    const result = await runCatalogCleanup(db)
    if (!result.skipped) {
      const removed = result.outcomes.filter((o) => o.removed).length
      const present = result.outcomes.filter((o) => o.present).length
      console.log(
        `[instrumentation] catalog cleanup: ${removed} removed (${present} were present), ` +
          `${result.stepsRewired} path step(s) rewired, guard ${result.guardSet ? "set" : "NOT set"}`
      )
    }
  } catch (err) {
    console.error(
      "[instrumentation] catalog cleanup skipped:",
      err instanceof Error ? err.message : err
    )
  }
}
