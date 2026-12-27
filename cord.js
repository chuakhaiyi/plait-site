/* The cord: three strands plaited along any line. It draws the lettering and the strand that runs down the page.
   A flat three-strand plait seen from above is x = sin(t), height = sin(2t), one third of a turn apart. */
const STRANDS = ['claude', 'chatgpt', 'gemini'], TURN = Math.PI * 2;
const still = matchMedia('(prefers-reduced-motion:reduce)');

// Lowercase letters as single lines. Baseline 0, x-height -100. The last line of a letter lies on top.
const BOWL_L = 'M100 -62C92 -86 74 -100 50 -100C20 -100 0 -78 0 -50C0 -22 20 0 50 0C74 0 92 -14 100 -38', BOWL_R = 'M0 -62C8 -86 26 -100 50 -100C80 -100 100 -78 100 -50C100 -22 80 0 50 0C26 0 8 -14 0 -38';
const ARCH = 'M0 -52C4 -82 22 -100 46 -100C74 -100 90 -82 90 -54V0';
const GLYPH = {
  a: [100, BOWL_L, 'M100 -104V0'], b: [100, BOWL_R, 'M0 -165V4'], c: [94, 'M92 -76C82 -92 68 -100 50 -100C20 -100 0 -78 0 -50C0 -22 20 0 50 0C68 0 82 -8 92 -24'],
  d: [100, BOWL_L, 'M100 -165V4'], e: [100, 'M4 -52H98C98 -82 78 -100 50 -100C20 -100 0 -78 0 -50C0 -22 20 0 50 0C68 0 82 -8 92 -22'], f: [62, 'M0 -100H60', 'M70 -160C42 -170 26 -152 26 -122V4'],
  g: [100, BOWL_L, 'M100 -104V10C100 42 80 60 50 60C30 60 16 54 6 42'], h: [90, ARCH, 'M0 -165V4'], i: [0, 'M0 -104V4', '.0 -148'], j: [26, 'M26 -104V20C26 46 12 60 -8 58', '.26 -148'],
  k: [84, 'M80 -102L4 -44', 'M30 -64L86 4', 'M0 -165V4'], l: [30, 'M0 -165V-32C0 -10 10 0 32 0'], m: [144, 'M72 -52C76 -82 90 -100 110 -100C132 -100 144 -84 144 -58V4', 'M0 -52C4 -82 18 -100 38 -100C60 -100 72 -84 72 -58V4', 'M0 -104V4'],
  n: [90, ARCH, 'M0 -104V4'], o: [100, 'M50 -100C20 -100 0 -78 0 -50C0 -22 20 0 50 0C80 0 100 -22 100 -50C100 -78 80 -100 50 -100'], p: [100, BOWL_R, 'M0 -104V64'], q: [100, BOWL_L, 'M100 -104V64'],
  r: [52, 'M0 -50C4 -82 22 -100 54 -98', 'M0 -104V4'], s: [80, 'M76 -80C66 -94 54 -100 38 -100C16 -100 4 -90 4 -74C4 -38 80 -62 80 -26C80 -8 62 0 40 0C22 0 8 -6 0 -20'], t: [60, 'M-6 -100H60', 'M24 -146V-34C24 -10 36 0 60 0'],
  u: [90, 'M0 -104V-46C0 -18 16 0 44 0C68 0 86 -16 90 -45', 'M90 -104V4'], v: [84, 'M0 -102L36 -12C40 -2 44 -2 48 -12L84 -102'], w: [132, 'M0 -102L30 -12C33 -2 37 -2 40 -12L62 -78C65 -86 67 -86 70 -78L92 -12C95 -2 99 -2 102 -12L132 -102'],
  x: [84, 'M84 -102L0 4', 'M0 -102L84 4'], y: [86, 'M0 -102L42 -4', 'M86 -102L36 24C26 48 14 60 -6 58'], z: [80, 'M2 -100H64C80 -100 80 -92 71 -81L9 -19C0 -8 0 0 16 0H80'],
};

const probe = document.createElementNS('http://www.w3.org/2000/svg', 'path');
// A line as points with a direction, a size k and a phase, so that turns stay even when the size changes.
function trace(d, step, { k = 1, at = [0, 0], scale = 1, turn = 54, ph = 0 } = {}) {
  probe.setAttribute('d', d); const len = probe.getTotalLength(), n = Math.max(2, Math.round(len * scale / step)), P = [];
  for (let i = 0; i <= n; i++) { const s = len * i / n, q = probe.getPointAtLength(s), z = typeof k === 'function' ? k(s / len, q) : k; P.push({ x: at[0] + q.x * scale, y: at[1] + q.y * scale, k: z, ph }); ph += TURN * (len * scale / n) / (turn * z); }
  P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; p.tx = (b.x - a.x) / l; p.ty = (b.y - a.y) / l; });
  return P;
}

let INK = null;
function inks(el = document.documentElement) { const c = getComputedStyle(el), v = n => c.getPropertyValue(n).trim(); return { ai: STRANDS.map(a => v('--' + a)), dark: c.colorScheme === 'dark' }; }

/* Draws points from..to. look: { A swing, w strand width, lead 0..1 per strand, loose(p) 0..1, ink, cut } */
function plait(g, P, from, to, look) {
  const { A = 8.4, w = 9, lead, loose, ink = INK, cut } = look, n = P.length; from = Math.max(0, from); to = Math.min(n - 1, to); if (to - from < 1) return;
  const pos = (i, s) => { const p = P[i], f = loose ? loose(p, i) : 0, o = Math.sin(p.ph + s * TURN / 3) * A * p.k * (1 + f * 1.5); return [p.x - p.ty * o, p.y + p.tx * o]; };
  const wide = (i, s) => w * P[i].k * (lead ? .62 + .72 * lead(P[i], s) : 1);
  const line = (a, b, s, dx = 0, dy = 0) => { g.beginPath(); for (let i = a; i <= b; i++) { const q = pos(i, s); i === a ? g.moveTo(q[0] + dx, q[1] + dy) : g.lineTo(q[0] + dx, q[1] + dy); } };
  g.lineJoin = 'round';
  if (cut) { g.globalCompositeOperation = 'destination-out'; g.lineCap = 'butt'; g.lineWidth = (A * 2 + w * 1.5) * P[from].k; g.beginPath(); for (let i = from; i <= to; i++) g.lineTo(P[i].x, P[i].y); g.stroke(); g.globalCompositeOperation = 'source-over'; }
  const strand = (a, b, s) => {
    const m = (a + b) >> 1, W = wide(m, s); g.lineCap = 'round'; g.strokeStyle = ink.ai[s]; g.lineWidth = W; line(a, b, s); g.stroke();
    if (W < 3) return;
    // Fibres run at a slant across the strand, then light falls on its upper left side.
    g.lineCap = 'butt'; g.strokeStyle = ink.dark ? 'rgba(20,10,30,.2)' : 'rgba(20,10,40,.17)'; g.lineWidth = Math.max(.7, W * .07); g.beginPath();
    const every = Math.max(1, Math.round(W * .34 / Math.hypot(P[1].x - P[0].x, P[1].y - P[0].y)));
    for (let i = Math.ceil(a / every) * every; i < b; i += every) { const q = pos(i, s), r = pos(Math.min(n - 1, i + 1), s), l = Math.hypot(r[0] - q[0], r[1] - q[1]) || 1, tx = (r[0] - q[0]) / l, ty = (r[1] - q[1]) / l, h = W * .46, e = W * .34; g.moveTo(q[0] - ty * h - tx * e, q[1] + tx * h - ty * e); g.lineTo(q[0] + ty * h + tx * e, q[1] - tx * h + ty * e); }
    g.stroke(); g.lineCap = 'round'; g.strokeStyle = ink.dark ? 'rgba(255,255,255,.34)' : 'rgba(255,255,255,.3)'; g.lineWidth = W * .2; line(a, b, s, -W * .17, -W * .19); g.stroke();
  };
  // Runs where a strand is under are drawn first. Runs where it is over cut a gap below themselves.
  const over = [];
  for (let s = 0; s < 3; s++) { const up = i => Math.sin(2 * (P[i].ph + s * TURN / 3)) > 0; let a = from; for (let i = from + 1; i <= to; i++) if (i === to || up(i) !== up(a)) { up(a) ? over.push([a, i, s]) : strand(a, i, s); a = i; } }
  for (const [a, b, s] of over) { g.globalCompositeOperation = 'destination-out'; g.lineCap = 'butt'; g.lineWidth = wide((a + b) >> 1, s) * 1.42; line(a, b, s); g.stroke(); g.globalCompositeOperation = 'source-over'; strand(a, b, s); }
}

/* A word made of cord on its own canvas. It plaits itself in, and the strands part near the pointer. */
class CordWord {
  constructor(cv, word, { fit = 1, gap = 48, weave = true, max = Infinity, onEnd } = {}) { Object.assign(this, { cv, word, fit, gap, max, onEnd, head: weave && !still.matches ? 0 : 1, part: 0, want: 0, mx: 0, my: 0 }); this.g = cv.getContext('2d');
    const host = cv.parentElement; host.addEventListener('pointermove', e => { if (still.matches || e.pointerType === 'touch') return; const r = cv.getBoundingClientRect(); this.mx = e.clientX - r.left; this.my = e.clientY - r.top; this.want = 1; this.run(); }); host.addEventListener('pointerleave', () => { this.want = 0; this.run(); });
    this.v = 0; this.layout(); this.draw(); }
  set(word) { this.word = word; this.layout(); this.draw(); }
  layout() {
    const box = this.cv.parentElement, W = box.clientWidth, L = []; let x = 0; const pad = 34; // room for the loose ends while it plaits
    for (const c of this.word.toLowerCase()) { const q = GLYPH[c]; if (!q) { x += 46; continue; } for (const d of q.slice(1)) L.push([d, x]); x += q[0] + this.gap; }
    const low = /[gjpqy]/.test(this.word), tall = /[bdfhijklt]/.test(this.word), top = (tall ? 165 : 100) + pad, H = top + pad + (low ? 62 : 4), w = Math.max(60, x - this.gap) + pad * 2, z = this.z = Math.min(W * this.fit / (w - 34), this.max / (H - 34));
    this.W = Math.ceil(w * z); this.H = Math.ceil(H * z); const r = this.r = Math.min(2, devicePixelRatio || 1); this.cv.width = this.W * r; this.cv.height = this.H * r; this.cv.style.width = this.W + 'px'; this.cv.style.margin = `${-17 * z}px 0 ${-17 * z}px ${-19 * z}px`; this.cv.style.height = this.H + 'px';
    this.lines = L.map(([d, lx]) => d[0] === '.' ? { dot: d.slice(1).split(' ').map((v, i) => (+v + (i ? top : lx + pad)) * z) } : { P: trace(d, Math.max(2.4, 3.2 * z), { k: z, at: [(lx + pad) * z, top * z], scale: z }) });
    this.count = this.lines.reduce((n, l) => n + (l.P?.length || 12), 0); this.end = this.lines.findLast(l => l.P)?.P.at(-1);
  }
  weave() { this.head = still.matches ? 1 : 0; this.t0 = 0; this.run(); }
  draw() {
    const { g, r, z } = this; INK ||= inks(); const ink = this.ink || INK; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, this.W, this.H); const R = 62 * z, f = this.part;
    // Letters start one after the other and overlap in time, like hands moving along.
    const N = this.lines.length; this.lines.forEach((l, i) => {
      const s = i / N * .55, t = Math.max(0, Math.min(1, (this.head - s) / .45)), e = 1 - (1 - t) ** 3; if (!t) return;
      if (l.dot) { const [x, y] = l.dot, q = 14.5 * z * e; g.fillStyle = ink.ai[1]; g.beginPath(); g.arc(x, y, q, 0, TURN); g.fill(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.arc(x - q * .3, y - q * .34, q * .26, 0, TURN); g.fill(); return; }
      const h = Math.round(e * (l.P.length - 1)); plait(g, l.P, 0, h, { ink, cut: i > 0 && !l.first, loose: (p, j) => (t < 1 ? Math.max(0, 1 - (h - j) / 26) * .9 : 0) + (f > .01 ? f * Math.exp(-((p.x - this.mx) ** 2 + (p.y - this.my) ** 2) / (R * R)) : 0) });
    });
  }
  run() { if (this.on) return; this.on = true; let was = 0; const tick = now => { const gone = was ? (now - was) / 1000 : 0, dt = Math.min(.032, gone); was = now; if (this.head < 1) { this.head = Math.min(1, this.head + Math.min(.12, gone) / 2.1); if (this.head === 1) this.onEnd?.(); }
    this.v += ((this.want - this.part) * 170 - this.v * 15) * dt; this.part += this.v * dt; this.draw(); const live = this.head < 1 || Math.abs(this.v) > .01 || Math.abs(this.want - this.part) > .005 || this.want; if (live) requestAnimationFrame(tick); else { this.part = 0; this.on = false; this.draw(); } }; requestAnimationFrame(tick); }
}

/* The strand down the page. Tiles of canvas exist only near the screen, so a long page costs little memory. */
class PageCord {
  constructor(host, route) { this.host = host; this.route = route; this.head = 0; this.tiles = new Map(); this.layout(); addEventListener('scroll', () => this.run(), { passive: true }); }
  layout() {
    const r = this.route(); this.T = 700; for (const t of this.tiles.values()) t.remove(); this.tiles.clear(); this.W = this.host.clientWidth; this.H = this.host.clientHeight; if (!r) { this.P = []; return; }
    this.P = trace(r.d, 5, { k: r.k, ph: r.ph }); let m = -1e9, run = 0; this.leads = r.leads;
    this.P.forEach((p, i) => { m = Math.max(m, p.y); if (i) run += Math.abs(p.x - this.P[i - 1].x); p.m = m; p.r = run; }); this.head = Math.min(this.head, this.P.length - 1); if (still.matches) this.head = this.P.length - 1; this.run();
  }
  goal() { const y = scrollY + innerHeight * .82 - this.host.getBoundingClientRect().top - scrollY; let a = 0, b = this.P.length - 1; while (a < b) { const c = (a + b + 1) >> 1; this.P[c].m <= y ? a = c : b = c - 1; } return a; }
  paint(i) { const c = this.tiles.get(i); if (!c) return; const g = c.g, r = c.r, pad = 30, y0 = i * this.T; g.setTransform(r, 0, 0, r, 0, -y0 * r); g.clearRect(0, y0, this.W, this.T); INK ||= inks();
    // Each stretch of the path that crosses this tile, cut at strand turns so tiles meet without a seam.
    let a = -1; const h = Math.floor(this.head); for (let j = 0; j <= h + 1; j++) { const p = this.P[j], inside = j <= h && p && p.y > y0 - pad && p.y < y0 + this.T + pad; if (inside && a < 0) a = j; if (!inside && a >= 0) { plait(g, this.P, a, j - 1, { A: 8.4, w: 9, lead: (p, s) => { const [x, y, f] = this.lead(p.y), v = q => q < 0 ? .53 : +(s === q); return v(x) * (1 - f) + v(y) * f; }, loose: (p, q) => still.matches || this.head >= this.P.length - 1 ? 0 : Math.max(0, 1 - (this.head - q) / 22) * .8 }); a = -1; } } }
  // Which strand leads at this height, and how far the change to the next one is.
  lead(y) { const L = this.leads; let i = 0; while (i < L.length - 1 && y > L[i + 1][0]) i++; const n = L[i + 1]; if (!n) return [L[i][1], L[i][1], 0]; const f = Math.max(0, Math.min(1, 1 - (n[0] - y) / 160)); return [L[i][1], n[1], f]; }
  see() { const top = -this.host.getBoundingClientRect().top, a = Math.max(0, Math.floor((top - 300) / this.T)), b = Math.min(Math.ceil(this.H / this.T) - 1, Math.floor((top + innerHeight + 300) / this.T));
    for (const [i, c] of this.tiles) if (i < a || i > b) { c.width = 0; c.remove(); this.tiles.delete(i); }
    for (let i = a; i <= b; i++) if (!this.tiles.has(i)) { const c = document.createElement('canvas'), r = c.r = Math.min(2, devicePixelRatio || 1); c.width = this.W * r; c.height = this.T * r; c.style.cssText = `position:absolute;left:0;top:${i * this.T}px;width:${this.W}px;height:${this.T}px`; c.g = c.getContext('2d'); this.host.append(c); this.tiles.set(i, c); this.paint(i); } }
  redraw() { for (const i of this.tiles.keys()) this.paint(i); }
  run() { if (this.on || !this.P.length) return; this.on = true; const tick = () => { this.see(); const go = this.held ? 0 : this.goal(); if (go > this.head) { const was = this.head; this.head = Math.min(go, this.head + Math.max(1.2, (go - this.head) * .085)); const ys = [was - 24, this.head].map(j => this.P[Math.max(0, Math.floor(j))].y); let lo = Math.min(...ys), hi = Math.max(...ys); const q = this.P; for (let j = Math.max(0, Math.floor(was) - 24); j <= this.head; j += 8) { lo = Math.min(lo, q[j].y); hi = Math.max(hi, q[j].y); } for (let i = Math.floor((lo - 30) / this.T); i <= Math.floor((hi + 30) / this.T); i++) this.paint(i); requestAnimationFrame(tick); } else this.on = false; }; requestAnimationFrame(tick); }
}
