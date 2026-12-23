// Turns the analyser's tags and tree into plain-English explanations.
const TENSE = {
  P: ['Present', 'présent', 'Happening now, habits and general truths.'], I: ['Imperfect', 'imparfait', 'Background, habit or description in the past (“was doing”, “used to do”).'],
  S: ['Past historic', 'passé simple', 'A completed past event. Used only in writing; speech uses the passé composé.'], F: ['Future', 'futur simple', 'What will happen.'],
  C: ['Conditional', 'conditionnel présent', '“Would” or “could”. In the news it often marks unconfirmed information (“reportedly”).'], U: ['Subjunctive', 'subjonctif présent', 'Used after expressions of necessity, wish, doubt or emotion + que.'],
  V: ['Imperfect subjunctive', 'subjonctif imparfait', 'A literary form; read it like a normal subjunctive.'], M: ['Imperative', 'impératif', 'An order, advice or invitation.'],
  G: ['Present participle', 'participe présent', 'Like English “-ing”. With en: “while / by doing”.'], K: ['Past participle', 'participe passé', 'Used to build compound tenses and the passive, or as an adjective.'], N: ['Infinitive', 'infinitif', 'The dictionary form: “to …”.'] };
const COMPOUND = { P: ['Passé composé', 'A completed past event (“did” or “has done”).'], I: ['Pluperfect (plus-que-parfait)', 'An event before another past event (“had done”).'], F: ['Future perfect (futur antérieur)', 'What will have happened by then (“will have done”).'],
  C: ['Past conditional (conditionnel passé)', '“Would have done”. In the news it often means “reportedly did”.'], S: ['Past anterior (passé antérieur)', 'Literary: just before another past event.'], U: ['Past subjunctive (subjonctif passé)', 'The subjunctive for a completed event.'], V: ['Pluperfect subjunctive', 'Literary form of “had done” or “would have done”.'], N: ['Past infinitive (infinitif passé)', '“To have done”.'], G: ['Compound participle', '“Having done”.'] };
export const SUBJ = ['', 'je', 'tu', 'il / elle / on', 'nous', 'vous', 'ils / elles'];
const PERSON = ['', '1st person singular (je)', '2nd person singular (tu)', '3rd person singular (il, elle, on)', '1st person plural (nous)', '2nd person plural (vous)', '3rd person plural (ils, elles)'];
export const POS = { NOUN: 'Noun', PROPN: 'Proper name', ADJ: 'Adjective', DET: 'Determiner', ADP: 'Preposition', ADPDET: 'Contraction: preposition + article', ADPPRON: 'Contraction: preposition + pronoun', PRON: 'Pronoun', ADV: 'Adverb', CCONJ: 'Conjunction (joins equals)', SCONJ: 'Conjunction (opens a clause)', NUM: 'Number', INTJ: 'Interjection', PUNCT: 'Punctuation', SYM: 'Symbol', X: 'Foreign or other word', VERB: 'Verb', AUX: 'Verb' };
export const POSNAME = { noun: 'noun', verb: 'verb', adj: 'adjective', adv: 'adverb', prep: 'preposition', conj: 'conjunction', pron: 'pronoun', det: 'determiner', num: 'number', intj: 'interjection', name: 'proper name', contr: 'contraction', phrase: 'phrase' };
const TAG2POS = { NOUN: ['noun', 'name'], PROPN: ['name', 'noun'], ADJ: ['adj', 'verb', 'num', 'det'], DET: ['det', 'adj', 'num', 'prep'], ADP: ['prep', 'adv', 'verb'], ADPDET: ['contr', 'prep'], ADPPRON: ['contr', 'pron'], PRON: ['pron', 'det', 'num'], ADV: ['adv', 'adj', 'conj'], CCONJ: ['conj', 'adv'], SCONJ: ['conj', 'pron'], NUM: ['num', 'det', 'noun'], INTJ: ['intj', 'adv'], VERB: ['verb'], AUX: ['verb'], X: [] };
const MOOD = { Ind: 'PIFS', Sub: 'UV', Cnd: 'C', Imp: 'M', Inf: 'N', Past: 'K', Ger: 'G' };
export const ELIDE = { "l'": 'le', "d'": 'de', "j'": 'je', "m'": 'me', "t'": 'te', "s'": 'se', "c'": 'ce', "n'": 'ne', "qu'": 'que', "jusqu'": 'jusque', "lorsqu'": 'lorsque', "puisqu'": 'puisque', "quoiqu'": 'quoique', "quelqu'": 'quelque' };
const NOTES = {
  'le|DET': '“The”, before a masculine singular noun. French also uses it for general ideas, where English has no article.', 'la|DET': '“The”, before a feminine singular noun. French also uses it for general ideas, where English has no article.',
  'les|DET': '“The”, before any plural noun.', "l'|DET": '“The”, shortened from le or la because the next word starts with a vowel sound.', 'le|PRON': '“Him” or “it”: replaces a masculine noun, placed before the verb.', 'la|PRON': '“Her” or “it”: replaces a feminine noun, placed before the verb.', 'les|PRON': '“Them”: replaces a plural noun, placed before the verb.', "l'|PRON": '“Him”, “her” or “it”, shortened before a vowel. In “l’on” it is only there for sound.',
  'un|DET': '“A / an” (or “one”), masculine.', 'une|DET': '“A / an” (or “one”), feminine.', 'des|DET': '“Some”: the plural of un / une. English often leaves it out.', 'des|ADPDET': 'de + les = “of the”, “from the”. This contraction is obligatory.', 'du|DET': '“Some”: an unspecified amount of something masculine.', 'du|ADPDET': 'de + le = “of the”, “from the”. This contraction is obligatory.', 'au|ADPDET': 'à + le = “to the”, “at the”, “in the”. This contraction is obligatory.', 'aux|ADPDET': 'à + les = “to the”, “at the”, “in the” (plural). This contraction is obligatory.',
  'de|ADP': '“Of” or “from”. It also links verbs and adjectives to what follows, often with no English equivalent.', "d'|ADP": 'de (“of”, “from”), shortened before a vowel.', 'de|DET': 'Replaces un / une / des after a negative or a quantity, and before an adjective in front of a plural noun.', "d'|DET": 'de, shortened. Replaces un / une / des after a negative or a quantity.', 'à|ADP': '“To”, “at” or “in”. It also links many verbs to their object or infinitive.',
  'en|ADP': '“In” or “by”. Before a verb in -ant it means “while / by doing”.', 'en|PRON': '“Of it”, “of them”, “from there”: replaces de + something.', 'y|PRON': '“There” or “about it”: replaces à + something, or a place. “il y a” = there is / there are.',
  'qui|PRON': '“Who” or “which”: the subject of the clause it opens, or a question word.', 'que|PRON': '“That”, “whom” or “which”: the object of the clause it opens, or “what” in a question.', "qu'|PRON": 'que, shortened: “that”, “which” or “what”.', 'que|SCONJ': '“That” (or “than” in a comparison). English can drop it; French cannot.', "qu'|SCONJ": 'que, shortened: “that” (or “than” in a comparison).', 'que|ADV': 'Part of ne … que, which means “only”.', "qu'|ADV": 'Part of ne … que, which means “only”.', 'dont|PRON': '“Whose”, “of which”, “including”: replaces de + something.', 'où|PRON': '“Where”, or “when” after a time (le jour où).',
  'ne|ADV': 'First half of a negative. It needs a partner: pas (not), plus (no longer), jamais (never), rien (nothing), que (only).', "n'|ADV": 'ne, shortened. First half of a negative; look for pas, plus, jamais, rien or que.', 'pas|ADV': 'Second half of the negative: ne … pas = “not”.', 'plus|ADV': '“More”. With ne it means “no longer”; le plus = “the most”.',
  'se|PRON': 'Reflexive: “himself, herself, themselves, each other”. With many verbs it’s simply part of the verb and isn’t translated.', "s'|PRON": 'se, shortened. Reflexive: “himself, herself, themselves, each other”, or simply part of the verb.', "s'|SCONJ": 'si (“if”), shortened before il / ils.', 'si|SCONJ': '“If” or “whether”.', 'si|ADV': '“So”, or “yes” in reply to a negative.', 'ce|PRON': '“It” or “this”. c’est = “it is”; ce qui / ce que = “what”.', "c'|PRON": 'ce, shortened: “it”, “this”, “that”.', 'ce|DET': '“This” or “that”, before a masculine noun.', 'cet|DET': '“This” or “that”, before a masculine noun starting with a vowel sound.', 'cette|DET': '“This” or “that”, before a feminine noun.', 'ces|DET': '“These” or “those”.',
  'on|PRON': '“We” in everyday French; “one”, “people” or an English passive in writing. Always takes the il / elle verb form.', 'lui|PRON': '“To him” or “to her” before a verb; “him” after a preposition.', 'leur|PRON': '“To them”, before a verb.', 'leur|DET': '“Their”, before a singular noun.', 'son|DET': '“His”, “her” or “its”. It matches the thing owned, not the owner.', 'sa|DET': '“His”, “her” or “its”, before a feminine noun. It matches the thing owned, not the owner.', 'ses|DET': '“His”, “her” or “its”, before a plural noun.', 'tout|ADV': '“Completely”, “very”.', 'par|ADP': '“By” or “through”. In a passive it introduces who did the action.' };

const SHORT = { 'le|DET': 'the', 'la|DET': 'the', 'les|DET': 'the', "l'|DET": 'the', 'des|DET': 'some', 'du|DET': 'some', 'des|ADPDET': 'of the', 'du|ADPDET': 'of the', 'au|ADPDET': 'to the, at the', 'aux|ADPDET': 'to the, at the', 'le|PRON': 'him, it', 'la|PRON': 'her, it', 'les|PRON': 'them', "l'|PRON": 'him, her, it', 'pas|ADV': 'not', 'ne|ADV': '(not)', "n'|ADV": '(not)', 'par|ADP': 'by, through', 'se|PRON': 'oneself', "s'|PRON": 'oneself', 'y|PRON': 'there', 'en|PRON': 'of it, some', 'que|SCONJ': 'that', "qu'|SCONJ": 'that', 'que|PRON': 'that, which', "qu'|PRON": 'that, what', 'qui|PRON': 'who, which', 'ce|PRON': 'it, this', "c'|PRON": 'it, this', 'son|DET': 'his, her, its', 'sa|DET': 'his, her, its', 'ses|DET': 'his, her, its', 'leur|DET': 'their', 'leurs|DET': 'their', 'à|ADP': 'to, at, in', 'de|ADP': 'of, from', "d'|ADP": 'of, from', 'de|DET': 'some, any', "d'|DET": 'some, any', 'un|DET': 'a', 'un|NUM': 'one, a', 'une|NUM': 'one, a', 'une|DET': 'a', 'on|PRON': 'we, one', 'nous|PRON': 'we, us', 'vous|PRON': 'you', 'plus|ADV': 'more; no longer', 'ces|DET': 'these', 'cette|DET': 'this', 'cet|DET': 'this', 'ce|DET': 'this' };
const kids = (T, i) => T.map((t, k) => k).filter(k => T[k].head === i);
const isV = t => t && /^(VERB|AUX)/.test(t.tag);
const SUBJECTS = ['nsubj', 'nsubj:pass', 'expl:subj', 'csubj'];
function subjectOf(T, i, depth = 0) {
  const s = kids(T, i).find(k => SUBJECTS.includes(T[k].rel)); if (s !== undefined) return s;
  if (depth < 2 && /^(aux|cop)/.test(T[i].rel) && T[i].head >= 0) return subjectOf(T, T[i].head, depth + 1);
  return -1;
}
function personOf(T, i) {
  const s = subjectOf(T, i); if (s < 0) return 0; const t = T[s], w = t.n.toLowerCase().replace(/^-(t-)?/, '');
  const m = { je: 1, "j'": 1, tu: 2, nous: 4, vous: 5, ils: 6, elles: 6 }[w]; if (m) return m;
  if (/^(il|elle|on|ce|c'|ça|cela)$/.test(w)) return 3;
  if (w === 'qui' && T[i].head >= 0) return T[T[i].head]?.plural ? 6 : 0;
  return t.plural || kids(T, s).some(k => T[k].rel === 'conj') ? 6 : 3;
}
function detGender(T, i) { for (const k of kids(T, i)) { const w = T[k].n.toLowerCase(); if (['le', 'un', 'ce', 'cet', 'du', 'au', 'quel', 'certain', 'aucun', 'tout'].includes(w)) return 'm'; if (['la', 'une', 'cette', 'sa', 'ma', 'ta', 'quelle', 'aucune', 'toute'].includes(w)) return 'f'; } return ''; }

// picks the best dictionary reading for token i in its sentence
export function resolve(T, i, lex) {
  const t = T[i]; if (t.res) return t.res;
  const [u, mood] = t.tag.split('_'); let n = t.n.replace(/^-(t-)?/, ''); const el = ELIDE[n.toLowerCase()];
  if (el) n = el === 'se' && t.tag === 'SCONJ' ? 'si' : el === 'le' && detOf(T, i) === 'f' ? 'la' : el;
  const all = lex.lookup(n), want = TAG2POS[u] || [], rank = r => { const e = lex.entries(r.lemma).filter(e => e.p === r.pos); return Math.min(1e6, ...e.map(x => x.r || x.b * 1e5)); };
  if (u === 'DET' && /^(la|les)$/i.test(n)) { const r = all.find(x => x.lemma === 'le' && x.pos === 'det'); if (r) all.splice(0, all.length, { ...r, feats: /les/i.test(n) ? ['p'] : ['fs'] }, ...all.filter(x => x.pos !== 'det')); }
  const scored = all.map(r => { let s = want.indexOf(r.pos); s = s < 0 ? 60 : s * 10; let feats = r.feats;
    if (r.pos === 'verb' && mood) { const f = feats.filter(x => MOOD[mood].includes(x[0])); if (f.length) feats = f; else s += 30; }
    if (u === 'AUX' && /^(être|avoir)$/.test(r.lemma)) s -= 5; return { ...r, feats, s, rk: rank(r) }; }).sort((a, b) => a.s - b.s || a.rk - b.rk);
  const r = scored[0]; if (!r) return t.res = { n, u, mood, none: true, other: [] };
  let feat = r.feats[0] || '';
  if (r.pos === 'verb' && r.feats.length > 1 && !/[KNG]/.test(feat[0])) { const p = personOf(T, i), tn = [...(MOOD[mood] || 'PIFSCUVM')]; feat = r.feats.find(f => +f[1] === p) || r.feats.find(f => f[1] === '3') || r.feats.sort((a, b) => tn.indexOf(a[0]) - tn.indexOf(b[0]))[0]; }
  let entries = lex.entries(r.lemma).filter(e => e.p === r.pos); if (r.pos === 'noun' && entries.length > 1) { const g = detGender(T, i); if (g) entries = [...entries.filter(e => e.g === g || e.g === 'mf'), ...entries.filter(e => e.g !== g && e.g !== 'mf')]; }
  t.plural = r.pos === 'verb' ? /[456]$/.test(feat) : r.feats.length > 0 && r.feats.every(f => /p$/.test(f));
  return t.res = { n, u, mood, lemma: r.lemma, pos: r.pos, feat, feats: r.feats, entry: entries[0], entries, other: scored.slice(1).filter(x => x.lemma !== r.lemma || x.pos !== r.pos), g: entries[0]?.g };
}
function detOf(T, i) { const h = T[i].head, w = h >= 0 ? T[h] : T[i + 1]; return w?.res?.g || ''; }
export function resolveAll(T, lex) { const nouns = T.map((t, i) => i).filter(i => /NOUN|PROPN/.test(T[i].tag)); for (const i of nouns) resolve(T, i, lex); T.forEach((t, i) => t.w && resolve(T, i, lex)); }

const q = s => `“${s}”`;
function nounPhrase(T, i) { // short text for a head word with its determiner
  const d = kids(T, i).find(k => k < i && T[k].rel === 'det'); return d !== undefined && d === i - 1 ? (T[d].t + (/['’]$/.test(T[d].t) ? '' : ' ') + T[i].t) : T[i].t; }
function verbPhrase(T, i) { const a = kids(T, i).filter(k => k < i && /^(aux|cop)/.test(T[k].rel)); return [...a, i].map(k => T[k].t).join(' '); }
const name = (T, i) => isV(T[i]) || kids(T, i).some(k => /^(cop|aux)/.test(T[k].rel)) ? verbPhrase(T, i) : nounPhrase(T, i);
const agree = f => { const x = f.replace(/^K/, ''); return { ms: 'masculine singular', fs: 'feminine singular', mp: 'masculine plural', fp: 'feminine plural', s: 'singular', p: 'plural' }[x] || ''; };

export function verbInfo(T, i, lex) {
  const t = T[i], r = t.res, out = {}; const auxs = kids(T, i).filter(k => /^(aux|cop)/.test(T[k].rel)); auxs.forEach(k => resolve(T, k, lex));
  const refl = kids(T, i).some(k => /^(se|s'|me|m'|te|t'|nous|vous)$/i.test(T[k].n) && /expl:pv/.test(T[k].rel)); out.refl = refl;
  if (r.feat?.[0] === 'K' && auxs.length) {
    const v = lex.verb(r.lemma); const fin = auxs[0], f = T[fin].res?.feat || '', last = auxs[auxs.length - 1];
    let passive = T[last].res?.lemma === 'être' && T[last].rel === 'aux:pass' && v?.aux === 'a' && !refl; const been = auxs.length > 1 && T[last].n.toLowerCase() === 'été';
    if (been) passive = true;
    const c = passive && !been ? null : COMPOUND[f[0]];
    out.tense = c ? c[0] : TENSE[f[0]]?.[0] || ''; out.use = c ? c[1] : TENSE[f[0]]?.[2]; out.passive = passive; out.person = +f[1] || 0; out.parts = [...auxs, i].map(k => T[k].t).join(' ');
  }
  return out;
}

export function describe(T, i, lex) {
  const t = T[i], r = resolve(T, i, lex), lines = [], notes = []; let title = POS[r.u] || 'Word'; const lc = t.n.toLowerCase().replace(/^-(t-)?/, '');
  const h = t.head >= 0 ? T[t.head] : null, H = h ? q(name(T, t.head)) : '';
  const note = NOTES[lc + '|' + r.u]; if (note) notes.push(note);
  if (ELIDE[t.n.toLowerCase()] && !note) notes.push(`${q(t.t)} is ${q(r.n)} shortened before a vowel sound.`);
  if (/^-t-/.test(t.n)) notes.push('The -t- has no meaning. It separates two vowels when verb and pronoun are swapped.');
  else if (/^-(je|tu|il|elle|on|nous|vous|ils|elles|ce)$/i.test(t.n)) notes.push('The pronoun comes after the verb here: a formal question, or reported speech (“said he”).');
  let form = null, V = null;
  if (r.pos === 'verb') {
    const f = r.feat || 'N', tn = TENSE[f[0]]; V = verbInfo(T, i, lex); form = f;
    if (V.tense) { lines.push(['Tense', V.tense + (V.passive ? ', passive voice' : '')]); if (V.person) lines.push(['Person', PERSON[V.person]]); lines.push(['Built with', `${q(V.parts)}: helper verb + past participle`]); notes.unshift(V.use); if (V.passive) notes.push('Passive: the subject receives the action. Look for “par” to find who did it.'); }
    else { lines.push(['Form', `${tn[0]} (${tn[1]})`]); if (+f[1]) lines.push(['Person', PERSON[+f[1]]]); if (f[0] === 'K' && agree(f)) lines.push(['Agrees as', agree(f)]); notes.unshift(tn[2]); }
    if (V.refl) notes.push(`Used with se here: look at the reflexive meaning of ${q(r.lemma)}.`);
    if (/^aux/.test(t.rel) && h) { title = 'Helper verb (auxiliary)'; const m = verbInfo(T, t.head, lex); if (m.tense) lines.push(['Job', `Builds the ${m.tense}${m.passive ? ' (passive)' : ''} of ${q(h.res?.lemma || h.t)}`]); }
    else if (t.rel === 'cop' && h) lines.push(['Job', `Links the subject to ${H}, like “is” in “she is tired”`]);
    if (r.lemma === 'aller' && f[0] === 'P') { const x = kids(T, i).find(k => T[k].rel === 'xcomp' && /Inf$/.test(T[k].tag)); if (x !== undefined) notes.push(`aller + infinitive: “going to ${lex.entries(T[x].res?.lemma || '')[0]?.s[0][0].replace(/^to /, '').split(/[;,(]/)[0].trim() || T[x].t}”. This is the near future (futur proche).`); }
    if (r.u === 'ADJ') title = 'Adjective made from a verb';
  } else if (r.pos === 'noun' && !r.none) {
    const g = r.g === 'mf' && detGender(T, i) || r.g; if (g) lines.push(['Gender', { m: 'masculine', f: 'feminine', mf: 'masculine or feminine' }[g]]);
    lines.push(['Number', r.feats.length && r.feats.every(f => /p$/.test(f)) ? 'plural' : r.feats.some(f => /p$/.test(f)) ? 'same in singular and plural' : 'singular']);
  } else if (r.pos === 'adj' || r.pos === 'det' && r.lemma !== lc && lc !== 'plusieurs') {
    const e = r.entry?.f, a = r.feats.map(agree).filter(Boolean); let txt = a[0] || ''; if (r.pos === 'adj' && r.feats[0] === 's') txt = e?.fs || !e ? 'masculine singular' : 'singular (same for masculine and feminine)';
    if (txt) lines.push(['Agrees as', txt + (r.u === 'ADJ' && h && ['amod', 'acl'].includes(t.rel) ? `, to match ${q(h.t)}` : '')]);
  }
  // ---- role in the sentence
  const pre = kids(T, i).filter(k => k < i && T[k].rel === 'case').map(k => T[k].t).join(' '), subj = subjectOf(T, i);
  const R = { root: () => isV(t) ? 'The main verb: the sentence is built around it' : 'The core of the sentence: everything else hangs on it', nsubj: () => `Subject of ${H}: who or what does or is it`, 'nsubj:pass': () => `Subject of the passive ${H}: it receives the action`, csubj: () => `A whole clause acting as subject of ${H}`,
    obj: () => `Direct object of ${H}: what the action applies to`, iobj: () => `Indirect object of ${H}: to or for whom`, obl: () => pre ? `With ${q(pre)}, completes ${H}: it says where, when, how, to whom…` : `Completes ${H}: it says when, where, how much…`, 'obl:agent': () => `The one who does the action in the passive ${H}`,
    nmod: () => pre ? `With ${q(pre)}, gives detail about the noun ${H}` : `Gives detail about ${H}`, amod: () => `Describes the noun ${H}`, det: () => `Introduces the noun ${q(h.t)}`, case: () => `Links ${H} to the rest of the sentence`, nummod: () => `Says how many ${q(h.t)}`, advmod: () => `Modifies ${H}: how, when, how much, or negation`,
    conj: () => `Joined in a list with ${H}, with the same role`, cc: () => `Joins ${H} to what comes before`, mark: () => isV(h) && /Inf$/.test(h.tag) ? `Introduces the infinitive ${q(h.t)}` : `Opens the clause around ${H}`, appos: () => `Renames or explains ${H}`, flat: () => `Part of the same name or expression as ${H}`, fixed: () => `Part of a fixed expression that starts with ${q(h.t)}`,
    acl: () => `Describes the noun ${H}`, 'acl:relcl': () => `${isV(t) ? 'Verb' : 'Core'} of a relative clause (who / which / that) describing ${H}`, xcomp: () => /Inf$/.test(t.tag) ? `Infinitive that completes ${H}` : `Completes ${H}: it describes the subject or object`, ccomp: () => `${isV(t) ? 'Verb' : 'Core'} of the clause that completes ${H} (what is said, thought…)`, advcl: () => `${isV(t) ? 'Verb' : 'Core'} of a side clause giving the time, cause, condition or purpose of ${H}`,
    'expl:pv': () => `Reflexive pronoun attached to ${H}`, 'expl:subj': () => `Empty subject of ${H}: “it” or “there”, standing for no one in particular`, expl: () => `Goes with ${H}; it often has no direct translation`, parataxis: () => 'A side remark or reported speech inserted in the sentence', dislocated: () => `Moved out of its usual place for emphasis; refers to ${H}`, vocative: () => 'The person being spoken to', discourse: () => 'A reaction or filler word' }[t.rel];
  const role = R && (h?.w || h?.num || t.rel === 'root') ? R() : ''; if (role && !(/^(aux|cop)/.test(t.rel))) lines.push(['Role', role]);
  if (r.pos === 'verb' && subj >= 0 && subj !== i && !/^aux/.test(t.rel)) lines.push(['Subject', name(T, subj)]);
  return { title, lines, notes: [...new Set(notes.filter(Boolean))], res: r, form, V, head: t.head, lemma: r.lemma || t.n };
}
export const gloss = (r, t) => (t && SHORT[t.n.toLowerCase() + '|' + r?.u]) || (r?.entry?.s[0]?.[0] || '').replace(/\s*\([^)]*\)/g, '').split(/[;:]/)[0].split(',').slice(0, 2).join(',').trim();

// ---- conjugation tables
export function conjugation(lemma, lex, refl) {
  const v = lex.verb(lemma); if (!v) return null; const have = lex.verb('avoir'), be = lex.verb('être'), etre = refl || v.aux.includes('e') && v.aux !== 'ae', A = etre ? be : have;
  const vowel = s => /^[aeiouyàâéèêëîïôûœh]/i.test(s) && !/^(ha[iïcnrs]|heur|hiss|hurl)/i.test(s), RP = refl ? ['', 'me ', 'te ', 'se ', 'nous ', 'vous ', 'se '] : ['', '', '', '', '', '', ''];
  const P = ['', 'je', 'tu', 'il', 'nous', 'vous', 'ils']; const join = (p, f) => { let rp = RP[p]; if (rp && vowel(f)) rp = rp.replace(/e $/, "'"); let s = rp + f; return [p === 1 && vowel(s) ? "j'" : P[p] + ' ', s]; };
  const pp = v.K || '', ag = p => !etre ? pp : pp + (p >= 4 && !/s$/.test(pp) ? 's' : '');
  const simple = 'PIFSCUV'.split('').map(k => ({ k, name: TENSE[k][0], fr: TENSE[k][1], use: TENSE[k][2], rows: [1, 2, 3, 4, 5, 6].map(p => v[k + p] ? { p, slot: k + p, pr: join(p, v[k + p])[0], f: join(p, v[k + p])[1] } : null).filter(Boolean) })).filter(x => x.rows.length);
  const comp = 'PIFCU'.split('').map(k => ({ k: '+' + k, name: COMPOUND[k][0].split(' (')[0], fr: COMPOUND[k][0].match(/\((.+)\)/)?.[1] || '', use: COMPOUND[k][1], rows: !pp ? [] : [1, 2, 3, 4, 5, 6].filter(p => v['P' + p]).map(p => { const [pr, f] = join(p, A[k + p]); return { p, pr, f: f + ' ' + ag(p) }; }) })).filter(x => x.rows.length);
  const imp = ['M2', 'M4', 'M5'].filter(s => v[s]).map(s => ({ slot: s, pr: '', f: v[s] + (refl ? { M2: '-toi', M4: '-nous', M5: '-vous' }[s] : '') + ' !' }));
  return { simple, comp, imp, G: v.G, K: pp, aux: refl ? 'être' : { a: 'avoir', e: 'être', ae: 'avoir or être' }[v.aux] };
}
