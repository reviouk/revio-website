/* The strip of agent cards along the bottom of the home hero. CSS only (cd.css):
 * the list is written twice and the track slides by half its width, so the loop
 * has no seam. The second list is hidden from screen readers and the keyboard.
 * Colours per agent are the .sc-<face> classes shared with the showcase tiles.
 * items: { face, name, role, href, soon } */
module.exports = function carousel(items, u) {
  const { rich, esc } = u;
  const list = (copy) => `<ul class="ac-list"${copy ? ' aria-hidden="true"' : ''}>` + items.map((a) =>
    `<li><a class="ac-card sc-${esc(a.face)}" href="${esc(a.href)}"${copy ? ' tabindex="-1"' : ''}>` +
    `<img src="/img/agents/${esc(a.face)}.webp" alt="" width="210" height="210" decoding="async">` +
    `<span class="ac-cap"><b>${rich(a.name)} (${rich(a.role)})</b><small>${a.soon ? 'Coming soon' : 'Working today'}</small></span></a></li>`).join('') + '</ul>';
  return `<div class="ac" role="region" aria-label="The agents"><div class="ac-track">${list(false)}${list(true)}</div></div>`;
};
