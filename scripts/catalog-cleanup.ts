/**
 * catalog-cleanup.ts — manual runner for the retired-stub cleanup.
 *
 * Brings an existing database in line with the repository after the five
 * COMING_SOON stub subjects were retired (see content/catalog.md):
 * learning-path steps are rewired to the real replacement courses, the
 * stubs' quizzes and all their cascading rows are deleted.
 *
 * This runs automatically once per environment on the first server cold
 * start (src/instrumentation.ts). Use this script to run it by hand,
 * e.g. against a local database or to re-run with --force:
 *
 *   DATABASE_URL='postgresql://...' bun scripts/catalog-cleanup.ts
 *   DATABASE_URL='postgresql://...' bun scripts/catalog-cleanup.ts --force
 */
import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import "dotenv/config"
import { runCatalogCleanup, RETIRED_STUBS } from "../src/lib/catalog-cleanup"

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set — nothing to do.")
    process.exit(1)
  }
  const force = process.argv.includes("--force")
  console.log(
    `🧹 Catalog cleanup — retired stubs: ${RETIRED_STUBS.map((s) => s.slug).join(", ")}${force ? " (force)" : ""}`
  )
  const db = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  })
  try {
    const result = await runCatalogCleanup(db, { force })
    if (result.skipped) {
      console.log(`   ${result.reason} — use --force to run again.`)
      return
    }
    console.log(`   learning-path steps rewired: ${result.stepsRewired}`)
    for (const o of result.outcomes) {
      const bits = [`present=${o.present}`, `removed=${o.removed}`, `quizzesDeleted=${o.quizzesDeleted}`]
      if (o.error) bits.push(`error=${o.error}`)
      console.log(`   ${o.slug.padEnd(22)} ${bits.join(" ")}`)
    }
    console.log(result.guardSet ? "   guard set — cleanup complete." : "   guard NOT set — will retry on next cold start.")
  } finally {
    await db.$disconnect()
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
