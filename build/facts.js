/* What the Over to Flo website says, as plain text, for the chat on the site
 * (29 Dec 2026). build.js writes it to public-cleardesk/flo-facts.txt and the
 * app reads that every hour, so the chat always knows what the pages say.
 * Everything here is already public on the pages. */
'use strict';
const HEAD = 'Over to Flo website facts v1';
const MAX = 80000;
const SKIP = new Set(['related', 'cta', 'showcase', 'reviews', 'booking', 'flow']);
const LEGAL = /^\/(privacy|terms|help)\/$/; /* help is long: the chat gets its questions only */
const ENT = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&rsquo;': "'", '&lsquo;': "'", '&ldquo;': '"', '&rdquo;': '"', '&nbsp;': ' ', '&pound;': '£', '&euro;': '€' };
const plain = (s) => String(s == null ? '' : s).replace(/<\/(li|p|h\d)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&#39;/g, "'").replace(/&\w+;/g, (e) => ENT[e] || ' ').replace(/\s+/g, ' ').trim();

function section(s, names) {
  const out = [], put = (v) => { const t = plain(v); if (t) out.push(t); };
  put(s.lede); [].concat(s.body || []).forEach(put); put(s.html);
  for (const i of [].concat(s.steps || [], s.items || [])) {
    if (typeof i === 'string') put(i);
    else if (i.q) out.push('Q: ' + plain(i.q) + ' A: ' + plain(i.a));
    else if (i.title) out.push('- ' + plain(i.title) + ': ' + plain(i.text));
  }
  for (const r of s.rows || []) if (Array.isArray(r)) out.push('- ' + r.map(plain).filter(Boolean).join(': '));
  for (const g of s.groups || []) out.push('- ' + plain(g.title) + ': ' + (g.jobs || []).map((j) => plain(j[1]) + ' (' + (names[j[0]] || j[0]) + ')').join('; '));
  put(s.note);
  return out.length ? (s.h2 ? plain(s.h2) + '\n' : '') + out.join('\n') : '';
}

/* pages: every Over to Flo page, as loaded by build.js. */
module.exports = function facts(pages, origin) {
  const cap = (k) => k.charAt(0).toUpperCase() + k.slice(1), names = new Proxy({}, { get: (t, k) => cap(String(k)) });
  const rank = (p) => (p.path === '/' ? 0 : p.path === '/pricing/' ? 1 : p.path === '/book/' ? 2 : p.path.startsWith('/agents/') ? 3 : p.path.startsWith('/resources/help') ? 4 : 5);
  /* A line that is on several pages is written once: every employee's page repeats a few. */
  const seen = new Set(), once = (text) => text.split('\n').filter((l) => { const k = l.toLowerCase(); if (l.length > 30 && seen.has(k)) return false; seen.add(k); return true; }).join('\n');
  const parts = pages.filter((p) => !p.noindex).sort((a, b) => rank(a) - rank(b) || a.path.localeCompare(b.path)).map((p) => {
    const legal = LEGAL.test(p.path), story = p.path.startsWith('/resources/blog/');
    const list = p.sections.filter((s) => !SKIP.has(s.type) && (!(legal || story) || s.type === 'faq'));
    return '## ' + plain(p.h1 || p.title) + ' (' + origin + p.path + ')\n' + once([plain(p.sub)].concat(list.map((s) => section(s, names))).filter(Boolean).join('\n'));
  });
  let text = HEAD;
  for (const p of parts) { if (text.length + p.length + 2 > MAX) { console.warn('  ! flo-facts.txt is full: left out ' + p.split('\n')[0]); continue; } text += '\n\n' + p; }
  return text + '\n';
};
