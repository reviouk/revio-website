/* Over to Flo: the cookie choice and Google Analytics.
 * Nothing is asked of Google, and no cookie or Google storage is set, until the
 * visitor chooses Accept (UK PECR). The page only loads this file when
 * GA_ID is set in build/site.js. No dependencies. */
(function () {
  'use strict';

  var tag = document.currentScript;
  var ID = tag && tag.getAttribute('data-ga');
  if (!ID) return;

  /* For the site's other scripts: counts something that happened, and only for
     a visitor who has chosen Accept. Fixed words only, never anything typed. */
  window.floEvent = function (name, params) {
    if (loaded && !window['ga-disable-' + ID]) window.gtag('event', name, params || {});
  };
  /* A press on a link that signs someone up in the app. Signing in is not counted. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.hostname !== 'app.overtoflo.ai') return;
    if (/sign-?up|register/i.test(a.pathname) || /^\s*(get started|sign up)/i.test(a.textContent)) window.floEvent('sign_up_click');
  }, true);

  var KEY = 'otf-consent';
  var MONTHS = 6;                 /* then we ask again */
  var COOKIE_SECONDS = 15811200;  /* 183 days, not renewed by later visits */
  var gpc = navigator.globalPrivacyControl === true;
  var loaded = false;
  var card = null;
  var opener = null;

  /* ---------- the choice ---------- */
  function read() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY));
      if (!v || (v.c !== 'yes' && v.c !== 'no')) return null;
      var until = new Date(v.d);
      until.setMonth(until.getMonth() + MONTHS);
      if (!(until.getTime() > Date.now())) { removeCookies(); return null; }
      return v.c;
    } catch (e) { return null; } /* storage blocked: no choice for this page */
  }
  function save(c) {
    try { localStorage.setItem(KEY, JSON.stringify({ c: c, d: new Date().toISOString() })); } catch (e) { /* storage blocked */ }
  }

  function removeCookies() {
    var parts = location.hostname.split('.');
    var domains = [''];
    for (var i = 0; i < parts.length - 1; i++) {
      var d = parts.slice(i).join('.');
      domains.push('; domain=' + d, '; domain=.' + d);
    }
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      domains.forEach(function (domain) { document.cookie = name + '=; max-age=0; path=/' + domain; });
    });
  }

  /* ---------- Google Analytics ---------- */
  /* The page address with nothing after the ? except campaign tags, so that
     nothing a visitor typed, or was sent in a link, reaches Google. */
  function cleanLocation() {
    var keep = new URLSearchParams();
    try {
      new URLSearchParams(location.search).forEach(function (v, k) {
        if (/^utm_[a-z_]+$/.test(k) && v.indexOf('@') < 0) keep.append(k, v);
      });
    } catch (e) { /* send none */ }
    var q = keep.toString();
    return location.origin + location.pathname + (q ? '?' + q : '');
  }
  function cleanReferrer() { return (document.referrer || '').split(/[?#]/)[0]; }

  function start() {
    window['ga-disable-' + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted'
    });
    window.gtag('set', { page_location: cleanLocation(), page_referrer: cleanReferrer() });
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: COOKIE_SECONDS,
      cookie_update: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }

  function stop() {
    window['ga-disable-' + ID] = true; /* Google's own off switch: nothing more is sent */
    removeCookies();
  }

  /* ---------- the card ---------- */
  /* Phones and tablets: a short card. 901px and wider: a slim bar along the
     bottom, which leaves the chat button's corner clear. */
  var CSS = '' +
    '.cc-card{position:fixed;left:20px;bottom:20px;z-index:2147482000;box-sizing:border-box;width:340px;max-width:calc(100% - 40px);' +
    'padding:12px 16px 14px;border-radius:16px;background:#151235;color:#f4f4fb;border:1px solid rgba(255,255,255,.18);' +
    'box-shadow:0 12px 40px rgba(0,0,0,.45);font-size:13.5px;line-height:1.4;animation:ccIn .25s ease both}' +
    '.cc-card h2{margin:0 0 2px;padding:0;font-family:var(--fh);font-size:15px;line-height:1.3;letter-spacing:0;color:#f4f4fb!important}' +
    '.cc-card p{margin:0;color:#d5d6e6}' +
    '.cc-card a{color:#f4f4fb;text-decoration:underline;text-underline-offset:3px;white-space:nowrap;margin-left:6px}' +
    '.cc-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}' +
    '.cc-row.cc-one{grid-template-columns:1fr}' +
    '.cc-btn{box-sizing:border-box;min-height:44px;padding:8px 12px;border-radius:12px;background:transparent;color:#fff;' +
    'border:1px solid rgba(255,255,255,.55);font-family:var(--fh);font-weight:700;font-size:15px;cursor:pointer}' +
    '.cc-btn:hover{background:rgba(255,255,255,.12)}' +
    '.cc-card a:focus-visible,.cc-btn:focus-visible,.cc-open:focus-visible{outline:3px solid #1fd6a0;outline-offset:2px}' +
    '.cc-card:focus{outline:none}' +
    '.cc-open{background:none;border:0;padding:0;margin:0;font:inherit;color:var(--muted);cursor:pointer}' +
    '.cc-open:hover{color:var(--purple)}' +
    'body.navopen .cc-card{display:none}' +
    /* Room at the end of the page, and the chat's greeting moves up out of the way. */
    'body.cc-showing{padding-bottom:var(--cc-h,0px)}' +
    'body.cc-showing .otf-tease{bottom:calc(var(--cc-h,0px) + 22px)}' +
    '@keyframes ccIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}' +
    '@media(max-width:640px){' +
    '.cc-card{left:0;right:0;bottom:0;width:100%;max-width:none;border-radius:16px 16px 0 0;border-width:1px 0 0;' +
    'padding:10px 14px calc(12px + env(safe-area-inset-bottom,0px))}' +
    /* The card takes the bottom of a phone, so the chat button moves up above it. */
    'body.cc-showing .otf-btn{bottom:calc(var(--cc-h,0px) + 12px)}' +
    '}' +
    '@media(min-width:901px){' +
    '.cc-card{left:0;right:0;bottom:0;width:100%;max-width:none;border-radius:0;border-width:1px 0 0;box-shadow:none;background:#0b081c;' +
    'display:flex;align-items:center;gap:20px;padding:9px 110px 9px 24px}' +
    '.cc-words{flex:1;min-width:0}' +
    '.cc-card h2,.cc-card p{display:inline}' +
    '.cc-card h2{margin-right:8px;font-size:14.5px}' +
    '.cc-row,.cc-row.cc-one{flex:none;margin:0;grid-template-columns:repeat(2,110px)}' +
    '.cc-row.cc-one{grid-template-columns:110px}' +
    /* The plans' Get started buttons sat under the bar on a tall screen: less air above them.
       Not tied to the bar being open, so nothing jumps when it closes. */
    '.cd-page .ai-hero-compact .wrap{padding-top:30px}' +
    '.cd-page .ai-hero-compact+.cd-pr-sec{padding-top:8px}' +
    '}' +
    '@media(prefers-reduced-motion:reduce){.cc-card{animation:none}}' +
    /* Room under the footer's last line, so the chat button does not sit on Cookie choices. */
    '@media(max-width:640px){.cd-foot .cd-bot{padding-bottom:96px}}';

  function el(name, attrs, text) {
    var n = document.createElement(name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (text) n.textContent = text;
    return n;
  }
  function button(label, fn) {
    var b = el('button', { type: 'button', 'class': 'cc-btn' }, label);
    b.addEventListener('click', fn);
    return b;
  }
  function measure() {
    if (card) document.body.style.setProperty('--cc-h', card.offsetHeight + 'px');
  }
  function close() {
    if (!card) return;
    card.remove();
    card = null;
    document.body.classList.remove('cc-showing');
    document.body.style.removeProperty('--cc-h');
    if (opener) { opener.focus(); opener = null; }
  }
  function choose(c) {
    save(c);
    if (c === 'yes') start(); else stop();
    close();
  }

  function show() {
    if (card) return;
    card = el('div', { 'class': 'cc-card', role: 'region', 'aria-label': 'Cookie choices', tabindex: '-1' });
    var words = el('div', { 'class': 'cc-words' });
    words.appendChild(el('h2', {}, gpc ? 'We are not counting your visit' : 'Can we count your visit?'));
    var p = el('p', {}, gpc
      ? 'Your browser sends a privacy signal (Global Privacy Control), so Google Analytics stays off.'
      : 'We use Google Analytics to see which pages help. No adverts.');
    p.appendChild(el('a', { href: '/privacy/#website-analytics' }, 'Privacy page'));
    words.appendChild(p);
    card.appendChild(words);
    var row = el('div', { 'class': gpc ? 'cc-row cc-one' : 'cc-row' });
    if (gpc) row.appendChild(button('Close', close));
    else {
      row.appendChild(button('Accept', function () { choose('yes'); }));
      row.appendChild(button('Decline', function () { choose('no'); }));
    }
    card.appendChild(row);
    /* First in the page, so a keyboard reaches it early. Focus is left alone. */
    document.body.insertBefore(card, document.body.firstChild);
    document.body.classList.add('cc-showing');
    measure();
  }

  /* "Cookie choices" in the small print of the footer, which partials.js draws. */
  function footerLink() {
    var bar = document.querySelector('.cd-foot .cd-bot');
    if (!bar || bar.querySelector('.cc-open')) return !!bar;
    var b = el('button', { type: 'button', 'class': 'cc-open' }, 'Cookie choices');
    b.addEventListener('click', function () { show(); opener = b; card.focus(); });
    bar.appendChild(b);
    return true;
  }

  document.head.appendChild(el('style', {}, CSS));
  if (!footerLink()) document.addEventListener('DOMContentLoaded', footerLink);
  window.addEventListener('resize', measure);
  /* A choice made in another tab applies here too. */
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY || gpc) return;
    var c = read();
    if (c === 'yes') { start(); close(); } else if (c === 'no') { stop(); close(); }
  });

  var choice = gpc ? 'no' : read();
  if (choice === 'yes') start();
  else if (choice === 'no') stop();
  else show();
})();
