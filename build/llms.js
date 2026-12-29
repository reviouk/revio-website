/* llms.txt: a short map of the Over to Flo website for AI tools (29 Dec 2026).
 * Who we are, what each employee does and costs, and the pages worth reading.
 * Everything here is already public on the pages. build.js writes it. */
'use strict';
const plain = (s) => String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/&pound;/g, '\u00a3').replace(/&rsquo;|&#39;/g, "'").replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

module.exports = function llms(pages, origin) {
  const get = (path) => pages.find((p) => p.path === path);
  const line = (p) => '- [' + plain(p.h1 || p.title).replace(/[[\]]/g, '') + '](' + origin + p.path + '): ' + plain(p.description);
  const under = (start) => pages.filter((p) => !p.noindex && p.path.startsWith(start) && p.path !== start).sort((a, b) => a.path.localeCompare(b.path));
  const data = get('/pricing/').sections.find((s) => s.type === 'prices').data, staff = data.agents;
  const cost = (a) => (a.status === 'live' ? 'Ready now. ' : 'Coming soon. ');
  const plan = (b) => '- ' + b.name + ': \u00a3' + b.price.gbp + ', $' + b.price.usd + ' or \u20ac' + b.price.eur + ' a month. ' + b.includes.map(plain).join('. ') + '.';
  const faq = get('/').sections.find((s) => s.type === 'faq');
  return ['# Over to Flo', '',
    '> ' + plain(get('/').sub) + ' Over to Flo is made by Lead Signal AI Technologies Limited in the United Kingdom, and is for businesses of any size, anywhere.', '',
    'No setup fee. Pay monthly, every three months or yearly, and cancel any time. Prices are in pounds, dollars or euros. Contact: hello@overtoflo.ai.', '',
    '## Plans', ''].concat(data.bundles.map(plan), ['', '## The employees', ''],
    staff.map((a) => '- [' + plain(a.name) + '](' + origin + a.href + '): ' + cost(a) + plain(a.text)),
    ['', '## Main pages', ''], ['/', '/agents/flo/', '/pricing/', '/book/', '/resources/'].map(get).filter(Boolean).map(line),
    ['', '## Guides and help', ''], under('/resources/').map(line),
    faq ? ['', '## Common questions', ''].concat(faq.items.map((f) => '- ' + plain(f.q) + ' ' + plain([].concat(f.a).join(' ')))) : [],
    ['', '## Everything the website says, as text', '', '- [All the facts](' + origin + '/flo-facts.txt): the full text of every page.', '']).join('\n');
};
