/* Shared by both pages: icons, download address, theme. */
// Change these two with every release. The test compares them with package.json and the built installer.
const VERSION = '1.20.1', HASH = '6a6d0624be6245e9734d67eaf6844b8b0251da8a96d3c1afe2c2992bfedce985';
const FILE = `Plait-Setup-${VERSION}.exe`, GET = `https://github.com/chuakhaiyi/plait-site/releases/download/v${VERSION}/${FILE}`;
const $ = i => document.getElementById(i), root = document.documentElement, nm = a => `<span class="ai ${a}">${ic(a)}${AI[a]}</span>`;
const store = (() => { try { return JSON.parse(localStorage.plait || '{}'); } catch { return {}; } })(), keep = () => { try { localStorage.plait = JSON.stringify(store); } catch { /* private window */ } };
function icons(el = document) { el.querySelectorAll('[data-i]').forEach(e => { if (!e.firstChild) e.innerHTML = ic(e.dataset.i); }); }
icons(); document.querySelectorAll('[data-logo]').forEach(e => { e.innerHTML = LOGO; }); document.querySelectorAll('[data-v]').forEach(e => { e.textContent = VERSION; });

// Everything drawn on canvas registers here and is drawn again when a colour changes.
const drawn = [];
const LOOK = { th: 240, tc: 1, ah: 195, sd: 1 };
function look() { for (const k in LOOK) root.style.setProperty('--' + k, store[k] ?? LOOK[k]); for (const a of STRANDS) { const h = store['h' + a]; h == null ? root.style.removeProperty('--' + a) : root.style.setProperty('--' + a, root.dataset.theme === 'dark' ? `oklch(.78 .12 ${h})` : `oklch(.5 .13 ${h})`); } document.querySelectorAll('.sheet[data-theme]').forEach(e => { e.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; }); INK = null; drawn.forEach(d => d()); }
$('theme').onclick = () => { store.theme = root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; keep(); look(); };
look();

// One set of tabs: arrow keys move, and the chosen one is told to the page.
function tabs(host, items, pick, first = 0) {
  host.innerHTML = items.map((x, i) => `<button role="tab" id="${host.id}-${i}" ${x.cls ? `class="${x.cls}"` : ''}>${x.html}</button>`).join(''); const B = [...host.children];
  const go = (i, focus) => { B.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; }); if (focus) B[i].focus(); pick(items[i], i); };
  host.onclick = e => { const i = B.indexOf(e.target.closest('[role=tab]')); if (i >= 0) go(i); };
  host.onkeydown = e => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); go((B.indexOf(document.activeElement) + d + B.length) % B.length, true); } };
  go(first);
}
