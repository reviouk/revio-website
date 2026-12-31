/* "Showcase": one large coloured tile per agent. Each headline is the owner
 * talking to the agent, with a drawn example of what the agent produces and the
 * agent's 640px picture standing on the bottom edge of the tile.
 *
 * s.items: { face, name, href, line, say, soon, size: 'wide' | 'half', mock | phone }
 * phone:   { role, title, cards: [{ top, facts, photo, text, rows, buttons }] }
 *          draws a phone with the "My Flo" app on it in place of the sample card.
 * s.row:   { face, name, href, say, line, soon }   the slim row underneath
 *
 * The mocks are decoration (aria-hidden) built from HTML, never screenshots.
 * Names in them are obvious samples. Colours per agent are in cd.css. */
/* A sample beside a block of text (split block, "sample"): the agent large in
 * its colour, one example post card, and the team's faces underneath. */
/* Every face links to its employee's page. */
const PAGE = { flo: 'flo', bella: 'receptionist', iris: 'personal-assistant', poppy: 'marketing', ellie: 'email', skye: 'sales',
  bill: 'accounts', rev: 'revops', paige: 'website', finn: 'search', tally: 'data', lex: 'legal', roberto: 'recruitment' };
const NAME = { flo: 'Flo', bella: 'Bella', iris: 'Iris', poppy: 'Poppy', ellie: 'Ellie', skye: 'Skye', bill: 'Bill', rev: 'Rev',
  paige: 'Paige', finn: 'Finn', tally: 'Tally', lex: 'Lex', roberto: 'Roberto' };
const pageOf = (f) => (PAGE[f] ? '/agents/' + PAGE[f] + '/' : null);

function sample(o, u) {
  const { rich, esc } = u;
  const face = (f) => `<img src="/img/agents/${esc(f)}-s.webp" alt="" width="48" height="48" loading="lazy" decoding="async">`;
  const own = pageOf(o.face);
  return `<div class="sc-try reveal">` +
    (own ? `<a class="sc-try-a" href="${esc(own)}" aria-label="See ${esc(NAME[o.face] || o.face)}">` : '') +
    `<div class="sc-tile sc-${esc(o.face)}" aria-hidden="true">` +
    `<div class="sc-mock"><div class="sc-bar"><b>${rich(o.title)}</b><span>Sample</span></div>` +
    `<div class="sc-photo"><span>${rich(o.photo)}</span></div><p class="sc-text">${rich(o.text)}</p>` +
    `<div class="sc-btns">${o.buttons.map((b) => `<span>${rich(b)}</span>`).join('')}</div></div>` +
    `<img class="sc-face" src="/img/agents/${esc(o.face)}.webp" alt="" width="380" height="380" loading="lazy" decoding="async"></div>` +
    (own ? '</a>' : '') +
    `<ul class="sc-team" aria-label="${esc(o.teamAlt)}">${o.team.map((f) => `<li>${pageOf(f)
      ? `<a href="${esc(pageOf(f))}" aria-label="${esc(NAME[f] || f)}">${face(f)}</a>` : face(f)}</li>`).join('')}</ul></div>`;
}

module.exports = function showcase(s, SITE, u) {
  const { rich, esc, head2, secCls } = u;

  const bar = (title) => `<div class="sc-bar"><b>${rich(title)}</b><span>Example</span></div>`;
  const rows = (list) => list.map((r) =>
    `<div class="sc-row"><span><b>${rich(r[0])}</b>${r[1] ? `<small>${rich(r[1])}</small>` : ''}</span>${r[2] ? `<em>${rich(r[2])}</em>` : ''}</div>`).join('');
  const foot = (text) => (text ? `<p class="sc-foot">${rich(text)}</p>` : '');
  const btns = (list) => (list ? `<div class="sc-btns">${list.map((b) => `<span>${rich(b)}</span>`).join('')}</div>` : '');

  const MOCKS = {
    /* a few labelled facts, such as a call summary */
    facts: (m) => `<dl class="sc-facts">${m.facts.map((f) => `<div><dt>${rich(f[0])}</dt><dd>${rich(f[1])}</dd></div>`).join('')}</dl>`,
    /* a social post waiting for a yes */
    post: (m) => `<div class="sc-photo"><span>${rich(m.photo)}</span></div><p class="sc-text">${rich(m.text)}</p>`,
    /* an email or newsletter draft */
    draft: (m) => rows(m.rows || []) + `<div class="sc-draft">${m.subject ? `<b>${rich(m.subject)}</b>` : ''}<p>${rich(m.text)}</p></div>`,
    list: (m) => rows(m.rows),
    timeline: (m) => `<ol class="sc-time">${m.steps.map((t) => `<li class="${t[2] ? 'done' : ''}"><b>${rich(t[0])}</b><small>${rich(t[1])}</small></li>`).join('')}</ol>`,
    checks: (m) => `<ul class="sc-checks">${m.checks.map((c) => `<li class="${c[1] ? 'fix' : ''}"><i></i><span>${rich(c[0])}</span>${c[1] ? `<em>${rich(c[1])}</em>` : ''}</li>`).join('')}</ul>`,
    site: (m) => `<div class="sc-address">${rich(m.address)}</div><div class="sc-pages">${m.pages.map((p) => `<span>${rich(p)}</span>`).join('')}</div>` +
      `<div class="sc-web${m.form ? '' : ' sc-web-one'}"><div class="sc-lines"><i></i><i></i><i></i></div>${m.form ? `<div class="sc-form">${m.form.map((f) => `<span>${rich(f)}</span>`).join('')}</div>` : ''}</div>`,
  };

  /* A phone showing the customer app. Its colours follow the app (my.css), which
   * is light in both site themes. */
  const card = (c) => `<div class="ph-card">${c.top ? `<div class="ph-top">${rich(c.top)}</div>` : ''}` +
    (c.facts ? `<dl class="ph-facts">${c.facts.map((f) => `<div><dt>${rich(f[0])}</dt><dd>${rich(f[1])}</dd></div>`).join('')}</dl>` : '') +
    (c.photo ? `<div class="ph-photo">${rich(c.photo)}</div>` : '') +
    (c.text ? `<p>${rich(c.text)}</p>` : '') +
    (c.rows ? c.rows.map((r) => `<div class="ph-row"><b>${rich(r[0])}</b><small>${rich(r[1])}</small></div>`).join('') : '') +
    (c.buttons ? `<div class="ph-btns">${c.buttons.map((b) => `<span>${rich(b)}</span>`).join('')}</div>` : '') + '</div>';

  const phone = (a) => `<div class="ph"><div class="ph-screen">` +
    '<div class="ph-status"><b>9:41</b><i class="ph-island"></i><span><i class="ph-signal"></i><i class="ph-battery"></i></span></div>' +
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="0 0 980 291"><path fill="currentColor" fill-rule="evenodd" d="M64.7 210.9Q80.4 210.9 93.2 205.7Q106.1 200.4 115.6 190.8Q125 181.1 130.1 167.4Q135.3 153.8 135.3 137.2Q135.3 119.2 127.5 106.5Q119.8 93.5 105.8 86.7Q91.7 79.7 72.8 79.7Q57.3 79.7 44.4 85Q31.4 90.2 22.1 99.8Q12.7 109.5 7.6 123.2Q2.4 136.8 2.4 153.3Q2.4 171.3 10.2 184.2Q17.9 197.1 32 203.9Q46 210.9 64.7 210.9ZM65.3 178.7Q54.8 178.7 48.7 172.2Q42.6 165.8 42.6 152.6Q42.6 140.3 46.2 131.2Q49.8 122 56.4 117Q63.1 112 72.3 112Q82.9 112 89 118.2Q95.1 124.7 95.1 138.1Q95.1 150.2 91.5 159.4Q87.9 168.7 81.3 173.7Q74.6 178.7 65.3 178.7ZM183.7 210.6Q189.5 210.6 194.5 207.4Q199.5 204.4 203.5 197.8L238.8 139.7Q242.2 133.8 241.8 129.1Q241.5 124.2 237.6 121Q233.7 118 226.7 118Q219.5 118 214.9 121Q210.3 124 206.4 131.2L188.3 163.7L181.9 134.6Q179.9 125.2 176 121.7Q172 118 164.4 118Q157.8 118 153.4 121.2Q149 124.3 147.4 129.8Q145.9 135.3 147.9 142.7L162.5 194.6Q164.8 202.7 169.8 206.6Q174.9 210.6 183.7 210.6ZM289.4 210.9Q295.8 210.9 302.1 210.1Q308.3 209.2 314.6 206.9Q319.8 205.3 322.6 201.6Q325.4 197.8 325.9 193.4Q326.4 189.2 324.8 185.6Q323.2 181.9 319.4 180.4Q315.6 178.8 310.1 180.8Q306.6 182.2 301.9 182.8Q297.1 183.6 293.9 183.6Q283.4 183.6 278.4 179.1Q275.3 176.2 274.6 171.7H324.5Q327.9 171.7 330.1 170.2Q332.4 168.7 333.1 163.8Q334.2 154.9 332.4 146.7Q330.6 138.3 325.6 131.8Q320.7 125.5 312.3 121.5Q303.9 117.7 292.1 117.7Q277.8 117.7 266 123.8Q254.1 130.1 247 141.6Q239.9 152.9 239.9 168.7Q239.9 181.2 246.1 190.8Q252.3 200.2 263.4 205.6Q274.6 210.9 289.4 210.9ZM276.5 155.2Q277.2 151.9 278.7 149.2Q280.7 145.8 284 143.8Q287.2 141.8 291.7 141.8Q296.6 141.8 299.5 143.7Q302.5 145.6 303.7 149.1Q304.6 151.8 304.5 155.2H276.5ZM356.7 210.6Q366.4 210.6 371.8 206.2Q377.2 201.8 378.6 192.8L382.6 167.8Q384 159.1 387.5 155.3Q390.9 151.7 398.6 150.9L406.2 150.2Q415.4 149.3 419.9 144.7Q424.4 139.9 424.4 129.9Q424.4 123.5 421.3 120.7Q418.2 117.8 412.3 117.8Q402.2 117.8 394.4 124.7Q389 129.2 385.9 135.7Q386.6 128 383.2 123.5Q379.2 118 370.4 118Q361.5 118 356.2 122.5Q350.9 127 349.5 135.8L341 189.7Q339.4 199.6 343.5 205.1Q347.7 210.6 356.7 210.6ZM511.6 210.9Q514.1 210.9 516.8 210.7Q519.5 210.3 522.2 209.8Q527.6 208.9 531.2 204.8Q534.8 200.8 534.8 190.3Q534.8 184.4 533.1 182.3Q531.4 180.3 527.5 180.3Q525.1 180.3 523.4 180.7Q521.7 181.1 519.4 181.1Q514.7 181.1 512.2 178.4Q509.6 175.8 510.7 169.6L514.3 147.2H527.1Q534.8 147.2 539.3 142.6Q543.7 138.1 543.7 131.3Q543.7 125.5 539.7 122.8Q535.7 119.8 528.9 119.8H518.6L519.7 113Q521.2 103.2 516.8 98Q512.5 92.7 503 92.7Q494.3 92.7 489.3 97Q484.3 101.2 482.8 110L481.2 119.8H478.9Q470.4 119.8 465.5 123.8Q460.7 128 460.7 135.4Q460.7 141.2 464.5 144.2Q468.2 147.2 475.1 147.2H476.9L473.1 170.8Q471.3 182.2 474.9 191.3Q478.5 200.4 487.7 205.7Q496.9 210.9 511.6 210.9ZM590.6 210.9Q600.4 210.9 610 207.9Q619.6 204.9 627.5 198.8Q635.5 192.6 640.2 182.9Q645 173.2 645 159.9Q645 147.3 639.4 137.8Q633.8 128.2 623.1 123Q612.4 117.7 597.1 117.7Q587.4 117.7 577.8 120.7Q568.1 123.7 560.2 129.8Q552.3 136.1 547.5 145.7Q542.8 155.2 542.8 168.7Q542.8 181.2 548.3 190.8Q553.9 200.2 564.6 205.6Q575.3 210.9 590.6 210.9ZM591.4 183.6Q586.3 183.6 583.4 179.9Q580.4 176.3 580.4 169.8Q580.4 162.3 582.4 156.8Q584.3 151.2 587.9 148.1Q591.5 145.1 596.4 145.1Q601.6 145.1 604.5 148.7Q607.4 152.2 607.4 158.8Q607.4 166.1 605.4 171.8Q603.4 177.4 599.8 180.4Q596.2 183.6 591.4 183.6ZM796.7 230C796.6 253.5 814.6 264.2 833.5 248.4C845.8 238.2 855.6 224.2 865 211.3C869.5 205.1 869.7 211.9 870.7 215.5C877.5 240 897.5 251.5 920.7 238.5C956.3 218.5 997.9 147.9 965.2 111.1C945.1 88.5 922.2 107.1 904.8 121.9C893.3 131.8 887 142.8 878.4 154.8C873 162.4 831 227.7 833.8 209C834.9 201.6 839.6 190.5 842.2 183.2C860.5 133.1 891.7 91.4 921.8 48.1C939 23.7 905.6 0.5 888.6 24.3C858.7 66.3 831.4 108.4 814.4 157.4C807 178.7 796.9 207.5 796.7 230ZM903.8 203.6C903.3 181.2 922.3 154.7 934.2 136.7C937 132.4 935.8 129.1 941.5 127.5C945.3 126.3 947.1 128.7 949 131.7C962.4 153.3 929.1 194 912.9 206.6C906.8 211.4 904.1 213.2 903.8 203.6ZM669.3 271C668.8 289.9 694.6 295.2 702 276.9C718 237.4 732.1 196.9 748 157.3C749.8 153 750.3 152.4 754.7 150.9C772.4 144.5 790.6 139.6 808.8 134.5C826.9 129.5 822.9 107.2 805.7 108.1C796.4 108.6 786.8 109.8 777.6 111C764.5 112.7 772 100.1 774.6 94.3C781.4 79.6 788.3 64.9 795.1 50.3C797.2 46 797.4 45.4 802 44.2C821.3 39.5 840.8 36.4 860.2 32.6C880.5 28.7 876.6 1.3 856.1 3.1C831.7 5.2 806.7 8.2 782.7 13.5C754.7 19.7 728.6 31.3 702.9 43.8C681.3 54.3 694.8 82.9 715.3 74.9C722.9 72 752.1 54.7 742.1 76.9C734.8 92.8 727.9 109 720.6 124.8C717 132.1 698.8 134.3 692.3 141.2C686.7 147.2 686.4 156.7 691.9 162.9C696.7 168.6 703.1 166.8 699.7 176.5C689.4 205.8 679.6 235.3 670.5 265.2C669.9 267.1 669.4 268.9 669.3 271Z"/></svg></span><span class="ph-menu">Menu</span></div>' +
    `<div class="ph-who"><img src="/img/agents/${esc(a.face)}-s.webp" alt="" width="38" height="38" loading="lazy" decoding="async">` +
    `<span><b>${rich(a.name)} (${rich(a.phone.role)})</b><small${a.soon ? ' class="off"' : ''}>${a.soon ? 'Coming soon' : 'Working'}</small></span></div>` +
    `<div class="ph-page"><div class="ph-head"><b>${rich(a.phone.title)}</b><span>Example</span></div>${a.phone.cards.map(card).join('')}</div>` +
    '</div></div>';

  const img = (a, cls, size) => `<img class="${cls}" src="/img/agents/${esc(a.face)}.webp" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">`;
  const state = (a) => (a.soon ? '<p class="sc-state">Coming soon</p>' : '');
  const link = (a) => `<a class="sc-link" href="${esc(a.href)}">${rich(a.say)}</a>`;

  let wide = 0;
  const tile = (a) => {
    const m = a.mock;
    const flip = a.size === 'wide' && wide++ % 2 === 1;
    return `<article class="sc-tile sc-${a.size === 'wide' ? 'wide' : 'half'}${flip ? ' sc-flip' : ''}${a.phone ? ' sc-has-ph' : ''} sc-${esc(a.face)} reveal">` +
      `<div class="sc-copy">${state(a)}<h3>${link(a)}</h3><p>${rich(a.line)}</p><span class="sc-more" aria-hidden="true">${a.soon ? 'See the plan for' : 'See'} ${rich(a.name)}</span></div>` +
      `<div class="sc-stage" aria-hidden="true">${a.phone ? phone(a) : `<div class="sc-mock">${bar(m.title)}${MOCKS[m.kind](m)}${btns(m.buttons)}${foot(m.foot)}</div>`}` +
      img(a, 'sc-face', 320) + '</div></article>';
  };

  const small = (a) => `<article class="sc-mini sc-${esc(a.face)} reveal">` +
    `<div class="sc-copy">${state(a)}<h3>${link(a)}</h3><p>${rich(a.line)}</p></div>${img(a, 'sc-face', 180)}</article>`;

  return `<section class="${secCls(s)} sc-sec"${s.id ? ` id="${s.id}"` : ''}><div class="wrap">` + head2(s) +
    `<div class="sc-grid mt-lg">${(s.items || []).map(tile).join('')}</div>` +
    (s.row ? `<div class="sc-minis">${s.row.map(small).join('')}</div>` : '') +
    '</div></section>';
};
module.exports.sample = sample;
