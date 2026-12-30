"""Checks the cookie choice and Google Analytics on overtoflo.ai.

  python build/test-consent.py [screenshot folder]

Builds copies of the site in a temporary folder (one with a test ID, one with
no ID, and master to compare), hands them to Chrome from disk under
made-up .test names. Every other request is blocked, so Google is never called.
"""
import io, json, mimetypes, pathlib, re, shutil, subprocess, sys, tarfile, tempfile
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
ID = 'G-TEST123456'
SHOTS = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
PARTS = ['build', 'public', 'public-cleardesk']
FONTS = ('fonts.googleapis.com', 'fonts.gstatic.com')   # the site's typefaces, on every page before this change
# The chat button and its greeting, placed as the app's chat/widget.js places them.
CHAT = """var s=document.createElement('style');s.textContent='.otf-root{position:fixed;left:0;top:0;width:100%;height:100%;height:100dvh;pointer-events:none;z-index:2147483000}.otf-root>*{pointer-events:auto}.otf-btn{position:absolute;right:20px;bottom:20px;width:60px;height:60px;padding:0;border-radius:50%;background:#5862ff;border:0;color:#fff}';document.head.appendChild(s);var r=document.createElement('div');r.className='otf-root';var b=document.createElement('button');b.className='otf-btn';b.textContent='Chat';r.appendChild(b);document.body.appendChild(r);"""

# Buttons and links on the first screen that the card or bar lies over, and any
# the chat button lies over.
COVERED = """() => {
  const hit = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
  const out = { card: [], chat: [] };
  const card = document.querySelector('.cc-card'), chat = document.querySelector('.otf-btn');
  for (const el of document.querySelectorAll('a[href], button, input, select, textarea, summary')) {
    if (card.contains(el) || el.closest('.otf-root') || el.matches('.hs-slide')) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom <= 0 || r.top >= innerHeight || r.right <= 0 || r.left >= innerWidth) continue;
    const word = (el.textContent || el.getAttribute('aria-label') || el.tagName).trim().slice(0, 40);
    if (hit(r, card.getBoundingClientRect())) out.card.push(word + ' [' + el.tagName + '.' + el.className + ' y ' + Math.round(r.top) + '-' + Math.round(r.bottom) + ' x ' + Math.round(r.left) + '-' + Math.round(r.right) + ']');
    if (chat && hit(r, chat.getBoundingClientRect())) out.chat.push(word);
  }
  return out;
}"""

passed = 0


def check(ok, what):
    global passed
    if not ok:
        raise AssertionError(what)
    passed += 1
    print('ok  ', what)


def setting(folder, name, value):
    """Puts value in one setting of build/site.js, whatever it holds now."""
    site = folder / 'build' / 'site.js'
    text, found = re.subn(rb"\b%s: '[^'\r\n]*'" % name.encode(), lambda m: b"%s: '%s'" % (name.encode(), value.encode()), site.read_bytes())
    assert found == 1, f'build/site.js should set {name} once, found {found}'
    site.write_bytes(text)


def committed(name):
    text = (ROOT / 'build' / 'site.js').read_text(encoding='utf-8')
    return re.search(r"\b%s: '([^'\r\n]*)'" % name, text).group(1)


def build(folder, ga=None, date=None):
    """ga and date: None leaves the committed setting, '' switches it off."""
    if ga is not None:
        setting(folder, 'GA_ID', ga)
    if date is not None:
        setting(folder, 'GA_PRIVACY_DATE', date)
    return subprocess.run(['node', 'build/build.js'], cwd=folder, capture_output=True, text=True, encoding='utf-8')


def copy_tree(folder):
    for part in PARTS:
        shutil.copytree(ROOT / part, folder / part)
    return folder


def files(folder):
    out = {}
    for part in ('public', 'public-cleardesk'):
        for f in (folder / part).rglob('*'):
            if f.is_file() and f.name != 'sitemap.xml':   # its dates are the day of the build
                out[f.relative_to(folder).as_posix()] = re.sub(rb'\?v=\w+', b'?v=', f.read_bytes().replace(b'\r\n', b'\n'))
    return out


# The built sites, handed to Chrome straight from disk: no web server to run.
SITES = {}


def serve(folder, host):
    SITES[host] = folder
    return 'http://' + host


class Visit:
    """A fresh browser profile that records everything asked of any other site."""

    def __init__(self, browser, width=1280, init=None, height=800):
        self.context = browser.new_context(viewport={'width': width, 'height': height})
        self.away, self.errors = [], []
        if init:
            self.context.add_init_script(init)
        self.context.route('**/*', self.outside)
        self.page = self.context.new_page()
        self.page.on('pageerror', lambda e: self.errors.append(str(e)))

    def outside(self, route):
        url = route.request.url
        parts = urlsplit(url)
        folder = SITES.get(parts.hostname)
        if folder:
            f = folder / parts.path.lstrip('/')
            f = f / 'index.html' if f.is_dir() else f
            if not f.is_file():
                return route.fulfill(status=404, body='')
            return route.fulfill(path=f, content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
        self.away.append(url)
        if parts.hostname == 'app.overtoflo.ai' and parts.path.startswith(('/demos/', '/enquiries')):
            return self.diary(route, parts.path)
        if urlsplit(url).hostname == 'app.overtoflo.ai' and url.endswith('embed.js'):
            return route.fulfill(content_type='text/javascript', body=CHAT)
        route.abort()

    def diary(self, route, path):
        start = '2027-01-12T10:00:00.000Z'
        if path == '/demos/times' and getattr(self, 'no_diary', False):
            return route.fulfill(status=500, body='', headers={'access-control-allow-origin': '*'})
        answer = {'length': 30, 'starts': [start]} if path == '/demos/times' else {'status': 'booked', 'start': start, 'how': 'teams', 'token': 'x' * 40}
        route.fulfill(content_type='application/json', body=json.dumps(answer), headers={'access-control-allow-origin': '*'})

    def events(self):
        return [x[1:] for x in self.data() if x[0] == 'event']

    def book(self, base):
        self.go(base + '/book/')
        self.page.locator('.bk-time').first.click()
        self.page.fill('#bk-name', 'Pat Example')
        self.page.fill('#bk-email', 'pat@example.com')
        self.page.get_by_role('button', name='Book the demo').click()
        self.page.get_by_text('booked in').wait_for()

    def google(self):
        def is_google(u):
            host = urlsplit(u).hostname or ''
            return host not in FONTS and re.search(r'google|doubleclick|gstatic', host)
        return [u for u in self.away if is_google(u)]

    def go(self, url):
        self.page.goto(url)
        self.page.wait_for_timeout(300)

    def cookies(self):
        return [c['name'] for c in self.context.cookies()]

    def card(self):
        return self.page.locator('.cc-card')

    def data(self):
        return self.page.evaluate('() => (window.dataLayer || []).map(a => Array.from(a.length === undefined ? [a] : a))')

    def stored(self):
        return self.page.evaluate("() => localStorage.getItem('otf-consent')")


def old_cookies(visit, base):
    visit.context.add_cookies([{'name': n, 'value': '1', 'url': base} for n in ('_ga', '_ga_TEST123456', 'keep_me')])


def main():
    covered = []
    tmp = pathlib.Path(tempfile.mkdtemp(prefix='otf-consent-'))
    on = copy_tree(tmp / 'on')
    off = copy_tree(tmp / 'off')
    master = tmp / 'master'
    tar = subprocess.run(['git', 'archive', 'master'] + PARTS, cwd=ROOT, capture_output=True, check=True).stdout
    tarfile.open(fileobj=io.BytesIO(tar)).extractall(master, filter='data')

    # ---- the setting
    if b'GA_ID' not in (master / 'build' / 'site.js').read_bytes():
        settings = ((off, '', ''), (master, None, None), (on, ID, '4 January 2027'))
    else:   # master has the setting too: compare the two with it empty
        settings = ((off, '', ''), (master, '', ''), (on, ID, '4 January 2027'))
    for folder, ga, date in settings:
        r = build(folder, ga, date)
        check(r.returncode == 0 and '74 pages built' in r.stdout, f'{folder.name}: 74 pages built')
    bad = build(copy_tree(tmp / 'bad'), 'UA-12345')
    check(bad.returncode != 0 and 'not a measurement ID' in bad.stderr, 'a wrong ID stops the build')

    a, b = files(off), files(master)
    for k in ('public-cleardesk/consent.js', 'public-cleardesk/book.js'):   # book.js carries the enquiry event, which does nothing without an ID
        a.pop(k, None), b.pop(k, None)
    diff = sorted(k for k in set(a) | set(b) if a.get(k) != b.get(k))
    check(not diff, f'ID empty: every page is byte-identical to master {diff[:5]}')

    pages = {k: v for k, v in files(on).items() if k.endswith('.html')}
    cd = [k for k, v in pages.items() if b'cd-page' in v]
    check(cd and all(b'data-ga="%s"' % ID.encode() in pages[k] for k in cd), f'ID set: all {len(cd)} Over to Flo pages load consent.js')
    check(not any(b'consent.js' in v for k, v in pages.items() if k.startswith('public/')), 'ID set: revio.agency pages do not')
    a, b = files(on), b
    check(not [k for k in b if k.startswith('public/') and a.get(k) != b[k]], 'ID set: public/ is unchanged')

    base, base_off = serve(on / 'public-cleardesk', 'on.test'), serve(off / 'public-cleardesk', 'off.test')
    home = base + '/?utm_source=news&email=someone%40example.com&utm_content=a%40b.com#x'

    with sync_playwright() as p:
        browser = p.chromium.launch(channel='chrome')

        # ---- before a choice
        v = Visit(browser)
        v.go(home)
        check(v.card().is_visible(), 'first visit: the card shows')
        check(not v.google() and not v.cookies() and v.stored() is None, 'before a choice: nothing asked of Google, no cookie, nothing stored')
        check(v.page.evaluate('() => !window.gtag && !window.dataLayer'), 'before a choice: no gtag')
        check(v.page.evaluate('() => document.activeElement === document.body'), 'the card does not take focus')
        check(v.page.get_by_role('region', name='Cookie choices').count() == 1, 'the card is a labelled region')
        v.page.keyboard.press('Tab')
        reached = []
        for _ in range(4):
            reached.append(v.page.evaluate('() => document.activeElement.textContent'))
            v.page.keyboard.press('Tab')
        check({'Privacy page', 'Accept', 'Decline'} <= set(reached), f'keyboard reaches the card early {reached}')

        # ---- Decline
        old_cookies(v, base)
        v.page.get_by_role('button', name='Decline').click()
        check(v.card().count() == 0 and not v.google(), 'Decline: card gone, nothing asked of Google')
        check(v.cookies() == ['keep_me'], f'Decline removes the _ga cookies only {v.cookies()}')
        v.go(home)
        check(v.card().count() == 0 and not v.google() and json.loads(v.stored())['c'] == 'no', 'Decline is remembered')

        # ---- Cookie choices, then Accept
        link = v.page.get_by_role('button', name='Cookie choices')
        link.click()
        check(v.card().is_visible() and v.page.evaluate("() => document.activeElement.classList.contains('cc-card')"), 'Cookie choices reopens the card and moves to it')
        v.page.get_by_role('button', name='Accept').click()
        v.page.wait_for_timeout(300)
        check(v.page.evaluate("() => document.activeElement.classList.contains('cc-open')"), 'focus goes back to Cookie choices')
        want = f'https://www.googletagmanager.com/gtag/js?id={ID}'
        check(v.google() == [want], f'Accept: gtag.js asked for, once {v.google()}')
        d = v.data()
        check(d[0][:2] == ['consent', 'default'] and d[0][2] == {'ad_storage': 'denied', 'ad_user_data': 'denied', 'ad_personalization': 'denied', 'analytics_storage': 'granted'}, 'consent mode: adverts denied, analytics granted')
        config = next(x for x in d if x[0] == 'config')[2]
        check(config['allow_google_signals'] is False and config['allow_ad_personalization_signals'] is False, 'ads signals and personalisation off')
        sent = next(x for x in d if x[0] == 'set')[1]
        check(sent['page_location'] == base + '/?utm_source=news', f"page_location keeps utm only {sent['page_location']}")
        check('example.com' not in json.dumps(d, default=str), 'no email address in anything queued')
        v.page.evaluate("() => window.gtag('event', 'generate_lead', { form_id: 'x' })")
        check(v.data()[-1][:2] == ['event', 'generate_lead'], 'window.gtag takes the generate_lead event')

        v.away.clear()
        v.go(base + '/pricing/')
        check(v.card().count() == 0 and v.google() == [want], 'Accept is remembered on the next page')

        # ---- change of mind
        old_cookies(v, base)
        v.page.get_by_role('button', name='Cookie choices').click()
        v.page.get_by_role('button', name='Decline').click()
        check(v.cookies() == ['keep_me'] and v.page.evaluate(f"() => window['ga-disable-{ID}'] === true"), 'Decline after Accept: cookies removed, sending switched off')

        # ---- six months
        v.page.evaluate("() => localStorage.setItem('otf-consent', JSON.stringify({c:'yes', d:new Date(Date.now() - 200*864e5).toISOString()}))")
        v.away.clear()
        v.go(base + '/')
        check(v.card().is_visible() and not v.google(), 'after 6 months it asks again, and waits')
        check(not v.errors, f'no script errors {v.errors}')

        # ---- the site as it is committed, with its own ID and date
        live, date = committed('GA_ID'), committed('GA_PRIVACY_DATE')
        if live:
            check(bool(date), 'committed: the privacy date is set with the ID')
            as_is = copy_tree(tmp / 'as-is')
            r = build(as_is)
            check(r.returncode == 0 and '74 pages built' in r.stdout, 'committed: 74 pages built')
            real = serve(as_is / 'public-cleardesk', 'real.test')
            src = f'https://www.googletagmanager.com/gtag/js?id={live}'
            v = Visit(browser)
            v.go(real + '/')
            check(v.card().is_visible() and not v.google() and not v.cookies(), 'committed: before a choice, nothing asked of Google, no cookie')
            v.page.get_by_role('button', name='Decline').click()
            v.go(real + '/pricing/')
            check(not v.google() and not v.cookies(), 'committed: after Decline, nothing asked of Google, no cookie')
            v.page.get_by_role('button', name='Cookie choices').click()
            v.page.get_by_role('button', name='Accept').click()
            v.page.wait_for_timeout(300)
            check(v.google() == [src], f'committed: changed to Accept, the tag is asked for with {live} (blocked here) {v.google()}')
            v.go(real + '/privacy/')
            words = v.page.locator('main').inner_text()
            check(f'Last updated: {date}' in words and 'Google Analytics on our website' in words
                  and 'Website statistics from Google Analytics' in words, f'committed: privacy page says so, dated {date}')
            if SHOTS:
                SHOTS.mkdir(parents=True, exist_ok=True)
                for width, height in ((1440, 900), (390, 844)):
                    s = Visit(browser, width=width, height=height)
                    s.go(real + '/')
                    s.page.wait_for_timeout(1200)
                    s.page.screenshot(path=str(SHOTS / f'consent-{width}.png'))
                    s.page.get_by_role('button', name='Decline').click()
                    s.go(real + '/privacy/')
                    s.page.wait_for_timeout(800)
                    s.page.locator('#website-analytics').evaluate("e => e.scrollIntoView({behavior: 'instant'})")
                    s.page.evaluate("() => window.scrollBy({top: -100, behavior: 'instant'})")
                    s.page.wait_for_timeout(1500)
                    s.page.screenshot(path=str(SHOTS / f'privacy-section-{width}.png'))
                    check(not s.google(), f'{width}: pictures taken, nothing asked of Google')

        # ---- storage blocked
        v = Visit(browser, init="Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError')}})")
        v.go(base + '/')
        check(v.card().is_visible() and not v.google(), 'storage blocked: asks, nothing sent')
        v.page.get_by_role('button', name='Decline').click()
        check(v.card().count() == 0 and not v.errors, f'storage blocked: Decline works, no errors {v.errors}')

        # ---- Global Privacy Control
        v = Visit(browser, init="Object.defineProperty(Navigator.prototype,'globalPrivacyControl',{get(){return true}})")
        old_cookies(v, base)
        v.go(base + '/')
        check(v.card().count() == 0 and not v.google() and v.cookies() == ['keep_me'], 'GPC: no card, nothing sent, _ga removed')
        v.page.get_by_role('button', name='Cookie choices').click()
        check(v.page.get_by_role('button', name='Accept').count() == 0 and v.page.get_by_role('button', name='Close').is_visible(), 'GPC: Cookie choices explains, offers no Accept')

        # ---- no ID
        v = Visit(browser)
        v.go(base_off + '/')
        check(v.card().count() == 0 and not v.google() and v.page.locator('.cc-open').count() == 0, 'no ID: no card, no link, no Google')
        v.go(base_off + '/privacy/')
        check('Google Analytics on our website' not in v.page.content() and '17. Changes to this policy' in v.page.content(), 'no ID: privacy page says nothing about it')
        v = Visit(browser)
        v.go(base + '/privacy/#website-analytics')
        check(v.page.locator('#website-analytics').is_visible() and '18. Changes to this policy' in v.page.content(), 'ID set: privacy section shows, numbering follows')

        check('Last updated: 4 January 2027' in v.page.content(), 'ID set: privacy date comes from the setting')

        # ---- events
        v = Visit(browser)
        v.book(base)
        check(v.page.evaluate("() => { window.floEvent('generate_lead', {form: 'x'}); return !window.dataLayer; }") and not v.google(), 'before Accept: booking and floEvent send nothing')
        v.page.get_by_role('button', name='Accept').click()
        v.book(base)
        check(v.events() == [['generate_lead', {'form': 'demo_booking'}]], f'a booking counts once, with the form name only {v.events()}')
        check('pat@' not in json.dumps(v.data(), default=str) and 'Pat Example' not in json.dumps(v.data(), default=str), 'nothing typed is queued')
        v.no_diary = True
        v.go(base + '/book/')
        v.page.fill('#bk-name', 'Pat Example')
        v.page.fill('#bk-email', 'pat@example.com')
        v.page.fill('#bk-when', 'Tuesday')
        v.page.get_by_role('button', name='Send').click()
        v.page.get_by_text('We have your times').wait_for()
        check(v.events() == [['generate_lead', {'form': 'demo_times'}]], 'the spare enquiry form counts too')
        press = """([text, href]) => { const a = document.createElement('a'); a.href = href; a.textContent = text; a.addEventListener('click', e => e.preventDefault()); document.body.appendChild(a); a.click(); }"""
        before = len(v.events())
        v.page.evaluate(press, ['Log in', 'https://app.overtoflo.ai/my/'])
        check(len(v.events()) == before, 'Log in is not a sign-up')
        v.page.evaluate(press, ['Get started', 'https://app.overtoflo.ai/my/'])
        check(v.events()[-1] == ['sign_up_click', {}], 'a sign-up link counts as sign_up_click')
        v = Visit(browser)
        v.book(base_off)
        check(not v.errors and v.page.evaluate('() => !window.floEvent'), 'no ID: booking works, nothing to count with')

        # ---- nothing on the first screen is covered
        for width, height in ((1280, 720), (1440, 900), (1920, 1080), (901, 700), (390, 844)):
            v = Visit(browser, width=width, height=height)
            for name, path in (('home', '/'), ('pricing', '/pricing/'), ('employee', '/agents/receptionist/')):
                v.go(base + path)
                v.page.wait_for_timeout(1200)
                under = v.page.evaluate(COVERED)
                card = v.page.locator('.cc-card').bounding_box()
                if SHOTS:
                    SHOTS.mkdir(parents=True, exist_ok=True)
                    v.page.screenshot(path=str(SHOTS / f'first-{name}-{width}x{height}.png'))
                print(f'     {width}x{height} {name}: card {card["height"]:.0f}px, covered {under}')
                if under['card']:
                    covered.append((width, height, name, under['card']))
                if width > 900:
                    check(card['height'] <= 64, f'{width}x{height} {name}: bar is {card["height"]:.0f}px high')
        check(not covered, f'no button or link on a first screen is under the card {covered}')

        # ---- layout and pictures
        for width, height in ((1280, 800), (390, 844)):
            v = Visit(browser, width=width, height=height)
            for name, path in (('home', '/'), ('light', '/agents/receptionist/')):
                v.go(base + path)
                box = lambda s: v.page.locator(s).first.bounding_box()
                if name == 'light':
                    v.page.evaluate("() => document.querySelector('.section-light').scrollIntoView({behavior:'instant'})")
                    v.page.wait_for_timeout(1200)
                v.page.wait_for_timeout(400)
                c, chat = box('.cc-card'), box('.otf-btn')
                yes, no = box('.cc-btn >> nth=0'), box('.cc-btn >> nth=1')
                def clear(a):
                    return a['x'] + a['width'] <= chat['x'] or chat['x'] + chat['width'] <= a['x'] or a['y'] + a['height'] <= chat['y'] or chat['y'] + chat['height'] <= a['y']
                # A bar runs under the chat button by design, so there it is the bar's contents that must be clear.
                apart = all(clear(box(x)) for x in ('.cc-words', '.cc-btn >> nth=0', '.cc-btn >> nth=1')) if width > 900 else clear(c)
                check(apart, f'{width} {name}: card does not cover the chat button')
                check(yes['width'] == no['width'] and yes['height'] == no['height'] >= 44, f"{width} {name}: Accept and Decline equal, {yes['width']:.0f} x {yes['height']:.0f}")
                check(c['y'] + c['height'] <= height and c['x'] >= 0 and c['x'] + c['width'] <= width, f'{width} {name}: card on screen')
                if width == 390:
                    check(c['x'] == 0 and c['width'] == width, f'{width} {name}: full width on a phone')
                if SHOTS:
                    SHOTS.mkdir(parents=True, exist_ok=True)
                    v.page.screenshot(path=str(SHOTS / f'{name}-{width}.png'))
            if SHOTS:
                v.go(base + '/')
                v.page.keyboard.press('Tab')
                v.page.keyboard.press('Tab')
                v.page.keyboard.press('Tab')
                v.page.screenshot(path=str(SHOTS / f'focus-{width}.png'))
                v.page.get_by_role('button', name='Decline').click()
                v.page.evaluate('() => window.scrollTo({top: document.body.scrollHeight, behavior: "instant"})')
                v.page.wait_for_timeout(800)
                v.page.screenshot(path=str(SHOTS / f'footer-{width}.png'))
                link, chat = v.page.locator('.cc-open').bounding_box(), v.page.locator('.otf-btn').bounding_box()
                check(link['x'] + link['width'] <= chat['x'] or link['y'] + link['height'] <= chat['y'], f'{width}: the chat button does not cover Cookie choices')
        browser.close()

    shutil.rmtree(tmp, ignore_errors=True)
    print(f'\n{passed} checks passed')


if __name__ == '__main__':
    main()
