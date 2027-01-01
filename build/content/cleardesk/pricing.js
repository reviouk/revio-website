/* Over to Flo pricing. Rewritten 2026-11-23 for the agents model.
   Whole-team plans sold in hours, agreed 29 Dec 2026 (Rob). Employees are no longer sold one by one. ONE table of prices lives in `data` below: the page, the
   switches and the script all read from it. Monthly list price in each currency.
   Three months: Math.floor(m * 27 / 10), which is 10% less, rounded down. Yearly: m * 10. */
/* Sign-up is switched off for now, so Get started leads to the demo page.
   Put the My Flo address (https://app.overtoflo.ai/my/) back when sign-up opens. */
const START = '/book/';
/* Every plan holds every employee. They differ only by hours. What each job
   counts as is in the app: src/hours/jobs.js, and shown in My Flo on Billing. */
const ALL_FACES = ['bella', 'iris', 'poppy', 'ellie', 'skye', 'bill', 'rev', 'paige', 'finn', 'tally', 'lex', 'roberto'];
module.exports = {
  slug: 'cleardesk/pricing',
  meetingRows: false,
  title: 'Over to Flo Pricing: From £29 a Month | by LeadSignal',
  description: 'The whole team of AI employees in every plan, from £29 a month. Pick the hours of work you need. No setup fee, and you can cancel any time.',
  keywords: ['over to flo pricing', 'ai agents pricing uk', 'ai phone answering price', 'ai social media posts price', 'ai assistant small business cost'],
  art: 'calc',
  heroCompact: true,
  crumbLabel: 'Pricing',
  badge: 'Over to Flo pricing',
  h1: 'The whole team. <em class="mint nl">Pick your hours.</em>',
  sub: 'Every plan has every employee. The only choice is how many hours of work you want them to do each month.',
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
          { key: 'bella', name: 'Bella (Receptionist)', href: '/agents/receptionist/', status: 'live', text: 'Answers your missed calls and texts you a summary. She answers your website chat too.', price: null },
          { key: 'iris', name: 'Iris (Personal assistant)', href: '/agents/personal-assistant/', status: 'soon', text: 'Will sort your inbox, draft replies for you to check and send, and keep your diary.', price: null },
          { key: 'poppy', name: 'Poppy (Social media manager)', href: '/agents/marketing/', status: 'live', text: 'Writes a week of social posts every Monday in your voice.', price: null },
          { key: 'ellie', name: 'Ellie (Email marketing manager)', href: '/agents/email/', status: 'live', text: 'Writes your marketing emails and sequences, and nurtures your leads until they are ready to buy.', price: null },
          { key: 'skye', name: 'Skye (Sales rep)', href: '/agents/sales/', status: 'soon', text: 'Will find new customers, write the emails and follow-ups, and book calls in your diary.', price: null },
          { key: 'bill', name: 'Bill (Accounts)', href: '/agents/accounts/', status: 'soon', text: 'Will send an invoice when you text him, then remind the customer.', price: null },
          { key: 'rev', name: 'Rev (Revenue operations)', href: '/agents/revops/', status: 'soon', text: 'Will keep track of every enquiry and quote so you can see where the money is.', price: null },
          { key: 'paige', name: 'Paige (Website)', href: '/agents/website/', status: 'live', text: 'Designs and builds your custom, business-ready website, changes it when you ask and keeps refining it, week after week.', price: null },
          { key: 'finn', name: 'Finn (SEO specialist)', href: '/agents/search/', status: 'live', text: 'Gets your business found on Google and in AI answers. Writes articles for your website and checks whether AI tools mention you.', price: null },
          { key: 'tally', name: 'Tally (Data analyst)', href: '/agents/data/', status: 'soon', text: 'Will tell you what visitors do on your website, with a plain report every Monday.', price: null },
          { key: 'lex', name: 'Lex (Legal)', href: '/agents/legal/', status: 'soon', text: 'Will draft simple agreements and explain contracts in plain English.', price: null },
          { key: 'roberto', name: 'Roberto (HR and recruitment)', href: '/agents/recruitment/', status: 'soon', text: 'Will write your job adverts, keep every application in one list and get interviews booked.', price: null },
        ],
        bundlesTitle: 'The plans',
        bundlesText: 'Hours of work are shared by the whole team. Every job counts as a set time, so you always know where you stand, and you are never charged for going over.',
        includedTitle: 'Included in every plan',
        included: [
          { icon: 'spark', flo: true, title: ', the brain, built in', text: 'She comes with every plan, and her help and ideas are free.' },
          { icon: 'rocket', title: 'Set up by yourself', text: 'In a few minutes, on your phone or computer.' },
          { icon: 'shield', title: 'They ask before they act', text: 'Emails, posts and web pages wait for your yes.' },
          { icon: 'people', title: 'New employees join free', text: 'Each one is added to your plan as soon as they are ready.' },
          { icon: 'calendar', title: 'Three ways to pay', text: 'Monthly, every three months or yearly.' },
          { icon: 'chat', title: 'Help chat', text: 'Ask a question any time.' },
        ],
        singleTitle: 'Who is in your team.',
        singleText: 'All twelve are in every plan. Employees marked &ldquo;Coming soon&rdquo; join your plan at no extra cost as each one opens.',
        bundles: [
          { key: 'solo', name: '50 hours of work', live: true, faces: ALL_FACES, text: 'For getting the everyday jobs off your plate.', includes: ['The whole team, with new employees joining as they open', 'Your hours start again every month', '1 hour of phone calls a month'], note: 'No setup fee. Cancel any time.', price: { gbp: 29, usd: 39, eur: 35 } },
          { key: 'team', name: '100 hours of work', featured: true, live: true, faces: ALL_FACES, text: 'For a business with something going out every day.', includes: ['The whole team, with new employees joining as they open', 'Your hours start again every month', '2 hours of phone calls a month'], note: 'No setup fee. Cancel any time.', price: { gbp: 59, usd: 79, eur: 69 } },
          { key: 'business', name: '250 hours of work', live: true, faces: ALL_FACES, text: 'For a busy phone and a full calendar.', includes: ['The whole team, with new employees joining as they open', 'Your hours start again every month', '5 hours of phone calls a month'], note: 'No setup fee. Cancel any time.', price: { gbp: 119, usd: 155, eur: 139 } },
        ],
        extraLabel: 'One more hour of phone calls',
        extraPer: 'and only when you choose to add it. Otherwise callers hear a short message and you get a text with their number',
        extra: { gbp: 15, usd: 20, eur: 18 },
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
        { title: 'Pick a plan', text: 'Choose your hours, then switch on the employees you want to start with.' },
        { title: 'Say yes', text: 'The employee shows you the work, and it goes out when you say yes.' },
      ],
      image: { src: '/img/flo/flo.webp', alt: 'Flo' },
      h2: 'Everything stays in your hands.',
      items: [
        { icon: 'shield', title: 'You stay in charge', text: 'Emails, posts and web pages wait for your yes before they go out.' },
        { icon: 'tick', title: 'No setup fee', text: 'There is nothing to pay before you start.' },
        { icon: 'people', title: 'Change your plan any time', text: 'Move to more hours or fewer whenever you like. Cancel any time.' },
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
        { q: 'What is included in the price?', a: 'Every employee, Flo, your My Flo dashboard and the help chat. There is no setup fee, because you set it up yourself in a few minutes. Emails, posts and web pages wait for your yes before they go out.' },
        { q: 'How do the three ways to pay work?', a: 'Monthly is the listed price, paid each month. Every three months is one payment that is 10% less than three monthly payments. Yearly is one payment for ten months, and you use all twelve. Use the switch at the top of the prices to see every amount.' },
        { q: 'What happens at renewal?', a: 'A renewal costs the same as your first payment, whichever way you pay.' },
        { q: 'What is an hour of work?', a: 'Every job counts as a set time, the same for everyone. A social post counts as 30 minutes, an article for your website as two hours and an invoice as 10 minutes. The whole list is in My Flo, so you always know what a job will use. Flo&rsquo;s own help and ideas are free.' },
        { q: 'Why are phone hours separate?', a: 'Calls count by the clock, so they have their own hours. That keeps a busy phone from using up the hours for everything else.' },
        { q: 'What happens when my hours run out?', a: 'You are never charged for going over. When your phone hours run out, callers hear a short message and you get a text with their number, so you can ring them back. Or you can choose to add another hour. For other work, you can move to a bigger plan or wait for your hours to start again next month.' },
        { q: 'What is the difference between the plans?', a: 'Only the hours. You choose 50, 100 or 250 hours of work a month, with one, two or five hours of phone calls. The whole team is in every one.' },
        { q: 'Do I pay more when a new employee opens?', a: 'No. Employees marked &ldquo;Coming soon&rdquo; join the plan you are already on, at no extra cost.' },
        { q: 'Do I have to use the whole team?', a: 'No. Switch on the employees you want and leave the rest off. You can switch one on whenever you like.' },
        { q: 'Can I cancel?', a: 'Yes. You can cancel any time.' },
      ],
    },
    {
      type: 'intro', narrow: true, tone: 'wash',
      body: ['Over to Flo works for a business of any size: pick the hours you need. If you want something built around your own systems, <a href="https://revio.agency/" target="_blank" rel="noopener">REVIO</a> would be glad to help.'],
    },
    {
      type: 'cta', h2: 'Ready to hand something over?',
      text: 'Start with one employee, set them up yourself in a few minutes, and bring in the others when you are ready.',
      ctas: [{ label: 'Get started', href: START, style: 'mint' }, { label: 'Book a demo', href: '/book/', style: 'ghost' }],
    },
  ],
};
