// The Progress page: how the learner's words compare with the vocabulary typical of each level.
import { S, today } from './store.js';

// Average scores of learners of French at each level on a test of the 5,000 most common words.
// Milton & Alexiou (2009), reprinted in Milton & Alexiou (2010), table 2. The authors call them indicative, not requirements.
export const LEVELS = [['A1', 1160], ['A2', 1650], ['B1', 2422], ['B2', 2630], ['C1', 3212], ['C2', 3525]];
const SURE = 7; // a card counts as learned once its next review is at least this many days away

let top = null, pos = null;
export function setTop(t) { const rows = t.trim().split('\n').map(l => l.split('\t')); top = rows.map(r => r[0]); pos = new Map(rows.flatMap((r, i) => r.map(w => [w, i]))); }
// "se lever" counts as lever, "parents" as parent
const find = w => { for (const x of [w, w.replace(/^(se |s')/, ''), w.replace(/s$/, ''), w.toLowerCase()]) if (pos.has(x)) return pos.get(x); return -1; };
// -> { l: learned, g: learning, bands: five of [learned, learning], other: words outside the 5,000, st: place in the list -> 1 learning, 2 learned }
export function vocab() {
  if (!top) return null; const st = new Map(), out = new Set(), put = (w, v) => { const i = find(w); if (i < 0) out.add(w); else st.set(i, Math.max(v, st.get(i) || 0)); };
  for (const w in S.known) put(w, 2); for (const id in S.cards) put(id.split('|')[0], S.cards[id].ivl >= SURE ? 2 : 1);
  const bands = [0, 1, 2, 3, 4].map(() => [0, 0]); for (const [i, v] of st) bands[i / 1000 | 0][2 - v]++;
  return { l: bands.reduce((s, b) => s + b[0], 0), g: bands.reduce((s, b) => s + b[1], 0), bands, other: out.size, st };
}
export const snap = () => { const v = vocab(); if (v && (v.l || v.g)) S.hist[today()] = [v.l, v.g]; };
export function nextWords(n, ok) { const { st } = vocab(), a = []; for (let i = 0; i < top.length && a.length < n; i++) if (!st.has(i) && ok(top[i])) a.push(top[i]); return a; }

const N = n => n.toLocaleString('en-GB'), words = n => `${N(n)} word${n === 1 ? '' : 's'}`;
const pct = (a, b) => a >= b ? 100 : Math.floor(100 * a / b);
// the bar shows learned words first, then words still being learned, up to the target
const meter = (l, g, max) => { const a = Math.min(l, max), b = Math.min(g, max - a); return `<div class="mtr" aria-hidden="true">${a ? `<i style="width:${100 * a / max}%"></i>` : ''}${b ? `<i class="g" style="width:${100 * b / max}%"></i>` : ''}</div>`; };
const KEY = '<p class="key"><span>Learned</span><span class="k2">Still learning</span></p>';
const goal = l => LEVELS.find(x => l < x[1]);

export function levelCard() { // summary on the Learn page
  const v = vocab(); if (!v) return ''; const t = goal(v.l) || LEVELS[5];
  return `<a class="lvl" href="#/progress"><span class="row sp"><span><b>${N(v.l)} of ${N(t[1])} words</b> for ${t[0]}</span><span class="go">See progress</span></span>${meter(v.l, v.g, t[1])}${v.g ? `<span class="small muted" style="display:block;margin-top:.5rem">${N(v.g)} more still learning</span>` : ''}</a>`;
}
export function progressPage() {
  const v = vocab(); if (!v) return '<h1>Your progress</h1><p class="muted">Loading the word list…</p>';
  const t = goal(v.l), at = [...LEVELS].reverse().find(x => v.l >= x[1]), max = LEVELS[5][1];
  return `<h1>Your progress</h1><p class="lead">${at ? `Your vocabulary is typical of <b>${at[0]}</b>. ` : ''}${t ? `You’ve learned <b>${N(v.l)}</b> of the ${N(t[1])} words typical of <b>${t[0]}</b>, so ${words(t[1] - v.l)} to go.` : `You’ve learned ${words(v.l)}, more than the average for the highest level.`}</p>
  ${KEY}<div class="path" role="img" aria-label="${N(v.l)} words learned and ${N(v.g)} still learning, on a scale from 0 to ${N(max)} words">${meter(v.l, v.g, max)}${LEVELS.map(([n, x]) => `<b style="left:${100 * x / max}%"><span>${n}</span></b>`).join('')}</div>
  <h2>Each level</h2><p class="muted small">Words learned, out of the number typical of that level.</p>
  <div class="rows">${LEVELS.map(([n, x]) => `<span class="k">${n}</span>${meter(v.l, v.g, x)}<span class="v">${pct(v.l, x)}%<span class="muted"> of ${N(x)}</span></span>`).join('')}</div>
  <h2>Common words first</h2><p class="muted small">The 5,000 most common French words in groups of 1,000. The first groups help you most, because they appear in almost every sentence.</p>
  <div class="rows">${v.bands.map(([l, g], i) => `<span class="k">${N(i * 1000 + 1)}–${N(i * 1000 + 1000)}</span>${meter(l, g, 1000)}<span class="v">${N(l)}</span>`).join('')}</div>
  <h2>Over time</h2><div id="hist"></div>
  <h2>Most useful words to learn next</h2><p class="muted small">The most common words you haven’t started yet.</p><div id="nextw"><p class="muted">Loading the dictionary…</p></div>
  <details><summary>All the numbers in a table</summary><div class="tw"><table class="num"><tr><th>Level</th><th>Words</th><th>Learned</th><th>To go</th></tr>${LEVELS.map(([n, x]) => `<tr><td>${n}</td><td>${N(x)}</td><td>${N(Math.min(v.l, x))}</td><td>${N(Math.max(0, x - v.l))}</td></tr>`).join('')}</table></div>
  <div class="tw"><table class="num"><tr><th>Most common</th><th>Learned</th><th>Learning</th><th>Not started</th></tr>${v.bands.map(([l, g], i) => `<tr><td>${N(i * 1000 + 1)}–${N(i * 1000 + 1000)}</td><td>${N(l)}</td><td>${N(g)}</td><td>${N(1000 - l - g)}</td></tr>`).join('')}</table></div>
  ${points(v).length > 1 ? `<div class="tw"><table class="num"><tr><th>Day</th><th>Learned</th><th>Learning</th></tr>${points(v).reverse().slice(0, 60).map(p => `<tr><td>${day(p.d)}</td><td>${N(p.v[0])}</td><td>${N(p.v[1])}</td></tr>`).join('')}</table></div>` : ''}</details>
  <details><summary>How words are counted</summary><p><b>Learned</b> means you marked the word as known, or you remember its flashcard well enough that the next review is at least a week away. <b>Still learning</b> means it’s in your flashcards but not there yet. If you forget a word, it moves back.</p><p>All forms of a word count once: <i lang="fr">vais</i>, <i lang="fr">allons</i> and <i lang="fr">ira</i> are all <i lang="fr">aller</i>. Only the 5,000 most common words count towards the levels.${v.other ? ` You also have ${words(v.other)} or phrases outside that list.` : ''}</p>
  <p>The level figures are average scores of French learners, from <a href="https://www.enl.auth.gr/gala/14th/Papers/English%20papers/Milton%26Alexiou.pdf" target="_blank" rel="noopener">Milton and Alexiou</a>. They’re a guide, not an official requirement. A level also depends on grammar, listening, speaking and writing, which this page doesn’t measure.</p></details>`;
}

// ---------- words over time ----------
const day = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const points = v => Object.entries({ ...S.hist, [today()]: [v.l, v.g] }).sort((a, b) => a[0] < b[0] ? -1 : 1).map(([d, v]) => ({ d, v, x: Date.parse(d) }));
export function drawHistory(el) {
  const v = vocab(); if (!el || !v) return; const P = points(v); if (P.length < 2) { el.innerHTML = '<p>This chart starts once you’ve studied on two different days.</p>'; return; }
  const W = el.clientWidth, H = 210, L = 44, R = 12, T = 10, B = 26, hi = Math.max(4, ...P.flatMap(p => p.v)), raw = hi / 4, mag = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 5, 10].map(m => m * mag).find(s => s >= raw), max = Math.ceil(hi / step) * step;
  const x0 = P[0].x, x1 = P[P.length - 1].x, X = p => L + (W - L - R) * (p.x - x0) / (x1 - x0), Y = n => T + (H - T - B) * (1 - n / max), line = k => P.map((p, i) => `${i ? 'L' : 'M'}${X(p).toFixed(1)} ${Y(p.v[k]).toFixed(1)}`).join(''), last = P.length - 1;
  const dots = i => [1, 0].map(k => `<circle cx="${X(P[i])}" cy="${Y(P[i].v[k])}" r="4.5" fill="var(--c${k + 1})" stroke="var(--bg)" stroke-width="2"/>`).join('');
  el.innerHTML = `${KEY}<p class="rd small" aria-live="polite"></p><svg viewBox="0 0 ${W} ${H}" height="${H}" tabindex="0" role="img" aria-label="Words learned and still learning, by day. Use the left and right arrow keys to read each day.">
  ${Array.from({ length: Math.round(max / step) + 1 }, (_, i) => i * step).map(n => `<path d="M${L} ${Y(n)}H${W - R}" stroke="var(--line)"/><text x="${L - 8}" y="${Y(n) + 4}" text-anchor="end">${N(n)}</text>`).join('')}
  <text x="${L}" y="${H - 6}">${day(P[0].d)}</text><text x="${W - R}" y="${H - 6}" text-anchor="end">${day(P[last].d)}</text>
  ${[1, 0].map(k => `<path d="${line(k)}" fill="none" stroke="var(--c${k + 1})" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`).join('')}<g></g></svg>`;
  const svg = el.querySelector('svg'), g = el.querySelector('g'), rd = el.querySelector('.rd'); let at = last;
  const show = i => { at = i; g.innerHTML = `<path d="M${X(P[i])} ${T}V${H - B}" stroke="var(--mute)"/>${dots(i)}`; rd.textContent = `${day(P[i].d)}: ${N(P[i].v[0])} learned, ${N(P[i].v[1])} still learning`; };
  const near = e => { const x = e.clientX - svg.getBoundingClientRect().left; show(P.reduce((b, p, i) => Math.abs(X(p) - x) < Math.abs(X(P[b]) - x) ? i : b, 0)); };
  svg.addEventListener('pointermove', near); svg.addEventListener('pointerdown', near); svg.addEventListener('keydown', e => { const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (n) { e.preventDefault(); show(Math.max(0, Math.min(last, at + n))); } }); show(last);
}
