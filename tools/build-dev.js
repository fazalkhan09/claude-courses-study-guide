// Builds the one-page developer cheat sheet from the course data files.
// Usage: node tools/build-dev.js <output-dir>
const fs = require("fs"), vm = require("vm"), path = require("path");
const dataDir = path.join(__dirname, "..", "data");
const out = process.argv[2] || path.join(__dirname, "..", "..", "dev-site");
const FULL_SITE = "https://fazalkhan09.github.io/claude-courses-study-guide/";

const ctx = { window: {} };
for (const f of fs.readdirSync(dataDir)) vm.runInNewContext(fs.readFileSync(path.join(dataDir, f), "utf8"), ctx);
const byId = Object.fromEntries(ctx.window.COURSES.map((c) => [c.id, c]));

// Topic -> [course id, module ids (null = all)]
const TOPICS = [
  { id: "api", title: "Claude API", color: "var(--build)", blurb: "Requests, conversations, prompts, evals, tool use, RAG and the main API features.", from: [["claude-api", ["getting-started", "conversations-and-output", "prompt-evaluation", "prompt-engineering", "tool-use-basics", "multi-turn-and-built-in-tools", "rag", "claude-features", "claude-code-and-agents"]]] },
  { id: "mcp", title: "Model Context Protocol", color: "var(--mcp)", blurb: "Give Claude tools, resources and prompts through an MCP server and client.", from: [["mcp", null]] },
  { id: "claude-code", title: "Claude Code", color: "var(--code)", blurb: "Working with the coding agent: workflow, CLAUDE.md, subagents, skills, hooks, permissions and automation.", from: [["claude-code-101", null], ["agent-skills", null], ["claude-code-in-action", null]] },
  { id: "cloud", title: "Cloud platforms", color: "var(--cloud)", blurb: "What changes when you call Claude through Amazon Bedrock or Google Cloud Vertex AI.", from: [["amazon-bedrock", ["getting-started", "tool-use"]], ["google-cloud", ["getting-started"]]] },
];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (s) => esc(s).replace(/(^|[^`])`([^`]+)`(?!`)/g, "$1<code>$2</code>");
const firstCode = (html) => { const m = html.match(/<pre>[\s\S]*?<\/pre>/); return m ? m[0].replace(/\\n/g, "\n") : ""; };

let points = 0, snippets = 0;
// QUIZ[groupKey] = questions; topic quizzes are built from their groups in the page
const QUIZ = {}, TOPIC_GROUPS = {}, GROUP_TITLES = {};
const sections = TOPICS.map((t) => {
  TOPIC_GROUPS[t.id] = [];
  const groups = t.from.flatMap(([cid, mids]) => {
    const c = byId[cid]; if (!c) throw new Error("missing course " + cid);
    const mods = mids ? mids.map((id) => { const m = c.modules.find((x) => x.id === id); if (!m) throw new Error(`missing module ${cid}/${id}`); return m; }) : c.modules;
    const label = t.from.length > 1 ? c.title + ": " : "";
    return mods.map((m) => {
      const cards = m.lessons.filter((l) => !/^(welcome|introduction to the course|course (complete|wrap)|.*wrap-up)/i.test(l.title)).map((l) => {
        points += l.keyPoints.length;
        const code = firstCode(l.html); if (code) snippets++;
        return `<article class="card" data-q="${esc((l.title + " " + l.keyPoints.join(" ")).toLowerCase())}"><h4>${esc(l.title)}</h4><ul>${l.keyPoints.map((k) => `<li>${fmt(k)}</li>`).join("")}</ul>${code ? `<details><summary>Example</summary>${code}</details>` : ""}</article>`;
      }).join("");
      const key = `${cid}--${m.id}`;
      const qs = (m.quiz?.questions || []).map((q) => ({ type: q.type, q: q.q, options: q.options, answer: q.answer, explanation: q.explanation }));
      QUIZ[key] = qs; TOPIC_GROUPS[t.id].push(key); GROUP_TITLES[key] = label + m.title;
      const btn = qs.length ? `<button class="qbtn" data-quiz="${key}">Quiz · ${qs.length} questions</button>` : "";
      return `<div class="group"><div class="ghead"><h3>${esc(label + m.title)}</h3>${btn}</div><div class="cards">${cards}</div></div>`;
    });
  }).join("");
  const n = TOPIC_GROUPS[t.id].reduce((s, k) => s + QUIZ[k].length, 0);
  return `<section class="topic" id="${t.id}" style="--c:${t.color}"><div class="thead"><div><h2>${t.title}</h2><p class="blurb">${t.blurb}</p></div><button class="qbtn big" data-topic="${t.id}">Practice this topic · ${Math.min(n, 15)} of ${n} questions</button></div>${groups}</section>`;
}).join("");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Claude Dev Essentials</title>
<meta name="description" content="The key points every developer needs from the Claude Academy courses: Claude API, MCP, Claude Code and cloud platforms, on one searchable page.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 32 32%22%3E%3Ccircle cx=%2216%22 cy=%2216%22 r=%2213%22 fill=%22none%22 stroke=%22%231c64f2%22 stroke-width=%226%22/%3E%3C/svg%3E"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Overpass:wght@800&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
/* VOICE reference card: dense, scannable, quiet
   IDEA a printed developer cheat sheet, one card per lesson
   PICTURE the topic bar plus the card grid itself
   COLOUR white / near-black, one colour per topic as a top rule
   TYPE Overpass headings, Inter body, monospace code
   LAYOUT sticky search + topic links; auto-fit card grid; one column on phones */
:root{color-scheme:light dark;--bg:light-dark(#fff,#111416);--ink:light-dark(#15181c,#eceef0);--soft:light-dark(#5b626b,#a7afb8);--panel:light-dark(#f3f4f6,#1b1f23);--rule:light-dark(#dde0e4,#2c3238);--build:light-dark(#1c64f2,#5b93ff);--mcp:light-dark(#e8590c,#ff7a33);--code:light-dark(#7c3aed,#a78bfa);--cloud:light-dark(#0b7a75,#2bb3ac)}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:120px}
body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.55 Inter,system-ui,sans-serif;overflow-x:clip}
a{color:var(--build)}
h1,h2,h3{font-family:Overpass,Inter,sans-serif;letter-spacing:-.02em;line-height:1.1;margin:0}
h1{font-size:clamp(30px,5vw,44px)}
h2{font-size:28px;color:var(--c)}
h3{font-size:18px;margin:26px 0 10px}
h4{font-size:15px;margin:0 0 6px}
.wrap{max-width:1240px;margin:0 auto;padding:0 max(4vw,16px)}
header{padding:36px 0 18px}
header p{max-width:70ch;color:var(--soft);margin:10px 0 0;font-size:16px}
.bar{position:sticky;top:0;z-index:3;background:var(--bg);border-bottom:1px solid var(--rule);padding:10px 0}
.bar .wrap{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center}
.bar input{font:16px Inter,sans-serif;padding:10px 14px;border:2px solid var(--rule);border-radius:999px;background:var(--panel);color:var(--ink);flex:1 1 260px;max-width:420px}
.bar input:focus{outline:none;border-color:var(--build)}
.bar nav{display:flex;flex-wrap:wrap;gap:4px 16px}
.bar nav a{color:var(--ink);font-weight:600;text-decoration:none;padding:8px 0}
.count{color:var(--soft);font-size:14px}
.topic{padding:34px 0 10px}
.blurb{color:var(--soft);margin:6px 0 0}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:12px}
.card{border:1px solid var(--rule);border-top:4px solid var(--c);border-radius:10px;padding:14px 16px;background:var(--bg)}
.card ul{margin:0;padding-left:18px}
.card li{margin:2px 0}
code{font:13px ui-monospace,Consolas,monospace;background:var(--panel);padding:1px 4px;border-radius:4px;overflow-wrap:anywhere}
pre{overflow-x:auto;background:var(--panel);padding:10px 12px;border-radius:8px;margin:8px 0 0}
pre code{background:none;padding:0;overflow-wrap:normal}
details{margin-top:8px}
summary{cursor:pointer;font-weight:600;color:var(--soft)}
.hide{display:none}
footer{border-top:1px solid var(--rule);margin-top:40px;padding:20px 0 40px;color:var(--soft);font-size:14px}
.ghead,.thead{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between}
.ghead h3{margin:26px 0 10px}
.ghead .qbtn{margin-top:14px}
button{font:600 15px Inter,sans-serif;min-height:44px;padding:9px 18px;border-radius:999px;border:2px solid var(--ink);background:var(--ink);color:var(--bg);cursor:pointer}
button.ghost,.qbtn{background:transparent;color:var(--ink)}
.qbtn{border-color:var(--c,var(--ink))}
.qbtn:hover{background:var(--panel)}
.qbtn.big{background:var(--c);border-color:var(--c);color:#fff}
button:disabled{opacity:.4;cursor:not-allowed}
button:focus-visible{outline:3px solid var(--build);outline-offset:2px}
#mix{border-color:var(--ink)}
.quiz{position:fixed;inset:0;z-index:10;background:color-mix(in srgb,var(--ink) 45%,transparent);display:grid;place-items:center;padding:16px}
.quiz[hidden]{display:none}
.qpanel{background:var(--bg);border-radius:14px;width:min(760px,100%);max-height:calc(100dvh - 32px);overflow:auto;padding:22px clamp(16px,4vw,30px);border-top:6px solid var(--c,var(--build))}
.qtop{display:flex;justify-content:space-between;gap:12px;align-items:center;color:var(--soft);font-size:14px}
.qtop button{min-height:40px;padding:6px 14px}
.prog{height:6px;border-radius:3px;background:var(--rule);margin:10px 0 18px;overflow:hidden}
.prog i{display:block;height:100%;background:var(--c,var(--build))}
.qtext{font-size:18px;font-weight:600;margin:0 0 4px}
.hint{font-size:14px;color:var(--soft);margin:0 0 12px}
.opts{display:grid;gap:8px}
.opt{display:flex;gap:10px;align-items:flex-start;padding:12px 14px;border:2px solid var(--rule);border-radius:10px;cursor:pointer}
.opt input{width:18px;height:18px;margin:2px 0 0;flex:none}
.opt b{flex:none;width:1.2em;font-family:Overpass,sans-serif}
.opt.pick{border-color:var(--ink)}
.opt.ok{border-color:#1e9e4a;background:color-mix(in srgb,#1e9e4a 14%,transparent)}
.opt.no{border-color:#d93025;background:color-mix(in srgb,#d93025 14%,transparent)}
.fb{margin-top:14px;padding:12px 14px;border-radius:10px;border-left:5px solid var(--fc)}
.fb p{margin:4px 0 0}
.qnav{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.result{font:800 clamp(40px,8vw,60px)/1 Overpass,sans-serif;margin:8px 0}
.review{padding-left:20px}
.review li{margin:10px 0}
.review p{margin:2px 0}
body.lock{overflow:hidden}
</style>
</head>
<body>
<div class="wrap"><header><h1>Claude Dev Essentials</h1><p>The main points a developer needs from the Claude Academy courses, one card per lesson, with code examples. Also see the <a href="${FULL_SITE}">full study guide</a> (complete notes and course quizzes) and the <a href="https://fazalkhan09.github.io/claude-architect-path/">architect path</a> (step-by-step plan, decision guides and mock exams).</p></header></div>
<div class="bar"><div class="wrap"><input id="q" type="search" placeholder="Search, e.g. tool_use, caching, hooks" aria-label="Search the cheat sheet"><nav>${TOPICS.map((t) => `<a href="#${t.id}">${t.title}</a>`).join("")}</nav><span class="count" id="count"></span><button class="qbtn" id="mix">Mixed quiz · 20</button></div></div>
<div class="quiz" id="quiz" hidden role="dialog" aria-modal="true" aria-label="Practice quiz"><div class="qpanel" id="qpanel"></div></div>
<main class="wrap">${sections}</main>
<div class="wrap"><footer>Unofficial notes written from the Claude Academy course material. Not made by or affiliated with Anthropic. Take the real courses at <a href="https://academy.claude.com">academy.claude.com</a>. Product details change quickly; check the official docs.</footer></div>
<script>
{
const cards=[...document.querySelectorAll(".card")],count=document.getElementById("count");
const run=()=>{const words=document.getElementById("q").value.toLowerCase().split(/\\s+/).filter(Boolean);let n=0;
for(const c of cards){const ok=words.every(w=>c.dataset.q.includes(w));c.classList.toggle("hide",!ok);if(ok)n++}
document.querySelectorAll(".group").forEach(g=>g.classList.toggle("hide",!g.querySelector(".card:not(.hide)")));
document.querySelectorAll(".topic").forEach(t=>t.classList.toggle("hide",!t.querySelector(".card:not(.hide)")));
count.textContent=words.length?n+" of "+cards.length+" cards":cards.length+" cards";};
document.getElementById("q").addEventListener("input",run);run();

// ---------- practice quizzes (instant feedback) ----------
const QUIZ=${JSON.stringify(QUIZ).replace(/</g, "\\u003c")};
const TOPICS=${JSON.stringify(TOPIC_GROUPS)};
const TITLES=${JSON.stringify(GROUP_TITLES).replace(/</g, "\\u003c")};
const L="ABCDE",box=document.getElementById("quiz"),pane=document.getElementById("qpanel");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt=s=>esc(s).replace(/(^|[^\`])\`([^\`]+)\`(?!\`)/g,"$1<code>$2</code>");
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let z=null,opener=null;
function open(title,color,qs){
  qs=qs.map(q=>{const o=shuffle(q.options.map((_,i)=>i));return{...q,options:o.map(i=>q.options[i]),answer:q.answer.map(a=>o.indexOf(a)).sort()}});
  z={title,qs,i:0,pick:[],checked:false,got:[]};opener=document.activeElement;
  pane.style.setProperty("--c",color);box.hidden=false;document.body.classList.add("lock");draw();
}
function close(){box.hidden=true;document.body.classList.remove("lock");z=null;if(opener)opener.focus()}
const same=(a,b)=>a.length===b.length&&a.slice().sort().every((v,i)=>v===b[i]);
function draw(){
  const q=z.qs[z.i],multi=q.type==="multi",rev=z.checked,ok=same(z.pick,q.answer);
  pane.innerHTML='<div class="qtop"><span>'+esc(z.title)+' · question '+(z.i+1)+' of '+z.qs.length+'</span><button class="ghost" data-x>Close</button></div><div class="prog"><i style="width:'+(z.i/z.qs.length*100)+'%"></i></div>'
  +'<p class="qtext">'+fmt(q.q)+'</p><p class="hint">'+(multi?"Select all that apply.":"Choose one answer.")+'</p><div class="opts">'
  +q.options.map((o,i)=>{let c=z.pick.includes(i)?"pick":"";if(rev)c=q.answer.includes(i)?"ok":z.pick.includes(i)?"no":"";
    return '<label class="opt '+c+'"><input type="'+(multi?"checkbox":"radio")+'" name="o" value="'+i+'"'+(z.pick.includes(i)?" checked":"")+(rev?" disabled":"")+'><b>'+L[i]+'</b><span>'+fmt(o)+'</span></label>'}).join("")+'</div>'
  +(rev?'<div class="fb" style="--fc:'+(ok?"#1e9e4a":"#d93025")+'"><b>'+(ok?"Correct.":"Not quite. Correct answer: "+q.answer.map(a=>L[a]).join(", ")+".")+'</b><p>'+fmt(q.explanation)+'</p></div>':"")
  +'<div class="qnav">'+(rev?'<button data-n>'+(z.i===z.qs.length-1?"See my score":"Next question")+'</button>':'<button data-c'+(z.pick.length?"":" disabled")+'>Check answer</button>')+'</div>';
  pane.querySelectorAll("input").forEach(inp=>inp.onchange=()=>{const v=+inp.value;z.pick=multi?(inp.checked?[...z.pick,v]:z.pick.filter(x=>x!==v)):[v];draw()});
  pane.querySelector("[data-x]").onclick=close;
  const c=pane.querySelector("[data-c]");if(c){c.onclick=()=>{z.checked=true;z.got.push({q,pick:z.pick.slice(),ok:same(z.pick,q.answer)});draw()}}
  const n=pane.querySelector("[data-n]");if(n){n.onclick=()=>{if(z.i===z.qs.length-1)return done();z.i++;z.pick=[];z.checked=false;draw();pane.scrollTop=0}}
}
function done(){
  const s=z.got.filter(r=>r.ok).length,t=z.got.length,p=Math.round(s/t*100),miss=z.got.filter(r=>!r.ok);
  pane.innerHTML='<div class="qtop"><span>'+esc(z.title)+'</span><button class="ghost" data-x>Close</button></div><p class="result">'+p+'%</p><p><b>'+s+' of '+t+' correct.</b> '+(p>=70?"Passed. Nice work.":"Aim for 70%. Re-read the cards for the questions below and try again.")+'</p>'
  +(miss.length?'<h3>Review</h3><ol class="review">'+miss.map(r=>'<li><p><b>'+fmt(r.q.q)+'</b></p><p>Correct: '+r.q.answer.map(a=>L[a]+". "+fmt(r.q.options[a])).join("; ")+'</p><p class="blurb">'+fmt(r.q.explanation)+'</p></li>').join("")+'</ol>':"<p>Every answer right.</p>")
  +'<div class="qnav"><button data-r>Try again</button><button class="ghost" data-x>Close</button></div>';
  const again=z.again;pane.querySelectorAll("[data-x]").forEach(b=>b.onclick=close);pane.querySelector("[data-r]").onclick=again;pane.scrollTop=0;
}
const colorOf=el=>getComputedStyle(el.closest(".topic")||document.body).getPropertyValue("--c")||"";
function start(title,color,qs,again){open(title,color,qs);z.again=again}
document.querySelectorAll("[data-quiz]").forEach(b=>{const k=b.dataset.quiz,go=()=>start(TITLES[k],colorOf(b),QUIZ[k],go);b.onclick=go});
document.querySelectorAll("[data-topic]").forEach(b=>{const go=()=>start(b.closest(".topic").querySelector("h2").textContent,colorOf(b),shuffle(TOPICS[b.dataset.topic].flatMap(k=>QUIZ[k])).slice(0,15),go);b.onclick=go});
{const b=document.getElementById("mix"),go=()=>start("Mixed developer quiz","",shuffle(Object.values(QUIZ).flat()).slice(0,20),go);b.onclick=go}
box.addEventListener("click",e=>{if(e.target===box)close()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!box.hidden)close()});
}
</script>
</body>
</html>
`;
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), html);
console.log(`wrote ${path.join(out, "index.html")}: ${points} key points, ${snippets} code examples, ${Object.values(QUIZ).flat().length} quiz questions, ${(html.length / 1024).toFixed(0)} KB`);
