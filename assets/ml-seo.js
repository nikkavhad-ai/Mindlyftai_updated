/* MindLyft AI — page-level SEO.
   Sets a unique <title>, meta description, meta keywords, Open Graph / Twitter tags
   and canonical URL for every route of the single-page app, and adds
   Organization / LocalBusiness structured data (JSON-LD) once.
   Edit the PAGES / LABS / PRODUCTS tables below to change any page's SEO. */
(function () {
  'use strict';
  var BRAND = 'MindLyft AI';

  // ---- Main pages ---------------------------------------------------------
  var PAGES = {
    '/': {
      title: 'AI Solutions Company in India | AI Development & Automation | MindLyft AI',
      description: 'MindLyft AI is an AI solutions company in Pune, India, delivering enterprise AI solutions, generative AI development, AI automation and AI technology services that turn complex challenges into real-world outcomes.',
      keywords: ['AI Solutions Company in India', 'AI Development Company', 'Enterprise AI Solutions', 'AI Solutions Company in Pune', 'Generative AI Development', 'AI Automation Solutions', 'AI Technology Services']
    },
    '/portfolio': {
      title: 'AI Technology Company Portfolio & Client Case Studies | MindLyft AI',
      description: 'Explore the MindLyft AI portfolio: an AI technology company and AI solutions provider from Pimpri-Chinchwad, Pune, delivering custom AI solutions for enterprises, AI education with C3iHub IIT Kanpur, and applied R&D.',
      keywords: ['AI Technology Company', 'AI Solutions Provider', 'AI Innovation Company', 'Enterprise AI Case Studies', 'Custom AI Solutions for Enterprises', 'AI Development Company in Maharashtra', 'AI Training and Certification Programs']
    },
    '/products': {
      title: 'AI-Powered Business Software | HRMS, CRM & ERP Products | MindLyft AI',
      description: 'AI-powered business software from MindLyft AI: HRMS, CRM, ERP, email campaign, finance automation, AI recruitment and placement management platforms built for growing organisations, with a 10-day free trial.',
      keywords: ['AI-Powered Business Software', 'Enterprise Software Products', 'HRMS Software', 'CRM and ERP Software', 'AI Recruitment Software', 'Email Marketing Software', 'Placement Management Software']
    },
    '/services': {
      title: 'AI Development Services & AI Consulting | MindLyft AI',
      description: 'End-to-end AI development services from MindLyft AI: AI strategy consulting, AI agent and chatbot development, RAG knowledge AI, data analytics, business process automation, and custom web and mobile software.',
      keywords: ['AI Development Services', 'AI Strategy Consulting', 'AI Agent Development Company', 'AI Chatbot Development Services', 'Business Process Automation Services', 'Data Analytics Services', 'Custom Software Development Company']
    },
    '/rd': {
      title: 'AI Research & Innovation Lab | Robotics, Drones & Computer Vision | MindLyft AI',
      description: 'MindLyft AI Lab runs seven research divisions in applied AI, computer vision, robotics, drones, app and software engineering, prototyping and VR, turning research into production-ready technology.',
      keywords: ['AI Research and Development Company', 'Computer Vision Development Services', 'Robotics and Drone R&D', 'Applied AI Research', 'Hardware and Software R&D Lab in Pune', 'Rapid Prototyping', 'Proof of Concept Development']
    },
    '/team': {
      title: 'AI Engineers & Leadership Team in Pune | MindLyft AI',
      description: 'Meet the MindLyft AI leadership and engineering team in Pune: AI engineers, machine learning specialists and software architects who build dependable AI solutions from research to deployment.',
      keywords: ['AI Engineers in Pune', 'AI Development Team', 'Machine Learning Engineers', 'AI Experts in Pune', 'Dedicated AI Development Team', 'IT Consulting Company in Pune']
    },
    '/privacy': { title: 'Privacy Policy | MindLyft AI', description: 'How MindLyft AI collects, uses and protects your personal data.', keywords: [] },
    '/terms': { title: 'Terms & Conditions | MindLyft AI', description: 'Terms and conditions for using the MindLyft AI website, product previews and portal.', keywords: [] },
    '/cookies': { title: 'Cookie Policy | MindLyft AI', description: 'How the MindLyft AI website uses browser storage and cookies.', keywords: [] }
  };

  // ---- R&D lab pages (/departments/<slug>) --------------------------------
  var LABS = {
    'ai-lab': {
      title: 'Machine Learning & Generative AI Development Company | MindLyft AI Lab',
      description: 'MindLyft AI Lab builds custom machine learning models, generative AI assistants, autonomous AI agents, NLP and real-time computer vision for enterprise use.',
      keywords: ['Machine Learning Development Company', 'Generative AI Development Company', 'Custom ML Models', 'Agentic AI Solutions', 'Natural Language Processing Services', 'AI Image Recognition', 'Enterprise Generative AI']
    },
    'robotics': {
      title: 'Robotics Development Company | Intelligent Robotic Systems | MindLyft AI',
      description: 'Robotics engineering at MindLyft AI: intelligent robotic systems, industrial automation, sensors and hardware-software integration for real-world work.',
      keywords: ['Robotics Development Company', 'Intelligent Robotic Systems', 'Industrial Automation Solutions', 'Robotics Engineering Services in Pune', 'Sensor Integration', 'Hardware-Software Integration']
    },
    'drones': {
      title: 'Drone Technology Company in India | UAV Development | MindLyft AI',
      description: 'MindLyft AI develops drone technology and UAV solutions: aerial intelligence, autonomous navigation and drone computer vision for industries.',
      keywords: ['Drone Technology Company in India', 'UAV Development', 'Drone Solutions for Industries', 'Aerial Intelligence', 'Autonomous Drone Navigation', 'Drone Computer Vision']
    },
    'app-development': {
      title: 'Mobile App Development Company in Pune | Android & iOS | MindLyft AI',
      description: 'Android, iOS and cross-platform mobile app development with built-in AI features, from first prototype to store launch, by MindLyft AI in Pune.',
      keywords: ['Mobile App Development Company in Pune', 'Android App Development', 'iOS App Development', 'Cross-Platform App Development', 'AI-Powered Mobile Apps', 'Mobile App Development Services India']
    },
    'software-development': {
      title: 'Software Development Company in Pune | Enterprise & Web Apps | MindLyft AI',
      description: 'Custom software, enterprise applications, web development, cloud-based systems and APIs engineered by MindLyft AI, a software development company in Pune.',
      keywords: ['Software Development Company in Pune', 'Enterprise Software Development', 'Web Application Development', 'Cloud-Based Software Solutions', 'API Development Services', 'SaaS Development Company']
    },
    'prototyping': {
      title: 'Rapid Prototyping Services in Pune | Proof of Concept | MindLyft AI',
      description: 'Product design, proof-of-concept development, hardware prototyping and technology experimentation at the MindLyft AI prototyping lab.',
      keywords: ['Rapid Prototyping Services in Pune', 'Product Prototyping Company', 'Proof of Concept Development', 'Hardware Prototyping', 'Product Design and Development', '3D Printing Prototypes']
    },
    'vr-spatial-computing': {
      title: 'VR Development Company | Spatial Computing & Digital Twins | MindLyft AI',
      description: 'Virtual reality environments, 3D digital twins, spatial training simulations and interactive XR engineering by MindLyft AI.',
      keywords: ['VR Development Company', 'Spatial Computing Solutions', '3D Digital Twin Development', 'XR Development Services', 'VR Training Simulations', 'AR/VR Solutions for Enterprises']
    }
  };

  // ---- Product pages (/products/<slug>) -----------------------------------
  var PRODUCTS = {
    'calibupx': {
      title: 'CalibiUpX | Online Assessment & Placement Test Software | MindLyft AI',
      description: 'CalibiUpX helps colleges and trainers run timed aptitude, technical and coding tests with automatic scoring, rankings and placement-readiness reports.',
      keywords: ['Online Assessment Software', 'Placement Assessment Platform', 'Aptitude Test Software', 'Coding Test Platform', 'College Assessment Software', 'Student Skill Assessment']
    },
    'emellos': {
      title: 'Emellos | Email Marketing & Newsletter Software | MindLyft AI',
      description: 'Emellos lets you design newsletters, manage subscriber lists, send or schedule email campaigns and track opens, clicks and bounces.',
      keywords: ['Email Marketing Software', 'Newsletter Software', 'Email Campaign Platform', 'Bulk Email Software India', 'Email Campaign Analytics', 'Subscriber List Management']
    },
    'hrms': {
      title: 'Awficio HRMS | HR, Payroll & Attendance Software | MindLyft AI',
      description: 'Awficio HRMS brings employee records, attendance, leave, payroll, payslips and onboarding together in one HR management system.',
      keywords: ['HRMS Software', 'Payroll Software India', 'Attendance Management System', 'Leave Management Software', 'Employee Self-Service Portal', 'HR Management System']
    },
    'department-monitoring-system': {
      title: 'AwfisHub | Team & KPI Performance Management Software | MindLyft AI',
      description: 'AwfisHub is one workspace to run teams, track tasks and projects, and monitor individual and team KPIs across departments.',
      keywords: ['Team Performance Management Software', 'KPI Tracking Software', 'Project and Task Management Software', 'Department Monitoring System', 'Enterprise Management Dashboard']
    },
    'rillet': {
      title: 'MindLyft Finance | AI Accounting & Bank Reconciliation Software',
      description: 'MindLyft Finance automates invoice and receipt capture, transaction categorisation, bank reconciliation and financial reports with an AI accountant.',
      keywords: ['AI Accounting Software', 'Bank Reconciliation Software', 'Invoice Automation Software', 'Finance Automation Software', 'AI Accountant']
    },
    'ai-powered-recruitment-platform': {
      title: 'AI Recruitment Software | AI Resume Screening Platform | MindLyft AI',
      description: 'Post jobs, screen resumes with AI, rank candidates, schedule interviews and track hiring analytics in one AI-powered recruitment platform.',
      keywords: ['AI Recruitment Software', 'AI Resume Screening', 'Applicant Tracking System', 'Candidate Ranking Software', 'Hiring Analytics Software']
    },
    'placement-assistance-software': {
      title: 'Placement Management Software for Colleges | MindLyft AI',
      description: 'Manage student profiles, resumes, companies, placement drives, applications, interviews and placement statistics in one platform.',
      keywords: ['Placement Management Software', 'Campus Placement Software', 'Training and Placement Cell Software', 'Placement Drive Management', 'Student Placement Tracking']
    },
    'crms': {
      title: 'Education CRM | Admission & Student Enquiry Software | MindLyft AI',
      description: 'Capture student enquiries from Meta Ads, website forms and walk-ins, assign counsellors automatically and track every follow-up to admission.',
      keywords: ['Education CRM Software', 'Admission CRM', 'Student Enquiry Management', 'Lead Management Software for Institutes', 'Counsellor CRM']
    },
    'erp': {
      title: 'Institute ERP Software | Fees, Students & Attendance | MindLyft AI',
      description: 'Run admissions, student records, fee collection, GST invoices, courses, batches and one-tap attendance in one institute ERP.',
      keywords: ['Institute ERP Software', 'College ERP Software', 'Fee Management Software', 'Student Management System', 'Attendance Management ERP']
    }
  };

  // ---- Helpers -------------------------------------------------------------
  function setMeta(attr, key, value) {
    var el = document.head.querySelector('meta[' + attr + '="' + key + '"]');
    if (!value) { if (el) el.parentNode.removeChild(el); return; }
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
    el.setAttribute('content', value);
  }
  function setCanonical(href) {
    var el = document.head.querySelector('link[rel="canonical"]');
    if (!el) { el = document.createElement('link'); el.rel = 'canonical'; document.head.appendChild(el); }
    el.href = href;
  }
  function cleanPath(p) { return (p.length > 1 && p.charAt(p.length - 1) === '/') ? p.slice(0, -1) : p; }
  function headingText() {
    var h = document.querySelector('main h1, h1');
    return h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
  }

  function seoFor(path) {
    if (PAGES[path]) return PAGES[path];
    var m;
    if ((m = path.match(/^\/departments\/([^/]+)$/)) && LABS[m[1]]) return LABS[m[1]];
    if ((m = path.match(/^\/products\/([^/]+)$/)) && PRODUCTS[m[1]]) return PRODUCTS[m[1]];
    if (/^\/case-studies\//.test(path)) {
      var h = headingText();
      return {
        title: (h ? h + ' | ' : '') + 'AI Case Study | ' + BRAND,
        description: (h ? h + '. ' : '') + 'See how MindLyft AI delivered measurable results with custom AI solutions, automation and enterprise engineering.',
        keywords: ['AI Case Study', 'Enterprise AI Case Studies', 'AI Automation Results', 'Custom AI Solutions for Enterprises'],
        dynamic: true
      };
    }
    if (/^\/admin/.test(path)) return null; // leave the admin console alone
    var t = headingText();
    return { title: (t ? t + ' | ' : '') + BRAND, description: PAGES['/'].description, keywords: [], dynamic: true };
  }

  var current = null;
  function apply() {
    var path = cleanPath(location.pathname);
    var seo = seoFor(path);
    if (!seo) return;
    current = seo;
    var url = location.origin + path;
    document.title = seo.title;
    setMeta('name', 'description', seo.description);
    setMeta('name', 'keywords', seo.keywords.join(', '));
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:site_name', BRAND);
    setMeta('name', 'twitter:title', seo.title);
    setMeta('name', 'twitter:description', seo.description);
    setCanonical(url);
  }
  // Apply now, and again once the page has rendered (dynamic titles use the page heading,
  // and this also wins over any later default title set by the app).
  function schedule() { apply(); setTimeout(apply, 400); setTimeout(apply, 1500); }

  // Keep our title if something else overwrites it on the same route.
  function guardTitle() {
    var t = document.querySelector('title');
    if (!t || !window.MutationObserver) return;
    new MutationObserver(function () {
      if (current && document.title !== current.title && !/^\/admin/.test(location.pathname)) document.title = current.title;
    }).observe(t, { childList: true, characterData: true, subtree: true });
  }

  // ---- Structured data (local business) -----------------------------------
  function addJsonLd() {
    if (document.getElementById('ml-seo-jsonld')) return;
    var data = {
      '@context': 'https://schema.org',
      '@type': ['Organization', 'LocalBusiness'],
      name: BRAND,
      url: location.origin + '/',
      logo: location.origin + '/assets/mindlyft-mark.png',
      image: location.origin + '/assets/mindlyft-mark.png',
      email: 'solutions@mindlyftai.com',
      description: PAGES['/'].description,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road, Pradhikaran, Nigdi',
        addressLocality: 'Pimpri-Chinchwad, Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411035',
        addressCountry: 'IN'
      },
      areaServed: ['Pune', 'Pimpri-Chinchwad', 'Maharashtra', 'India'],
      knowsAbout: ['Artificial Intelligence', 'Generative AI', 'Machine Learning', 'AI Agents', 'AI Chatbots', 'Business Process Automation', 'Data Analytics', 'Computer Vision', 'Robotics', 'Drones', 'Custom Software Development', 'Mobile App Development'],
      sameAs: ['https://www.linkedin.com/company/mindlyft-ai']
    };
    var s = document.createElement('script');
    s.type = 'application/ld+json';
    s.id = 'ml-seo-jsonld';
    s.text = JSON.stringify(data);
    document.head.appendChild(s);
  }

  // ---- Route-change hooks (the app navigates with the History API) ---------
  ['pushState', 'replaceState'].forEach(function (k) {
    var orig = history[k];
    history[k] = function () { var r = orig.apply(this, arguments); schedule(); return r; };
  });
  window.addEventListener('popstate', schedule);

  addJsonLd();
  guardTitle();
  schedule();
})();
