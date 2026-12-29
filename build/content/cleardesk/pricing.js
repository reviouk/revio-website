/* Over to Flo pricing. Rewritten 2026-11-23 for the agents model.
   Prices agreed 23 Nov 2026. One assistant (Bella since 25 Nov 2026, Flo before) at 49 / 65 / 57 and Poppy with video agreed 24 Nov 2026. ONE table of prices lives in `data` below: the page, the
   switches and the script all read from it. Monthly list price in each currency.
   Three months: Math.floor(m * 27 / 10), which is 10% less, rounded down. Yearly: m * 10. */
/* Sign-up is switched off for now, so Get started leads to the demo page.
   Put the My Flo address (https://app.overtoflo.ai/my/) back when sign-up opens. */
const START = '/book/';
/* Every bundle holds every agent (Rob, 24 Nov 2026). They differ by use.
   Eleven since Skye, Rev, Tally, Ellie and Iris were added; bundle prices were agreed for six.
   Iris has no price yet: price null shows "Coming soon". */
const ALL_FACES = ['bella', 'iris', 'poppy', 'ellie', 'skye', 'bill', 'rev', 'paige', 'finn', 'tally', 'lex', 'roberto'];
module.exports = {
  slug: 'cleardesk/pricing',
  meetingRows: false,
  title: 'Over to Flo Pricing: From £15 a Month | by LeadSignal',
  description: 'Over to Flo prices for every employee, in pounds, dollars or euros. Pay monthly, every three months or yearly. No setup fee, and you can cancel any time.',
  keywords: ['over to flo pricing', 'ai agents pricing uk', 'ai phone answering price', 'ai social media posts price', 'ai assistant small business cost'],
  art: 'calc',
  heroCompact: true,
  crumbLabel: 'Pricing',
  badge: 'Over to Flo pricing',
  h1: 'Simple prices. <em class="mint">Pick your employees.</em>',
  sub: 'Take a bundle, or one employee on its own. Choose how you pay and your currency, and every price on the page changes with you.',
  ctas: [
    { label: 'Get started', href: START, style: 'mint' },
    { label: 'Meet the employees', href: '/#agents', style: 'ghost' },
  ],
  heroProof: ['No setup fee', 'Pay monthly, every three months or yearly', 'Cancel any time'],
  sections: [
    {
      type: 'prices', tight: true,
      note: 'Every price is what you pay each time. A renewal costs the same as the first payment.',
      data: {
        startUrl: START,
        currencies: [
          { id: 'gbp', sym: '£', label: '£' },
          { id: 'usd', sym: '$', label: '$' },
          { id: 'eur', sym: '€', label: '€' },
        ],
        terms: [
          { id: 'month', label: 'Monthly', per: 'a month' },
          { id: 'quarter', label: 'Every three months', per: 'every three months' },
          { id: 'year', label: 'Yearly', per: 'a year' },
        ],
        agents: [
          { key: 'bella', name: 'Bella (Receptionist)', href: '/agents/receptionist/', status: 'live', text: 'Answers your missed calls and texts you a summary, with 100 minutes of calls a month. Website chat included.', price: { gbp: 49, usd: 65, eur: 57 } },
          { key: 'iris', name: 'Iris (Personal assistant)', href: '/agents/personal-assistant/', status: 'soon', text: 'Will sort your inbox, draft replies for you to check and send, and keep your diary.', price: null },
          { key: 'poppy', name: 'Poppy (Social media manager)', href: '/agents/marketing/', status: 'live', text: 'Writes a week of social posts every Monday in your voice.', price: { gbp: 19, usd: 25, eur: 22 } },
          { key: 'poppy_video', name: 'Poppy (Social media manager) with video', href: '/agents/marketing/', status: 'soon', text: 'Everything Poppy does, and it will make 8 short videos a month for your posts.', price: { gbp: 49, usd: 65, eur: 57 } },
          { key: 'ellie', name: 'Ellie (Email marketing manager)', href: '/agents/email/', status: 'soon', text: 'Will plan your email marketing and write newsletters and sequences that sound like you.', price: { gbp: 19, usd: 25, eur: 22 } },
          { key: 'skye', name: 'Skye (Sales rep)', href: '/agents/sales/', status: 'soon', text: 'Will find new customers, email and follow up from your inbox, and book calls in your diary.', price: { gbp: 19, usd: 25, eur: 22 } },
          { key: 'bill', name: 'Bill (Accounts)', href: '/agents/accounts/', status: 'soon', text: 'Will send an invoice when you text it, then remind the customer.', price: { gbp: 19, usd: 25, eur: 22 } },
          { key: 'rev', name: 'Rev (Revenue operations)', href: '/agents/revops/', status: 'soon', text: 'Will keep track of every enquiry and quote so you can see where the money is.', price: { gbp: 19, usd: 25, eur: 22 } },
          { key: 'paige', name: 'Paige (Website)', href: '/agents/website/', status: 'soon', text: 'Will build you a website of up to five pages on your own domain.', price: { gbp: 15, usd: 19, eur: 18 } },
          { key: 'finn', name: 'Finn (SEO specialist)', href: '/agents/search/', status: 'soon', text: 'Will check your website every week, fix what it finds and show which searches bring people to you.', price: { gbp: 19, usd: 25, eur: 22 } },
          { key: 'tally', name: 'Tally (Data analyst)', href: '/agents/data/', status: 'soon', text: 'Will tell you what visitors do on your website, with a plain report every Monday.', price: { gbp: 19, usd: 25, eur: 22 } },
          { key: 'lex', name: 'Lex (Legal)', href: '/agents/legal/', status: 'soon', text: 'Will draft simple agreements and explain contracts in plain English.', price: { gbp: 15, usd: 19, eur: 18 } },
          { key: 'roberto', name: 'Roberto (HR and recruitment)', href: '/agents/recruitment/', status: 'soon', text: 'Will write your job adverts, put applications in order and get interviews booked.', price: null },
        ],
        bundlesTitle: 'Bundles: the whole team in every one',
        bundlesText: 'Every bundle includes all twelve employees, with Iris (Personal assistant) and Roberto (HR and recruitment) coming soon. They differ by how much you use: the minutes of calls Bella answers and the texts your employees send to your customers. Each bundle opens when all of its employees are working. Flo, the brain behind the team, is built in to every bundle.',
        includedTitle: 'Included with every employee',
        included: [
          { icon: 'spark', flo: true, title: ', the brain, built in', text: 'It comes with every employee and every bundle.' },
          { icon: 'rocket', title: 'Set up by yourself', text: 'In a few minutes, on your phone or computer.' },
          { icon: 'shield', title: 'Asks before it acts', text: 'You choose how much each employee does alone.' },
          { icon: 'people', title: 'Add or remove employees', text: 'Change your team whenever you like.' },
          { icon: 'calendar', title: 'Three ways to pay', text: 'Monthly, every three months or yearly.' },
          { icon: 'chat', title: 'Help chat', text: 'Ask a question any time.' },
        ],
        singleTitle: 'Or take one employee on its own.',
        singleText: 'Two employees are working today. The others are coming soon, and each row says which is which.',
        bundles: [
          { key: 'solo', name: 'Solo', faces: ALL_FACES, text: 'The whole team, for lighter use.', includes: ['All twelve employees', '100 minutes of calls a month', '50 texts to your customers a month'], note: 'Opens when its employees are working.', price: { gbp: 59, usd: 79, eur: 69 } },
          { key: 'team', name: 'Team', featured: true, faces: ALL_FACES, text: 'The whole team, with more calls and texts.', includes: ['All twelve employees', '200 minutes of calls a month', '150 texts to your customers a month', 'Poppy&rsquo;s videos can be added'], note: 'Opens when its employees are working.', price: { gbp: 89, usd: 119, eur: 105 } },
          { key: 'business', name: 'Business', faces: ALL_FACES, text: 'The whole team, for a busy business.', includes: ['All twelve employees', '300 minutes of calls a month', '400 texts to your customers a month', 'Poppy&rsquo;s videos can be added'], note: 'Opens when its employees are working.', price: { gbp: 119, usd: 155, eur: 139 } },
        ],
        extraLabel: 'Extra phone minutes',
        extraPer: 'for each extra 100 minutes',
        extra: { gbp: 20, usd: 25, eur: 23 },
      },
    },
    {
      /* Reviews from real customers go here, each with the person's name and their
         permission: { text, who, role, lead }. The section is not drawn while this is empty. */
      type: 'reviews', kicker: 'In their own words', h2: 'What customers say about Flo.',
      items: [],
    },
    {
      type: 'promise',
      stepsTitle: 'Up and running by yourself, in a few minutes.',
      steps: [
        { title: 'Sign up', text: 'Create your login with your mobile number or email.' },
        { title: 'Tell Flo about your business', text: 'What you do, where you work and how you like to sound.' },
        { title: 'Switch on an employee', text: 'Pick the employee you want and pay for it by card.' },
        { title: 'Say yes', text: 'The employee shows you its work, and it goes out when you say yes.' },
      ],
      image: { src: '/img/flo/flo.webp', alt: 'Flo' },
      h2: 'Everything stays in your hands.',
      items: [
        { icon: 'shield', title: 'You stay in charge', text: 'Every employee asks before it acts, until you choose otherwise.' },
        { icon: 'tick', title: 'No setup fee', text: 'There is nothing to pay before you start.' },
        { icon: 'people', title: 'Change your team any time', text: 'Add an employee or remove one whenever you like. Cancel any time.' },
      ],
      ctas: [{ label: 'Get started', href: START, style: 'mint' }],
    },
    {
      type: 'table', kicker: 'Three ways to pay', h2: 'Pay monthly, every three months or yearly.',
      head: ['How you pay', 'What you pay', 'What it means'],
      rows: [
        ['Monthly', 'The monthly price, each month', 'The simplest way to pay. Nothing is paid in advance.'],
        ['Every three months', 'One payment, 10% less than three months', 'You pay once every three months and save a tenth.'],
        ['Yearly', 'One payment for ten months', 'You pay once a year and use all twelve months.'],
      ],
      note: 'Use the switches at the top of the prices to see each amount in your currency.',
    },
    {
      type: 'faq', kicker: 'Straight answers', h2: 'Questions about pricing.',
      items: [
        { q: 'What is included in the price?', a: 'Each price covers one employee, ready to use. There is no setup fee, because you set it up yourself in a few minutes. Every employee asks before it acts, until you choose otherwise.' },
        { q: 'How do the three ways to pay work?', a: 'Monthly is the listed price, paid each month. Every three months is one payment that is 10% less than three monthly payments. Yearly is one payment for ten months, and you use all twelve. Use the switch at the top of the prices to see every amount.' },
        { q: 'What happens at renewal?', a: 'A renewal costs the same as your first payment, whichever way you pay.' },
        { q: 'What are the phone minutes?', a: 'They are the minutes of calls that Bella answers for you each month. Bella includes 100 minutes a month. If you need more, you can add extra minutes in blocks of 100. The price for each block is shown under the bundles.' },
        { q: 'What is the difference between the bundles?', a: 'Every bundle includes all twelve employees. They differ by use: the minutes of calls Bella answers each month, and the texts your employees send to your customers, such as an invoice reminder from Bill. Poppy&rsquo;s videos can be added to Team and Business.' },
        { q: 'What do Iris and Roberto cost?', a: 'Iris (Personal assistant) and Roberto (HR and recruitment) do not have a price yet. Both are coming soon, and both are part of every bundle.' },
        { q: 'Can I change my employees later?', a: 'Yes. You can add an employee or remove one whenever you like. Employees marked "Coming soon" open when they are working, and the bundles open when all of their employees are working.' },
        { q: 'Can I cancel?', a: 'Yes. You can cancel any time.' },
      ],
    },
    {
      type: 'intro', narrow: true, tone: 'wash',
      body: ['Over to Flo works for a business of any size: pick the employees you need. If you want something built around your own systems, <a href="https://revio.agency/" target="_blank" rel="noopener">REVIO</a> would be glad to help.'],
    },
    {
      type: 'cta', h2: 'Ready to hand something over?',
      text: 'Start with one employee. Set it up yourself in a few minutes, and add the others when you are ready.',
      ctas: [{ label: 'Get started', href: START, style: 'mint' }, { label: 'Book a demo', href: '/book/', style: 'ghost' }],
    },
  ],
};
