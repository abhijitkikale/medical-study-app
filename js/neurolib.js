// Small helpers for writing a topic: every paragraph is tagged From the notes (n), Beyond the notes (b) or Check this (c).
const NT = { n: 'From the notes', b: 'Beyond the notes', c: 'Check this' };
export const nt = (k) => `<span class="tg ${k}">${NT[k]}</span>`;
export const pn = (t) => `<p>${nt('n')}${t}</p>`;
export const pb = (t) => `<p>${nt('b')}${t}</p>`;
export const pc = (t) => `<div class="callout c">${nt('c')}${t}</div>`;
export const nlead = (t) => `<p class="lead">${t}</p>`;
export const nul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
export const nsrc = (t) => `<p class="src">${t}</p>`;
export const ntb = (head, rows) => `<div class="tw"><table><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
// A pathway: steps [name, enzyme/cofactor note] drawn as a vertical chain on phones.
export const nflow = (steps) => `<div class="flow" role="img" aria-label="Pathway">${steps.map(([s, e]) => `<div class="fs"><b>${s}</b>${e ? `<small>${e}</small>` : ''}</div>`).join('')}</div>`;
// One multiple-choice question: Q(stem, [options], index of right option, explanation, isExamQuestion)
export const Q = (q, o, a, e, ex) => ({ q, o, a, e, ex: !!ex });
// Select-all-that-apply question (the Pool's usual format): QM(stem, [options], [right indexes], explanation)
export const QM = (q, o, a, e) => ({ q: q + ' <i class="qm">Select all that apply.</i>', o, a, e, ex: false, multi: true });
// One section. id is n01..n36; its questions get ids n01-1, n01-2 ...
// Options are shuffled with a fixed seed per question, so the order is stable but the right answer is not always in the same place.
const shuf = (x, seed) => {
  let h = 2166136261; for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const idx = x.o.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...x, o: idx.map((i) => x.o[i]), a: Array.isArray(x.a) ? x.a.map((k) => idx.indexOf(k)).sort((m, n) => m - n) : idx.indexOf(x.a) };
};
export const nsec = (num, title, html, qs) => {
  const id = 'n' + String(num).padStart(2, '0');
  return { id, num, title, html, qb: qs.map((x, i) => shuf({ ...x, id: `${id}-${i + 1}` }, `${id}-${i + 1}`)) };
};

// Add more questions to a finished section (ids continue n01-5, n01-6 ...)
export const nmore = (sec, qs) => { qs.forEach((x) => { const id = `${sec.id}-${sec.qb.length + 1}`; sec.qb.push(shuf({ ...x, id }, id)); }); };
