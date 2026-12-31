const S = require('../../site');

/* Over to Flo help: how to connect and disconnect apps. Outside app reviewers
   look for this page. Every statement follows the app's code; change both together. */
const MAIL = `<a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a>`;
const out = (url, text) => `<a href="${url}" rel="noopener">${text}</a>`;

const html = `
<ul class="jump">
<li><a href="#before">Before you start</a></li>
<li><a href="#email">Email and diary</a></li>
<li><a href="#files">Files</a></li>
<li><a href="#social">Social media</a></li>
<li><a href="#money">Accounts and payments</a></li>
<li><a href="#website">Your website</a></li>
<li><a href="#visitors">Visitor figures</a></li>
<li><a href="#other">Other tools</a></li>
<li><a href="#data">Your data</a></li>
<li><a href="#person">Reach a person</a></li>
</ul>

<h2 id="before">Before you start</h2>
<ul>
<li>Sign in to <a href="https://app.overtoflo.ai/my/">My Flo</a>.</li>
<li>Only the account owner can connect most apps. Each person connects their own email and diary.</li>
<li>Most apps open their own sign-in page. You sign in there and we do not see your password.</li>
<li>Some apps are only offered once the employee that uses them is on. If there is no Connect button, the app cannot be connected on your account.</li>
<li>Disconnect in My Flo first. Then remove our access in the other service too, using the steps below. Other services change their menus from time to time.</li>
</ul>

<h2 id="email">Email and diary: Google and Microsoft</h2>
<p><strong>Where to press.</strong> Open My team, then Iris (Personal assistant), and choose Google or Microsoft under "Connect your inbox and diary". For sales emails, open Skye (Sales rep) and connect an Outlook inbox. Google does not allow emails to people who have never been in touch with you to be sent this way from Gmail.</p>
<p><strong>What it lets them do.</strong> Iris sorts your inbox, drafts replies, follows up and looks after your diary. Skye sends the sales emails you approve from your own Outlook address and reads the replies. Nothing is sent without your yes.</p>
<p><strong>What permission is asked, and why.</strong></p>
<ul>
<li>Your name and email address, to show which account is connected.</li>
<li>Read and change email, to read new messages, label them, file them if you switch that on and save drafts.</li>
<li>Send email, to send what you have approved.</li>
<li>Read and change diary events, and see free times, to offer real times and add the bookings you approve.</li>
<li>Stay connected (Microsoft), so you do not have to sign in every time.</li>
</ul>
<p><strong>Disconnect in My Flo.</strong> In Iris's settings, press "Disconnect this mailbox". With Skye, press "Disconnect" beside the inbox. If both use the same inbox, disconnect both.</p>
<p><strong>Remove our access at Google.</strong> Go to ${out('https://myaccount.google.com/linkedapps', 'myaccount.google.com/linkedapps')}, choose Over to Flo, then "See details", "Remove access" and "Confirm". ${out('https://support.google.com/accounts/answer/13533235', "Google's help page")}.</p>
<p><strong>Remove our access at Microsoft.</strong> For a personal account, go to ${out('https://account.live.com/consent/Manage', 'account.live.com/consent/Manage')}, choose Over to Flo and remove its permissions. For a work account, go to ${out('https://myapplications.microsoft.com/', 'My Apps')}, press the three dots on Over to Flo, choose "Manage your application", then "Revoke permissions". If your IT person allowed the app for you, ask them to remove it. ${out('https://support.microsoft.com/en-gb/account-billing/edit-or-revoke-application-permissions-in-the-my-apps-portal-169be2b4-ee26-4338-aea8-d19bb2f329ee', "Microsoft's help page")}.</p>
<p><strong>Afterwards.</strong> We delete our sign-in key. Drafts waiting for that mailbox are cancelled. Disconnecting a mailbox with Iris also removes what Iris learned from it and its meeting notes, so copy any notes you want first. Nothing is deleted from your email or diary.</p>

<h2 id="files">Files: Google Drive, OneDrive and Dropbox</h2>
<p><strong>Where to press.</strong> Open Flo&rsquo;s brain and press Connect beside the service.</p>
<p><strong>What it lets your employees do.</strong> Use the files you bring in when they write and answer. There is no full copy of your drive.</p>
<ul>
<li><strong>Google Drive:</strong> we can open only the files you pick in Google's own window.</li>
<li><strong>OneDrive:</strong> Microsoft's permission lets us read files. We show your folders so you can choose, and copy only what you pick.</li>
<li><strong>Dropbox:</strong> you pick files in Dropbox's own window. We keep no Dropbox sign-in.</li>
</ul>
<p><strong>Disconnect in My Flo.</strong> In Flo&rsquo;s brain, press Disconnect.</p>
<p><strong>Remove our access.</strong> Google and Microsoft: as above. Dropbox: if Over to Flo is listed, open your profile picture, then Settings, then Apps, and choose Disconnect. ${out('https://help.dropbox.com/integrations/third-party-apps', "Dropbox's help page")}.</p>
<p><strong>Afterwards.</strong> We delete our sign-in key. Files already brought in stay in Flo&rsquo;s brain until you delete them.</p>

<h2 id="social">Social media: Facebook, Instagram and LinkedIn</h2>
<p><strong>Where to press.</strong> Open Tools and find "Connect your accounts".</p>
<p><strong>What it lets Poppy (Social media manager) do.</strong> Publish the posts you have said yes to, on the Page or profile you choose.</p>
<ul>
<li><strong>Facebook and Instagram:</strong> permission to see which Pages you manage, read the posts on the one you choose and publish to it and its linked Instagram account. Facebook may also ask about your business account, so that Pages held there can be listed. We use the posts to show you what is on your Page. The owner can change or take down a Facebook post that Poppy put up.</li>
<li><strong>LinkedIn:</strong> permission to know who you are and to post for you. Where company pages are offered, also to list the pages you manage and post as the one you choose. We do not read comments, followers or messages.</li>
</ul>
<p><strong>Disconnect in My Flo.</strong> In Tools, press Disconnect beside the account.</p>
<p><strong>Remove our access at Facebook.</strong> In Facebook, open Settings and privacy, then Settings, then Business integrations, and remove Over to Flo. ${out('https://www.facebook.com/help/405094243235242', "Facebook's help page")}.</p>
<p><strong>Remove our access at LinkedIn.</strong> Open ${out('https://www.linkedin.com/psettings/permitted-services', 'Permitted services')} in your LinkedIn settings and remove Over to Flo. Do this as well, because disconnecting in My Flo does not cancel the permission at LinkedIn.</p>
<p><strong>Afterwards.</strong> We delete the access keys and account details. Posts already published stay on your own accounts.</p>

<h2 id="money">Accounts and payments: Xero, QuickBooks, FreeAgent and Stripe</h2>
<p><strong>Where to press.</strong> Open Tools and press Connect on the card. For Stripe, paste a restricted key that you make in Stripe. We do not take full secret keys.</p>
<p><strong>What it lets Bill (Accounts) do.</strong> List unpaid invoices, raise new ones and chase late ones. You say yes before an invoice is sent. Reminders also wait for your yes, unless you let Bill send them without asking.</p>
<p><strong>What permission is asked, and why.</strong></p>
<ul>
<li><strong>Xero:</strong> contacts and invoices, to find or add a customer and raise and send invoices, and to stay connected so Bill can check each day.</li>
<li><strong>QuickBooks:</strong> accounting, which is the permission QuickBooks offers for customers and invoices.</li>
<li><strong>FreeAgent:</strong> FreeAgent gives an app the same access as the person who signs in. We use contacts, invoices and the company name.</li>
<li><strong>Stripe:</strong> a restricted key that may make payment links, which needs Write for Products, Prices and Payment Links.</li>
</ul>
<p><strong>Disconnect in My Flo.</strong> In Tools, press Disconnect, then "Yes, disconnect".</p>
<p><strong>Remove our access.</strong></p>
<ul>
<li><strong>Xero:</strong> open your organisation's Settings, then Connected apps, and disconnect Over to Flo. ${out('https://central.xero.com/s/article/Access-review-or-disconnect-app-connections', "Xero's help page")}.</li>
<li><strong>QuickBooks:</strong> open Integrations, then Manage integrations, and choose Disconnect from the menu beside Over to Flo. ${out('https://quickbooks.intuit.com/learn-support/en-global/help-article/mobile-apps/disconnect-app-quickbooks-online-quickbooks-online/L5y72TDf3_ROW_en', "QuickBooks' help page")}.</li>
<li><strong>FreeAgent:</strong> in the menu under your business name, open the connections page and remove Over to Flo from the approved applications. ${out('https://support.freeagent.com/hc/en-gb/articles/360007347980', "FreeAgent's help page")}.</li>
<li><strong>Stripe:</strong> delete the restricted key on Stripe's API keys page.</li>
</ul>
<p><strong>Afterwards.</strong> We delete the keys. Invoices stay in your accounts software. The invoice details already in My Flo stay until you ask us to delete them or your account is deleted.</p>

<h2 id="website">Your website: WordPress, Shopify, Webflow, Wix, GitHub or your own</h2>
<p><strong>Where to press.</strong> Open Finn (SEO specialist) and go to the website settings. A website card in Tools takes you to the same place. One website can be connected at a time.</p>
<p><strong>What it lets Finn do.</strong> Publish the articles you approve.</p>
<p><strong>What permission is asked, and why.</strong></p>
<ul>
<li><strong>WordPress:</strong> an application password for a user who can publish. It is not your normal password.</li>
<li><strong>Shopify:</strong> read and write content, to list your blogs and add articles.</li>
<li><strong>Webflow:</strong> read your sites, and read and write your CMS, to choose a collection and add articles.</li>
<li><strong>Wix:</strong> manage your blog, and read site members so you can choose an author.</li>
<li><strong>GitHub:</strong> read and write files and pull requests, only in the repositories you share with us.</li>
<li><strong>Your own website:</strong> you give us a web address. We send articles to it, signed with a secret shown to you once.</li>
</ul>
<p><strong>Disconnect in My Flo.</strong> In Finn's website settings, press Disconnect.</p>
<p><strong>Remove our access.</strong></p>
<ul>
<li><strong>WordPress:</strong> open Users, then Profile, find Application Passwords and press Revoke. ${out('https://developer.wordpress.org/advanced-administration/security/application-passwords/', "WordPress's help page")}.</li>
<li><strong>Shopify:</strong> open Settings, then Apps, choose Over to Flo and Uninstall. ${out('https://help.shopify.com/en/manual/apps/uninstalling-apps', "Shopify's help page")}.</li>
<li><strong>Webflow:</strong> open Site settings, then Apps and integrations, and press Revoke. If you allowed it for a whole workspace, remove it in Workspace settings. ${out('https://help.webflow.com/hc/en-us/articles/33961266872211', "Webflow's help page")}.</li>
<li><strong>Wix:</strong> open Manage Apps, press the menu beside Over to Flo and choose Delete. ${out('https://support.wix.com/en/article/deleting-apps', "Wix's help page")}.</li>
<li><strong>GitHub:</strong> open Settings, then Applications. Under Installed GitHub Apps, press Configure and Uninstall. Under Authorized GitHub Apps, press Revoke. ${out('https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps', "GitHub's help page")}.</li>
<li><strong>Your own website:</strong> remove the address that receives our articles.</li>
</ul>
<p><strong>Afterwards.</strong> We delete the saved keys and passwords. Articles already published stay on your website.</p>

<h2 id="visitors">Visitor figures: Google Analytics</h2>
<p><strong>Where to press.</strong> Open My team, then Tally (Data analyst).</p>
<p><strong>What it lets Tally do.</strong> Send you a weekly report on your visitors and answer questions about them.</p>
<p><strong>What permission is asked, and why.</strong> Read your Analytics figures. Only if you choose "Set it up for me", permission to create the Analytics property for your website too.</p>
<p><strong>Disconnect in My Flo.</strong> Press Disconnect in Tally's chat, and press again to confirm.</p>
<p><strong>Remove our access at Google.</strong> Use the Google steps under <a href="#email">email and diary</a>.</p>
<p><strong>Afterwards.</strong> We delete our sign-in keys. Reports already made stay in your account. Your Analytics property stays yours.</p>

<h2 id="other">Other tools</h2>
<p><strong>Where to press.</strong> Open Tools and press Connect on the card. Apollo can also be connected from Skye's screen.</p>
<p><strong>What it does, and what it asks for.</strong></p>
<ul>
<li><strong>Apollo:</strong> Skye searches for people with your own plan and credits. It asks who you are, to search for people and to look up the ones you tick.</li>
</ul>
<p><strong>Disconnect in My Flo.</strong> In Tools, press Disconnect, then "Yes, disconnect".</p>
<p><strong>Remove our access.</strong></p>
<ul>
<li><strong>Apollo:</strong> remove Over to Flo from the connected apps in your Apollo settings. We cannot do this from our side.</li>
<li><strong>HubSpot:</strong> delete the private app you made, in HubSpot's settings.</li>
<li><strong>Google Sheets:</strong> use the Google steps under <a href="#email">email and diary</a>.</li>
<li><strong>Slack:</strong> open your workspace menu, then Tools and settings, then Manage apps. Choose Over to Flo, open Configuration and press Remove app. ${out('https://slack.com/intl/en-gb/help/articles/360003125231', "Slack's help page")}.</li>
<li><strong>Calendly:</strong> we ask Calendly to cancel our access when you disconnect. If Over to Flo is still listed in your Calendly account, remove it there or ask Calendly's support.</li>
</ul>
<p><strong>Afterwards.</strong> We delete the keys. People you added to your contacts stay there.</p>

<h2 id="data">Your data</h2>
<p>The account owner can download a copy from My account, under "Your data". To have something deleted, email us. The <a href="/privacy/">privacy policy</a> says what we keep and for how long, and the <a href="/security/">security page</a> says how we look after it.</p>

<h2 id="person">Reach a person</h2>
<p>Email ${MAIL}. It goes to a person. Say which app it is and what you saw on screen. Please do not send passwords or keys.</p>
`;

module.exports = {
  slug: 'cleardesk/help',
  title: 'Help: Connect and Disconnect Your Apps | Over to Flo',
  description: 'How to connect and disconnect your apps in Over to Flo, what permission each one asks for, how to remove our access and what happens to your data.',
  utility: true,
  art: 'network',
  badge: 'Help',
  h1: 'How to connect and disconnect your apps.',
  sub: 'Where to press in My Flo, what each app lets your employees do, and how to take the access away again.',
  ctas: [{ label: 'Email us', href: 'mailto:' + S.CLEARDESK.EMAIL, style: 'mint' }, { label: 'More help guides', href: '/resources/help/', style: 'ghost' }],
  meetingRows: false,
  sections: [
    { type: 'prose', html },
    {
      type: 'faq', tone: 'wash', kicker: 'Questions', h2: 'Common questions.',
      items: [
        { q: 'Do you see my password?', a: 'Not when the app opens its own sign-in page. For WordPress you give us an application password made for us, and for Stripe and HubSpot a key that you make. We encrypt what we save.' },
        { q: 'Who can connect an app?', a: 'The account owner connects most apps. Each person connects their own email and diary, and anyone on the account can bring in a file from their own Dropbox.' },
        { q: 'Does disconnecting delete what has already been sent?', a: 'No. Posts, articles, emails and invoices stay where they were sent. We delete the keys we saved.' },
        { q: 'What if I cannot find the app in the other service?', a: `Email <a href="mailto:${S.CLEARDESK.EMAIL}">${S.CLEARDESK.EMAIL}</a> and we will help.` },
      ],
    },
    {
      type: 'cta', h2: 'Stuck?',
      text: 'Email us and a person will reply.',
      ctas: [{ label: 'Email ' + S.CLEARDESK.EMAIL, href: 'mailto:' + S.CLEARDESK.EMAIL, style: 'mint' }, { label: 'Back to Over to Flo', href: '/', style: 'ghost' }],
    },
  ],
};
