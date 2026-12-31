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
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="0 0 1138 291"><path fill="currentColor" fill-rule="evenodd" d="M78.8 230.7Q99.1 230.7 115.4 223.6Q131.6 216.6 143.3 203.7Q155 190.8 161.2 173Q167.6 155.3 167.6 133.9Q167.6 110.7 158.1 94.4Q148.6 78 131.5 69.3Q114.3 60.6 91 60.6Q70.9 60.6 54.6 67.7Q38.3 74.7 26.7 87.6Q15 100.5 8.8 118.3Q2.4 136 2.4 157.3Q2.4 180.4 11.9 196.8Q21.4 213.3 38.6 222Q55.8 230.7 78.8 230.7ZM79.5 197.8Q62.6 197.8 52.8 187.6Q43.1 177.4 43.1 156.5Q43.1 137.9 48.7 123.7Q54.2 109.4 64.8 101.5Q75.4 93.4 90.4 93.4Q107.4 93.4 117.2 103.6Q126.9 113.7 126.9 134.7Q126.9 153.1 121.3 167.4Q115.7 181.7 105.2 189.8Q94.5 197.8 79.5 197.8ZM230 230.2Q236.2 230.2 241.5 227Q246.7 223.8 250.9 216.7L300.9 133.6Q304.4 127.5 304 122.4Q303.7 117.4 299.7 114.2Q295.7 111.1 288.5 111.1Q281.2 111.1 276.7 114Q272 117 268 124.3L234.7 183L222 128Q219.9 118.5 215.7 114.8Q211.6 111.1 203.8 111.1Q197 111.1 192.4 114.4Q187.9 117.6 186.5 123.3Q184.9 129.1 187 136.5L208.2 213.3Q210.6 221.8 215.8 225.9Q221 230.2 230 230.2ZM364.9 230.7Q373.9 230.7 383.7 228.8Q393.6 226.8 401.7 222.5Q406.8 220.2 409.3 216Q411.8 212 411.8 207.7Q411.9 203.6 409.8 200.2Q407.7 196.9 403.7 195.9Q399.7 194.7 393.9 197.3Q388.6 200 381.6 201.2Q374.7 202.5 369 202.5Q353.2 202.5 345.7 194.3Q340.1 188.2 340 178.6H410.3Q414.4 178.6 416.8 176.9Q419.3 175.3 419.9 169.8Q421.2 158.6 419.2 147.9Q417.1 137.3 411.1 128.9Q405.1 120.6 395 115.5Q384.8 110.6 370 110.6Q351.6 110.6 336.7 119.2Q321.9 127.6 313.3 142.7Q304.8 157.7 304.8 177.4Q304.8 193.4 312.2 205.4Q319.7 217.3 333.2 224.1Q346.8 230.7 364.9 230.7ZM342.5 159.7Q343.8 154.2 346.5 149.2Q349.7 143.1 355.6 139.3Q361.3 135.6 369.6 135.6Q378.1 135.6 383 139.2Q387.8 142.7 389.7 148.8Q391.2 153.8 390.8 159.7H342.5ZM449.2 230.2Q459.1 230.2 464.5 225.7Q470 221.2 471.4 212.1L477.8 171.4Q480 158.6 485.7 152.1Q491.4 145.6 504.7 144.3L512.8 143.5Q522.2 142.6 526.8 137.9Q531.4 133.1 531.4 123.1Q531.4 116.3 528.4 113.3Q525.4 110.5 518.4 110.7Q504.3 111.3 493.8 119.4Q486.8 124.9 482.3 132.8L482.5 132.3Q484.2 122 480.1 116.6Q476 111.1 467.1 111.1Q458.3 111.1 452.8 115.7Q447.5 120.2 445.9 129.2L433.5 208.9Q431.9 219 436.1 224.6Q440.1 230.2 449.2 230.2ZM640.2 230.7Q643.4 230.7 647.2 230.2Q651 229.8 654.1 229Q659.7 227.7 663.2 223.7Q666.7 219.7 666.7 209.1Q666.7 203.2 664.9 201Q663 198.9 658.9 198.9Q656.3 198.9 653.9 199.4Q651.6 200 647.8 200Q640.2 200 636 195.6Q631.8 191.2 633.5 180.8L639.9 141.2H661.2Q669.1 141.2 673.7 136.5Q678.2 131.9 678.2 124.9Q678.2 118.9 674.2 116.1Q670.2 113.2 663 113.2H644.3L646.7 98.1Q648.1 88.2 643.8 82.9Q639.5 77.5 629.9 77.5Q621.1 77.5 616 81.9Q610.8 86.2 609.4 95L606.5 113.2H599Q590.4 113.2 585.3 117.4Q580.4 121.5 580.4 129.2Q580.4 135 584.3 138.2Q588.2 141.2 595.3 141.2H602.1L595.4 182.5Q593.2 196.5 597.4 207.5Q601.7 218.2 612.5 224.5Q623.1 230.7 640.2 230.7ZM736.2 230.7Q749.4 230.7 761.2 226.3Q773.1 222 782.6 213.6Q792.1 205 797.6 192.5Q803.1 180 803.1 163.8Q803.1 147.7 796.3 135.7Q789.4 123.7 776.5 117.2Q763.7 110.6 745.5 110.6Q732.5 110.6 720.5 114.9Q708.5 119.3 699.2 127.8Q689.7 136.3 684.2 148.8Q678.8 161.2 678.8 177.6Q678.8 193.5 685.5 205.5Q692.3 217.5 705.2 224.1Q718 230.7 736.2 230.7ZM737.1 202.5Q727.6 202.5 722.2 196.4Q716.9 190.2 716.9 178.7Q716.9 167.2 720.2 158.1Q723.5 149.1 729.7 143.9Q736 138.8 744.7 138.8Q754.2 138.8 759.6 144.9Q765 151.2 765 162.6Q765 173.9 761.6 183.1Q758.2 192.2 752.1 197.3Q745.9 202.5 737.1 202.5ZM954.2 230C954.1 253.5 972.1 264.2 991 248.4C1003.3 238.2 1013.1 224.2 1022.5 211.3C1027 205.1 1027.2 211.9 1028.2 215.5C1035 240 1055 251.5 1078.2 238.5C1113.8 218.5 1155.4 147.9 1122.7 111.1C1102.6 88.5 1079.7 107.1 1062.3 121.9C1050.8 131.8 1044.5 142.8 1035.9 154.8C1030.5 162.4 988.5 227.7 991.3 209C992.4 201.6 997.1 190.5 999.7 183.2C1018 133.1 1049.2 91.4 1079.3 48.1C1096.5 23.7 1063.1 0.5 1046.1 24.3C1016.2 66.3 988.9 108.4 971.9 157.4C964.5 178.7 954.4 207.5 954.2 230ZM1061.3 203.6C1060.8 181.2 1079.8 154.7 1091.7 136.7C1094.5 132.4 1093.3 129.1 1099 127.5C1102.8 126.3 1104.6 128.7 1106.5 131.7C1119.9 153.3 1086.6 194 1070.4 206.6C1064.3 211.4 1061.6 213.2 1061.3 203.6ZM826.8 271C826.3 289.9 852.1 295.2 859.5 276.9C875.5 237.4 889.6 196.9 905.5 157.3C907.3 153 907.8 152.4 912.2 150.9C929.9 144.5 948.1 139.6 966.3 134.5C984.4 129.5 980.4 107.2 963.2 108.1C953.9 108.6 944.3 109.8 935.1 111C922 112.7 929.5 100.1 932.1 94.3C938.9 79.6 945.8 64.9 952.6 50.3C954.7 46 954.9 45.4 959.5 44.2C978.8 39.5 998.3 36.4 1017.7 32.6C1038 28.7 1034.1 1.3 1013.6 3.1C989.2 5.2 964.2 8.2 940.2 13.5C912.2 19.7 886.1 31.3 860.4 43.8C838.8 54.3 852.3 82.9 872.8 74.9C880.4 72 909.6 54.7 899.6 76.9C892.3 92.8 885.4 109 878.1 124.8C874.5 132.1 856.3 134.3 849.8 141.2C844.2 147.2 843.9 156.7 849.4 162.9C854.2 168.6 860.6 166.8 857.2 176.5C846.9 205.8 837.1 235.3 828 265.2C827.4 267.1 826.9 268.9 826.8 271Z"/></svg></span><span class="ph-menu">Menu</span></div>' +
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
