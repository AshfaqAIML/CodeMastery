import { existsSync, readdirSync, readFileSync } from "node:fs"
import { basename, dirname, relative, resolve } from "node:path"

const ROOT = resolve(import.meta.dir, "..")
const COURSE = resolve(ROOT, "courses/computer-science/data-structures")
const CHAPTERS = resolve(COURSE, "chapters")
const EXPECTED_PUBLISHED = new Set(["arrays", "linked-lists", "stacks-and-queues", "trees"])
const issues: string[] = []
const warnings: string[] = []
const seenLessonIds = new Set<string>()
let lessonCount = 0
let publishedCount = 0
let completedCount = 0
let imageCount = 0
let svgAssetCount = 0
let totalWords = 0
const belowGuideline: string[] = []

function parseFrontmatter(source: string): { meta: Record<string, string>; body: string } {
  const match = source.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) return { meta: {}, body: source }
  const meta: Record<string, string> = {}
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue
    let value = pair[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1)
    }
    meta[pair[1]] = value
  }
  return { meta, body: source.slice(match[0].length) }
}

function countWords(markdown: string): number {
  const withoutFences = markdown.replace(/^\s*(\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm, " ")
  const withoutImages = withoutFences.replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
  return withoutImages.replace(/[#>*_~|]/g, " ").split(/\s+/).filter(Boolean).length
}

function checkFences(source: string, file: string) {
  let active: { character: string; length: number } | null = null
  for (const line of source.split("\n")) {
    const match = line.match(/^\s*(\x60{3,}|~{3,})/)
    if (!match) continue
    const marker = match[1]
    if (!active) active = { character: marker[0], length: marker.length }
    else if (marker[0] === active.character && marker.length >= active.length) active = null
  }
  if (active) issues.push(relative(ROOT, file) + " has an unclosed fenced code block")
}

function checkLocalTarget(file: string, target: string, kind: "image" | "link") {
  if (/^(https?:|mailto:|data:|#)/i.test(target)) return
  const pathOnly = target.split(/[?#]/, 1)[0]
  if (!pathOnly) return
  const absolute = pathOnly.startsWith("/")
    ? resolve(ROOT, "." + pathOnly)
    : resolve(dirname(file), pathOnly)
  const rel = relative(ROOT, absolute)
  if (rel.startsWith("..")) {
    issues.push(relative(ROOT, file) + " has a " + kind + " outside the repository: " + target)
    return
  }
  if (!existsSync(absolute)) {
    issues.push(relative(ROOT, file) + " has a missing " + kind + " target: " + target)
    return
  }
  if (kind === "image" && pathOnly.toLowerCase().endsWith(".svg")) {
    svgAssetCount++
    const svg = readFileSync(absolute, "utf8").trim()
    if (!/<svg\b/i.test(svg) || !/<\/svg>\s*$/i.test(svg)) {
      issues.push(relative(ROOT, absolute) + " is not a complete SVG document")
    }
  }
}

function headingSet(body: string): Set<string> {
  return new Set([...body.matchAll(/^#{1,4}\s+(.+)$/gm)].map((m) => m[1].trim().toLowerCase()))
}

if (!existsSync(CHAPTERS)) issues.push("Canonical Data Structures chapter directory is missing")

const chapterDirs = existsSync(CHAPTERS)
  ? readdirSync(CHAPTERS, { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && /^\d{2}-/.test(entry.name))
      .map((entry) => entry.name)
      .sort()
  : []

if (chapterDirs.length !== 15) issues.push("Expected 15 authored chapter folders; found " + chapterDirs.length)

for (let chapterIndex = 0; chapterIndex < chapterDirs.length; chapterIndex++) {
  const dirName = chapterDirs[chapterIndex]
  const chapterDir = resolve(CHAPTERS, dirName)
  const chapterFile = resolve(chapterDir, basename(dirName) + ".md")
  if (!existsSync(chapterFile)) {
    issues.push("Missing chapter overview: " + relative(ROOT, chapterFile))
    continue
  }

  const chapterRaw = readFileSync(chapterFile, "utf8")
  const chapterFm = parseFrontmatter(chapterRaw)
  const chapterNumber = chapterIndex + 1
  const chapterId = "DATA-STRUCTURES-CH" + String(chapterNumber).padStart(2, "0")
  if (chapterFm.meta.course_id !== "DATA-STRUCTURES") issues.push(relative(ROOT, chapterFile) + " has incorrect course_id")
  if (chapterFm.meta.chapter_id !== chapterId) issues.push(relative(ROOT, chapterFile) + " should use chapter_id " + chapterId)
  if (chapterFm.meta.status !== "completed") issues.push(relative(ROOT, chapterFile) + " is not marked completed")

  const lessonDir = resolve(chapterDir, "lessons")
  if (!existsSync(lessonDir)) {
    issues.push("Missing lessons directory for " + dirName)
    continue
  }
  const files = readdirSync(lessonDir).filter((name) => name.endsWith(".md")).sort()
  const linked = [...chapterFm.body.matchAll(/\]\(\.\/lessons\/([^)]+\.md)\)/g)].map((m) => m[1])
  if (linked.length !== files.length) {
    issues.push(dirName + ": chapter overview links " + linked.length + " lessons but folder contains " + files.length)
  }
  for (const linkedFile of linked) {
    if (!existsSync(resolve(lessonDir, linkedFile))) issues.push(dirName + ": chapter overview references missing lesson " + linkedFile)
  }

  for (let lessonIndex = 0; lessonIndex < files.length; lessonIndex++) {
    const file = resolve(lessonDir, files[lessonIndex])
    const source = readFileSync(file, "utf8")
    const parsed = parseFrontmatter(source)
    const fm = parsed.meta
    const expectedLessonId = chapterId + "-L" + String(lessonIndex + 1).padStart(2, "0")
    const relativePath = relative(ROOT, file)

    lessonCount++
    if (!fm.lesson_id) issues.push(relativePath + " has no lesson_id")
    else {
      if (seenLessonIds.has(fm.lesson_id)) issues.push("Duplicate lesson_id: " + fm.lesson_id)
      seenLessonIds.add(fm.lesson_id)
      if (fm.lesson_id !== expectedLessonId) issues.push(relativePath + " has lesson_id " + fm.lesson_id + "; expected " + expectedLessonId)
    }
    if (fm.course_id !== "DATA-STRUCTURES") issues.push(relativePath + " has incorrect course_id")
    if (fm.chapter_id !== chapterId) issues.push(relativePath + " has incorrect chapter_id")
    if (Number(fm.order) !== lessonIndex + 1) issues.push(relativePath + " has incorrect lesson order")
    if (!fm.title) issues.push(relativePath + " has no title")

    const published = fm.status === "published"
    if (published) {
      publishedCount++
      if (!fm.original_slug || !EXPECTED_PUBLISHED.has(fm.original_slug)) {
        issues.push(relativePath + " is marked published but has no approved legacy original_slug")
      }
      if (fm.published !== "true") issues.push(relativePath + " must keep published: true")
    } else if (fm.status === "completed") {
      completedCount++
      if (fm.original_slug) issues.push(relativePath + " has an original_slug but is not a preserved published lesson")
    } else {
      issues.push(relativePath + " has unexpected status " + String(fm.status))
    }

    const words = countWords(parsed.body)
    totalWords += words
    if (!published && words < 750) belowGuideline.push(relativePath + " (" + words + " words)")
    if (/(TODO|TBD|lorem ipsum|fill in later|write this lesson)/i.test(parsed.body)) {
      issues.push(relativePath + " contains a placeholder marker")
    }
    checkFences(source, file)

    const images = [...source.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)]
    if (images.length === 0) issues.push(relativePath + " has no embedded teaching diagram")
    for (const image of images) {
      imageCount++
      if (!image[1].trim()) issues.push(relativePath + " has an image with no alt text")
      checkLocalTarget(file, image[2], "image")
    }

    const proseForLinks = source
      .replace(/^\s*(\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm, " ")
      .replace(/\x60[^\x60]+\x60/g, " ")
    const markdownLinks = [...proseForLinks.matchAll(/(?<!!)\[[^\]]+\]\(([^)]+)\)/g)]
    for (const markdownLink of markdownLinks) checkLocalTarget(file, markdownLink[1], "link")

    const headings = headingSet(parsed.body)
    const hasSummary = [...headings].some((h) => h.includes("summary") || h.includes("key takeaways"))
    const hasTerminology = [...headings].some((h) => h.includes("terminology") || h.includes("key terms") || h.includes("glossary"))
    if (!published && (!hasSummary || !hasTerminology)) {
      warnings.push(relativePath + ": review summary/key-terminology heading coverage")
    }
  }
}

if (lessonCount !== 64) issues.push("Expected 64 lesson files; found " + lessonCount)
if (publishedCount !== 4) issues.push("Expected 4 preserved published lessons; found " + publishedCount)
if (completedCount !== 60) issues.push("Expected 60 completed manuscripts; found " + completedCount)
if (seenLessonIds.size !== 64) issues.push("Expected 64 unique lesson IDs; found " + seenLessonIds.size)

const outlinePath = resolve(COURSE, "chapter_outline.md")\nconst outline = existsSync(outlinePath) ? readFileSync(outlinePath, "utf8") : ""\nif ((outline.match(/^### Chapter [0-9]+ —/gm) || []).length !== 20) issues.push("Curriculum outline must contain exactly 20 chapters")\n\nconst seedPath = resolve(ROOT, "content/computer-science/data-structures/seed.ts")
const configPath = resolve(ROOT, "content/computer-science/data-structures/course.json")
const seed = existsSync(seedPath) ? readFileSync(seedPath, "utf8") : ""
if (!seed) issues.push("Missing Data Structures publication seed")
if ((seed.match(/"slug": "chapter-\d{2}"/g) || []).length !== 15) issues.push("Publication seed does not declare 15 chapter modules")
if ((seed.match(/"sourcePath":/g) || []).length !== 60) issues.push("Publication seed must map 60 canonical lesson sources")
if ((seed.match(/"legacySlug":/g) || []).length !== 4) issues.push("Publication seed must preserve the four legacy tutorial slugs")
const sourcePaths = [...seed.matchAll(/"sourcePath":\s*"([^"]+)"/g)].map((m) => m[1])
for (const sourcePath of sourcePaths) {
  if (!existsSync(resolve(ROOT, sourcePath))) issues.push("Publication seed source missing: " + sourcePath)
}
if (!seed.includes("subjectsPart1") || !seed.includes("RAW_BASE")) issues.push("Publication seed must preserve legacy catalog content and rewrite SVG URLs")
if (!seed.includes("module.order)")) issues.push("Publication seed must attach chapter context to lesson metadata")

if (existsSync(configPath)) {
  const config = JSON.parse(readFileSync(configPath, "utf8"))
  if (config.course?.slug !== "data-structures" || config.course?.status !== "COMPLETE") {
    issues.push("course.json must declare the data-structures slug and COMPLETE content status")
  }
  if (config.sourceType !== "canonical-markdown") issues.push("course.json must declare sourceType canonical-markdown")
} else {
  issues.push("Missing Data Structures course.json")
}

if (belowGuideline.length) {
  issues.push("Completed manuscripts below the 750-word release floor: " + belowGuideline.join("; "))
}

console.log("Data Structures content audit")
console.log({
  authoredChapters: chapterDirs.length,\n  plannedCurriculumChapters: (outline.match(/^### Chapter [0-9]+ —/gm) || []).length,
  lessons: lessonCount,
  publishedLessons: publishedCount,
  completedManuscripts: completedCount,
  uniqueLessonIds: seenLessonIds.size,
  imageReferences: imageCount,
  localSvgAssetsValidated: svgAssetCount,
  averageWordsPerLesson: Math.round(totalWords / Math.max(lessonCount, 1)),
  seedChapterModules: (seed.match(/"slug": "chapter-\d{2}"/g) || []).length,
  seedCanonicalSources: sourcePaths.length,
  warnings: warnings.length,
})
for (const warning of warnings) console.warn("WARN:", warning)
if (issues.length) {
  for (const issue of issues) console.error("FAIL:", issue)
  process.exitCode = 1
} else {
  console.log("PASS: 15 authored chapters, 64 lessons, publication seed and local assets are consistent.")
}
