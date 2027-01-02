/* "Watch your AI team work": one Monday at a sample business (build/blocks/day.js draws it,
 * public/day.js plays it). A list of four strings is one per sample business, in the order of
 * "businesses". First names only, all made up. Iris and Bill are not open yet.
 * The first three are the trades we launch with (Rob, 2 January 2027). No health business: we are not
 * approved to hold medical details. Nobody in a scene gives advice about gas or electrics. */
const businesses = ['Plumber', 'Electrician', 'Builder', 'Kitchen fitter'];
const caller = ['Sam', 'Priya', 'Mia', 'Owen'];
const writer = ['Alex', 'Ben', 'Tom', 'Nina'];
const payer = ['Jo', 'Dana', 'Rosie', 'Leah'];
const later = ['at lunch', 'at lunch', 'at 5', 'after 5'];
const visit = ['Thursday', 'Friday', 'Tuesday', 'Thursday'];
const unpaid = ['the invoice for your boiler service', 'the invoice for your new fuse box', 'the invoice for the first stage of your extension', 'the invoice for your worktop fitting'];
const each = (fn) => businesses.map((b, i) => fn(i));

module.exports = {
  businesses,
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
        ['Reason', ['No hot water', 'A price for a car charger', 'An extension', 'A new kitchen']],
        ['Asked for', ['A visit today', 'A price this week', 'A visit on Saturday', 'A call after 5']],
      ],
      quoteTop: 'Text to you',
      quote: ['Sam&rsquo;s boiler has stopped heating the water. Sam would like a visit today. Please ring back.', 'Priya would like a car charger on the drive, and a price this week. Please ring back.', 'Mia is planning an extension and would like you to visit on Saturday. Please ring back.', 'Owen wants someone to measure up for a new kitchen. Please ring after 5.'],
      ask: 'When will you ring back?',
      pick: [
        { label: 'Ring now', done: each((i) => `On your list: ring ${caller[i]} now.`), sum: each((i) => `Bella answered ${caller[i]}&rsquo;s call. You chose to ring back now.`) },
        { label: each((i) => `Ring ${later[i]}`), done: each((i) => `On your list: ring ${caller[i]} ${later[i]}.`), sum: each((i) => `Bella answered ${caller[i]}&rsquo;s call. You will ring ${later[i]}.`) },
      ],
      none: each((i) => `Bella answered a call from ${caller[i]}.`),
    },
    {
      id: 'poppy', time: '11:30', face: 'poppy', who: 'Poppy (Social media manager)', next: 'Poppy', tab: 'Approvals',
      title: 'A post for you to approve',
      text: 'Poppy wrote it in your voice. Nothing goes out until you approve it.',
      card: 'Monday&rsquo;s post',
      photo: ['Photo idea: a hand on a radiator valve', 'Photo idea: a garden lit up in the evening', 'Photo idea: before and after, from the same spot', 'Photo idea: your latest kitchen in daylight'],
      post: [
        ['Is your radiator cold at the top? It may have air in it. Letting the air out only takes a few minutes, and we can show you how.', 'Coming home in the dark? Tell us where one more outdoor light would help you most.', 'This is the same wall, before and after. What would you do with one more room?', 'Thinking about a new kitchen? Tell us the one thing you would change about yours.'],
        ['A radiator that is cold at the top may have air in it. Ask us how to let it out.', 'Where would one more outdoor light help you most? Tell us.', 'Before and after. What would you do with one more room?', 'What would you change about your kitchen? Tell us.'],
        ['Morning all. Is your radiator warm at the bottom and cold at the top? It may have air in it. Ask us and we will talk you through it.', 'Evening all. Who else is still hunting for the door key in the dark? Tell us where one more light would help.', 'Hello all. This is the same spot with a very different view. What would you do with one more room?', 'Morning all. We love a kitchen chat. What is the one thing you would change about yours?'],
      ],
      approve: {
        label: 'Approve', change: 'Ask for a change', versions: ['Shorter', 'Friendlier'],
        done: 'Approved. Poppy will post it for you today.',
        changed: ['Here is a shorter one. It still needs your approval.', 'Here is a friendlier one. It still needs your approval.'],
        sum: { a0: 'You approved Poppy&rsquo;s post.', a1: 'You asked Poppy for a shorter post and approved it.', a2: 'You asked Poppy for a friendlier post and approved it.', c1: 'Poppy&rsquo;s shorter post is waiting in Approvals.', c2: 'Poppy&rsquo;s friendlier post is waiting in Approvals.' },
      },
      none: 'Poppy&rsquo;s post is waiting in Approvals.',
    },
    {
      id: 'iris', time: '13:00', face: 'iris', who: 'Iris (Personal assistant)', next: 'Iris', tab: 'Approvals', soon: true,
      title: 'A reply, already drafted',
      text: 'Iris will read the email and draft an answer. You check it and send it.',
      card: each((i) => `Email from ${writer[i]}`),
      mail: ['Can you come on Thursday to fit the new tap?', 'Can you come on Friday to look at the fuse box?', 'Can we meet on Tuesday to go over the plans?', 'Can you come on Thursday to look at the worktops?'],
      post: [
        each((i) => `Hi ${writer[i]}, ${visit[i]} works. Would 9 in the morning suit you?`),
        each((i) => `Hi ${writer[i]}, ${visit[i]} works. Would 2 in the afternoon suit you?`),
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
        ['For', ['Boiler service', 'New fuse box', 'Extension, first stage', 'Worktop fitting']],
        ['Amount', ['&pound;95', '&pound;480', '&pound;2,400', '&pound;240']],
      ],
      quoteTop: 'Reminder, ready to text',
      quote: each((i) => `Hi ${payer[i]}, a friendly reminder that ${unpaid[i]} is now a week overdue. Thank you.`),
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
        ['Question', ['Why does my boiler keep losing pressure?', 'When does a house need rewiring?', 'How long does an extension take?', 'How long does a new kitchen take?']],
        ['Planned for', 'Thursday'],
      ],
      quoteTop: 'How it starts',
      quote: ['There are a few common reasons. Here is what to look at first, and when to call someone in.', 'The age of the wiring is only part of it. Here are the signs to look for, and who should check them.', 'Planning takes longer than most people think. Here is what happens, stage by stage, so you know what to expect.', 'Most of the time goes on planning. Here is what happens, week by week, so you know what to expect.'],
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
