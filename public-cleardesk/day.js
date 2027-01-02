/* "Watch your AI team work" (build/blocks/day.js). Nothing is stored or sent, nothing plays
   sound and nothing moves on by itself. */
(function () {
  'use strict';
  var root = document.querySelector('.dm');
  if (!root) return;
  root.classList.add('dm-on');
  var all = function (sel, el) { return Array.prototype.slice.call((el || root).querySelectorAll(sel)); };
  var one = function (sel, el) { return (el || root).querySelector(sel); };
  var scenes = all('.dm-s'), stops = all('[data-go]'), back = one('.dm-back'), next = one('.dm-next'), say = one('.dm-say');
  var last = scenes.length - 1, now = 0, seen = { 0: false }, state = {};

  /* Show the line whose key matches, hide the rest. */
  function line(el, key) { all('[data-o]', el).forEach(function (s) { s.hidden = s.getAttribute('data-o') !== key; }); }

  function summary() {
    var any = false;
    all('[data-k]').forEach(function (li) {
      var id = li.getAttribute('data-k'), st = state[id] || {};
      var key = st.pick != null ? String(st.pick) : st.ok ? 'a' + st.v : st.v ? 'c' + st.v : 'x';
      li.hidden = !(seen[id] || key !== 'x');
      any = any || !li.hidden;
      line(li, key);
    });
    one('.dm-empty').hidden = any;
  }

  function draw(scene) {
    var id = scene.getAttribute('data-id'), st = state[id] || { v: 0 };
    all('[data-pick]', scene).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-pick') === st.pick)); });
    all('[data-ver]', scene).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-ver') === st.v)); });
    var ok = one('[data-ok]', scene);
    if (ok) ok.setAttribute('aria-pressed', String(!!st.ok));
    scene.setAttribute('data-ver-now', st.v || 0);
    var res = one('.dm-res', scene);
    if (res) line(res, st.pick != null ? String(st.pick) : st.ok ? 'a' : st.v ? 'c' + st.v : '');
  }

  function go(i, told) {
    if (i < 0 || i > last) return;
    /* A scene counts once the visitor moves on from it or does something in it. */
    if (i !== now && now < last) seen[scenes[now].getAttribute('data-id')] = true;
    now = i;
    scenes.forEach(function (s, n) { s.classList.toggle('on', n === i); });
    stops.forEach(function (b, n) {
      if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.parentNode.classList.toggle('past', n < i);
    });
    var li = stops[i].parentNode, sun = one('.dm-sun');
    sun.style.setProperty('--x', li.style.getPropertyValue('--x'));
    sun.style.setProperty('--y', li.style.getPropertyValue('--y'));
    root.setAttribute('data-now', i);
    one('.dm-count span').textContent = i + 1;
    back.setAttribute('aria-disabled', String(i === 0));
    one('span', next).textContent = i < last ? stops[i + 1].getAttribute('data-next') : '';
    next.firstChild.textContent = i < last ? 'Next: ' : 'Play it again';
    if (i === last) summary();
    if (told) {
      say.textContent = 'Scene ' + (i + 1) + ' of ' + (last + 1) + ', ' + stops[i].getAttribute('data-time') + '. ' + stops[i].getAttribute('data-title');
      /* On a small screen, bring the top of the new scene back into view. */
      var stage = one('.dm-stage');
      if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }

  root.addEventListener('click', function (ev) {
    var b = ev.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-biz')) {
      root.setAttribute('data-biz', b.getAttribute('data-biz'));
      all('button[data-biz]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      return;
    }
    if (b.hasAttribute('data-go')) return go(+b.getAttribute('data-go'), true);
    if (b === back) return go(now - 1, true);
    if (b === next) {
      if (now < last) return go(now + 1, true);
      seen = {}; state = {};
      scenes.forEach(function (s) { draw(s); var o = one('[data-open]', s); if (o) { o.setAttribute('aria-expanded', 'false'); s.classList.remove('more'); } });
      return go(0, true);
    }
    var scene = b.closest('.dm-s');
    if (!scene) return;
    var id = scene.getAttribute('data-id'), st = state[id] || (state[id] = { v: 0 });
    seen[id] = true;
    if (b.hasAttribute('data-pick')) st.pick = +b.getAttribute('data-pick');
    else if (b.hasAttribute('data-ok')) st.ok = true;
    else if (b.hasAttribute('data-ver')) { st.v = +b.getAttribute('data-ver'); st.ok = false; }
    else if (b.hasAttribute('data-swap')) { st.v = st.v ? 0 : 1; st.ok = false; }
    else if (b.hasAttribute('data-open')) {
      var open = scene.classList.toggle('more');
      b.setAttribute('aria-expanded', String(open));
    }
    draw(scene);
  });

  /* On a phone the chat face would lie over the choices: it steps aside while the demo is where it sits. */
  if (window.IntersectionObserver) {
    new IntersectionObserver(function (en) {
      document.documentElement.classList.toggle('dm-play', en[en.length - 1].isIntersecting);
    }, { rootMargin: '-78% 0px 0px 0px' }).observe(one('.dm-stage'));
  }

  go(0, false);
})();
