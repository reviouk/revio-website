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
function sample(o, u) {
  const { rich, esc } = u;
  return `<div class="sc-try reveal"><div class="sc-tile sc-${esc(o.face)}" aria-hidden="true">` +
    `<div class="sc-mock"><div class="sc-bar"><b>${rich(o.title)}</b><span>Sample</span></div>` +
    `<div class="sc-photo"><span>${rich(o.photo)}</span></div><p class="sc-text">${rich(o.text)}</p>` +
    `<div class="sc-btns">${o.buttons.map((b) => `<span>${rich(b)}</span>`).join('')}</div></div>` +
    `<img class="sc-face" src="/img/agents/${esc(o.face)}.webp" alt="" width="380" height="380" loading="lazy" decoding="async"></div>` +
    `<div class="sc-team" role="img" aria-label="${esc(o.teamAlt)}">${o.team.map((f) => `<img src="/img/agents/${esc(f)}-s.webp" alt="" width="48" height="48" loading="lazy" decoding="async">`).join('')}</div></div>`;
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
      `<div class="sc-web"><div class="sc-lines"><i></i><i></i><i></i></div><div class="sc-form">${m.form.map((f) => `<span>${rich(f)}</span>`).join('')}</div></div>`,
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
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-mk" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><clipPath id="phClip"><rect width="48" height="48" rx="11.5"/></clipPath></defs><rect class="cdm-bg" width="48" height="48" rx="11.5" fill="#5862ff"/><g class="cdm-f" clip-path="url(#phClip)" fill="#ffffff"><path d="M17.04 12.00H48V17.28H19.68V33.36A2.64 2.64 0 0 1 14.40 33.36V14.64A2.64 2.64 0 0 1 17.04 12.00Z"/><path d="M17.04 22.56H27.36A2.64 2.64 0 0 1 27.36 27.84H17.04Z"/></g></svg><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="-8 -734 5053 753"><g fill="currentColor"><path d="M404.5 12.0Q325.0 12 257.25 -16.0Q189.5 -44.0 138.75 -93.75Q88.0 -143.5 59.75 -210.25Q31.5 -277.0 31.5 -354.0Q31.5 -431.5 59.5 -497.5Q87.5 -563.5 137.75 -613.25Q188.0 -663 255.5 -690.5Q323.0 -718 402.5 -718.0Q482.0 -718 549.5 -690.5Q617.0 -663 667.5 -613.25Q718.0 -563.5 746.0 -497.0Q774.0 -430.5 774.0 -353Q774.0 -276 746.0 -209.5Q718.0 -143 667.75 -93.25Q617.5 -43.5 550.25 -15.75Q483.0 12 404.5 12.0ZM402.5 -131.0Q466.0 -131 513.25 -159.0Q560.5 -187.0 586.75 -237.25Q613.0 -287.5 613.0 -354Q613.0 -403.5 598.0 -444.0Q583.0 -484.5 555.0 -514.0Q527.0 -543.5 488.5 -559.25Q450.0 -575 402.5 -575.0Q339.5 -575.0 292.25 -547.5Q245.0 -520 218.75 -470.25Q192.5 -420.5 192.5 -354.0Q192.5 -304.0 207.5 -262.75Q222.5 -221.5 250.25 -192.25Q278.0 -163 316.75 -147.0Q355.5 -131.0 402.5 -131.0Z"/><path d="M1012.5 0.0 806.5 -486.0H971.5L1111.5 -81.0H1040.0L1180.0 -486H1342.0L1136.0 0Z"/><path d="M1636.5 11.0Q1557.5 11.0 1496.25 -21.5Q1435.0 -54 1400.0 -111.75Q1365.0 -169.5 1365.0 -243Q1365.0 -316 1399.25 -373.25Q1433.5 -430.5 1492.75 -463.75Q1552.0 -497 1625.5 -497.0Q1697.5 -497.0 1752.75 -465.75Q1808.0 -434.5 1839.5 -379.5Q1871.0 -324.5 1871.0 -254Q1871.0 -240.5 1869.5 -226.0Q1868.0 -211.5 1864.0 -193L1445.0 -191.5V-296.5L1799.0 -298L1733.0 -253.5Q1732.0 -295.5 1719.75 -323.25Q1707.5 -351.0 1684.25 -365.5Q1661.0 -380 1626.5 -380.0Q1590.5 -380.0 1564.0 -363.5Q1537.5 -347.0 1523.25 -316.75Q1509.0 -286.5 1509.0 -244Q1509.0 -201 1524.25 -170.25Q1539.5 -139.5 1568.0 -123.25Q1596.5 -107.0 1636.0 -107Q1672.0 -107 1701.0 -119.25Q1730.0 -131.5 1752.0 -156.5L1836.0 -72.5Q1800.0 -31 1749.0 -10.0Q1698.0 11 1636.5 11.0Z"/><path d="M1945.0 0V-486H2098.0V0ZM2098.0 -266.5 2033.5 -316.5Q2052.5 -402.0 2097.9969325153374 -449.0Q2143.493865030675 -496.0 2222.5 -496.0Q2257.5 -496.0 2284.25 -485.5Q2311.0 -475 2331.0 -453L2240.0 -338Q2230.0 -349 2215.1944444444443 -354.75Q2200.3888888888887 -360.5 2181.0 -360.5Q2143.0 -360.5 2120.5 -337.125786163522Q2098.0 -313.751572327044 2098.0 -266.5Z"/><path d="M2653.3 0.0V-668.0H2723.8V0ZM2534.8 -406.5V-470H2841.8V-406.5Z"/><path d="M3677.1000000000004 0.0V-706.0H3834.6000000000004V0ZM3797.6000000000004 -276.5V-412H4150.6V-276.5ZM3797.6000000000004 -570.5V-706H4166.6V-570.5Z"/><path d="M4253.6 0V-726H4406.6V0Z"/><path d="M4748.6 11Q4673.1 11.0 4612.85 -22.5Q4552.6 -56 4517.6 -114.0Q4482.6 -172 4482.6 -244Q4482.6 -316 4517.35 -373.0Q4552.1 -430.0 4612.35 -463.5Q4672.6 -497 4748.1 -497.0Q4824.1 -497.0 4884.1 -463.75Q4944.1 -430.5 4979.1 -373.25Q5014.1 -316.0 5014.1 -244.0Q5014.1 -172.0 4979.35 -114.0Q4944.6 -56 4884.6 -22.5Q4824.6 11 4748.6 11ZM4748.1 -128.0Q4781.1 -128.0 4806.1 -142.5Q4831.1 -157.0 4844.85 -183.25Q4858.6 -209.5 4858.6 -243.5Q4858.6 -277.5 4844.35 -303.25Q4830.1 -329.0 4805.6 -343.5Q4781.1 -358.0 4748.1 -358.0Q4716.1 -358.0 4691.1 -343.25Q4666.1 -328.5 4652.1 -302.75Q4638.1 -277.0 4638.1 -243.0Q4638.1 -209.5 4652.1 -183.25Q4666.1 -157.0 4691.1 -142.5Q4716.1 -128.0 4748.1 -128.0Z"/></g><circle cx="3150.8" cy="-235.0" r="209.8" fill="none" stroke-width="70.5" stroke="currentColor"/><path d="M3150.8 -60.5H4978.9A35.2 35.2 0 0 1 4978.9 10.0H3150.8Z" fill="currentColor"/></svg></span><span class="ph-menu">Menu</span></div>' +
    `<div class="ph-who"><img src="/img/agents/${esc(a.face)}-s.webp" alt="" width="38" height="38" loading="lazy" decoding="async">` +
    `<span><b>${rich(a.name)} (${rich(a.phone.role)})</b><small${a.soon ? ' class="off"' : ''}>${a.soon ? 'Coming soon' : 'Working'}</small></span></div>` +
    `<div class="ph-page"><div class="ph-head"><b>${rich(a.phone.title)}</b><span>Example</span></div>${a.phone.cards.map(card).join('')}</div>` +
    '</div></div>';

  const img = (a, cls, size) => `<img class="${cls}" src="/img/agents/${esc(a.face)}.webp" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">`;
  const state = (a) => `<p class="sc-state">${a.soon ? 'Coming soon' : 'Working today'}</p>`;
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
