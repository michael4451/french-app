// Builds data/dict.txt, data/forms.txt, data/verbs.txt and data/top.txt.
// usage: node tools/build-dict.mjs <kaikki French jsonl.gz> <Lexique383.tsv>
import fs from 'node:fs'; import zlib from 'node:zlib'; import readline from 'node:readline';
const [kaikki, lexique] = process.argv.slice(2);
const cut = (s, n) => s.length <= n ? s : s.slice(0, s.lastIndexOf(' ', n)) + '…';
const clean = s => s.replace(/[\t\n\r]+/g, ' ').trim();

// ---- frequencies (Lexique): lemma+pos -> occurrences per million
const LP = { NOM: 'noun', VER: 'verb', AUX: 'verb', ADJ: 'adj', ADV: 'adv', PRE: 'prep', CON: 'conj', ONO: 'intj', PRO: 'pron', ART: 'det' };
const freq = new Map(), freqAny = new Map(), formFreq = new Map();
for (const line of fs.readFileSync(lexique, 'utf8').split('\n').slice(1)) {
  const c = line.split('\t'); if (c.length < 10) continue;
  const f = (+c[6] + +c[7]) / 2, p = LP[c[3].split(':')[0]] || 'x', k = c[2] + '|' + p;
  freq.set(k, Math.max(freq.get(k) || 0, f)); freqAny.set(c[2], Math.max(freqAny.get(c[2]) || 0, f));
  formFreq.set(c[0], (formFreq.get(c[0]) || 0) + (+c[8] + +c[9]) / 2);
}
const ranked = [...freq].sort((a, b) => b[1] - a[1]); const ranks = new Map(ranked.map(([k], i) => [k, i + 1])), rank = { get: k => ranks.get(k) || ranks.get(k.replace(/œ/g, 'oe')) }; // Lexique writes œ as oe
const band = (w, p) => { const r = rank.get(w + '|' + p) || (freqAny.has(w) && !['name','noun','verb','adj','adv'].includes(p) ? 900 : 1e9);
  return r <= 1000 ? 1 : r <= 2500 ? 2 : r <= 5000 ? 3 : r <= 10000 ? 4 : r < 1e9 ? 5 : 6; };

const PERS = { 'first-person': 1, 'second-person': 2, 'third-person': 3 };
const SLOTS = 'PISFCUV';
function slot(tags) {
  const t = new Set(tags), n = [...t].find(x => PERS[x]);
  if (t.has('multiword-construction')) return null;
  if (t.has('participle') || t.has('gerund')) return t.has('present') ? 'G' : t.has('past') && !t.has('feminine') && !t.has('plural') ? 'K' : null;
  if (!n) return null;
  const i = PERS[n] + (t.has('plural') ? 3 : 0);
  if (t.has('imperative')) return 'M' + i;
  if (t.has('subjunctive')) return (t.has('imperfect') ? 'V' : t.has('present') ? 'U' : null) && (t.has('imperfect') ? 'V' : 'U') + i;
  if (t.has('conditional')) return 'C' + i;
  if (t.has('historic')) return 'S' + i;
  if (t.has('future')) return 'F' + i;
  if (t.has('imperfect')) return 'I' + i;
  if (t.has('present') && t.has('indicative')) return 'P' + i;
  return null;
}
const ORDER = [...SLOTS].flatMap(s => [1,2,3,4,5,6].map(i => s + i)).concat(['M2','M4','M5','G','K']);

const dict = new Map(), forms = new Map(), verbs = new Map();
const addForm = (f, lemma, p, feat) => { if (!f || f === lemma && p !== 'verb' && !feat) return;
  let m = forms.get(f); if (!m) forms.set(f, m = new Map()); const k = lemma + '|' + p;
  if (!m.has(k)) m.set(k, new Set()); if (feat) m.get(k).add(feat); };
const SKIP = new Set(['character','symbol','suffix','prefix','interfix','infix','punct','postp']);
const POSMAP = { article: 'det', prep_phrase: 'phrase', particle: 'adv', proverb: 'phrase', contraction: 'contr' };
const OKWORD = /^[\p{Script=Latin}'’.\- ]+$/u;
const KEEPTAG = new Set(['transitive','intransitive','reflexive','pronominal','informal','colloquial','slang','vulgar','formal','literary','dated','obsolete','archaic','figuratively','impersonal','Quebec','Belgium','Switzerland','Louisiana','Canada','rare','derogatory','in-plural','plural','usually','broadly','historical','masculine','feminine','familiar','humorous','offensive','euphemistic']);

const rl = readline.createInterface({ input: fs.createReadStream(kaikki).pipe(zlib.createGunzip()) });
for await (const line of rl) {
  const e = JSON.parse(line); if (SKIP.has(e.pos) || !OKWORD.test(e.word) || e.word.length > 45) continue;
  const w = e.word.replace(/’/g, "'"), p = POSMAP[e.pos] || e.pos;
  const senses = [];
  for (const s of e.senses || []) {
    if (s.form_of) { if (p !== 'verb') for (const b of s.form_of) { const t = new Set(s.tags); 
        addForm(w, b.word.replace(/’/g, "'"), p, (t.has('feminine') ? 'f' : t.has('masculine') && t.has('plural') ? 'm' : '') + (t.has('plural') ? 'p' : 's')); }
      if (['noun','adj','verb','name'].includes(p)) continue; }
    const g = s.glosses || s.raw_glosses; if (!g?.length) continue;
    if ((s.tags || []).some(t => t === 'misspelling')) continue;
    const gloss = cut(clean(g.length > 1 ? g[g.length - 1] : g[0]), 170);
    if (senses.some(x => x[0] === gloss)) continue;
    const low = (s.tags || []).some(t => ['obsolete','archaic','dated','rare'].includes(t));
    const ex = (s.examples || []).filter(x => x.type !== 'quotation' && x.text && (x.english || x.translation) && x.text.length < 110)[0];
    senses.push([gloss, (s.tags || []).filter(t => KEEPTAG.has(t)).slice(0, 4).join(', '), ex ? clean(ex.text) : '', ex ? clean(ex.english || ex.translation) : '', low]);
  }
  // verb conjugation
  if (p === 'verb' && !w.includes(' ')) {
    const t = {}; const inf = [];
    for (const f of e.forms || []) {
      if (f.source !== 'conjugation') continue;
      if (f.tags?.includes('multiword-construction') && f.tags.includes('infinitive')) inf.push(f.form);
      const s = f.tags && slot(f.tags); if (!s || t[s] || !/^[a-zà-ÿœæ'\- ]+$/i.test(f.form) || f.form === '-' || /[ɑɔəɛʁʒʃɡŋɥɲ̃]/.test(f.form)) continue;
      t[s] = f.form.replace(/’/g, "'").replace(/^(me|te|se|nous|vous) |^(m'|t'|s')/, '');
    }
    const plain = inf.filter(x => !/^s/.test(x)), aux = !plain.length ? (inf.length ? 'e' : 'a') : plain.some(x => /être/.test(x)) ? (plain.some(x => /avoir/.test(x)) ? 'ae' : 'e') : 'a';
    if (Object.keys(t).length > 5 && !verbs.has(w)) verbs.set(w, { aux, t });
  }
  if (!senses.length) continue;
  senses.sort((a, b) => a[4] - b[4]);
  const b = band(w, p), rich = b <= 4;
  const rk = rank.get(w + '|' + p);
  const o = { p, b, ...(rk ? { r: rk } : {}), s: senses.slice(0, b <= 2 ? 7 : rich ? 5 : 3).map(s => { const r = s.slice(0, rich ? 4 : 2); while (r.length > 1 && !r[r.length - 1]) r.pop(); return r; }) };
  const ipa = (e.sounds || []).find(s => s.ipa && !(s.tags || []).some(t => /Canada|Quebec|Louisiana|Belg|Swi|South/.test(t)))?.ipa; if (ipa) o.i = ipa;
  if (p === 'noun' || p === 'name') {
    const h = (e.head_templates || []).map(x => x.expansion).join(' ').slice(w.length);
    const m = h.match(/^\s*(m or f|m pl|f pl|m|f)\b/) || h.match(/\b(m or f|m|f)\b/); 
    o.g = m ? (m[1].startsWith('m or') || /by sense/.test(h) ? 'mf' : m[1][0]) : (e.senses || []).flatMap(s => s.tags || []).includes('feminine') ? 'f' : (e.senses || []).flatMap(s => s.tags || []).includes('masculine') ? 'm' : '';
    if (!o.g) delete o.g;
  }
  if (['noun','adj','name','det','pron'].includes(p)) {
    const f = {}; for (const x of e.forms || []) { if (!x.tags || !OKWORD.test(x.form) || x.form === '-' ) continue; const t = new Set(x.tags);
      if (['alternative','obsolete','diminutive','comparative','superlative','before-vowel','archaic','dated'].some(q => t.has(q))) { if (t.has('before-vowel')) addForm(x.form, w, p, 's'); continue; }
      const k = (t.has('feminine') ? 'f' : t.has('masculine') && t.has('plural') && p === 'adj' ? 'm' : '') + (t.has('plural') ? 'p' : 's');
      if (k === 's') continue; f[k] ||= x.form.replace(/’/g, "'"); addForm(f[k], w, p, k === 'mp' ? 'mp' : k); }
    if (Object.keys(f).length) o.f = f;
  }
  if (rich && e.etymology_text) { const t = clean(e.etymology_text.split('\n').pop()); if (t && !/^(Etymology tree)/.test(t)) o.e = cut(t, 160); }
  const syn = [...new Set([...(e.synonyms || []), ...(e.senses || []).flatMap(s => s.synonyms || [])].map(x => x.word).filter(x => x && OKWORD.test(x)))].slice(0, 5); if (rich && syn.length) o.y = syn;
  if (!dict.has(w)) dict.set(w, []);
  const list = dict.get(w); const same = list.find(x => x.p === p && x.g === o.g);
  if (same) { for (const s of o.s) if (same.s.length < 8 && !same.s.some(x => x[0] === s[0])) same.s.push(s); } else list.push(o);
}
for (const [v, { t }] of verbs) {
  for (const s of ORDER) if (t[s]) addForm(t[s], v, 'verb', s === 'K' ? 'Kms' : s);
  addForm(v, v, 'verb', 'N');
  if (t.K) { let k = t.K, st = k.replace(/û$/, 'u'); addForm(st + 'e', v, 'verb', 'Kfs'); addForm(/s$/.test(k) ? k : st + 's', v, 'verb', 'Kmp'); addForm(st + 'es', v, 'verb', 'Kfp'); }
}
// drop forms that point to nothing we can show
for (const [f, m] of forms) { for (const k of m.keys()) { const l = k.slice(0, k.lastIndexOf('|')); if (!dict.has(l) ) m.delete(k); } if (!m.size) forms.delete(f); }
const cmp = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const write = (n, a) => { const s = a.join('\n') + '\n'; fs.writeFileSync('data/' + n, s); console.log(n, a.length, (s.length / 1e6).toFixed(1) + 'M', 'gz', (zlib.gzipSync(s).length / 1e6).toFixed(2) + 'M'); };
write('dict.txt', [...dict].sort((a, b) => cmp(a[0], b[0])).map(([w, l]) => w + '\t' + JSON.stringify(l.sort((a, b) => a.b - b.b || (a.r || 1e9) - (b.r || 1e9)))));
write('forms.txt', [...forms].sort((a, b) => cmp(a[0], b[0])).map(([f, m]) => f + '\t' + [...m].map(([k, s]) => k + '|' + [...s].join(',')).join(';')));
write('verbs.txt', [...verbs].filter(([v]) => dict.has(v)).sort((a, b) => cmp(a[0], b[0])).map(([v, { aux, t }]) => {
  const all = ORDER.map(s => t[s] || ''), nz = all.filter(Boolean); let st = nz[0]; for (const x of nz) while (!x.startsWith(st)) st = st.slice(0, -1);
  return `${v}\t${aux}\t${st}\t${ORDER.map(s => t[s] ? t[s].slice(st.length) : '*').join(',')}`; }));
// the 5,000 most common base words, most common first: the yardstick for the Progress page.
// A line is the word, then any forms Lexique lists separately that count as the same word. Shortened forms (l', d') and single letters are left out.
const SAME = Object.fromEntries('le la les|un une des|je nous|tu vous|il ils|elle elles|son sa ses|mon ma mes|ton ta tes|ce cet cette ces|leur leurs|notre nos|votre vos|quel quelle quels quelles|tout toute tous toutes|celui celle ceux celles|celui-ci celle-ci ceux-ci celles-ci|celui-là celle-là ceux-là celles-là|aucun aucune|chacun chacune|certain certaine certains certaines|lequel laquelle lesquels lesquelles auquel auxquels auxquelles|nôtre nôtres|vôtre vôtres|elle-même elles-mêmes|bon bonne|beau bel|nul nulle|blanc blanche|vif vive|rond ronde'.split('|').flatMap(g => { const [b, ...x] = g.split(' '); return x.map(y => [y, b]); }));
const total = new Map(); for (const [k, f] of freq) { const w = k.split('|')[0], o = w.replace(/oe/g, 'œ'), l = SAME[w] || (dict.has(o) ? o : w); total.set(l, (total.get(l) || 0) + f); }
write('top.txt', [...total].filter(([w]) => dict.has(w) && !/'$|^[^àyô]$/.test(w)).sort((a, b) => b[1] - a[1]).slice(0, 5000).map(([w]) => [w, ...Object.keys(SAME).filter(x => SAME[x] === w)].join('\t')));
