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
  bill: 'accounts', rev: 'revops', paige: 'website', finn: 'search', tally: 'data', lex: 'legal' };
const NAME = { flo: 'Flo', bella: 'Bella', iris: 'Iris', poppy: 'Poppy', ellie: 'Ellie', skye: 'Skye', bill: 'Bill', rev: 'Rev',
  paige: 'Paige', finn: 'Finn', tally: 'Tally', lex: 'Lex' };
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
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="-8 -748 5765 763"><g transform="skewX(-14.0)"><g fill="currentColor"><path d="M32.0 -355.0Q32.0 -459.0 80.5 -541.5Q129.0 -624.0 212.0 -670.0Q295.0 -716.0 394.0 -716.0Q494.0 -716.0 576.5 -670.0Q659.0 -624.0 707.0 -541.5Q755.0 -459.0 755.0 -355.0Q755.0 -251.0 707.0 -168.5Q659.0 -86.0 576.0 -39.5Q493.0 7.0 394.0 7.0Q295.0 7.0 212.0 -39.5Q129.0 -86.0 80.5 -168.5Q32.0 -251.0 32.0 -355.0ZM556.0 -355.0Q556.0 -439.0 512.5 -487.5Q469.0 -536.0 394.0 -536.0Q318.0 -536.0 275.0 -487.5Q232.0 -439.0 232.0 -355.0Q232.0 -272.0 275.0 -223.5Q318.0 -175.0 394.0 -175.0Q469.0 -175.0 512.5 -224.0Q556.0 -273.0 556.0 -355.0Z"/><path d="M1112.0 -185.0 1217.0 -561.0H1426.0L1233.0 0.0H989.0L796.0 -561.0H1005.0Z"/><path d="M2025.0 -241.0H1654.0Q1657.0 -195.0 1679.5 -172.5Q1702.0 -150.0 1737.0 -150.0Q1786.0 -150.0 1807.0 -194.0H2016.0Q2003.0 -136.0 1965.5 -90.5Q1928.0 -45.0 1871.0 -19.0Q1814.0 7.0 1745.0 7.0Q1662.0 7.0 1597.5 -28.0Q1533.0 -63.0 1496.5 -128.0Q1460.0 -193.0 1460.0 -281.0Q1460.0 -369.0 1496.0 -433.5Q1532.0 -498.0 1596.5 -533.0Q1661.0 -568.0 1745.0 -568.0Q1828.0 -568.0 1892.0 -534.0Q1956.0 -500.0 1992.0 -436.5Q2028.0 -373.0 2028.0 -287.0Q2028.0 -264.0 2025.0 -241.0ZM1828.0 -336.0Q1828.0 -372.0 1804.0 -392.5Q1780.0 -413.0 1744.0 -413.0Q1708.0 -413.0 1685.0 -393.5Q1662.0 -374.0 1655.0 -336.0Z"/><path d="M2485.0 -566.0V-357.0H2430.0Q2366.0 -357.0 2335.0 -332.0Q2304.0 -307.0 2304.0 -245.0V0.0H2108.0V-561.0H2304.0V-462.0Q2337.0 -510.0 2384.0 -538.0Q2431.0 -566.0 2485.0 -566.0Z"/><path d="M2811.52 -389.6V-118.4Q2811.52 -78.4 2826.72 -63.2Q2841.9199999999996 -48.0 2880.3199999999997 -48.0H2931.52V0.0H2871.52Q2812.3199999999997 0.0 2783.5199999999995 -27.6Q2754.72 -55.2 2754.72 -118.4V-389.6H2693.9199999999996V-436.8H2754.72V-546.4H2811.52V-436.8H2931.52V-389.6Z"/><path d="M2997.92 -218.4Q2997.92 -286.40000000000003 3026.7200000000003 -337.20000000000005Q3055.52 -388.0 3105.12 -415.6Q3154.72 -443.20000000000005 3216.32 -443.20000000000005Q3277.92 -443.20000000000005 3327.92 -415.6Q3377.92 -388.0 3406.32 -337.20000000000005Q3434.7200000000003 -286.40000000000003 3434.7200000000003 -218.4Q3434.7200000000003 -151.20000000000002 3405.92 -100.00000000000001Q3377.12 -48.800000000000004 3326.7200000000003 -21.200000000000003Q3276.32 6.4 3214.72 6.4Q3153.12 6.4 3103.92 -21.200000000000003Q3054.72 -48.800000000000004 3026.3199999999997 -99.60000000000001Q2997.92 -150.4 2997.92 -218.4ZM3377.12 -218.4Q3377.12 -276.0 3354.7200000000003 -315.6Q3332.32 -355.20000000000005 3295.52 -374.80000000000007Q3258.72 -394.40000000000003 3215.52 -394.40000000000003Q3172.32 -394.40000000000003 3135.52 -374.80000000000007Q3098.72 -355.20000000000005 3076.72 -315.6Q3054.72 -276.0 3054.72 -218.4Q3054.72 -160.8 3076.72 -121.20000000000002Q3098.72 -81.60000000000001 3135.12 -62.00000000000001Q3171.52 -42.400000000000006 3214.72 -42.400000000000006Q3257.92 -42.400000000000006 3294.7200000000003 -62.00000000000001Q3331.52 -81.60000000000001 3354.3199999999997 -121.20000000000002Q3377.12 -160.8 3377.12 -218.4Z"/><path d="M4182.84 -705.0V-549.0H3900.8399999999997V-425.0H4108.84V-276.0H3900.8399999999997V0.0H3704.8399999999997V-705.0Z"/><path d="M4461.84 -740.0V0.0H4265.84V-740.0Z"/></g><circle cx="4835.8" cy="-280.5" r="199.3" fill="none" stroke-width="176.4" stroke="currentColor"/><path d="M4835.8 -102.4H5499.9A54.7 54.7 0 0 1 5499.9 7.0H4835.8Z" fill="currentColor"/></g></svg></span><span class="ph-menu">Menu</span></div>' +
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
