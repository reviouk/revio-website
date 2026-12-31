/* ============================================================
   REVIO — shared header + footer partials (2026 shell)

   Injects the floating pill header and the gradient footer into
   every page via the <div id="site-header"> / <div id="site-footer">
   mount points, and handles the dropdowns, the mobile drawer, the
   theme toggle, scheduled blog posts and scroll-reveal.

   The dropdown panels come in two shapes:
     cards — three rich cards (icon, blurb, two proof points, CTA),
             used by AI Services and HubSpot
     rows  — a three-column grid of icon rows, used by Company
   A `links` array renders a secondary row underneath a card panel so
   pages that did not earn a card are still reachable.
   ============================================================ */
(function () {
  'use strict';

  /* Over to Flo moved from cleardesk.revio.agency to overtoflo.ai on
     22 Nov 2026. Anyone arriving on the old address is sent to the same page
     on the new one. */
  if (location.hostname === 'cleardesk.revio.agency') {
    location.replace('https://overtoflo.ai' + location.pathname + location.search + location.hash);
    return;
  }

  var MEETING_URL = '/book-a-meeting/';   /* Microsoft Bookings, rob@revio.agency (Teams) */
  var AUDIT_URL = '/ai-opportunity-audit/';
  var LOGO = '/assets/revio-logo-white.png';

  /* ---------- icon helpers ---------- */
  function ic(paths) {
    return '<svg viewBox="0 0 24 24">' + paths + '</svg>';
  }
  var TICK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
    'stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5L19 7"/></svg>';
  var GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" ' +
    'stroke-linecap="round" stroke-linejoin="round" style="width:14px;height:14px">' +
    '<path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var ICON = {
    audit:   ic('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
    agents:  ic('<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4"/>' +
                '<circle cx="9" cy="13" r="1.1"/><circle cx="15" cy="13" r="1.1"/>'),
    apps:    ic('<path d="m9 8-5 4 5 4"/><path d="m15 8 5 4-5 4"/>'),
    growth:  ic('<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>'),
    consult: ic('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/>'),
    /* HubSpot's sprocket, so the HubSpot panel is recognisably theirs. */
    hubspot: ic('<circle cx="12" cy="13.2" r="3.4"/><path d="M12 9.8V5.2"/>' + '<path d="M15.1 11.4 19 9.1"/><path d="m14.5 15.7 3.1 3.1"/>' + '<circle cx="12" cy="4" r="1.5"/><circle cx="20" cy="8.4" r="1.5"/>' + '<circle cx="18.6" cy="19.7" r="1.5"/>'),
    build:   ic('<path d="M12 3 4 7v10l8 4 8-4V7z"/><path d="m4 7 8 4 8-4M12 11v10"/>'),
    data:    ic('<ellipse cx="12" cy="6" rx="7.5" ry="3"/>' +
                '<path d="M4.5 6v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6"/>' +
                '<path d="M4.5 12v6c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-6"/>'),
    why:     ic('<circle cx="12" cy="8" r="3.4"/><path d="M5 19a7 7 0 0 1 14 0"/>'),
    work:    ic('<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M9 7V5h6v2"/>'),
    testi:   ic('<path d="M21 12a8 8 0 1 1-3.2-6.4"/><path d="m8 12 3 3 6-7"/>'),
    news:    ic('<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 9h10M7 13h7"/>'),
    book:    ic('<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 11h18"/>'),
    flow:    ic('<rect x="3" y="4" width="6" height="6" rx="1.5"/><rect x="15" y="14" width="6" height="6" rx="1.5"/><path d="M9 7h4a3 3 0 0 1 3 3v4"/>'),
    chat:    ic('<path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H9l-5 4z"/><path d="M8 8h8M8 12h5"/>'),
    voice:   ic('<path d="M4 12h2M8 8v8M12 5v14M16 8v8M20 12h-2"/>'),
    layers:  ic('<path d="M12 3 4 7l8 4 8-4z"/><path d="m4 12 8 4 8-4M4 17l8 4 8-4"/>'),
    lock:    ic('<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'),
    shield:  ic('<path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6z"/><path d="m9 12 2 2 4-4"/>'),
    repair:  ic('<path d="M14.8 4.6a4 4 0 0 0 5.1 5.2l-8.3 8.3a2.4 2.4 0 0 1-3.4-3.4z"/><path d="m6.5 17.5-1.7 1.7"/>'),
    server:  ic('<rect x="4" y="4" width="16" height="6" rx="2"/><rect x="4" y="14" width="16" height="6" rx="2"/><path d="M8 7h.01M8 17h.01"/>'),
    training: ic('<path d="M3 8l9-4 9 4-9 4z"/><path d="M7 10v5c0 1.7 2.2 3 5 3s5-1.3 5-3v-5M21 8v5"/>'),
    grid:    ic('<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>')
  };

  /* ---------- the brand mark ----------
     The O from the wordmark: a solid disc with the chart wave knocked out of
     it and the arrow breaking out of the top right through a notch. The mask
     channel is cut wider than the visible arrow, which is what leaves the gap
     between disc and arrow in the original artwork. */
  function markSVG(uid) {
    return '<svg viewBox="0 0 32 32" role="img">' +
      '<defs><mask id="' + uid + '" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="32">' +
      '<rect width="32" height="32" fill="#000"/>' +
      '<circle cx="14" cy="18" r="12.8" fill="#fff"/>' +
      '<path d="M5.2 19.8 10.8 14.4 14.9 18.7 27.6 5.6" fill="none" stroke="#000" ' +
      'stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M20.6 2.2 31 1.1 29.9 11.5z" fill="#000" stroke="#000" stroke-width="3.4" ' +
      'stroke-linejoin="round"/></mask></defs>' +
      '<circle cx="14" cy="18" r="12.8" fill="#fff" mask="url(#' + uid + ')"/>' +
      '<path d="M21.4 11.8 26.9 6.3" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M22.8 3.4 29.6 2.7 28.9 9.5z" fill="#fff" stroke="#fff" stroke-width="1.6" ' +
      'stroke-linejoin="round"/></svg>';
  }

  function brand(uid) {
    return '<a class="brand" href="/" aria-label="Revio — home">' +
      '<span class="mark" aria-hidden="true">' + markSVG(uid) + '</span>' +
      '<img class="word" src="' + LOGO + '" alt="Revio">' +
      '</a>';
  }

  /* ---------- navigation ---------- */
  var NAV = [
    {
      label: 'AI Services', href: '/ai-services/', shape: 'cards',
      match: ['/ai-services/', '/ai-opportunity-audit/', '/embedded-ai-lead/', '/ai-implementation/',
              '/ai-strategy/', '/ai-agents-automation/', '/ai-workflow-automation/', '/ai-chatbot/',
              '/voice-ai/', '/claude-implementation/', '/chatgpt-implementation/',
              '/microsoft-copilot-implementation/', '/ai-enablement/', '/private-ai/',
              '/ai-governance-compliance/', '/ai-app-rescue/', '/ai-app-diagnostic-audit/',
              '/legacy-modernisation/', '/funded-ai-projects/', '/ai-for-smes/',
              '/enterprise-ai-consultancy/', '/ai-consultancy-london/', '/ai-app-development/',
              '/ai-for-smes/'],
      cards: [
        { href: '/ai-opportunity-audit/', icon: ICON.audit, title: 'AI Opportunity Audit',
          blurb: 'Two weeks to find where AI actually pays for itself in your business, before anyone builds a thing.',
          label: 'Start here',
          items: ['Ranked list with cost and payback', 'From &pound;1,500, credited against a build'] },
        { href: '/embedded-ai-lead/', icon: ICON.why, title: 'Embedded AI Lead',
          blurb: 'A senior AI lead inside your team one to three days a week. One backlog, the work delivered, your people trained.',
          label: 'The retained service',
          items: ['From &pound;3,500 a month', 'Quarterly review, no lock-in'] },
        { href: '/ai-implementation/', icon: ICON.build, title: 'AI Build &amp; Implementation',
          blurb: 'A defined system built to a fixed price and date, wired into the CRM you already run, supervised before it acts alone.',
          label: 'Fixed price',
          items: ['Agents, automations, apps from &pound;4,500', 'Code and accounts in your name'] },
        { href: 'https://overtoflo.ai/', icon: ICON.chat, img: '/img/flo/flo.webp', title: 'Over to Flo',
          blurb: 'A team of AI employees for a business of any size. Missed calls answered and social posts written.',
          label: 'AI employees',
          items: ['Set up yourself in minutes', 'No setup fee, cancel any time'] }
      ],
      rowsTitle: 'Every AI service',
      rows: [
        { href: '/ai-agents-automation/', icon: ICON.agents, title: 'Agents &amp; automation', desc: 'Answer, qualify, book, act in your systems' },
        { href: '/ai-workflow-automation/', icon: ICON.flow, title: 'Workflow automation', desc: 'The copy-paste between systems, gone' },
        { href: '/ai-chatbot/', icon: ICON.chat, title: 'AI chatbots', desc: 'Web, WhatsApp and DMs, on your material' },
        { href: '/voice-ai/', icon: ICON.voice, title: 'Voice AI', desc: 'Calls answered, booked, noted' },
        { href: '/claude-implementation/', icon: ICON.layers, title: 'Claude', desc: 'Rollout, projects, API builds' },
        { href: '/chatgpt-implementation/', icon: ICON.chat, title: 'ChatGPT', desc: 'Team workspace, custom GPTs, controls' },
        { href: '/microsoft-copilot-implementation/', icon: ICON.consult, title: 'Microsoft Copilot', desc: 'Permissions fixed, agents, adoption' },
        { href: '/ai-enablement/', icon: ICON.training, title: 'Training &amp; enablement', desc: 'A programme, not a workshop' },
        { href: '/private-ai/', icon: ICON.lock, title: 'Private AI', desc: 'Your tenant or your hardware' },
        { href: '/ai-governance-compliance/', icon: ICON.shield, title: 'Governance &amp; compliance', desc: 'Register, policy, audit trail' },
        { href: '/ai-app-rescue/', icon: ICON.repair, title: 'AI app rescue', desc: 'Lovable, Bolt, Replit, Cursor apps fixed' },
        { href: '/legacy-modernisation/', icon: ICON.server, title: 'Legacy modernisation', desc: 'Access, spreadsheets, dying SaaS replaced' },
        { href: '/ai-strategy/', icon: ICON.growth, title: 'AI strategy', desc: 'A one-page plan with the first three builds' },
        { href: '/funded-ai-projects/', icon: ICON.data, title: 'Funded AI projects', desc: 'R&amp;D relief, KTP, grants' },
        { href: '/ai-roi-calculator/', icon: ICON.growth, title: 'AI ROI calculator', desc: 'What it would return for you' },
        { href: 'https://overtoflo.ai/pricing/', icon: ICON.grid, title: 'Over to Flo pricing', desc: 'One employee or a bundle' },
        { href: '/ai-services/', icon: ICON.grid, title: 'All AI services', desc: 'The whole list, with prices' }
      ]
    },
    {
      label: 'Industries', href: '/industries/', shape: 'rows',
      match: ['/industries/', '/industries/healthcare-dental/', '/industries/logistics-transport/',
              '/industries/financial-services/', '/industries/professional-services/',
              '/industries/recruitment/', '/industries/ecommerce-retail/', '/industries/smes/'],
      rows: [
        { href: '/industries/healthcare-dental/', icon: ICON.testi, title: 'Healthcare &amp; Dental', desc: 'Enquiries, bookings, recalls, letters' },
        { href: '/industries/logistics-transport/', icon: ICON.growth, title: 'Logistics &amp; Transport', desc: 'Quotes, PODs, driver and customer comms' },
        { href: '/industries/financial-services/', icon: ICON.data, title: 'Financial Services', desc: 'Onboarding, fact-finds, Consumer Duty' },
        { href: '/industries/professional-services/', icon: ICON.news, title: 'Professional Services', desc: 'Documents, intake, proposals, knowledge' },
        { href: '/industries/recruitment/', icon: ICON.why, title: 'Recruitment', desc: 'Screening, matching, candidate comms' },
        { href: '/industries/ecommerce-retail/', icon: ICON.work, title: 'Ecommerce &amp; Retail', desc: 'Service, returns, content, flows' },
        { href: '/industries/smes/', icon: ICON.consult, title: 'Owner-managed SMEs', desc: 'Missed enquiries, quoting, admin' },
        { href: '/industries/', icon: ICON.audit, title: 'All industries', desc: 'The same method, applied to your sector' },
        { href: '/ai-roi-calculator/', icon: ICON.growth, title: 'AI ROI calculator', desc: 'What it would return in your business' }
      ]
    },
    {
      label: 'HubSpot', href: '/hubspot-agency/', shape: 'cards',
      match: ['/hubspot-agency/', '/hubspot-consultancy/', '/hubspot-audit/',
              '/hubspot-support-packages/', '/hubspot-sales-hub-implementation/',
              '/hubspot-marketing-hub-implementation/', '/hubspot-service-hub/',
              '/hubspot-integrations/', '/sales-enablement/'],
      cards: [
        { href: '/hubspot-consultancy/', icon: ICON.hubspot, title: 'Consultancy &amp; Audit',
          blurb: 'Where the portal is costing you money, and what to do about it. From people who have done this for a decade.',
          label: 'Start here',
          items: ['Free portal health check', 'Strategy, not a feature tour'] },
        { href: '/hubspot-sales-hub-implementation/', icon: ICON.hubspot, title: 'Hub Implementation',
          blurb: 'Sales, Marketing and Service Hub set up around the way your team actually sells, rather than the way the demo did.',
          label: 'What we set up',
          items: ['Sales &amp; Marketing Hub', 'Service Hub, tickets &amp; CSAT'] },
        { href: '/sales-enablement/', icon: ICON.hubspot, title: 'RevOps, Data &amp; Support',
          blurb: 'Clean pipelines, honest attribution and someone on the end of the phone. The groundwork every AI build depends on.',
          label: 'Ongoing',
          items: ['Data hygiene &amp; migrations', 'Admin &amp; dev retainers'] }
      ],
      links: [
        { href: '/hubspot-audit/', label: 'Free HubSpot Audit' },
        { href: '/hubspot-support-packages/', label: 'Support Packages' },
        { href: '/hubspot-marketing-hub-implementation/', label: 'Marketing Hub' },
        { href: '/hubspot-service-hub/', label: 'Service Hub' },
        { href: '/hubspot-agency/', label: 'Everything HubSpot' }
      ]
    },
    {
      label: 'Growth', href: '/services/', shape: 'cards',
      match: ['/services/', '/lead-generation/', '/paid-search-social/', '/ai-growth-systems/'],
      cards: [
        { href: '/ai-growth-systems/', icon: ICON.growth, title: 'AI Growth Systems',
          blurb: 'Finding the right people, chasing them until they answer, and making the assets that give them a reason to.',
          label: 'How it is priced',
          items: ['Setup, then monthly', 'You own every licence'] },
        { href: '/lead-generation/', icon: ICON.audit, title: 'Lead Generation',
          blurb: 'SEO and content that fills the funnel with people who were already looking for what you sell.',
          label: 'What it covers',
          items: ['Search and content strategy', 'Landing pages that convert'] },
        { href: '/paid-search-social/', icon: ICON.work, title: 'Paid Search &amp; Social',
          blurb: 'Google and Meta run against pipeline rather than clicks, with the spend answerable to revenue.',
          label: 'What it covers',
          items: ['Search, social and retargeting', 'Attribution back to closed deals'] }
      ],
      links: [
        { href: '/sales-enablement/', label: 'Sales Enablement' },
        { href: '/services/', label: 'Everything we do' }
      ]
    },
    {
      label: 'Company', href: '/about/', shape: 'rows',
      match: ['/about/', '/work/', '/testimonials/', '/resources/', '/knowledge-hub/', '/contact/'],
      rows: [
        { href: '/about/', icon: ICON.why, title: 'Why Revio', desc: 'Who we are and how we work' },
        { href: '/work/', icon: ICON.work, title: 'Our Work', desc: 'Case studies, including the AI platform we built' },
        { href: '/testimonials/', icon: ICON.testi, title: 'Testimonials', desc: 'What clients actually say' },
        { href: '/knowledge-hub/', icon: ICON.news, title: 'Knowledge Hub', desc: 'Guides on strategy, implementation and training' },
        { href: '/resources/', icon: ICON.news, title: 'Insights &amp; News', desc: 'Articles, guides and updates' },
        { href: '/contact/', icon: ICON.book, title: 'Contact', desc: 'A person replies within a working day' }
      ]
    },
    { label: 'Pricing', href: '/pricing/', match: ['/pricing/', '/ai-roi-calculator/'] },
    /* Clients only, so it is a plain menu label rather than a button competing
       with the calls to action. /login/ is the stable address: the portal
       itself can move without this link changing. */
    { label: 'Login', href: '/login/', match: ['/login/'] }
  ];

  var CHEV = '<svg class="chev" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>';

  function currentPage() {
    var p = window.location.pathname.replace(/index\.html$/, '');
    if (p.charAt(p.length - 1) !== '/') p += '/';
    return p;
  }

  function isCurrent(item, page) {
    return (item.match || []).some(function (m) { return m === page; });
  }

  function cardHTML(c) {
    return '<a class="mcard" href="' + c.href + '">' +
      (c.img ? '<span class="mi mi-img"><img src="' + c.img + '" alt="" width="44" height="44" loading="lazy"></span>' : '<span class="mi">' + c.icon + '</span>') +
      '<h4>' + c.title + '</h4><p>' + c.blurb + '</p>' +
      '<span class="flab">' + c.label + '</span><ul>' +
      c.items.map(function (i) { return '<li>' + TICK + i + '</li>'; }).join('') +
      '</ul><span class="more">Learn more ' + GO + '</span></a>';
  }

  function rowHTML(r) {
    return '<a class="mrow" href="' + r.href + '"><span class="mi">' + r.icon + '</span>' +
      '<span><b>' + r.title + '</b><span>' + r.desc + '</span></span></a>';
  }

  function megaHTML(item) {
    if (item.shape === 'cards') {
      return '<div class="mega' + (item.rows ? ' mega-wide' : '') + '"><div class="mega-cards">' +
        item.cards.map(cardHTML).join('') + '</div>' +
        (item.rows ? '<div class="mega-rows">' +
          (item.rowsTitle ? '<div class="mega-rows-title">' + item.rowsTitle + '</div>' : '') +
          '<div class="mega-grid cols-4">' + item.rows.map(rowHTML).join('') + '</div></div>' : '') +
        (item.links ? '<div class="mega-links">' + item.links.map(function (l) {
          return '<a href="' + l.href + '">' + l.label + '</a>';
        }).join('') + '</div>' : '') + '</div>';
    }
    return '<div class="mega"><div class="mega-grid">' +
      item.rows.map(rowHTML).join('') + '</div></div>';
  }

  function headerHTML(page) {
    var items = NAV.map(function (item) {
      var cur = isCurrent(item, page) ? ' aria-current="page"' : '';
      var dot = item.live ? '<span class="live"></span>' : '';
      if (!item.cards && !item.rows) {
        return '<div class="navitem"><a class="navtop" href="' + item.href + '"' + cur + '>' +
          dot + item.label + '</a></div>';
      }
      return '<div class="navitem"><a class="navtop" href="' + item.href + '"' + cur + '>' +
        dot + item.label + CHEV + '</a>' + megaHTML(item) + '</div>';
    }).join('');

    /* Grouped like lead-signal.ai's sheet: a small uppercase heading per
       section, the section's own page first, then its children. Items with
       no children (Pricing, Login) sit together at the end. */
    var drawerLinks = [];
    var loose = [];
    NAV.forEach(function (item) {
      var kids = (item.cards || []).concat(item.rows || []);
      if (!kids.length) { loose.push(item); return; }
      drawerLinks.push('<div class="dhead">' + item.label + '</div>');
      drawerLinks.push('<a href="' + item.href + '">' + item.label + ' overview</a>');
      kids.forEach(function (k) {
        drawerLinks.push('<a class="sub" href="' + k.href + '">' + k.title + '</a>');
      });
    });
    if (loose.length) {
      drawerLinks.push('<div class="dhead">More</div>');
      loose.forEach(function (item) { drawerLinks.push('<a href="' + item.href + '">' + item.label + '</a>'); });
    }

    return '<div class="topwrap">' +
      '<header class="topbar">' + brand('revioMarkNav') +
      '<span class="sp"></span>' +
      '<nav class="mainnav" aria-label="Main">' + items + '</nav>' +
      '<a class="btn btn-mint navtalk" href="' + MEETING_URL + '">Book a meeting</a>' +
            '<a class="btn btn-primary" href="' + AUDIT_URL + '">Book an audit' +
      '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
      '<button class="themebtn" type="button" data-theme-toggle aria-label="Switch colour theme">' +
      '<svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5"/></svg>' +
      '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>' +
      '</button>' +
      '<button class="burger" type="button" id="revio-burger" aria-label="Open menu" aria-expanded="false">' +
      '<i></i><i></i><i></i></button>' +
      '</header>' +
      '<nav class="drawer" id="revio-drawer" aria-label="Mobile">' + drawerLinks.join('') +
      '<a class="btn btn-primary" href="' + AUDIT_URL + '">Book an audit</a>' +
      '<button class="drawer-theme" type="button" data-theme-toggle>Switch light / dark</button>' +
      '</nav>' +
      '</div>';
  }

  /* ---------- footer ---------- */
  var FOOT_COLS = [
    { h: 'AI Services', links: [
      ['/ai-opportunity-audit/', 'AI Opportunity Audit'],
      ['/embedded-ai-lead/', 'Embedded AI Lead'],
      ['/ai-implementation/', 'AI Build &amp; Implementation'],
      ['/ai-agents-automation/', 'Agents &amp; Automation'],
      ['/ai-chatbot/', 'AI Chatbots'],
      ['/voice-ai/', 'Voice AI'],
      ['/ai-enablement/', 'Training &amp; Enablement'],
      ['/ai-governance-compliance/', 'Governance &amp; Compliance'],
      ['https://overtoflo.ai/', 'Over to Flo: AI employees for your business'],
      ['/ai-services/', 'All AI services']
    ] },
    { h: 'Industries', links: [
      ['/industries/healthcare-dental/', 'Healthcare &amp; Dental'],
      ['/industries/logistics-transport/', 'Logistics &amp; Transport'],
      ['/industries/financial-services/', 'Financial Services'],
      ['/industries/professional-services/', 'Professional Services'],
      ['/industries/recruitment/', 'Recruitment'],
      ['/industries/ecommerce-retail/', 'Ecommerce &amp; Retail'],
      ['/industries/smes/', 'Owner-managed SMEs'],
      ['/ai-consultancy-london/', 'AI Consultancy London']
    ] },
    { h: 'HubSpot &amp; Growth', links: [
      ['/hubspot-agency/', 'HubSpot Overview'],
      ['/hubspot-consultancy/', 'HubSpot Consultancy'],
      ['/hubspot-sales-hub-implementation/', 'Hub Implementation'],
      ['/hubspot-support-packages/', 'Support Packages'],
      ['/freelance-hubspot-consultant-london/', 'Freelance Consultant'],
      ['/ai-growth-systems/', 'AI Growth Systems'],
      ['/lead-generation/', 'Lead Generation'],
      ['/paid-search-social/', 'Paid Search &amp; Social']
    ] },
    { h: 'Company', links: [
      ['/about/', 'About Revio'],
      ['/work/', 'Our Work'],
      ['/testimonials/', 'Testimonials'],
      ['/knowledge-hub/', 'Knowledge Hub'],
      ['/resources/', 'Insights &amp; News'],
      ['/pricing/', 'Pricing'],
      ['/ai-roi-calculator/', 'AI ROI Calculator'],
      ['/contact/', 'Contact'],
      [MEETING_URL, 'Book a Meeting'],
      ['/login/', 'Client login']
    ] }
  ];

  var SOCIAL = [
    ['https://www.linkedin.com/company/revio-agency/', 'LinkedIn',
     '<path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.07 1.4-2.07 2.85V21h-4z"/>']
  ];

  function footerHTML() {
    var cols = FOOT_COLS.map(function (c) {
      return '<div><h4>' + c.h + '</h4><ul>' + c.links.map(function (l) {
        return '<li><a href="' + l[0] + '">' + l[1] + '</a></li>';
      }).join('') + '</ul></div>';
    }).join('');

    var social = SOCIAL.map(function (s) {
      return '<a href="' + s[0] + '" target="_blank" rel="noopener" aria-label="Revio on ' +
        s[1] + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + s[2] + '</svg></a>';
    }).join('');

    return '<footer class="foot"><div class="fwrap"><div class="fgrid">' +
      '<div class="fbrand">' + brand('revioMarkFoot') +
      '<p class="fblurb">AI audit, build and embedded AI leadership for UK businesses, on top of a decade ' +
      'of HubSpot and RevOps work. Every price published.</p>' +
      '<div class="fcontact"><span>Imperial Place, 4 Maxwell Rd,</span>' +
      '<span>Borehamwood, WD6 1JN, United Kingdom</span>' +
      '</div>' +
      '<div class="flabel">Ask or email us</div>' +
      '<a class="fmail" href="mailto:grow@revio.agency">grow@revio.agency</a>' +
      '<div class="fsocial">' + social + '</div>' +
      '<div class="fbadges"><span class="fbadge"><i></i>A decade of HubSpot work</span>' +
      '<span class="fbadge"><i></i>Meta approved integration</span></div></div>' +
      cols + '</div></div>' +
      '<div class="fbot"><span>&copy; <span id="revio-yr">2026</span> Revio. All rights reserved.</span>' +
      '<span class="sp"></span><a href="/privacy/">Privacy Policy</a>' +
      '<a href="/terms/">Terms of Service</a></div>' +
      '<div class="fmark" aria-hidden="true">REVIO</div></footer>';
  }

  /* ---------- theme ---------- */
  function initTheme() {
    var root = document.documentElement;
    try {
      var saved = localStorage.getItem('revio-theme-v2');
      if (saved) root.setAttribute('data-theme', saved);
    } catch (e) { /* private mode */ }

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('revio-theme-v2', next); } catch (e) { /* ignore */ }
      });
    });
  }


  /* ---------- Over to Flo (overtoflo.ai) ----------
     The contained subsite. Pages carry body.cd-page and get this slim header
     and footer instead of the corporate ones: four links, one button, and no
     route back to revio.agency except the legal pages in the small print. */
  /* The logo (Rob, 28 Dec 2026): an F whose top bar runs on, and the wordmark with the ring "o"
     whose line runs under Flo. Made by logo-review/final/make_logo.py from the Outfit font. */
  var CD_MARK = '<svg class="cd-mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><defs><clipPath id="cdmClip"><path d="M0.00 11.50Q0.00 0.00 11.50 0.00L33.00 0.00Q42.00 0.00 44.18 8.73L46.79 19.15Q48.00 24.00 46.79 28.85L44.18 39.27Q42.00 48.00 33.00 48.00L11.50 48.00Q0.00 48.00 0.00 36.50Z"/></clipPath></defs><path class="cdm-bg" d="M0.00 11.50Q0.00 0.00 11.50 0.00L33.00 0.00Q42.00 0.00 44.18 8.73L46.79 19.15Q48.00 24.00 46.79 28.85L44.18 39.27Q42.00 48.00 33.00 48.00L11.50 48.00Q0.00 48.00 0.00 36.50Z" fill="#5862ff"/><g class="cdm-f" clip-path="url(#cdmClip)" fill="#ffffff"><g transform="translate(-2.5 0)"><path d="M32.49219858156029 10.0V16.195744680851064H21.292198581560285V21.120567375886523H29.5531914893617V27.038297872340426H21.292198581560285V38.0H13.507801418439715V10.0Z"/></g></g></svg>';
  var CD_WM = '<svg class="cd-wm" aria-hidden="true" focusable="false" viewBox="0 0 947 291"><path fill="currentColor" fill-rule="evenodd" d="M60.4 210.9Q75.9 210.9 88.4 205.4Q100.8 200 109.7 190Q118.6 180 123.3 166.4Q128.1 152.7 128.1 136.3Q128.1 118.6 120.9 106Q113.7 93.4 100.7 86.8Q87.7 80.2 70.1 80.2Q54.6 80.2 42.1 85.7Q29.7 91.1 20.8 101.1Q11.9 111.1 7.2 124.7Q2.4 138.4 2.4 154.7Q2.4 172.4 9.6 185Q16.8 197.7 29.8 204.3Q42.9 210.9 60.4 210.9ZM60.8 187.2Q47.3 187.2 39.4 179.1Q31.6 170.9 31.6 154.2Q31.6 139.4 36 128Q40.5 116.7 49 110.3Q57.5 103.9 69.5 103.9Q83.3 103.9 91.1 112Q99 120.1 99 136.8Q99 151.5 94.5 162.9Q90 174.3 81.5 180.8Q73 187.2 60.8 187.2ZM175.9 210.6Q180.5 210.6 184.3 208.2Q188 205.9 191.1 200.7L230.2 135.4Q232.8 131 232.6 127.3Q232.3 123.7 229.4 121.4Q226.6 119.1 221.4 119.1Q216.2 119.1 212.9 121.2Q209.6 123.4 206.6 128.6L179.3 176.7L168.7 131.4Q167.2 124.5 164.1 121.8Q161.1 119.1 155.5 119.1Q150.6 119.1 147.4 121.5Q144.1 123.8 143 128Q141.9 132.1 143.4 137.5L160.2 198.2Q161.9 204.4 165.7 207.5Q169.4 210.6 175.9 210.6ZM279.2 210.9Q286.2 210.9 294.1 209.3Q302 207.6 308.3 204.1Q311.9 202.2 313.6 199.3Q315.2 196.3 315.2 193.3Q315.1 190.2 313.5 187.9Q312 185.6 309 185Q306 184.3 301.9 186.3Q297.6 188.5 292.2 189.6Q286.7 190.6 282 190.6Q269.6 190.6 263.6 183.9Q259 178.8 259 170.7H314.1Q317.1 170.7 319 169.5Q320.8 168.2 321.2 164.1Q322.2 155.6 320.6 147.4Q319.1 139.2 314.6 132.8Q310.1 126.4 302.4 122.6Q294.7 118.8 283.4 118.8Q269.2 118.8 257.9 125.4Q246.7 132.1 240.2 143.6Q233.7 155.2 233.7 170.2Q233.7 182.4 239.3 191.6Q245 200.8 255.2 205.9Q265.5 210.9 279.2 210.9ZM260.9 156.7Q262 152 264.2 148Q266.9 143 271.6 139.9Q276.3 136.8 283.2 136.8Q290 136.8 294 139.8Q297.9 142.7 299.4 147.7Q300.6 151.7 300.2 156.7H260.9ZM343.7 210.6Q350.7 210.6 354.6 207.3Q358.6 204.1 359.6 197.6L364.8 164.7Q366.4 154.6 371.1 149.3Q375.8 144 386.5 142.9L392.4 142.3Q399.3 141.7 402.5 138.3Q405.8 134.9 405.8 127.7Q405.8 122.8 403.6 120.7Q401.5 118.6 396.2 118.8Q385.2 119.3 377.1 125.5Q371.6 129.6 368.3 135.8L368.5 134.3Q369.7 127 366.8 123.1Q363.8 119.1 357.5 119.1Q351.1 119.1 347.2 122.4Q343.3 125.7 342.3 132.1L332.3 195.2Q331.2 202.5 334.2 206.5Q337.1 210.6 343.7 210.6ZM488.5 210.9Q491 210.9 494 210.6Q496.9 210.2 499.3 209.6Q503.3 208.6 505.8 205.7Q508.3 202.8 508.3 195.3Q508.3 191 506.9 189.4Q505.6 187.9 502.6 187.9Q500.7 187.9 498.8 188.3Q497 188.8 494 188.8Q487.9 188.8 484.5 185.2Q481.1 181.6 482.4 173.2L487.6 140.9H504.9Q510.6 140.9 513.9 137.5Q517.2 134.2 517.2 129.1Q517.2 124.9 514.3 122.8Q511.4 120.7 506.2 120.7H490.8L492.8 108Q493.9 100.9 490.8 97Q487.7 93.1 480.8 93.1Q474.5 93.1 470.8 96.3Q467.1 99.4 466 105.7L463.7 120.7H457.1Q450.9 120.7 447.3 123.7Q443.6 126.7 443.6 132.3Q443.6 136.4 446.5 138.7Q449.3 140.9 454.5 140.9H460.5L455.1 174.6Q453.4 185.3 456.6 193.4Q459.7 201.6 467.8 206.2Q475.9 210.9 488.5 210.9ZM561.2 210.9Q571.3 210.9 580.3 207.5Q589.4 204.1 596.5 197.5Q603.6 190.8 607.7 181.3Q611.8 171.7 611.8 159.4Q611.8 147 606.7 137.9Q601.5 128.8 591.8 123.8Q582.1 118.8 568.4 118.8Q558.3 118.8 549.2 122.2Q540.2 125.6 533 132.2Q525.9 138.9 521.8 148.4Q517.7 158 517.7 170.3Q517.7 182.6 522.9 191.7Q528 200.9 537.8 205.9Q547.5 210.9 561.2 210.9ZM561.8 190.6Q554 190.6 549.6 185.6Q545.1 180.6 545.1 171.2Q545.1 161.9 547.8 154.7Q550.6 147.4 555.6 143.3Q560.7 139.1 567.8 139.1Q575.6 139.1 580 144.1Q584.5 149.1 584.5 158.5Q584.5 167.6 581.7 174.9Q579 182.3 574 186.4Q569 190.6 561.8 190.6ZM763.2 230C763.1 253.5 781.1 264.2 800 248.4C812.3 238.2 822.1 224.2 831.5 211.3C836 205.1 836.2 211.9 837.2 215.5C844 240 864 251.5 887.2 238.5C922.8 218.5 964.4 147.9 931.7 111.1C911.6 88.5 888.7 107.1 871.3 121.9C859.8 131.8 853.5 142.8 844.9 154.8C839.5 162.4 797.5 227.7 800.3 209C801.4 201.6 806.1 190.5 808.7 183.2C827 133.1 858.2 91.4 888.3 48.1C905.5 23.7 872.1 0.5 855.1 24.3C825.2 66.3 797.9 108.4 780.9 157.4C773.5 178.7 763.4 207.5 763.2 230ZM870.3 203.6C869.8 181.2 888.8 154.7 900.7 136.7C903.5 132.4 902.3 129.1 908 127.5C911.8 126.3 913.6 128.7 915.5 131.7C928.9 153.3 895.6 194 879.4 206.6C873.3 211.4 870.6 213.2 870.3 203.6ZM635.8 271C635.3 289.9 661.1 295.2 668.5 276.9C684.5 237.4 698.6 196.9 714.5 157.3C716.3 153 716.8 152.4 721.2 150.9C738.9 144.5 757.1 139.6 775.3 134.5C793.4 129.5 789.4 107.2 772.2 108.1C762.9 108.6 753.3 109.8 744.1 111C731 112.7 738.5 100.1 741.1 94.3C747.9 79.6 754.8 64.9 761.6 50.3C763.7 46 763.9 45.4 768.5 44.2C787.8 39.5 807.3 36.4 826.7 32.6C847 28.7 843.1 1.3 822.6 3.1C798.2 5.2 773.2 8.2 749.2 13.5C721.2 19.7 695.1 31.3 669.4 43.8C647.8 54.3 661.3 82.9 681.8 74.9C689.4 72 718.6 54.7 708.6 76.9C701.3 92.8 694.4 109 687.1 124.8C683.5 132.1 665.3 134.3 658.8 141.2C653.2 147.2 652.9 156.7 658.4 162.9C663.2 168.6 669.6 166.8 666.2 176.5C655.9 205.8 646.1 235.3 637 265.2C636.4 267.1 635.9 268.9 635.8 271Z"/></svg>';
  /* The agents, in the order the app lists them: address, name, job, face, and 1 when it works today.
     The rest say "Coming soon" (Rob, 29 Dec 2026). */
  function cdSoon(a) { return a[4] ? '' : '<em class="cd-soon">Coming soon</em>'; }
  function cdFace(a) { return '<img class="cd-face" src="/img/agents/' + a[3] + '-m.webp" alt="" width="112" height="112" loading="lazy" decoding="async">'; }
  var CD_AGENTS = [
    ['/agents/receptionist/', 'Bella', 'Receptionist', 'bella', 1],
    ['/agents/personal-assistant/', 'Iris', 'Personal assistant', 'iris'],
    ['/agents/marketing/', 'Poppy', 'Social media manager', 'poppy', 1],
    ['/agents/email/', 'Ellie', 'Email marketing manager', 'ellie', 1],
    ['/agents/sales/', 'Skye', 'Sales rep', 'skye'],
    ['/agents/accounts/', 'Bill', 'Accounts', 'bill'],
    ['/agents/revops/', 'Rev', 'Revenue operations', 'rev'],
    ['/agents/website/', 'Paige', 'Website', 'paige', 1],
    ['/agents/search/', 'Finn', 'SEO specialist', 'finn', 1],
    ['/agents/data/', 'Tally', 'Data analyst', 'tally'],
    ['/agents/legal/', 'Lex', 'Legal', 'lex'],
    ['/agents/recruitment/', 'Roberto', 'HR and recruitment', 'roberto']
  ];
  /* The phone menu's own order: Paige before Bill, and Rev last (Rob, 30 Dec 2026). */
  var CD_PHONE = ['bella', 'iris', 'poppy', 'ellie', 'skye', 'paige', 'bill', 'finn', 'tally', 'lex', 'roberto', 'rev'];
  function cdPhoneOrder() { return CD_AGENTS.slice().sort(function (a, b) { return CD_PHONE.indexOf(a[3]) - CD_PHONE.indexOf(b[3]); }); }
  /* A demo is a plain link, never the main button: people start by themselves. */
  var CD_LINKS = [['/pricing/', 'Pricing'], ['/book/', 'Book a demo']];
  /* Resources: address, name, a few words. Case studies join when there is a real one. */
  var CD_RES = [['/resources/help/', 'Help and guides', 'How to use My Flo'], ['/resources/blog/', 'Blog', 'Ideas for your business']];
  var CD_BOOK = '/book/';
  var CD_APP = 'https://app.overtoflo.ai/my/';
  /* Sign-up is switched off for now, so Get started leads to the demo page.
     Set this to CD_APP when sign-up opens. */
  var CD_START = CD_BOOK;

  function cdLogo() {
    return '<a class="cd-logo" href="/" aria-label="Over to Flo, home">' +
      '<span class="cd-text">' + CD_WM + '</span></a>';
  }

  function cdHeaderHTML(page) {
    var links = CD_LINKS.map(function (l) {
      var cur = l[0] === page ? ' aria-current="page"' : '';
      return '<a href="' + l[0] + '"' + cur + '>' + l[1] + '</a>';
    }).join('');
    var onAgent = page.indexOf('/agents/') === 0;
    var agents = CD_AGENTS.map(function (a) {
      var cur = a[0] === page ? ' aria-current="page"' : '';
      return '<a href="' + a[0] + '"' + cur + '>' + cdFace(a) + '<strong>' + a[1] + '</strong><span>' + a[2] + '</span>' + cdSoon(a) + '</a>';
    }).join('');
    var menu = '<div class="cd-menu cd-menu-wide"><button type="button" class="cd-menu-btn' + (onAgent ? ' on' : '') + '" id="cd-agents-btn" aria-expanded="false" aria-controls="cd-agents-panel">AI Employees' +
      '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg></button>' +
      '<div class="cd-menu-panel" id="cd-agents-panel" hidden>' + agents + '</div></div>';
    var onRes = page.indexOf('/resources/') === 0;
    var res = CD_RES.map(function (r) {
      var cur = r[0] === page ? ' aria-current="page"' : '';
      return '<a href="' + r[0] + '"' + cur + '><strong>' + r[1] + '</strong><span>' + r[2] + '</span></a>';
    }).join('');
    var resMenu = '<div class="cd-menu"><button type="button" class="cd-menu-btn' + (onRes ? ' on' : '') + '" id="cd-res-btn" aria-expanded="false" aria-controls="cd-res-panel">Resources' +
      '<svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg></button>' +
      '<div class="cd-menu-panel" id="cd-res-panel" hidden>' + res + '</div></div>';
    /* Resources sits before the demo link. */
    links = links.replace('<a href="' + CD_BOOK + '"', resMenu + '<a href="' + CD_BOOK + '"');
    return '<div class="topwrap"><header class="topbar cd-topbar">' + cdLogo() +
      '<span class="sp"></span><nav class="cd-nav" aria-label="Main">' + menu + links +
      '<a href="' + CD_APP + '">Log in</a></nav>' +
      '<a class="btn btn-mint navtalk" href="' + CD_START + '">Get started</a>' +
      '<button class="burger cd-burger" type="button" id="revio-burger" aria-label="Open menu" aria-expanded="false">' +
      '<i></i><i></i><i></i></button></header>' +
      '<nav class="drawer cd-drawer" id="revio-drawer" aria-label="Mobile">' +
      '<span class="cd-drawer-h">AI Employees</span>' +
      '<div class="cd-drawer-team">' +
      cdPhoneOrder().map(function (a) { return '<a class="cd-drawer-agent" href="' + a[0] + '">' + cdFace(a) + a[1] + '<span>' + a[2] + '</span>' + cdSoon(a) + '</a>'; }).join('') + '</div>' +
      '<span class="cd-drawer-h">More</span>' +
      CD_LINKS.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') +
      '<span class="cd-drawer-h">Resources</span>' +
      CD_RES.map(function (r) { return '<a href="' + r[0] + '">' + r[1] + '</a>'; }).join('') +
      '<a href="' + CD_APP + '">Log in</a>' +
      '<a class="btn btn-mint" href="' + CD_START + '">Get started</a>' +
      '</nav></div>';
  }

  function cdFooterHTML() {
    return '<footer class="cd-foot"><div class="wrap">' +
      '<div>' + cdLogo() +
      '<p class="cd-strap">Hand it over. Consider it done.</p>' +
      '<p>A team of AI employees you set up yourself. Every plan has the whole team: calls answered, posts and emails written, your website looked after, and more on the way.</p>' +
      '</div>' +
      '<div><h4>AI Employees</h4><ul>' +
      CD_AGENTS.map(function (a) { return '<li><a href="' + a[0] + '">' + a[1] + ' (' + a[2] + ')</a></li>'; }).join('') +
      '</ul></div>' +
      '<div><h4>Talk to us</h4><ul>' +
      '<li><a href="/pricing/">Pricing</a></li><li><a href="/#integrations">Works with</a></li>' +
      CD_RES.map(function (r) { return '<li><a href="' + r[0] + '">' + r[1] + '</a></li>'; }).join('') +
      '<li><a href="' + CD_BOOK + '">Book a demo</a></li>' +
      '<li><a href="mailto:hello@overtoflo.ai">hello@overtoflo.ai</a></li>' +
      '<li><span class="muted">Imperial Place, 4 Maxwell Rd, Borehamwood WD6&nbsp;1JN</span></li></ul></div>' +
      '</div><div class="wrap cd-bot"><span>&copy; <span id="revio-yr">2026</span> Lead Signal AI Technologies Limited. Over to Flo is a LeadSignal product. Registered in England and Wales, company number 17361862. Office: Imperial Place, 4 Maxwell Rd, Borehamwood WD6 1JN.</span>' +
      '<span class="sp"></span><a href="/help/">Help</a><a href="/security/">Security</a><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div></footer>';
  }

  /* ---------- mount ---------- */
  function mount() {
    var page = currentPage();

    var cd = document.body.classList.contains('cd-page');

    var h = document.getElementById('site-header');
    if (h) h.innerHTML = cd ? cdHeaderHTML(page) : headerHTML(page);

    var f = document.getElementById('site-footer');
    if (f) f.innerHTML = cd ? cdFooterHTML() : footerHTML();

    var yr = document.getElementById('revio-yr');
    if (yr) yr.textContent = new Date().getFullYear();

    /* Over to Flo has one look, with no button to change it (Rob, 30 Dec 2026). */
    if (!cd) initTheme();

    var burger = document.getElementById('revio-burger');
    var drawer = document.getElementById('revio-drawer');
    if (burger && drawer) {
      /* The sheet starts exactly under the header, whatever its height on
         this screen, and the page behind it stops scrolling. */
      var setOpen = function (open) {
        if (open) { var top = burger.closest('.topwrap'); drawer.style.top = (top ? top.getBoundingClientRect().bottom : 72) + 'px'; }
        drawer.classList.toggle('open', open);
        document.body.classList.toggle('navopen', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      };
      burger.addEventListener('click', function () { setOpen(!drawer.classList.contains('open')); });
      drawer.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('open')) { setOpen(false); burger.focus(); }
      });
      window.addEventListener('resize', function () { if (drawer.classList.contains('open') && window.innerWidth > 1180) setOpen(false); });
    }

    /* The drop-down menus (Agents, Resources): each opens on a click and closes on
       a click away, on Escape, when another opens and when a link in it is followed. */
    var menus = [];
    Array.prototype.forEach.call(document.querySelectorAll('.cd-menu'), function (box) {
      var btn = box.querySelector('.cd-menu-btn'), panel = box.querySelector('.cd-menu-panel');
      if (!btn || !panel) return;
      var set = function (open) { panel.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); };
      menus.push({ btn: btn, panel: panel, set: set });
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = panel.hidden;
        menus.forEach(function (m) { if (m.panel !== panel) m.set(false); });
        set(open);
      });
      panel.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    });
    if (menus.length) {
      document.addEventListener('click', function (e) { if (!e.target.closest('.cd-menu')) menus.forEach(function (m) { if (!m.panel.hidden) m.set(false); }); });
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        menus.forEach(function (m) { if (!m.panel.hidden) { m.set(false); m.btn.focus(); } });
      });
    }

    /* Scheduled posts — cards carrying data-publish stay hidden until their
       publish date, so the blog drip-feeds one article a day. */
    document.querySelectorAll('[data-publish]').forEach(function (el) {
      var d = new Date(el.getAttribute('data-publish') + 'T00:00:00');
      if (!isNaN(d) && d.getTime() > Date.now()) el.remove();
    });

    /* Scroll-reveal */
    var revealEls = document.querySelectorAll('.reveal');
    if (revealEls.length && 'IntersectionObserver' in window &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          /* A block much taller than the screen never has 12% of itself in view, so it
             shows as soon as any of it is. Without this the privacy page was blank on phones. */
          var tall = entry.boundingClientRect.height * 0.12 > window.innerHeight / 2;
          if (entry.isIntersecting && (tall || entry.intersectionRatio >= 0.12)) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: [0, 0.12], rootMargin: '0px 0px -40px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('in'); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();

/* Home hero slider (Rob, 28 Dec 2026): arrows, the current slide marked "on",
   and a move on every 4.5 seconds until someone uses it. */
(function () {
  function init() {
    var wrap = document.querySelector('.hs-wrap');
    if (!wrap) return;
    var track = wrap.querySelector('.hs');
    var slides = Array.prototype.slice.call(track.querySelectorAll('.hs-slide'));
    var prev = wrap.querySelector('.hs-prev'), next = wrap.querySelector('.hs-next');
    var cur = 0, timer = null, stopped = false;
    function index() {
      var x = track.scrollLeft, best = 0, d = Infinity;
      slides.forEach(function (s, i) { var dd = Math.abs(s.offsetLeft - track.offsetLeft - x); if (dd < d) { d = dd; best = i; } });
      return best;
    }
    function mark() {
      cur = index();
      slides.forEach(function (s, i) { s.classList.toggle('on', i === cur); s.toggleAttribute('inert', Math.abs(i - cur) > 1); });
    }
    function go(i) {
      i = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[i].offsetLeft - track.offsetLeft, behavior: 'smooth' });
    }
    function stop() { stopped = true; clearInterval(timer); }
    prev.addEventListener('click', function () { stop(); go(cur - 1); });
    next.addEventListener('click', function () { stop(); go(cur + 1); });
    ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(function (ev) { track.addEventListener(ev, stop, { passive: true }); });
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); }
    });
    var t; track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(mark, 80); }, { passive: true });
    wrap.addEventListener('mouseenter', function () { clearInterval(timer); });
    wrap.addEventListener('mouseleave', function () { if (!stopped) start(); });
    function start() { clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 4500); }
    mark();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) start();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
