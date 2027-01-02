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
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="0 0 1051 291"><path fill="currentColor" fill-rule="evenodd" d="M79.4 230.7Q99.7 230.7 115.9 223.7Q132.3 216.7 144 203.8Q155.9 190.9 162.1 173.3Q168.5 155.5 168.5 134.1Q168.5 110.9 159 94.5Q149.4 78 132.1 69.3Q114.9 60.6 91.4 60.6Q71.4 60.6 54.8 67.6Q38.5 74.6 26.8 87.5Q15.1 100.3 8.8 118Q2.4 135.8 2.4 157.1Q2.4 180.3 11.9 196.8Q21.6 213.3 38.8 222Q56.1 230.7 79.4 230.7ZM79.9 196.8Q63.6 196.8 53.9 186.8Q44.4 176.8 44.4 156.4Q44.4 138 49.9 124.1Q55.4 110.2 65.8 102.3Q76.2 94.5 90.7 94.5Q107.4 94.5 117 104.5Q126.5 114.4 126.5 134.8Q126.5 153 121 167Q115.6 181.1 105.2 188.9Q94.7 196.8 79.9 196.8ZM219.8 230.2Q226.3 230.2 231.6 227Q236.9 223.7 241.3 216.4L290.7 134.1Q294.4 127.9 294 122.7Q293.6 117.5 289.6 114.2Q285.4 111 278 111Q270.5 111 265.8 114Q261 117.1 256.8 124.6L224.7 181.5L212.3 128.5Q210.3 118.7 206 114.8Q201.7 111 193.8 111Q186.6 111 182.1 114.4Q177.4 117.6 175.8 123.6Q174.3 129.5 176.3 137.1L197.4 212.9Q199.9 221.5 205.2 225.9Q210.5 230.2 219.8 230.2ZM344.1 230.7Q352.9 230.7 362.5 228.9Q372.1 227 380.3 222.9Q385.7 220.6 388.3 216.4Q390.9 212.3 391 207.8Q391.1 203.4 389 199.9Q387 196.5 382.8 195.2Q378.6 194.1 372.8 196.7Q367.5 199.3 360.7 200.4Q353.8 201.7 348.2 201.7Q332.9 201.7 325.3 193.8Q319.9 188 319.8 178.7H389.4Q393.5 178.7 396.1 177Q398.5 175.3 399.3 169.8Q400.6 158.4 398.4 147.9Q396.3 137.3 390.3 128.8Q384.2 120.5 374.1 115.5Q363.8 110.5 348.9 110.5Q330.4 110.5 315.6 119.1Q300.6 127.5 292.1 142.5Q283.4 157.4 283.4 177.2Q283.4 193.3 290.9 205.2Q298.4 217.3 312.1 224Q325.7 230.7 344.1 230.7ZM322.2 159.6Q323.5 154.2 326.1 149.3Q329.4 143.5 335 139.9Q340.6 136.2 348.6 136.2Q356.7 136.2 361.5 139.7Q366.3 143.1 368.1 149.1Q369.5 153.8 369.1 159.6H322.2ZM416.7 230.2Q426.9 230.2 432.6 225.7Q438.3 221 439.6 211.6L446 171.8Q448 159.2 453.6 152.9Q459.2 146.6 472.1 145.3L480.4 144.5Q490.2 143.5 494.9 138.7Q499.5 133.7 499.5 123.3Q499.5 116.5 496.4 113.5Q493.3 110.5 486.1 110.6Q472.2 111.1 461.8 119.3Q454.8 124.8 450.5 132.8Q452.3 122.3 448 116.6Q443.8 111 434.7 111Q425.4 111 419.8 115.7Q414.4 120.4 412.8 129.7L400.5 208.2Q398.8 218.8 403.1 224.5Q407.4 230.2 416.7 230.2ZM578.8 230.7Q582 230.7 585.8 230.3Q589.6 229.9 592.7 229Q598.4 227.7 602 223.6Q605.7 219.4 605.7 208.6Q605.7 202.4 603.9 200.2Q601.9 198 597.7 198Q595 198 592.7 198.5Q590.3 199.1 586.7 199.1Q579.3 199.1 575.2 194.8Q571.1 190.4 572.8 180.3L578.9 142.1H599.7Q607.9 142.1 612.6 137.1Q617.2 132.3 617.2 125.2Q617.2 119.1 613.1 116.1Q608.9 113.1 601.5 113.1H583.4L585.6 98.8Q587.2 88.6 582.8 83Q578.4 77.5 568.4 77.5Q559.3 77.5 553.9 82Q548.7 86.4 547.2 95.5L544.4 113.1H537.4Q528.5 113.1 523.4 117.4Q518.2 121.7 518.2 129.7Q518.2 135.7 522.2 138.8Q526.2 142.1 533.5 142.1H539.8L533.4 182.1Q531.2 196.3 535.5 207.2Q539.8 218.1 550.7 224.5Q561.5 230.7 578.8 230.7ZM665.4 230.7Q678.4 230.7 690.4 226.4Q702.3 222.1 711.9 213.7Q721.4 205.2 727 192.8Q732.6 180.3 732.6 163.9Q732.6 147.8 725.7 135.7Q719 123.7 706 117.1Q692.8 110.5 674.5 110.5Q661.5 110.5 649.6 114.8Q637.6 119.1 628 127.5Q618.5 136 612.9 148.4Q607.3 160.9 607.3 177.3Q607.3 193.4 614.2 205.4Q620.9 217.5 633.9 224.1Q646.9 230.7 665.4 230.7ZM666.2 201.7Q657.1 201.7 651.9 195.6Q646.7 189.6 646.7 178.6Q646.7 167.2 649.9 158.3Q653.2 149.6 659.3 144.5Q665.3 139.6 673.7 139.6Q682.8 139.6 688 145.6Q693.2 151.6 693.2 162.6Q693.2 173.8 690 182.8Q686.7 191.7 680.8 196.7Q674.8 201.7 666.2 201.7ZM867.7 230C867.6 253.5 885.6 264.2 904.5 248.4C916.8 238.2 926.6 224.2 936 211.3C940.5 205.1 940.7 211.9 941.7 215.5C948.5 240 968.5 251.5 991.7 238.5C1027.3 218.5 1068.9 147.9 1036.2 111.1C1016.1 88.5 993.2 107.1 975.8 121.9C964.3 131.8 958 142.8 949.4 154.8C944 162.4 902 227.7 904.8 209C905.9 201.6 910.6 190.5 913.2 183.2C931.5 133.1 962.7 91.4 992.8 48.1C1010 23.7 976.6 0.5 959.6 24.3C929.7 66.3 902.4 108.4 885.4 157.4C878 178.7 867.9 207.5 867.7 230ZM974.8 203.6C974.3 181.2 993.3 154.7 1005.2 136.7C1008 132.4 1006.8 129.1 1012.5 127.5C1016.3 126.3 1018.1 128.7 1020 131.7C1033.4 153.3 1000.1 194 983.9 206.6C977.8 211.4 975.1 213.2 974.8 203.6ZM740.3 271C739.8 289.9 765.6 295.2 773 276.9C789 237.4 803.1 196.9 819 157.3C820.8 153 821.3 152.4 825.7 150.9C843.4 144.5 861.6 139.6 879.8 134.5C897.9 129.5 893.9 107.2 876.7 108.1C867.4 108.6 857.8 109.8 848.6 111C835.5 112.7 843 100.1 845.6 94.3C852.4 79.6 859.3 64.9 866.1 50.3C868.2 46 868.4 45.4 873 44.2C892.3 39.5 911.8 36.4 931.2 32.6C951.5 28.7 947.6 1.3 927.1 3.1C902.7 5.2 877.7 8.2 853.7 13.5C825.7 19.7 799.6 31.3 773.9 43.8C752.3 54.3 765.8 82.9 786.3 74.9C793.9 72 823.1 54.7 813.1 76.9C805.8 92.8 798.9 109 791.6 124.8C788 132.1 769.8 134.3 763.3 141.2C757.7 147.2 757.4 156.7 762.9 162.9C767.7 168.6 774.1 166.8 770.7 176.5C760.4 205.8 750.6 235.3 741.5 265.2C740.9 267.1 740.4 268.9 740.3 271Z"/></svg></span><span class="ph-menu">Menu</span></div>' +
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
