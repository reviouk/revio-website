/* Our own demo calendar on the Over to Flo booking page (29 Dec 2026).
 * It asks the app for free times, books one, and moves or cancels it from the
 * private link in the visitor's email. If the app cannot offer times, our own
 * form asks which times suit instead. Everything goes in as text, never as HTML. */
(function () {
  'use strict';
  var box = document.querySelector('.ai-book[data-own]');
  if (!box || !window.fetch) return;
  var API = box.getAttribute('data-own');
  var MAIL = 'hello@overtoflo.ai';
  var zone = 'Europe/London';
  try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone || zone; } catch (e) { /* UK time */ }
  var zoneName = zone === 'Europe/London' ? 'UK time' : zone.replace(/_/g, ' ').replace(/.*\//, '') + ' time';
  var state = { days: {}, order: [], day: null, month: null, start: null, booking: null, moving: false };
  var typed = { how: 'teams' };
  /* Counted in Google Analytics when the visitor has accepted (consent.js). Only the form's name. */
  function counted(form) { if (window.floEvent) window.floEvent('generate_lead', { form: form }); }

  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === false || v == null) return;
      if (k === 'class') el.className = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'hidden') el[k] = v;
      else el.setAttribute(k, v === true ? '' : String(v));
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { add(el, x); }); return; }
    el.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
  }
  function show(name) {
    var pane = h('div', { class: 'bk bk-' + name });
    for (var i = 1; i < arguments.length; i++) add(pane, arguments[i]);
    box.textContent = ''; box.appendChild(pane);
    return pane;
  }
  function focusOn(el) { if (el) { el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); var r = box.getBoundingClientRect(); if (r.top < 70 || r.top > window.innerHeight * 0.6) window.scrollTo({ top: window.pageYOffset + r.top - 110 }); } }

  function call(what, body) {
    return fetch(API + '/' + what, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {}) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (d) {
        if (!r.ok) { var e = new Error(d.error || 'Something went wrong. Please try again.'); e.status = r.status; e.code = d.code; throw e; }
        return d;
      });
    }, function () { throw new Error('We could not reach the diary. Check your connection and try again.'); });
  }

  // ---------------------------------------------------------------- dates
  function part(ms, opts) { return new Intl.DateTimeFormat('en-GB', Object.assign({ timeZone: zone }, opts)).format(new Date(ms)); }
  function dayKey(ms) {
    var o = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(ms)).forEach(function (p) { o[p.type] = p.value; });
    return o.year + '-' + o.month + '-' + o.day;
  }
  function clockTime(ms) { return part(ms, { hour: '2-digit', minute: '2-digit', hour12: false }); }
  function noon(key) { var p = key.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2], 12); }
  function sayKey(key, opts) { return new Intl.DateTimeFormat('en-GB', Object.assign({ timeZone: 'UTC' }, opts)).format(new Date(noon(key))).replace(',', ''); }
  function longDay(ms) { return part(ms, { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', ''); }
  function whole(ms) { return longDay(ms) + ' at ' + clockTime(ms); }

  function load() {
    return call('times').then(function (d) {
      state.days = {}; state.order = []; state.length = d.length;
      d.starts.forEach(function (s) {
        var ms = Date.parse(s), k = dayKey(ms);
        if (!state.days[k]) { state.days[k] = []; state.order.push(k); }
        state.days[k].push(ms);
      });
      if (!state.days[state.day]) state.day = state.order[0] || null;
      state.month = (state.day || dayKey(Date.now())).slice(0, 7);
    });
  }

  // ---------------------------------------------------------------- pick a time
  function months() { var out = []; state.order.forEach(function (k) { if (out.indexOf(k.slice(0, 7)) < 0) out.push(k.slice(0, 7)); }); return out; }
  function grid() {
    var y = +state.month.slice(0, 4), m = +state.month.slice(5, 7), all = months(), at = all.indexOf(state.month);
    var lead = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7, count = new Date(Date.UTC(y, m, 0)).getUTCDate(), today = dayKey(Date.now());
    var rows = [], row = [], i;
    for (i = 0; i < lead; i++) row.push(h('td'));
    for (i = 1; i <= count; i++) {
      var key = state.month + '-' + (i < 10 ? '0' : '') + i, free = state.days[key];
      row.push(h('td', null, free ? h('button', { type: 'button', 'data-day': key, class: 'bk-day' + (key === today ? ' bk-today' : ''), 'aria-pressed': key === state.day ? 'true' : 'false',
        'aria-label': sayKey(key, { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + free.length + (free.length === 1 ? ' time free' : ' times free'), onclick: pickDay }, i)
        : h('span', { class: 'bk-day bk-none' + (key === today ? ' bk-today' : '') }, i)));
      if (row.length === 7) { rows.push(h('tr', null, row)); row = []; }
    }
    if (row.length) { while (row.length < 7) row.push(h('td')); rows.push(h('tr', null, row)); }
    function turn(by, label, sign) {
      return h('button', { type: 'button', class: 'bk-turn', 'aria-label': label, disabled: !all[at + by], onclick: function () {
        state.month = all[at + by]; state.day = state.order.filter(function (k) { return k.slice(0, 7) === state.month; })[0];
        drawPick(); var again = box.querySelector('.bk-turn[aria-label="' + label + '"]'); (again.disabled ? box.querySelector('.bk-turn:not([disabled])') : again).focus();
      } }, h('span', { 'aria-hidden': 'true' }, sign));
    }
    return h('div', { class: 'bk-month' },
      h('div', { class: 'bk-head' }, h('h3', { id: 'bk-month' }, sayKey(state.month + '-01', { month: 'long', year: 'numeric' })), h('div', null, turn(-1, 'Previous month', '\u2190'), turn(1, 'Next month', '\u2192'))),
      h('table', { 'aria-labelledby': 'bk-month' }, h('thead', null, h('tr', null, ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(function (d) {
        return h('th', { scope: 'col', abbr: d }, d.slice(0, 3)); }))), h('tbody', null, rows)));
  }
  function pickDay() {
    state.day = this.getAttribute('data-day'); drawPick();
    box.querySelector('[data-day="' + state.day + '"]').focus();
    var t = box.querySelector('.bk-times');
    if (t && window.innerWidth < 760 && t.getBoundingClientRect().bottom > window.innerHeight) t.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  function times() {
    var list = state.days[state.day] || [], late = list.filter(function (ms) { return +clockTime(ms).slice(0, 2) >= 12; }), early = list.filter(function (ms) { return late.indexOf(ms) < 0; });
    function group(name, some) {
      return some.length ? [h('h4', null, name), h('ul', null, some.map(function (ms) {
        return h('li', null, h('button', { type: 'button', class: 'bk-time', 'aria-label': whole(ms), onclick: function () { state.start = ms; if (state.moving) drawMove(); else drawForm(); } }, clockTime(ms)));
      }))] : null;
    }
    return h('div', { class: 'bk-times' }, h('h3', { 'aria-live': 'polite' }, sayKey(state.day, { weekday: 'long', day: 'numeric', month: 'long' })), group('Morning', early), group('Afternoon', late),
      h('p', { class: 'bk-zone' }, state.length + ' minutes. Times are in ' + zoneName + '.'));
  }
  function drawPick(message) {
    if (!state.order.length) {
      return show('empty', h('h3', null, 'The diary is full just now.'), h('p', null, 'Email ', h('a', { href: 'mailto:' + MAIL }, MAIL), ' with two or three times that suit you and we will fit you in.'), state.moving ? back('Keep my time', drawBooking) : null);
    }
    show('pick', message ? h('p', { class: 'bk-warn', role: 'alert' }, message) : null,
      state.moving ? h('p', { class: 'bk-moving' }, 'Your demo is on ' + whole(Date.parse(state.booking.start)) + '. Pick the new time.') : null,
      h('div', { class: 'bk-two' }, grid(), times()), state.moving ? back('Keep my time', drawBooking) : null);
  }
  function back(label, fn) { return h('button', { type: 'button', class: 'bk-link', onclick: fn }, label); }
  function again(message) { return load().then(function () { state.start = null; drawPick(message); focusOn(box.querySelector('.bk-warn')); }); }

  // ---------------------------------------------------------------- your details
  function field(name, label, attrs, hint) {
    var id = 'bk-' + name, tag = attrs.rows ? 'textarea' : 'input';
    return h('div', { class: 'bk-field' + (attrs.wide ? ' bk-wide' : ''), 'data-for': name }, h('label', { for: id }, label, attrs.required ? null : h('span', null, ' (if you like)')),
      h(tag, Object.assign({ id: id, name: name, value: typed[name] || '', oninput: function () { typed[name] = this.value; } }, attrs, { wide: null })), hint ? h('p', { class: 'bk-hint' }, hint) : null);
  }
  function drawForm(message) {
    var note = h('p', { class: 'bk-warn', role: 'alert', hidden: !message }, message || '');
    var go = h('button', { type: 'submit', class: 'btn btn-purple' }, 'Book the demo');
    var phone = h('div', { class: 'bk-slot' });
    function drawPhone() { phone.textContent = ''; add(phone, typed.how === 'phone' ? field('phone', 'Number to ring', { type: 'tel', autocomplete: 'tel', required: true, maxlength: 30 }) : field('phone', 'Phone number', { type: 'tel', autocomplete: 'tel', maxlength: 30 })); }
    function way(value, label) {
      return h('label', { class: 'bk-way' }, h('input', { type: 'radio', name: 'how', value: value, checked: typed.how === value, onchange: function () { typed.how = value; drawPhone(); } }), h('span', null, label));
    }
    var trap = h('input', { type: 'text', name: 'website_url', tabindex: '-1', autocomplete: 'off' });
    var form = h('form', { class: 'bk-form', onsubmit: function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      go.disabled = true; go.textContent = 'Booking...'; note.hidden = true;
      call('book', { start: new Date(state.start).toISOString(), name: typed.name, email: typed.email, company: typed.company, phone: typed.phone, about: typed.about, how: typed.how, tz: zone, website_url: trap.value })
        .then(function (b) { state.booking = b; counted('demo_booking'); drawBooking('booked'); })
        .catch(function (err) {
          if (err.code === 'gone') return again(err.message).catch(function () { drawForm(err.message); });
          go.disabled = false; go.textContent = 'Book the demo'; note.textContent = err.message; note.hidden = false; note.scrollIntoView({ block: 'nearest' });
        });
    } },
    field('name', 'Your name', { type: 'text', autocomplete: 'name', required: true, maxlength: 80 }), field('email', 'Email', { type: 'email', autocomplete: 'email', required: true, maxlength: 200 }),
    h('fieldset', { class: 'bk-wide' }, h('legend', null, 'How shall we meet?'), h('div', { class: 'bk-ways' }, way('teams', 'Microsoft Teams'), way('phone', 'Phone call'))),
    phone, field('company', 'Business name', { type: 'text', autocomplete: 'organization', maxlength: 120 }),
    field('about', 'What would you like to see?', { rows: 3, maxlength: 1000, wide: true }),
    h('div', { class: 'bk-trap', 'aria-hidden': 'true' }, trap),
    h('div', { class: 'bk-wide' }, note, h('div', { class: 'bk-acts' }, go, back('Pick another time', function () { drawPick(); focusOn(box.querySelector('.bk-times h3')); })),
      h('p', { class: 'bk-hint' }, 'We use these details to run your demo and reply to you. ', h('a', { href: '/privacy/' }, 'Privacy'), '.')));
    drawPhone();
    var title = h('h3', { class: 'bk-chosen' }, whole(state.start));
    show('details', title, h('p', { class: 'bk-zone' }, state.length + ' minutes, ' + zoneName + '.'), form);
    focusOn(title);
  }

  // ---------------------------------------------------------------- the booking
  function drawBooking(word) {
    var b = state.booking, ms = Date.parse(b.start), title;
    if (typeof word !== 'string') word = '';
    state.moving = false;
    if (b.status === 'cancelled') {
      title = h('h3', null, 'Your demo is cancelled.');
      show('done', title, h('p', null, 'We have sent you an email to confirm. You are welcome back whenever it suits you.'), h('button', { type: 'button', class: 'btn btn-purple', onclick: fresh }, 'Pick another time'));
      return focusOn(title);
    }
    title = h('h3', null, b.past ? 'This demo has been and gone.' : word === 'moved' ? 'Your demo has moved.' : word === 'booked' ? 'You\u2019re booked in.' : 'Your demo');
    show('done', title, h('p', { class: 'bk-chosen' }, whole(ms)), h('p', { class: 'bk-zone' }, zoneName),
      b.past ? h('button', { type: 'button', class: 'btn btn-purple', onclick: fresh }, 'Pick another time') : [
        h('p', null, (b.how === 'phone' ? 'We will ring you.' : 'We will meet on Microsoft Teams.') + (word ? ' The details are in your email, with a file that adds it to your calendar.' : '')),
        h('div', { class: 'bk-acts' }, b.how === 'teams' && /^https:\/\//.test(b.join_url || '') && !word ? h('a', { class: 'btn btn-purple', href: b.join_url, rel: 'noopener' }, 'Join on Teams') : null,
          b.can_move ? back('Move it', function () { state.moving = true; load().then(function () { drawPick(); focusOn(box.querySelector('.bk-moving') || box.querySelector('h3')); }).catch(trouble); }) : null, back('Cancel it', drawCancel))]);
    focusOn(title);
  }
  function trouble(err) { state.moving = false; drawBooking(); add(box.firstChild, h('p', { class: 'bk-warn', role: 'alert' }, err.message)); }
  function yesNo(titleText, detail, yes, run) {
    var title = h('h3', null, titleText), note = h('p', { class: 'bk-warn', role: 'alert', hidden: true });
    var go = h('button', { type: 'button', class: 'btn btn-purple', onclick: function () {
      go.disabled = true; note.hidden = true;
      run().catch(function (err) { if (err.code === 'gone') return again(err.message); go.disabled = false; note.textContent = err.message; note.hidden = false; });
    } }, yes);
    show('done', title, h('p', { class: 'bk-chosen' }, detail), note, h('div', { class: 'bk-acts' }, go, back('Keep my time', drawBooking)));
    focusOn(title);
  }
  function drawMove() {
    yesNo('Move your demo?', whole(state.start), 'Move it', function () { return call('move', { token: state.booking.token, start: new Date(state.start).toISOString() }).then(function (b) { state.booking = b; drawBooking('moved'); }); });
  }
  function drawCancel() {
    yesNo('Cancel your demo?', whole(Date.parse(state.booking.start)), 'Cancel the demo', function () { return call('cancel', { token: state.booking.token }).then(function (b) { state.booking = b; drawBooking(); }); });
  }

  // ---------------------------------------------------------------- start
  /* No diary to offer: our own form, straight into our own CRM. */
  function spare() {
    var title = h('h3', null, 'Tell us when suits you.');
    var note = h('p', { class: 'bk-warn', role: 'alert', hidden: true });
    var go = h('button', { type: 'submit', class: 'btn btn-purple' }, 'Send');
    var trap = h('input', { type: 'text', name: 'website_url', tabindex: '-1', autocomplete: 'off' });
    var form = h('form', { class: 'bk-form', onsubmit: function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      go.disabled = true; go.textContent = 'Sending...'; note.hidden = true;
      send({ form_id: 'demo', contact_name: typed.name, contact_email: typed.email, company_name: typed.company, phone: typed.phone,
        main_problem: 'Times that suit: ' + typed.when + (typed.about ? '\n\nWhat they would like to see: ' + typed.about : ''),
        page: location.origin + location.pathname, website_url: trap.value })
        .then(function () {
          counted('demo_times');
          var thanks = h('h3', null, 'Thank you. We have your times.');
          show('done', thanks, h('p', null, 'We will reply by email to agree one.'));
          focusOn(thanks);
        })
        .catch(function (err) {
          go.disabled = false; go.textContent = 'Send'; note.textContent = err.message; note.hidden = false; note.scrollIntoView({ block: 'nearest' });
        });
    } },
    field('name', 'Your name', { type: 'text', autocomplete: 'name', required: true, maxlength: 80 }), field('email', 'Email', { type: 'email', autocomplete: 'email', required: true, maxlength: 200 }),
    field('company', 'Business name', { type: 'text', autocomplete: 'organization', maxlength: 120 }), field('phone', 'Phone number', { type: 'tel', autocomplete: 'tel', maxlength: 30 }),
    field('when', 'Days and times that suit you', { rows: 2, required: true, maxlength: 500, wide: true, placeholder: 'For example, Tuesday or Wednesday morning' }),
    field('about', 'What would you like to see?', { rows: 3, maxlength: 1000, wide: true }),
    h('div', { class: 'bk-trap', 'aria-hidden': 'true' }, trap),
    h('div', { class: 'bk-wide' }, note, h('div', { class: 'bk-acts' }, go),
      h('p', { class: 'bk-hint' }, 'We use these details to arrange your demo and reply to you. ', h('a', { href: '/privacy/' }, 'Privacy'), '.')));
    show('ask', title, form);
  }
  function send(body) {
    return fetch(API.replace(/\/demos$/, '/enquiries'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) {
      if (r.ok) return null;
      throw new Error(r.status === 429 ? 'That is a lot of tries. Please wait a while, or email ' + MAIL + '.' : 'That did not send. Please check your email address and try again, or write to ' + MAIL + '.');
    }, function () { throw new Error('We could not send that. Check your connection and try again.'); });
  }
  function fresh() {
    state.booking = null; state.moving = false;
    if (location.hash.indexOf('#demo=') === 0) history.replaceState(null, '', location.pathname + '#diary');
    show('empty', h('p', { role: 'status' }, 'Finding free times...'));
    load().then(function () { drawPick(); }).catch(spare);
  }
  function start() {
    var mine = /^#demo=([\w.-]{40,200})$/.exec(location.hash);
    if (!mine) return fresh();
    show('empty', h('p', { role: 'status' }, 'Finding your demo...'));
    call('look', { token: mine[1] }).then(function (b) { state.booking = b; drawBooking(); }).catch(function (err) {
      show('empty', h('h3', null, 'We could not open that booking.'), h('p', null, err.status === 404 ? 'The link may be incomplete. Try it again from your email, or write to ' : err.message + ' You can also write to ', h('a', { href: 'mailto:' + MAIL }, MAIL), '.'), back('Pick a new time', fresh));
      box.scrollIntoView({ block: 'center' });
    });
  }
  window.addEventListener('hashchange', function () { if (location.hash.indexOf('#demo=') === 0) start(); });
  start();
})();
