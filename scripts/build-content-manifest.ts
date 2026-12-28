/**
 * build-content-manifest.ts — generate content/manifest.json.
 *
 * Scans:
 *   - content/<domain>/<slug>/seed.ts   (complete courses)
 *   - content/<domain>/<slug>/course.json + source/book.json (config + source presence)
 *   - prisma/seed.ts                    (domains + base-catalog subjects)
 *
 * Output: content/manifest.json — the machine-readable index of every course
 * in the repository. Run with:  bun run content:manifest
 */
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from "node:fs"
import { join, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const REPO = join(dirname(fileURLToPath(import.meta.url)), "..")

// ---------------- TS data-literal scanner (respects strings/templates/comments) ----------------
function extractBalanced(src: string, marker: string, openChar: string, closeChar: string): string | null {
  const re = new RegExp(`${marker}\\s*(?::[^=]*)?=\\s*\\${openChar}`)
  const m = re.exec(src)
  if (!m) return null
  const start = m.index + m[0].length - 1
  let depth = 0
  let state: "code" | "sq" | "dq" | "tpl" | "lc" | "bc" | "tplExpr" = "code"
  let tplDepth = 0
  let k = start
  while (k < src.length) {
    const c = src[k]
    const escaped = k > start && src[k - 1] === "\\" && (k < 2 || src[k - 2] !== "\\")
    if (state === "code") {
      if (c === "'") state = "sq"
      else if (c === '"') state = "dq"
      else if (c === "`") state = "tpl"
      else if (c === "/" && src[k + 1] === "/") { state = "lc"; k++ }
      else if (c === "/" && src[k + 1] === "*") { state = "bc"; k++ }
      else if (c === openChar) depth++
      else if (c === closeChar) { depth--; if (depth === 0) return src.slice(start, k + 1) }
    } else if (state === "sq") {
      if (c === "'" && !escaped) state = "code"
    } else if (state === "dq") {
      if (c === '"' && !escaped) state = "code"
    } else if (state === "tpl") {
      if (c === "`" && !escaped) state = "code"
      else if (c === "$" && src[k + 1] === "{" && !escaped) { state = "tplExpr"; tplDepth = 1; k++ }
    } else if (state === "tplExpr") {
      if (c === "{") tplDepth++
      else if (c === "}") { tplDepth--; if (tplDepth === 0) state = "tpl" }
    } else if (state === "lc") {
      if (c === "\n") state = "code"
    } else if (state === "bc") {
      if (c === "*" && src[k + 1] === "/") { state = "code"; k++ }
    }
    k++
  }
  return null
}

function evalData(text: string): any {
  return eval(`(${text})`)
}

function parseCourseSeed(path: string) {
  const src = readFileSync(path, "utf8")
  const body = extractBalanced(src, "const subject", "{", "}")
  if (!body) throw new Error(`no subject object in ${path}`)
  const subject = evalData(body)
  const modules = subject.modules ?? []
  return {
    slug: subject.slug,
    name: subject.name,
    tagline: subject.tagline,
    category: subject.category,
    order: subject.order,
    status: subject.status ?? "COMING_SOON",
    moduleCount: modules.length,
    tutorialCount: modules.reduce((a: number, m: any) => a + (m.tutorials ?? []).length, 0),
  }
}

// ---------------- scan content library ----------------
const CONTENT = join(REPO, "content")
const domainsSeen = new Map<string, string>()
const courses: any[] = []

for (const domain of readdirSync(CONTENT).sort()) {
  const dpath = join(CONTENT, domain)
  if (!statSync(dpath).isDirectory() || domain.startsWith("_")) continue
  for (const slug of readdirSync(dpath).sort()) {
    const cpath = join(dpath, slug)
    if (!statSync(cpath).isDirectory()) continue
    const seedPath = join(cpath, "seed.ts")
    if (!existsSync(seedPath)) continue
    const info = parseCourseSeed(seedPath)
    const rel = (p: string) => p.slice(REPO.length + 1)
    const configPath = join(cpath, "course.json")
    const courseConfig = existsSync(configPath) ? JSON.parse(readFileSync(configPath, "utf8")) : {}
    courses.push({
      ...info,
      dir: `content/${domain}/${slug}`,
      seed: rel(seedPath),
      courseConfig: existsSync(configPath) ? rel(configPath) : null,
      source: existsSync(join(cpath, "source", "book.json"))
        ? rel(join(cpath, "source", "book.json"))
        : existsSync(join(cpath, "source", "live-export.json"))
          ? rel(join(cpath, "source", "live-export.json"))
          : null,
      sourceType: courseConfig.sourceType ?? (existsSync(join(cpath, "source", "book.json"))
        ? "codverse-book"
        : existsSync(join(cpath, "source", "live-export.json"))
          ? "live-site-export"
          : "docx (not committed)"),
      readme: existsSync(join(cpath, "README.md")) ? rel(join(cpath, "README.md")) : null,
    })
  }
}

// ---------------- scan base catalog (prisma/seed.ts) ----------------
const seedSrc = readFileSync(join(REPO, "prisma", "seed.ts"), "utf8")
const domainsText = extractBalanced(seedSrc, "const domains", "[", "]")
const domains = domainsText ? evalData(domainsText) : []
const subjectsText = extractBalanced(seedSrc, "const subjects", "[", "]")
let subjects: any[] = []
if (subjectsText && /\.\.\.subjectsPart/.test(subjectsText)) {
  // Base catalog split across prisma/seed-subjects-<n>.ts data files
  // (prisma/seed.ts only spreads them; the block text lives in the data files).
  for (const f of readdirSync(join(REPO, "prisma")).sort()) {
    const m = f.match(/^seed-subjects-(\d+)\.ts$/)
    if (!m) continue
    const partSrc = readFileSync(join(REPO, "prisma", f), "utf8")
    const partText = extractBalanced(partSrc, `const subjectsPart${m[1]}`, "[", "]")
    if (!partText) throw new Error(`no subjectsPart${m[1]} array in prisma/${f}`)
    subjects.push(...evalData(partText))
  }
} else {
  subjects = subjectsText ? evalData(subjectsText) : []
}

const catalogSubjects = subjects.map((s: any) => ({
  slug: s.slug,
  name: s.name,
  category: s.category,
  order: s.order,
  moduleCount: (s.modules ?? []).length,
  tutorialCount: (s.modules ?? []).reduce((a: number, m: any) => a + (m.tutorials ?? []).length, 0),
}))

// ---------------- write manifest ----------------
const manifest = {
  version: 1,
  generatedAt: new Date().toISOString().slice(0, 10),
  description:
    "Machine-readable index of the CodeMastery content library. Complete courses live under content/<domain>/<slug>/; the base catalog (domains, stub subjects, base paths, achievements) is bootstrapped by prisma/seed.ts. Regenerate with: bun run content:manifest",
  domains: domains.map((d: any) => ({ slug: d.slug, name: d.name })),
  domainDirs: [...new Set(courses.map((c) => c.dir.split("/")[1]))],
  courseCount: courses.length,
  catalogSubjectCount: catalogSubjects.length,
  totalLessons:
    courses.reduce((a, c) => a + c.tutorialCount, 0) +
    catalogSubjects.reduce((a, s) => a + s.tutorialCount, 0),
  courses,
  catalogSubjects,
}

writeFileSync(join(CONTENT, "manifest.json"), JSON.stringify(manifest, null, 1) + "\n")
console.log(
  `content/manifest.json written: ${courses.length} courses + ${catalogSubjects.length} catalog subjects, ` +
    `${manifest.totalLessons} lessons total (courses ${courses.reduce((a, c) => a + c.tutorialCount, 0)} / catalog ${catalogSubjects.reduce((a, s) => a + s.tutorialCount, 0)})`
)
