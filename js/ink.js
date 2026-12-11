// Pen markup on the notes. Strokes are vectors saved on this device only.
const INK_KEY = 'rounds:ink:v1';
let store = {};
try { store = JSON.parse(localStorage.getItem(INK_KEY) || '{}'); } catch { store = {}; }
const persist = () => { try { localStorage.setItem(INK_KEY, JSON.stringify(store)); } catch { /* storage full or private mode */ } };

export const tool = { type: 'pen', color: '#ff5a4d', finger: true, size: 1, sawPen: false };
const WID = { pen: [1.6, 2.8, 5], hl: [12, 20, 30] };
export const COLORS = ['#ff5a4d', '#3d9bff', '#35c24a', '#ffa62b'];
let drawing = false;
const layers = new Map();
const undoStack = new Map();

const scaleOf = (L) => { const d = store[L.sid]; return d && d.w ? L.body.clientWidth / d.w : 1; };

function stroke(ctx, s, k) {
  const p = s.p; if (p.length < 2) return;
  ctx.save();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.strokeStyle = s.c; ctx.lineWidth = s.t * k; ctx.globalAlpha = s.h ? 0.35 : 1;
  ctx.beginPath(); ctx.moveTo(p[0] * k, p[1] * k);
  if (p.length === 2) ctx.lineTo(p[0] * k + 0.1, p[1] * k);
  for (let i = 2; i < p.length - 2; i += 2) {
    const mx = (p[i] + p[i + 2]) / 2, my = (p[i + 1] + p[i + 3]) / 2;
    ctx.quadraticCurveTo(p[i] * k, p[i + 1] * k, mx * k, my * k);
  }
  if (p.length >= 4) ctx.lineTo(p[p.length - 2] * k, p[p.length - 1] * k);
  ctx.stroke(); ctx.restore();
}

function redraw(L) {
  const { ctx, cv } = L; ctx.clearRect(0, 0, cv.width, cv.height);
  const d = store[L.sid]; if (!d) return;
  const k = scaleOf(L);
  d.s.forEach((s) => stroke(ctx, s, k));
}

function size(L) {
  const w = L.body.clientWidth, h = L.body.clientHeight; if (!w || !h) return;
  const dpr = window.devicePixelRatio || 1;
  L.cv.width = Math.round(w * dpr); L.cv.height = Math.round(h * dpr);
  L.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  redraw(L);
}

function snapshot(L) {
  const h = undoStack.get(L.sid) || []; h.push(JSON.stringify(store[L.sid] ? store[L.sid].s : [])); if (h.length > 25) h.shift(); undoStack.set(L.sid, h);
}

function eraseAt(L, pt) {
  const d = store[L.sid]; if (!d) return false;
  const k = scaleOf(L), r = 14; let hit = false;
  const keep = d.s.filter((s) => {
    for (let i = 0; i < s.p.length; i += 2) if (Math.hypot(s.p[i] * k - pt.x, s.p[i + 1] * k - pt.y) < r) { hit = true; return false; }
    return true;
  });
  if (hit) { if (!L.erased) { snapshot(L); L.erased = true; } d.s = keep; redraw(L); }
  return hit;
}

function attach(L) {
  const cv = L.cv; let cur = null, scroll = null, vel = 0, lastT = 0;
  const local = (e) => { const r = cv.getBoundingClientRect(), w = L.body.clientWidth, h = L.body.clientHeight; return { x: (e.clientX - r.left) * (w / (r.width || w)), y: (e.clientY - r.top) * (h / (r.height || h)) }; };
  cv.addEventListener('pointerdown', (e) => {
    if (!drawing) return;
    if (e.pointerType === 'pen' && !tool.sawPen) { tool.sawPen = true; tool.finger = false; document.dispatchEvent(new CustomEvent('ink-stylus')); }
    try { cv.setPointerCapture(e.pointerId); } catch { /* synthetic or ended pointer */ }
    if (e.pointerType === 'touch' && !tool.finger) { scroll = e.clientY; vel = 0; lastT = e.timeStamp; return; }
    e.preventDefault();
    const pt = local(e);
    if (tool.type === 'erase') { L.erased = false; L.busy = true; document.body.classList.add('stroking'); cur = { erase: true }; eraseAt(L, pt); return; }
    const hl = tool.type === 'hl';
    L.busy = true; document.body.classList.add('stroking');
    cur = { c: tool.color, h: hl ? 1 : 0, t: WID[hl ? 'hl' : 'pen'][tool.size], p: [pt.x, pt.y], k: scaleOf(L), px: pt.x, py: pt.y };
  });
  cv.addEventListener('pointermove', (e) => {
    if (scroll !== null) { const dy = scroll - e.clientY, dt = Math.max(1, e.timeStamp - lastT); vel = dy / dt; lastT = e.timeStamp; scrollBy(0, dy); scroll = e.clientY; return; }
    if (!cur) return;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) {
      const pt = local(ev);
      if (cur.erase) { eraseAt(L, pt); continue; }
      if (Math.hypot(pt.x - cur.px, pt.y - cur.py) < 1.2) continue;
      L.ctx.save(); L.ctx.lineCap = 'round'; L.ctx.strokeStyle = cur.c; L.ctx.lineWidth = cur.t; L.ctx.globalAlpha = cur.h ? 0.35 : 1;
      L.ctx.beginPath(); L.ctx.moveTo(cur.px, cur.py); L.ctx.lineTo(pt.x, pt.y); L.ctx.stroke(); L.ctx.restore();
      cur.p.push(pt.x, pt.y); cur.px = pt.x; cur.py = pt.y;
    }
  });
  const end = () => {
    if (scroll !== null) { scroll = null; let v = vel * 16; const step = () => { if (Math.abs(v) < 0.4) return; scrollBy(0, v); v *= 0.94; requestAnimationFrame(step); }; if (Math.abs(vel) > 0.1) step(); return; }
    if (!cur) return;
    if (cur.erase) { persist(); } else if (cur.p.length >= 2) {
      const d = store[L.sid] || (store[L.sid] = { w: L.body.clientWidth, s: [] });
      const k = scaleOf(L); snapshot(L);
      d.s.push({ c: cur.c, h: cur.h, t: cur.t / k, p: cur.p.map((n) => +(n / k).toFixed(1)) });
      persist(); redraw(L);
    }
    cur = null;
  };
  cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('lostpointercapture', end);
  cv.addEventListener('contextmenu', (e) => { if (drawing) e.preventDefault(); });
}

export function mountInk(container) {
  layers.clear();
  container.querySelectorAll('details.sec').forEach((d) => {
    const sid = d.dataset.sid, body = d.querySelector('.body'); if (!sid || !body) return;
    const cv = document.createElement('canvas'); cv.className = 'inkcv'; cv.setAttribute('aria-hidden', 'true'); body.appendChild(cv);
    const L = { sid, body, cv, ctx: cv.getContext('2d') }; layers.set(sid, L); attach(L);
    new ResizeObserver(() => { if (!L.busy) size(L); }).observe(body);
    d.addEventListener('toggle', () => size(L));
  });
  document.body.classList.toggle('inking', drawing);
}
export const isDrawing = () => drawing;
export function setDrawing(on) { drawing = on; document.body.classList.toggle('inking', on); }
export function undo() {
  const L = layers.get(lastTouched) || [...layers.values()].find((l) => (undoStack.get(l.sid) || []).length);
  const h = L && undoStack.get(L.sid); if (!h || !h.length) return false;
  const prev = JSON.parse(h.pop());
  if (!store[L.sid]) store[L.sid] = { w: L.body.clientWidth, s: [] };
  store[L.sid].s = prev; persist(); redraw(L); return true;
}
let lastTouched = null;
document.addEventListener('pointerdown', (e) => { const d = e.target.closest && e.target.closest('details.sec'); if (d) lastTouched = d.dataset.sid; }, true);
export function clearAll() { layers.forEach((L) => { snapshot(L); }); Object.keys(store).forEach((k) => { store[k].s = []; }); persist(); layers.forEach(redraw); }
export const hasInk = () => Object.values(store).some((d) => d.s && d.s.length);
