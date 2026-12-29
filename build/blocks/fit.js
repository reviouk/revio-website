/* "Is it right for you?" (Rob, 29 Dec 2026). Left: when Over to Flo suits you, with Flo beside it.
 * Right: where to go when you need something else. Every other need has a place to go, so nobody
 * is only told no. */
module.exports = function fit(s, SITE, u) {
  const { rich, esc, head2, secCls, ctaRow } = u;
  const other = (o) => `<li><a href="${esc(o.href)}" target="_blank" rel="noopener"><strong>${rich(o.title)}</strong><span>${rich(o.text)}</span><em>${rich(o.meta)}</em></a></li>`;
  return `<section class="${secCls(s, 'cd-fit')}" id="${esc(s.id || 'fit')}"><div class="wrap">${head2(s)}
<div class="ft-grid mt-lg"><div class="ft-yes reveal"><h3>${rich(s.yes.title)}</h3><ul>${s.yes.items.map((t) => `<li>${rich(t)}</li>`).join('')}</ul>
<img src="/img/flo/flo.webp" alt="" loading="lazy" decoding="async"></div>
<div class="ft-other reveal" style="--d:1"><h3>${rich(s.other.title)}</h3><ul>${s.other.items.map(other).join('')}</ul></div></div>
<div class="ft-cta mt-lg reveal">${ctaRow(s.ctas)}</div></div></section>`;
};
