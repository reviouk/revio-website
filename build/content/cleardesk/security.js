const S = require('../../site');

/* Over to Flo security page. Only what is true today: never add a certificate,
   a penetration test, an ICO registration or a security team that we do not have. */
const MAIL = `<a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>`;

const html = `
<p class="updated">Last updated: 30 December 2026</p>

<h2 id="keys">Saved keys and passwords</h2>
<p>Sign-in keys, API keys and application passwords for the apps you connect are encrypted with AES-256-GCM before they are stored.</p>

<h2 id="transit">In transit and where it is held</h2>
<p>The website and the app use HTTPS. The Over to Flo app and its database are hosted in Frankfurt, Germany. Some of the providers that help us run the service process data elsewhere. The <a href="/privacy/#transfers">privacy policy</a> explains this.</p>

<h2 id="connect">Who can connect an app</h2>
<ul>
<li>Only the account owner can connect or disconnect business tools, social accounts, the website, Google Drive and OneDrive.</li>
<li>Each person connects their own email and diary. Their email tasks are theirs: other people on the account do not see or decide them.</li>
<li>Anyone on the account can bring in files from their own Dropbox.</li>
</ul>

<h2 id="signin">Signing in</h2>
<ul>
<li>There is no password to steal. We send a six-digit code by text or email.</li>
<li>A code lasts 10 minutes and stops working after five wrong tries.</li>
<li>You can add two-step sign-in with an authenticator app, under My account.</li>
<li>A sign-in lasts up to 30 days.</li>
</ul>

<h2 id="approval">Your approval</h2>
<p>Emails, posts, articles and reminders that go out in your name wait for your yes, unless you turn on a setting that lets that kind of work go without asking.</p>

<h2 id="staff">Our staff</h2>
<p>Access to customer data is limited to named members of staff who need it. Staff have their own sign-in, and can add two-step sign-in to it. Sign-ins and important changes are recorded.</p>

<h2 id="download">Your copy of your data</h2>
<p>The account owner can download it from My account, under "Your data".</p>

<h2 id="report">Report a security problem</h2>
<p>Email ${MAIL} and put "Security" in the subject. Say what you found, where and how to see it again. Please do not send passwords, keys or other people's personal data, do not open data that is not yours, and give us the chance to fix it before you tell others.</p>

<h2 id="wrong">If something goes wrong</h2>
<ul>
<li>We act first to stop it, for example by cancelling keys or switching a feature off.</li>
<li>We tell affected customers without undue delay: what happened, what data was involved and what they should do.</li>
<li>Where the law asks for it, we tell the Information Commissioner's Office within 72 hours.</li>
<li>We write down what happened and what we changed.</li>
</ul>
`;

module.exports = {
  slug: 'cleardesk/security',
  title: 'Security | Over to Flo by LeadSignal',
  description: 'How Over to Flo protects your data: encrypted keys, HTTPS, hosting in Germany, sign-in codes, who can connect apps and how to report a problem.',
  utility: true,
  art: 'shield',
  badge: 'Security',
  h1: 'Security.',
  sub: 'How we look after the accounts you connect and the data in them. Plain English.',
  ctas: [{ label: 'Report a problem', href: '#report', style: 'mint' }, { label: 'Read the privacy policy', href: '/privacy/', style: 'ghost' }],
  meetingRows: false,
  sections: [
    { type: 'prose', html },
    {
      type: 'faq', tone: 'wash', kicker: 'In short', h2: 'The short answers.',
      items: [
        { q: 'Are my saved keys encrypted?', a: 'Yes, with AES-256-GCM.' },
        { q: 'Where is my data hosted?', a: 'The app and its database are hosted in Frankfurt, Germany.' },
        { q: 'Can I stop an app having access?', a: 'Yes, at any time. The <a href="/help/">help page</a> has the steps for each app.' },
        { q: 'Will you tell me about a breach?', a: 'Yes. If it affects your data, we tell you without undue delay.' },
      ],
    },
    {
      type: 'cta', h2: 'A security question?',
      text: 'Email us and a person will reply.',
      ctas: [{ label: 'Email ' + S.CLEARDESK.EMAIL, href: 'mailto:' + S.CLEARDESK.EMAIL, style: 'mint' }, { label: 'Back to Over to Flo', href: '/', style: 'ghost' }],
    },
  ],
};
