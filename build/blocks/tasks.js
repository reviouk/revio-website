/* Jobs the AI employees do, in tabs (Rob, 29 Dec 2026). Each job carries the face of the employee
 * who does it and links to its page. Without the script every group shows, one under the other. */
const WHO = {
  flo: ['Flo', '/agents/flo/'], bella: ['Bella (Receptionist)', '/agents/receptionist/', 1], poppy: ['Poppy (Social media manager)', '/agents/marketing/', 1],
  iris: ['Iris (Personal assistant)', '/agents/personal-assistant/'], ellie: ['Ellie (Email marketing manager)', '/agents/email/', 1], skye: ['Skye (Sales rep)', '/agents/sales/'],
  bill: ['Bill (Accounts)', '/agents/accounts/'], rev: ['Rev (Revenue operations)', '/agents/revops/'], paige: ['Paige (Website)', '/agents/website/', 1],
  finn: ['Finn (SEO specialist)', '/agents/search/', 1], tally: ['Tally (Data analyst)', '/agents/data/'], lex: ['Lex (Legal)', '/agents/legal/'], roberto: ['Roberto (HR and recruitment)', '/agents/recruitment/'],
};
module.exports = function tasks(s, SITE, u) {
  const { rich, esc, head2, secCls } = u;
  const job = ([who, text]) => {
    const [name, href, ready] = WHO[who];
    return `<li><a class="tk-job" href="${href}"><img src="/img/agents/${who}-m.webp" alt="" width="72" height="72" loading="lazy" decoding="async">` +
      `<span><strong>${rich(text)}</strong><span class="tk-who">${esc(name)}</span>${ready ? '' : '<span class="tk-soon">Coming soon</span>'}</span></a></li>`;
  };
  const id = (i) => `tk-${i + 1}`;
  return `<section class="${secCls(s, 'cd-tasks')}" id="${esc(s.id || 'jobs')}"><div class="wrap">${head2(s)}
<div class="tk" data-tabs><div class="tk-tabs" hidden>${s.groups.map((g, i) => `<button type="button" id="${id(i)}-tab" aria-controls="${id(i)}">${rich(g.title)}</button>`).join('')}</div>
${s.groups.map((g, i) => `<div class="tk-panel" id="${id(i)}"><h3>${rich(g.title)}</h3><ul>${g.jobs.map(job).join('')}</ul></div>`).join('\n')}</div>
${s.note ? `<p class="micro mt-md">${rich(s.note)}</p>` : ''}</div></section>`;
};
