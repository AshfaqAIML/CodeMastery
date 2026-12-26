const { PrismaClient } = require("@prisma/client")
const { PrismaPg } = require("@prisma/adapter-pg")

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL })
const db = new PrismaClient({ adapter })

// HISTORY: this script originally created a "Completed" domain and moved every
// subject with > 10 tutorials into it. That domain experiment was reverted with
// scripts/restore-domains.ts (courses keep their real domains; the empty
// "completed" domain remains in the production DB). Course statuses are now
// declared in the course seeds themselves (content/<domain>/<slug>/seed.ts), so
// this script is only a safety net: it normalizes Subject.status by the
// > 10 published tutorials rule WITHOUT touching domains.
async function main() {
  const subjects = await db.subject.findMany({ include: { _count: { select: { tutorials: true } } } })

  let completed = 0, comingSoon = 0
  for (const s of subjects) {
    const tutorialCount = s._count.tutorials
    const newStatus = tutorialCount > 10 ? "COMPLETE" : "COMING_SOON"
    if (s.status !== newStatus) {
      await db.subject.update({ where: { id: s.id }, data: { status: newStatus } })
      console.log(`  ✓ ${s.slug} → ${newStatus} (${tutorialCount} tutorials)`)
    }
    if (newStatus === "COMPLETE") completed++
    else comingSoon++
  }

  console.log(`
=== SUMMARY ===`)
  console.log(`Complete: ${completed} · Coming soon: ${comingSoon}`)
  await db.$disconnect()
}

main()
