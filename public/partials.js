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
  var CD_WM = '<svg class="cd-wm" aria-hidden="true" focusable="false" viewBox="0 0 980 291"><path fill="currentColor" fill-rule="evenodd" d="M64.7 210.9Q80.4 210.9 93.2 205.7Q106.1 200.4 115.6 190.8Q125 181.1 130.1 167.4Q135.3 153.8 135.3 137.2Q135.3 119.2 127.5 106.5Q119.8 93.5 105.8 86.7Q91.7 79.7 72.8 79.7Q57.3 79.7 44.4 85Q31.4 90.2 22.1 99.8Q12.7 109.5 7.6 123.2Q2.4 136.8 2.4 153.3Q2.4 171.3 10.2 184.2Q17.9 197.1 32 203.9Q46 210.9 64.7 210.9ZM65.3 178.7Q54.8 178.7 48.7 172.2Q42.6 165.8 42.6 152.6Q42.6 140.3 46.2 131.2Q49.8 122 56.4 117Q63.1 112 72.3 112Q82.9 112 89 118.2Q95.1 124.7 95.1 138.1Q95.1 150.2 91.5 159.4Q87.9 168.7 81.3 173.7Q74.6 178.7 65.3 178.7ZM183.7 210.6Q189.5 210.6 194.5 207.4Q199.5 204.4 203.5 197.8L238.8 139.7Q242.2 133.8 241.8 129.1Q241.5 124.2 237.6 121Q233.7 118 226.7 118Q219.5 118 214.9 121Q210.3 124 206.4 131.2L188.3 163.7L181.9 134.6Q179.9 125.2 176 121.7Q172 118 164.4 118Q157.8 118 153.4 121.2Q149 124.3 147.4 129.8Q145.9 135.3 147.9 142.7L162.5 194.6Q164.8 202.7 169.8 206.6Q174.9 210.6 183.7 210.6ZM289.4 210.9Q295.8 210.9 302.1 210.1Q308.3 209.2 314.6 206.9Q319.8 205.3 322.6 201.6Q325.4 197.8 325.9 193.4Q326.4 189.2 324.8 185.6Q323.2 181.9 319.4 180.4Q315.6 178.8 310.1 180.8Q306.6 182.2 301.9 182.8Q297.1 183.6 293.9 183.6Q283.4 183.6 278.4 179.1Q275.3 176.2 274.6 171.7H324.5Q327.9 171.7 330.1 170.2Q332.4 168.7 333.1 163.8Q334.2 154.9 332.4 146.7Q330.6 138.3 325.6 131.8Q320.7 125.5 312.3 121.5Q303.9 117.7 292.1 117.7Q277.8 117.7 266 123.8Q254.1 130.1 247 141.6Q239.9 152.9 239.9 168.7Q239.9 181.2 246.1 190.8Q252.3 200.2 263.4 205.6Q274.6 210.9 289.4 210.9ZM276.5 155.2Q277.2 151.9 278.7 149.2Q280.7 145.8 284 143.8Q287.2 141.8 291.7 141.8Q296.6 141.8 299.5 143.7Q302.5 145.6 303.7 149.1Q304.6 151.8 304.5 155.2H276.5ZM356.7 210.6Q366.4 210.6 371.8 206.2Q377.2 201.8 378.6 192.8L382.6 167.8Q384 159.1 387.5 155.3Q390.9 151.7 398.6 150.9L406.2 150.2Q415.4 149.3 419.9 144.7Q424.4 139.9 424.4 129.9Q424.4 123.5 421.3 120.7Q418.2 117.8 412.3 117.8Q402.2 117.8 394.4 124.7Q389 129.2 385.9 135.7Q386.6 128 383.2 123.5Q379.2 118 370.4 118Q361.5 118 356.2 122.5Q350.9 127 349.5 135.8L341 189.7Q339.4 199.6 343.5 205.1Q347.7 210.6 356.7 210.6ZM511.6 210.9Q514.1 210.9 516.8 210.7Q519.5 210.3 522.2 209.8Q527.6 208.9 531.2 204.8Q534.8 200.8 534.8 190.3Q534.8 184.4 533.1 182.3Q531.4 180.3 527.5 180.3Q525.1 180.3 523.4 180.7Q521.7 181.1 519.4 181.1Q514.7 181.1 512.2 178.4Q509.6 175.8 510.7 169.6L514.3 147.2H527.1Q534.8 147.2 539.3 142.6Q543.7 138.1 543.7 131.3Q543.7 125.5 539.7 122.8Q535.7 119.8 528.9 119.8H518.6L519.7 113Q521.2 103.2 516.8 98Q512.5 92.7 503 92.7Q494.3 92.7 489.3 97Q484.3 101.2 482.8 110L481.2 119.8H478.9Q470.4 119.8 465.5 123.8Q460.7 128 460.7 135.4Q460.7 141.2 464.5 144.2Q468.2 147.2 475.1 147.2H476.9L473.1 170.8Q471.3 182.2 474.9 191.3Q478.5 200.4 487.7 205.7Q496.9 210.9 511.6 210.9ZM590.6 210.9Q600.4 210.9 610 207.9Q619.6 204.9 627.5 198.8Q635.5 192.6 640.2 182.9Q645 173.2 645 159.9Q645 147.3 639.4 137.8Q633.8 128.2 623.1 123Q612.4 117.7 597.1 117.7Q587.4 117.7 577.8 120.7Q568.1 123.7 560.2 129.8Q552.3 136.1 547.5 145.7Q542.8 155.2 542.8 168.7Q542.8 181.2 548.3 190.8Q553.9 200.2 564.6 205.6Q575.3 210.9 590.6 210.9ZM591.4 183.6Q586.3 183.6 583.4 179.9Q580.4 176.3 580.4 169.8Q580.4 162.3 582.4 156.8Q584.3 151.2 587.9 148.1Q591.5 145.1 596.4 145.1Q601.6 145.1 604.5 148.7Q607.4 152.2 607.4 158.8Q607.4 166.1 605.4 171.8Q603.4 177.4 599.8 180.4Q596.2 183.6 591.4 183.6ZM796.7 230C796.6 253.5 814.6 264.2 833.5 248.4C845.8 238.2 855.6 224.2 865 211.3C869.5 205.1 869.7 211.9 870.7 215.5C877.5 240 897.5 251.5 920.7 238.5C956.3 218.5 997.9 147.9 965.2 111.1C945.1 88.5 922.2 107.1 904.8 121.9C893.3 131.8 887 142.8 878.4 154.8C873 162.4 831 227.7 833.8 209C834.9 201.6 839.6 190.5 842.2 183.2C860.5 133.1 891.7 91.4 921.8 48.1C939 23.7 905.6 0.5 888.6 24.3C858.7 66.3 831.4 108.4 814.4 157.4C807 178.7 796.9 207.5 796.7 230ZM903.8 203.6C903.3 181.2 922.3 154.7 934.2 136.7C937 132.4 935.8 129.1 941.5 127.5C945.3 126.3 947.1 128.7 949 131.7C962.4 153.3 929.1 194 912.9 206.6C906.8 211.4 904.1 213.2 903.8 203.6ZM669.3 271C668.8 289.9 694.6 295.2 702 276.9C718 237.4 732.1 196.9 748 157.3C749.8 153 750.3 152.4 754.7 150.9C772.4 144.5 790.6 139.6 808.8 134.5C826.9 129.5 822.9 107.2 805.7 108.1C796.4 108.6 786.8 109.8 777.6 111C764.5 112.7 772 100.1 774.6 94.3C781.4 79.6 788.3 64.9 795.1 50.3C797.2 46 797.4 45.4 802 44.2C821.3 39.5 840.8 36.4 860.2 32.6C880.5 28.7 876.6 1.3 856.1 3.1C831.7 5.2 806.7 8.2 782.7 13.5C754.7 19.7 728.6 31.3 702.9 43.8C681.3 54.3 694.8 82.9 715.3 74.9C722.9 72 752.1 54.7 742.1 76.9C734.8 92.8 727.9 109 720.6 124.8C717 132.1 698.8 134.3 692.3 141.2C686.7 147.2 686.4 156.7 691.9 162.9C696.7 168.6 703.1 166.8 699.7 176.5C689.4 205.8 679.6 235.3 670.5 265.2C669.9 267.1 669.4 268.9 669.3 271Z"/></svg>';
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
