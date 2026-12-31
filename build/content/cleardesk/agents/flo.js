/* Flo's own page (Rob, 29 Dec 2026). Flo is the brain behind the team, included with every employee.
   Everything here works today: ClearDesk docs/FLO.md. */
const card = (icon, title, text) => ({ icon, title, text });
module.exports = {
  slug: 'cleardesk/agents/flo',
  meetingRows: false,
  title: 'Flo: The Brain Behind Your AI Employees | Over to Flo',
  description: 'Flo gets to know your business, sends a short brief every morning, suggests what to do next and turns your ideas into a plan. Included with every employee.',
  keywords: ['ai business assistant', 'ai daily brief', 'ai employees for business', 'ai business planner', 'small business daily summary'],
  art: 'chat',
  heroImage: { src: '/img/flo/flo.webp', tone: '#7c5cff', alt: 'Flo, the brain behind your team', say: 'Hi, I&rsquo;m Flo. Let&rsquo;s save you some time. Hand over your tasks.' },
  crumbs: [{ label: 'The employees', href: '/#agents' }],
  crumbLabel: 'Flo',
  badge: 'Flo',
  h1: 'Meet Flo. <em class="mint">The brain behind your team.</em>',
  sub: 'Flo gets to know your business, looks at what has been done every day and tells you what matters. It comes with every employee, at no extra charge.',
  ctas: [
    { label: 'Get started', href: '/book/', style: 'mint' },
    { label: 'Meet the employees', href: '/#agents', style: 'ghost' },
  ],
  heroProof: ['A short brief every morning', 'Ideas for what to do next', 'Included with every employee'],
  sections: [
    {
      type: 'cards', kicker: 'What it does for you', h2: 'What Flo does for you.', cols: 3,
      items: [
        card('people', 'Gets to know your business', 'Tell it what you do, or let it read your website. Add anything new whenever you like, and your employees use it.'),
        card('mail', 'Sends your daily brief', 'A few lines each morning on what your team did, at the time you choose.'),
        card('spark', 'Suggests what to do next', 'Up to three ideas, based on what is happening in your business.'),
        card('target', 'Turns an idea into a plan', 'Say what you would like to do. Flo sets out the steps and waits for your go ahead.'),
        card('tick', 'Keeps approvals together', 'Anything an employee needs from you waits in one list, on your phone.'),
        card('chat', 'Answers your questions', 'Ask Flo how something works, or what needs you today.'),
      ],
    },
    {
      type: 'steps', tone: 'wash', kicker: 'How it works', h2: 'A day with Flo.',
      items: [
        { title: 'Read your brief', text: 'Calls answered, posts sent and new contacts, in a few lines.' },
        { title: 'See what needs you', text: 'Say yes, or ask for a change.' },
        { title: 'Tell Flo your idea', text: 'An offer, an event, or something you keep putting off.' },
        { title: 'Give the go ahead', text: 'Flo turns the plan into a list of tasks for you to tick off.' },
      ],
    },
    {
      type: 'related', kicker: 'The team', h2: 'Who Flo works with.',
      items: [
        { href: '/agents/receptionist/', icon: 'chat', title: 'Bella (Receptionist)', text: 'Answers your missed calls and your website chat.', meta: 'See the employee' },
        { href: '/agents/marketing/', icon: 'spark', title: 'Poppy (Social media manager)', text: 'Plans and writes a week of social posts in your voice.', meta: 'See the employee' },
        { href: '/agents/personal-assistant/', icon: 'calendar', title: 'Iris (Personal assistant)', text: 'Will sort your inbox and keep your diary. Coming soon.', meta: 'See the employee' },
      ],
    },
    {
      type: 'faq', tone: 'wash', kicker: 'Straight answers', h2: 'Questions about Flo.',
      items: [
        { q: 'Does Flo cost extra?', a: 'No. Flo comes with every employee. You only pay for the employees you choose.' },
        { q: 'What does Flo know about my business?', a: 'What you tell it, what it reads on your website if you let it, and the work your employees have done. You can see your business details and change them at any time.' },
        { q: 'Can I turn the daily brief off?', a: 'Yes. You can change its time or switch it off in My Flo.' },
        { q: 'Does Flo act without asking?', a: 'Flo suggests, plans and reports. When it hands a job to an employee, the finished work still waits for your yes.' },
      ],
    },
    {
      type: 'cta', h2: 'Hand it over to Flo.', text: 'Pick one employee to begin with. Flo comes too.',
      ctas: [{ label: 'Get started', href: '/book/', style: 'mint' }, { label: 'See the prices', href: '/pricing/', style: 'ghost' }],
    },
  ],
};
