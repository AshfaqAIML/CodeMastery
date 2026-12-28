/**
 * Offline content audit for the canonical Machine Learning course.
 *
 * Checks the chapter/lesson inventory, IDs, status metadata, lesson order,
 * chapter-to-lesson links, and local image references. No database required.
 *
 * Run with: bun run content:audit:machine-learning
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, join, resolve } from "node:path"

const ROOT = process.cwd()
const COURSE = join(ROOT, "courses", "artificial-intelligence", "machine-learning")
const CHAPTERS = join(COURSE, "chapters")
const EXPECTED_CHAPTERS = 12
const EXPECTED_LESSONS = 48
const EXPECTED_PUBLISHED = 4
const EXPECTED_COMPLETED = 44

type Metadata = Record<string, string>

function parseFrontmatter(markdown: string, file: string): Metadata {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) throw new Error(file + ": missing YAML frontmatter.")
  const metadata: Metadata = {}
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue
    let value = pair[2].trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) value = value.slice(1, -1)
    metadata[pair[1]] = value
  }
  return metadata
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

function checkLocalImages(markdown: string, lessonFile: string): string[] {
  const missing: string[] = []
  const imagePattern = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g
  for (const match of markdown.matchAll(imagePattern)) {
    const target = match[1]
    if (/^(?:https?:|data:|\/\/)/i.test(target) || target.startsWith("#")) continue
    const imagePath = resolve(dirname(lessonFile), target)
    if (!existsSync(imagePath)) missing.push(target)
  }
  return missing
}

function main(): void {
  assert(existsSync(COURSE), "Canonical Machine Learning course directory is missing.")
  assert(existsSync(CHAPTERS), "Machine Learning chapters directory is missing.")
  assert(existsSync(join(COURSE, "README.md")), "Course README is missing.")
  assert(existsSync(join(COURSE, "chapter_outline.md")), "Definitive chapter outline is missing.")
  assert(
    existsSync(join(ROOT, "content", "artificial-intelligence", "machine-learning", "seed.ts")),
    "Machine Learning publication seed is missing."
  )

  const chapterDirs = readdirSync(CHAPTERS)
    .filter((name) => /^\d{2}-/.test(name) && statSync(join(CHAPTERS, name)).isDirectory())
    .sort()

  assert(
    chapterDirs.length === EXPECTED_CHAPTERS,
    `Expected ${EXPECTED_CHAPTERS} chapter directories; found ${chapterDirs.length}.`
  )

  const lessonIds = new Set<string>()
  const lessonPaths = new Set<string>()
  const statusCounts: Record<string, number> = {}
  const problems: string[] = []
  let lessonCount = 0
  let imageCount = 0

  for (const [chapterIndex, chapterDir] of chapterDirs.entries()) {
    const chapterNumber = chapterIndex + 1
    const paddedChapter = String(chapterNumber).padStart(2, "0")
    const chapterFile = join(CHAPTERS, chapterDir, chapterDir + ".md")

    assert(existsSync(chapterFile), `Chapter ${chapterNumber}: missing ${chapterDir}.md.`)

    const chapterSource = readFileSync(chapterFile, "utf8")
    const chapterMeta = parseFrontmatter(chapterSource, chapterFile)

    assert(chapterMeta.chapter_id === `MACHINE-LEARNING-CH${paddedChapter}`,
      chapterFile + ": chapter_id does not match its directory/order.")
    assert(chapterMeta.course_id === "MACHINE-LEARNING",
      chapterFile + ": course_id must be MACHINE-LEARNING.")
    assert(chapterMeta.status === "completed",
      chapterFile + ": chapter manuscript status must be completed.")
    assert(Number(chapterMeta.order) === chapterNumber,
      chapterFile + ": chapter order does not match its sequence.")

    const links = [...chapterSource.matchAll(/\[([^\]]+)\]\(\.\/lessons\/([^\s)]+\.md)\)/g)]
    assert(links.length > 0, chapterFile + ": no lesson links found.")

    for (const [lessonIndex, link] of links.entries()) {
      const expectedOrder = lessonIndex + 1
      const linkedTitle = link[1]
      const lessonName = link[2]
      const lessonFile = join(dirname(chapterFile), "lessons", lessonName)
      const normalizedPath = resolve(lessonFile)

      assert(existsSync(lessonFile), chapterFile + ": linked lesson is missing: " + lessonName)
      assert(!lessonPaths.has(normalizedPath), "Lesson file is linked more than once: " + lessonFile)
      lessonPaths.add(normalizedPath)

      const lessonSource = readFileSync(lessonFile, "utf8")
      const lessonMeta = parseFrontmatter(lessonSource, lessonFile)
      const expectedLessonId = `MACHINE-LEARNING-CH${paddedChapter}-L${String(expectedOrder).padStart(2, "0")}`

      assert(lessonMeta.course_id === "MACHINE-LEARNING",
        lessonFile + ": course_id mismatch.")
      assert(lessonMeta.chapter_id === `MACHINE-LEARNING-CH${paddedChapter}`,
        lessonFile + ": chapter_id mismatch.")
      assert(lessonMeta.lesson_id === expectedLessonId,
        lessonFile + `: expected lesson_id ${expectedLessonId}.`)
      assert(lessonMeta.title === linkedTitle,
        lessonFile + `: frontmatter title "${lessonMeta.title}" does not match chapter link "${linkedTitle}".`)
      assert(Number(lessonMeta.order) === expectedOrder,
        lessonFile + ": lesson order does not match its position in the chapter.")

      const status = lessonMeta.status
      assert(status === "published" || status === "completed",
        lessonFile + `: unsupported lesson status "${status}".`)
      assert(!lessonIds.has(lessonMeta.lesson_id), "Duplicate lesson ID: " + lessonMeta.lesson_id)
      lessonIds.add(lessonMeta.lesson_id)
      statusCounts[status] = (statusCounts[status] ?? 0) + 1
      lessonCount++

      const missingImages = checkLocalImages(lessonSource, lessonFile)
      imageCount += [...lessonSource.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].length
      for (const missing of missingImages) {
        problems.push(`${lessonFile}: missing image asset ${missing}`)
      }
    }
  }

  assert(lessonCount === EXPECTED_LESSONS,
    `Expected ${EXPECTED_LESSONS} lessons; found ${lessonCount}.`)
  assert(statusCounts.published === EXPECTED_PUBLISHED,
    `Expected ${EXPECTED_PUBLISHED} published introductions; found ${statusCounts.published ?? 0}.`)
  assert(statusCounts.completed === EXPECTED_COMPLETED,
    `Expected ${EXPECTED_COMPLETED} completed manuscripts; found ${statusCounts.completed ?? 0}.`)
  assert(!statusCounts.planned, "A planned lesson remains in the completed course inventory.")
  assert(problems.length === 0, problems.join("\n"))

  const outline = readFileSync(join(COURSE, "chapter_outline.md"), "utf8")
  const outlinedChapters = [...outline.matchAll(/^### Chapter \d+ — /gm)].length
  assert(outlinedChapters === EXPECTED_CHAPTERS,
    `Chapter outline lists ${outlinedChapters} chapters; expected ${EXPECTED_CHAPTERS}.`)

  console.log("Machine Learning canonical content audit passed.")
  console.log({
    chapters: chapterDirs.length,
    lessons: lessonCount,
    publishedIntroductions: statusCounts.published,
    completedManuscripts: statusCounts.completed,
    plannedLessons: statusCounts.planned ?? 0,
    uniqueLessonIds: lessonIds.size,
    linkedImageReferences: imageCount,
  })
}

try {
  main()
} catch (error) {
  console.error("Machine Learning content audit failed:")
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
}
