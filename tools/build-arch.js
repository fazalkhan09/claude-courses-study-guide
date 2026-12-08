// Builds the Claude Architect Path site from the course data.
// Usage: node tools/build-arch.js <output-dir>
// Copies tools/arch/{index.html,styles.css,app.js} and writes data.js (window.ARCH).
const fs = require("fs"), vm = require("vm"), path = require("path");
const root = path.join(__dirname, "..");
const out = process.argv[2] || path.join(root, "..", "arch-site");
const FULL = "https://fazalkhan09.github.io/claude-courses-study-guide/";

const ctx = { window: {} };
for (const f of fs.readdirSync(path.join(root, "data"))) vm.runInNewContext(fs.readFileSync(path.join(root, "data", f), "utf8"), ctx);
const byId = Object.fromEntries(ctx.window.COURSES.map((c) => [c.id, c]));

// n, title, why, minutes, tracks, modules ["course/module" or "course/*"], full = show full lesson html (decision guides)
const STEPS = [
  { n: 1, title: "Foundations", why: "How to think about working with AI, and what Claude is and can do.", min: 120, tracks: "bd", mods: ["ai-fluency/*", "claude-101/*"] },
  { n: 2, title: "API basics", why: "Every Claude app starts with a request: messages, system prompts, temperature, streaming and structured output.", min: 180, tracks: "bd", mods: ["claude-api/getting-started", "claude-api/conversations-and-output"] },
  { n: 3, title: "Prompting and evals", why: "Write prompts that work, then measure them with test datasets and graders instead of guessing.", min: 180, tracks: "bd", mods: ["claude-api/prompt-evaluation", "claude-api/prompt-engineering"] },
  { n: 4, title: "Tool use", why: "Let Claude call your functions and built-in tools, and handle the request-result loop.", min: 180, tracks: "d", mods: ["claude-api/tool-use-basics", "claude-api/multi-turn-and-built-in-tools"] },
  { n: 5, title: "RAG", why: "Give Claude the right parts of large documents: chunking, embeddings, hybrid search and reranking.", min: 180, tracks: "d", mods: ["claude-api/rag"] },
  { n: 6, title: "Claude features", why: "Extended thinking, images, PDFs, citations, prompt caching and code execution.", min: 120, tracks: "d", mods: ["claude-api/claude-features"] },
  { n: 7, title: "Model Context Protocol", why: "Connect Claude to outside systems with tools, resources and prompts through MCP servers.", min: 120, tracks: "bd", mods: ["mcp/*"] },
  { n: 8, title: "Workflows and agents", why: "Chaining, routing and parallel workflows, and when a full agent is the better choice.", min: 120, tracks: "d", mods: ["claude-api/claude-code-and-agents"] },
  { n: 9, title: "Claude Code", why: "The coding agent: workflow, CLAUDE.md, subagents, skills, hooks, permission modes and automation.", min: 180, tracks: "bd", mods: ["claude-code-101/*", "agent-skills/*", "claude-code-in-action/*"] },
  { n: 10, title: "Cloud platforms", why: "What changes when you call Claude through Amazon Bedrock or Google Cloud Vertex AI.", min: 90, tracks: "d", mods: ["amazon-bedrock/getting-started", "amazon-bedrock/tool-use", "google-cloud/getting-started"] },
  { n: 11, title: "Architect decisions", why: "The exam-style skill: pick the right option for a situation and explain why.", min: 180, tracks: "bd", mods: ["decisions/*"], full: true },
];

const firstCode = (html) => { const m = html.match(/<pre>[\s\S]*?<\/pre>/); return m ? m[0] : ""; };
const skip = /^(welcome|introduction to the course|course (complete|wrap)|.*wrap-up)/i;
let qCount = 0;
const steps = STEPS.map((s) => {
  const modules = s.mods.flatMap((ref) => {
    const [cid, mid] = ref.split("/");
    const c = byId[cid];
    if (!c) { if (cid === "decisions") return []; throw new Error("missing course " + cid); }
    const ms = mid === "*" ? c.modules : [c.modules.find((m) => m.id === mid) || (() => { throw new Error("missing " + ref); })()];
    return ms.map((m) => ({
      key: `${cid}--${m.id}`, course: c.title, title: m.title,
      full: cid === "decisions" ? null : `${FULL}#m-${cid}-${m.id}`,
      cards: m.lessons.filter((l) => !skip.test(l.title)).map((l) => s.full ? { t: l.title, html: l.html, k: l.keyPoints } : { t: l.title, k: l.keyPoints, code: firstCode(l.html) }),
      qs: (m.quiz?.questions || []).map((q, i) => { qCount++; return { id: `${cid}/${m.id}/${i}`, type: q.type, q: q.q, o: q.options, a: q.answer, e: q.explanation }; }),
    }));
  });
  return { n: s.n, title: s.title, why: s.why, min: s.min, tracks: s.tracks, full: !!s.full, modules };
});
const missing = steps.filter((s) => !s.modules.length).map((s) => s.n);

fs.mkdirSync(out, { recursive: true });
for (const f of ["index.html", "styles.css", "app.js"]) fs.copyFileSync(path.join(__dirname, "arch", f), path.join(out, f));
fs.writeFileSync(path.join(out, "data.js"), "window.ARCH=" + JSON.stringify({ steps, full: FULL }).replace(/</g, "\\u003c") + ";\n");
console.log(`wrote ${out}: ${steps.length} steps, ${qCount} questions${missing.length ? `; steps with no content yet: ${missing.join(",")}` : ""}`);
