// Collects recent, republishable French articles into data/news.json. Run by .github/workflows/site.yml.
import fs from 'node:fs'; import { Lexicon, tokenize, sentences } from '../js/nlp.js';
const FEEDS = [
  { url: 'https://theconversation.com/fr/articles.atom', src: 'The Conversation France', lic: 'CC BY-ND 4.0', licUrl: 'https://creativecommons.org/licenses/by-nd/4.0/deed.fr', needRights: /Creative Commons/i },
  { url: 'https://fr.globalvoices.org/feed/', src: 'Global Voices en français', lic: 'CC BY 3.0', licUrl: 'https://creativecommons.org/licenses/by/3.0/deed.fr' } ];
const KEEP = 60, PER_FEED = 25, OUT = 'data/news.json';
const NAMED = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', laquo: '«', raquo: '»', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', eacute: 'é', egrave: 'è', agrave: 'à', ccedil: 'ç', ecirc: 'ê', oelig: 'œ', euro: '€' };
const dec = s => s.replace(/&(#x?[\da-f]+|\w+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : NAMED[e] ?? m);
const tagv = (x, t) => { const m = x.match(new RegExp(`<${t}(?:\\s[^>]*)?>([\\s\\S]*?)</${t}>`)); if (!m) return ''; const c = m[1].trim().match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/); return c ? c[1] : dec(m[1]); };
const txt = h => dec(h.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/[ \t\r\n]+/g, ' ').trim();
function blocks(html) {
  html = html.replace(/<(figure|script|style|iframe|table|form|noscript|small)\b[\s\S]*?<\/\1>/gi, '').replace(/<div[^>]*wp-caption[\s\S]*?<\/div>/gi, '');
  const out = []; for (const m of html.matchAll(/<(p|h[1-6]|li|blockquote)\b([^>]*)>([\s\S]*?)<\/\1>/gi)) {
    const t = txt(m[3]); if (!t || /wp-caption/.test(m[2])) continue; const h = /^h/i.test(m[1]); if (!h && t.length < 25 && !/[.!?…»]$/.test(t)) continue;
    if (out.some(b => b.t === t)) continue; out.push(h ? { h: 1, t } : { t }); }
  while (out.length && out[out.length - 1].h) out.pop(); return out;
}
const isFrench = t => { const w = t.toLowerCase().match(/[a-zà-ÿ]+/g) || []; const f = w.filter(x => /^(le|la|les|des|et|est|une|dans|que|pour|qui)$/.test(x)).length; return f / (w.length || 1) > .12; };
const rd = f => fs.readFileSync('data/' + f, 'utf8'), lex = new Lexicon(rd('dict.txt'), rd('forms.txt'), rd('verbs.txt'));
function level(text) { // share of uncommon words + sentence length -> rough reading level
  const T = tokenize(text, lex), S = sentences(T, text), w = T.filter(t => t.w && !/^[A-ZÀ-Ý]/.test(t.n)); let hard = 0;
  for (const t of w) { const b = Math.min(6, ...lex.lookup(t.n).flatMap(r => lex.entries(r.lemma).filter(e => e.p === r.pos).map(e => e.b))); if (b > 2) hard++; }
  const x = 100 * hard / (w.length || 1) + .5 * w.length / S.length; return { x: +x.toFixed(1), lv: x < 22 ? 'B1' : x < 32 ? 'B2' : 'C1', n: T.filter(t => t.w).length };
}
let old = []; try { old = JSON.parse(fs.readFileSync(OUT, 'utf8')).items; } catch {}
const items = new Map(old.map(a => [a.id, a])); let ok = 0;
for (const f of FEEDS) try {
  const r = await fetch(f.url, { headers: { 'user-agent': 'french-reader/1.0 (RSS reader)' }, signal: AbortSignal.timeout(30000) }); if (!r.ok) throw Error('HTTP ' + r.status);
  const xml = await r.text(); let n = 0;
  for (const m of xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/g)) { if (n >= PER_FEED) break; const x = m[2];
    if (f.needRights && !f.needRights.test(tagv(x, 'rights'))) continue;
    const link = (x.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/) || [])[1] || tagv(x, 'link'), html = tagv(x, 'content:encoded') || tagv(x, 'content'), b = blocks(html), body = b.map(p => p.t).join(' ');
    if (!/^https:\/\//.test(link) || body.length < 900 || !isFrench(body)) continue;
    const authors = f.src.startsWith('The') ? [...x.matchAll(/<author>\s*<name>([\s\S]*?)<\/name>/g)].map(a => dec(a[1])) : [tagv(x, 'dc:creator')];
    const date = new Date(tagv(x, 'published') || tagv(x, 'pubDate')); const px = (html.match(/https:\/\/counter\.theconversation\.com\/content\/\d+\/count\.gif/) || [])[0];
    const id = link.replace(/\W+/g, '-').slice(-60); n++;
    items.set(id, { id, t: txt(tagv(x, 'title')), d: txt(tagv(x, 'summary') || tagv(x, 'description')).slice(0, 320), by: authors.filter(Boolean).join(' ; '), date: isNaN(date) ? '' : date.toISOString(), url: link, src: f.src, lic: f.lic, licUrl: f.licUrl, ...(px ? { px } : {}), ...level(body), b }); }
  console.log(f.src, n); ok += n;
} catch (e) { console.error(f.src, String(e)); }
if (!ok && !items.size) { console.error('no articles'); process.exit(1); }
const list = [...items.values()].sort((a, b) => a.date < b.date ? 1 : -1).slice(0, KEEP), body = JSON.stringify({ items: list });
let prev = ''; try { prev = fs.readFileSync(OUT, 'utf8'); } catch {}
if (body !== prev) fs.writeFileSync(OUT, body); console.log(list.length, 'articles', (body.length / 1e3 | 0) + ' kB', body === prev ? '(unchanged)' : '');
console.log(list.map(a => a.lv + ' ' + a.x + ' ' + a.n + ' ' + a.t.slice(0, 60)).join('\n'));
