/* Over to Flo employee page. Roberto, HR and recruitment, added 29 Dec 2026 (Rob).
   Coming soon, no price yet. It never ranks people: the owner sees and decides on every applicant (ClearDesk docs/ROBERTO.md). */
const card = (icon, title, text) => ({ icon, title, text });
module.exports = {
  slug: 'cleardesk/agents/recruitment',
  meetingRows: false,
  title: 'Roberto: AI HR and Recruitment Assistant | Over to Flo',
  description: 'Coming soon: Roberto will write your job adverts, keep every application in one list and get interviews booked. You decide who to meet and who to hire.',
  keywords: ['ai recruitment assistant', 'ai hr assistant small business', 'ai job advert writer', 'help hiring staff small business', 'ai interview scheduling'],
  art: 'chat',
  heroImage: { src: '/img/agents/roberto.webp', tone: '#5f93c9', alt: 'Roberto, HR and recruitment', say: 'Hi, I&rsquo;m Roberto. I will help you find your next person.' },
  crumbs: [{ label: 'The employees', href: '/#agents' }],
  crumbLabel: 'Roberto (HR and recruitment)',
  badge: 'Coming soon: Roberto (HR and recruitment)',
  h1: 'Need a new starter? <em class="mint">Hand it to Roberto.</em>',
  sub: 'Roberto is getting ready to write your job advert, keep every application in one list and get the interviews in your diary. You decide who to meet and who to hire. Tell us you are interested and we will let you know when he is ready.',
  ctas: [
    { label: 'Tell me when he is ready', href: '#notify', style: 'mint' },
    { label: 'Meet the employees working now', href: '/#agents', style: 'ghost' },
  ],
  heroProof: ['Job adverts in your own words', 'Applications in one tidy list', 'You choose who to hire'],
  sections: [
    {
      type: 'cards', kicker: 'What it will do for you', h2: 'What Roberto will do for you.', cols: 3,
      items: [
        card('doc', 'Writes the job advert', 'Tell him who you need. He will write the advert, ready for you to check and post.'),
        card('people', 'Keeps applications together', 'Every application in one list, next to the things you said matter for the job.'),
        card('chat', 'Drafts your replies', 'A reply for every applicant, for you to check before it goes.'),
        card('calendar', 'Books the interviews', 'Offers times that suit your diary and sends a reminder.'),
        card('spark', 'Prepares your questions', 'Interview questions for the job, the same set for everyone you meet.'),
        card('tick', 'Gets the first day ready', 'A checklist for your new starter, from paperwork to who shows them round.'),
      ],
    },
    {
      type: 'steps', tone: 'wash', kicker: 'How it works', h2: 'How it will work.',
      items: [
        { title: 'Say who you need', text: 'The job, the hours, the pay and what matters most.' },
        { title: 'Check the advert', text: 'Change anything you like, then post it where you want it seen.' },
        { title: 'See who applied', text: 'One list, showing how each person meets what you asked for.' },
        { title: 'Choose who to meet', text: 'Roberto will get the interviews booked. The hiring is up to you.' },
      ],
    },
    {
      type: 'cards', kicker: 'You stay in charge', h2: 'People decide about people.', cols: 3,
      items: [
        card('shield', 'You make every decision', 'Roberto will never turn anyone down or offer anyone a job. That is always you.'),
        card('target', 'Only what matters for the job', 'Each application is set against the list you wrote, in the person&rsquo;s own words.'),
        card('mail', 'Nothing goes without your approval', 'Adverts and replies wait for you to read them first.'),
      ],
    },
    {
      type: 'checks', tone: 'wash', kicker: 'Who it is for', h2: 'Who Roberto is for.', lede: 'Roberto suits a business that hires without an HR department.',
      groups: [{ title: 'A good fit', items: ['You are taking on your first person', 'You hire a few times a year', 'Applications are landing in your inbox between jobs'] }],
    },
    {
      type: 'related', kicker: 'Works with the rest of the team', h2: 'Every employee uses what Flo knows about you.',
      items: [
        { href: '/agents/legal/', icon: 'doc', title: 'Lex (Legal)', text: 'Will draft simple agreements in plain English. Coming soon.', meta: 'See the employee' },
        { href: '/agents/personal-assistant/', icon: 'calendar', title: 'Iris (Personal assistant)', text: 'Will sort your inbox and keep your diary. Coming soon.', meta: 'See the employee' },
        { href: '/agents/marketing/', icon: 'spark', title: 'Poppy (Social media manager)', text: 'Plans and writes a week of social posts in your voice.', meta: 'See the employee' },
      ],
    },
    {
      type: 'faq', tone: 'wash', kicker: 'Straight answers', h2: 'Questions about Roberto.',
      items: [
        { q: 'When will he be ready?', a: 'We do not have a date to give you yet. Use "Tell me when he is ready" and we will contact you once he is working.' },
        { q: 'Will he decide who gets the job?', a: 'No. Roberto will show you how each person meets what you asked for. You decide who to meet and who to hire.' },
        { q: 'Does he give employment law advice?', a: 'No. Roberto will help with the everyday work of hiring. For advice about employment law, speak to a qualified adviser.' },
        { q: 'What will it cost?', a: 'Nothing extra. Every plan has the whole team in it, so Roberto will join the plan you are on at no extra cost.' },
        { q: 'How is he different from Lex?', a: 'Roberto will help you find and welcome new people. Lex (Legal) will draft simple agreements and explain contracts in plain English.' },
      ],
    },
    {
      type: 'cta', id: 'notify', h2: 'Hiring soon? Ask to be told.', text: 'Leave your details and we will let you know when Roberto is ready. Bella, Poppy, Ellie, Paige and Finn are ready to start now.',
      ctas: [
        { label: 'Book a demo', href: '/book/', style: 'mint' },
        { label: 'Meet the employees working now', href: '/#agents', style: 'ghost' },
      ],
      note: 'Mention Roberto when you book and we will tell you when he is ready.',
    },
  ],
};
