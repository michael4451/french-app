// Everything the learner creates lives in this browser only (IndexedDB).
let db; const DEF = { cards: {}, known: {}, lessons: {}, texts: [], days: {}, hist: {}, set: { train: true, mode: 'gender', fs: 1.2, theme: 'auto', rate: .9 } };
export let S = structuredClone(DEF);
const open = () => new Promise((ok, no) => { const r = indexedDB.open('mot-a-mot', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const merge = d => { S = { ...structuredClone(DEF), ...d, set: { ...DEF.set, ...(d?.set || {}) } }; };
export async function load() { try { db = await open(); const d = await new Promise((ok, no) => { const r = db.transaction('kv').objectStore('kv').get('state'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); if (d) merge(d); } catch (e) { console.warn('storage unavailable', e); return false; } return true; }
export const hook = {}; // hook.snap runs before every write, to note today's word counts
let timer; const write = () => { hook.snap?.(); clearTimeout(timer); timer = 0; if (db) db.transaction('kv', 'readwrite').objectStore('kv').put(structuredClone(S), 'state'); };
export const save = () => { clearTimeout(timer); timer = setTimeout(write, 150); };
addEventListener('pagehide', () => timer && write()); document.addEventListener('visibilitychange', () => document.hidden && timer && write());
export function restore(d) { if (!d || typeof d !== 'object' || typeof d.cards !== 'object' || !d.cards || !Array.isArray(d.texts)) throw Error('Not a backup file from this app'); merge(d); write(); }
export const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const studied = () => { S.days[today()] = (S.days[today()] || 0) + 1; save(); };
export function streak() { let n = 0; const d = new Date(), k = () => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; if (!S.days[k()]) d.setDate(d.getDate() - 1); while (S.days[k()]) { n++; d.setDate(d.getDate() - 1); } return n; }
// spaced repetition: grade 0 again, 1 hard, 2 good, 3 easy
const DAY = 864e5;
export function addCard(id, c) { if (S.cards[id]) return false; S.cards[id] = { ...c, due: Date.now(), ivl: 0, ease: 2.5, reps: 0 }; delete S.known[id.split('|')[0]]; save(); return true; }
export const nextIvl = (c, g) => g === 0 ? 0 : c.ivl < 1 ? [0, 1, 1, 4][g] : Math.min(365, Math.max(c.ivl + 1, Math.round(c.ivl * [0, 1.2, c.ease, c.ease * 1.35][g])));
export function gradeCard(c, g) { const i = nextIvl(c, g); c.ease = Math.max(1.3, c.ease + [-.2, -.12, 0, .12][g]); c.ivl = i; c.reps++; c.due = i ? Date.now() + i * DAY - 4 * 36e5 : Date.now() + 6e4; studied(); }
export const due = () => Object.entries(S.cards).filter(([, c]) => c.due <= Date.now()).sort((a, b) => a[1].due - b[1].due);
