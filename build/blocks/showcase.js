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
    '<div class="ph-bar"><span class="ph-logo"><svg class="ph-wm" aria-hidden="true" focusable="false" viewBox="0 0 947 291"><path fill="currentColor" fill-rule="evenodd" d="M60.4 210.9Q75.9 210.9 88.4 205.4Q100.8 200 109.7 190Q118.6 180 123.3 166.4Q128.1 152.7 128.1 136.3Q128.1 118.6 120.9 106Q113.7 93.4 100.7 86.8Q87.7 80.2 70.1 80.2Q54.6 80.2 42.1 85.7Q29.7 91.1 20.8 101.1Q11.9 111.1 7.2 124.7Q2.4 138.4 2.4 154.7Q2.4 172.4 9.6 185Q16.8 197.7 29.8 204.3Q42.9 210.9 60.4 210.9ZM60.8 187.2Q47.3 187.2 39.4 179.1Q31.6 170.9 31.6 154.2Q31.6 139.4 36 128Q40.5 116.7 49 110.3Q57.5 103.9 69.5 103.9Q83.3 103.9 91.1 112Q99 120.1 99 136.8Q99 151.5 94.5 162.9Q90 174.3 81.5 180.8Q73 187.2 60.8 187.2ZM175.9 210.6Q180.5 210.6 184.3 208.2Q188 205.9 191.1 200.7L230.2 135.4Q232.8 131 232.6 127.3Q232.3 123.7 229.4 121.4Q226.6 119.1 221.4 119.1Q216.2 119.1 212.9 121.2Q209.6 123.4 206.6 128.6L179.3 176.7L168.7 131.4Q167.2 124.5 164.1 121.8Q161.1 119.1 155.5 119.1Q150.6 119.1 147.4 121.5Q144.1 123.8 143 128Q141.9 132.1 143.4 137.5L160.2 198.2Q161.9 204.4 165.7 207.5Q169.4 210.6 175.9 210.6ZM279.2 210.9Q286.2 210.9 294.1 209.3Q302 207.6 308.3 204.1Q311.9 202.2 313.6 199.3Q315.2 196.3 315.2 193.3Q315.1 190.2 313.5 187.9Q312 185.6 309 185Q306 184.3 301.9 186.3Q297.6 188.5 292.2 189.6Q286.7 190.6 282 190.6Q269.6 190.6 263.6 183.9Q259 178.8 259 170.7H314.1Q317.1 170.7 319 169.5Q320.8 168.2 321.2 164.1Q322.2 155.6 320.6 147.4Q319.1 139.2 314.6 132.8Q310.1 126.4 302.4 122.6Q294.7 118.8 283.4 118.8Q269.2 118.8 257.9 125.4Q246.7 132.1 240.2 143.6Q233.7 155.2 233.7 170.2Q233.7 182.4 239.3 191.6Q245 200.8 255.2 205.9Q265.5 210.9 279.2 210.9ZM260.9 156.7Q262 152 264.2 148Q266.9 143 271.6 139.9Q276.3 136.8 283.2 136.8Q290 136.8 294 139.8Q297.9 142.7 299.4 147.7Q300.6 151.7 300.2 156.7H260.9ZM343.7 210.6Q350.7 210.6 354.6 207.3Q358.6 204.1 359.6 197.6L364.8 164.7Q366.4 154.6 371.1 149.3Q375.8 144 386.5 142.9L392.4 142.3Q399.3 141.7 402.5 138.3Q405.8 134.9 405.8 127.7Q405.8 122.8 403.6 120.7Q401.5 118.6 396.2 118.8Q385.2 119.3 377.1 125.5Q371.6 129.6 368.3 135.8L368.5 134.3Q369.7 127 366.8 123.1Q363.8 119.1 357.5 119.1Q351.1 119.1 347.2 122.4Q343.3 125.7 342.3 132.1L332.3 195.2Q331.2 202.5 334.2 206.5Q337.1 210.6 343.7 210.6ZM488.5 210.9Q491 210.9 494 210.6Q496.9 210.2 499.3 209.6Q503.3 208.6 505.8 205.7Q508.3 202.8 508.3 195.3Q508.3 191 506.9 189.4Q505.6 187.9 502.6 187.9Q500.7 187.9 498.8 188.3Q497 188.8 494 188.8Q487.9 188.8 484.5 185.2Q481.1 181.6 482.4 173.2L487.6 140.9H504.9Q510.6 140.9 513.9 137.5Q517.2 134.2 517.2 129.1Q517.2 124.9 514.3 122.8Q511.4 120.7 506.2 120.7H490.8L492.8 108Q493.9 100.9 490.8 97Q487.7 93.1 480.8 93.1Q474.5 93.1 470.8 96.3Q467.1 99.4 466 105.7L463.7 120.7H457.1Q450.9 120.7 447.3 123.7Q443.6 126.7 443.6 132.3Q443.6 136.4 446.5 138.7Q449.3 140.9 454.5 140.9H460.5L455.1 174.6Q453.4 185.3 456.6 193.4Q459.7 201.6 467.8 206.2Q475.9 210.9 488.5 210.9ZM561.2 210.9Q571.3 210.9 580.3 207.5Q589.4 204.1 596.5 197.5Q603.6 190.8 607.7 181.3Q611.8 171.7 611.8 159.4Q611.8 147 606.7 137.9Q601.5 128.8 591.8 123.8Q582.1 118.8 568.4 118.8Q558.3 118.8 549.2 122.2Q540.2 125.6 533 132.2Q525.9 138.9 521.8 148.4Q517.7 158 517.7 170.3Q517.7 182.6 522.9 191.7Q528 200.9 537.8 205.9Q547.5 210.9 561.2 210.9ZM561.8 190.6Q554 190.6 549.6 185.6Q545.1 180.6 545.1 171.2Q545.1 161.9 547.8 154.7Q550.6 147.4 555.6 143.3Q560.7 139.1 567.8 139.1Q575.6 139.1 580 144.1Q584.5 149.1 584.5 158.5Q584.5 167.6 581.7 174.9Q579 182.3 574 186.4Q569 190.6 561.8 190.6ZM763.2 230C763.1 253.5 781.1 264.2 800 248.4C812.3 238.2 822.1 224.2 831.5 211.3C836 205.1 836.2 211.9 837.2 215.5C844 240 864 251.5 887.2 238.5C922.8 218.5 964.4 147.9 931.7 111.1C911.6 88.5 888.7 107.1 871.3 121.9C859.8 131.8 853.5 142.8 844.9 154.8C839.5 162.4 797.5 227.7 800.3 209C801.4 201.6 806.1 190.5 808.7 183.2C827 133.1 858.2 91.4 888.3 48.1C905.5 23.7 872.1 0.5 855.1 24.3C825.2 66.3 797.9 108.4 780.9 157.4C773.5 178.7 763.4 207.5 763.2 230ZM870.3 203.6C869.8 181.2 888.8 154.7 900.7 136.7C903.5 132.4 902.3 129.1 908 127.5C911.8 126.3 913.6 128.7 915.5 131.7C928.9 153.3 895.6 194 879.4 206.6C873.3 211.4 870.6 213.2 870.3 203.6ZM635.8 271C635.3 289.9 661.1 295.2 668.5 276.9C684.5 237.4 698.6 196.9 714.5 157.3C716.3 153 716.8 152.4 721.2 150.9C738.9 144.5 757.1 139.6 775.3 134.5C793.4 129.5 789.4 107.2 772.2 108.1C762.9 108.6 753.3 109.8 744.1 111C731 112.7 738.5 100.1 741.1 94.3C747.9 79.6 754.8 64.9 761.6 50.3C763.7 46 763.9 45.4 768.5 44.2C787.8 39.5 807.3 36.4 826.7 32.6C847 28.7 843.1 1.3 822.6 3.1C798.2 5.2 773.2 8.2 749.2 13.5C721.2 19.7 695.1 31.3 669.4 43.8C647.8 54.3 661.3 82.9 681.8 74.9C689.4 72 718.6 54.7 708.6 76.9C701.3 92.8 694.4 109 687.1 124.8C683.5 132.1 665.3 134.3 658.8 141.2C653.2 147.2 652.9 156.7 658.4 162.9C663.2 168.6 669.6 166.8 666.2 176.5C655.9 205.8 646.1 235.3 637 265.2C636.4 267.1 635.9 268.9 635.8 271Z"/></svg></span><span class="ph-menu">Menu</span></div>' +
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
