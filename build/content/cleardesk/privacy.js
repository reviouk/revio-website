const S = require('../../site');

/* Over to Flo privacy policy. Footer link only, not in the main nav.
   The service is sold by Lead Signal AI Technologies Limited (Rob, 23 Nov 2026),
   the same company that runs LeadSignal. Company details match LeadSignal's own
   published privacy page. No ICO registration number is published, so none is given. */
/* Said only while Google Analytics is switched on (build/site.js), so it stays true. */
const ga = S.CLEARDESK.GA_ID;
const updated = (ga && S.CLEARDESK.GA_PRIVACY_DATE) || '31 December 2026';
const analytics = !ga ? '' : `<h2 id="website-analytics">17. Google Analytics on our website</h2>
<p>This section is about visitors to our own website, overtoflo.ai. We use Google Analytics to see which pages help. Google is our supplier for this.</p>
<ul>
<li><strong>Only if you choose Accept.</strong> Until you do, we ask nothing of Google Analytics and it sets no cookies. We rely on your consent.</li>
<li><strong>What is measured:</strong> the pages you view, the website or campaign you came from, whether a demo was booked or sign-up pressed, your kind of device and browser, and roughly where you are, such as your country or town. We do not send Google what you type into a form, your name, your email address or your phone number.</li>
<li><strong>No adverts.</strong> We have switched the advertising features off.</li>
<li><strong>Cookies:</strong> Google Analytics sets cookies whose names start with _ga. They last up to 6 months. We also keep a note of your choice in your browser, and ask again after 6 months.</li>
<li><strong>How long it is kept:</strong> we set Google Analytics to keep user data and event data for 2 months. Totals that do not identify anyone, such as visits to a page, stay in our reports for longer.</li>
<li><strong>Changing your mind:</strong> choose Cookie choices at the foot of any page. Decline removes the cookies. If your browser sends the Global Privacy Control signal, we treat it as Decline.</li>
</ul>

`;

const html = `
<p class="updated">Last updated: ${updated}</p>

<h2 id="who">1. Who we are</h2>
<p>Over to Flo is a service run by Lead Signal AI Technologies Limited, a company registered in England and Wales, company number 17361862. Our registered office is 22 The Ridgeway, Flitwick, Bedford, MK45 1DH. Our main office is ${S.ADDRESS}.</p>
<p>We also run LeadSignal.</p>
<p>To ask a question about this policy or your data, email <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>. It goes to a person.</p>
<p>Over to Flo gives a business a team of AI employees, led by Flo. They are software, not people. They can answer calls and website chats, look after an inbox and a diary, keep customer records, write posts, emails and web pages, and chase unpaid invoices. We call the business that signs up <strong>the client</strong>. Which of these apply depends on what the client switches on and connects.</p>

<h2 id="roles">2. Our two roles</h2>
<p>We act in two different roles, and the rules differ for each.</p>
<ul>
<li><strong>Processor.</strong> When the team handles the client's calls, email, calendar, contacts and invoices, it handles personal data about the client's customers, suppliers and contacts. The client decides why and how that data is used. We process it only on the client's instructions. The client is the controller. The agreement between us about this data is in section 10 of our <a href="/terms/#data">terms</a>.</li>
<li><strong>Controller.</strong> For the client's own account details, billing records and our dealings with the client, we decide how the data is used. We are the controller.</li>
</ul>
<p>If you are a customer or caller of one of our clients and want to use your rights, please ask that business first. We will help them answer you.</p>

<h2 id="data">3. What data we process</h2>
<h3>Calls</h3>
<ul>
<li>The caller's number, the time and length of the call.</li>
<li>A recording of the call and a written transcript.</li>
<li>A summary and any details the caller gives, such as name, address, job and preferred time.</li>
<li>If the client has the team book appointments: the caller's name, number, and the appointment they chose. It goes in the client's own diary, and the caller may get one text to confirm it.</li>
</ul>
<h3>Email</h3>
<ul>
<li>Messages, drafts and attachments in the mailboxes the client connects, including senders, recipients, subjects and content.</li>
<li>Labels or categories added when the inbox is sorted.</li>
</ul>
<h3>Calendar</h3>
<ul>
<li>Events, times, attendees and locations in the calendars the client connects.</li>
</ul>
<h3>Invoices</h3>
<ul>
<li>Invoice numbers, amounts, due dates, payment status and customer contact details from the client's invoicing software.</li>
<li>Reminders the team sends and the replies to them.</li>
</ul>
<h3>Contacts and enquiries</h3>
<ul>
<li>The client's customers and prospects: names, contact details, notes, history, the type of customer they are and the service they asked about.</li>
<li>Enquiries sent through forms on the client's website and pages, and how the person found the client, where that is known.</li>
<li>Marketing emails the client sends through us: who they went to, and whether they arrived or the person unsubscribed.</li>
</ul>
<h3>Website chats</h3>
<ul>
<li>What visitors type into the chat on a client's website, and any contact details they give.</li>
</ul>
<h3>Meetings</h3>
<ul>
<li>If the client uses the note taker: the names of the people in the meeting, a written transcript and the notes made from it.</li>
</ul>
<h3>Files and pictures</h3>
<ul>
<li>Files the client adds to Flo&rsquo;s brain, and pictures from the client's own website or uploads. We remove the location details stored inside pictures used on web pages.</li>
</ul>
<h3>Account and billing</h3>
<ul>
<li>The client's name, business name, address, email, phone number and the people they add to the account.</li>
<li>Their price list, opening hours and preferences, which tell the team how to work.</li>
<li>Plan, invoices and payment records. We do not store full card numbers.</li>
<li>When someone signs in to My Flo: the date, and the internet address and type of browser of their device.</li>
<li>A record of sign-ins and important changes, such as deleting a contact or changing the plan.</li>
</ul>
<h3>Special category data</h3>
<p>The service is not built to collect health or other special category data. Callers or emails may mention it anyway, for example a customer saying why they need an appointment. We treat it with the same care and use it only to deal with the call or message.</p>

<h2 id="why">4. Why we use data, and our lawful bases</h2>
<p>Under UK GDPR we need a lawful basis for each use.</p>
<ul>
<li><strong>Client customer data (we are the processor).</strong> The client is responsible for its own lawful basis, usually legitimate interests or contract, for example answering a customer's call or chasing an invoice that is owed. We use the data only to provide the service.</li>
<li><strong>Account and service data (we are the controller).</strong> We rely on <em>contract</em> to set up and run the service, and on <em>legitimate interests</em> to keep it secure, prevent misuse and improve it.</li>
<li><strong>Billing records.</strong> We rely on <em>legal obligation</em> to keep accounting records.</li>
<li><strong>Marketing to businesses.</strong> We rely on <em>legitimate interests</em> or <em>consent</em>, depending on the channel. You can opt out at any time.</li>
</ul>

<h2 id="recordings">5. Call recording</h2>
<p>Calls the team answers are recorded and transcribed. Every caller is told at the start of the call that they are speaking to an automated assistant and that the call is recorded. The client is responsible for any wider notice to its own customers, and we give the client wording to use.</p>
<p>We record to take accurate messages, book the right slot, resolve disagreements about what was said and check that the service is working well.</p>

<h2 id="ai">6. How we use AI</h2>
<p>The team uses artificial intelligence. The text needed for each job is processed by AI model providers to sort, summarise, answer and draft. They act for us under business terms that restrict how they use the data.</p>
<ul>
<li>The AI that writes, sorts and answers chats is not trained on your content. Our phone service may use call data to improve its own AI, after names and other identifying details are taken out.</li>
<li>Answering calls and website chats happens by itself. Work that goes out in the client's name, such as an email, a post or an invoice reminder, waits for the client's approval, unless the client has turned on a setting that lets that kind of work go without asking.</li>
<li>When the client changes a draft, Flo may keep a short note of the wording they prefer. The client can see and delete these notes in Flo&rsquo;s brain.</li>
<li>The team does not make decisions that have a legal or similarly significant effect on a person. The client stays in charge.</li>
</ul>
<p><strong>The chat on this website.</strong> The chat is answered by Flo, an AI assistant. What you type is processed by an AI model provider on the same terms, and is stored so our team can read it and follow up. If you give an email address or a phone number, we use it to reply to your enquiry. Please do not put card or bank details in the chat.</p>
<p><strong>The chat on a client's website.</strong> A client can put our chat on its own website. It is answered by an AI assistant, which says so. The client can read the conversation, and we handle it for the client.</p>
<p><strong>Speaking instead of typing.</strong> The Speak button in the app uses the speech feature of the web browser. Some browsers send the sound to the company that makes the browser to turn it into text. We receive only the text.</p>
<p id="demos"><strong>Booking a demo.</strong> When you book a demo on this website we keep your name, email address, the time you chose and anything else you tell us, such as your business name or phone number. We use them to run the demo and reply to you. The booking goes in our own Microsoft 365 diary. We delete it from our booking system within a year of the demo.</p>
<p><strong>Poppy's weekly research.</strong> Before she writes a client's posts, Poppy (Social media manager) runs one web search for trends, using only the client's type of business and the areas it works in. If the client names other businesses' websites, Poppy reads the public pages of up to five of them, at most four pages each. She follows each website's instructions to automated readers (robots.txt) and does not read social networks. Poppy looks for business topics, not information about people. She keeps only page titles, web addresses and short summaries, for 12 weeks.</p>

<h2 id="google">7. Google user data</h2>
<p>This section applies when the client connects a Google account to Over to Flo.</p>
<h3>What we access</h3>
<p>Only the Google account, and only the parts, that the client chooses to connect:</p>
<ul>
<li>Gmail messages, labels and drafts;</li>
<li>Google Calendar events and free times;</li>
<li>the Google Drive files the client picks in Google's own file picker, and no others;</li>
<li>a Google Sheet that we make for the client when they connect Google Sheets and ask for one;</li>
<li>Google Analytics visitor figures for the website the client chooses;</li>
<li>for signing in with Google, the name and email address of the person signing in.</li>
</ul>
<h3>How we use it</h3>
<p>We use Google data only to provide the features the client can see and use:</p>
<ul>
<li>sorting and labelling the inbox, and filing email away if the client switches that on;</li>
<li>drafting replies and follow ups, and sending the ones the client approves;</li>
<li>if the client uses Skye (Sales rep), reading replies and sending the answers they approve. From a Google account, Skye only writes to people who have already been in touch with the client or agreed to hear from them;</li>
<li>learning how the client writes from emails they have sent, so drafts sound like them;</li>
<li>showing the day's meetings, finding free times and making the bookings the client approves;</li>
<li>if the client switches on the note taker, finding the meeting links in their diary;</li>
<li>letting the client's team use the files they picked;</li>
<li>showing a report of their website visitors, and setting up Google Analytics if they ask us to;</li>
<li>signing them in.</li>
</ul>
<h3>What we keep</h3>
<ul>
<li>The sign-in keys, encrypted.</li>
<li>For each email we sort, its ID, label and time. We also keep short encrypted notes on the client's writing style and contacts, and an encrypted morning summary.</li>
<li>A draft waiting for approval holds an extract of the message it answers, which we wipe once it is decided.</li>
<li>For Skye's emails: who was written to, the words the client approved, whether each was sent, and encrypted extracts of replies.</li>
<li>Details of meetings the note taker is to join, encrypted, and the notes from them.</li>
<li>Files picked from Drive, in Flo&rsquo;s brain until they delete them.</li>
<li>The figures in the weekly visitor report, with that report.</li>
</ul>
<h3>Google data and AI</h3>
<p>What is needed for one job, and no more, goes to companies working for us under written terms:</p>
<ul>
<li><strong>An AI model provider</strong>, to sort, summarise, answer and draft.</li>
<li><strong>An AI picture provider</strong>, when a picture is made for a post or a page. It gets a short description and some of the words the picture goes with, which may draw on a Drive file the client added. It does not get emails, diary events or Analytics figures.</li>
<li><strong>A meeting notes provider</strong>, if the client switches on the note taker. It gets the meeting link from the diary, joins the meeting and makes the transcript.</li>
</ul>
<p>Google data is not used to train AI models. Our hosting company stores the data we keep.</p>
<h3>What we do not do</h3>
<ul>
<li>We do not sell Google user data.</li>
<li>We do not use it for advertising, including retargeting or interest-based advertising.</li>
<li>We do not use it to develop, improve or train generalised AI or machine learning models.</li>
<li>We do not transfer it to others, except as needed to provide or improve these user-facing features, to comply with applicable law, or as part of a merger, acquisition or sale of assets where the user has given consent.</li>
<li>Our staff do not read it unless the user gives permission for a specific support request, it is needed for security purposes such as investigating abuse, or the law requires it.</li>
</ul>
<h3>Compliance statement</h3>
<p>Over to Flo's use and transfer of information received from Google APIs to any other app will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener">Google API Services User Data Policy</a>, including the Limited Use requirements.</p>
<h3>Disconnecting</h3>
<p>The client can disconnect at any time in My Flo, where they connected: with Iris (Personal assistant), Skye (Sales rep) or Tally (Data analyst), in Flo&rsquo;s brain or in Tools. We then delete the stored sign-in keys. If two employees use the same inbox, the key is kept until both are disconnected. They can also remove our access at <a href="https://myaccount.google.com/linkedapps" rel="noopener">myaccount.google.com/linkedapps</a>. To have anything else we stored from Google deleted, email <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>. The <a href="/help/#email">help page</a> has the steps.</p>

<h2 id="microsoft">8. Microsoft account data</h2>
<p>This section applies when the client connects a Microsoft account: Outlook email, the diary or OneDrive.</p>
<h3>What we access</h3>
<p>Only the parts the client chooses to connect:</p>
<ul>
<li>the name and email address of the account;</li>
<li>Outlook messages, drafts and folders;</li>
<li>diary events and free times;</li>
<li>in OneDrive, the folders the client opens in our file list and the files they pick. The permission Microsoft gives lets us read files. We copy only the ones picked.</li>
</ul>
<h3>How we use it and what we keep</h3>
<p>We use it for the same features as <a href="#google">Google data</a>: sorting the inbox, drafting and sending the emails the client approves (including Skye's sales emails), reading replies, finding free time and booking, and letting the client's team use the files picked. We keep the same things, for the same length of time.</p>
<p>We do not sell this data, use it for advertising or use it to train generalised AI or machine learning models. Our staff do not read it unless the user gives permission for support, it is needed for security, or the law requires it.</p>
<h3>Disconnecting</h3>
<p>The client can disconnect at any time in My Flo. We then delete the stored sign-in keys, unless another employee the client set up still uses the same inbox. Microsoft keeps its own record that the client allowed Over to Flo, so remove that too in the Microsoft account. The <a href="/help/#email">help page</a> has the steps.</p>

<h2 id="meta">9. Facebook and Instagram account data</h2>
<p>A client can connect a Facebook Page, and the Instagram professional account linked to it, so that Poppy (Social media manager) can publish posts the client has approved and show the client what is on them. Connecting is the client's choice, and they do it themselves in My Flo by signing in with Facebook.</p>
<h3>What we receive and keep</h3>
<ul>
<li>The name and ID of the Facebook Page the client chooses, and the username and ID of the Instagram account linked to it.</li>
<li>The ID Facebook gives us for the person who connected it. We keep this only so we can act on a deletion request.</li>
<li>An access key for that Page, which lets us publish to it. It is stored encrypted, and our staff cannot read it.</li>
<li>For each post we publish, the words and picture the client approved, when it went out and the link to it.</li>
</ul>
<h3>What we read to show on the Tools page</h3>
<ul>
<li>The newest posts on the connected Facebook Page and Instagram account: the words, picture, date and link. These include posts that were not made through Over to Flo.</li>
<li>For Instagram, the account's name, username, profile picture and number of posts.</li>
</ul>
<p>We show these only to people signed in to the client's own account. We hold them in memory for up to five minutes and do not store them in our database. The person's web browser may keep a picture for up to an hour.</p>
<h3>What we use it for</h3>
<p>Only to publish the posts the client has said yes to, on the Page and Instagram account they chose, and to show the client what is there. Every post waits for the client's yes first.</p>
<p>The account owner can also change the words of a Facebook post that Poppy put up, or take it down, from the same page. We do this only when they ask. We keep a record that the post was changed or taken down.</p>
<h3>What we do not do</h3>
<ul>
<li>We do not read the client's messages, comments, followers, friends or advert accounts.</li>
<li>We do not sell this data, use it for advertising or use it to train generalised AI or machine learning models.</li>
<li>We do not post anything the client has not approved.</li>
<li>We do not change or take down posts unless the account owner asks.</li>
</ul>
<h3>Disconnecting and deleting</h3>
<p>The client can disconnect at any time in My Flo, in Tools, under "Connect your accounts". We then delete the access key and the Page and account details straight away. Posts already published stay on the client's own Page and Instagram account, where the client can remove them.</p>
<p>The client can also remove Over to Flo in their Facebook settings, under Business integrations. Facebook then tells us, and we delete the same data. To ask us to delete this data another way, email <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a> and we will do it within one month.</p>

<h2 id="apps">10. Other apps you can connect</h2>
<p>This table applies when you connect one of these apps. Connecting is your choice. Where an app has a sign-in of its own, you sign in there and we do not see your password. The <a href="/help/">help page</a> explains how to connect and disconnect each one.</p>
<table class="app-table">
<thead><tr><th scope="col">App</th><th scope="col">What we read</th><th scope="col">What we send</th><th scope="col">What we keep</th><th scope="col">To disconnect</th></tr></thead>
<tbody>
<tr><th scope="row">LinkedIn</th><td data-label="What we read">Your name and LinkedIn ID. Where company pages are offered, the list of pages you manage.</td><td data-label="What we send">Posts you approve, with one photo if added.</td><td data-label="What we keep">Access keys (encrypted), your name or the page name and ID, and the ID and link of each post.</td><td data-label="To disconnect">In Tools. Remove Over to Flo in LinkedIn too.</td></tr>
<tr><th scope="row">Xero</th><td data-label="What we read">The organisation name, contacts and unpaid invoices.</td><td data-label="What we send">New customers and invoices. After your yes, Xero approves and emails the invoice.</td><td data-label="What we keep">Access keys (encrypted), the organisation name and ID, and for each invoice Bill (Accounts) sees: number, customer name and email, amounts, due date and status.</td><td data-label="To disconnect">In Tools. We also ask Xero to cancel our access.</td></tr>
<tr><th scope="row">QuickBooks</th><td data-label="What we read">Your company number, customers and unpaid invoices.</td><td data-label="What we send">New customers and invoices. After your yes, QuickBooks emails the invoice.</td><td data-label="What we keep">Access keys (encrypted), the company number and the same invoice details as for Xero.</td><td data-label="To disconnect">In Tools. We also ask QuickBooks to cancel our access.</td></tr>
<tr><th scope="row">FreeAgent</th><td data-label="What we read">The company name, contacts and unpaid invoices.</td><td data-label="What we send">New contacts and draft invoices. After your yes, FreeAgent emails the invoice from your address.</td><td data-label="What we keep">Access keys (encrypted), the company name and the same invoice details as for Xero.</td><td data-label="To disconnect">In Tools. Remove Over to Flo in FreeAgent too.</td></tr>
<tr><th scope="row">Stripe</th><td data-label="What we read">A check that the restricted key you paste works.</td><td data-label="What we send">After your yes, a payment link for an invoice Bill made.</td><td data-label="What we keep">The key (encrypted) and the link on the invoice.</td><td data-label="To disconnect">In Tools. Delete the key in Stripe too.</td></tr>
<tr><th scope="row">Apollo</th><td data-label="What we read">The email address of the account, people matching your search, and the work details of the people you tick.</td><td data-label="What we send">Your search choices. Look-ups use your own Apollo credits.</td><td data-label="What we keep">Access keys (encrypted). Search results you do not tick for 30 days. People you tick, in your contacts.</td><td data-label="To disconnect">In Tools. Remove Over to Flo in Apollo too.</td></tr>
<tr><th scope="row">HubSpot</th><td data-label="What we read">A check that the private app token you paste works. No employee reads your HubSpot records at present.</td><td data-label="What we send">Nothing at present.</td><td data-label="What we keep">The token (encrypted).</td><td data-label="To disconnect">In Tools. Delete the private app in HubSpot too.</td></tr>
<tr><th scope="row">WordPress</th><td data-label="What we read">Whether the user you give us may publish posts.</td><td data-label="What we send">Articles you approve, as published posts or drafts.</td><td data-label="What we keep">Your site address, username and application password (encrypted), and the link to each article.</td><td data-label="To disconnect">With Finn (SEO specialist). Revoke the password in WordPress.</td></tr>
<tr><th scope="row">Shopify</th><td data-label="What we read">The shop name, web address and list of blogs.</td><td data-label="What we send">Articles you approve, published or hidden.</td><td data-label="What we keep">Access keys (encrypted), the shop and blog chosen, and the link to each article.</td><td data-label="To disconnect">With Finn (SEO specialist). Uninstall the app in Shopify.</td></tr>
<tr><th scope="row">Webflow</th><td data-label="What we read">Your sites, collections and their field names.</td><td data-label="What we send">Articles you approve, published to the collection you choose.</td><td data-label="What we keep">The access key (encrypted), your choices, and the link to each article.</td><td data-label="To disconnect">With Finn (SEO specialist). Revoke access in Webflow.</td></tr>
<tr><th scope="row">Wix</th><td data-label="What we read">The list of site members (nickname or login email), so you can choose an author.</td><td data-label="What we send">Articles you approve, published to your blog.</td><td data-label="What we keep">The ID of the installation (encrypted), the chosen author, and the link to each article.</td><td data-label="To disconnect">With Finn (SEO specialist). Delete the app in Wix.</td></tr>
<tr><th scope="row">GitHub</th><td data-label="What we read">The names of the repositories you share with us, the chosen branch and whether an article file is there.</td><td data-label="What we send">Article files you approve, saved to the branch or sent as a pull request.</td><td data-label="What we keep">The installation number (encrypted), your choices, and the file name and link of each article.</td><td data-label="To disconnect">With Finn (SEO specialist). Uninstall the app in GitHub.</td></tr>
<tr><th scope="row">Your own website</th><td data-label="What we read">The reply your web address gives.</td><td data-label="What we send">Articles you approve, signed, to the address you give.</td><td data-label="What we keep">The address, a signing secret (encrypted) and the link to each article.</td><td data-label="To disconnect">With Finn (SEO specialist).</td></tr>
<tr><th scope="row">Slack</th><td data-label="What we read">The workspace name.</td><td data-label="What we send">Nothing at present. The permission we ask for covers posting messages only.</td><td data-label="What we keep">The access key (encrypted), the workspace name and the channel name you type.</td><td data-label="To disconnect">In Tools. We also ask Slack to cancel our access.</td></tr>
<tr><th scope="row">Calendly</th><td data-label="What we read">Your name and account address. The permission also covers booking types and bookings, which no employee reads at present.</td><td data-label="What we send">Nothing.</td><td data-label="What we keep">Access keys (encrypted), your name and account address.</td><td data-label="To disconnect">In Tools. We also ask Calendly to cancel our access.</td></tr>
<tr><th scope="row">Dropbox</th><td data-label="What we read">Only the files you pick in Dropbox's own window.</td><td data-label="What we send">Nothing.</td><td data-label="What we keep">A copy of each file and its Dropbox link, in Flo&rsquo;s brain. No Dropbox sign-in.</td><td data-label="To disconnect">Nothing to disconnect. Delete the files in Flo&rsquo;s brain.</td></tr>
</tbody>
</table>
<p>Disconnecting deletes the keys, tokens and passwords we saved for that app. Posts, articles and invoices already sent stay where they are. Contacts and invoice records already in your account stay until you delete them, ask us to, or your account is deleted.</p>

<h2 id="sharing">11. Who we share data with</h2>
<p>We do not sell personal data. We share it only with the following categories of provider, under written terms, so that the service works.</p>
<ul>
<li><strong>Hosting and storage</strong> for the Over to Flo app and its data.</li>
<li><strong>Telephony</strong>, to carry calls and send text messages.</li>
<li><strong>Voice</strong>, to turn speech into text and text into speech.</li>
<li><strong>AI model providers</strong>, to sort, summarise and draft, and to make pictures.</li>
<li><strong>Email sending</strong>, for sign-in codes, account emails and the marketing emails a client approves.</li>
<li><strong>Card payments</strong>, to take the client's monthly payment. The card details go to the payment company, not to us.</li>
<li><strong>Meeting notes</strong>, if the client uses the note taker, to join the meeting and write the transcript.</li>
<li><strong>Services the client connects</strong>, such as Google, Microsoft, Facebook, Instagram, LinkedIn, their invoicing software and the other apps in section 10.</li>${ga ? `
  <li><strong>Website statistics</strong> from Google Analytics, only for visitors to our own website who choose Accept (<a href="#website-analytics">section 17</a>).</li>` : ''}
</ul>
<p>The current list of named providers is available on request. Email <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>.</p>
<p>We may also disclose data where the law requires it, or to protect our rights, and to professional advisers under confidentiality.</p>

<h2 id="transfers">12. International transfers</h2>
<p>Some providers process data outside the UK. Where they do, we make sure it is protected by an adequacy decision, the UK International Data Transfer Agreement or the UK Addendum to the EU standard contractual clauses, or another safeguard that UK law allows. Ask us if you would like details.</p>

<h2 id="retention">13. How long we keep data</h2>
<ul>
<li><strong>Call recordings:</strong> 90 days, then deleted.</li>
<li><strong>Appointments booked on a call:</strong> we remove the caller's name and number from our own booking record after 12 months. The entry in the client's diary is the client's to keep or delete.</li>
<li><strong>Call transcripts and summaries:</strong> 12 months, then deleted.</li>
<li><strong>Email:</strong> we do not keep a copy of the inbox. A draft waiting for approval holds an extract, which we wipe once it is decided. The notes made by Iris (Personal assistant) are kept until the mailbox is removed from Iris. Records of sales emails, with encrypted extracts of replies, are kept until the client asks us to delete them or the account is deleted.</li>
<li><strong>Chats on a client's website:</strong> 90 days after the last message, then deleted.</li>
<li><strong>Messages the client's team type to the employees, and the answers:</strong> 90 days, then deleted. Answers read from someone's diary are deleted after a day.</li>
<li><strong>Meeting transcripts:</strong> 30 days, then deleted. The notes stay until the client deletes them.</li>
<li><strong>Files and notes on wording:</strong> until the client deletes them.</li>
<li><strong>Contacts:</strong> for the life of the contract. The client can put back a contact they removed for 30 days. Then we erase it for good. Records of work, such as invoices, stay. If the person had said no to emails, we keep a scrambled note of their address so they are not emailed again.</li>
<li><strong>Demo bookings:</strong> up to a year after the demo.</li>
<li><strong>Keys for connected apps:</strong> until you disconnect the app.</li>
<li><strong>Account data:</strong> for the life of the contract.</li>
<li><strong>Poppy's research notes:</strong> 12 weeks, then deleted.</li>
<li><strong>Signed-in devices:</strong> a sign-in lasts up to 30 days. We delete its details when the person signs out, or the next time they sign in after it ends.</li>
<li><strong>Record of sign-ins and changes:</strong> two years, then deleted.</li>
<li><strong>Billing records:</strong> for 6 years after the contract ends, as tax and accounting law expects.</li>
</ul>
<p>When the service ends, we delete the client's connected sign-ins straight away. A client can ask for earlier deletion at any time, and we will do it unless the law requires us to keep something.</p>

<h2 id="security">14. Security</h2>
<ul>
<li>Sign-in tokens for connected accounts are encrypted at rest.</li>
<li>Access to client data is limited to named members of staff who need it.</li>
<li>Data is encrypted in transit.</li>
<li>We tell the client without undue delay if we find a breach affecting their data, so they can meet their own duties.</li>
</ul>
<p>The <a href="/security/">security page</a> says more.</p>

<h2 id="rights">15. Your rights</h2>
<p>Under UK GDPR you can ask to:</p>
<ul>
<li>see the personal data held about you;</li>
<li>have it corrected or erased;</li>
<li>restrict or object to its use;</li>
<li>receive it in a portable form;</li>
<li>withdraw consent, where we rely on it.</li>
</ul>
<p>Clients can exercise these rights over their own account data by emailing <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>. Callers and customers of a client should contact that business. If you contact us instead, we will pass your request to them without delay. We reply within one month.</p>

<h2 id="complaints">16. Complaints</h2>
<p>Tell us first and we will try to put it right. You can also complain to the Information Commissioner's Office at <a href="https://ico.org.uk" rel="noopener">ico.org.uk</a>.</p>

${analytics}<h2 id="changes">${ga ? 18 : 17}. Changes to this policy</h2>
<p>We may update this policy. The latest version is always on this page, with the date at the top. If a change matters to clients, we tell them by email before it takes effect.</p>
`;

module.exports = {
  slug: 'cleardesk/privacy',
  title: 'Privacy Policy | Over to Flo by LeadSignal',
  description: 'How Over to Flo by LeadSignal handles calls, email, calendar and invoice data, including Google user data, AI use, retention and your rights under UK GDPR.',
  utility: true,
  art: 'shield',
  badge: 'Legal',
  h1: 'Privacy policy.',
  sub: 'What we do with calls, email, calendars, contacts and invoices, who sees them, how long we keep them and how to use your rights. Plain English, no small print.',
  ctas: [{ label: 'Email us a question', href: 'mailto:' + S.CLEARDESK.EMAIL, style: 'mint' }, { label: 'Read the terms', href: '/terms/', style: 'ghost' }],
  meetingRows: false,
  sections: [
    { type: 'prose', html },
    {
      type: 'faq', tone: 'wash', kicker: 'In short', h2: 'The short answers.',
      items: [
        { q: 'Do you sell my data?', a: 'No. We never sell data and we do not use it for advertising.' },
        { q: 'Is my data used to train AI?', a: 'We do not train AI on your data. Neither do the AI providers that sort, summarise and draft for you, under business terms. Our phone service may use call data to improve its own AI, after names and other identifying details are taken out.' },
        { q: 'Does anything go out without asking?', a: 'Calls and chats are answered by themselves. Emails, posts and reminders in your name wait for your approval, unless you turn on a setting that lets them go.' },
        { q: 'How do I ask for my data to be deleted?', a: `Email <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>. If you are a customer of one of our clients, ask that business and we will help them act on it.` },
      ],
    },
    {
      type: 'cta', h2: 'A question we have not answered?',
      text: 'Email us and a person will reply.',
      ctas: [{ label: 'Email ' + S.CLEARDESK.EMAIL, href: 'mailto:' + S.CLEARDESK.EMAIL, style: 'mint' }, { label: 'Back to Over to Flo', href: '/', style: 'ghost' }],
    },
  ],
};
