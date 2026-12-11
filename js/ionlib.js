// Helpers for the Ion channels topic. Section ids are i01, i02 ... ; question ids i01-1, i01-2 ...
const ishuf = (x, seed) => {
  let h = 2166136261; for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const idx = x.o.map((_, i) => i);
  for (let i = idx.length - 1; i > 0; i--) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return { ...x, o: idx.map((i) => x.o[i]), a: Array.isArray(x.a) ? x.a.map((k) => idx.indexOf(k)).sort((m, n) => m - n) : idx.indexOf(x.a) };
};
export const isec = (num, title, html, qs) => {
  const id = 'i' + String(num).padStart(2, '0');
  return { id, num, title, html, qb: qs.map((x, i) => ishuf({ ...x, id: `${id}-${i + 1}` }, `${id}-${i + 1}`)) };
};
export const imore = (sec, qs) => { qs.forEach((x) => { const id = `${sec.id}-${sec.qb.length + 1}`; sec.qb.push(ishuf({ ...x, id }, id)); }); };
// Pictures from the lecture note (embedded figures) and page crops: files are img/ion/<name>.webp
export const ifigs = (list, label = 'Figures') =>
  `<details class="orig"><summary>${label} (${list.length})</summary>` +
  list.map(([f, c]) => `<figure class="fg"><img src="img/ion/${f}.webp" alt="${c.replace(/"/g, '')}" loading="lazy"><figcaption>${c}</figcaption></figure>`).join('') +
  '</details>';
