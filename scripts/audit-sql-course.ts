import { existsSync, readFileSync, readdirSync } from "node:fs"
import { dirname, relative, resolve } from "node:path"

const ROOT=resolve(import.meta.dir,"..")
const COURSE=resolve(ROOT,"courses/data-science/sql")
const CHAPTERS=resolve(COURSE,"chapters")
const EXPECTED_PUBLISHED=new Set(["select-and-where","joins","aggregations"])
const issues:string[]=[]
let lessonCount=0,publishedCount=0,completedCount=0,imageCount=0,svgCount=0
function parseFrontmatter(source:string):{meta:Record<string,string>;body:string}{
 const match=source.match(/^---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/)
 if(!match)return{meta:{},body:source}
 const meta:Record<string,string>={}
 for(const line of match[1].split("\n")){
  const pair=line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
  if(!pair)continue
  let value=pair[2].trim()
  if((value.startsWith('"')&&value.endsWith('"'))||(value.startsWith("'")&&value.endsWith("'")))value=value.slice(1,-1)
  meta[pair[1]]=value
 }
 return{meta,body:source.slice(match[0].length)}
}
function checkFences(source:string,file:string){
 let active:{ch:string;size:number}|null=null
 for(const line of source.split("\n")){
  const marker=line.match(/^\s*(\x60{3,}|~{3,})/)
  if(!marker)continue
  if(!active)active={ch:marker[1][0],size:marker[1].length}
  else if(marker[1][0]===active.ch&&marker[1].length>=active.size)active=null
 }
 if(active)issues.push(relative(ROOT,file)+" has an unclosed code fence")
}
function checkTarget(file:string,target:string){
 if(/^(https?:|mailto:|data:|#)/i.test(target))return
 const local=decodeURIComponent(target.split(/[?#]/,1)[0])
 if(!local)return
 const absolute=local.startsWith("/")?resolve(ROOT,"."+local):resolve(dirname(file),local)
 if(!existsSync(absolute)){issues.push(relative(ROOT,file)+" has missing local target: "+target);return}
 if(local.toLowerCase().endsWith(".svg")){
  svgCount++
  const svg=readFileSync(absolute,"utf8").trim()
  if(!/<svg\b/i.test(svg)||!/<title\b[^>]*>[\s\S]*?<\/title>/i.test(svg)||!/<desc\b[^>]*>[\s\S]*?<\/desc>/i.test(svg)||!/<\/svg>\s*$/i.test(svg)){
   issues.push(relative(ROOT,absolute)+" has invalid SVG structure/title/description")
  }
 }
}
if(!existsSync(CHAPTERS))issues.push("chapters/ directory is missing")
const dirs=existsSync(CHAPTERS)?readdirSync(CHAPTERS,{withFileTypes:true}).filter(x=>x.isDirectory()&&/^\d{2}-/.test(x.name)).map(x=>x.name).sort():[]
if(dirs.length!==23)issues.push("Expected 23 materialised chapter directories; found "+dirs.length)
const titles=new Set<string>()
for(let ci=0;ci<dirs.length;ci++){
 const dir=dirs[ci],chapterNo=ci+1,chapterFile=resolve(CHAPTERS,dir,dir+".md")
 if(!existsSync(chapterFile)){issues.push("Missing chapter overview: "+relative(ROOT,chapterFile));continue}
 const chapterRaw=readFileSync(chapterFile,"utf8"),chapter=parseFrontmatter(chapterRaw)
 const chapterId="SQL-CH"+String(chapterNo).padStart(2,"0")
 if(chapter.meta.chapter_id!==chapterId||chapter.meta.course_id!=="SQL"||(chapterNo===23?chapter.meta.status!=="review":chapter.meta.status!=="completed"))issues.push(dir+" has incorrect chapter metadata/status")
 const lessonDir=resolve(CHAPTERS,dir,"lessons")
 if(!existsSync(lessonDir)){issues.push(dir+" has no lessons directory");continue}
 const lessonFiles=readdirSync(lessonDir).filter(x=>x.endsWith(".md")).sort()
 const linked=[...chapter.body.matchAll(/\]\(\.\/lessons\/([^)]+\.md)\)/g)].map(x=>x[1])
 if(linked.length!==lessonFiles.length)issues.push(dir+" overview links "+linked.length+" lessons but folder contains "+lessonFiles.length)
 for(const name of linked)if(!existsSync(resolve(lessonDir,name)))issues.push(dir+" links missing lesson "+name)
 for(let li=0;li<lessonFiles.length;li++){
  const file=resolve(lessonDir,lessonFiles[li]),raw=readFileSync(file,"utf8"),lesson=parseFrontmatter(raw)
  const lessonId=chapterId+"-L"+String(li+1).padStart(2,"0")
  if(lesson.meta.lesson_id!==lessonId||lesson.meta.course_id!=="SQL"||lesson.meta.chapter_id!==chapterId||Number(lesson.meta.order)!==li+1)issues.push(relative(ROOT,file)+" has incorrect lesson identity/order")
  const h1=lesson.body.match(/^#\s+(.+)$/m)?.[1]
  if(lesson.meta.status==="completed"&&lesson.meta.title!==h1)issues.push(relative(ROOT,file)+" frontmatter title does not match H1")
  if(titles.has(lesson.meta.title))issues.push("Duplicate lesson title: "+lesson.meta.title)
  titles.add(lesson.meta.title)
  if(lesson.meta.status==="published"){
   publishedCount++
   if(lesson.meta.published!=="true"||!EXPECTED_PUBLISHED.has(lesson.meta.original_slug))issues.push(relative(ROOT,file)+" is not a valid preserved published lesson")
  }else if(lesson.meta.status==="completed"){
   completedCount++
   if(lesson.meta.original_slug)issues.push(relative(ROOT,file)+" has an unexpected original_slug")
  }else issues.push(relative(ROOT,file)+" has invalid status "+lesson.meta.status)
  if(/(TODO|TBD|FIXME|XXX|lorem ipsum|fill in later|write this lesson)/i.test(lesson.body))issues.push(relative(ROOT,file)+" contains a placeholder marker")
  if(lesson.meta.status==="completed"&&lesson.body.replace(/(\x60{3,}|~{3,})[\s\S]*?\1/g," ").split(/\s+/).filter(Boolean).length<750)issues.push(relative(ROOT,file)+" is below the 750-word release floor")
  if(lesson.meta.status==="completed"&&(!/^## Learning Objectives$/m.test(lesson.body)||!/^## Prerequisites$/m.test(lesson.body)))issues.push(relative(ROOT,file)+" is missing objectives or prerequisites")
  checkFences(raw,file)
  for(const match of raw.matchAll(/!\[([^\]]*)\]\(([^)]+)\)/g)){
   imageCount++
   if(!match[1].trim())issues.push(relative(ROOT,file)+" has an image without alt text")
   checkTarget(file,match[2])
  }
  const prose=raw.replace(/^\s*(\x60{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm," ")
  for(const match of prose.matchAll(/(?<!!)\[[^\]]+\]\(([^)]+)\)/g))checkTarget(file,match[1])
  lessonCount++
 }
}
if(lessonCount!==92)issues.push("Expected 92 materialised lessons; found "+lessonCount)
if(publishedCount!==3)issues.push("Expected 3 published introductions; found "+publishedCount)
if(completedCount!==89)issues.push("Expected 89 completed manuscripts; found "+completedCount)
const seed=readFileSync(resolve(ROOT,"content/data-science/sql/seed.ts"),"utf8")
if((seed.match(/"slug": "chapter-\d{2}"/g)||[]).length!==12)issues.push("Publication seed must statically declare 12 modules")
if((seed.match(/"sourcePath":/g)||[]).length!==44)issues.push("Publication seed must statically map 44 canonical lesson files")
if((seed.match(/"legacySlug":/g)||[]).length!==3)issues.push("Publication seed must preserve exactly 3 legacy introductions")
for(const match of seed.matchAll(/"sourcePath":\s*"([^"]+)"/g)){
 if(!existsSync(resolve(ROOT,match[1])))issues.push("Missing canonical lesson source: "+match[1])
}
const config=JSON.parse(readFileSync(resolve(ROOT,"content/data-science/sql/course.json"),"utf8"))
if(config.course?.slug!=="sql"||config.course?.status!=="COMPLETE"||config.sourceType!=="canonical-markdown")issues.push("course.json does not declare the SQL canonical Markdown adapter")
console.log("SQL course audit",{materialisedChapters:dirs.length,syllabusChapters:23,lessons:lessonCount,publishedLessons:publishedCount,completedManuscripts:completedCount,inProgressChapters:0,reviewChapters:1,plannedChapters:0,plannedLessons:0,images:imageCount,svgAssets:svgCount})
if(issues.length){for(const issue of issues)console.error("FAIL:",issue);process.exitCode=1}
else console.log("PASS: 23 materialised chapters, 92 lessons, 3 preserved introductions, 89 completed manuscripts, and local assets are consistent. Chapter 23 is in review pending PostgreSQL runtime verification.")
