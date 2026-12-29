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
  var CD_WM = '<svg class="cd-wm" aria-hidden="true" focusable="false" viewBox="0 0 862 353"><path fill="currentColor" fill-rule="evenodd" d="M338 130.8C335.8 131 333.9 131.9 332 133C327 136 323.5 140.9 319.6 145.2C318.9 145.9 318.3 146.8 317.3 147.1C317.2 147.1 317 147.2 316.9 147.1C316.8 147.1 316.7 147.1 316.7 147.1C316.5 147 316.3 146.8 316.3 146.6C315.6 144.8 316.2 142.9 316.2 141C316.1 139.3 315.8 137.6 315 136.2C314.3 135 313.4 133.9 312.2 133.1C310.8 132.2 309.2 131.6 307.5 131.4C305.8 131.2 304.1 131.5 302.6 132.1C301.1 132.7 299.8 133.7 298.8 134.9C296.7 137.3 295.8 140.4 295 143.5C292.4 153.5 291.5 164.1 287.2 173.5C284.2 180.2 278.7 185.3 273.5 190.4C266.6 197.2 259.1 203.3 250.5 207.7C247.5 209.3 244.4 210.7 241 210.9C239.7 210.9 238.4 210.8 237.1 210.2C236.1 209.7 235.1 209 234.4 208.1C233.6 207.2 233.1 206.1 232.9 205C232.7 204.1 232.7 203.1 233 202.3C233.3 201.4 233.9 200.7 234.6 200.1C238.2 196.9 243.2 196 247.5 193.8C254.3 190.3 260.4 185.6 265.6 179.9C270.3 174.7 274.6 169 277.3 162.5C279.1 158.4 280.3 154 280.2 149.5C280.2 146.7 279.5 144 278.3 141.5C277.1 138.9 275.2 136.6 272.9 134.8C270.7 133.1 268.2 132 265.5 131.5C262.5 130.9 259.5 131.1 256.5 131.8C251.6 133 247.1 135.5 243 138.5C236.1 143.7 230.6 150.4 225.9 157.5C220.7 165.4 216.5 174 213.6 183C211.5 189.6 209.9 196.5 210.1 203.5C210.2 208.3 211 213.1 212.9 217.5C214.5 221 216.7 224.1 219.6 226.6C222.2 228.8 225.2 230.4 228.5 231.4C231.9 232.3 235.5 232.5 239 232C244.3 231.2 249.4 229.1 254 226.4C261.7 221.9 267.9 215.2 274.7 209.4C275.5 208.7 276.3 207.9 277.4 207.7C277.6 207.6 277.7 207.6 277.9 207.7C278.1 207.7 278.2 207.8 278.4 207.9C278.6 208.1 278.7 208.4 278.7 208.7C279.5 211.4 278.3 214.2 278.2 217C278.2 219 278.4 221.1 279.1 222.9C279.8 224.4 280.7 225.7 281.9 226.7C283.2 227.8 284.8 228.5 286.5 228.8C288 229 289.5 228.9 291 228.4C292.5 227.9 293.9 227 295 225.9C296.9 224.2 298 221.9 298.7 219.5C301.6 210.4 302.9 200.8 306.6 192C309.8 184.6 313.9 177.5 319.2 171.5C323.8 166.4 328.9 161.8 335 158.7C337.9 157.3 341.1 156.1 343.2 153.6C344.9 151.7 345.8 149.4 346.5 147C347.2 144.2 347.6 141.3 347.1 138.5C346.8 136.8 346.2 135.2 345.1 133.9C344.3 132.8 343.2 132 341.9 131.4C340.7 130.9 339.3 130.7 338 130.8ZM258.8 152.4C259.4 152.3 259.9 152.4 260.4 152.6C260.7 152.8 261 153 261.2 153.3C261.6 153.8 261.7 154.3 261.8 154.8C262 156.1 261.6 157.3 261.1 158.5C259.1 163.5 255.4 167.5 251.4 171.1C248.5 173.9 245.5 176.8 241.7 178.2C241.1 178.4 240.4 178.6 239.8 178.5C239.6 178.5 239.4 178.4 239.2 178.3C239 178.1 238.8 177.9 238.7 177.6C238.6 177.2 238.6 176.7 238.7 176.2C239.3 172 242.2 168.5 244.6 165C247.5 160.8 250.7 156.7 255 153.9C256.2 153.1 257.4 152.4 258.8 152.4ZM219 125.8C216.9 126 214.9 126.8 213 127.9C209.4 130.1 206.9 133.5 204.6 137C195.9 150.5 188.4 164.8 180.8 179C178.3 183.7 176.6 189.1 172.5 192.6C172.3 192.8 172 193 171.7 193.1C171.4 193.2 171.1 193.2 170.9 193.1C170.7 193 170.6 192.9 170.5 192.8C170.1 192.4 170 191.8 169.9 191.2C168.6 182.8 171.4 174.4 172.3 166C173.1 159.2 175.2 152.3 173.9 145.5C173.6 143.8 172.9 142.2 171.7 140.8C170.7 139.6 169.4 138.7 167.9 138.1C166.4 137.4 164.7 137.2 163 137.5C161.5 137.7 160 138.2 158.7 139.1C157 140.2 155.7 141.8 154.8 143.6C151.5 150.1 151.7 157.7 150.9 165C149.4 177.8 148.4 190.6 147.9 203.5C147.7 210.5 147 217.7 148.8 224.5C149.4 226.7 150.3 228.9 151.8 230.6C153.1 232.1 154.7 233.2 156.5 233.9C158.4 234.7 160.5 235 162.5 234.8C165 234.5 167.4 233.5 169.4 232C174.1 228.8 177.2 223.8 180.1 219C189.8 203.3 198.5 187 207.7 171C214.2 159.7 222.4 149.2 227 137C227.6 135.4 228 133.7 227.8 132.1C227.6 130.9 227.2 129.9 226.5 128.9C225.7 127.9 224.6 127.1 223.4 126.5C222 125.9 220.5 125.7 219 125.8ZM412 95.7C410.5 96.1 409.1 96.8 407.8 97.8C405.7 99.5 404.4 102 403.4 104.5C401.2 109.7 400.5 115.6 397.2 120.2C396.4 121.4 395.2 122.3 393.8 123C390.7 124.4 387.1 124.5 384.1 126.1C382.5 127 381.1 128.2 380.1 129.7C379.1 131.1 378.4 132.8 378.2 134.5C378 136 378.2 137.5 378.7 138.9C379.2 140.1 380 141.3 381 142.1C382.6 143.5 384.8 144 386.8 144.7C387.5 145.1 388.3 145.4 388.8 146C389.2 146.5 389.4 147.2 389.5 147.8C390.2 152.5 387.9 157 386.6 161.5C383.4 173.2 380.1 184.9 379 197C378.5 202.2 378.5 207.5 380.1 212.5C380.9 215.2 382.2 217.7 384 219.7C385.7 221.5 387.7 222.9 390 223.8C392.1 224.5 394.3 224.7 396.5 224.5C399.7 224.1 402.8 222.7 405.5 221C410.8 217.5 414.7 212.3 419.3 207.8C420 207.1 420.7 206.4 421.6 206.1C422.1 205.9 422.6 205.8 423.1 205.9C423.6 206.1 424 206.4 424.4 206.7C426.7 209 427.6 212.4 429.7 214.9C431.8 217.5 434.5 219.7 437.5 221.2C440.3 222.6 443.4 223.3 446.5 223.3C450.3 223.3 454 222.2 457.5 220.6C462.7 218.3 467.2 214.7 471.1 210.4C476.5 204.5 481 197.9 484.1 190.5C486.9 184 488.6 177.1 489.1 170C489.5 164.8 488.7 159.5 487.1 154.5C486 150.9 484.3 147.5 481.7 144.8C477.9 140.8 474 137 469 134.7C466.5 133.6 463.7 133.1 461 133.2C457.7 133.3 454.5 134.3 451.5 135.9C446.4 138.5 442.2 142.6 438.6 147C433.3 153.4 429.2 160.7 426.3 168.5C424.2 174.1 422.8 180.2 419.3 185C416.2 189.2 413 193.5 408.5 196.2C407.8 196.6 407 197 406.2 197.1C405.6 197.2 405.1 197.1 404.6 196.9C404.1 196.7 403.7 196.3 403.3 195.9C402.6 194.9 402.4 193.7 402.3 192.5C401.7 185.5 404.3 178.7 406.1 172C408.8 162.6 410.2 152.7 414.9 144.2C415.6 142.8 416.6 141.7 417.8 140.8C421.5 138.4 426.3 138.3 430.4 136.7C432.1 136.1 433.6 135.3 434.8 134C435.9 132.9 436.7 131.5 437 130C437.4 128.7 437.4 127.3 437 126.1C436.7 124.8 436.1 123.6 435.2 122.6C434.3 121.6 433.1 120.9 431.9 120.4C429.8 119.6 427.5 119.9 425.4 119.1C425 118.9 424.5 118.7 424.2 118.3C423.8 117.8 423.5 117.2 423.5 116.6C423 113.7 424.5 110.9 424.8 108C425 106.2 425 104.3 424.4 102.5C423.8 100.9 422.9 99.4 421.6 98.2C420.3 97 418.7 96.1 417 95.7C415.4 95.3 413.6 95.3 412 95.7ZM463 155.7C463.9 155.4 464.9 155.3 465.8 155.5C466.8 155.7 467.6 156.1 468.3 156.7C469.3 157.6 469.9 158.8 470.3 160.1C471.4 163.1 471.2 166.3 470.7 169.5C469.7 175.8 467 181.6 463.6 187C460.7 191.6 457.5 196.1 453 199C451.8 199.8 450.5 200.4 449.1 200.5C448.1 200.6 447.2 200.5 446.4 200C445.5 199.6 444.8 198.9 444.3 198.2C443.2 196.5 442.8 194.5 442.7 192.5C442.4 187.5 443.9 182.7 445.7 178C448.2 171.6 451.5 165.5 456.2 160.6C458.2 158.6 460.3 156.6 463 155.7ZM100 89.7C92.6 90.2 85.3 91.5 78.5 94.3C68.5 98.4 59.5 104.4 51 111.1C41.1 118.9 32.1 127.8 24.6 138C18.3 146.7 12.8 155.9 9 166C6.2 173.4 4.4 181.1 4.1 189C3.8 196.6 4.2 204.2 6.2 211.5C7.9 217.3 10.5 222.7 14.2 227.5C18.4 232.9 23.6 237.6 29.5 241.1C34.9 244.2 40.8 246.2 47 247.1C53.7 248.1 60.4 247.9 67 246.6C75.1 245 82.8 241.8 90 237.7C99.6 232.2 108.2 225 115.9 217C123.7 208.8 130.3 199.5 135.5 189.5C139.8 181.3 142.8 172.6 144.5 163.5C146.1 155.1 146.2 146.5 145.3 138C144.5 130.6 142.9 123.2 139.7 116.5C136.8 110.3 132.7 104.7 127.6 100C123.9 96.5 119.8 93.4 115 91.7C110.2 89.9 105.1 89.4 100 89.7ZM101.5 119.2C103.2 118.9 104.9 118.9 106.5 119.4C108.4 119.9 110.2 121 111.6 122.4C113.8 124.5 115.3 127.2 116.3 130C118.1 134.9 118.2 140.3 117.9 145.5C117.6 151.9 115.9 158.1 113.4 164C109.6 173.1 104.1 181.4 97.7 189C90.6 197.4 82.7 205.1 73.5 211.1C68.6 214.3 63.3 217 57.5 218.1C55 218.6 52.5 218.8 50 218.2C48.1 217.7 46.3 216.8 44.7 215.4C42.7 213.7 41.3 211.5 40.3 209C38.9 205.3 38.5 201.4 38.8 197.5C39.3 190.4 41.5 183.5 44.4 177C48.4 167.7 54.1 159.2 60.7 151.5C68.8 142 77.7 133.1 88 126C92.2 123.1 96.5 120.2 101.5 119.2ZM775 17.6C770.8 17.9 766.7 19.4 763 21.4C756.3 25 750.6 30.3 745.6 36C735.2 48 726.9 61.5 718.6 75C709.6 89.4 701.2 104.3 693.7 119.5C686.3 134.4 678.9 149.2 672.5 164.5C666.2 179.5 660.2 194.5 655.2 210C651 223.3 647.1 236.7 644.8 250.5C643.4 259.3 642.4 268.2 643.3 277C643.8 282 645 287 647.4 291.5C649.3 295 651.9 298.1 655.1 300.5C657.4 302.2 660.1 303.4 663 304C666.2 304.5 669.4 304.4 672.5 303.6C677.3 302.3 681.6 299.6 685.5 296.5C695.4 288.8 703 278.6 710.6 268.5C715.9 261.4 719.9 253.1 726.8 247.4C727.3 247 727.9 246.7 728.5 246.5C728.8 246.4 729 246.4 729.3 246.5C729.6 246.6 729.8 246.7 730 246.9C730.9 247.9 731 249.3 731.2 250.6C732.5 257.4 733.6 264.3 736.7 270.5C739 275.1 742.1 279.1 746.1 282.4C749.6 285.3 753.6 287.4 758 288.6C762.2 289.8 766.7 290.1 771 289.5C777.5 288.6 783.7 286.3 789.5 283.2C798.6 278.4 806.7 271.8 813.9 264.5C823 255.3 830.7 245 837.3 234C843.2 224.2 848.3 213.9 851.8 203C854.7 193.7 856.9 184.2 857.3 174.5C857.7 167.1 856.9 159.7 855 152.5C853.3 146.4 850.6 140.6 846.9 135.5C843.3 130.6 838.7 126.3 833.5 123.2C828.4 120.1 822.9 117.8 817 116.8C812.4 115.9 807.6 116.1 803 117.2C797.6 118.4 792.5 120.8 788 124C779.3 130.2 772.3 138.5 765.8 147C753.7 162.9 742.6 179.5 731.4 196C720.5 212 709.4 227.8 697.5 243C694.3 247.1 691.6 251.9 687.1 254.7C686.6 255 686.1 255.3 685.5 255.3C685.3 255.3 685.2 255.3 685 255.2C684.8 255.1 684.6 254.9 684.5 254.7C684.2 254.2 684.2 253.6 684.1 253.1C684 247.3 686.6 241.9 688.6 236.5C694.3 220.8 701 205.6 708.1 190.5C715.5 174.8 723.7 159.5 732.5 144.5C742 128.3 752.1 112.4 762.8 97C773 82.2 784.5 68.3 793.9 53C796.2 49.3 798.2 45.3 798.8 41C799.2 38.3 798.9 35.6 798.1 33C797.2 30 795.6 27.2 793.5 24.8C791.1 22.3 788.2 20.4 785 19.1C781.8 17.9 778.4 17.3 775 17.6ZM820.9 154.5C821.8 154.4 822.7 154.6 823.6 154.9C824.6 155.4 825.4 156.1 826 157C827.2 158.6 827.8 160.5 828 162.5C828.8 168 827.6 173.6 826.1 179C823.5 188.9 819 198.2 813.6 207C806.8 218.1 799.3 228.8 790 237.9C786.2 241.6 782.4 245.4 777.6 247.2C776.5 247.6 775.4 247.9 774.3 247.8C773.7 247.7 773 247.5 772.5 247.1C771.7 246.5 771.2 245.6 770.8 244.7C769.8 241.9 770.1 238.9 770.4 236C771.4 226.8 774.2 218 777.9 209.5C783 197.4 790 186.1 797.7 175.5C802.9 168.5 808.2 161.5 815.5 156.7C817.2 155.6 818.9 154.7 820.9 154.5ZM692 4.3C677.9 5.2 663.9 7.3 650 10C635 12.9 620.1 16.3 605.5 20.7C590.8 25.2 576.2 30.1 562 36.1C550.8 40.9 539.4 45.6 529.5 52.7C525.6 55.5 522 58.9 519.4 63C518.1 65.2 517.1 67.5 516.8 70C516.6 72 517 74 517.7 75.9C519 79.2 521.4 81.9 524.1 84.3C526.4 86.4 529 88 532 88.9C535.1 89.8 538.3 90 541.5 89.5C550.6 88.2 558.7 83.2 567 79.1C571.6 76.9 576 73.9 581.1 73.4C581.7 73.3 582.2 73.3 582.8 73.5C583 73.7 583.2 73.8 583.4 74.1C583.6 74.3 583.7 74.6 583.7 74.9C583.9 76.3 583.3 77.7 582.7 79.1C576.6 94 569.1 108.3 562.3 123C558.3 131.7 555.9 141.2 549.9 148.6C547.8 151.2 544.9 152.8 542 154.2C534.4 157.8 526.4 160.9 520.1 166.5C517.5 168.9 515.2 171.7 513.8 175C512.8 177.2 512.3 179.6 512.5 182C512.6 184.6 513.6 187.1 514.9 189.4C516.3 191.8 518 193.9 520.3 195.4C522.7 197.1 525.8 197.6 528.2 199.3C528.7 199.6 529.2 200.1 529.5 200.6C529.9 201.3 530 202.1 530 202.8C529.7 210.9 524.9 218 522 225.5C516.4 240.2 510.6 255 505.7 270C501.4 283.2 496.9 296.4 494.3 310C493.2 315.6 492.5 321.4 493.6 327C494.1 329.9 495.2 332.6 496.9 335C498.9 337.8 501.5 340.2 504.5 341.9C506.5 343 508.7 343.6 511 343.7C513.4 343.9 515.8 343.4 518 342.4C520.6 341.2 522.8 339.1 524.6 336.9C530.2 329.9 532.9 321.3 536.1 313C542.1 297.2 547.8 281.3 553.9 265.5C560.3 248.8 566.7 232 573.6 215.5C577.7 205.5 580.2 194.6 586.4 185.7C587.9 183.6 589.9 182 592.1 180.8C603.5 174.5 616.1 171.2 628.5 167.2C639.6 163.7 651.3 162 662 157.3C664.5 156.2 666.7 154.6 668.5 152.6C670.1 150.8 671.4 148.8 671.9 146.5C672.3 144.8 672.2 143.1 671.8 141.5C671.2 139 669.9 136.7 668.2 134.8C666.4 132.7 664.1 131.1 661.5 129.9C657.1 128.1 652.3 127.6 647.5 127.6C636.9 127.6 626.5 130.2 616 131.9C614.6 132.2 613.1 132.5 611.7 132.2C611.3 132.1 610.8 131.9 610.5 131.6C610.2 131.3 610 131 609.9 130.6C609.6 129.7 609.8 128.7 610 127.8C613.2 114.9 620.7 103.6 626.2 91.5C631.2 80.5 634.6 68.7 641.6 58.8C642.8 57.1 644.4 55.7 646.2 54.7C655.3 49.7 665.9 48.2 676 45.9C689.9 42.7 704 40.7 718 37.9C721.8 37.2 725.6 36 728.7 33.7C730.9 32.2 732.6 30.2 733.9 27.9C734.9 26.1 735.6 24.1 735.7 22C735.7 20.1 735.2 18.2 734.4 16.5C733.2 13.9 731.2 11.7 728.9 9.9C725.8 7.6 722.2 6.3 718.5 5.4C709.8 3.5 700.9 3.7 692 4.3Z"/></svg>';
  /* The agents, in the order the app lists them: address, name, job, face. */
  function cdFace(a) { return '<img class="cd-face" src="/img/agents/' + a[3] + '-s.webp" alt="" width="36" height="36" loading="lazy" decoding="async">'; }
  var CD_AGENTS = [
    ['/agents/receptionist/', 'Bella', 'Receptionist', 'bella'],
    ['/agents/personal-assistant/', 'Iris', 'Personal assistant', 'iris'],
    ['/agents/marketing/', 'Poppy', 'Social media manager', 'poppy'],
    ['/agents/email/', 'Ellie', 'Email marketing manager', 'ellie'],
    ['/agents/sales/', 'Skye', 'Sales rep', 'skye'],
    ['/agents/accounts/', 'Bill', 'Accounts', 'bill'],
    ['/agents/revops/', 'Rev', 'Revenue operations', 'rev'],
    ['/agents/website/', 'Paige', 'Website', 'paige'],
    ['/agents/search/', 'Finn', 'SEO specialist', 'finn'],
    ['/agents/data/', 'Tally', 'Data analyst', 'tally'],
    ['/agents/legal/', 'Lex', 'Legal', 'lex'],
    ['/agents/recruitment/', 'Roberto', 'HR and recruitment', 'roberto']
  ];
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
      return '<a href="' + a[0] + '"' + cur + '>' + cdFace(a) + '<strong>' + a[1] + '</strong><span>' + a[2] + '</span></a>';
    }).join('');
    var menu = '<div class="cd-menu"><button type="button" class="cd-menu-btn' + (onAgent ? ' on' : '') + '" id="cd-agents-btn" aria-expanded="false" aria-controls="cd-agents-panel">AI Employees' +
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
      '<button class="themebtn" type="button" data-theme-toggle aria-label="Switch colour theme">' +
      '<svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5"/></svg>' +
      '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/></svg>' +
      '</button>' +
      '<button class="burger cd-burger" type="button" id="revio-burger" aria-label="Open menu" aria-expanded="false">' +
      '<i></i><i></i><i></i></button></header>' +
      '<nav class="drawer cd-drawer" id="revio-drawer" aria-label="Mobile">' +
      '<span class="cd-drawer-h">AI Employees</span>' +
      CD_AGENTS.map(function (a) { return '<a class="cd-drawer-agent" href="' + a[0] + '">' + cdFace(a) + a[1] + '<span>' + a[2] + '</span></a>'; }).join('') +
      '<span class="cd-drawer-h">More</span>' +
      CD_LINKS.map(function (l) { return '<a href="' + l[0] + '">' + l[1] + '</a>'; }).join('') +
      '<span class="cd-drawer-h">Resources</span>' +
      CD_RES.map(function (r) { return '<a href="' + r[0] + '">' + r[1] + '</a>'; }).join('') +
      '<a href="' + CD_APP + '">Log in</a>' +
      '<a class="btn btn-mint" href="' + CD_START + '">Get started</a>' +
      '<button class="drawer-theme" type="button" data-theme-toggle>Switch light / dark</button>' +
      '</nav></div>';
  }

  function cdFooterHTML() {
    return '<footer class="cd-foot"><div class="wrap">' +
      '<div>' + cdLogo() +
      '<p>A team of AI employees you set up yourself. Pick the ones you need: calls answered, posts written, and more on the way. For your business, your job or your home.</p>' +
      '</div>' +
      '<div><h4>AI Employees</h4><ul>' +
      CD_AGENTS.map(function (a) { return '<li><a href="' + a[0] + '">' + a[1] + ', ' + a[2].charAt(0).toLowerCase() + a[2].slice(1) + '</a></li>'; }).join('') +
      '</ul></div>' +
      '<div><h4>Talk to us</h4><ul>' +
      '<li><a href="/pricing/">Pricing</a></li><li><a href="/#integrations">Works with</a></li>' +
      CD_RES.map(function (r) { return '<li><a href="' + r[0] + '">' + r[1] + '</a></li>'; }).join('') +
      '<li><a href="' + CD_BOOK + '">Book a demo</a></li>' +
      '<li><a href="mailto:hello@overtoflo.ai">hello@overtoflo.ai</a></li>' +
      '<li><span class="muted">Imperial Place, 4 Maxwell Rd, Borehamwood WD6 1JN</span></li></ul></div>' +
      '</div><div class="wrap cd-bot"><span>&copy; <span id="revio-yr">2026</span> Lead Signal AI Technologies Limited. Over to Flo is a LeadSignal product. Registered in England and Wales, company number 17361862. Registered office: 22 The Ridgeway, Flitwick, Bedford, MK45 1DH.</span>' +
      '<span class="sp"></span><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a></div></footer>';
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

    initTheme();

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
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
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
