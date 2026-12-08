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
const fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const firstCode = (html) => { const m = html.match(/<pre>[\s\S]*?<\/pre>/); return m ? m[0].replace(/\\n/g, "\n") : ""; };

let points = 0, snippets = 0;
const sections = TOPICS.map((t) => {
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
      return `<div class="group"><h3>${esc(label + m.title)}</h3><div class="cards">${cards}</div></div>`;
    });
  }).join("");
  return `<section class="topic" id="${t.id}" style="--c:${t.color}"><h2>${t.title}</h2><p class="blurb">${t.blurb}</p>${groups}</section>`;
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
</style>
</head>
<body>
<div class="wrap"><header><h1>Claude Dev Essentials</h1><p>The main points a developer needs from the Claude Academy courses, one card per lesson, with code examples. Want the full notes and quizzes? Use the <a href="${FULL_SITE}">full study guide</a>.</p></header></div>
<div class="bar"><div class="wrap"><input id="q" type="search" placeholder="Search, e.g. tool_use, caching, hooks" aria-label="Search the cheat sheet"><nav>${TOPICS.map((t) => `<a href="#${t.id}">${t.title}</a>`).join("")}</nav><span class="count" id="count"></span></div></div>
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
}
</script>
</body>
</html>
`;
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), html);
console.log(`wrote ${path.join(out, "index.html")}: ${points} key points, ${snippets} code examples, ${(html.length / 1024).toFixed(0)} KB`);
