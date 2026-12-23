// Trains data/model.bin from the UD French-GSD treebank and reports held-out accuracy.
// usage: node tools/train.mjs <train.conllu> <test.conllu>
import fs from 'node:fs'; import { Lexicon, TAGS, RELS, BITS, slotOf, score, prep, tagFeats, tag, parse, newState, valid, apply, done, moveFeats, relFeats, kidsOf, SH, LA, RA } from '../js/nlp.js';
const rd = f => fs.readFileSync('data/' + f, 'utf8'), lex = new Lexicon(rd('dict.txt'), rd('forms.txt'), rd('verbs.txt'));
const TI = new Map(TAGS.map((t, i) => [t, i])), RI = new Map(RELS.map((t, i) => [t, i]));
const relOf = r => { r = r.replace('dislocated:', 'dislocated:'); if (RI.has(r)) return r; if (r === 'nsubj:caus') return 'nsubj'; if (/^expl/.test(r)) return r === 'expl:pass' ? 'expl:pv' : 'expl'; const b = r.split(':')[0]; return RI.has(b) ? b : 'dep'; };
function tagOf(u, f) { if (u === 'PART') return 'ADV'; if (u !== 'VERB' && u !== 'AUX') return TI.has(u) ? u : 'X';
  const g = k => (f.match(new RegExp(k + '=(\\w+)')) || [])[1], v = g('VerbForm'); return u + '_' + (v === 'Inf' ? 'Inf' : v === 'Part' ? (g('Tense') === 'Pres' ? 'Ger' : 'Past') : v === 'Ger' ? 'Ger' : g('Mood') || 'Ind'); }
function load(file) {
  return fs.readFileSync(file, 'utf8').split(/\r?\n\r?\n/).filter(Boolean).map(block => {
    const raw = [], ranges = []; for (const l of block.split(/\r?\n/)) { if (l[0] === '#') continue; const c = l.split('\t'); if (/^\d+-\d+$/.test(c[0])) ranges.push([...c[0].split('-').map(Number), c[1]]); else if (/^\d+$/.test(c[0])) raw.push({ id: +c[0], n: c[1], u: c[3], f: c[5], h: +c[6], r: c[7] }); }
    const map = new Map([[0, -9]]), toks = [];
    for (const w of raw) { const g = ranges.find(r => w.id >= r[0] && w.id <= r[1]); if (g && w.id > g[0]) { map.set(w.id, toks.length - 1); if (w.u === 'PRON') { const t = toks[toks.length - 1]; t.gt = 'ADPPRON'; t.h = w.h; t.r = w.r; } continue; }
      map.set(w.id, toks.length); toks.push({ n: (g ? g[2] : w.n).replace(/’/g, "'"), gt: g ? 'ADPDET' : tagOf(w.u, w.f), h: w.h, r: w.r }); }
    toks.forEach((t, i) => { t.gh = t.h === 0 ? toks.length : map.get(t.h); if (t.gh === i) t.gh = toks.length; t.gr = relOf(t.r); t.w = /^-?[\p{L}]/u.test(t.n) ? 1 : 0; t.num = /^\d/.test(t.n) ? 1 : 0; t.t = t.n; });
    prep(toks, lex); return toks;
  });
}
class Model { constructor(b) { this.w = new Float32Array(1 << b); this.u = new Float64Array(1 << b); this.c = 1; }
  up(f, good, bad) { const m = this.w.length - 1; for (const h of f) { const a = slotOf(h, good, m), b = slotOf(h, bad, m); this.w[a]++; this.u[a] += this.c; this.w[b]--; this.u[b] -= this.c; } }
  final() { const o = new Float32Array(this.w.length); let mx = 0; for (let i = 0; i < o.length; i++) { o[i] = this.w[i] - this.u[i] / this.c; mx = Math.max(mx, Math.abs(o[i])); }
    const abs = Float32Array.from(o, Math.abs).sort(), q = Math.max(abs[Math.floor(abs.length * .9999)], 1e-6) / 127, r = new Int8Array(o.length); for (let i = 0; i < o.length; i++) r[i] = Math.max(-127, Math.min(127, Math.round(o[i] / q))); return r; } }
function shuffle(a) { let s = 7 + a.length + (shuffle.k = (shuffle.k || 0) + 1); for (let i = a.length - 1; i > 0; i--) { s = Math.imul(s, 1103515245) + 12345 >>> 0; const j = (s >>> 8) % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function costs(s, gh) { const st = s.stack, k = st.length, b = s.b, c = [0, 0, 0];
  if (b < s.n) { for (let i = 0; i < k; i++) { if (gh[st[i]] === b) c[SH]++; if (i < k - 1 && gh[b] === st[i]) c[SH]++; } }
  if (k) { const s0 = st[k - 1], s1 = st[k - 2]; 
    for (let i = b; i < s.n; i++) if (gh[i] === s0) { c[LA]++; c[RA]++; }
    if (gh[s0] === s1 || gh[s0] > b) c[LA]++; if (gh[s0] >= b) c[RA]++; }
  return c; }
const [trf, tef] = process.argv.slice(2), train = load(trf), test = load(tef); console.log('sentences', train.length, test.length);
function evalAll(M, S) { let n = 0, a = 0, m = 0, un = 0, u = 0, l = 0, subj = [0, 0, 0]; const t0 = performance.now(); for (const T of S) { tag(T, M.tag); if (M.move) parse(T, M); for (const t of T) { n++; if (t.tag === t.gt) a++; if (t.tag.split('_')[0].replace('AUX', 'VERB') === t.gt.split('_')[0].replace('AUX', 'VERB')) m++; if (M.move && t.gt !== 'PUNCT') { un++; const h = t.head === -1 ? T.length : t.head; if (h === t.gh) { u++; if (t.rel === t.gr) l++; } if (t.gr === 'nsubj') { subj[0]++; if (t.rel === 'nsubj') subj[1]++; } } } }
  return `tag+mood ${(100 * a / n).toFixed(2)}  POS ${(100 * m / n).toFixed(2)}` + (M.move ? `  UAS ${(100 * u / un).toFixed(2)}  LAS ${(100 * l / un).toFixed(2)}  subj recall ${(100 * subj[1] / subj[0]).toFixed(1)}  ${((performance.now() - t0) / n * 1000).toFixed(0)}us/token` : ''); }
const mt = new Model(BITS.tag), mm = new Model(BITS.move), mr = new Model(BITS.rel);
for (let ep = 0; ep < 6; ep++) { shuffle(train); for (const T of train) { let p1 = '^', p2 = '^'; for (let i = 0; i < T.length; i++) { const f = tagFeats(T, i, p1, p2), g = TI.get(T[i].gt), b = score(mt.w, f, TAGS.length).best; if (b !== g) mt.up(f, g, b); mt.c++; if (ep === 1) T[i].tag = TAGS[b]; p2 = p1; p1 = TAGS[b]; } } console.log('tag', ep, evalAll({ tag: mt.final() }, test)); }
// parser is trained on the tags predicted during epoch 2, so it learns to live with tagging errors
for (let ep = 0; ep < 7; ep++) { shuffle(train); for (const T of train) { const gh = T.map(t => t.gh), s = newState(T.length);
    while (!done(s)) { const v = valid(s), c = costs(s, gh), f = moveFeats(T, s), r = score(mm.w, f, 3, v); let mn = 1e9; for (let i = 0; i < 3; i++) if (v[i]) mn = Math.min(mn, c[i]); let g = -1; for (let i = 0; i < 3; i++) if (v[i] && c[i] === mn && (g < 0 || r.sc[i] > r.sc[g])) g = i;
      if (r.best !== g) mm.up(f, g, r.best); mm.c++; apply(s, ep > 0 ? r.best : g); }
    if (ep < 5) { const kids = kidsOf(gh); for (let d = 0; d < T.length; d++) { const f = relFeats(T, gh, kids, d), b = score(mr.w, f, RELS.length).best, g = RI.get(T[d].gr); if (b !== g) mr.up(f, g, b); mr.c++; } } }
  if (ep % 3 === 0) console.log('parse', ep, evalAll({ tag: mt.final(), move: mm.final(), rel: mr.final() }, test)); }
const out = [mt, mm, mr].map(m => Buffer.from(m.final().buffer)); fs.writeFileSync('data/model.bin', Buffer.concat(out));
import zlib from 'node:zlib'; console.log('model', fs.statSync('data/model.bin').size, 'gz', zlib.gzipSync(Buffer.concat(out)).length);
