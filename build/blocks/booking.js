/* Microsoft Bookings embed for rob@revio.agency (Teams meetings). The page
 * URL lives in one place: SITE.BOOKINGS_EMBED. Until it is set the block
 * shows the enquiry form route instead, so the page is never a dead end.
 * own: true is our own calendar (public/book.js), with Microsoft's as the spare. */
module.exports = function booking(s, SITE, u) {
  const { rich, esc, head2, secCls } = u;
  const src = SITE.BOOKINGS_EMBED || '';
  const fallback = `<div class="ai-book-fallback"><h3>The diary is being connected.</h3><p>Send a note with two or three times that suit you and we will confirm one by email within a working day.</p><a class="btn btn-purple" href="${SITE.CONTACT_URL}">Suggest a time</a></div>`;
  if (s.own) {
    return `<section class="${secCls(s)}" id="diary"><div class="wrap wrap-narrow">${head2(s)}
<div class="ai-book mt-lg" data-own="https://app.overtoflo.ai/demos" data-src="${esc(src)}"><noscript><div class="ai-book-fallback"><h3>Tell us when suits you.</h3><p>Email <a href="mailto:${SITE.CLEARDESK.EMAIL}">${SITE.CLEARDESK.EMAIL}</a> with two or three times and we will confirm one.</p></div></noscript></div>
<p class="micro" style="text-align:center">You will get an email with the details the moment you book. Prefer to write? <a href="mailto:${SITE.CLEARDESK.EMAIL}" style="color:var(--purple);font-weight:600">${SITE.CLEARDESK.EMAIL}</a></p>
</div></section><script src="/book.js?v=20261229a" defer></script>`;
  }
  return `<section class="${secCls(s)}" id="diary"><div class="wrap wrap-narrow">${head2(s)}
<div class="ai-book mt-lg reveal" data-src="${esc(src)}">${src ? '<noscript>' + fallback + '</noscript>' : fallback}</div>
<p class="micro" style="text-align:center">Meetings are on Microsoft Teams. You will get a calendar invitation with the link the moment you book. Prefer email? <a href="mailto:${SITE.EMAIL}" style="color:var(--purple);font-weight:600">${SITE.EMAIL}</a></p>
</div></section>`;
};
