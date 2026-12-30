/* "Is it right for you?" (Rob, 29 Dec 2026): when Over to Flo suits you, with Flo beside it. The
 * second box, "Need something else?", came off on 30 Dec 2026 (Rob). */
module.exports = function fit(s, SITE, u) {
  const { rich, esc, head2, secCls, ctaRow } = u;
  return `<section class="${secCls(s, 'cd-fit')}" id="${esc(s.id || 'fit')}"><div class="wrap">${head2(s)}
<div class="ft-yes mt-lg reveal"><h3>${rich(s.yes.title)}</h3><ul>${s.yes.items.map((t) => `<li>${rich(t)}</li>`).join('')}</ul>
<img src="/img/flo/flo.webp" alt="" loading="lazy" decoding="async"></div>
<div class="ft-cta mt-lg reveal">${ctaRow(s.ctas)}</div></div></section>`;
};
