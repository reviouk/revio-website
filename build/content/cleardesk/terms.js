const S = require('../../site');
const C = S.CLEARDESK;

const html = `
<p class="updated">Last updated: DATE WHEN PUBLISHED</p>

<h2 id="service">1. What the service is</h2>
<p>Over to Flo is a service run by Lead Signal AI Technologies Limited, a company registered in England and Wales, company number 17361862. Our registered office is 22 The Ridgeway, Flitwick, Bedford, MK45 1DH. Our main office is ${S.ADDRESS}.</p>
<p>It gives your business a team of AI employees, led by Flo. They are software, not people, and they say so when asked. Each one has a job, such as answering calls, looking after your inbox, writing posts or looking after your website. The <a href="/pricing/">pricing page</a> shows the plans, and the website shows which employees are working now and which are coming soon.</p>
<p>In these terms, "we" and "us" mean Lead Signal AI Technologies Limited, and "you" means the business that signs up. The service is for businesses, including sole traders. It is not for personal use.</p>

<h2 id="price">2. Plans, hours and payment</h2>
<p>Every plan includes the whole team. You pay a monthly price, shown on the <a href="/pricing/">pricing page</a> when you sign up. There is no setup fee.</p>
<p>Each plan includes a number of hours of work and a number of hours of phone calls every calendar month. Each job counts as a set amount of time, and the list is on the Billing page of your account. Phone calls go by the clock. Hours you do not use do not carry over.</p>
<p>When your hours of work run out, new work waits until the next month or until you move to a bigger plan. Extra phone hours cost the price shown on the pricing page and are added only if you choose them. You never get a bill you did not agree to.</p>
<p>You pay for each month in advance, by card. If a payment fails, we tell you and try again. If it is still unpaid after that, we may pause the service.</p>
<p>If we change a price, you get at least 30 days' notice by email before it applies to you.</p>

<h2 id="moneyback">3. Your first 14 days</h2>
<p>If Over to Flo is not right for you, email <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a> within 14 days of your first payment and we will refund that payment in full. Extra phone hours you have already used are not refunded.</p>

<h2 id="cancel">4. Leaving</h2>
<p>There is no minimum term. You can cancel at any time by emailing <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>. Your plan then runs to the end of the month you have paid for.</p>

<h2 id="approvals">5. What waits for your approval</h2>
<p>Some work happens by itself, because that is the job. Calls and website chats are answered, your inbox is sorted and you are sent summaries.</p>
<p>Work that goes out in your name, such as an email, a post, an invoice reminder or a change to your website, waits in Approvals until you say yes. Some employees have a setting that lets them do a particular kind of work without asking. It is off until you turn it on, and you can turn it off again at any time.</p>
<p>When you approve an email sequence, you approve every email in it.</p>

<h2 id="wont">6. What the team will not do</h2>
<p>The team will not:</p>
<ul>
<li>take card payments or handle card details;</li>
<li>sign, accept or agree to a contract for you;</li>
<li>give legal, financial, medical or other professional advice, even when it helps you read a document;</li>
<li>pretend to be a person. Callers are told they are speaking to an automated assistant.</li>
</ul>

<h2 id="you">7. Your part</h2>
<p>You agree to:</p>
<ul>
<li>keep your prices, opening hours and other details up to date in your account;</li>
<li>check drafts before you approve them;</li>
<li>tell your own customers about call recording and automated handling where the law requires it. We give you wording to use;</li>
<li>send marketing emails and messages only to people you are allowed to contact, and respect it when someone asks you to stop;</li>
<li>tell the people in a meeting that a note taker is joining, if you use one;</li>
<li>use only pictures, words, logos and contact lists that you have the right to use;</li>
<li>use the service lawfully, and not to harass anyone, send spam or break anyone's rights;</li>
<li>keep your sign-ins safe, and tell us at once if you think someone else has got in.</li>
</ul>
<p>You are the sender of anything you approve, and you are responsible for it.</p>

<h2 id="yours">8. What is yours</h2>
<p>Your phone line, mailbox, calendar, social accounts, website address, customer list and files stay yours. You let us use them to provide the service, and you can disconnect them at any time.</p>
<p>What the team makes for you, such as posts, emails, articles, designs and pictures, is yours to use once you have paid for the month it was made in. AI can produce similar work for other people, so we cannot promise that it is unique.</p>
<p>The software, the employees' names and faces, and the Over to Flo name and logo stay ours.</p>

<h2 id="hosted">9. Phone numbers, websites and pages</h2>
<p>If we give you a phone number for calls to be forwarded to, that number is ours and we take it back when you leave. Your own number never moves.</p>
<p>If we host a website or a landing page for you, it stays online while you have a plan. Ask us for a copy before you leave, because it comes down when the service ends.</p>

<h2 id="data">10. Personal data</h2>
<p>Our <a href="/privacy/">privacy policy</a> says how we handle personal data. This section is the agreement UK data protection law asks us to have with you about your customers' and contacts' data. For that data you are the controller and we are the processor.</p>
<ul>
<li><strong>What it covers.</strong> The data your team handles for you, such as names, contact details, calls, messages, meetings, invoices and enquiries, about your customers, suppliers and contacts, for as long as you have a plan and until we delete it.</li>
<li><strong>Your instructions.</strong> We use it only to provide the service as you have set it up, or as the law requires. If we think an instruction breaks the law, we tell you.</li>
<li><strong>Confidentiality.</strong> Only people who need it can see it, and they must keep it confidential.</li>
<li><strong>Security.</strong> We protect it as set out in the privacy policy.</li>
<li><strong>Other providers.</strong> You agree that we may use providers for hosting, phone calls and texts, voice, AI, email sending and similar jobs. We have written terms with them that protect the data, and we are responsible to you for what they do with it. Ask us for the list. We tell you before we add or change one, and you can cancel if you do not agree.</li>
<li><strong>Outside the UK.</strong> If data leaves the UK, we use a safeguard that UK law allows.</li>
<li><strong>Helping you.</strong> We help you answer people who ask about their data, and with security, impact assessments and the regulator, as far as is reasonable.</li>
<li><strong>Breaches.</strong> If we find a breach that affects your data, we tell you without undue delay.</li>
<li><strong>When you leave.</strong> We delete it, or give it back if you ask first, unless the law makes us keep some of it.</li>
<li><strong>Checks.</strong> We give you the information you reasonably need to show that this section is being followed, and allow an audit if that is not enough.</li>
</ul>

<h2 id="availability">11. Availability and mistakes</h2>
<p>We work to keep the service running, but we cannot promise that it will always be available or free of errors. AI can make mistakes. It can mishear a caller, misread an email or get a fact wrong, which is why work waits for your approval. We do not promise particular results, such as a number of leads or a place in search results.</p>

<h2 id="liability">12. Liability</h2>
<!-- PROPOSED (legal judgement call, owner to confirm): the liability cap at fees paid in the previous 12 months. -->
<p>Nothing in these terms limits liability that the law does not allow to be limited, including liability for death or personal injury caused by negligence, or for fraud.</p>
<p>Subject to that, we are not liable for indirect or consequential loss, or for loss of profit or business, and our total liability to you in connection with the service is limited to the fees you paid us in the 12 months before the claim arose.</p>

<h2 id="thirdparty">13. Services we do not control</h2>
<p>The team works with services we do not run, such as phone networks, Google, Microsoft, Facebook, Instagram and your invoicing software. Their own terms apply to you, and they can change or stop working with us. If a change affects what the team can do, we tell you and fix it where we reasonably can.</p>

<h2 id="ending">14. When the service ends</h2>
<p>We disconnect the accounts you connected and delete the stored sign-ins. Your phone line, mailbox, calendar and other accounts stay with you, untouched. We keep or delete other data as set out in the <a href="/privacy/">privacy policy</a>. If you want a copy of your contacts, call summaries or files, ask before your plan ends.</p>
<p>We may pause or end the service if you break these terms or use it unlawfully. We will tell you why.</p>

<h2 id="changes">15. Changes to these terms</h2>
<p>The latest version is always on this page. If a change matters, we email you at least 30 days before it applies. If you do not agree, you can cancel under section 4.</p>

<h2 id="law">16. Governing law</h2>
<!-- PROPOSED (legal judgement call, owner to confirm): English law and the courts of England and Wales. -->
<p>These terms are governed by the law of England and Wales. The courts of England and Wales have exclusive jurisdiction over any dispute arising from them.</p>

<h2 id="contact">17. Contact</h2>
<p>Email <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a> or write to Lead Signal AI Technologies Limited, ${S.ADDRESS}.</p>
`;

module.exports = {
  slug: 'cleardesk/terms',
  title: 'Terms of Service | Over to Flo by LeadSignal',
  description: 'The plain-English terms for Over to Flo by LeadSignal: plans and hours, 14 days to change your mind, no minimum term, what waits for your approval, your data and liability.',
  utility: true,
  art: 'doc',
  badge: 'Legal',
  h1: 'Terms of service.',
  sub: 'What you get, what it costs, what waits for your approval and how to leave. No minimum term, and your accounts and data stay yours.',
  ctas: [{ label: 'See every price', href: C.PRICING_URL, style: 'mint' }, { label: 'Read the privacy policy', href: '/privacy/', style: 'ghost' }],
  meetingRows: false,
  sections: [
    { type: 'prose', html },
    {
      type: 'faq', tone: 'wash', kicker: 'In short', h2: 'The short answers.',
      items: [
        { q: 'Is there a contract length?', a: 'No. Cancel any time and it ends at the close of the month you have paid for.' },
        { q: 'Who owns my accounts and data?', a: 'You do. Everything stays yours, and we delete our stored sign-ins when you leave.' },
        { q: 'Can I get my money back?', a: 'Yes. Email us within 14 days of your first payment and we refund it in full.' },
        { q: 'Can the team sign things or take payments?', a: 'No. It will not take card payments, sign a contract, give professional advice or pretend to be a person.' },
        { q: 'What if something is wrong?', a: 'Work that goes out in your name waits for your approval, so you can change it first. Liability is set out in section 12.' },
      ],
    },
    {
      type: 'cta', h2: 'Questions about the terms?',
      text: 'Email us and a person will reply.',
      ctas: [{ label: 'Email ' + S.CLEARDESK.EMAIL, href: 'mailto:' + S.CLEARDESK.EMAIL, style: 'mint' }, { label: 'See every price', href: C.PRICING_URL, style: 'ghost' }],
    },
  ],
};
