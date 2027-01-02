/* "Watch your AI team work": a day at a sample business that the visitor clicks through.
 * The sun on the arc is the way round it. Words are in build/day.js, behaviour in public/day.js,
 * looks in public/day.css. Without the script the scenes read down the page as a short story.
 * Every state is in the HTML and only shown or hidden, so the box keeps its height. */
module.exports = function day(s, SITE, u) {
  const { rich, esc, head2, secCls } = u;
  const d = require('../day');
  const all = d.scenes.concat(d.end);
  /* One string, or one per sample business, laid on top of each other. */
  const v = (t) => (Array.isArray(t)
    ? `<span class="dm-v">${t.map((x, i) => `<span data-b="${i}">${rich(x)}</span>`).join('')}</span>`
    : rich(t));
  const btn = (attrs, label) => `<button type="button" class="dm-b" ${attrs}>${v(label)}</button>`;
  /* One line per state; the one whose key matches is shown. */
  const states = (map) => Object.entries(map).map(([k, t]) => `<span data-o="${k}"${k === 'x' ? '' : ' hidden'}>${v(t)}</span>`).join('');
  const lower = (name) => name.toLowerCase().replace(/[^a-z]+/g, '-');

  const app = (c) => {
    let h = '';
    if (c.lists) h += c.lists.map(([top, rows]) => `<div class="dm-card"><h4>${rich(top)}</h4><ul>${rows.map((r) =>
      `<li>${v(r[0])}${r[1] ? ` <small>${rich(r[1])}</small>` : ''}</li>`).join('')}</ul></div>`).join('');
    else {
      h += `<div class="dm-card"><h4>${v(c.card)}</h4>`;
      if (c.facts) h += `<dl>${c.facts.map(([k, t]) => `<div><dt>${k}</dt><dd>${v(t)}</dd></div>`).join('')}</dl>`;
      if (c.quote) h += `<p class="dm-quote"><small>${rich(c.quoteTop)}</small>${v(c.quote)}</p>`;
      if (c.photo) h += `<p class="dm-photo">${v(c.photo)}</p>`;
      if (c.mail) h += `<p class="dm-mail">${v(c.mail)}</p>`;
      if (c.post) h += `<div class="dm-quote"><small>${c.mail ? 'Draft reply' : 'The post'}</small><div class="dm-vers">${c.post.map((t, i) =>
        `<p data-v="${i}">${v(t)}</p>`).join('')}</div></div>`;
      h += '</div>';
    }
    return h;
  };

  const act = (c) => {
    if (c.pick) {
      return `<div class="dm-act" role="group" aria-label="${c.ask ? c.ask : 'Your choice'}">${c.ask ? `<p class="dm-ask">${rich(c.ask)}</p>` : ''}` +
        `<div class="dm-row">${c.pick.map((p, i) => btn(`data-pick="${i}" aria-pressed="false"`, p.label)).join('')}</div>` +
        `<p class="dm-res" aria-live="polite">${c.pick.map((p, i) => `<span data-o="${i}" hidden>${v(p.done)}</span>`).join('')}</p></div>`;
    }
    const a = c.approve;
    const results = `<span data-o="a" hidden>${v(a.done)}</span>` +
      a.changed.map((t, i) => `<span data-o="c${i + 1}" hidden>${v(t)}</span>`).join('');
    const second = a.swap
      ? `<button type="button" class="dm-b" data-swap><span class="dm-swap">${a.swap.map((t, i) => `<span data-v="${i}">${rich(t)}</span>`).join('')}</span></button>`
      : btn('data-open aria-expanded="false"', a.change);
    return `<div class="dm-act" role="group" aria-label="Your choice"><div class="dm-row">${btn('data-ok aria-pressed="false"', a.label)}${second}</div>` +
      (a.versions ? `<div class="dm-row dm-more" role="group" aria-label="How to change it">${a.versions.map((t, i) => btn(`data-ver="${i + 1}" aria-pressed="false"`, t)).join('')}</div>` : '') +
      `<p class="dm-res" aria-live="polite">${results}</p></div>`;
  };

  const sumLine = (c) => {
    const map = { x: c.none };
    if (c.pick) c.pick.forEach((p, i) => { map[i] = p.sum; });
    else Object.assign(map, c.approve.sum);
    return `<li data-k="${c.id}">${states(map)}</li>`;
  };

  const e = d.end;
  const endApp = `<div class="dm-card"><h4>${rich(e.card)}</h4><p class="dm-empty" hidden>${rich(e.empty)}</p><ul class="dm-sum">${d.scenes.map(sumLine).join('')}</ul></div>`;
  const endAct = `<div class="dm-go"><a class="dm-b dm-start" href="${esc(e.start.href)}">${rich(e.start.label)}</a>` +
    `<a class="dm-link" href="${esc(e.demo.href)}">${rich(e.demo.label)}</a></div><p class="dm-note">${rich(e.note)}</p>`;

  /* The faces stand on the ground. A scene that is not showing is not drawn, so its picture is not fetched. */
  const face = (c) => {
    const big = c.face === 'flo' ? '/img/flo/flo.webp' : `/img/agents/${c.face}.webp`;
    const small = c.face === 'flo' ? '/img/flo/flo.webp' : `/img/agents/${c.face}-m.webp`;
    return `<picture class="dm-face"><source media="(min-width: 861px)" srcset="${big}"><img src="${small}" alt="" width="256" height="256" loading="lazy" decoding="async"></picture>`;
  };

  const scene = (c, i) => `<div class="dm-s${i ? '' : ' on'}" data-s="${i}" data-id="${c.id}">` +
    `<div class="dm-tell">${face(c)}<div class="dm-words"><p class="dm-time">${c.time}<span>${rich(c.who)}</span></p>` +
    `<h3 tabindex="-1">${rich(c.title)}</h3><p>${rich(c.text)}</p>${c.soon ? '<p class="dm-soon"><b>Coming soon.</b> This is how it is planned to work.</p>' : ''}</div></div>` +
    `<div class="dm-app"><div class="dm-bar" aria-hidden="true"><b>My Flo</b>${['Today', 'Approvals', 'My team'].map((t) =>
      `<span${t === c.tab ? ' class="cur"' : ''}>${t}</span>`).join('')}</div>` +
    `<div class="dm-page">${i < d.scenes.length ? app(c) + act(c) : endApp + endAct}</div></div></div>`;

  /* The arc: where the sun is at each scene. x is 0 to 1 across, y is 0 (top) to 1 (horizon). */
  const at = all.map((c, i) => [i / (all.length - 1), +(1 - Math.sin(Math.PI * (i + 0.45) / (all.length - 0.1))).toFixed(3)]);
  const arc = Array.from({ length: 41 }, (_, k) => {
    const x = k / 40, y = 1 - Math.sin(Math.PI * (x * (all.length - 1) + 0.45) / (all.length - 0.1));
    return `${k ? 'L' : 'M'}${(x * 100).toFixed(1)} ${(y * 100).toFixed(1)}`;
  }).join('');
  const stops = all.map((c, i) => `<li style="--x:${at[i][0].toFixed(3)};--y:${at[i][1]}">` +
    `<button type="button" data-go="${i}" data-title="${esc(c.title)}" data-next="${esc(c.next)}" data-time="${c.time}"${i ? '' : ' aria-current="step"'} ` +
    `aria-label="${c.time}, ${esc(i < d.scenes.length ? c.who + (c.soon ? ', coming soon' : '') : 'End of the day')}"><i></i><span>${c.time}</span></button></li>`).join('');

  return `<link rel="stylesheet" href="/day.css?v=2">\n<section class="${secCls(s)} dm-sec" id="${esc(s.id || 'day')}"><div class="wrap">` + head2(s) +
    `<div class="dm" data-biz="0" data-now="0"><script>document.currentScript.parentNode.classList.add('dm-on')</script>` +
    `<div class="dm-biz" role="group" aria-label="Pick a sample business"><span aria-hidden="true">Your sample business</span>${d.businesses.map((b, i) =>
      `<button type="button" data-biz="${i}" aria-pressed="${!i}">${rich(b)}</button>`).join('')}</div>` +
    `<div class="dm-stage"><nav class="dm-sky" aria-label="Times of the day"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="${arc}"/></svg>` +
    `<b class="dm-sun" aria-hidden="true" style="--x:0;--y:${at[0][1]}"></b><ol>${stops}</ol></nav>` +
    `<div class="dm-scenes">${all.map(scene).join('\n')}</div>` +
    `<div class="dm-nav"><button type="button" class="dm-back" aria-disabled="true">Back</button><p class="dm-count"><span>1</span> of ${all.length}</p>` +
    `<button type="button" class="dm-next">Next: <span>${rich(all[1].next)}</span></button></div></div>` +
    `<p class="dm-small">A made-up sample. Nothing is sent and nothing is saved.</p><p class="sr-only dm-say" aria-live="polite"></p></div></div></section>\n` +
    `<script src="/day.js?v=2" defer onerror="document.querySelector('.dm').classList.remove('dm-on')"></script>`;
};
