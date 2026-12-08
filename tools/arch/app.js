{
const PASS = 70, READY = 80, STEP_QUIZ = 10, MOCK_SIZE = 30, MOCK_MIN = 45, MOCKS = 3, WEAK_SIZE = 15;
const D = window.ARCH || { steps: [] };
const app = document.getElementById("app");
const STEPS = D.steps;
const L = "ABCDE";

// ---------- helpers ----------
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = (s) => esc(s).replace(/(^|[^`])`([^`]+)`(?!`)/g, "$1<code>$2</code>");
const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tables = (h) => h.replace(/<table/g, '<div class="tablewrap"><table').replace(/<\/table>/g, "</table></div>");
const stepQs = (s) => s.modules.flatMap((m) => m.qs.map((q) => ({ ...q, step: s.n })));
const hm = (min) => (min >= 60 ? `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ""}` : `${min} min`);

// ---------- progress (this browser only) ----------
const KEY = "claude-arch-path-v1";
let S = { track: "d", ans: {}, mocks: [], start: null };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const inTrack = (s) => s.tracks.includes(S.track);
const trackSteps = () => STEPS.filter(inTrack);
const acc = (s) => { const r = stepQs(s).map((q) => S.ans[q.id]).filter(Boolean); return r.length ? { pct: Math.round((r.filter((x) => x.ok).length / r.length) * 100), n: r.length, of: stepQs(s).length } : { pct: null, n: 0, of: stepQs(s).length }; };
const cls = (p) => (p == null ? "" : p < PASS ? "lo" : p < READY ? "mid" : "hi");
const col = (p) => (p == null ? "var(--route)" : p < PASS ? "var(--bad)" : p < READY ? "var(--warn)" : "var(--ok)");
const weakSteps = () => trackSteps().filter((s) => { const a = acc(s); return a.n >= 3 && a.pct < PASS; });
const myMocks = () => S.mocks.filter((m) => m.track === S.track);
const ready = () => { const m = myMocks(); return m.length >= 2 && m.slice(-2).every((x) => x.pct >= READY); };

// ---------- home ----------
function home() {
  const route = STEPS.map((s) => {
    const a = acc(s), on = inTrack(s);
    return `<li><a class="stop ${on ? "" : "off"}" href="#step-${s.n}"><span class="ring" style="--p:${a.pct ?? 0};--rc:${col(a.pct)}"><i>${s.n}</i></span><span><h3>${esc(s.title)}</h3><p>${esc(s.why)}</p><p class="meta">About ${hm(s.min)} · ${a.of} questions${a.n ? ` · <span class="pct ${cls(a.pct)}">${a.pct}% right</span> (${a.n} answered)` : ""}${on ? "" : " · not in the beginner track"}</p></span></a></li>`;
  }).join("") + `<li><a class="stop" href="#exams"><span class="ring" style="--p:${myMocks().length ? myMocks().slice(-1)[0].pct : 0};--rc:${ready() ? "var(--ok)" : "var(--route)"}"><i>12</i></span><span><h3>Mock exams</h3><p>${MOCKS} timed exams of ${MOCK_SIZE} questions across the whole path. You are ready when you score ${READY}% or more on two in a row.</p></span></a></li>`;
  const total = trackSteps().reduce((t, s) => t + s.min, 0);
  const weak = weakSteps();
  const last = myMocks().slice(-2);
  app.innerHTML = `<section class="band"><div class="wrap home">
  <div>
    <h1>Claude Architect Path</h1>
    <p class="lead">One route through all the Claude Academy courses, topic by topic. Each step gives you the key points, a quiz, and a link to the full notes. Finish with the decision guides and mock exams.</p>
    <div class="seg" role="group" aria-label="Track"><button data-track="d" aria-pressed="${S.track === "d"}">Developer track</button><button data-track="b" aria-pressed="${S.track === "b"}">Beginner track</button></div>
    <p class="meta">${S.track === "d" ? "All 11 steps with code." : "Steps 1, 2, 3, 7, 9 and 11: concepts first, code is optional."} About ${hm(total)} of study.</p>
    <ol class="route">${route}</ol>
  </div>
  <aside class="side">
    <div class="box"><h3>1. Take the start test</h3><p>${S.start ? `Last score: <b>${S.start.pct}%</b>. Steps where you got every question right can be skimmed.` : "Two questions from each step, about 20 minutes. It shows which steps you already know."}</p><a class="btn" href="#start">${S.start ? "Retake start test" : "Start test"}</a></div>
    <div class="box"><h3>Weak areas</h3>${weak.length ? `<p>Steps under ${PASS}%:</p><ul class="weak">${weak.map((s) => `<li><a href="#step-${s.n}">${s.n}. ${esc(s.title)}</a> <span class="pct lo">${acc(s).pct}%</span></li>`).join("")}</ul><a class="btn" href="#weak">Practice weak areas</a>` : `<p>${Object.keys(S.ans).length ? `No weak steps right now. Steps need ${PASS}% or more.` : "Answer some quizzes and your weak steps will show here."}</p>`}</div>
    <div class="box"><h3>Exam readiness</h3><p>${ready() ? `<b class="pct hi">Ready.</b> Your last two mock exams were ${last.map((m) => m.pct + "%").join(" and ")}.` : myMocks().length ? `Last mock: <b>${last.slice(-1)[0].pct}%</b>. Aim for ${READY}% on two in a row.` : `Take the mock exams after the steps. Aim for ${READY}% on two in a row.`}</p><a class="btn ghost" href="#exams">Mock exams</a></div>
  </aside></div></section>`;
  app.querySelectorAll("[data-track]").forEach((b) => (b.onclick = () => { S.track = b.dataset.track; save(); home(); }));
}

// ---------- step ----------
function step(s) {
  const a = acc(s);
  const mods = s.modules.map((m) => {
    const body = s.full
      ? m.cards.map((c) => `<div class="guide">${tables(c.html)}<div class="keys"><b>Remember</b><ul>${c.k.map((k) => `<li>${fmt(k)}</li>`).join("")}</ul></div></div>`).join("")
      : `<div class="cards">${m.cards.map((c) => `<article class="card"><h4>${esc(c.t)}</h4><ul>${c.k.map((k) => `<li>${fmt(k)}</li>`).join("")}</ul>${c.code ? `<details><summary>Example</summary>${c.code}</details>` : ""}</article>`).join("")}</div>`;
    return `<section class="mod"><div class="modhead"><h2>${esc(m.title)}</h2>${m.full ? `<a href="${m.full}">Full notes (${esc(m.course)})</a>` : ""}</div>${body}</section>`;
  }).join("");
  const prev = STEPS.find((x) => x.n === s.n - 1), next = STEPS.find((x) => x.n === s.n + 1);
  app.innerHTML = `<section class="band"><div class="wrap">
    <div class="crumb"><a href="#home">Path</a> · Step ${s.n} of 11${inTrack(s) ? "" : " · not in the beginner track"}</div>
    <h1>${s.n}. ${esc(s.title)}</h1><p class="lead">${esc(s.why)}</p><p class="meta">About ${hm(s.min)} · ${a.of} questions${a.n ? ` · <span class="pct ${cls(a.pct)}">${a.pct}% right so far</span>` : ""}</p>
    ${mods || `<p class="muted">This step has no content yet.</p>`}
    <div class="cta"><div><h3>Step ${s.n} quiz</h3><p>${Math.min(STEP_QUIZ, a.of)} questions with instant feedback. Questions you missed before come first.</p></div>${a.of ? `<a class="btn" href="#quiz-${s.n}">Start quiz</a>` : ""}</div>
    <div class="pager">${prev ? `<a class="btn ghost" href="#step-${prev.n}">← ${prev.n}. ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="btn ghost" href="#step-${next.n}">${next.n}. ${esc(next.title)} →</a>` : `<a class="btn" href="#exams">Mock exams →</a>`}</div>
  </div></section>`;
}

// ---------- mock exams ----------
function mockQuestions(k) {
  // fixed per track: each step's pool is shuffled once with a fixed seed, and mock k takes its own slice, so mocks do not repeat questions
  const steps = trackSteps().filter((s) => stepQs(s).length);
  const dec = steps.find((s) => s.n === 11);
  const others = steps.filter((s) => s !== dec);
  const alloc = new Map();
  let left = MOCK_SIZE;
  if (dec) { alloc.set(dec, Math.round(MOCK_SIZE * 0.25)); left -= alloc.get(dec); }
  others.forEach((s, i) => alloc.set(s, Math.floor(left / others.length) + (i < left % others.length ? 1 : 0)));
  const out = [];
  for (const [s, n] of alloc) {
    const pool = shuffle(stepQs(s), rng(1000 + s.n + (S.track === "b" ? 50 : 0)));
    for (let i = 0; i < n; i++) out.push(pool[(k * n + i) % pool.length]);
  }
  return shuffle(out, rng(77 + k));
}
function exams() {
  const hist = myMocks();
  app.innerHTML = `<section class="band"><div class="wrap">
    <div class="crumb"><a href="#home">Path</a> · Step 12</div><h1>Mock exams</h1>
    <p class="lead">${MOCKS} fixed exams of ${MOCK_SIZE} questions from every step in your track (${S.track === "d" ? "developer" : "beginner"}), with about a quarter from the decision guides. Answers are shown only at the end. Try to finish in ${MOCK_MIN} minutes.</p>
    <div class="exams">${Array.from({ length: MOCKS }, (_, k) => { const r = hist.filter((m) => m.k === k); const best = r.length ? Math.max(...r.map((m) => m.pct)) : null; return `<div class="box"><h3>Mock exam ${k + 1}</h3><p>${best == null ? "Not taken yet." : `Best: <span class="pct ${cls(best)}">${best}%</span> · ${r.length} attempt${r.length > 1 ? "s" : ""}`}</p><a class="btn" href="#mock-${k + 1}">${best == null ? "Start" : "Retake"}</a></div>`; }).join("")}</div>
    <h3>Readiness</h3><p>${ready() ? `<b class="pct hi">Ready:</b> ${READY}% or more on your last two mock exams.` : `Not yet. You need ${READY}% or more on two mock exams in a row.`}${hist.length ? ` Recent: ${hist.slice(-5).map((m) => `${m.pct}%`).join(", ")}.` : ""}</p>
    <p class="muted">These mocks use this site's practice questions. They are not the official exam and may not match its topics or format.</p>
  </div></section>`;
}

// ---------- quiz engine ----------
let Z = null, tick = null;
function startQuiz(o) {
  const qs = o.qs.map((q) => { const ord = shuffle(q.o.map((_, i) => i)); return { ...q, o: ord.map((i) => q.o[i]), a: q.a.map((x) => ord.indexOf(x)).sort() }; });
  Z = { ...o, qs, i: 0, picks: qs.map(() => []), checked: false, t0: Date.now() };
  clearInterval(tick);
  if (o.timed) tick = setInterval(() => { const el = document.getElementById("timer"); if (el) el.textContent = clock(); }, 1000);
  drawQ();
}
const clock = () => { const s = Math.floor((Date.now() - Z.t0) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")} / ${MOCK_MIN}:00`; };
const same = (a, b) => a.length === b.length && a.slice().sort().every((v, i) => v === b[i]);
function drawQ() {
  const q = Z.qs[Z.i], pick = Z.picks[Z.i], multi = q.type === "multi", rev = Z.mode === "practice" && Z.checked, ok = same(pick, q.a), last = Z.i === Z.qs.length - 1;
  const opts = q.o.map((o, i) => { let c = pick.includes(i) ? "pick" : ""; if (rev) c = q.a.includes(i) ? "right" : pick.includes(i) ? "wrong" : ""; return `<label class="opt ${c}"><input type="${multi ? "checkbox" : "radio"}" name="o" value="${i}"${pick.includes(i) ? " checked" : ""}${rev ? " disabled" : ""}><b>${L[i]}</b><span>${fmt(o)}</span></label>`; }).join("");
  const step = STEPS.find((s) => s.n === q.step);
  const fb = rev ? `<div class="fb" style="--fc:${ok ? "var(--ok)" : "var(--bad)"};background:${ok ? "var(--okbg)" : "var(--badbg)"}" role="status"><b>${ok ? "Correct." : `Not quite. Correct answer: ${q.a.map((x) => L[x]).join(", ")}.`}</b><p>${fmt(q.e)}</p><p class="muted">Step ${step.n}: ${esc(step.title)}</p></div>` : "";
  const btns = Z.mode === "practice"
    ? (rev ? `<button id="next">${last ? "See my score" : "Next question"}</button>` : `<button id="check"${pick.length ? "" : " disabled"}>Check answer</button>`)
    : `${Z.i ? `<button class="ghost" id="prev">Back</button>` : ""}<button id="next"${pick.length ? "" : " disabled"}>${last ? "Submit" : "Next question"}</button>`;
  app.innerHTML = `<section class="band"><div class="quiz">
    <div class="qtop"><span><a href="${Z.back}">← Leave</a> · ${esc(Z.title)}</span><span>Question ${Z.i + 1} of ${Z.qs.length}${Z.timed ? ` · <span class="timer" id="timer">${clock()}</span>` : ""}</span></div>
    <div class="qbar"><i style="width:${(Z.i / Z.qs.length) * 100}%"></i></div>
    <p class="qtext">${fmt(q.q)}</p><p class="hint">${multi ? "Select all that apply." : "Choose one answer."}${Z.mode === "exam" ? " Answers are shown at the end." : ""}</p>
    <div class="opts">${opts}</div>${fb}<div class="qnav">${btns}</div></div></section>`;
  app.querySelectorAll("input[name=o]").forEach((inp) => (inp.onchange = () => { const v = +inp.value; Z.picks[Z.i] = multi ? (inp.checked ? [...pick, v] : pick.filter((x) => x !== v)) : [v]; drawQ(); }));
  const on = (id, f) => { const b = document.getElementById(id); if (b) b.onclick = f; };
  on("check", () => { Z.checked = true; drawQ(); });
  on("prev", () => { Z.i--; drawQ(); });
  on("next", () => { if (last) return finish(); Z.i++; Z.checked = false; drawQ(); window.scrollTo(0, 0); });
}
function finish() {
  clearInterval(tick);
  const res = Z.qs.map((q, i) => ({ q, pick: Z.picks[i], ok: same(Z.picks[i], q.a) }));
  for (const r of res) S.ans[r.q.id] = { ok: r.ok, at: Date.now() };
  const score = res.filter((r) => r.ok).length, pct = Math.round((score / res.length) * 100);
  const mins = Math.round((Date.now() - Z.t0) / 60000);
  if (Z.kind === "mock") S.mocks.push({ k: Z.k, track: S.track, pct, at: Date.now(), mins });
  if (Z.kind === "start") S.start = { pct, at: Date.now() };
  save();
  const by = new Map();
  for (const r of res) { const b = by.get(r.q.step) || { ok: 0, n: 0 }; b.n++; if (r.ok) b.ok++; by.set(r.q.step, b); }
  const rows = [...by].sort((a, b) => a[0] - b[0]).map(([n, b]) => { const p = Math.round((b.ok / b.n) * 100), s = STEPS.find((x) => x.n === n); return `<div class="brow"><a href="#step-${n}">${n}. ${esc(s.title)}</a><span class="bar"><i style="width:${p}%;background:${col(p)}"></i></span><span class="pct ${cls(p)}">${b.ok}/${b.n}</span></div>`; }).join("");
  const target = Z.kind === "mock" ? READY : PASS, passed = pct >= target;
  const list = (Z.mode === "exam" ? res : res.filter((r) => !r.ok)).map((r) => `<li><p><b>${r.ok ? "Correct" : "Missed"}:</b> ${fmt(r.q.q)}</p>${r.ok ? "" : `<p>You chose: ${r.pick.map((p) => `${L[p]}. ${fmt(r.q.o[p])}`).join("; ") || "nothing"}</p>`}<p>Correct: ${r.q.a.map((x) => `${L[x]}. ${fmt(r.q.o[x])}`).join("; ")}</p><p class="muted">${fmt(r.q.e)}</p></li>`).join("");
  const advice = Z.kind === "start" ? "Skim the steps where you got every question right. Study the others in order." : passed ? (Z.kind === "mock" ? "Good. Take another mock exam to confirm." : "Passed. Move on to the next step.") : "Re-read the steps with the lowest scores, then try again.";
  app.innerHTML = `<section class="band"><div class="quiz">
    <div class="qtop"><span><a href="${Z.back}">← Back</a> · ${esc(Z.title)}</span>${Z.timed ? `<span>${mins} min</span>` : ""}</div>
    <div class="score"><div class="big" style="color:${col(pct >= target ? 100 : pct)}">${pct}%</div><div><h2>${score} of ${res.length} correct${Z.kind === "start" ? "" : passed ? " · passed" : ` · aim for ${target}%`}</h2><p>${advice}</p><div class="qnav"><button id="again">Try again</button><a class="btn ghost" href="#home">Back to the path</a></div></div></div>
    ${by.size > 1 ? `<h3>By step</h3><div class="breakdown">${rows}</div>` : ""}
    ${list ? `<h3>${Z.mode === "exam" ? "All answers" : "Review what you missed"}</h3><ol class="review">${list}</ol>` : "<p>Every answer right.</p>"}</div></section>`;
  document.getElementById("again").onclick = () => route();
  window.scrollTo(0, 0);
}

// ---------- routing ----------
function stepQuiz(s) {
  const all = shuffle(stepQs(s));
  const rank = (q) => (S.ans[q.id] ? (S.ans[q.id].ok ? 2 : 0) : 1); // missed first, then new, then known
  return all.sort((a, b) => rank(a) - rank(b)).slice(0, STEP_QUIZ);
}
function route() {
  clearInterval(tick);
  const h = location.hash.slice(1) || "home";
  const num = +(h.split("-")[1] || 0);
  const s = STEPS.find((x) => x.n === num);
  if (!STEPS.length) app.innerHTML = `<p class="band">No data found. Check that data.js sits next to index.html.</p>`;
  else if (h.startsWith("step-") && s) step(s);
  else if (h.startsWith("quiz-") && s) startQuiz({ title: `Step ${s.n} quiz: ${s.title}`, back: `#step-${s.n}`, kind: "step", mode: "practice", qs: stepQuiz(s) });
  else if (h === "start") startQuiz({ title: "Start test", back: "#home", kind: "start", mode: "exam", qs: shuffle(trackSteps().flatMap((x) => shuffle(stepQs(x)).slice(0, 2))) });
  else if (h === "weak") {
    const steps = weakSteps().length ? weakSteps() : trackSteps();
    const pool = shuffle(steps.flatMap(stepQs)).sort((a, b) => (S.ans[a.id]?.ok === false ? 0 : 1) - (S.ans[b.id]?.ok === false ? 0 : 1));
    startQuiz({ title: "Weak-area practice", back: "#home", kind: "weak", mode: "practice", qs: pool.slice(0, WEAK_SIZE) });
  } else if (h === "exams") exams();
  else if (h.startsWith("mock-") && num >= 1 && num <= MOCKS) startQuiz({ title: `Mock exam ${num}`, back: "#exams", kind: "mock", k: num - 1, mode: "exam", timed: true, qs: mockQuestions(num - 1) });
  else home();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
}
