/* The home hero, top right: Flo and then each agent in turn, drawn the same way
 * as the Flo picture (a big cut-out on a dotted cloud in its own colour, with a
 * speech line). A sideways slider (cd.css .hs) with arrows; partials.js moves it
 * on every few seconds and stops once someone scrolls, swipes or clicks.
 * items: { face, src?, name, role?, say, href?, soon?, tone } */
const floMark = require('./flomark');
module.exports = function carousel(items, u) {
  const { rich, esc } = u;
  const n = items.length;
  const slides = items.map((a, i) => {
    const src = a.src || `/img/agents/${a.face}.webp`;
    const who = a.role ? `${rich(a.name)} (${rich(a.role)})` : a.name === 'Flo' ? floMark() : rich(a.name);
    const state = a.role ? `<small>${a.soon ? 'Coming soon' : 'Working today'}</small>` : '';
    const inner = `<figure class="flo-fig" style="--tone:${esc(a.tone)}"><img src="${esc(src)}" alt="${esc(a.role ? a.name + ', ' + a.role : a.name)}" width="560" height="560" decoding="async"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>` +
      `<figcaption class="flo-say"><b>${who}</b>${rich(a.say)}${state}</figcaption></figure>`;
    const tag = a.href ? `a href="${esc(a.href)}"` : 'div';
    return `<${tag} class="hs-slide" style="--i:${i}">${inner}</${a.href ? 'a' : 'div'}>`;
  }).join('');
  // Rob, 28 Dec 2026: arrows to move through the team, and the next one peeking in at the side.
  // partials.js moves it on by itself every few seconds until someone uses it.
  const arrow = (dir, label, d) => `<button class="hs-arrow hs-${dir}" type="button" aria-label="${label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg></button>`;
  return `<div class="hs-wrap" role="region" aria-roledescription="carousel" aria-label="Flo and the team"><div class="hs" style="--n:${n}" tabindex="0">${slides}</div>` +
    arrow('prev', 'Previous', 'M15 5l-7 7 7 7') + arrow('next', 'Next', 'M9 5l7 7-7 7') + '</div>';
};
