// Validates one or more course data files: node tools/validate.js data/claude-101.js [...]
// Each data file must do: window.COURSES = window.COURSES || []; window.COURSES.push({...});
const fs = require("fs");
const vm = require("vm");
const path = require("path");

let failed = false;
const err = (f, m) => { failed = true; console.log(`ERROR ${f}: ${m}`); };
const str = (v) => typeof v === "string" && v.trim().length > 0;

for (const file of process.argv.slice(2)) {
  const ctx = { window: {} };
  try { vm.runInNewContext(fs.readFileSync(file, "utf8"), ctx, { filename: file }); }
  catch (e) { err(file, "does not run: " + e.message); continue; }
  const list = ctx.window.COURSES || [];
  if (list.length !== 1) { err(file, `expected exactly 1 course pushed, got ${list.length}`); continue; }
  const c = list[0];
  const name = path.basename(file);
  if (!str(c.id) || !/^[a-z0-9-]+$/.test(c.id)) err(name, "id must be kebab-case");
  if (name !== c.id + ".js") err(name, `file name must be ${c.id}.js`);
  for (const k of ["title", "summary", "level"]) if (!str(c[k])) err(name, `missing ${k}`);
  if (!Array.isArray(c.modules) || c.modules.length === 0) { err(name, "modules[] empty"); continue; }
  let qCount = 0, lCount = 0;
  const ids = new Set();
  c.modules.forEach((m, mi) => {
    const where = `${name} module[${mi}]`;
    if (!str(m.id) || ids.has(m.id)) err(where, "module id missing or duplicate"); ids.add(m.id);
    if (!str(m.title)) err(where, "missing title");
    if (!Array.isArray(m.lessons) || m.lessons.length === 0) err(where, "lessons[] empty");
    (m.lessons || []).forEach((l, li) => {
      lCount++;
      const w = `${where} lesson[${li}]`;
      if (!str(l.title)) err(w, "missing title");
      if (!str(l.source)) err(w, "missing source");
      if (!str(l.html) || l.html.length < 200) err(w, "html missing or under 200 chars");
      if (!Array.isArray(l.keyPoints) || l.keyPoints.length < 2) err(w, "keyPoints needs 2+");
      if (/<script|onerror=|onclick=|javascript:/i.test(l.html || "")) err(w, "html must not contain scripts/handlers");
    });
    const qs = (m.quiz && m.quiz.questions) || [];
    if (qs.length < 4) err(where, `quiz needs 4+ questions, has ${qs.length}`);
    qs.forEach((q, qi) => {
      qCount++;
      const w = `${where} q[${qi}]`;
      if (!str(q.q)) err(w, "missing q");
      if (!["single", "multi"].includes(q.type)) err(w, "type must be single|multi");
      if (!Array.isArray(q.options) || q.options.length < 3 || q.options.length > 5 || !q.options.every(str)) err(w, "options must be 3-5 strings");
      if (!Array.isArray(q.answer) || q.answer.length === 0 || !q.answer.every((a) => Number.isInteger(a) && a >= 0 && a < (q.options || []).length)) err(w, "answer must be array of valid option indexes");
      if (q.type === "single" && q.answer && q.answer.length !== 1) err(w, "single needs exactly 1 answer");
      if (q.type === "multi" && q.answer && q.answer.length < 2) err(w, "multi needs 2+ answers");
      if (new Set(q.options || []).size !== (q.options || []).length) err(w, "duplicate options");
      if (!str(q.explanation)) err(w, "missing explanation");
      if (!str(q.source)) err(w, "missing source");
    });
  });
  // answer-position balance check for single questions (avoid "always B")
  const pos = [0, 0, 0, 0, 0];
  c.modules.forEach((m) => (m.quiz?.questions || []).forEach((q) => { if (q.type === "single") pos[q.answer[0]]++; }));
  console.log(`${name}: ${c.modules.length} modules, ${lCount} lessons, ${qCount} questions; single-answer positions A-E = ${pos.join("/")}`);
}
process.exit(failed ? 1 : 0);
