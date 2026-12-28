/* The home hero, top right: Flo and then each agent in turn, drawn the same way
 * as the Flo picture (a big cut-out on a dotted cloud in its own colour, with a
 * speech line). CSS only (cd.css): every slide sits in the same place and fades
 * in for a few seconds on its own delay (--i), so it loops by itself. Hidden
 * slides are visibility: hidden, so only the one on show can be clicked or
 * tabbed to. With reduced motion only the first slide (Flo) shows.
 * items: { face, src?, name, role?, say, href?, soon?, tone } */
module.exports = function carousel(items, u) {
  const { rich, esc } = u;
  const n = items.length;
  const slides = items.map((a, i) => {
    const src = a.src || `/img/agents/${a.face}.webp`;
    const who = a.role ? `${rich(a.name)} (${rich(a.role)})` : rich(a.name);
    const state = a.role ? `<small>${a.soon ? 'Coming soon' : 'Working today'}</small>` : '';
    const inner = `<figure class="flo-fig" style="--tone:${esc(a.tone)}"><img src="${esc(src)}" alt="${esc(a.role ? a.name + ', ' + a.role : a.name)}" width="560" height="560" decoding="async"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'}>` +
      `<figcaption class="flo-say"><b>${who}</b>${rich(a.say)}${state}</figcaption></figure>`;
    const tag = a.href ? `a href="${esc(a.href)}"` : 'div';
    return `<${tag} class="hs-slide" style="--i:${i}">${inner}</${a.href ? 'a' : 'div'}>`;
  }).join('');
  return `<div class="hs" style="--n:${n}" role="region" aria-label="Flo and the team">${slides}</div>`;
};
