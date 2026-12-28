/**
 * Offline publication audit for Git, GitHub & Developer Tools.
 *
 * Checks the 10-chapter / 39-lesson manuscript, IDs, ordering, status metadata,
 * chapter links, SVG references and the canonical-Markdown publication adapter.
 * No database connection is required.
 *
 * Run with: bun run content:audit:git-github
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { dirname, join, resolve } from "node:path"

const ROOT = process.cwd()
const COURSE = join(ROOT,"courses","software-engineering","git-github-and-developer-tools")
const CHAPTERS = join(COURSE,"chapters")
const ADAPTER = join(ROOT,"content","software-engineering","git-github-and-developer-tools")
const EXPECTED_CHAPTERS = 10
const EXPECTED_LESSONS = 39
const EXPECTED_PUBLISHED = 1
const EXPECTED_COMPLETED = 38
const COURSE_ID = "GIT-GITHUB-AND-DEVELOPER-TOOLS"

type Metadata = Record<string,string>

function parseFrontmatter(markdown: string, file: string): Metadata {
  const match = markdown.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
  if (!match) throw new Error(file + ": missing YAML frontmatter.")
  const metadata: Metadata = {}
  for (const line of match[1].split("\n")) {
    const pair = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (!pair) continue
    let value = pair[2].trim()
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1,-1)
    }
    metadata[pair[1]] = value
  }
  return metadata
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

function checkLocalImages(markdown: string, lessonFile: string): string[] {
  const missing: string[] = []
  const pattern = /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g
  for (const match of markdown.matchAll(pattern)) {
    const target = match[1]
    if (/^(?:https?:|data:|\/\/)/i.test(target) || target.startsWith("#")) continue
    const imagePath = resolve(dirname(lessonFile),target)
    if (!existsSync(imagePath)) missing.push(target)
  }
  return missing
}

function main(): void {
  assert(existsSync(COURSE),"Canonical Git course directory is missing.")
  assert(existsSync(CHAPTERS),"Git course chapters directory is missing.")
  for (const file of ["README.md","chapter_outline.md"]) {
    assert(existsSync(join(COURSE,file)),"Missing canonical course file: " + file)
  }
  for (const file of ["README.md","course.json","seed.ts"]) {
    assert(existsSync(join(ADAPTER,file)),"Missing publication adapter file: " + file)
  }

  const chapterDirs = readdirSync(CHAPTERS)
    .filter(name => /^\d{2}-/.test(name) && statSync(join(CHAPTERS,name)).isDirectory())
    .sort()
  assert(chapterDirs.length===EXPECTED_CHAPTERS,
    "Expected " + EXPECTED_CHAPTERS + " chapter directories; found " + chapterDirs.length + ".")

  const lessonIds = new Set<string>()
  const statusCounts: Record<string,number> = {}
  const problems: string[] = []
  const sourcePaths = new Set<string>()
  let lessonCount=0
  let imageCount=0
  let svgCount=0

  for (const [chapterIndex,chapterDir] of chapterDirs.entries()) {
    const chapterNumber=chapterIndex+1
    const padded=String(chapterNumber).padStart(2,"0")
    const chapterPath=join(CHAPTERS,chapterDir,chapterDir+".md")
    assert(existsSync(chapterPath),"Chapter " + chapterNumber + ": missing chapter overview.")
    const chapterSource=readFileSync(chapterPath,"utf8")
    const chapterMeta=parseFrontmatter(chapterSource,chapterPath)
    assert(chapterMeta.chapter_id===COURSE_ID+"-CH"+padded,chapterPath+": chapter_id mismatch.")
    assert(chapterMeta.course_id===COURSE_ID,chapterPath+": course_id mismatch.")
    assert(chapterMeta.status==="completed",chapterPath+": chapter status must be completed.")
    assert(Number(chapterMeta.order)===chapterNumber,chapterPath+": chapter order mismatch.")

    const lessonLinks=[...chapterSource.matchAll(/\[([^\]]+)\]\(\.\/lessons\/([^\s)]+\.md)\)/g)]
    assert(lessonLinks.length>0,chapterPath+": no lesson links found.")
    const lessonsDir=join(dirname(chapterPath),"lessons")

    for (const [lessonIndex,link] of lessonLinks.entries()) {
      const expectedOrder=lessonIndex+1
      const linkedTitle=link[1]
      const lessonName=link[2]
      const lessonPath=join(lessonsDir,lessonName)
      assert(existsSync(lessonPath),chapterPath+": broken lesson link " + lessonName)
      const source=readFileSync(lessonPath,"utf8")
      const meta=parseFrontmatter(source,lessonPath)
      const expectedId=COURSE_ID+"-CH"+padded+"-L"+String(expectedOrder).padStart(2,"0")
      assert(meta.course_id===COURSE_ID,lessonPath+": course_id mismatch.")
      assert(meta.chapter_id===COURSE_ID+"-CH"+padded,lessonPath+": chapter_id mismatch.")
      assert(meta.lesson_id===expectedId,lessonPath+": expected lesson_id " + expectedId + ".")
      assert(meta.title===linkedTitle,lessonPath+": frontmatter title does not match chapter link.")
      assert(Number(meta.order)===expectedOrder,lessonPath+": lesson order mismatch.")
      assert(meta.status==="published" || meta.status==="completed",
        lessonPath+": unsupported status " + meta.status + ".")
      if (meta.lesson_id===COURSE_ID+"-CH01-L01") {
        assert(meta.status==="published",lessonPath+": the original introduction must remain published.")
      } else {
        assert(meta.status==="completed",lessonPath+": non-legacy lesson must be completed.")
      }
      assert(!lessonIds.has(meta.lesson_id),"Duplicate lesson ID: " + meta.lesson_id)
      lessonIds.add(meta.lesson_id)
      statusCounts[meta.status]=(statusCounts[meta.status]??0)+1
      lessonCount++

      const missingImages=checkLocalImages(source,lessonPath)
      imageCount += [...source.matchAll(/!\[[^\]]*\]\(([^)\s]+)/g)].length
      for (const image of missingImages) problems.push(lessonPath+": missing image " + image)
    }

    for (const name of readdirSync(lessonsDir)) {
      if (name.toLowerCase().endsWith(".svg")) svgCount++
    }
  }

  assert(lessonCount===EXPECTED_LESSONS,"Expected 39 lessons; found " + lessonCount + ".")
  assert(statusCounts.published===EXPECTED_PUBLISHED,"Expected 1 published introduction; found " + (statusCounts.published??0) + ".")
  assert(statusCounts.completed===EXPECTED_COMPLETED,"Expected 38 completed manuscripts; found " + (statusCounts.completed??0) + ".")
  assert(!statusCounts.planned,"A planned lesson remains in the course.")
  assert(problems.length===0,problems.join("\n"))

  const outline=readFileSync(join(COURSE,"chapter_outline.md"),"utf8")
  const outlinedChapters=[...outline.matchAll(/^### Chapter \d+ — /gm)].length
  assert(outlinedChapters===EXPECTED_CHAPTERS,"Chapter outline lists " + outlinedChapters + " chapters.")

  const seed=readFileSync(join(ADAPTER,"seed.ts"),"utf8")
  const seedSourcePaths=[...seed.matchAll(/"sourcePath":\s*"([^"]+)"/g)].map(match=>match[1])
  assert(seedSourcePaths.length===EXPECTED_COMPLETED,
    "Seed must map exactly 38 completed Markdown lessons; found " + seedSourcePaths.length + ".")
  for (const sourcePath of seedSourcePaths) {
    assert(existsSync(join(ROOT,sourcePath)),"Seed references a missing source file: " + sourcePath)
    sourcePaths.add(sourcePath)
  }
  assert(seed.includes("introduction-to-git-github-and-developer-tools"),
    "Seed must preserve the original live introduction slug.")

  const config=JSON.parse(readFileSync(join(ADAPTER,"course.json"),"utf8"))
  assert(config.course.slug==="git-github-and-developer-tools","Publication course slug mismatch.")
  assert(config.domain==="software-engineering","Publication domain mismatch.")
  assert(config.course.status==="COMPLETE","Publication course config must describe a complete authored course.")

  console.log("Git, GitHub & Developer Tools canonical content audit passed.")
  console.log({
    chapters:chapterDirs.length,
    lessons:lessonCount,
    publishedIntroductions:statusCounts.published,
    completedManuscripts:statusCounts.completed,
    plannedLessons:statusCounts.planned??0,
    uniqueLessonIds:lessonIds.size,
    linkedImageReferences:imageCount,
    svgAssets:svgCount,
    adapterSourcePaths:sourcePaths.size
  })
}

try {
  main()
} catch (error) {
  console.error("Git, GitHub & Developer Tools content audit failed:")
  console.error(error instanceof Error ? error.message : error)
  process.exitCode=1
}
