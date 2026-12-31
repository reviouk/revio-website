/* REVIO — behaviour for the generated AI pages.
 * Count-up stats, native form posting to the delivery dashboard, the ROI
 * calculator, and the booking embed fallback. partials.js already handles
 * the header, footer, theme and scroll-reveal; this only adds what those
 * pages need on top. No dependencies. */
(function () {
  'use strict';

  /* Where the forms go. The delivery dashboard (admin.revio.agency) exposes a
     public intake endpoint that is origin-checked and rate-limited; there is
     no key in this file on purpose. */
  var INTAKE_URL = 'https://admin.revio.agency/api/intake/public';

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { reduce = false; }

  /* ---------- count-up ---------- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var decimals = (String(target).split('.')[1] || '').length;
    if (reduce) { el.textContent = prefix + target.toLocaleString('en-GB') + suffix; return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var t = Math.min(1, (ts - start) / dur);
      var e = 1 - Math.pow(1 - t, 3);
      var v = target * e;
      el.textContent = prefix + (decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString('en-GB')) + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { countUp(en.target); io.unobserve(en.target); } });
      }, { threshold: .4 });
      counters.forEach(function (c) { io.observe(c); });
    } else counters.forEach(countUp);
  }

  /* ---------- steps: reveal the accent bar when the card reveals ---------- */
  document.querySelectorAll('.ai-step.reveal').forEach(function (s) {
    var mo = new MutationObserver(function () { if (s.classList.contains('in')) { s.classList.add('in'); mo.disconnect(); } });
    mo.observe(s, { attributes: true, attributeFilter: ['class'] });
  });

  /* ---------- forms ---------- */
  function serialize(form) {
    var out = {};
    var fd = new FormData(form);
    fd.forEach(function (v, k) {
      if (k.slice(-2) === '[]') { var kk = k.slice(0, -2); (out[kk] = out[kk] || []).push(v); }
      else out[k] = v;
    });
    return out;
  }
  document.querySelectorAll('form.ai-form').forEach(function (form) {
    var status = form.querySelector('.ai-form-status');
    var started = Date.now();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) { status.className = 'ai-form-status'; status.textContent = ''; }
      var data = serialize(form);
      if (data.website_url) return; /* honeypot */
      data.form_id = form.getAttribute('data-form-id') || 'contact';
      data.page = location.pathname;
      data.referrer = document.referrer || '';
      data.elapsed_ms = Date.now() - started;
      try {
        var utm = {};
        new URLSearchParams(location.search).forEach(function (v, k) { if (/^utm_|^gclid|^fbclid/.test(k)) utm[k] = v; });
        data.utm = utm;
      } catch (err) { /* ignore */ }
      var btn = form.querySelector('button[type=submit]');
      if (btn) { btn.disabled = true; btn.dataset.label = btn.textContent; btn.textContent = 'Sending…'; }
      /* A form can name its own destination: Over to Flo enquiries go to the
         Over to Flo app, everything else to the delivery dashboard. Only an
         https address written into the page by the build is used. */
      var dest = form.getAttribute('data-intake');
      if (!dest || !/^https:\/\//.test(dest)) dest = INTAKE_URL;
      fetch(dest, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function () {
          var done = document.createElement('div');
          done.className = 'ai-form-done';
          done.innerHTML = '<div class="tick"><svg viewBox="0 0 24 24"><path d="m5 12 5 5L19 7"/></svg></div>' +
            '<h3>Thank you, that has landed with us.</h3>' +
            '<p class="ai-form-sub">We reply to every enquiry within one working day. If it is urgent, ' +
            '<a href="' + (form.getAttribute('data-book') || '/book-a-meeting/') + '" style="color:var(--purple);font-weight:600">book a slot in the diary</a> now.</p>';
          form.replaceWith(done);
          try { if (window.dataLayer) window.dataLayer.push({ event: 'revio_enquiry', form_id: data.form_id }); } catch (err) { /* ignore */ }
          try { if (window.gtag) window.gtag('event', 'generate_lead', { form_id: data.form_id }); } catch (err) { /* ignore */ }
        })
        .catch(function () {
          if (btn) { btn.disabled = false; btn.textContent = btn.dataset.label; }
          if (status) {
            status.className = 'ai-form-status err';
            var mailTo = document.body.classList.contains('cd-page') ? 'hello@overtoflo.ai' : 'grow@revio.agency';   /* Over to Flo pages never show a revio.agency address */
            status.innerHTML = 'That did not send. Email us at <a href="mailto:' + mailTo + '" style="font-weight:600">' + mailTo + '</a> and we will pick it up.';
          }
        });
    });
  });

  /* ---------- ROI calculator ---------- */
  var calc = document.getElementById('roi-calc');
  if (calc) {
    var $ = function (id) { return calc.querySelector('#' + id); };
    var fmt = function (n) { return '£' + Math.round(n).toLocaleString('en-GB'); };
    var ins = {
      people: $('c-people'), hours: $('c-hours'), rate: $('c-rate'), share: $('c-share'),
      enq: $('c-enq'), missed: $('c-missed'), value: $('c-value'), close: $('c-close'),
    };
    var outs = {
      annual: $('o-annual'), monthly: $('o-monthly'), hours: $('o-hours'), revenue: $('o-revenue'),
      payback: $('o-payback'), fit: $('o-fit'), fitText: $('o-fit-text'), fitLink: $('o-fit-link'),
      bAdmin: $('b-admin'), bAI: $('b-ai'), bAdminV: $('b-admin-v'), bAIV: $('b-ai-v'),
      bMissed: $('b-missed'), bMissedV: $('b-missed-v'), bWon: $('b-won'), bWonV: $('b-won-v'),
    };
    function num(el) { return parseFloat(el.value) || 0; }
    function run() {
      var people = num(ins.people), hours = num(ins.hours), rate = num(ins.rate), share = num(ins.share) / 100;
      var enq = num(ins.enq), missed = num(ins.missed) / 100, value = num(ins.value), close = num(ins.close) / 100;
      /* labour: hours a week on repetitive work × the share AI can take × loaded hourly cost */
      var weeklyHoursBack = people * hours * share;
      var labourAnnual = weeklyHoursBack * rate * 46;
      /* revenue: enquiries missed or answered late × a recovery of 60% × close rate × value */
      var recovered = enq * missed * 0.6;
      var revenueAnnual = recovered * close * value * 12;
      var annual = labourAnnual + revenueAnnual;
      var monthly = annual / 12;
      /* fit + payback against the published ladder */
      var buildCost, buildLabel, buildHref;
      if (annual < 12000) { buildCost = 1500; buildLabel = 'AI Opportunity Audit'; buildHref = '/ai-opportunity-audit/'; }
      else if (annual < 40000) { buildCost = 4500; buildLabel = 'one agent or automation (from £4,500)'; buildHref = '/ai-implementation/'; }
      else if (annual < 110000) { buildCost = 12000; buildLabel = 'a connected build (£12,000) or the Advisor tier of an Embedded AI Lead'; buildHref = '/embedded-ai-lead/'; }
      else { buildCost = 6500 * 6; buildLabel = 'an Embedded AI Lead at the Operating Lead tier (£6,500 a month)'; buildHref = '/embedded-ai-lead/'; }
      var payback = monthly > 0 ? buildCost / monthly : Infinity;
      outs.annual.textContent = fmt(annual);
      outs.monthly.textContent = fmt(monthly) + ' a month';
      outs.hours.textContent = Math.round(weeklyHoursBack).toLocaleString('en-GB') + ' hrs';
      outs.revenue.textContent = fmt(revenueAnnual);
      outs.payback.textContent = !isFinite(payback) ? '—' : payback < 1 ? 'Under a month' : Math.round(payback * 10) / 10 + ' months';
      outs.fit.textContent = buildLabel.charAt(0).toUpperCase() + buildLabel.slice(1);
      outs.fitText.textContent = annual < 12000
        ? 'At this size the audit alone is usually the right spend: two weeks, and a written answer on whether any build is worth it.'
        : 'Based on the published ladder. The audit comes first either way and its fee is credited against the build.';
      outs.fitLink.setAttribute('href', buildHref);
      /* bars */
      var adminNow = people * hours * rate * 46;
      var max = Math.max(adminNow, 1);
      outs.bAdmin.style.width = '100%'; outs.bAdminV.textContent = fmt(adminNow);
      outs.bAI.style.width = Math.min(100, labourAnnual / max * 100) + '%'; outs.bAIV.textContent = fmt(labourAnnual);
      var missedNow = enq * missed * close * value * 12;
      var max2 = Math.max(missedNow, 1);
      outs.bMissed.style.width = '100%'; outs.bMissedV.textContent = fmt(missedNow);
      outs.bWon.style.width = Math.min(100, revenueAnnual / max2 * 100) + '%'; outs.bWonV.textContent = fmt(revenueAnnual);
      /* live labels */
      calc.querySelectorAll('output[for]').forEach(function (o) {
        var src = $(o.getAttribute('for'));
        if (!src) return;
        var v = num(src);
        var kind = o.getAttribute('data-kind');
        o.textContent = kind === 'money' ? fmt(v) : kind === 'pct' ? v + '%' : kind === 'hrs' ? v + ' hrs' : v.toLocaleString('en-GB');
      });
      /* carry the numbers into the enquiry form, if it is on the page */
      var carry = document.getElementById('calc-carry');
      if (carry) carry.value = 'Calculator: ' + fmt(annual) + ' a year (' + Math.round(weeklyHoursBack) + ' hrs/wk back, ' + fmt(revenueAnnual) + ' revenue). Fit: ' + buildLabel + '.';
    }
    Object.keys(ins).forEach(function (k) { if (ins[k]) ins[k].addEventListener('input', run); });
    run();
  }

  /* ---------- Listen to Flo ---------- */
  /* One play/pause button under the avatar. The file is only fetched when
     someone presses play. */
  Array.prototype.forEach.call(document.querySelectorAll('.flo-play[data-flo-audio]'), function (btn) {
    var audio = null;
    var label = btn.querySelector('.flo-play-label');
    var time = btn.querySelector('.flo-play-time');
    var bar = btn.querySelector('.flo-play-bar i');
    var total = time ? time.textContent : '';
    function mmss(n) { n = Math.max(0, Math.floor(n)); return Math.floor(n / 60) + ':' + ('0' + (n % 60)).slice(-2); }
    function show(playing) {
      btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
      if (label) label.textContent = label.getAttribute(playing ? 'data-pause' : 'data-play');
    }
    function reset() { show(false); if (bar) bar.style.width = '0'; if (time) time.textContent = total; }
    btn.addEventListener('click', function () {
      if (!audio) {
        audio = new Audio(btn.getAttribute('data-flo-audio'));
        audio.preload = 'auto';
        audio.addEventListener('timeupdate', function () {
          if (!audio.duration) return;
          if (bar) bar.style.width = (100 * audio.currentTime / audio.duration) + '%';
          if (time) time.textContent = mmss(audio.duration - audio.currentTime);
        });
        audio.addEventListener('ended', function () { audio.currentTime = 0; reset(); });
        audio.addEventListener('pause', function () { show(false); });
        audio.addEventListener('play', function () { show(true); });
        audio.addEventListener('error', function () { reset(); if (label) label.textContent = 'Audio unavailable'; });
      }
      if (audio.paused) { var p = audio.play(); if (p && p.catch) p.catch(function () { reset(); }); }
      else audio.pause();
    });
  });

  /* ---------- Over to Flo pricing: how you pay + currency ---------- */
  var prRoot = document.getElementById('pr-root');
  var prDataEl = document.getElementById('pr-data');
  if (prRoot && prDataEl) {
    var prData = null;
    try { prData = JSON.parse(prDataEl.textContent); } catch (e) { prData = null; }
    if (prData) {
      var prFmt = function (n) {
        var str = n % 1 === 0 ? String(n) : n.toFixed(2);
        var parts = str.split('.');
        return parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (parts[1] ? '.' + parts[1] : '');
      };
      var prPay = function (m, t) { return t === 'quarter' ? Math.floor(m * 27 / 10) : t === 'year' ? m * 10 : m; };
      var prMonths = function (t) { return t === 'quarter' ? 3 : t === 'year' ? 12 : 1; };
      var prById = function (list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; };
      var prItems = {};
      prData.agents.concat(prData.bundles).forEach(function (x) { prItems[x.key] = x; });
      var prState = { term: prData.terms[0].id, cur: prData.currencies[0].id };
      try {
        var prT = localStorage.getItem('otf-pay'), prC = localStorage.getItem('otf-cur');
        if (prT && prById(prData.terms, prT)) prState.term = prT;
        if (prC && prById(prData.currencies, prC)) prState.cur = prC;
      } catch (e) { /* storage blocked: keep the defaults */ }
      var prRender = function (announce) {
        var cur = prById(prData.currencies, prState.cur), term = prById(prData.terms, prState.term);
        Array.prototype.forEach.call(prRoot.querySelectorAll('[data-k]'), function (el) {
          var it = prItems[el.getAttribute('data-k')];
          if (!it) return;
          var p = prPay(it.price[cur.id], term.id);
          el.querySelector('.pr-amt').textContent = cur.sym + prFmt(p);
          el.querySelector('.pr-per').textContent = term.per;
          el.querySelector('.pr-eq').textContent = term.id === 'month' ? '' : 'That is ' + cur.sym + prFmt(Math.round(p / prMonths(term.id) * 100) / 100) + ' a month.';
        });
        var ex = prRoot.querySelector('[data-extra]');
        if (ex) ex.textContent = cur.sym + prFmt(prData.extra[cur.id]);
        Array.prototype.forEach.call(prRoot.querySelectorAll('.pr-btn'), function (b) {
          var on = b.getAttribute('data-term') ? b.getAttribute('data-term') === term.id : b.getAttribute('data-cur') === cur.id;
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        var status = document.getElementById('pr-status');
        if (status) status.textContent = announce ? 'Showing prices in ' + cur.sym + ', paid ' + term.label.toLowerCase() + '.' : '';
      };
      prRoot.classList.add('pr-js');
      prRoot.addEventListener('click', function (e) {
        var b = e.target.closest ? e.target.closest('.pr-btn') : null;
        if (!b) return;
        if (b.getAttribute('data-term')) prState.term = b.getAttribute('data-term');
        else if (b.getAttribute('data-cur')) prState.cur = b.getAttribute('data-cur');
        try { localStorage.setItem('otf-pay', prState.term); localStorage.setItem('otf-cur', prState.cur); } catch (err) { /* storage blocked */ }
        prRender(true);
      });
      prRender(false);
    }
  }

  /* ---------- jobs in tabs (build/blocks/tasks.js) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-tabs]'), function (box) {
    var bar = box.querySelector('.tk-tabs'), tabs = [].slice.call(bar.children), panels = tabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var show = function (n, focus) {
      tabs.forEach(function (t, i) { var on = i === n; t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1; panels[i].hidden = !on; });
      if (focus) tabs[n].focus();
    };
    bar.setAttribute('role', 'tablist'); bar.hidden = false; box.classList.add('tk-on');
    tabs.forEach(function (t, i) {
      t.setAttribute('role', 'tab'); panels[i].setAttribute('role', 'tabpanel'); panels[i].setAttribute('aria-labelledby', t.id);
      t.addEventListener('click', function () { show(i); });
      t.addEventListener('keydown', function (e) {
        var to = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
        if (to !== null) { e.preventDefault(); show((to + tabs.length) % tabs.length, true); }
      });
    });
    show(0);
  });

  /* ---------- booking embed ---------- */
  var book = document.querySelector('.ai-book[data-src]:not([data-own])');
  if (book) {
    var src = book.getAttribute('data-src');
    if (src && /^https:\/\//.test(src)) {
      var f = document.createElement('iframe');
      f.src = src; f.title = 'Book a meeting with Revio'; f.loading = 'lazy';
      f.setAttribute('allow', 'clipboard-write');
      book.innerHTML = ''; book.appendChild(f);
    }
  }

  /* ---------- each employee does their job once (Rob, 30 Dec 2026) ----------
     Over to Flo site: a picture of an employee (/img/agents/<name>.webp or its
     -m copy, and /img/flo/flo.webp) has a short move, /img/moves/<name>.avif:
     Flo presses the watch, Bella takes a call and so on. It plays once, the
     first time the face is properly in view, and stops on the still picture. A
     mouse over the face plays it again. In a slider (.hs) it starts again each
     time the face comes back (Rob, 30 Dec). The small round -s faces stay still, as
     does everything for people who ask for less motion or save data. A move that
     is missing or fails to load changes nothing. */
  var stillPlease = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var saving = navigator.connection && navigator.connection.saveData;
  if (!stillPlease && !saving && typeof IntersectionObserver === 'function' && window.fetch && window.URL && URL.createObjectURL) {
    var FACE = /^(.*\/img\/)(?:agents|flo)\/([a-z]+)(?:-m)?\.webp(?:\?.*)?$/;
    var MOVES = { flo: 2350, bella: 3150, iris: 2700, poppy: 2600, ellie: 2650, skye: 2300, bill: 2800, rev: 2500, paige: 2500, finn: 2900, tally: 2950, lex: 2850 }; // how long each one lasts, in milliseconds
    var files = {}, nextStart = 0;
    var move = function (name, base) { // the file, fetched once
      if (!files[name]) files[name] = fetch(base + 'moves/' + name + '.avif?v=6').then(function (r) { if (!r.ok) throw new Error('no move'); return r.arrayBuffer(); })
        .then(function (b) { return new Blob([b], { type: 'image/avif' }); });
      return files[name];
    };
    var play = function (img) {
      var f = img.__flo;
      if (!f || f.busy || !img.isConnected || document.hidden) return;
      f.busy = true;
      var turn = f.turn; // a later turn means it slid away meanwhile
      // Several in view at once start one after another, not all together.
      var now = Date.now(), at = Math.max(now, nextStart); nextStart = at + 450;
      move(f.name, f.base).then(function (blob) {
        setTimeout(function () {
          if (turn !== f.turn) return;
          if (!img.isConnected || img.getAttribute('src') !== f.still) { f.busy = false; return; }
          var url = URL.createObjectURL(blob), pre = new Image(); // a fresh address plays from the start
          var over = false;
          var end = function () {
            if (over) return;
            over = true;
            if (img.getAttribute('src') === url) img.setAttribute('src', f.still);
            URL.revokeObjectURL(url);
            if (turn === f.turn) { f.busy = false; f.end = null; }
          };
          f.end = end;
          pre.onload = function () { if (over) return; if (img.getAttribute('src') !== f.still) { end(); return; } img.setAttribute('src', url); setTimeout(end, MOVES[f.name] + 250); };
          pre.onerror = end;
          pre.src = url;
        }, Math.max(0, at - Date.now()));
      }, function () { if (turn === f.turn) f.busy = false; });
    };
    var rest = function (f) { // slid away: back to the still picture, ready to start again
      var end = f.end;
      f.turn++; f.busy = false; f.end = null;
      if (end) end();
    };
    var inView = new IntersectionObserver(function (list) {
      list.forEach(function (e) {
        var img = e.target, f = img.__flo;
        clearTimeout(f.wait);
        if (!e.isIntersecting) { if (f.slider) rest(f); return; }
        // In view for a moment, not just scrolled past.
        f.wait = setTimeout(function () {
          if (document.hidden || getComputedStyle(img).visibility === 'hidden') { f.wait = setTimeout(function () { inView.unobserve(img); inView.observe(img); }, 1500); return; }
          if (!f.slider) inView.unobserve(img);
          play(img);
        }, 350);
      });
    }, { threshold: 0.6 });
    var watch = function (img) {
      if (img.__flo) return;
      var m = FACE.exec(img.getAttribute('src') || '');
      if (!m || !MOVES[m[2]]) return;
      img.__flo = { name: m[2], base: m[1], still: img.getAttribute('src'), busy: false, turn: 0, end: null, slider: Boolean(img.closest('.hs')) };
      inView.observe(img);
      (img.closest('a, li, figure') || img).addEventListener('mouseenter', function () { play(img); });
    };
    var scan = function (root) {
      if (root.tagName === 'IMG') { watch(root); return; }
      if (root.querySelectorAll) Array.prototype.forEach.call(root.querySelectorAll('img'), watch);
    };
    scan(document);
    /* The menu and drawer are drawn by partials.js and can arrive later. */
    if (typeof MutationObserver === 'function') {
      new MutationObserver(function (changes) {
        changes.forEach(function (c) { Array.prototype.forEach.call(c.addedNodes, function (nd) { if (nd.nodeType === 1) scan(nd); }); });
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
})();
