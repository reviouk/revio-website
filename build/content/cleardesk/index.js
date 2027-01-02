/* Over to Flo home page. Rewritten 2026-11-23 for the agents model: pick an agent, set it up yourself.
   No price is stated here: prices are on /pricing/. No vendor or tool is named. */
module.exports = {
  slug: 'cleardesk/index',
  meetingRows: false,
  title: 'AI Employees for Your Business | Over to Flo', // for any business, not only UK small ones (Rob, 28 Dec 2026)
  description: 'A team of AI employees that takes the everyday jobs of running a business off your hands, so your time goes on the work you love. Cancel any time.',
  keywords: ['ai employees for business', 'ai employees for small business', 'ai receptionist uk', 'ai assistant for small business', 'ai social media manager for small business', 'ai phone answering service', 'ai agents for small business uk', 'ai assistant you set up yourself', 'over to flo', 'ai phone answering', 'ai social media posts small business', 'ai agents for sole traders', 'ai lead generation for small business', 'ai sales agent uk', 'leadsignal'],
  art: 'clock',
  heroClass: 'cd-hero-tall', // a taller hero on the home page only (Rob, 28 Dec 2026)
  heroImage: { src: '/img/flo/flo.webp', alt: 'Flo, the brain behind your team of AI employees', say: 'Hi, I&rsquo;m Flo. Let&rsquo;s save you some time. Hand over your tasks.' },
  heroCarousel: [ // Flo, then every agent in the menu's order, one at a time (Rob, 28 Dec 2026)
    { face: 'flo', src: '/img/flo/flo.webp', name: 'Flo', href: '/agents/flo/', say: 'Hi, I&rsquo;m Flo. Let&rsquo;s save you some time. Hand over your tasks.', tone: '#7c5cff' },
    { face: 'bella', name: 'Bella', role: 'Receptionist', say: 'I answer your calls and your website chat.', href: '/agents/receptionist/', tone: '#9b4f86' },
    { face: 'iris', name: 'Iris', role: 'Personal assistant', say: 'I will sort your inbox and draft your replies.', href: '/agents/personal-assistant/', soon: true, tone: '#6cc24a' },
    { face: 'poppy', name: 'Poppy', role: 'Social media manager', say: 'I write your posts for the week.', href: '/agents/marketing/', tone: '#ff4f8b' },
    { face: 'ellie', name: 'Ellie', role: 'Email marketing manager', say: 'I write your emails and send them on the right day.', href: '/agents/email/', tone: '#ff5a6e' },
    { face: 'skye', name: 'Skye', role: 'Sales rep', say: 'I will find you new leads and follow them up.', href: '/agents/sales/', soon: true, tone: '#ffb020' },
    { face: 'bill', name: 'Bill', role: 'Accounts', say: 'I will send your invoices and chase them.', href: '/agents/accounts/', soon: true, tone: '#22c58b' },
    { face: 'rev', name: 'Rev', role: 'Revenue operations', say: 'I will keep track of every enquiry and quote.', href: '/agents/revops/', soon: true, tone: '#c050d8' },
    { face: 'paige', name: 'Paige', role: 'Website', say: 'I check your website every week and design new pages.', href: '/agents/website/', tone: '#22c3c9' },
    { face: 'finn', name: 'Finn', role: 'SEO specialist', say: 'I help customers find you in search.', href: '/agents/search/', tone: '#ff8a3d' },
    { face: 'tally', name: 'Tally', role: 'Data analyst', say: 'I will tell you what visitors do on your website.', href: '/agents/data/', soon: true, tone: '#4aa3ff' },
    { face: 'lex', name: 'Lex', role: 'Legal', say: 'I will draft simple agreements.', href: '/agents/legal/', soon: true, tone: '#8b9bff' },
    { face: 'roberto', name: 'Roberto', role: 'HR and recruitment', say: 'I will help you hire your next person.', href: '/agents/recruitment/', soon: true, tone: '#5f93c9' },
  ],

  badge: 'Over to Flo by LeadSignal',
  /* The words people search for lead; Rob's line, the one for ads, sits under them (31 Dec 2026). */
  h1: 'AI Employees <em class="mint">for Your Business</em>',
  heroLine: 'Hand it over. Over to Flo.',
  sub: 'Over to Flo is a team of AI employees that takes the everyday jobs of running a business off your hands, so your time goes on the work you love. Get the whole team, set it up in minutes and stay in charge from your phone.',
  ctas: [
    { label: 'Get started', href: '/book/', style: 'mint' },
    { label: 'Meet the employees', href: '#agents', style: 'ghost' },
  ],
  heroProof: ['Set up by you, in minutes', 'Every employee asks before they act, until you say otherwise', 'Cancel any time'],
  sections: [
    {
      /* The animated picture: twelve employees round Flo, the built-in brain in the middle. */
      type: 'flow', id: 'team', kicker: 'One team', h2: 'One brain. Twelve AI employees.',
      lede: 'Flo is the brain behind the team. She gets to know your business, gives each task to the right employee and tells you every morning what has been done.',
      hub: { face: '/img/flo/flo.webp', name: 'Flo', href: '/agents/flo/', alt: 'Flo, the brain behind your team' },
      outward: true, inTitle: '', outTitle: '',
      incoming: [
        { face: 'bella', tone: '#9b4f86', href: '/agents/receptionist/', title: 'Bella (Receptionist)', text: 'Answers your calls and website chat' },
        { face: 'poppy', tone: '#ff4f8b', href: '/agents/marketing/', title: 'Poppy (Social media manager)', text: 'A week of posts every Monday' },
        { face: 'skye', tone: '#ffb020', href: '/agents/sales/', title: 'Skye (Sales rep)', text: 'Lead generation: new customers found and followed up. Coming soon' },
        { face: 'bill', tone: '#22c58b', href: '/agents/accounts/', title: 'Bill (Accounts)', text: 'Invoices sent and chased. Coming soon' },
        { face: 'rev', tone: '#c050d8', href: '/agents/revops/', title: 'Rev (Revenue operations)', text: 'Every enquiry tracked. Coming soon' },
        { face: 'roberto', tone: '#5f93c9', href: '/agents/recruitment/', title: 'Roberto (HR and recruitment)', text: 'Job adverts and applications. Coming soon' },
      ],
      outgoing: [
        { face: 'iris', tone: '#6cc24a', href: '/agents/personal-assistant/', title: 'Iris (Personal assistant)', text: 'Inbox, replies and diary. Coming soon' },
        { face: 'ellie', tone: '#ff5a6e', href: '/agents/email/', title: 'Ellie (Email marketing manager)', text: 'Emails that get your leads ready to buy' },
        { face: 'paige', tone: '#22c3c9', href: '/agents/website/', title: 'Paige (Website)', text: 'Custom websites, ready for business' },
        { face: 'finn', tone: '#ff8a3d', href: '/agents/search/', title: 'Finn (SEO specialist)', text: 'Gets your business found on Google' },
        { face: 'tally', tone: '#4aa3ff', href: '/agents/data/', title: 'Tally (Data analyst)', text: 'A plain report every Monday. Coming soon' },
        { face: 'lex', tone: '#8b9bff', href: '/agents/legal/', title: 'Lex (Legal)', text: 'Simple agreements drafted. Coming soon' },
      ],
    },
    {
      /* One large tile per agent. Facts come from each agent's own page; names in the examples are samples. */
      type: 'showcase', id: 'agents', h2: 'Tell your AI employees what you need.',
      items: [
        { face: 'bella', name: 'Bella', href: '/agents/receptionist/', size: 'wide',
          say: 'Bella, answer my calls while I&rsquo;m out on a job.',
          line: 'Bella (Receptionist) answers your missed calls on the number you already have, and the chat on your website.',
          phone: { role: 'Receptionist', title: 'Missed call handled', cards: [
            { top: 'Today, 10:14', facts: [['Caller', 'Sam (sample)'], ['Reason', 'Kitchen fitting enquiry'], ['Address', '1 Sample Street']], buttons: ['Call back', 'Done'] },
            { top: 'Earlier', rows: [['Jo (sample)', 'Asked for a price']] },
          ] } },
        { face: 'poppy', name: 'Poppy', href: '/agents/marketing/', size: 'wide',
          say: 'Poppy, write this week&rsquo;s posts for me.',
          line: 'Poppy (Social media manager) writes them every Monday in your voice. You say yes, then copy and post.',
          phone: { role: 'Social media manager', title: 'Waiting for your approval', cards: [
            { top: 'Monday', photo: 'Photo idea: your latest kitchen in daylight', text: 'Thinking about a new kitchen? Tell us what you would change about yours.', buttons: ['Approve', 'Ask for a change'] },
            { rows: [['Wednesday', 'A tip from the workshop'], ['Friday', 'Before and after']] },
          ] } },
        { face: 'iris', name: 'Iris', href: '/agents/personal-assistant/', soon: true,
          say: 'Iris, sort my inbox and draft the replies.',
          line: 'Iris (Personal assistant) will draft each reply. You check it and send it.',
          mock: { kind: 'draft', title: 'Inbox', rows: [['Alex (sample)', 'Can you do Thursday?', 'Draft ready']], text: 'Hi Alex, Thursday works. Does the morning suit you?', foot: 'Waiting for you to check and send' } },
        { face: 'skye', name: 'Skye', href: '/agents/sales/', soon: true,
          say: 'Skye, find me new leads and follow them up.',
          line: 'Skye (Sales rep) does your lead generation. She finds businesses that fit, writes to them and books calls in your diary.',
          phone: { role: 'Sales rep', title: 'Follow-ups due', cards: [
            { rows: [['Sample Cafe', 'Replied. Call booked'], ['Example Studio', 'First email. Needs your approval'], ['Demo Lettings', 'No reply yet. Follow-up next']] },
            { top: 'For Example Studio', text: 'Hello, would a short call this week suit you?', buttons: ['Approve', 'Ask for a change'] },
          ] } },
        { face: 'bill', name: 'Bill', href: '/agents/accounts/', soon: true,
          say: 'Bill, send the invoice and chase it for me.',
          line: 'Bill (Accounts) will text the invoice, then send polite reminders at 7, 14 and 21 days.',
          phone: { role: 'Accounts', title: 'Invoices chased', cards: [
            { rows: [['Sam (sample)', 'Reminder sent, day 7'], ['Alex (sample)', 'Reminder sent, day 14'], ['Jo (sample)', 'Paid']] },
            { top: 'Next for Sam', text: 'A polite reminder goes on day 14.', buttons: ['Mark as paid', 'Pause'] },
          ] } },
        { face: 'ellie', name: 'Ellie', href: '/agents/email/',
          say: 'Ellie, tell past customers our news.',
          line: 'Ellie (Email marketing manager) writes a short set of emails that sound like you, then sends each one on its day.',
          mock: { kind: 'draft', title: 'Email 1 of 2', subject: 'What is new with us this month', text: 'Hello, it has been a while. Here is our latest news and a tip you can use at home.', buttons: ['Approve', 'Ask for a change'], foot: 'Opt-out link included' } },
        { face: 'finn', name: 'Finn', href: '/agents/search/',
          say: 'Finn, help customers find me.',
          line: 'Finn (SEO specialist) plans what to write, writes the articles and checks each week whether AI answers mention you. He promises no rankings.',
          mock: { kind: 'checks', title: 'Weekly check', checks: [['AI tools can read your website'], ['Your phone and area are shown'], ['Questions as headings', 'To fix'], ['Sitemap found'], ['Next article written', 'To read']] } },
        { face: 'paige', name: 'Paige', href: '/agents/website/',
          say: 'Paige, give my website a new look.',
          line: 'Paige (Website) designs and builds your custom, business-ready website, changes it when you ask and keeps refining it, week after week.',
          mock: { kind: 'site', title: 'Design 2 of 3', address: 'yourname.co.uk', pages: ['Home', 'Services', 'Prices', 'Contact'], buttons: ['Use this one', 'Ask for a change'] } },
      ],
      row: [
        { face: 'rev', href: '/agents/revops/', soon: true, say: 'Rev, show me where the money is.', line: 'Rev (Revenue operations) will keep track of every enquiry and quote.' },
        { face: 'tally', href: '/agents/data/', soon: true, say: 'Tally, what are visitors doing?', line: 'Tally (Data analyst) will send a plain report every Monday.' },
        { face: 'lex', href: '/agents/legal/', soon: true, say: 'Lex, draft me a simple agreement.', line: 'Lex (Legal) will draft it in plain English. Lex is not a solicitor.' },
        { face: 'roberto', href: '/agents/recruitment/', soon: true, say: 'Roberto, write me a job advert.', line: 'Roberto (HR and recruitment) will keep every application in one list. You choose who to meet.' },
      ],
    },
    {
      /* One sample day the visitor clicks through (build/day.js). */
      type: 'day', id: 'day', tone: 'light', kicker: 'Try it', h2: 'Watch your AI team work.',
      lede: 'One Monday at a sample business. Pick a business and have your say as you go. It takes up to three minutes.',
    },
    {
      type: 'steps', tone: 'wash', kicker: 'How it works', h2: 'Four steps, all done by you.',
      items: [
        { title: 'Tell Flo about you', text: 'Start with a few details, or let Flo read your website. Add anything new whenever you like, and every employee uses it.' },
        { title: 'Switch on your employees', text: 'The whole team is in your plan. Start with one, and bring in another whenever you like.' },
        { title: 'Let them get on with it', text: 'They do the work and tell you when something is ready. Flo keeps an eye on all of it.' },
        { title: 'Say yes from your phone', text: 'When an employee needs your approval, it waits for you on your phone. One tap and it carries on.' },
      ],
    },
    {
      type: 'tasks', id: 'jobs', tone: 'light', h2: 'Tasks you can hand over.',
      lede: 'Pick a part of your business and see who takes care of what. Ask us about any of them in a <a href="/book/">demo</a>.',
      groups: require('../../jobs'),
    },
    {
      type: 'cards', kicker: 'You stay in charge', h2: 'Nothing goes out until you say yes.', cols: 3,
      lede: 'Emails, posts, articles and web pages wait for you in Approvals. The phone is the one thing that never waits.',
      items: [
        { icon: 'tick', title: 'See it first', text: 'Each employee does the work, then shows you what they want to send or publish.' },
        { icon: 'chat', title: 'Change it or say no', text: 'Put it in your own words, ask for another version or turn it down.' },
        { icon: 'phone', title: 'Calls are answered straight away', text: 'Bella picks up by herself and only uses the facts you have given her.' },
      ],
    },
    {
      type: 'split', reverse: true, tone: 'light',
      kicker: 'Waiting for your approval',
      h2: 'Anything that needs you waits in one place.',
      body: [
        'When an employee has something that needs your approval, it appears under "Waiting for your approval" on your phone. A post from Poppy is one example.',
        'Read it, say yes, or ask for a change. If you have a question, there is a help chat, and a real person can be asked.',
      ],
      bullets: ['One list, on your phone', 'Say yes, or ask for a change', 'A help chat, and a real person if you need one'],
      image: { src: '/img/agents/poppy.webp', tone: '#f04e6e', alt: 'Poppy, the social media manager', say: 'This week&rsquo;s posts are ready. Shall I go ahead?' },
    },
    {
      /* In place of the three "Who it is for" cards (Rob, 29 Dec 2026). No list of what it cannot do. "Need something else?" taken off (Rob, 30 Dec 2026). */
      type: 'fit', tone: 'wash', h2: 'Is Over to Flo right for you?',
      lede: 'It suits trades, salons, shops, cafes, trainers, consultants, lettings and accountancy practices. It also suits people who work for themselves.',
      yes: { title: 'Yes, when', items: [
        'You do the work and the admin too',
        'Calls and messages come in while you are busy',
        'You mean to post every week, and the week gets away from you',
        'You want to start with one employee and add more later',
        'You want to be asked first, or have the job simply done',
        'You want one clear monthly price',
      ] },
      ctas: [{ label: 'Meet the employees', href: '#agents', style: 'mint' }, { label: 'See the prices', href: '/pricing/', style: 'dark' }],
    },
    {
      type: 'split',
      h2: 'Meet your team before you sign up.',
      body: [
        'When you start, you meet your team first. You also see a real post that Poppy has written for you.',
        'You see all of it before you are asked for your contact details. Look first, then decide.',
      ],
      bullets: ['See your team', 'Read a real post written for you', 'No contact details asked until you have seen it'],
      ctas: [{ label: 'Get started', href: '/book/', style: 'mint' }],
      sample: {
        face: 'poppy', title: 'A post from Poppy', photo: 'Photo idea: you at work, mid job',
        text: 'Monday again, and the diary is open. What would you like sorted at home this month?',
        buttons: ['Approve', 'Ask for a change'],
        team: ['bella', 'iris', 'poppy', 'ellie', 'skye', 'bill', 'rev', 'paige', 'finn', 'tally', 'lex', 'roberto'],
        teamAlt: 'The twelve employees in the team',
      },
    },
    {
      type: 'faq', kicker: 'Straight answers', h2: 'Questions people ask before they start.',
      items: [
        { q: 'What is Over to Flo?', a: 'Over to Flo is a team of AI employees. Each one takes a job off your hands, such as answering your missed calls or writing your social posts. You get the whole team in one plan, set it up yourself in a few minutes, and stay in charge from your phone.' },
        { q: 'Do I need to be technical?', a: 'No. You sign up, tell Flo about yourself, and choose who to start with. Flo can read your website so you do not have to type it all out. If you get stuck, there is a help chat, and a real person can be asked.' },
        { q: 'Which employees can I start with?', a: 'Bella, Poppy, Ellie, Paige and Finn. Bella answers your missed calls on your existing number and texts you a summary, and answers the chat on your website. Poppy writes a week of social posts every Monday in your voice. Ellie writes your marketing emails and sequences, and nurtures your leads until they are ready to buy. Paige designs and builds your custom, business-ready website, then keeps refining it, week after week. Finn gets your business found on Google and in AI answers, and writes articles for your website. Iris, Skye, Bill, Rev, Tally, Lex and Roberto are coming soon.' },
        { q: 'What does it cost?', a: 'Prices are on the <a href="/pricing/">pricing page</a>. There is no setup fee. You set it up yourself in a few minutes, and you can book a demo if you would like to talk to us first.' },
        { q: 'Can I get my money back?', a: 'Yes. If it is not right for you, email us within 14 days of your first payment and we refund it in full. The details are in the <a href="/terms/#moneyback">terms</a>.' },
        { q: 'Can I stop whenever I want?', a: 'Yes. You can cancel any time, and you can pause an employee whenever you like.' },
        { q: 'Will an employee ever act without asking me?', a: 'Emails, posts, articles and web pages all wait until you approve them. Bella answers calls and website chats by herself, using the facts you have given her. When Bill opens, you can choose to let him send payment reminders by himself.' },
        { q: 'Who is behind it?', a: 'Over to Flo is made by LeadSignal. You can read how we look after your information and the terms of the service on the <a href="/privacy/">privacy page</a> and the <a href="/terms/">terms page</a>.' },
        { q: 'What if we are a larger company?', a: 'Over to Flo works for a business of any size: pick the hours you need. If you want something built around your own systems, <a href="https://revio.agency/" target="_blank" rel="noopener">REVIO</a> would be glad to help.' },
      ],
    },
  ],
};
