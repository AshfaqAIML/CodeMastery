/**
 * Read-only audit for the DBMS canonical content and publication adapter.
 * No environment variables are loaded and no database is accessed.
 * Run from repository root: bun scripts/audit-dbms-course.ts
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs"
import { join, resolve, posix } from "node:path"

const ROOT = process.cwd()
const COURSE = join(ROOT, "courses/data-science/dbms")
const SEED = join(ROOT, "content/data-science/dbms/seed.ts")
const CONFIG = join(ROOT, "content/data-science/dbms/course.json")

function readObject(source: string, marker: string): any {
  const markerIndex = source.indexOf(marker)
  if (markerIndex < 0) throw new Error("Missing static object: " + marker)
  const start = source.indexOf("{", markerIndex)
  if (start < 0) throw new Error("Object opening brace missing")
  let depth = 0
  let quote: string | null = null
  let escaped = false
  for (let i = start; i < source.length; i++) {
    const c = source[i]
    if (quote) {
      if (escaped) { escaped = false; continue }
      if (c === "\\") { escaped = true; continue }
      if (c === quote) quote = null
      continue
    }
    if (c === '"' || c === "'") { quote = c; continue }
    if (c === "{") depth++
    else if (c === "}") {
      depth--
      if (depth === 0) return eval("(" + source.slice(start, i + 1) + ")")
    }
  }
  throw new Error("Unclosed static object: " + marker)
}

function walk(dir: string): string[] {
  if (!existsSync(dir)) return []
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

function resolveImage(sourcePath: string, relative: string): string {
  return resolve(ROOT, posix.normalize(posix.join(posix.dirname(sourcePath), relative)))
}

function main() {
  const problems: string[] = []
  if (!existsSync(SEED)) throw new Error("DBMS publication seed is missing")
  const subject = readObject(readFileSync(SEED, "utf8"), "const subject")
  const config = JSON.parse(readFileSync(CONFIG, "utf8"))
  const lessons = subject.modules.flatMap((chapter: any) => chapter.tutorials)
  const full = lessons.filter((lesson: any) => Boolean(lesson.sourcePath))
  const legacy = lessons.filter((lesson: any) => Boolean(lesson.legacySlug))
  const planned = lessons.filter((lesson: any) => lesson.planned === true)
  const chapterFiles = walk(COURSE).filter(path => /chapters[\\/][^\\/]+[\\/][^\\/]+\.md$/.test(path))
  const lessonFiles = walk(COURSE).filter(path => path.split(/[\\/]/).includes("lessons") && path.endsWith(".md"))
  const svgFiles = walk(COURSE).filter(path => path.endsWith(".svg"))

  if (subject.status !== "COMING_SOON") problems.push("Subject status must remain COMING_SOON")
  if (config.course?.status !== "COMING_SOON") problems.push("course.json status must remain COMING_SOON")
  if (subject.modules.length !== 22) problems.push("Expected 22 chapter modules; found " + subject.modules.length)
  if (lessons.length !== 90) problems.push("Expected 90 lesson slots; found " + lessons.length)
  if (full.length !== 32) problems.push("Expected 32 completed Markdown sources; found " + full.length)
  if (legacy.length !== 3) problems.push("Expected 3 preserved introductions; found " + legacy.length)
  if (planned.length !== 55) problems.push("Expected 55 planned lesson slots; found " + planned.length)
  if (chapterFiles.length !== 22) problems.push("Expected 22 chapter Markdown files; found " + chapterFiles.length)
  if (lessonFiles.length !== 90) problems.push("Expected 90 lesson Markdown files; found " + lessonFiles.length)
  if (svgFiles.length !== 87) problems.push("Expected 87 SVG assets; found " + svgFiles.length)

  for (const lesson of full) {
    const path = resolve(ROOT, lesson.sourcePath)
    if (!path.startsWith(COURSE + "/") || !existsSync(path)) {
      problems.push("Missing or out-of-scope manuscript: " + lesson.sourcePath)
      continue
    }
    const markdown = readFileSync(path, "utf8")
    if (!/^status:\s*(completed|published)$/m.test(markdown)) problems.push("Source is not completed/published: " + lesson.sourcePath)
    for (const image of markdown.matchAll(/!\[[^\]]*\]\(([^)]+\.svg)\)/g)) {
      const relative = image[1]
      if (!relative.startsWith("./") && !relative.startsWith("../")) continue
      const asset = resolveImage(lesson.sourcePath, relative)
      if (!asset.startsWith(COURSE + "/") || !existsSync(asset)) problems.push("Broken/unsafe SVG reference in " + lesson.sourcePath + ": " + relative)
    }
  }

  for (const lesson of planned) {
    if (!lesson.plannedPath || !existsSync(resolve(ROOT, lesson.plannedPath))) {
      problems.push("Planned lesson Markdown missing: " + lesson.title)
      continue
    }
    const markdown = readFileSync(resolve(ROOT, lesson.plannedPath), "utf8")
    if (!/^status:\s*planned$/m.test(markdown)) problems.push("Planned Markdown status incorrect: " + lesson.title)
    if (!lesson.visual?.filename) { problems.push("Planned lesson has no visual metadata: " + lesson.title); continue }
    const chapterDir = lesson.plannedPath.split("/").slice(0, 5).join("/")
    const asset = resolve(ROOT, chapterDir, "assets", "svg", lesson.visual.filename)
    if (!existsSync(asset)) { problems.push("Planned SVG missing: " + lesson.visual.filename); continue }
    const svg = readFileSync(asset, "utf8")
    if (!/viewBox=/.test(svg) || !/<title/.test(svg) || !/<desc/.test(svg) || !/aria-labelledby=/.test(svg)) problems.push("SVG accessibility metadata missing: " + lesson.visual.filename)
    if (!markdown.includes(lesson.visual.filename)) problems.push("Lesson does not reference its SVG: " + lesson.title)
  }

  console.log("DBMS read-only content audit")
  console.log({
    chapters: subject.modules.length,
    lessonSlots: lessons.length,
    fullManuscripts: full.length,
    preservedIntroductions: legacy.length,
    plannedLessons: planned.length,
    chapterDocuments: chapterFiles.length,
    lessonMarkdownFiles: lessonFiles.length,
    svgAssets: svgFiles.length
  })
  if (problems.length) {
    for (const problem of problems) console.error("FAIL: " + problem)
    process.exitCode = 1
  } else {
    console.log("PASS: course size, status accounting, Markdown paths and SVG references verified.")
  }
}

main()
