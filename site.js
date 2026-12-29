/* ---------- lettering and the strand down the page ---------- */
const word = new CordWord($('word'), 'plait', { max: Math.max(230, innerHeight * .5) }), bye = new CordWord($('word2'), 'carry on', { gap: 46, max: 330 }); bye.head = still.matches ? 1 : 0; bye.draw();
const host = $('strand');
function route() {
  const O = host.getBoundingClientRect(), W = host.clientWidth, at = e => { const r = e.getBoundingClientRect(); return { x: r.left - O.left, y: r.top - O.top, r: r.right - O.left, b: r.bottom - O.top }; };
  const small = W < 900, kk = small ? .42 : 1.1, side = small ? 12 : Math.max(26, Math.min(96, (W - 1200) / 4 + 14)), X = [W - side, side], c = at($('word')), e = word.end, x0 = c.x + e.x, y0 = c.y + e.y, z = word.z;
  let s = 0, d = `M${x0} ${y0}`; const gaps = [...document.querySelectorAll('.gap')].map(g => ({ ...at(g), lead: +g.dataset.lead })), leads = [[-1e9, -1]];
  const run = Math.max(40, X[0] - x0); d += `C${x0 + run * .62} ${y0} ${X[0]} ${y0 + 10} ${X[0]} ${y0 + Math.min(220, run + 90)}`;
  gaps.forEach((g, i) => { const h = g.b - g.y, a = X[s], tip = bye.lines[0].P[0], end = i === gaps.length - 1, w2 = at($('word2')), t = end ? w2.x + tip.x : X[s ^= 1], y1 = g.y + h * .04, y2 = end ? w2.y + tip.y - 4 : g.b - h * .04; d += `L${a} ${y1}C${a} ${y1 + h * .78} ${t} ${y2 - h * .78} ${t} ${y2}`; leads.push([g.y + h / 2, g.lead]); });
  const ease = t => (t = Math.max(0, Math.min(1, t))) * t * (3 - 2 * t);
  return { d, ph: e.ph, leads, k: (f, q) => z + (kk - z) * ease(Math.max(0, (q.x - x0) / run * .5) + (q.y - y0) / 260) };
}
const strand = new PageCord(host, route); strand.held = !still.matches; word.onEnd = () => { strand.held = false; strand.run(); }; if (!still.matches) word.weave();
drawn.push(() => { word.draw(); bye.draw(); strand.redraw(); });
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); if (!still.matches) bye.weave(); } }, { threshold: .5 }).observe($('word2'));
let size = innerWidth; const relay = () => { word.max = Math.max(230, innerHeight * .5); word.layout(); word.draw(); bye.layout(); bye.draw(); strand.layout(); };
addEventListener('resize', () => { if (innerWidth === size) return; size = innerWidth; clearTimeout(relay.t); relay.t = setTimeout(relay, 120); });
let tall = document.querySelector('main').clientHeight; new ResizeObserver(() => { const h = document.querySelector('main').clientHeight; if (Math.abs(h - tall) > 2) { tall = h; clearTimeout(relay.s); relay.s = setTimeout(() => strand.layout(), 200); } }).observe(document.querySelector('main'));

/* ---------- the handoff, played by scrolling ---------- */
const say = t => t.split(/(?<= )/).map(w => `<s>${w}</s>`).join(''), x = v => 14 + v * 8, lane = L => `<div class="lane" aria-hidden="true">${L.map(([a, v]) => `<i class="${a} ${v ? '' : 'a'}" style="left:${x(v)}px"></i>`).join('')}</div>`;
$('talk').innerHTML = `<div><div class="you">Help me structure an essay on osmosis in plant cells. My argument: turgor is what makes it matter.</div>
<div class="seg">${lane([['claude', 0]])}<div class="msg" id="one"><p>${nm('claude')}</p><p>${say('Then let turgor carry the whole essay. Open with what osmosis is, in two sentences. Next, the cell wall: an animal cell bursts, a plant cell pushes back.')}</p><p>${say('Show turgor at work in stomata, use a wilting leaf as the counter-example, and close on your own claim.')}</p></div></div>
<div class="fold" id="limit"><div><section class="hand chatgpt"><h3>Claude is out until 4:10 PM. Continue with ChatGPT?</h3><div class="brief">You asked for: an essay structure where turgor is the argument.
Done: four sections planned.
Next: draft section 2, the cell wall.</div><div class="acts"><button class="b go" id="cont">${ic('chatgpt')}Continue with ChatGPT</button></div></section></div></div>
<div class="fold" id="next"><div><div class="cross"><svg viewBox="0 0 44 72" aria-hidden="true">${ribbon(bend(0, 72, 14, 6, 5, 2), { ai: 'claude', down: true })}${ribbon(bend(0, 72, 6, 14, 2, 5), { ai: 'chatgpt', down: true })}</svg><p>${nm('chatgpt')} <span class="soft">continued from Claude</span></p></div>
<div class="seg">${lane([['claude', -1], ['chatgpt', 0]])}<div class="msg" id="two"><p>${say('Section 2, the cell wall. Put an animal cell in pure water and it swells until it bursts. A plant cell takes in the same water, but its wall pushes back.')}</p><p>${say('That push is turgor pressure, and it is why your argument works: without the wall there is nothing to push against.')}</p></div></div></div></div>`;
const play = $('handoff'), steps = [...play.querySelectorAll('.step')], dots = [...play.querySelectorAll('.dots button')], W1 = [...$('one').querySelectorAll('s')], W2 = [...$('two').querySelectorAll('s')]; let stage = -1;
function scrub() {
  const r = play.getBoundingClientRect(), f = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))), at = f < .32 ? 0 : f < .62 ? 1 : 2;
  // The first words are already there on arrival, so the window is never empty.
  const n1 = Math.round((at ? 1 : .35 + f / .26 * .65) * W1.length), n2 = Math.round(Math.max(0, (f - .66) / .24) * W2.length); W1.forEach((w, i) => w.classList.toggle('on', i < n1)); W2.forEach((w, i) => w.classList.toggle('on', i < n2));
  if (at === stage) return; stage = at; steps.forEach((s, i) => { s.classList.toggle('on', i === at); s.inert = i !== at; }); const ai = at === 2 ? 'chatgpt' : 'claude'; dots.forEach((d, i) => { d.className = (i === at ? 'on ' : '') + ai; d.setAttribute('aria-current', i === at ? 'step' : 'false'); });
  $('limit').classList.toggle('on', at === 1); $('limit').inert = at !== 1; $('next').classList.toggle('on', at === 2); $('comp').className = 'comp ' + ai; $('who').className = 'ai ' + ai; $('who').innerHTML = ic(ai) + AI[ai];
}
const goto = i => scrollTo({ top: scrollY + play.getBoundingClientRect().top + (play.offsetHeight - innerHeight) * [.02, .46, .95][i], behavior: still.matches ? 'auto' : 'smooth' });
dots.forEach((d, i) => { d.onclick = () => goto(i); }); $('cont').onclick = () => goto(2); addEventListener('scroll', scrub, { passive: true }); addEventListener('resize', scrub); scrub();

/* ---------- who did what ---------- */
const WORK = [
  ['Osmosis essay', 'BIO 204', ['claude', 'chatgpt'], ['Planned four sections around turgor', 'Corrected the sign of the water potential']],
  ['Causes of the 1848 revolutions', 'History seminar', ['claude', 'gemini', 'claude'], ['Listed where historians disagree', 'Found three newer reviews', 'Weighed the reviews against each other']],
  ['Week view on phones', 'Timetable app', ['chatgpt', 'claude', 'chatgpt'], ['Made the week fit a 360 px screen', 'Checked it and found two faults', 'Fixed both']],
  ['Reading list, sleep and memory', 'Thesis reading', ['gemini', 'chatgpt', 'claude'], ['Found reviews since 2023', 'Grouped them by method', 'Named what was missing']],
  ['Confidence intervals, explained', 'Statistics', ['claude'], ['Taught it one step at a time']],
].map(([t, sp, ais, did]) => ({ t, sp, did, segs: ais.map(ai => ({ ai })) }));
tabs($('rows'), WORK.map(w => ({ w, html: `<span><strong>${w.t}</strong><small>${w.sp}</small></span>${cord(w)}` })), ({ w }) => { $('slip').innerHTML = `<div class="rise"><h3>AI use in “${w.t}”</h3><ul>${w.segs.map((s, i) => `<li>${nm(s.ai)}<span>${w.did[i]}</span></li>`).join('')}</ul><p class="own">What I checked and changed: <br>Plait leaves this part for you to write.</p></div>`; });

/* ---------- teams ---------- */
const TEAM = [
  ['/swarm', 'claude', [['gemini', 'Builds the week view', 'Writes week.html'], ['chatgpt', 'Writes the clash check', 'Writes clash.js'], ['claude', 'Writes the tests', 'Writes clash.test.js']], 'One AI splits a big job and gives each part its own files. It checks the real result and sends a failed part back once.'],
  ['/council', 'gemini', [['claude', 'Researches the question', 'On its own'], ['chatgpt', 'Researches the question', 'On its own'], ['gemini', 'Researches the question', 'On its own']], 'Several AIs research the same question without seeing each other. Then one shows where they agree and where they do not.'],
  ['/compare', 'claude', [['claude', 'Answers', 'As answer B'], ['chatgpt', 'Answers', 'As answer C'], ['gemini', 'Answers', 'As answer A']], 'All of them answer. The judge gets the answers shuffled and without names, so no AI can favour its own.'],
  ['/debate', 'claude', [['chatgpt', 'Argues for one side', 'Answers the other side once'], ['gemini', 'Argues for the other', 'Answers the other side once']], 'Two AIs argue opposite sides. A third judges without names, opens the sources that matter, and may say that it depends.'],
  ['/review', 'chatgpt', [['claude', 'Tries to break the last answer', 'Must prove each problem it reports'], ['gemini', 'Tries to break it too', 'Does not see the other review']], 'Two other AIs go through the last answer once. Then each finding is checked before you see it.'],
  ['@gemini', 'claude', [['gemini', 'Answers one question on the side', 'Changes no files']], 'Ask another AI something without handing over the work. The answer joins the conversation.'],
];
tabs($('cmds'), TEAM.map(t => ({ t, html: t[0] })), ({ t: [, lead, jobs, note] }) => {
  const n = jobs.length, y = i => (i + .5) / n * 100, sw = i => `stroke="var(--${jobs[i][0]})" stroke-width="5"`;
  $('fan').innerHTML = `<span class="ai ${lead}">${ic(lead)}${AI[lead]}</span><svg class="f" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${jobs.map((j, i) => `<path ${sw(i)} d="M8 50C62 50 40 ${y(i)} 100 ${y(i)}"/>`).join('')}</svg><div class="jobs">${jobs.map(j => `<div class="job ${j[0]}"><p>${nm(j[0])}<br>${j[1]}<br><small>${j[2]}</small></p></div>`).join('')}</div><svg class="f j" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${jobs.map((j, i) => `<path ${sw(i)} d="M0 ${y(i)}C60 ${y(i)} 38 50 92 50"/>`).join('')}</svg><span class="ai ${lead}">${ic('ok')}</span>`; $('fanNote').textContent = note;
});

/* ---------- kinds of work ---------- */
const KIND = [
  ['Studying', 'essay', 'A Plait window: an essay that Claude started and ChatGPT continued, with a formula drawn in the answer.', ['Formulas are drawn', 'and stay readable in Word when you copy them.'], ['/explain and /quiz', 'teach one step at a time and make you recall the answer.'], ['One AI-use statement', 'can cover a whole course.']],
  ['Researching', 'team', 'A Plait window: Claude asks to start three agents for a history question.', ['Three views at once,', 'each with its own sources.'], ['Keep passages', 'in a space and list the pages behind them for Zotero.'], ['Save the work', 'as Word, PDF or Markdown.']],
  ['Overseeing', 'overview', 'A Plait window: two threads check an essay side by side. A panel lists them with the plan, the files made and the sources.', ['Every helper opens as a thread', 'that you can read, talk to or stop.'], ['A panel beside the chat', 'shows who is at work, the plan and what was made.'], ['The sources', 'are listed there too, ready to cite.']],
  ['Coding', 'code', 'A Plait window: Claude asks to change a file and shows the added and removed lines.', ['Read the lines', 'before you allow them.'], ['Your own check,', 'such as npm test, can run after every change.'], ['One failure goes back', 'to the AI by itself, if you let it.']],
  ['Writing', 'page', 'A Plait window: an essay is open as a page beside the chat, with its versions and an Edit button.', ['An essay opens as a page', 'beside the chat, where you can edit it.'], ['Every version stays,', 'whichever AI wrote it.'], ['Save it as Word, PDF or text', 'when you need a file.']],
  ['Remembering', 'memory', 'A Plait window: the memory of a space as a map of linked points. The files and chats that Gemini used are lit in its colour.', ['Each space remembers', 'its files and chats, and how they are linked.'], ['The next AI gets the right places', 'instead of reading the whole folder again.'], ['See it, search it', 'or turn it off for any space.']],
];
tabs($('tabs'), KIND.map(k => ({ k, html: k[0] })), ({ k: [, f, alt, ...c] }) => { $('shot').innerHTML = `${['light', 'dark'].map(t => `<img class="${t[0]}" src="img/${f}-${t}.webp" width="1980" height="1260" alt="${alt}" loading="lazy">`).join('')}<figcaption>${c.map(([b, r]) => `<p><b>${b}</b> ${r}</p>`).join('')}</figcaption>`; });

/* ---------- theme controls ---------- */
const hue = (l, c) => `linear-gradient(90deg,${Array.from({ length: 13 }, (_, i) => `oklch(${l} ${c} ${i * 30})`).join()})`;
const DYE = [['th', 'Background tint', 0, 360, 1, hue('.86', '.05')], ['tc', 'Tint strength', 0, 3, .1], ['sd', 'Depth', 0, 2, .1], ...STRANDS.map((a, i) => ['h' + a, AI[a], 0, 360, 1, hue('.6', '.14'), [355, 68, 195][i]])];
function vat() {
  $('vat').innerHTML = DYE.map(([k, name, lo, hi, st, tr, d]) => `<label><span class="r">${name}<output>${store[k] ?? d ?? LOOK[k]}</output></span><input type="range" data-k="${k}" min="${lo}" max="${hi}" step="${st}" value="${store[k] ?? d ?? LOOK[k]}" ${tr ? `style="--track:${tr}"` : ''}></label>`).join('') + '<button class="b up" id="plain">Back to the usual look</button>';
  $('plain').onclick = () => { DYE.forEach(d => delete store[d[0]]); keep(); look(); vat(); $('plain').focus(); };
}
let due; $('vat').oninput = e => { const k = e.target.dataset.k; if (!k) return; store[k] = +e.target.value; e.target.closest('label').querySelector('output').textContent = e.target.value; keep(); if (!due) due = requestAnimationFrame(() => { due = 0; look(); }); }; vat();
