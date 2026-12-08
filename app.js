{
const PASS = 70;          // % needed to pass a quiz or exam
const EXAM_SIZE = 20;     // questions in a course final exam
const MIX_SIZE = 20;      // questions in mixed practice
const LINES = [
  { id: "found", name: "Foundations", sub: "Start here", color: "var(--found)", courses: ["ai-fluency", "claude-101"] },
  { id: "code", name: "Claude Code", sub: "Coding with an agent", color: "var(--code)", courses: ["claude-code-101", "agent-skills", "claude-code-in-action"] },
  { id: "build", name: "Build with the API", sub: "For developers", color: "var(--build)", courses: ["claude-api", "mcp"] },
  { id: "cloud", name: "Cloud platforms", sub: "Bedrock and Vertex AI", color: "var(--cloud)", courses: ["amazon-bedrock", "google-cloud"] },
];

const app = document.getElementById("app");
const courses = (window.COURSES || []).slice().sort((a, b) => (a.order || 99) - (b.order || 99));
const byId = Object.fromEntries(courses.map((c) => [c.id, c]));
const lineOf = (cid) => LINES.find((l) => l.courses.includes(cid)) || LINES[0];
const color = (cid) => lineOf(cid).color;

// ---------- helpers ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
const fmt = (s) => esc(s).replace(/(^|[^`])`([^`]+)`(?!`)/g, "$1<code>$2</code>");
const shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const LETTERS = "ABCDE";
const wrapTables = (html) => html.replace(/<table/g, '<div class="tablewrap"><table').replace(/<\/table>/g, "</table></div>");

// ---------- progress (this browser only) ----------
const KEY = "claude-study-guide-v1";
let store = { quiz: {}, exam: {}, mix: null };
try { store = Object.assign(store, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };
const passed = (r) => r && r.best * 100 >= PASS * r.total;
const courseProgress = (c) => {
  const n = c.modules.length;
  const done = c.modules.filter((m) => passed(store.quiz[c.id + "/" + m.id])).length;
  return { n, done, pct: n ? Math.round((done / n) * 100) : 0 };
};
const allQuestions = (c) => c.modules.flatMap((m) => (m.quiz?.questions || []).map((q) => ({ ...q, cid: c.id, mid: m.id })));
const lessonTitle = (q) => {
  const m = byId[q.cid]?.modules.find((x) => x.id === q.mid);
  const l = m?.lessons.find((x) => x.source === q.source);
  return l ? l.title : m ? m.title : "";
};

// ---------- views ----------
function home() {
  const totalQ = courses.reduce((s, c) => s + allQuestions(c).length, 0);
  const passedMods = courses.reduce((s, c) => s + courseProgress(c).done, 0);
  const totalMods = courses.reduce((s, c) => s + c.modules.length, 0);
  const lines = LINES.map((l) => {
    const stops = l.courses.filter((id) => byId[id]).map((id) => {
      const c = byId[id], p = courseProgress(c);
      return `<a class="stop" href="#c-${c.id}" style="--c:${l.color};--p:${p.pct}"><span class="ring"><i>${p.done}/${p.n}</i></span><b>${esc(c.title)}</b><small>${esc(c.level)} · ${c.modules.length} modules</small></a>`;
    }).join("");
    return stops ? `<div class="line" style="--c:${l.color}"><div class="line-name">${l.name}<small>${l.sub}</small></div><div class="track">${stops}</div></div>` : "";
  }).join("");
  const cards = courses.map((c) => {
    const p = courseProgress(c), ex = store.exam[c.id];
    return `<article class="cc" style="--c:${color(c.id)}"><div><span class="tag">${esc(lineOf(c.id).name)}</span> <span class="tag">${esc(c.level)}</span></div><h3>${esc(c.title)}</h3><p>${esc(c.summary)}</p><p class="muted">${c.modules.length} modules · ${allQuestions(c).length} practice questions · ${p.done} quizzes passed${ex ? ` · best exam ${Math.round(ex.best / ex.total * 100)}%` : ""}</p><div class="qnav"><a class="btn" href="#c-${c.id}">Study</a><a class="btn ghost" href="#x-${c.id}">Final exam</a></div></article>`;
  }).join("");
  app.innerHTML = `
  <section class="band"><div class="wrap">
    <div class="hero"><div><h1>Learn the Claude courses, then test yourself</h1><p>Short plain-language notes for every lesson, a practice quiz after every module and a final exam for each course. Pick a station to start.</p></div>
    <div class="stats"><div class="stat"><b>${passedMods}/${totalMods}</b><span>module quizzes passed</span></div><div class="stat"><b>${totalQ}</b><span>practice questions</span></div></div></div>
    <div class="map">${lines}</div>
  </div></section>
  <section class="band" style="background:var(--panel)"><div class="wrap"><h2>How to study</h2><div class="howto">
    <div><h3>1. Read the notes</h3><p>Each module explains its lessons in simple words and ends with key points to remember.</p></div>
    <div><h3>2. Take the module quiz</h3><p>You see if each answer is right straight away, with the reason. Score ${PASS}% to pass and fill in the station.</p></div>
    <div><h3>3. Sit the final exam</h3><p>${EXAM_SIZE} random questions from the whole course. Answers are shown only at the end, like a real assessment.</p></div>
  </div></div></section>
  <section class="band"><div class="wrap"><h2>All courses</h2><div class="courselist">${cards}</div></div></section>`;
}

function course(c, mid) {
  const m = c.modules.find((x) => x.id === mid) || c.modules[0];
  const mi = c.modules.indexOf(m);
  const rail = c.modules.map((x, i) => `<li><a href="#m-${c.id}-${x.id}" class="${x === m ? "on" : ""}"><span class="dot ${passed(store.quiz[c.id + "/" + x.id]) ? "done" : ""}"></span><span>${i + 1}. ${esc(x.title)}</span></a></li>`).join("");
  const lessons = m.lessons.map((l, i) => `<section class="lesson"><h3><span>${mi + 1}.${i + 1}</span>${esc(l.title)}</h3>${wrapTables(l.html)}<div class="keys"><b>Key points</b><ul>${l.keyPoints.map((k) => `<li>${fmt(k)}</li>`).join("")}</ul></div></section>`).join("");
  const r = store.quiz[c.id + "/" + m.id];
  const prev = c.modules[mi - 1], next = c.modules[mi + 1];
  app.innerHTML = `<div class="band" style="--c:${color(c.id)}"><div class="course">
    <aside class="rail"><div class="crumb"><a href="#home">Route map</a></div><h2>${esc(c.title)}</h2><ol>${rail}</ol><a class="btn ghost" href="#x-${c.id}">Final exam</a></aside>
    <div class="reading"><div class="crumb">Module ${mi + 1} of ${c.modules.length}</div><h1>${esc(m.title)}</h1>${mi === 0 ? `<p class="muted">${esc(c.summary)}</p>` : ""}
    ${lessons}
    <div class="cta"><div><h3>Module quiz</h3><p>${(m.quiz?.questions || []).length} questions with instant feedback. ${r ? `Your best: ${r.best}/${r.total}${passed(r) ? " (passed)" : ""}.` : `Score ${PASS}% to pass.`}</p></div><a class="btn" href="#q-${c.id}-${m.id}">${r ? "Retake quiz" : "Start quiz"}</a></div>
    <div class="pager">${prev ? `<a class="btn ghost" href="#m-${c.id}-${prev.id}">← ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="btn ghost" href="#m-${c.id}-${next.id}">${esc(next.title)} →</a>` : `<a class="btn" href="#x-${c.id}">Final exam →</a>`}</div>
    </div></div></div>`;
}

function about() {
  app.innerHTML = `<section class="band"><div class="wrap reading"><h1>About this guide</h1>
  <p>This is a free, unofficial study companion for the Claude Academy courses. The notes are short summaries written in plain words, and every practice question was written new for this guide from the lesson content. It does not contain the official course quizzes or their answers.</p>
  <p>To earn a real certificate or badge, take the courses and quizzes on <a href="https://academy.claude.com">academy.claude.com</a>. Product details change quickly, so check the official course and documentation when something here seems out of date.</p>
  <h2>Courses covered</h2><ul>${courses.map((c) => `<li><a href="#c-${c.id}">${esc(c.title)}</a> (${c.modules.length} modules, ${allQuestions(c).length} questions)</li>`).join("")}</ul>
  <h2>Your progress</h2><p>Scores are kept only in this browser. <button class="ghost" id="reset">Clear my scores</button> <span id="resetmsg" class="muted"></span></p></div></section>`;
  document.getElementById("reset").onclick = () => { store = { quiz: {}, exam: {}, mix: null }; save(); document.getElementById("resetmsg").textContent = "Scores cleared."; };
}

// ---------- quiz engine ----------
// mode "practice": feedback after each question. mode "exam": feedback only at the end.
let quiz = null;
function startQuiz({ title, back, key, kind, questions, mode, c }) {
  const qs = questions.map((q) => {
    const order = shuffle(q.options.map((_, i) => i));
    return { ...q, options: order.map((i) => q.options[i]), answer: q.answer.map((a) => order.indexOf(a)).sort() };
  });
  quiz = { title, back, key, kind, mode, c, qs, i: 0, picks: qs.map(() => []), checked: false };
  renderQuiz();
}
const isRight = (q, pick) => pick.length === q.answer.length && pick.slice().sort().every((v, i) => v === q.answer[i]);

function renderQuiz() {
  const z = quiz, q = z.qs[z.i], pick = z.picks[z.i];
  const reveal = z.mode === "practice" && z.checked;
  const type = q.type === "multi" ? "checkbox" : "radio";
  const opts = q.options.map((o, i) => {
    let cls = pick.includes(i) ? "picked" : "";
    if (reveal) cls = q.answer.includes(i) ? "right" : pick.includes(i) ? "wrong" : "";
    return `<label class="opt ${cls}"><input type="${type}" name="opt" value="${i}" ${pick.includes(i) ? "checked" : ""} ${reveal ? "disabled" : ""}><span class="letter">${LETTERS[i]}</span><span>${fmt(o)}</span></label>`;
  }).join("");
  const ok = isRight(q, pick);
  const fb = reveal ? `<div class="fb ${ok ? "ok" : "no"}" role="status"><b>${ok ? "Correct." : `Not quite. Correct answer: ${q.answer.map((a) => LETTERS[a]).join(", ")}.`}</b><p>${fmt(q.explanation)}</p><p class="muted">From lesson: ${esc(lessonTitle(q))}</p></div>` : "";
  const last = z.i === z.qs.length - 1;
  let buttons;
  if (z.mode === "practice") buttons = reveal ? `<button id="next">${last ? "See my score" : "Next question"}</button>` : `<button id="check" ${pick.length ? "" : "disabled"}>Check answer</button>`;
  else buttons = `${z.i > 0 ? `<button class="ghost" id="prev">Back</button>` : ""}<button id="next" ${pick.length ? "" : "disabled"}>${last ? "Submit exam" : "Next question"}</button>`;
  app.innerHTML = `<section class="band" style="--c:${z.c}"><div class="quiz">
    <div class="crumb"><a href="${z.back}">← Back</a> · ${esc(z.title)}</div>
    <div class="muted">Question ${z.i + 1} of ${z.qs.length}${z.mode === "exam" ? " · answers shown at the end" : ""}</div>
    <div class="qbar"><i style="width:${(z.i / z.qs.length) * 100}%"></i></div>
    <p class="qtext">${fmt(q.q)}</p><p class="hint">${q.type === "multi" ? "Select all that apply." : "Choose one answer."}</p>
    <fieldset class="opts">${opts}</fieldset>${fb}<div class="qnav">${buttons}</div></div></section>`;
  app.querySelectorAll("input[name=opt]").forEach((inp) => inp.addEventListener("change", () => {
    const v = +inp.value;
    z.picks[z.i] = type === "radio" ? [v] : inp.checked ? [...pick.filter((x) => x !== v), v] : pick.filter((x) => x !== v);
    renderQuiz();
  }));
  const on = (id, fn) => { const b = document.getElementById(id); if (b) b.onclick = fn; };
  on("check", () => { z.checked = true; renderQuiz(); });
  on("prev", () => { z.i--; renderQuiz(); });
  on("next", () => { if (last) return finishQuiz(); z.i++; z.checked = false; renderQuiz(); window.scrollTo(0, 0); });
}

function finishQuiz() {
  const z = quiz;
  const results = z.qs.map((q, i) => ({ q, pick: z.picks[i], ok: isRight(q, z.picks[i]) }));
  const score = results.filter((r) => r.ok).length, total = results.length, pct = Math.round((score / total) * 100);
  const bucket = z.kind === "module" ? store.quiz : z.kind === "exam" ? store.exam : null;
  if (bucket) { const prev = bucket[z.key]; if (!prev || score / total > prev.best / prev.total) bucket[z.key] = { best: score, total, at: Date.now() }; }
  else store.mix = { best: score, total, at: Date.now() };
  save();
  const pass = pct >= PASS;
  const missed = results.filter((r) => !r.ok);
  const review = (z.mode === "exam" ? results : missed).map((r) => `<li style="--rc:${r.ok ? "var(--ok)" : "var(--bad)"}"><p><b>${r.ok ? "Correct" : "Missed"}:</b> ${fmt(r.q.q)}</p>
    ${r.ok ? "" : `<p>You chose: ${r.pick.map((p) => `${LETTERS[p]}. ${fmt(r.q.options[p])}`).join("; ") || "nothing"}</p>`}
    <p>Correct: ${r.q.answer.map((a) => `${LETTERS[a]}. ${fmt(r.q.options[a])}`).join("; ")}</p><p class="muted">${fmt(r.q.explanation)} (Lesson: ${esc(lessonTitle(r.q))}${z.kind === "mix" ? `, ${esc(byId[r.q.cid].title)}` : ""})</p></li>`).join("");
  app.innerHTML = `<section class="band" style="--c:${z.c}"><div class="quiz">
    <div class="crumb"><a href="${z.back}">← Back</a> · ${esc(z.title)}</div>
    <div class="score" style="--p:${pct};--sc:${pass ? "var(--ok)" : "var(--bad)"}"><div class="big"><i>${pct}%</i></div><div><h2>${pass ? "Passed" : "Not passed yet"}: ${score} of ${total}</h2><p>${pass ? "Well done. Review anything you missed below, then move on." : `You need ${PASS}% to pass. Re-read the lessons for the questions below, then try again.`}</p>
    <div class="qnav"><button id="again">Try again</button><a class="btn ghost" href="${z.back}">Back to ${z.kind === "mix" ? "route map" : "course"}</a></div></div></div>
    ${review ? `<h3>${z.mode === "exam" ? "All answers" : "Questions to review"}</h3><ol class="review">${review}</ol>` : "<p>You got every question right.</p>"}</div></section>`;
  document.getElementById("again").onclick = () => route(true);
  window.scrollTo(0, 0);
}

// ---------- routing (#home, #c-<course>, #m-<course>-<module>, #q-<course>-<module>, #x-<course>, #practice, #about) ----------
function findCourse(rest) {
  // course ids contain hyphens, so match the longest course id that prefixes the rest
  const c = courses.filter((x) => rest === x.id || rest.startsWith(x.id + "-")).sort((a, b) => b.id.length - a.id.length)[0];
  return c ? { c, tail: rest.slice(c.id.length + 1) } : null;
}
function route(force) {
  const h = decodeURIComponent(location.hash.slice(1)) || "home";
  if (!courses.length) { app.innerHTML = `<p class="band">No course data was found. Check that the data/ folder sits next to index.html.</p>`; return; }
  const kind = h.slice(0, 2), found = findCourse(h.slice(2));
  if (h === "about") about();
  else if (h === "practice") {
    const pool = shuffle(courses.flatMap(allQuestions)).slice(0, MIX_SIZE);
    startQuiz({ title: `Mixed practice: ${MIX_SIZE} questions from all courses`, back: "#home", key: "mix", kind: "mix", questions: pool, mode: "exam", c: "var(--ink)" });
  } else if (found && kind === "c-") course(found.c);
  else if (found && kind === "m-") course(found.c, found.tail);
  else if (found && kind === "q-") {
    const m = found.c.modules.find((x) => x.id === found.tail) || found.c.modules[0];
    startQuiz({ title: `${found.c.title}: ${m.title} quiz`, back: `#m-${found.c.id}-${m.id}`, key: `${found.c.id}/${m.id}`, kind: "module", questions: allQuestions(found.c).filter((q) => q.mid === m.id), mode: "practice", c: color(found.c.id) });
  } else if (found && kind === "x-") {
    // pick questions spread across modules, then shuffle
    const pool = [], byMod = found.c.modules.map((m) => shuffle(allQuestions(found.c).filter((q) => q.mid === m.id)));
    for (let round = 0; pool.length < EXAM_SIZE && byMod.some((a) => a.length); round++) byMod.forEach((a) => { if (a.length && pool.length < EXAM_SIZE) pool.push(a.pop()); });
    startQuiz({ title: `${found.c.title}: final exam`, back: `#c-${found.c.id}`, key: found.c.id, kind: "exam", questions: shuffle(pool), mode: "exam", c: color(found.c.id) });
  } else home();
  if (!force) window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => route());
route();
}
