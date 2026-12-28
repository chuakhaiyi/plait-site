/* The design page: every sample is drawn by the same code as the site and the app. */
const word = new CordWord($('word'), 'untangle', { gap: 44, max: 380 }); word.weave();
$('say').oninput = e => { const t = e.target.value.toLowerCase().replace(/[^a-z ]/g, '') || 'plait'; word.set(t); word.head = still.matches ? 1 : .3; word.run(); };

const bar = (a, v, on, d) => `<path stroke="var(--${a})" stroke-width="${on ? 9 : 3}" opacity="${on ? 1 : .45}" d="${d || `M0 ${46 + v * 24}H300`}"/>`;
$('laws').innerHTML = [
  [bar('gemini', -1) + bar('claude', 0, 1) + bar('chatgpt', 1), 'Middle and thick', 'This AI is doing the work.'],
  [bar('claude', -1) + bar('chatgpt', 0, 1) + bar('gemini', 1), 'Edge and thin', 'These AIs have been here and can come back.'],
  [bar('claude', 0, 1, 'M0 46H110C150 46 150 22 190 22H300') + bar('chatgpt', 0, 1, 'M0 22H110C150 22 150 46 190 46H300') + bar('gemini', 1), 'A crossing', 'The work changed hands here.'],
].map(([p, b, t]) => `<div><svg viewBox="0 0 300 92" preserveAspectRatio="none" aria-hidden="true">${p}</svg><b>${b}</b><p>${t}</p></div>`).join('');

const cut = { A: 22, w: 24, turn: 150 }, bench = $('bench');
function tie() { const W = bench.clientWidth, H = bench.clientHeight, r = Math.min(2, devicePixelRatio || 1); bench.width = W * r; bench.height = H * r; const g = bench.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0); INK ||= inks(); const P = trace(`M48 ${H * .6}C${W * .3} ${H * .1} ${W * .62} ${H} ${W - 48} ${H * .38}`, 4, { turn: cut.turn }); plait(g, P, 0, P.length - 1, { A: cut.A, w: cut.w, ink: INK }); }
$('cordVat').innerHTML = [['A', 'Swing', 0, 46], ['w', 'Strand width', 4, 44], ['turn', 'Length of a turn', 60, 320]].map(([k, n, lo, hi]) => `<label><span class="r">${n}<output>${cut[k]}</output></span><input type="range" data-k="${k}" min="${lo}" max="${hi}" value="${cut[k]}"></label>`).join('');
$('cordVat').oninput = e => { cut[e.target.dataset.k] = +e.target.value; e.target.closest('label').querySelector('output').textContent = e.target.value; tie(); }; tie();
drawn.push(() => { word.draw(); tie(); });
let size = innerWidth; addEventListener('resize', () => { if (innerWidth === size) return; size = innerWidth; clearTimeout(tie.t); tie.t = setTimeout(() => { word.layout(); word.draw(); tie(); }, 120); });

const NAME = { sync: 'Sync', tune: 'Settings', pen: 'Write', find: 'Find', send: 'Send', clip: 'Attach', plus: 'Add', chev: 'Open', back: 'Back', side: 'Sidebar', who: 'Who did what', moon: 'Dark', ok: 'Done', file: 'File', copy: 'Copy', tray: 'Unfiled', bin: 'Delete', clock: 'Wait', tag: 'Label', leaf: 'Biology', column: 'History', code: 'Code', flask: 'Lab', book: 'Reading', compass: 'Explore', chart: 'Numbers', music: 'Music', case: 'Work', bulb: 'Ideas', globe: 'Web', plug: 'Tools', stop: 'Stop', slash: 'Command', heart: 'Personal' };
SPARE.forEach(k => { I['mark-' + k] = MARKS[k]; }); // the symbols you can give an AI
$('knots').innerHTML = [...STRANDS.map(a => [a, AI[a], a]), ...SPARE.map(k => ['mark-' + k, k[0].toUpperCase() + k.slice(1), ''])].map(([k, n, c]) => `<button class="${c}" data-k="${k}">${ic(k)}${n}</button>`).join('');
$('set').innerHTML = Object.entries(NAME).map(([k, n]) => `<button data-k="${k}">${ic(k)}${n}</button>`).join('');
$('icons').onclick = async e => { const b = e.target.closest('[data-k]'); if (!b) return; const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${I[b.dataset.k]}"/></svg>`; try { await navigator.clipboard.writeText(svg); $('said').textContent = `Copied ${b.textContent}.`; } catch { $('said').textContent = 'The browser did not allow copying here.'; } };

const TOK = [['ground', 'Ground, behind everything'], ['sheet', 'Sheet, holds the work'], ['lift', 'Lift, raised things'], ['well', 'Well, sunken things'], ['accent', 'Accent, Plait itself'], ['ink', 'Ink, text'], ['soft', 'Soft ink, side notes']];
function worlds() { document.querySelectorAll('.world').forEach(w => { const c = getComputedStyle(w); w.innerHTML = `<div class="sh"><div class="inks">${STRANDS.map(a => `<div class="ink" style="background:var(--${a})">${AI[a]}</div>`).join('')}</div><ul style="padding:0">${TOK.map(([k, n]) => `<li><i style="background:var(--${k})"></i>${n}<code>--${k}</code></li>`).join('')}</ul></div>`; }); }
worlds();

// The curves are read from the style sheet, so the drawing cannot disagree with the real motion.
const curve = { spring: t => { const q = getComputedStyle(root).getPropertyValue('--spring').match(/linear\((.*)\)/)[1].split(',').map(s => s.trim().split(/\s+/)).map(([v, p], i, L) => [p ? parseFloat(p) / 100 : i ? 1 : 0, +v]); const j = Math.max(1, q.findIndex(p => p[0] >= t)), [a, b] = [q[j - 1], q[j]]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); },
  out: t => { const B = (p, q, u) => 3 * (1 - u) ** 2 * u * p + 3 * (1 - u) * u * u * q + u ** 3; let a = 0, b = 1; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; B(.2, .2, m) < t ? a = m : b = m; } return B(.8, 1, a); } };
document.querySelectorAll('.move').forEach(m => { const k = m.dataset.c, f = curve[k], pts = Array.from({ length: 61 }, (_, i) => `${(i / 60 * 200).toFixed(1)} ${(112 - f(i / 60) * 92).toFixed(1)}`).join('L'); m.querySelector('svg').innerHTML = `<path stroke="var(--soft)" stroke-width="1" opacity=".5" stroke-dasharray="2 4" d="M0 20H200M0 112H200"/><path stroke="var(--accent)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" d="M${pts}"/>`;
  m.setAttribute('aria-label', `Play ${k === 'spring' ? 'spring' : 'glide'}`); m.onclick = () => { const b = m.querySelector('.ball'), far = m.clientWidth - 44 - 12, there = b.dataset.at === '1'; b.dataset.at = there ? '' : '1'; b.animate([{ transform: `translateX(${there ? far : 0}px)` }, { transform: `translateX(${there ? 0 : far}px)` }], { duration: still.matches ? 0 : k === 'spring' ? 900 : 760, easing: `var(--${k})`.startsWith('var') ? getComputedStyle(root).getPropertyValue('--' + k).trim() : 'ease', fill: 'forwards' }); }; });

$('sends').innerHTML = STRANDS.map(a => `<button class="b go send ${a}" aria-label="Send to ${AI[a]}">${ic('send')}</button>`).join('') + STRANDS.map(nm).join('');
$('cords').innerHTML = cord({ segs: ['claude', 'chatgpt', 'gemini', 'claude'].map(ai => ({ ai })) });
document.querySelectorAll('.switch').forEach(s => { s.onclick = () => s.setAttribute('aria-checked', s.getAttribute('aria-checked') !== 'true'); });
