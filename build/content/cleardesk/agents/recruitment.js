/* Over to Flo employee page. Roberto, HR and recruitment, added 29 Dec 2026 (Rob).
   Coming soon, no price yet. It puts applications in order; the owner always decides. */
const card = (icon, title, text) => ({ icon, title, text });
module.exports = {
  slug: 'cleardesk/agents/recruitment',
  meetingRows: false,
  title: 'Roberto: AI HR and Recruitment Assistant | Over to Flo',
  description: 'Coming soon: Roberto will write your job adverts, put applications in order and get interviews booked. You decide who to meet and who to hire.',
  keywords: ['ai recruitment assistant', 'ai hr assistant small business', 'ai job advert writer', 'help hiring staff small business', 'ai interview scheduling'],
  art: 'chat',
  heroImage: { src: '/img/agents/roberto.webp', tone: '#5f93c9', alt: 'Roberto, HR and recruitment', say: 'Hi, I&rsquo;m Roberto. I will help you find your next person.' },
  crumbs: [{ label: 'The employees', href: '/#agents' }],
  crumbLabel: 'Roberto (HR and recruitment)',
  badge: 'Coming soon: Roberto (HR and recruitment)',
  h1: 'Need a new starter? <em class="mint">Hand it to Roberto.</em>',
  sub: 'Roberto is getting ready to write your job advert, put the applications in order and get the interviews in your diary. You decide who to meet and who to hire. Tell us you are interested and we will let you know when it is ready.',
  ctas: [
    { label: 'Tell me when it is ready', href: '#notify', style: 'mint' },
    { label: 'Meet the employees working now', href: '/#agents', style: 'ghost' },
  ],
  heroProof: ['Job adverts in your own words', 'Applications in one tidy list', 'You choose who to hire'],
  sections: [
    {
      type: 'cards', kicker: 'What it will do for you', h2: 'What Roberto will do for you.', cols: 3,
      items: [
        card('doc', 'Writes the job advert', 'Tell it who you need. It will write the advert, ready for you to check and post.'),
        card('people', 'Puts applications in order', 'Every application in one list, next to the things you said matter for the job.'),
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
        { title: 'See who applied', text: 'One list, in order, with the reasons next to each name.' },
        { title: 'Choose who to meet', text: 'Roberto will get the interviews booked. The hiring is up to you.' },
      ],
    },
    {
      type: 'cards', kicker: 'You stay in charge', h2: 'People decide about people.', cols: 3,
      items: [
        card('shield', 'You make every decision', 'Roberto will never turn anyone down or offer anyone a job. That is always you.'),
        card('target', 'Only what matters for the job', 'Applications are compared with the list you wrote, and you can see why each one sits where it does.'),
        card('mail', 'Nothing goes without your yes', 'Adverts and replies wait for you to read them first.'),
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
        { q: 'When will it be ready?', a: 'We do not have a date to give you yet. Use "Tell me when it is ready" and we will contact you once it is working.' },
        { q: 'Will it decide who gets the job?', a: 'No. Roberto will put applications in order and show you why. You decide who to meet and who to hire.' },
        { q: 'Does it give employment law advice?', a: 'No. Roberto will help with the everyday work of hiring. For advice about employment law, speak to a qualified adviser.' },
        { q: 'What will it cost?', a: 'It does not have a price yet. We will share it when we can.' },
        { q: 'How is it different from Lex?', a: 'Roberto will help you find and welcome new people. Lex (Legal) will draft simple agreements and explain contracts in plain English.' },
      ],
    },
    {
      type: 'cta', id: 'notify', h2: 'Hiring soon? Ask to be told.', text: 'Leave your details and we will let you know when Roberto is ready. The employees working today are ready to start now.',
      ctas: [
        { label: 'Book a demo', href: '/book/', style: 'mint' },
        { label: 'Meet the employees working now', href: '/#agents', style: 'ghost' },
      ],
      note: 'Mention Roberto when you book and we will tell you when it is ready.',
    },
  ],
};
