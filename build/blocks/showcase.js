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
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="0 0 802 291"><path fill="currentColor" fill-rule="evenodd" d="M209.7 163.2C210.1 183.1 222 198.9 243.4 191.7C254.7 187.8 264.4 179.9 273.3 172.2C281.4 165.2 277.1 176.7 277.2 179.9C277.5 187.4 285.6 192.2 292.3 188.6C301.1 183.8 301.3 157.7 306.8 148.9C315.9 134.3 326.1 124.1 340.4 114.6C356.1 104.1 342.9 87.1 330 95.7C327.9 97.1 319.5 104.4 317.6 104.5C314 104.7 315.2 90.7 303.4 93.2C291.3 95.9 292.6 129.3 285.1 138.5C273.9 152.1 257.8 168.6 240 172.6C230.2 174.8 227.1 162.4 235.2 159.5C253.6 152.9 267.4 143.1 275.9 125C287.8 99.7 264.7 83.1 243.1 99.5C226.1 112.4 209.3 141.5 209.7 163.2ZM236.8 139.2C235 134.6 261.7 102.3 263.1 113.5C264.1 121.7 239.5 146.1 236.8 139.2ZM147 170.5C147 180.3 148.2 198.1 162.6 195.9C174.4 194.1 187.8 166.5 193.4 156.4C203 138.8 213 121.9 223.7 104.9C232.9 90.2 215.9 80.2 207.3 93.7C197.6 109 188.6 124.6 180 140.4C177.3 145.4 166.8 167.7 168.9 147C170.1 135.3 171.8 123.8 173.1 112.2C174.9 96.9 155.8 94.3 153.1 109C149.5 128.4 146.9 150.8 147 170.5ZM377.7 96.3C377.4 108.4 391.6 102.3 389 112.5C385.2 128 366 180.1 391.2 185.3C402.2 187.6 411.6 176.9 418.2 169.5C421.2 166.3 422.1 164.7 424.7 169.4C452.4 219.9 516.8 129.9 474.1 99.6C461.6 90.8 452.2 98.3 442.1 106.3C430.2 115.7 426.7 125.9 422.5 139.9C420.9 145.1 409.7 158.1 404.5 159.9C394.4 163.3 410.9 112.8 413 106C416.4 95.4 429.1 103.2 434.6 94.6C438.8 88.1 434.3 81.9 427.5 80.7C415.3 78.6 432 65 418 58.4C403.4 51.5 401 72.6 398.1 81.3C395 90.9 378 82.3 377.7 96.3ZM441.9 153.1C442.3 140.9 449.4 127.8 457.3 118.9C460.9 114.8 462.6 110.7 467 117C476.5 130.6 462.9 153.9 450.8 161.6C443.3 166.3 441.7 159.1 441.9 153.1ZM3 156C2.8 187.9 29.9 213.3 62 208.5C116.7 200.3 165.8 125.3 136.3 74C113 33.4 71.7 54.5 44.5 77.5C22.8 95.8 3.2 126.8 3 156ZM37.4 160.5C37.8 132.7 70.8 95.2 94.3 82.7C102 78.7 106.8 77.8 112.3 85.6C133.7 116.1 87.1 173 57.1 180C44.8 182.9 37.3 171.7 37.4 160.5ZM618.2 230C618.1 253.5 636.1 264.2 655 248.4C667.3 238.2 677.1 224.2 686.5 211.3C691 205.1 691.2 211.9 692.2 215.5C699 240 719 251.5 742.2 238.5C777.8 218.5 819.4 147.9 786.7 111.1C766.6 88.5 743.7 107.1 726.3 121.9C714.8 131.8 708.5 142.8 699.9 154.8C694.5 162.4 652.5 227.7 655.3 209C656.4 201.6 661.1 190.5 663.7 183.2C682 133.1 713.2 91.4 743.3 48.1C760.5 23.7 727.1 0.5 710.1 24.3C680.2 66.3 652.9 108.4 635.9 157.4C628.5 178.7 618.4 207.5 618.2 230ZM725.3 203.6C724.8 181.2 743.8 154.7 755.7 136.7C758.5 132.4 757.3 129.1 763 127.5C766.8 126.3 768.6 128.7 770.5 131.7C783.9 153.3 750.6 194 734.4 206.6C728.3 211.4 725.6 213.2 725.3 203.6ZM490.8 271C490.3 289.9 516.1 295.2 523.5 276.9C539.5 237.4 553.6 196.9 569.5 157.3C571.3 153 571.8 152.4 576.2 150.9C593.9 144.5 612.1 139.6 630.3 134.5C648.4 129.5 644.4 107.2 627.2 108.1C617.9 108.6 608.3 109.8 599.1 111C586 112.7 593.5 100.1 596.1 94.3C602.9 79.6 609.8 64.9 616.6 50.3C618.7 46 618.9 45.4 623.5 44.2C642.8 39.5 662.3 36.4 681.7 32.6C702 28.7 698.1 1.3 677.6 3.1C653.2 5.2 628.2 8.2 604.2 13.5C576.2 19.7 550.1 31.3 524.4 43.8C502.8 54.3 516.3 82.9 536.8 74.9C544.4 72 573.6 54.7 563.6 76.9C556.3 92.8 549.4 109 542.1 124.8C538.5 132.1 520.3 134.3 513.8 141.2C508.2 147.2 507.9 156.7 513.4 162.9C518.2 168.6 524.6 166.8 521.2 176.5C510.9 205.8 501.1 235.3 492 265.2C491.4 267.1 490.9 268.9 490.8 271Z"/></svg></span><span class="ph-menu">Menu</span></div>' +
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
