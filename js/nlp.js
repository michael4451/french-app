// French text analysis that runs entirely on the device: tokeniser, dictionary
// lookup, part-of-speech tagger and dependency parser (averaged perceptrons).
// The same file is used by tools/train.mjs, so training and app always agree.

// ---------- dictionary files: sorted "key<TAB>value" lines, binary searched ----------
export class Table {
  constructor(text) { this.t = text; }
  get(key) {
    const t = this.t; let lo = 0, hi = t.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1, s = mid === 0 ? 0 : t.lastIndexOf('\n', mid - 1) + 1;
      const tab = t.indexOf('\t', s); if (tab < 0) return null;
      const k = t.slice(s, tab);
      if (k === key) return t.slice(tab + 1, t.indexOf('\n', tab));
      if (k < key) lo = t.indexOf('\n', tab) + 1; else hi = s;
    }
    return null;
  }
  prefix(p, max = 20) {
    const t = this.t; let lo = 0, hi = t.length;
    while (lo < hi) { const mid = (lo + hi) >> 1, s = mid === 0 ? 0 : t.lastIndexOf('\n', mid - 1) + 1, tab = t.indexOf('\t', s);
      if (tab < 0) break; if (t.slice(s, tab) < p) lo = t.indexOf('\n', tab) + 1; else hi = s; }
    const out = []; while (out.length < max && lo < t.length) { const tab = t.indexOf('\t', lo), k = t.slice(lo, tab); if (!k.startsWith(p)) break; out.push(k); lo = t.indexOf('\n', tab) + 1; }
    return out;
  }
}
const SLOT_ORDER = [...'PISFCUV'].flatMap(s => [1, 2, 3, 4, 5, 6].map(i => s + i)).concat(['M2', 'M4', 'M5', 'G', 'K']);
export class Lexicon {
  constructor(dict, forms, verbs) { this.d = new Table(dict); this.f = new Table(forms); this.v = new Table(verbs); this.cache = new Map(); }
  entries(w) { const r = this.d.get(w); return r ? JSON.parse(r) : []; }
  // -> [{lemma, pos, feats:[...]}]
  forms(w) { const r = this.f.get(w); return r ? r.split(';').map(x => { const [lemma, pos, f] = x.split('|'); return { lemma, pos, feats: f ? f.split(',') : [] }; }) : []; }
  verb(v) { const r = this.v.get(v); if (!r) return null; const [aux, stem, e] = r.split('\t'), o = { aux }; e.split(',').forEach((x, i) => { if (x !== '*') o[SLOT_ORDER[i]] = stem + x; }); return o; }
  // all readings of a surface form: lemmas + inflected forms
  readings(w) {
    if (this.cache.has(w)) return this.cache.get(w);
    const out = this.entries(w).filter(e => e.p !== 'phrase').map(e => ({ lemma: w, pos: e.p, feats: e.p === 'verb' ? ['N'] : ['noun', 'adj'].includes(e.p) ? ['s'] : [] }));
    for (const f of this.forms(w)) { const s = out.find(o => o.lemma === f.lemma && o.pos === f.pos); if (s) s.feats = [...new Set([...s.feats, ...f.feats])]; else out.push(f); }
    if (this.cache.size > 20000) this.cache.clear();
    this.cache.set(w, out); return out;
  }
  lookup(w) { let r = this.readings(w); const l = w.toLowerCase(); if (l !== w) r = [...r, ...this.readings(l).filter(x => !r.some(y => y.lemma === x.lemma && y.pos === x.pos))]; 
    if (!r.length && w === w.toUpperCase() && w.length > 1) r = this.readings(l[0].toUpperCase() + l.slice(1)); return r; }
  has(w) { return this.lookup(w).length > 0; }
}

// ---------- tokeniser ----------
const CLITIC = /^(.+?)(-t-(?:il|elle|on|ils|elles)|-(?:je|tu|il|elle|on|nous|vous|ils|elles|ce|le|la|les|lui|leur|y|en|moi|toi|ci|là))$/i;
const ELIDED = /^(l|d|j|m|t|s|c|n|qu|jusqu|lorsqu|puisqu|quoiqu|quelqu)'(.+)$/i;
const RAW = /\d+(?:[.,\u00a0\u202f ]\d{3})*(?:[.,]\d+)?|[\p{L}\p{M}\d]+(?:['’\-‑][\p{L}\p{M}\d]+)*['’]?|\s+|./gsu;
export function tokenize(text, lex) {
  const out = [];
  const word = (s, i) => {
    const n = s.replace(/[’]/g, "'").replace(/‑/g, '-');
    if (/['-]/.test(n) && !ELIDED.test(n.replace(/^quelqu'une?s?$/i, '')) && lex.entries(n.toLowerCase()).some(e => /^(noun|adj|adv|pron|name|num|conj|intj)$/.test(e.p))) return out.push({ t: s, n, i, w: 1 });
    let m = n.match(ELIDED);
    if (m && !/^aujourd|^quelqu'une?s?$|^presqu'île/i.test(n)) { const k = m[1].length + 1; out.push({ t: s.slice(0, k), n: n.slice(0, k), i, w: 1 }); return word(s.slice(k), i + k); }
    m = n.match(CLITIC);
    if (m && m[1].length > 0) { const k = m[1].length; word(s.slice(0, k), i); out.push({ t: s.slice(k), n: n.slice(k), i: i + k, w: 1 }); return; }
    out.push({ t: s, n, i, w: 1 });
  };
  for (const m of text.matchAll(RAW)) {
    const s = m[0]; if (/^\s+$/.test(s)) continue;
    if (/^[\p{L}\p{M}]/u.test(s)) word(s, m.index); else out.push({ t: s, n: s.replace('’', "'"), i: m.index, w: 0, num: /^\d/.test(s) ? 1 : 0 });
  }
  return out;
}
const ABBR = /^(m|mm|mme|dr|st|ste|art|av|apr|etc|p|n|no|vol|cf|ex|[a-z])$/i;
export function sentences(tokens, text) {
  const out = []; let cur = [];
  tokens.forEach((t, k) => {
    cur.push(t); const nx = tokens[k + 1]; if (!nx) return;
    const gap = nx.i > t.i + t.t.length;
    if (/^[.!?…]$/.test(t.t) && !/^[.!?…»”")]$/.test(nx.t) && gap && !(t.t === '.' && cur.length > 1 && ABBR.test(cur[cur.length - 2].t)) && !/^[a-zà-ÿ]/.test(nx.t)) { out.push(cur); cur = []; }
    else if (/^[»”")]$/.test(t.t) && cur.length > 1 && /^[.!?…]$/.test(cur[cur.length - 2].t) && /^[A-ZÀ-Ý«“"]/.test(nx.t)) { out.push(cur); cur = []; }
  });
  if (cur.length) out.push(cur); return out;
}

// ---------- hashed linear model ----------
export const TAGS = ['NOUN', 'PROPN', 'ADJ', 'DET', 'ADP', 'ADPDET', 'ADPPRON', 'PRON', 'ADV', 'CCONJ', 'SCONJ', 'NUM', 'INTJ', 'PUNCT', 'SYM', 'X',
  'VERB_Ind', 'VERB_Sub', 'VERB_Cnd', 'VERB_Imp', 'VERB_Inf', 'VERB_Past', 'VERB_Ger', 'AUX_Ind', 'AUX_Sub', 'AUX_Cnd', 'AUX_Imp', 'AUX_Inf', 'AUX_Past', 'AUX_Ger'];
export const RELS = ['root', 'det', 'case', 'punct', 'nmod', 'amod', 'nsubj', 'nsubj:pass', 'obl', 'obl:agent', 'conj', 'advmod', 'obj', 'cc', 'flat', 'mark', 'appos', 'cop', 'acl', 'acl:relcl', 'xcomp', 'aux:tense', 'aux:pass', 'aux:caus', 'nummod', 'advcl', 'fixed', 'ccomp', 'expl:pv', 'expl:subj', 'expl', 'parataxis', 'iobj', 'csubj', 'dislocated', 'discourse', 'vocative', 'dep'];
export const BITS = { tag: 20, move: 20, rel: 20 };
export function hash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); return (h ^ h >>> 12) >>> 0; }
export const slotOf = (h, c, mask) => (Math.imul(h + c * 0x9E3779B1 | 0, 0x85ebca6b) >>> 7) & mask;
export function score(W, feats, n, ok) {
  const mask = W.length - 1; let best = -1, bs = -Infinity; const sc = new Float64Array(n);
  for (let c = 0; c < n; c++) { if (ok && !ok[c]) { sc[c] = -Infinity; continue; } let s = 0; for (let i = 0; i < feats.length; i++) s += W[slotOf(feats[i], c, mask)]; sc[c] = s; if (s > bs) { bs = s; best = c; } }
  return { best, sc };
}

// ---------- tagger ----------
const LEXTAG = { noun: 'N', name: 'E', adj: 'J', adv: 'R', prep: 'I', conj: 'C', pron: 'P', det: 'D', num: 'M', intj: 'U', contr: 'K' };
export function lexClass(n, lex) {
  const s = new Set();
  for (const r of lex.lookup(n)) { if (r.pos === 'verb') { for (const f of r.feats) s.add('v' + f[0] + (/^[MPU]/.test(f) ? f[1] : '')); } else s.add((LEXTAG[r.pos] || 'x') + (r.pos === 'noun' || r.pos === 'adj' ? (r.feats.some(f => f.endsWith('p')) ? 'p' : '') : '')); }
  return [...s].sort().join('');
}
export function prep(tokens, lex) { for (const t of tokens) { if (t.lc !== undefined) continue; t.l = t.n.toLowerCase().replace(/^-t?-?(?=[a-zà])/, '-'); t.lc = t.w ? lexClass(t.n.replace(/^-(t-)?/, ''), lex) : t.num ? '#' : '.'; t.sh = /^[A-ZÀ-ÝŒ]/.test(t.n) ? (t.n.length > 1 && t.n === t.n.toUpperCase() ? 'XX' : 'Xx') : /\d/.test(t.n) ? '9' : 'x'; } }
const PAD = { l: '<>', lc: '', sh: '' };
export function tagFeats(T, i, p1, p2) {
  const a = T[i - 1] || PAD, b = T[i - 2] || PAD, w = T[i], c = T[i + 1] || PAD, d = T[i + 2] || PAD, l = w.l;
  return [ 'b', 'w' + l, 's3' + l.slice(-3), 's2' + l.slice(-2), 's4' + l.slice(-4), 'p' + l.slice(0, 2), 'c' + w.lc, 'h' + w.sh + (i === 0), 'h1' + w.sh + (i === 0) + w.lc,
    '1' + p1, '2' + p2, '12' + p1 + '|' + p2, '1c' + p1 + '|' + w.lc, '1w' + p1 + '|' + l, '12c' + p1 + '|' + p2 + '|' + w.lc,
    'a' + a.l, 'aw' + a.l + '|' + l, 'b' + b.l, 'n' + c.l, 'nw' + c.l + '|' + l, 'nc' + c.lc, 'cnc' + w.lc + '|' + c.lc, 'n2' + d.l, 'n2c' + d.lc, 'ac' + a.l + '|' + w.lc, 'abc' + b.l + '|' + a.l + '|' + w.lc, '1cn' + p1 + '|' + w.lc + '|' + c.lc, 'ns' + c.l.slice(-3), 'cn2' + w.lc + '|' + c.lc + '|' + d.lc ].map(hash);
}
export function tag(T, W) { let p1 = '^', p2 = '^'; for (let i = 0; i < T.length; i++) { const t = TAGS[score(W, tagFeats(T, i, p1, p2), TAGS.length).best]; T[i].tag = t; p2 = p1; p1 = t; } }

// ---------- arc-hybrid parser; ROOT sits at index n ----------
const NO = { l: '-', tag: '-', lc: '' }, RT = { l: '*R*', tag: 'ROOT', lc: '' };
export function newState(n) { return { n, stack: [], b: 0, head: new Int16Array(n).fill(-1), lk: Array.from({ length: n + 1 }, () => []), rk: Array.from({ length: n + 1 }, () => []) }; }
export const SH = 0, LA = 1, RA = 2;
export function valid(s) { const k = s.stack.length; return [s.b < s.n, k > 0 && !(s.b === s.n && k > 1), k > 1]; }
export function apply(s, m) {
  if (m === SH) { s.stack.push(s.b++); return; }
  const d = s.stack.pop();
  if (m === LA) { s.head[d] = s.b; s.lk[s.b].push(d); } else { const h = s.stack[s.stack.length - 1]; s.head[d] = h; s.rk[h].push(d); }
}
export const done = s => s.b === s.n && !s.stack.length;
export function moveFeats(T, s) {
  const g = i => i === undefined || i < 0 ? NO : i === s.n ? RT : i > s.n ? NO : T[i], st = s.stack, k = st.length;
  const i0 = st[k - 1], i1 = st[k - 2], S0 = g(i0), S1 = g(i1), S2 = g(st[k - 3]), B0 = g(s.b), B1 = g(s.b + 1), B2 = g(s.b + 2);
  const last = a => a && a.length ? T[a[a.length - 1]].tag : '-', L0 = i0 === undefined ? [] : s.lk[i0], R0 = i0 === undefined ? [] : s.rk[i0], R1 = i1 === undefined ? [] : s.rk[i1], LB = s.lk[Math.min(s.b, s.n)];
  const s0 = S0.tag, s1 = S1.tag, b0 = B0.tag, b1 = B1.tag, dist = i0 === undefined ? 0 : Math.min(s.b - i0, 6), ds = i1 === undefined ? 0 : Math.min(i0 - i1, 6);
  const l0 = last(L0), r0 = last(R0), r1 = last(R1), lb = last(LB);
  return ['b', '0' + s0, '0w' + S0.l, '1' + s1, '1w' + S1.l, 'n' + b0, 'nw' + B0.l, 'm' + b1, 'mw' + B1.l, 'o' + B2.tag,
    '0n' + s0 + '|' + b0, '0wn' + S0.l + '|' + b0, '0nw' + s0 + '|' + B0.l, '0wnw' + S0.l + '|' + B0.l, '01' + s0 + '|' + s1, '01w' + s0 + '|' + S1.l, '0w1' + S0.l + '|' + s1, '0w1w' + S0.l + '|' + S1.l,
    '01n' + s0 + '|' + s1 + '|' + b0, '0nm' + s0 + '|' + b0 + '|' + b1, 'nmo' + b0 + '|' + b1 + '|' + B2.tag, '210' + S2.tag + '|' + s1 + '|' + s0, '01nm' + s0 + '|' + s1 + '|' + b0 + '|' + b1,
    'l0' + s0 + '|' + l0 + '|' + b0, 'r0' + s0 + '|' + r0 + '|' + b0, 'r1' + s1 + '|' + r1 + '|' + s0, 'lb' + s0 + '|' + b0 + '|' + lb, 'l01' + s1 + '|' + s0 + '|' + l0, 'l01w' + S1.l + '|' + s0 + '|' + (L0.length ? T[L0[L0.length - 1]].l : '-'), 'lr' + s1 + '|' + s0 + '|' + r0 + '|' + b0,
    'd' + dist + s0 + '|' + b0, 'ds' + ds + s1 + '|' + s0, 'v' + s0 + L0.length + R0.length, 'vb' + b0 + LB.length + s0, 'v1' + s1 + R1.length + s0, 'l0w' + s0 + '|' + (L0.length ? T[L0[0]].l : '-') + '|' + b0, '1n' + s1 + '|' + b0, '1wn' + S1.l + '|' + s0 + '|' + b0].map(hash);
}
export function relFeats(T, head, kids, d) {
  const h = head[d], n = T.length, D = T[d], H = h === n ? RT : T[h], dir = h === n ? 'R' : h > d ? 'L' : 'r', dist = Math.min(Math.abs(h - d), 5);
  const k = kids[d], fk = k.length ? T[k[0]] : NO, sib = kids[h] || [], me = sib.indexOf(d), ps = T[sib[me - 1]] || NO, ns = T[sib[me + 1]] || NO;
  const x = dir + D.tag + '|' + H.tag, sibs = [...new Set(sib.map(i => T[i].tag))].sort().join(''), has = w => sib.some(i => T[i].l === w), refl = sib.some(i => /^(se|s'|me|m'|te|t')$/.test(T[i].l)) ? 'r' : '', be = sib.some(i => /^AUX/.test(T[i].tag)) ? sib.filter(i => /^AUX/.test(T[i].tag)).map(i => T[i].l).join('+') : '';
  return ['b', x, 'd' + D.l + dir, 'dh' + D.l + '|' + H.tag + dir, 'h' + H.l + '|' + D.tag + dir, 'dw' + D.l + '|' + H.l, 'k' + x + '|' + fk.l, 'kt' + x + '|' + fk.tag, 'x' + dist + x, 'p' + x + '|' + ps.tag, 'n' + x + '|' + ns.tag, 'pl' + x + '|' + ps.l, 's' + x + sibs, 'be' + x + be, 'r' + x + refl, 'ik' + x + (has('il') || has('-il')), 'kl' + D.l + '|' + fk.l + H.tag, 'nx' + D.l + '|' + (T[d + 1] || NO).tag, 'px' + x + (T[d - 1] || NO).l, 'be2' + D.l + dir + '|' + (/^(VERB_Past)/.test(H.tag) ? 'pp' : 'x') + '|' + (H.l.slice(-3)), 'c' + D.lc + H.tag + dir, 'hh' + x + '|' + (h < n ? (head[h] === n ? RT : T[head[h]] || NO).tag : '-')].map(hash);
}
export function kidsOf(head) { const k = Array.from({ length: head.length + 1 }, () => []); head.forEach((h, d) => { if (h >= 0) k[h].push(d); }); return k; }
export function parse(T, W) {
  const s = newState(T.length); while (!done(s)) apply(s, score(W.move, moveFeats(T, s), 3, valid(s)).best);
  const head = Array.from(s.head), kids = kidsOf(head);
  T.forEach((t, d) => { t.head = head[d] === T.length ? -1 : head[d]; t.rel = RELS[score(W.rel, relFeats(T, head, kids, d), RELS.length).best]; });
}
// deterministic repairs: subject clitics and "ne" always belong to the verb on their right
function repair(T) {
  T.forEach((t, i) => {
    const ne = /^(ne|n')$/.test(t.l), su = /^(je|j'|tu|il|ils|on)$/.test(t.l); if (!ne && !su || !t.w) return;
    let k = i + 1; while (k < T.length && k < i + 6 && (/^(PRON|ADV)$/.test(T[k].tag) || /^(ne|n'|y|en)$/.test(T[k].l))) k++;
    if (!T[k] || !/^(VERB|AUX)/.test(T[k].tag)) return;
    if (/^(aux|cop)/.test(T[k].rel) && T[k].head > k) k = T[k].head;
    const old = [t.head, t.rel]; if (t.head !== k) { t.head = k; if (T[k].head === i) [T[k].head, T[k].rel] = old; }
    if (ne) t.rel = 'advmod'; else if (!/^(nsubj|expl:subj)/.test(t.rel)) t.rel = 'nsubj';
  });
}
export function loadModel(buf) { const o = {}; let p = 0; const a = new Int8Array(buf); for (const k of ['tag', 'move', 'rel']) { const n = 1 << BITS[k]; o[k] = a.subarray(p, p + n); p += n; } return o; }
export function analyse(tokens, lex, model) { prep(tokens, lex); tag(tokens, model.tag); if (tokens.length <= 150) { parse(tokens, model); repair(tokens); } else tokens.forEach(t => { t.head = -1; t.rel = 'dep'; }); return tokens; }
