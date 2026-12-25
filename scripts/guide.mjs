import {execFileSync} from "node:child_process"
import {readFileSync, writeFileSync, mkdirSync} from "node:fs"
import {dirname} from "node:path"

function build({tracks,lessons},files,read){
 const out={},ids=Object.keys(tracks),ordered=lessons.slice().sort((a,b)=>a.week-b.week)
 const num=n=>String(n).padStart(2,"0")
 const url=p=>p.split("/").map(s=>encodeURIComponent(s).replaceAll("(","%28").replaceAll(")","%29")).join("/")
 const link=(label,path)=>`[${label}](${url(path)})`
 const trackPath=k=>k==="ai"?"NetSuite AI Features/README.md":`tracks/${k}.md`
 const seen=new Set()
 for(const r of ordered){
  if(!Number.isInteger(r.week)||r.week<1||seen.has(r.week)||seen.has(r.folder)||!ids.includes(r.track)||!r.title||/[|[\]\n]/.test(r.title)||r.folder.split("/").some(s=>!s||s===".."||s==="."||s===".git")||!files.includes(r.folder+"/README.md"))throw Error("Check lesson "+r.week)
  seen.add(r.week);seen.add(r.folder)
  r.docs=files.filter(p=>p.startsWith(r.folder+"/")&&/\.(docx|pdf)$/i.test(p)).sort()
 }
 const resources=(r,up)=>r.docs.map((p,i)=>{let ext=p.split(".").pop().toUpperCase(),group=r.docs.filter(x=>x.toUpperCase().endsWith("."+ext));return link(ext+(group.length>1?" "+(group.indexOf(p)+1):""),up+p)}).join(" · ")||"Online"
 const lesson=(r,up)=>link(r.title,up+r.folder+"/README.md")
 const table=(rows,up)=>["| Week | Read the lesson | Resources |","| :-- | :-- | :-- |",...rows.map(r=>`| ${num(r.week)} | ${lesson(r,up)} | ${resources(r,up)} |`)].join("\n")
 const section=(p,id,body)=>{
  const s=out[p]??read(p),a=`<!-- ${id}:start -->`,b=`<!-- ${id}:end -->`
  if(!s.includes(a)||!s.includes(b))throw Error("Missing "+id+" in "+p)
  out[p]=s.slice(0,s.indexOf(a)+a.length)+"\n\n"+body+"\n\n"+s.slice(s.indexOf(b))
 }
 const last=ordered.at(-1)
 const counts=ext=>ordered.flatMap(x=>x.docs).filter(p=>p.toLowerCase().endsWith(ext)).length
 section("README.md","summary",`**${ordered.length} lessons** &nbsp; / &nbsp; **${ids.length} tracks** &nbsp; / &nbsp; **${counts(".docx")} Word files** &nbsp; / &nbsp; **${counts(".pdf")} PDFs**\n\nLatest · Week ${num(last.week)} &nbsp; → &nbsp; ${lesson(last,"")}`)
 let cards=["| Topic | Explore | Lessons |","| :-- | :-- | --: |"],index=[]
 for(const k of ids){
  if(!/^[a-z0-9-]+$/.test(k))throw Error("Invalid track "+k)
  const [label,desc,color]=tracks[k],rows=ordered.filter(x=>x.track===k),path=trackPath(k)
  if(!/^#[a-f0-9]{6}$/i.test(color)||!rows.length)throw Error("Check track "+k)
  cards.push(`| **${link(label,path)}** | ${desc} | ${rows.length} |`)
  index.push(`<details>\n<summary><strong>${label} · ${rows.length} lessons</strong></summary>\n\n${table(rows,"")}\n\n</details>`)
  const xml=label.replaceAll("&","&amp;").replaceAll("<","&lt;")
  out[`assets/guide/${k}.svg`]=`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="96" viewBox="0 0 1000 96">
<rect width="1000" height="96" rx="14" fill="#091b36"/>
<path d="M24 22v52" stroke="${color}" stroke-width="5"/>
<text x="48" y="59" font-family="Arial,sans-serif" font-weight="bold" font-size="32" fill="white">${xml}</text>
${[0,1,2,3,4].map(i=>`<path d="M${710+i*40} 21l52 27 -52 27" fill="none" stroke="${color}" stroke-width="7" opacity="${(i+1)/5}"/>`).join("")}
</svg>\n`
  const hub=`![${label}](../assets/guide/${k}.svg)\n\n[All tracks](../README.md) · [Chronological index](../resources/weeks.md) · [Glossary](../resources/glossary.md)\n\n${desc}\n\n${table(rows,"../")}`
  if(k==="ai")section(path,"ai",hub)
  else out[path]=hub+"\n"
 }
 section("README.md","tracks",cards.join("\n"))
 section("README.md","index",index.join("\n\n"))
 out["resources/weeks.md"]="# All weeks\n\n[Browse by topic](../README.md) · [Add a lesson](contributing.md)\n\n"+table(ordered,"../")+"\n"
 for(const [i,r] of ordered.entries()){
  const p=r.folder+"/README.md",up="../".repeat(r.folder.split("/").length)
  let s=read(p)
  if(!s.includes("<!-- guide:start -->"))s="<!-- guide:start -->\n<!-- guide:end -->\n\n"+s.trimEnd()+"\n\n<!-- trail:start -->\n<!-- trail:end -->\n"
  out[p]=s
  const nav=`[All tracks](${up}README.md) &nbsp; / &nbsp; ${link(tracks[r.track][0],up+trackPath(r.track))} &nbsp; / &nbsp; **Week ${num(r.week)}**`
  section(p,"guide",`![${tracks[r.track][0]}](${up}assets/guide/${r.track}.svg)\n\n${nav}\n\n${resources(r,up)} · [Glossary](${up}resources/glossary.md)`)
  const trail=[i?"← "+lesson(ordered[i-1],up):"",`[All weeks](${up}resources/weeks.md)`,ordered[i+1]?lesson(ordered[i+1],up)+" →":""].filter(Boolean)
  section(p,"trail","---\n\n"+trail.join(" &nbsp; · &nbsp; "))
 }
 return out
}

function validate(paths,read){
 const files=new Set(paths),errors=[]
 let count=0
 for(const path of paths.filter(p=>p.endsWith(".md"))){
  const src=read(path).replace(/```[\s\S]*?```/g,"")
  for(const [,dest] of src.matchAll(/\]\(([^)\n]+)\)/g)){
   if(/^(?:https?:|mailto:|#)/i.test(dest))continue
   const parts=path.split("/").slice(0,-1)
   for(const x of decodeURIComponent(dest.split("#")[0]).split("/")){
    if(x===".."){if(!parts.length)errors.push(path+" escapes repo");parts.pop()}
    else if(x&&x!==".")parts.push(x)
   }
   let target=parts.join("/")
   if(!files.has(target)&&!files.has(target+"/README.md"))errors.push(path+" -> "+dest)
   count++
  }
 }
 if(errors.length)throw Error(errors.join("\n"))
 return count
}

const read=p=>readFileSync(p,"utf8")
const files=execFileSync("git",["ls-files","-z"],{encoding:"utf8"}).split("\0").filter(Boolean)
const catalog=JSON.parse(read("catalog.json"))
const output=build(catalog,files,read)
const paths=[...new Set([...files,...Object.keys(output)])]
const n=validate(paths,p=>output[p]??read(p))
const changes=Object.keys(output).filter(p=>!files.includes(p)||output[p]!==read(p))
console.log(n,"local references checked,",changes.length,"files need rebuilding")
if(process.argv.includes("--check")){
 if(changes.length)throw Error("Run node scripts/guide.mjs and stage generated files: "+changes.join(", "))
}else{
 for(const p of changes){
  mkdirSync(dirname(p),{recursive:true})
  writeFileSync(p,output[p])
 }
}
