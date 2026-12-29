
/* The Over to Flo booking page: a short, friendly demo with a person. Same
   people as the main site, our own calendar (public/book.js), no links back to it. */
module.exports = {
  slug: 'cleardesk/book',
  title: 'Book a Demo of Over to Flo | Over to Flo by LeadSignal',
  description: 'Book a short, friendly demo of Over to Flo with a real person. See Bella and Poppy at work, ask anything, and decide in your own time. No pressure.',
  keywords: ['book over to flo demo', 'ai assistant demo uk', 'ai agents for small business demo'],
  utility: true,
  art: 'clock',
  heroImage: { src: '/img/flo/flo.webp', alt: 'Flo, the brain behind your team', say: 'Come and have a look. I&rsquo;ll be listening in.' },
  badge: 'Book a demo',
  h1: 'A friendly look at Flo, <em class="mint">with a person.</em>',
  sub: 'Would you like to see it before you sign up? Pick a time and we will show you Bella and Poppy at work, answer your questions and tell you what is coming.',
  ctas: [
    { label: 'Pick a time below', href: '#diary', style: 'mint' },
  ],
  heroProof: ['Microsoft Teams or a phone call, your choice', 'Free, no obligation', 'With a real person'],
  meetingRows: false,
  sections: [
    {
      type: 'cards', id: 'start', h2: 'What brings you here?', cols: 3,
      items: [
        { href: '#diary', face: 'bella', title: 'I have a job in mind', text: 'Tell us about it when you book. We will show you which employee does it, and how.', meta: 'Pick a time' },
        { href: '#diary', face: 'rev', title: 'I am choosing for my team', text: 'Bring the others along. You see it live and everyone can ask their own questions.', meta: 'Pick a time' },
        { href: '/#agents', face: 'poppy', title: 'I would like to look round first', text: 'Meet all twelve employees and see an example of what each one does.', meta: 'Meet the employees' },
      ],
      note: 'Have a quick question? Open the chat in the corner of this page. It answers at any time.',
    },
    { type: 'booking', own: true, tone: 'wash', kicker: 'The diary', h2: 'Choose a time.', lede: 'Pick a day, then a time. Meet us on Microsoft Teams or ask us to ring you.' },
    {
      type: 'tasks', id: 'jobs', h2: 'Jobs you can hand over.',
      lede: 'Pick a part of your business and see who takes care of what. Ask us about any of them in the demo.',
      groups: [
        { title: 'Marketing and content', jobs: [
          ['poppy', 'Write a week of social posts in your voice'], ['poppy', 'Suggest a photo for every post'],
          ['ellie', 'Turn your news into a newsletter'], ['ellie', 'Welcome new leads by email'],
          ['paige', 'Build a website of up to five pages'], ['finn', 'Check your website every week'],
          ['finn', 'Help you show up in search and AI answers'], ['ellie', 'Get back in touch with past customers'],
        ] },
        { title: 'Admin, day to day', jobs: [
          ['bella', 'Answer the calls you miss'], ['bella', 'Reply to visitors on your website chat'],
          ['iris', 'Sort your inbox and draft the replies'], ['iris', 'Keep your diary in order'],
          ['bill', 'Send invoices and chase the late ones'], ['lex', 'Draft simple agreements in plain English'],
          ['roberto', 'Write a job advert'], ['roberto', 'Put applications in order for you'],
        ] },
        { title: 'Sales and growth', jobs: [
          ['skye', 'Find businesses that suit yours'], ['skye', 'Email them from your own inbox and follow up'],
          ['skye', 'Book calls in your diary'], ['bella', 'Take the details of every new enquiry'],
          ['rev', 'Keep track of every enquiry and quote'], ['ellie', 'Follow up a quote that has gone quiet'],
          ['bill', 'Remind customers at 7, 14 and 21 days'], ['tally', 'Send you a plain report every Monday'],
        ] },
      ],
      note: 'Bella and Poppy are ready now. The others are coming soon.',
    },
    {
      type: 'steps', tone: 'wash', kicker: 'How it goes', h2: 'Three easy steps.',
      items: [
        { title: 'Pick a time', text: 'Choose a day and time. The details arrive by email.' },
        { title: 'Have a look', text: 'We show you the employees and answer your questions. Bring anything you like.' },
        { title: 'Decide in your own time', text: 'If you like it, sign up and set it up yourself in a few minutes. If not, no problem.' },
      ],
    },
    {
      type: 'faq', kicker: 'Practical', h2: 'About the demo.',
      items: [
        { q: 'Who will I be talking to?', a: 'A real person from the Over to Flo team, who can answer your questions about what the employees do today.' },
        { q: 'Is it really free?', a: 'Yes. No charge and no obligation.' },
        { q: 'Can I ask about an employee that is coming soon?', a: 'Yes. Say which one when you book and we will tell you what we can, and let you know when it is ready.' },
        { q: 'What if I need to move it?', a: 'The booking email has a link to move or cancel it, up to the time it starts.' },
      ],
    },
  ],
};
