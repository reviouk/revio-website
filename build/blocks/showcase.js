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
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="0 0 963 291"><path fill="currentColor" fill-rule="evenodd" d="M62.7 211Q78.3 211 91 205.7Q103.6 200.3 112.8 190.5Q121.9 180.6 126.9 167Q131.8 153.4 131.8 136.9Q131.8 119 124.3 106.3Q116.9 93.6 103.4 86.8Q89.9 80.1 71.7 80.1Q56.2 80.1 43.5 85.4Q30.8 90.8 21.7 100.6Q12.6 110.5 7.7 124.1Q2.7 137.7 2.7 154.1Q2.7 172 10.2 184.8Q17.6 197.5 31.1 204.3Q44.7 211 62.7 211ZM63.2 183.3Q51.1 183.3 44.1 175.9Q37.1 168.6 37.1 153.6Q37.1 139.9 41.1 129.6Q45.2 119.3 52.8 113.6Q60.5 107.8 71.1 107.8Q83.4 107.8 90.4 115.1Q97.4 122.4 97.4 137.5Q97.4 151 93.4 161.4Q89.3 171.7 81.7 177.5Q74.1 183.3 63.2 183.3ZM179.8 210.7Q185 210.7 189.4 208Q193.7 205.3 197.2 199.5L234.5 137.5Q237.5 132.5 237.2 128.3Q236.9 124 233.5 121.4Q230.2 118.7 224.1 118.7Q218 118.7 214.1 121.2Q210.2 123.8 206.7 129.9L183.8 170.7L175.2 133Q173.4 125 170 121.8Q166.5 118.7 160 118.7Q154.2 118.7 150.4 121.5Q146.6 124.2 145.3 129Q144 133.7 145.8 140.1L161.5 196.6Q163.5 203.7 167.9 207.2Q172.2 210.7 179.8 210.7ZM284.2 211Q291 211 298.1 209.7Q305.2 208.4 311.5 205.6Q315.8 203.8 318 200.5Q320.2 197.1 320.4 193.5Q320.7 189.8 319.1 186.9Q317.5 184 314.1 182.9Q310.8 181.9 306 183.8Q302.1 185.6 297 186.5Q291.8 187.4 287.8 187.4Q276.3 187.4 270.8 181.7Q266.9 177.7 266.6 171.3H319.2Q322.4 171.3 324.5 169.9Q326.5 168.5 327.1 164.1Q328.1 155.4 326.4 147.2Q324.7 138.9 320 132.5Q315.3 126.1 307.3 122.2Q299.3 118.4 287.7 118.4Q273.5 118.4 261.9 124.8Q250.4 131.3 243.6 142.7Q236.8 154.2 236.8 169.6Q236.8 182 242.7 191.3Q248.7 200.7 259.3 205.8Q270 211 284.2 211ZM268.5 156.1Q269.4 152.1 271.3 148.7Q273.6 144.4 277.7 141.9Q281.7 139.3 287.4 139.3Q293.3 139.3 296.8 141.8Q300.3 144.2 301.6 148.5Q302.7 151.9 302.4 156.1H268.5ZM349.9 210.7Q358.2 210.7 362.9 206.9Q367.5 203.1 368.7 195.4L373.3 166.3Q374.9 156.8 378.9 152.3Q383 147.8 392.3 146.9L399 146.2Q407 145.4 410.8 141.4Q414.7 137.4 414.7 128.9Q414.7 123.2 412.1 120.8Q409.5 118.4 403.9 118.5Q393.4 118.8 385.4 125.2Q380 129.5 376.8 135.7Q377.9 127.7 374.6 123.4Q371.2 118.7 363.7 118.7Q356.1 118.7 351.6 122.6Q347 126.4 345.8 134L336.5 192.7Q335.2 201.3 338.7 206Q342.2 210.7 349.9 210.7ZM499.7 211Q502.2 211 505 210.7Q507.9 210.4 510.4 209.8Q515 208.9 518.1 205.4Q521.1 202 521.1 193.1Q521.1 188 519.6 186.2Q518 184.4 514.6 184.4Q512.5 184.4 510.7 184.8Q508.9 185.2 506.2 185.2Q500.8 185.2 497.8 182.1Q494.8 179 496 171.6L500.5 144H515.6Q522.3 144 526.1 140.1Q530 136.1 530 130.3Q530 125.3 526.6 122.9Q523.1 120.4 517.2 120.4H504.2L505.8 110.5Q507 102.2 503.3 97.6Q499.7 93 491.5 93Q484.1 93 479.8 96.7Q475.4 100.4 474.2 107.8L472.2 120.4H467.6Q460.3 120.4 456.1 123.9Q451.9 127.4 451.9 133.9Q451.9 138.8 455.2 141.4Q458.5 144 464.4 144H468.5L463.8 172.9Q462.1 184 465.5 192.6Q468.8 201.2 477.4 206.1Q486 211 499.7 211ZM575.5 211Q585.4 211 594.7 207.8Q604.1 204.6 611.6 198.2Q619.1 191.8 623.5 182.2Q627.9 172.6 627.9 159.8Q627.9 147.3 622.5 138Q617.2 128.7 607 123.5Q596.8 118.4 582.3 118.4Q572.4 118.4 563.1 121.6Q553.8 124.8 546.3 131.2Q538.8 137.6 534.3 147.2Q529.9 156.8 529.9 169.6Q529.9 182 535.3 191.4Q540.6 200.7 550.8 205.9Q561 211 575.5 211ZM576.1 187.4Q569.7 187.4 565.9 183Q562.2 178.7 562.2 170.7Q562.2 162.2 564.5 155.8Q566.9 149.3 571.3 145.7Q575.7 142 581.7 142Q588.3 142 592 146.4Q595.7 150.7 595.7 158.7Q595.7 167 593.3 173.5Q590.9 180.1 586.6 183.7Q582.2 187.4 576.1 187.4ZM779.2 230C779.1 253.5 797.1 264.2 816 248.4C828.3 238.2 838.1 224.2 847.5 211.3C852 205.1 852.2 211.9 853.2 215.5C860 240 880 251.5 903.2 238.5C938.8 218.5 980.4 147.9 947.7 111.1C927.6 88.5 904.7 107.1 887.3 121.9C875.8 131.8 869.5 142.8 860.9 154.8C855.5 162.4 813.5 227.7 816.3 209C817.4 201.6 822.1 190.5 824.7 183.2C843 133.1 874.2 91.4 904.3 48.1C921.5 23.7 888.1 0.5 871.1 24.3C841.2 66.3 813.9 108.4 796.9 157.4C789.5 178.7 779.4 207.5 779.2 230ZM886.3 203.6C885.8 181.2 904.8 154.7 916.7 136.7C919.5 132.4 918.3 129.1 924 127.5C927.8 126.3 929.6 128.7 931.5 131.7C944.9 153.3 911.6 194 895.4 206.6C889.3 211.4 886.6 213.2 886.3 203.6ZM651.8 271C651.3 289.9 677.1 295.2 684.5 276.9C700.5 237.4 714.6 196.9 730.5 157.3C732.3 153 732.8 152.4 737.2 150.9C754.9 144.5 773.1 139.6 791.3 134.5C809.4 129.5 805.4 107.2 788.2 108.1C778.9 108.6 769.3 109.8 760.1 111C747 112.7 754.5 100.1 757.1 94.3C763.9 79.6 770.8 64.9 777.6 50.3C779.7 46 779.9 45.4 784.5 44.2C803.8 39.5 823.3 36.4 842.7 32.6C863 28.7 859.1 1.3 838.6 3.1C814.2 5.2 789.2 8.2 765.2 13.5C737.2 19.7 711.1 31.3 685.4 43.8C663.8 54.3 677.3 82.9 697.8 74.9C705.4 72 734.6 54.7 724.6 76.9C717.3 92.8 710.4 109 703.1 124.8C699.5 132.1 681.3 134.3 674.8 141.2C669.2 147.2 668.9 156.7 674.4 162.9C679.2 168.6 685.6 166.8 682.2 176.5C671.9 205.8 662.1 235.3 653 265.2C652.4 267.1 651.9 268.9 651.8 271Z"/></svg></span><span class="ph-menu">Menu</span></div>' +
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
