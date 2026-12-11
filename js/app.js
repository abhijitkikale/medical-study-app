import { TOPIC, CARDS, QUIZ, AA, NEXT_TOPICS } from './content.js';
import { mountInk, setDrawing, isDrawing, tool, COLORS, undo, clearAll, hasInk } from './ink.js';

/* ---------- screen fit: phones in "desktop site" mode, tablets, laptops ---------- */
function fit() {
  const root = document.documentElement, sw = Math.min(screen.width, screen.height);
  const desktopSite = matchMedia('(pointer:coarse)').matches && innerWidth >= 800 && sw <= 600;
  const z = desktopSite ? Math.max(1, innerWidth / Math.max(sw, 360)) : 1;
  root.style.zoom = z === 1 ? '' : String(z);
  root.classList.toggle('wide', innerWidth / z >= 900);
}
addEventListener('resize', fit); fit();
setTimeout(() => checkNew(), 1500);

async function checkNew() {
  try {
    const t = await (await fetch('js/app.js?v=' + Date.now(), { cache: 'no-store' })).text();
    const m = t.match(/APP_VERSION = '([^']+)'/);
    if (m && m[1] !== APP_VERSION) document.querySelectorAll('#upbanner').forEach((b) => { b.hidden = false; });
  } catch { /* offline */ }
}

const APP_VERSION = '2026.12.12-c';

/* ---------- storage ---------- */
const KEY = 'rounds:v1';
const blank = () => ({ activity: {}, sets: { read: false, sketch: false, cards: false, quiz: null }, cards: {}, moves: 0 });
let st = blank();
try { st = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { /* start fresh */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* private mode */ } };

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ICON = {
  chev: '<path d="m6 9 6 6 6-6"/>', check: '<path d="m5 12 5 5 9-10"/>', copy: '<path d="M9 9h11v11H9z"/><path d="M5 15V4h11"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>', hl: '<path d="M9 3l6 6-7 7H4v-4z"/><path d="M4 21h16"/>', erase: '<path d="M8 20h12M5 15l9-9 5 5-6 6H8z"/>', undo: '<path d="M9 7H4v5"/><path d="M4 12a8 8 0 1 1 3 6"/>', trash: '<path d="M4 7h16M10 3h4M6 7l1 13h10l1-13"/>', hand: '<path d="M8 12V5a1.5 1.5 0 0 1 3 0v6m0-1V4a1.5 1.5 0 0 1 3 0v7m0-5a1.5 1.5 0 0 1 3 0v8a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2-4a1.5 1.5 0 0 1 3-1l1 1"/>', flip: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5"/>',
};
const ic = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const dkey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const mark = () => { st.activity[dkey()] = true; save(); };
const streak = () => {
  let n = 0; const d = new Date();
  if (!st.activity[dkey(d)]) d.setDate(d.getDate() - 1);
  while (st.activity[dkey(d)]) { n++; d.setDate(d.getDate() - 1); }
  return n;
};
const SETS = [['read', 'Note'], ['sketch', 'Sketch'], ['cards', 'Cards'], ['quiz', 'Quiz']];
const done = (k) => (k === 'quiz' ? !!st.sets.quiz : !!st.sets[k]);
const nextSet = () => (SETS.find(([k]) => !done(k)) || SETS[0])[0];
const dueCards = () => CARDS.filter((c) => !st.cards[c.id] || st.cards[c.id].due <= Date.now());

function toast(msg, href) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${href ? `<a href="${href}" target="_blank" rel="noopener">Open Claude</a>` : ''}`;
  t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 6000);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0;font-size:16px';
    document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* no-op */ } a.remove(); return ok;
  }
}
const plain = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
function askPrompt(extra) {
  const notes = TOPIC.sections.map((s) => `## ${s.title}\n${plain(s.html)}`).join('\n\n');
  return `Act as a university professor of medical biochemistry teaching second-year medical students. Answer at full professor depth with mechanisms, numbers and clinical correlation.\n\nTopic: ${TOPIC.subject} topic ${TOPIC.number}, ${TOPIC.full}.\n\n${extra}\n\nRules: base your answer on the course-note passages below and cite them (file and page). Say clearly when something is not covered by the passages, and label any added textbook content "Beyond the notes". If the notes seem wrong, say so.\n\nSources: ${TOPIC.sources.join('; ')}.\n\nPassages:\n${notes}`;
}
async function ask(extra) {
  const ok = await copy(askPrompt(extra));
  toast(ok ? 'Copied. Paste it into Claude.' : 'Could not copy on this device.', ok ? 'https://claude.ai/new' : '');
}

/* ---------- router ---------- */
const ui = { tab: 'today', seg: 'read' };
function go(tab, seg) {
  if (tab !== 'topic') setDrawing(false);
  queueMicrotask(drawTools);
  if (seg) ui.seg = seg;
  ui.tab = tab;
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('on', s.id === 's-' + tab));
  document.querySelectorAll('.tab').forEach((b) => (b.dataset.tab === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')));
  ({ today: renderToday, topic: renderTopic, progress: renderProgress })[tab]();
  scrollTo({ top: 0 });
  history.replaceState(null, '', '#' + tab);
}

/* ---------- today ---------- */
function renderToday() {
  const n = streak(); const now = new Date(); const mon = new Date(now); mon.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const days = 'MTWTFSS'.split('').map((l, i) => { const d = new Date(mon); d.setDate(mon.getDate() + i); const k = dkey(d);
    return `<div class="day ${st.activity[k] ? 'on' : ''} ${k === dkey() ? 'today' : ''}"><i>${st.activity[k] ? ic('check') : ''}</i>${l}</div>`; }).join('');
  const dn = SETS.filter(([k]) => done(k)).length; const due = dueCards().length;
  const label = dn === 0 ? 'Start studying' : dn === 4 ? 'Go again' : 'Continue';
  $('#s-today').innerHTML = `
    <div class="brand"><b>R</b>Rounds<button class="themebtn" data-act="update">Update</button><button class="themebtn" data-act="theme">${document.documentElement.dataset.theme === 'light' ? 'Dark mode' : 'Light mode'}</button></div>
    <div class="upbanner" id="upbanner" hidden>A new version is ready. <button data-act="update">Update now</button></div>
    <h1 style="margin-top:18px">Today</h1>
    <div class="streak"><b>${n}</b><span>${n === 0 ? 'day streak. Finish one step to start one.' : n === 1 ? 'day streak' : 'day streak'}</span></div>
    <div class="week" aria-label="This week">${days}</div>
    <div class="hero">
      <h2>${esc(TOPIC.title)}</h2>
      <p>${esc(TOPIC.subject)} · topic ${TOPIC.number} · about ${TOPIC.minutes} min</p>
      <div class="pips" aria-label="${dn} of 4 steps done">${SETS.map(([k, l]) => `<div class="pip ${done(k) ? 'done' : ''}"><i></i>${l}</div>`).join('')}</div>
      <button class="btn block" data-act="start">${label}${ic('arrow')}</button>
    </div>
    <button class="line" data-act="cards"><span><b>${due} card${due === 1 ? '' : 's'} due</b><small>${due ? `Quick review, about ${Math.max(1, Math.round(due / 3))} min` : 'Nothing due. Come back later.'}</small></span>${ic('arrow')}</button>
    <div class="later"><h3>Coming next</h3><ul>${NEXT_TOPICS.map((t) => `<li><b>${t.n}</b><span>${esc(t.t)}</span></li>`).join('')}</ul>
      <p class="note">Topics are added as they are built and checked against the source notes.</p></div>`;
}

/* ---------- topic ---------- */
function renderTopic() {
  $('#s-topic').innerHTML = `
    <div class="brand">${esc(TOPIC.subject)} · topic ${TOPIC.number}</div>
    <h1 style="margin-top:14px">${esc(TOPIC.title)}</h1>
    <p class="full">${esc(TOPIC.full)}</p>
    <div class="seg" role="tablist">${SETS.map(([k, l]) => `<button role="tab" data-seg="${k}" aria-selected="${ui.seg === k}">${l}${done(k) ? '<span class="dn" title="done"></span>' : ''}</button>`).join('')}</div>
    <div id="segbody"></div>`;
  renderSeg();
}
function renderSeg() {
  if (ui.seg !== 'read') { setDrawing(false); }
  drawTools();
  document.querySelectorAll('#s-topic .seg button').forEach((b) => b.setAttribute('aria-selected', b.dataset.seg === ui.seg));
  ({ read: segNote, sketch: segSketch, cards: segCards, quiz: segQuiz })[ui.seg]($('#segbody'));
}
function segNote(el) {
  el.innerHTML = TOPIC.sections.map((s) => `<details class="sec" data-sid="${s.id}" ${s.open ? 'open' : ''}><summary>${esc(s.title)}${ic('chev')}</summary><div class="body">${s.html}</div></details>`).join('') +
    `<p class="src" style="margin-top:14px">Sources: ${TOPIC.sources.join(' · ')}</p>
     <div class="danger"><button class="btn lime" data-act="finish-read" ${st.sets.read ? 'disabled' : ''}>${st.sets.read ? 'Note done' : 'Mark note as read'}${ic('check')}</button>
     <button class="btn ghost" data-act="ask-topic">${ic('copy')}Ask Claude</button></div>`;
  mountInk(el); drawTools();
}

function drawTools() {
  const el = $('#inktools'), fab = $('#penfab'), on = isDrawing();
  fab.hidden = on || !(ui.tab === 'topic' && ui.seg === 'read');
  el.hidden = !on; if (!on) return;
  if (tool.mini) { el.className = 'inktools mini'; el.innerHTML = `<button class="tb on" data-act="ink-mini" aria-label="Show pen tools"><i class="dot" style="background:${tool.color}"></i></button>`; return; }
  el.className = 'inktools';
  el.innerHTML = COLORS.map((c) => `<button class="swatch ${tool.type !== 'erase' && tool.color === c ? 'on' : ''}" data-act="ink-color" data-c="${c}" aria-label="Pen colour" style="--c:${c}"></button>`).join('') +
    `<button class="tb ${tool.type === 'hl' ? 'on' : ''}" data-act="ink-tool" data-t="hl" aria-label="Highlighter">${ic('hl')}</button>
     <button class="tb ${tool.type === 'erase' ? 'on' : ''}" data-act="ink-tool" data-t="erase" aria-label="Eraser">${ic('erase')}</button>
     <button class="tb" data-act="ink-undo" aria-label="Undo">${ic('undo')}</button>
     <button class="tb" data-act="ink-clear" aria-label="Erase all pen marks">${ic('trash')}</button>
     <span class="brk"></span>
     ${[0, 1, 2].map((n) => `<button class="tb sz ${tool.size === n ? 'on' : ''}" data-act="ink-size" data-n="${n}" aria-label="Thickness ${n + 1}"><i style="--d:${4 + n * 4}px"></i></button>`).join('')}
     <button class="tb fg ${tool.finger ? 'on' : ''}" data-act="ink-finger" aria-pressed="${tool.finger}">${ic('hand')}<span>${tool.finger ? 'Finger draws' : 'Finger scrolls'}</span></button>
     <button class="tb" data-act="ink-mini" aria-label="Hide tools">${ic('arrow')}</button>
     <button class="tb done" data-act="pen">Done</button>`;
}

document.addEventListener('pointerup', () => document.body.classList.remove('stroking'), true);
document.addEventListener('pointercancel', () => document.body.classList.remove('stroking'), true);

document.addEventListener('ink-stylus', () => { drawTools(); toast('Stylus found. It draws; your finger scrolls.'); });

/* ph sketch */
const frac = (pK, pH) => 1 / (1 + Math.pow(10, pK - pH));
const net = (gs, pH) => gs.reduce((q, [t, pK]) => q + (t === 'acid' ? -frac(pK, pH) : 1 - frac(pK, pH)), 0);
const piOf = (gs) => { let lo = 0, hi = 14; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; net(gs, m) > 0 ? (lo = m) : (hi = m); } return (lo + hi) / 2; };
const PHC = ['#e5322d', '#ee4a24', '#f0821c', '#f2b01b', '#f2d21b', '#b9d92a', '#6cc03a', '#37b36a', '#22a9a3', '#2a9fd6', '#3a82d6', '#4b5fc8', '#5e4bbd', '#6e3fb2', '#7a3fb5'];
function segSketch(el) {
  el.innerHTML = `<label class="lbl" for="aa">Amino acid</label>
    <select id="aa">${Object.keys(AA).map((k) => `<option>${k}</option>`).join('')}</select>
    <label class="lbl" for="ph">Slide the pH</label>
    <div class="ph"><span id="phv">7.0</span><small>pH</small></div>
    <div class="strip" aria-hidden="true">${PHC.map((c, i) => `<i style="background:${c}">${i}</i>`).join('')}</div>
    <div class="mark" aria-hidden="true"><i id="ptr"></i></div>
    <input id="ph" type="range" min="0" max="14" step="0.1" value="7" aria-label="pH">
    <div class="read"><div><small>Net charge</small><b id="net">0</b></div><div><small>pI</small><b id="pi">0</b></div><div><small>Moves toward</small><b id="mv">–</b></div></div>
    <div id="grp"></div><svg class="chart" id="chart" viewBox="0 0 420 270" role="img" aria-label="Titration curve"></svg>
    <p class="src">Each group is treated independently (standard textbook approximation). Aspartate uses the course values from Lynn's notes p.147; the others are textbook values. The curve shows pH against equivalents of OH⁻ added from the fully protonated form.</p>
    <div class="danger"><button class="btn ghost" data-act="ask-sketch">${ic('copy')}Ask Claude</button></div>`;
  const sel = $('#aa'), rng = $('#ph');
  const draw = () => {
    const gs = AA[sel.value], pH = +rng.value, q = net(gs, pH), p = piOf(gs), n = gs.length;
    $('#phv').textContent = pH.toFixed(1); $('#ptr').style.left = `${(pH / 14) * 100}%`;
    const ne = $('#net'); ne.textContent = (q > 0 ? '+' : '') + q.toFixed(2); ne.className = q > 0.05 ? 'pos' : q < -0.05 ? 'neg' : '';
    $('#pi').textContent = (p + 1e-6).toFixed(2);
    $('#mv').textContent = Math.abs(q) < 0.05 ? 'nowhere' : q > 0 ? 'cathode −' : 'anode +';
    $('#grp').innerHTML = gs.map(([t, pK, l]) => { const on = (1 - frac(pK, pH)) * 100;
      return `<div class="grp"><span>${l}</span><div class="bar"><i style="width:${on}%"></i></div><span>${on.toFixed(0)}% H⁺</span></div>`; }).join('');
    const W = 420, H = 270, L = 34, B = 30, T = 8, R = 8, pw = W - L - R, ph_ = H - T - B, X = (x) => L + (x / n) * pw, Y = (y) => T + (1 - y / 14) * ph_;
    let pts = '', x0 = 0; for (let y = 0; y <= 14.001; y += 0.1) { let x = 0; gs.forEach(([, pK]) => (x += frac(pK, y))); pts += `${X(x).toFixed(1)},${Y(y).toFixed(1)} `; }
    gs.forEach(([, pK]) => (x0 += frac(pK, pH)));
    let g = ''; for (let y = 0; y <= 14; y += 2) g += `<line x1="${L}" x2="${W - R}" y1="${Y(y)}" y2="${Y(y)}" stroke="var(--s2)"/><text x="${L - 6}" y="${Y(y) + 4}" text-anchor="end">${y}</text>`;
    for (let x = 0; x <= n; x++) g += `<text x="${X(x)}" y="${H - 10}" text-anchor="middle">${x}</text>`;
    g += `<line x1="${L}" x2="${W - R}" y1="${Y(p)}" y2="${Y(p)}" stroke="var(--accent-ink)" stroke-dasharray="5 4"/><text x="${L + 6}" y="${Y(p) - 5}" style="fill:var(--accent-ink);font-weight:700">pI ${(p + 1e-6).toFixed(2)}</text>`;
    g += `<polyline points="${pts}" fill="none" stroke="var(--text)" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${X(x0)}" cy="${Y(pH)}" r="7" fill="var(--accent)" stroke="var(--bg)" stroke-width="3"/>`;
    $('#chart').innerHTML = g;
  };
  sel.onchange = () => { draw(); touch(); }; rng.oninput = () => { draw(); touch(); }; draw();
  const touch = () => { st.moves++; if (st.moves >= 6 && !st.sets.sketch) { st.sets.sketch = true; mark(); save(); toast('Sketch step done'); refreshSeg(); } else save(); };
}
const refreshSeg = () => document.querySelectorAll('#s-topic .seg button').forEach((b) => { const k = b.dataset.seg; b.querySelector('.dn')?.remove(); if (done(k)) b.insertAdjacentHTML('beforeend', '<span class="dn" title="done"></span>'); });

/* cards */
const cs = { queue: [], flipped: false, seen: 0 };
const BOX = [0.007, 1, 2, 4, 8, 16, 32]; // days; box 0 = 10 minutes
function segCards(el) { cs.queue = dueCards().map((c) => c.id); cs.flipped = false; cs.seen = 0; drawCard(el); }
function drawCard(el = $('#segbody')) {
  if (!cs.queue.length) {
    const next = Math.min(...CARDS.map((c) => (st.cards[c.id] ? st.cards[c.id].due : Infinity)));
    const when = isFinite(next) && next > Date.now() ? `Next card is due ${next - Date.now() < 36e5 ? 'in under an hour' : next - Date.now() < 864e5 ? 'later today' : 'in ' + Math.round((next - Date.now()) / 864e5) + ' days'}.` : '';
    el.innerHTML = `<div class="done-box"><h2>${cs.seen ? 'Deck done' : 'Nothing due'}</h2><p class="sub">${cs.seen ? `You reviewed ${cs.seen} card${cs.seen === 1 ? '' : 's'}.` : ''} ${when}</p><div class="danger" style="justify-content:center"><button class="btn lime" data-act="seg" data-k="quiz">Take the quiz${ic('arrow')}</button></div></div>`; return;
  }
  const c = CARDS.find((x) => x.id === cs.queue[0]);
  el.innerHTML = `<div class="deck"><div class="meta"><span>${cs.queue.length} left</span><span>Tap the card to flip</span></div>
    <button class="flash" data-act="flip" aria-label="${cs.flipped ? 'Answer. Tap to hide' : 'Question. Tap to show answer'}">${cs.flipped ? `<span class="ans">${c.a}</span>` : `<span>${c.q}<span class="hint">Tap to show the answer</span></span>`}</button>
    ${cs.flipped ? `<div class="acts"><button class="btn warn" data-act="again">Again</button><button class="btn lime" data-act="good">Got it${ic('check')}</button></div>` : `<div class="acts"><button class="btn ghost" style="grid-column:1/-1" data-act="flip">${ic('flip')}Show answer</button></div>`}</div>`;
}
function rate(good) {
  const id = cs.queue.shift(); const r = st.cards[id] || { box: 0, lapses: 0 };
  if (good) r.box = Math.min(r.box + 1, BOX.length - 1); else { r.box = 0; r.lapses = (r.lapses || 0) + 1; cs.queue.push(id); }
  r.due = Date.now() + BOX[r.box] * 864e5; st.cards[id] = r; cs.seen++; cs.flipped = false; mark();
  if (!cs.queue.length && CARDS.every((c) => st.cards[c.id]) && !st.sets.cards) { st.sets.cards = true; toast('Cards step done'); refreshSeg(); }
  save(); drawCard();
}

/* quiz */
const qs = { i: 0, picked: null, res: [] };
function segQuiz(el) {
  if (st.sets.quiz && !qs.live) { const z = st.sets.quiz; el.innerHTML = quizEnd(z.score, z.missed); return; }
  qs.live = true; drawQ(el);
}
function drawQ(el = $('#segbody')) {
  const q = QUIZ[qs.i], p = qs.picked;
  el.innerHTML = `<div class="qbar">${QUIZ.map((_, i) => `<i class="${qs.res[i] === true ? 'd' : qs.res[i] === false ? 'x' : ''}"></i>`).join('')}</div>
    <p class="src">Question ${qs.i + 1} of ${QUIZ.length}</p>
    <h2 class="q" style="margin-top:6px">${q.q}</h2>
    ${q.o.map((o, i) => `<button class="opt ${p === null ? '' : i === q.a ? 'right' : i === p ? 'wrong' : ''}" data-act="pick" data-i="${i}" ${p !== null ? 'disabled' : ''}>${o}${p !== null && i === q.a ? '<span class="m">Correct</span>' : p === i ? '<span class="m">Not this</span>' : ''}</button>`).join('')}
    ${p !== null ? `<div class="why"><b>${p === q.a ? 'Right.' : 'Not quite.'}</b> ${q.e}</div>
      <div class="danger"><button class="btn lime" data-act="next-q">${qs.i === QUIZ.length - 1 ? 'See result' : 'Next question'}${ic('arrow')}</button><button class="btn ghost" data-act="ask-q">${ic('copy')}Ask Claude</button></div>` : ''}`;
}
function quizEnd(score, missed) {
  return `<div class="done-box"><div class="score">${score}/${QUIZ.length}</div><h2 style="margin-top:10px">${score === QUIZ.length ? 'Clean sweep' : score >= QUIZ.length * 0.6 ? 'Solid' : 'Worth another pass'}</h2>
    ${missed.length ? `<p class="sub" style="margin-top:12px">Missed:</p><ul class="miss" style="text-align:left;display:inline-block">${missed.map((id) => `<li>${QUIZ.find((q) => q.id === id).q}</li>`).join('')}</ul>` : ''}
    <div class="danger" style="justify-content:center"><button class="btn lime" data-act="retake">Retake quiz</button><button class="btn ghost" data-act="seg" data-k="read">Review the note</button></div></div>`;
}

/* ---------- progress ---------- */
function renderProgress() {
  const seen = CARDS.filter((c) => st.cards[c.id]).length, weak = CARDS.filter((c) => (st.cards[c.id]?.lapses || 0) > 0);
  const z = st.sets.quiz;
  const row = (t, ok, s) => `<div class="rowp"><b>${t}</b><span class="st ${ok ? 'ok' : 'no'}">${ok ? 'Done' : 'Not yet'}</span><small>${s}</small></div>`;
  $('#s-progress').innerHTML = `<div class="brand">${esc(TOPIC.subject)} · topic ${TOPIC.number}</div><h1 style="margin-top:14px">Progress</h1>
    <p class="sub">${SETS.filter(([k]) => done(k)).length} of 4 steps done. ${streak()} day streak.</p>
    <div class="rows">
      ${row('Note', st.sets.read, 'Marked as read when you finish it.')}
      ${row('Sketch', st.sets.sketch, `${Math.min(st.moves, 99)} slider moves. Six moves complete this step.`)}
      ${row('Cards', st.sets.cards, `${seen} of ${CARDS.length} cards started.${weak.length ? ' Needs work: ' + weak.map((c) => esc(plain(c.q))).join('; ') : ''}`)}
      ${row('Quiz', !!z, z ? `Score ${z.score} of ${QUIZ.length}.${z.missed.length ? ' Missed: ' + z.missed.map((id) => esc(QUIZ.find((q) => q.id === id).q)).join('; ') : ''}` : `${QUIZ.length} questions with explanations.`)}
    </div>
    <div class="updrow"><button class="btn lime sm" data-act="update">Check for updates</button><span class="hint">Version ${APP_VERSION}</span></div>
    <div class="danger"><button class="btn ghost sm" data-act="export">${ic('copy')}Copy my progress</button><button class="btn warn sm" data-act="reset">Reset progress</button></div>
    <p class="note">Progress is saved on this device only.</p>`;
}

/* ---------- events ---------- */
document.addEventListener('click', async (e) => {
  const tb = e.target.closest('.tab'); if (tb) return go(tb.dataset.tab);
  const sg = e.target.closest('[data-seg]'); if (sg) { ui.seg = sg.dataset.seg; qs.live = false; return renderSeg(); }
  const a = e.target.closest('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'pen') { setDrawing(!isDrawing()); drawTools(); if (isDrawing()) { tool.mini = false; drawTools(); toast('Pen on. Your finger draws.'); } }
  else if (act === 'ink-color') { tool.color = a.dataset.c; if (tool.type === 'erase') tool.type = 'pen'; drawTools(); }
  else if (act === 'ink-tool') { tool.type = tool.type === a.dataset.t ? 'pen' : a.dataset.t; drawTools(); }
  else if (act === 'ink-mini') { tool.mini = !tool.mini; drawTools(); }
  else if (act === 'ink-size') { tool.size = +a.dataset.n; drawTools(); }
  else if (act === 'ink-undo') { if (!undo()) toast('Nothing to undo.'); }
  else if (act === 'ink-finger') { tool.finger = !tool.finger; drawTools(); toast(tool.finger ? 'Your finger draws now.' : 'Your finger scrolls; a stylus draws.'); }
  else if (act === 'ink-clear') { if (hasInk() && confirm('Erase all your pen marks on the notes?')) { clearAll(); toast('Pen marks erased.'); } }
  else if (act === 'theme') { const t = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = t; try { localStorage.setItem('rounds:theme', t); } catch { /* private mode */ } $('meta[name=theme-color]').content = t === 'light' ? '#f2f4f6' : '#0e1013'; renderToday(); }
  else if (act === 'start') go('topic', nextSet());
  else if (act === 'cards') go('topic', 'cards');
  else if (act === 'seg') { ui.seg = a.dataset.k; qs.live = false; renderTopic(); scrollTo({ top: 0 }); }
  else if (act === 'finish-read') { st.sets.read = true; mark(); save(); toast('Note step done'); renderTopic(); }
  else if (act === 'ask-topic') ask('My question: explain the key ideas of this topic as if for an oral exam, then give me three tricky questions to test me.');
  else if (act === 'ask-sketch') ask('My question: walk me through how the net charge of lysine and aspartate changes from pH 0 to 14, and how to read the pI off a titration curve.');
  else if (act === 'flip') { cs.flipped = !cs.flipped; drawCard(); }
  else if (act === 'again') rate(false);
  else if (act === 'good') rate(true);
  else if (act === 'pick') { if (qs.picked === null) { qs.picked = +a.dataset.i; qs.res[qs.i] = qs.picked === QUIZ[qs.i].a; mark(); drawQ(); } }
  else if (act === 'next-q') {
    if (qs.i < QUIZ.length - 1) { qs.i++; qs.picked = null; drawQ(); }
    else { const missed = QUIZ.filter((_, i) => !qs.res[i]).map((q) => q.id); const score = QUIZ.length - missed.length;
      st.sets.quiz = { score, missed }; save(); qs.live = false; qs.i = 0; qs.picked = null; qs.res = []; refreshSeg(); $('#segbody').innerHTML = quizEnd(score, missed); toast('Quiz step done'); }
  }
  else if (act === 'ask-q') { const q = QUIZ[qs.i]; ask(`My question: I was asked "${q.q}" with options ${q.o.map((o, i) => `${i + 1}) ${o}`).join(' ')}. I chose option ${qs.picked + 1}. Explain the correct reasoning step by step and why each wrong option is wrong.`); }
  else if (act === 'retake') { st.sets.quiz = null; save(); qs.i = 0; qs.picked = null; qs.res = []; qs.live = true; refreshSeg(); drawQ(); }
  else if (act === 'export') { copy(JSON.stringify(st, null, 1)).then((ok) => toast(ok ? 'Progress copied.' : 'Could not copy.')); }
  else if (act === 'update') {
    toast('Checking…');
    try {
      const regs = navigator.serviceWorker ? await navigator.serviceWorker.getRegistrations() : [];
      await Promise.all(regs.map((r) => r.unregister()));
      if (window.caches) await Promise.all((await caches.keys()).map((k) => caches.delete(k)));
    } catch { /* offline or unsupported: reload anyway */ }
    location.replace(location.pathname + '?u=' + Date.now() + location.hash);
  }
  else if (act === 'reset') { if (confirm('Reset all progress on this device?')) { st = blank(); save(); renderProgress(); toast('Progress reset.'); } }
});

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
if (document.documentElement.dataset.theme === 'light') $('meta[name=theme-color]').content = '#f2f4f6';
go(['today', 'topic', 'progress'].includes(location.hash.slice(1)) ? location.hash.slice(1) : 'today');
