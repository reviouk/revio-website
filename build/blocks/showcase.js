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
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="0 0 1130 291"><path fill="currentColor" fill-rule="evenodd" d="M78 230.6Q98.2 230.6 114.4 223.4Q130.5 216.4 142.1 203.4Q153.7 190.4 159.8 172.7Q166 154.9 166 133.6Q166 110.6 156.7 94.2Q147.3 77.8 130.4 69.3Q113.5 60.7 90.6 60.7Q70.5 60.7 54.2 67.8Q38.1 74.9 26.5 87.9Q15 100.9 8.9 118.5Q2.6 136.3 2.6 157.5Q2.6 180.5 12 196.9Q21.3 213.4 38.2 222Q55.3 230.6 78 230.6ZM78.5 199.8Q61 199.8 50.7 189.3Q40.6 178.6 40.6 156.9Q40.6 137.6 46.3 122.8Q52.1 108.1 63.2 99.8Q74.3 91.5 89.9 91.5Q107.8 91.5 117.9 102Q128.2 112.6 128.2 134.3Q128.2 153.4 122.4 168.2Q116.5 183 105.5 191.5Q94.4 199.8 78.5 199.8ZM228.2 230.2Q234.2 230.2 239.1 227.1Q243.9 224.1 247.9 217.3L298.8 132.4Q302.1 126.7 301.9 121.9Q301.5 117.2 297.7 114.2Q294.1 111.3 287.3 111.3Q280.6 111.3 276.3 114Q272 116.8 268.1 123.6L232.6 186.1L218.8 127.2Q216.9 118.3 212.8 114.8Q208.9 111.3 201.7 111.3Q195.3 111.3 191.1 114.4Q186.8 117.4 185.4 122.8Q184 128.2 185.9 135.2L207.8 214.1Q210 222.1 214.9 226.2Q219.7 230.2 228.2 230.2ZM362.5 230.6Q371.6 230.6 381.8 228.5Q392.1 226.3 400.3 221.8Q405 219.3 407.2 215.5Q409.3 211.6 409.3 207.7Q409.1 203.7 407.1 200.7Q405.1 197.7 401.2 196.9Q397.3 196 392 198.6Q386.4 201.5 379.4 202.9Q372.2 204.2 366.1 204.2Q350 204.2 342.2 195.5Q336.2 188.9 336.2 178.3H407.8Q411.7 178.3 414.2 176.8Q416.5 175.1 417.1 169.8Q418.4 158.7 416.3 148Q414.3 137.4 408.5 129.1Q402.6 120.7 392.6 115.8Q382.6 110.9 367.9 110.9Q349.5 110.9 334.8 119.4Q320.2 128.2 311.8 143.1Q303.3 158.2 303.3 177.7Q303.3 193.5 310.6 205.5Q318 217.5 331.3 224.1Q344.7 230.6 362.5 230.6ZM338.7 160.1Q340.1 154 343 148.8Q346.5 142.3 352.6 138.3Q358.7 134.3 367.7 134.3Q376.5 134.3 381.7 138.2Q386.8 141.9 388.7 148.4Q390.3 153.6 389.8 160.1H338.7ZM446.3 230.2Q455.4 230.2 460.5 225.9Q465.7 221.8 467 213.3L473.7 170.5Q475.8 157.4 481.9 150.5Q488 143.6 502 142.2L509.6 141.4Q518.6 140.6 522.7 136.2Q527 131.8 527 122.4Q527 116.1 524.2 113.3Q521.5 110.6 514.6 110.9Q500.3 111.5 489.7 119.6Q482.6 124.9 478.3 133L478.6 131Q480.1 121.5 476.3 116.5Q472.4 111.3 464.3 111.3Q455.9 111.3 450.9 115.5Q445.8 119.8 444.5 128.2L431.5 210.2Q430.1 219.7 434 224.9Q437.7 230.2 446.3 230.2ZM634.6 230.6Q637.8 230.6 641.7 230.2Q645.5 229.7 648.6 228.9Q653.8 227.6 657 223.8Q660.3 220.1 660.3 210.3Q660.3 204.7 658.5 202.6Q656.8 200.7 652.9 200.7Q650.4 200.7 647.9 201.2Q645.6 201.9 641.7 201.9Q633.8 201.9 629.4 197.2Q624.9 192.5 626.6 181.6L633.4 139.6H655.9Q663.3 139.6 667.6 135.2Q671.9 130.9 671.9 124.3Q671.9 118.8 668.1 116.1Q664.3 113.3 657.6 113.3H637.5L640.1 96.8Q641.6 87.6 637.5 82.5Q633.5 77.5 624.5 77.5Q616.4 77.5 611.5 81.6Q606.7 85.6 605.3 93.8L602.3 113.3H593.7Q585.7 113.3 581 117.2Q576.2 121.1 576.2 128.4Q576.2 133.7 580 136.7Q583.6 139.6 590.4 139.6H598.1L591.1 183.4Q588.9 197.3 593.1 207.8Q597.1 218.5 607.6 224.5Q618.2 230.6 634.6 230.6ZM729.1 230.6Q742.2 230.6 753.9 226.2Q765.7 221.8 775 213.2Q784.2 204.5 789.5 192.1Q794.8 179.6 794.8 163.6Q794.8 147.5 788.2 135.7Q781.5 123.9 768.8 117.4Q756.2 110.9 738.4 110.9Q725.3 110.9 713.5 115.3Q701.8 119.7 692.4 128.3Q683.2 137 677.8 149.3Q672.5 161.8 672.5 177.8Q672.5 193.8 679.3 205.6Q685.9 217.6 698.6 224.1Q711.3 230.6 729.1 230.6ZM729.8 204.2Q719.7 204.2 714 197.7Q708.1 191.2 708.1 179Q708.1 166.9 711.6 157.5Q715.3 148 721.8 142.7Q728.4 137.3 737.6 137.3Q747.8 137.3 753.5 143.8Q759.4 150.3 759.4 162.5Q759.4 174.3 755.7 183.8Q752.2 193.4 745.7 198.7Q739.2 204.2 729.8 204.2ZM946.2 230C946.1 253.5 964.1 264.2 983 248.4C995.3 238.2 1005.1 224.2 1014.5 211.3C1019 205.1 1019.2 211.9 1020.2 215.5C1027 240 1047 251.5 1070.2 238.5C1105.8 218.5 1147.4 147.9 1114.7 111.1C1094.6 88.5 1071.7 107.1 1054.3 121.9C1042.8 131.8 1036.5 142.8 1027.9 154.8C1022.5 162.4 980.5 227.7 983.3 209C984.4 201.6 989.1 190.5 991.7 183.2C1010 133.1 1041.2 91.4 1071.3 48.1C1088.5 23.7 1055.1 0.5 1038.1 24.3C1008.2 66.3 980.9 108.4 963.9 157.4C956.5 178.7 946.4 207.5 946.2 230ZM1053.3 203.6C1052.8 181.2 1071.8 154.7 1083.7 136.7C1086.5 132.4 1085.3 129.1 1091 127.5C1094.8 126.3 1096.6 128.7 1098.5 131.7C1111.9 153.3 1078.6 194 1062.4 206.6C1056.3 211.4 1053.6 213.2 1053.3 203.6ZM818.8 271C818.3 289.9 844.1 295.2 851.5 276.9C867.5 237.4 881.6 196.9 897.5 157.3C899.3 153 899.8 152.4 904.2 150.9C921.9 144.5 940.1 139.6 958.3 134.5C976.4 129.5 972.4 107.2 955.2 108.1C945.9 108.6 936.3 109.8 927.1 111C914 112.7 921.5 100.1 924.1 94.3C930.9 79.6 937.8 64.9 944.6 50.3C946.7 46 946.9 45.4 951.5 44.2C970.8 39.5 990.3 36.4 1009.7 32.6C1030 28.7 1026.1 1.3 1005.6 3.1C981.2 5.2 956.2 8.2 932.2 13.5C904.2 19.7 878.1 31.3 852.4 43.8C830.8 54.3 844.3 82.9 864.8 74.9C872.4 72 901.6 54.7 891.6 76.9C884.3 92.8 877.4 109 870.1 124.8C866.5 132.1 848.3 134.3 841.8 141.2C836.2 147.2 835.9 156.7 841.4 162.9C846.2 168.6 852.6 166.8 849.2 176.5C838.9 205.8 829.1 235.3 820 265.2C819.4 267.1 818.9 268.9 818.8 271Z"/></svg></span><span class="ph-menu">Menu</span></div>' +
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
