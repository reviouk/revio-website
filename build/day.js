/* "Watch your AI team work": one Monday at a sample business (build/blocks/day.js draws it,
 * public/day.js plays it). A list of three strings is one per sample business, in the order of
 * "businesses". First names only, all made up. Iris and Bill are not open yet. */
const caller = ['Sam', 'Priya', 'Mia'];
const writer = ['Alex', 'Ben', 'Tom'];
const payer = ['Jo', 'Dana', 'Rosie'];
const each = (fn) => [0, 1, 2].map(fn);

module.exports = {
  businesses: ['Kitchen fitter', 'Dental practice', 'Dog groomer'],
  scenes: [
    {
      id: 'flo', time: '8:30', face: 'flo', who: 'Flo', next: 'Flo', tab: 'Today',
      title: 'Flo&rsquo;s morning note',
      text: 'It is Monday. Before you start, Flo tells you what happened and what needs you.',
      lists: [
        ['What happened', [['Bella answered two calls on Friday'], ['Poppy wrote this week&rsquo;s posts']]],
        ['What needs you', [['A post to look at'], [each((i) => `A reply to ${writer[i]}`), 'Iris, coming soon'], ['An overdue invoice', 'Bill, coming soon']]],
      ],
      ask: 'When should tomorrow&rsquo;s note arrive?',
      pick: [
        { label: '7:30', done: 'Done. Tomorrow&rsquo;s note comes at 7:30.', sum: 'You moved Flo&rsquo;s morning note to 7:30.' },
        { label: '8:30', done: 'Done. Tomorrow&rsquo;s note stays at 8:30.', sum: 'You kept Flo&rsquo;s morning note at 8:30.' },
        { label: '9:00', done: 'Done. Tomorrow&rsquo;s note comes at 9:00.', sum: 'You moved Flo&rsquo;s morning note to 9:00.' },
      ],
      none: 'Flo sent your morning note.',
    },
    {
      id: 'bella', time: '10:15', face: 'bella', who: 'Bella (Receptionist)', next: 'Bella', tab: 'Today',
      title: 'A call you couldn&rsquo;t answer',
      text: 'You were busy, so Bella picked up. She answers calls by herself and texts you a summary.',
      card: 'Missed call handled',
      facts: [
        ['Caller', caller],
        ['Reason', ['A new kitchen', 'A broken filling', 'A spaniel groom']],
        ['Asked for', ['A call after 5', 'The next appointment', 'A time on Saturday']],
      ],
      quoteTop: 'Text to you',
      quote: ['Sam wants someone to measure up for a new kitchen. Please ring after 5.', 'Priya has a broken filling and would like the next appointment. Please ring back.', 'Mia&rsquo;s spaniel needs a full groom. Is there a time on Saturday?'],
      ask: 'When will you ring back?',
      pick: [
        { label: 'Ring now', done: each((i) => `On your list: ring ${caller[i]} now.`), sum: each((i) => `Bella answered ${caller[i]}&rsquo;s call. You chose to ring back now.`) },
        { label: ['Ring after 5', 'Ring at lunch', 'Ring at 5'], done: ['On your list: ring Sam after 5.', 'On your list: ring Priya at lunch.', 'On your list: ring Mia at 5.'], sum: ['Bella answered Sam&rsquo;s call. You will ring after 5.', 'Bella answered Priya&rsquo;s call. You will ring at lunch.', 'Bella answered Mia&rsquo;s call. You will ring at 5.'] },
      ],
      none: each((i) => `Bella answered a call from ${caller[i]}.`),
    },
    {
      id: 'poppy', time: '11:30', face: 'poppy', who: 'Poppy (Social media manager)', next: 'Poppy', tab: 'Approvals',
      title: 'A post waits for your yes',
      text: 'Poppy wrote it in your voice. It waits until you have had your say.',
      card: 'Monday&rsquo;s post',
      photo: ['Photo idea: your latest kitchen in daylight', 'Photo idea: the brushes you recommend', 'Photo idea: a freshly brushed dog by the door'],
      post: [
        ['Thinking about a new kitchen? Tell us the one thing you would change about yours.', 'New term, new toothbrush? Ask us at your next visit which one would suit you.', 'Muddy walk season is here. A quick brush after each one saves a lot of tangles.'],
        ['What would you change about your kitchen? Tell us.', 'Time for a new toothbrush? Ask us which one.', 'Muddy walk? Brush after it. Fewer tangles.'],
        ['Morning all. We love a kitchen chat. What is the one thing you would change about yours?', 'Hello all. Be honest, how old is your toothbrush? Ask us and we will help you pick.', 'Hello, muddy paws. A quick brush after your walk keeps the tangles away. Show us your mucky pups.'],
      ],
      approve: {
        label: 'Approve', change: 'Ask for a change', versions: ['Shorter', 'Friendlier'],
        done: 'Approved. Copy it and post it when you are ready.',
        changed: ['A shorter one. It still waits for your yes.', 'A friendlier one. It still waits for your yes.'],
        sum: { a0: 'You approved Poppy&rsquo;s post.', a1: 'You asked Poppy for a shorter post and approved it.', a2: 'You asked Poppy for a friendlier post and approved it.', c1: 'Poppy&rsquo;s shorter post is waiting for your yes.', c2: 'Poppy&rsquo;s friendlier post is waiting for your yes.' },
      },
      none: 'Poppy&rsquo;s post is waiting for your yes.',
    },
    {
      id: 'iris', time: '13:00', face: 'iris', who: 'Iris (Personal assistant)', next: 'Iris', tab: 'Approvals', soon: true,
      title: 'A reply, already drafted',
      text: 'Iris will read the email and draft an answer. You check it and send it.',
      card: each((i) => `Email from ${writer[i]}`),
      mail: ['Can you come on Thursday to look at the worktops?', 'Can I move my check-up to Friday?', 'Can we change Biscuit&rsquo;s time to Tuesday?'],
      post: [
        ['Hi Alex, Thursday works. Would 9 in the morning suit you?', 'Hi Ben, of course. Would 9 on Friday suit you?', 'Hi Tom, yes. Would 9 on Tuesday suit Biscuit?'],
        ['Hi Alex, Thursday works. Would 2 in the afternoon suit you?', 'Hi Ben, of course. Would 2 on Friday suit you?', 'Hi Tom, yes. Would 2 on Tuesday suit Biscuit?'],
      ],
      approve: {
        label: 'Send reply', swap: ['Offer 2 o&rsquo;clock', 'Offer 9 o&rsquo;clock'],
        done: each((i) => `Sent to ${writer[i]}. Only a sample, so nothing really went.`),
        changed: ['New time in the draft. Check it, then send.'],
        sum: { a0: each((i) => `You sent ${writer[i]} the reply, offering 9 o&rsquo;clock.`), a1: each((i) => `You sent ${writer[i]} the reply, offering 2 o&rsquo;clock.`), c1: each((i) => `The reply to ${writer[i]} now offers 2 o&rsquo;clock. Not sent yet.`) },
      },
      none: each((i) => `The reply to ${writer[i]} is waiting for you.`),
    },
    {
      id: 'bill', time: '14:30', face: 'bill', who: 'Bill (Accounts)', next: 'Bill', tab: 'Approvals', soon: true,
      title: 'An invoice is overdue',
      text: 'Bill will text invoices and send polite reminders at 7, 14 and 21 days. You choose whether to see them first.',
      card: '7 days overdue',
      facts: [
        ['Customer', payer],
        ['For', ['Worktop fitting', 'Treatment', 'A full groom']],
        ['Amount', ['&pound;240', '&pound;120', '&pound;55']],
      ],
      quoteTop: 'Reminder, ready to text',
      quote: ['Hi Jo, a friendly reminder that the invoice for your worktop fitting is now a week overdue. Thank you.', 'Hi Dana, a friendly reminder that your treatment invoice is now a week overdue. Thank you.', 'Hi Rosie, a friendly reminder that the invoice for the groom is now a week overdue. Thank you.'],
      pick: [
        { label: 'Send reminder', done: each((i) => `Reminder sent to ${payer[i]}. The next is due at 14 days.`), sum: each((i) => `You let Bill remind ${payer[i]}.`) },
        { label: each((i) => `${payer[i]} has paid`), done: 'Marked as paid. No more reminders.', sum: each((i) => `You marked ${payer[i]}&rsquo;s invoice as paid.`) },
      ],
      none: each((i) => `The reminder for ${payer[i]} is waiting for you.`),
    },
    {
      id: 'finn', time: '16:00', face: 'finn', who: 'Finn (SEO specialist)', next: 'Finn', tab: 'Approvals',
      title: 'An article to read',
      text: 'Finn has written an article for your website, from a question your customers ask.',
      card: 'Article for your website',
      facts: [
        ['Question', ['How long does a new kitchen take?', 'How often should I have a check-up?', 'How often does a dog need grooming?']],
        ['Planned for', 'Thursday'],
      ],
      quoteTop: 'How it starts',
      quote: ['Most of the time goes on planning. Here is what happens, week by week, so you know what to expect.', 'It depends on your teeth and gums. Here is how your dentist decides, and what happens at a visit.', 'It depends on the coat. Here is what to look for between visits, and when to book.'],
      pick: [
        { label: 'Approve', done: 'Approved. The article is ready for your website.', sum: 'You approved Finn&rsquo;s article.' },
        { label: 'Not this one', done: 'Dropped. Finn moves on to the next question.', sum: 'You turned down Finn&rsquo;s article.' },
      ],
      none: 'Finn&rsquo;s article is waiting for you.',
    },
  ],
  end: {
    id: 'end', time: '18:00', face: 'flo', who: 'Flo', next: 'the evening', tab: 'Today',
    title: 'That was your Monday',
    text: 'Flo puts the day in one place, so you finish knowing where things stand.',
    card: 'What the team did',
    empty: 'You have not played a scene yet. Start at 8:30.',
    note: 'Iris and Bill are coming soon.',
    start: { label: 'Get started', href: '/book/' },
    demo: { label: 'Book a demo', href: '/book/#diary' },
  },
};
