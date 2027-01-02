/* Over to Flo's "page not found" page. The host sends public-cleardesk/404.html for any address
   it does not have. It is not in build/content, so the sitemap, the website chat's facts and
   llms.txt never list it. */
const S = require('./site');

module.exports = {
  slug: 'cleardesk/404',
  site: 'cleardesk',
  path: '/404.html',
  noindex: true,
  title: 'Page Not Found | Over to Flo',
  description: 'We could not find that page. Go back to the Over to Flo home page, meet the AI employees, see the prices, or email us and a person will reply.',
  heroImage: { src: '/img/flo/flo.webp', tone: '#7c5cff', alt: 'Flo, the brain behind your team', say: 'I&rsquo;ve looked everywhere for that one.' },
  h1: 'We can&rsquo;t find <em class="mint">that&nbsp;page.</em>',
  sub: 'It may have moved, or there may be a small mistake in the address.',
  ctas: [{ label: 'Go to the home page', href: '/', style: 'mint' }, { label: 'Meet the employees', href: '/#agents', style: 'ghost' }],
  heroNote: `You can also see <a href="/pricing/" style="text-decoration:underline">the prices</a> or <a href="/resources/help/" style="text-decoration:underline">the help guides</a>, or email <a style="text-decoration:underline" href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>.`,
  sections: [],
};
