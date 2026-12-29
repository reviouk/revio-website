/* Tells Bing and the other search engines that share IndexNow which pages have
 * changed, so they look again within days instead of weeks (29 Dec 2026).
 * Some AI tools search with Bing. Run after a publish: node build/tell-search.js
 * KEY is public by design: it only proves the website is ours. */
'use strict';
const KEY = '4234b8ed1adf725b45e8fb1d14479e7b';
module.exports = { KEY };

if (require.main === module) (async () => {
  const origin = 'https://overtoflo.ai';
  const key = await fetch(origin + '/' + KEY + '.txt');
  if (!key.ok || (await key.text()).trim() !== KEY) throw new Error('the key file is not live yet');
  const xml = await (await fetch(origin + '/sitemap.xml')).text();
  const urlList = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: 'overtoflo.ai', key: KEY, keyLocation: origin + '/' + KEY + '.txt', urlList }) });
  console.log(r.status, r.status === 200 || r.status === 202 ? 'accepted' : await r.text(), urlList.length + ' pages');
})().catch((e) => { console.error(e.message); process.exitCode = 1; });
